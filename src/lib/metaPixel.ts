import { ShopifyCart, ShopifyProduct, ShopifyVariant } from './shopify';

export const META_PIXEL_ID = '1701286928444511';

const INITIATE_CHECKOUT_SESSION_KEY = 'ripkart_meta_ic_signatures';
const PURCHASE_STORAGE_KEY = 'ripkart_meta_purchase_ids';

type FbqFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: FbqFn;
  }
}

export interface VerifiedPurchasePayload {
  orderId: string;
  paymentId?: string;
  eventId?: string;
  value: number | string;
  currency?: string;
  contentIds?: string[];
  numItems?: number;
  verified: boolean;
}

let lastTrackedRouteKey: string | null = null;
let lastViewContentKey: string | null = null;
let lastViewContentAt = 0;
const firedInitiateCheckoutKeys = new Set<string>();
const firedPurchaseOrderIds = new Set<string>();

function getFbq(): FbqFn | null {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return null;
  }
  return window.fbq;
}

function toNumericValue(amount: number | string | undefined): number {
  const num = Number(amount);
  if (!Number.isFinite(num) || num < 0) {
    return 0;
  }
  return Math.round(num * 100) / 100;
}

function normalizeCurrency(currencyCode: string | undefined): string {
  const cleaned = currencyCode?.trim().toUpperCase();
  return cleaned && cleaned.length === 3 ? cleaned : 'INR';
}

function createEventId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}_${rand}`;
}

function readStoredList(storage: Storage | null, key: string): string[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

function persistStoredKey(storage: Storage | null, key: string, value: string, maxEntries = 50): void {
  if (!storage) return;
  try {
    const existing = readStoredList(storage, key).filter((entry) => entry !== value);
    existing.push(value);
    storage.setItem(key, JSON.stringify(existing.slice(-maxEntries)));
  } catch {
    // Ignore storage failures in restricted browsing modes
  }
}

function getSafeStorage(kind: 'session' | 'local'): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return kind === 'session' ? window.sessionStorage : window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Call once from the app router on initial mount to record the route whose
 * PageView was already fired by the single base snippet in index.html.
 */
export function markInitialPageViewTracked(routeKey: string): void {
  lastTrackedRouteKey = routeKey;
}

export function trackPageView(routeKey?: string): string | null {
  const fbq = getFbq();
  if (!fbq) return null;

  if (routeKey) {
    if (lastTrackedRouteKey === routeKey) return null;
    lastTrackedRouteKey = routeKey;
  }

  const eventID = createEventId('pv');
  fbq('track', 'PageView', {}, { eventID });
  return eventID;
}

export function trackViewContent(
  product: ShopifyProduct,
  variant?: ShopifyVariant | null,
): string | null {
  const fbq = getFbq();
  if (!fbq) return null;

  const contentId = variant?.id ?? product.id;
  const dedupeKey = `${product.id}|${contentId}`;
  const now = Date.now();
  if (lastViewContentKey === dedupeKey && now - lastViewContentAt < 1000) {
    return null;
  }
  lastViewContentKey = dedupeKey;
  lastViewContentAt = now;

  const price = variant?.price ?? product.priceRange.minVariantPrice;
  const eventID = createEventId('vc');
  fbq(
    'track',
    'ViewContent',
    {
      content_name: product.title,
      content_ids: [contentId],
      content_type: 'product',
      value: toNumericValue(price.amount),
      currency: normalizeCurrency(price.currencyCode),
    },
    { eventID },
  );
  return eventID;
}

export function trackAddToCart(
  variant: ShopifyVariant,
  quantity: number,
  productTitle?: string,
): string | null {
  const fbq = getFbq();
  if (!fbq) return null;

  const safeQty = Math.max(1, Math.floor(quantity) || 1);
  const unitPrice = toNumericValue(variant.price.amount);
  const eventID = createEventId('atc');

  fbq(
    'track',
    'AddToCart',
    {
      content_name: productTitle || variant.title,
      content_ids: [variant.id],
      content_type: 'product',
      value: toNumericValue(unitPrice * safeQty),
      currency: normalizeCurrency(variant.price.currencyCode),
      num_items: safeQty,
    },
    { eventID },
  );
  return eventID;
}

export function trackInitiateCheckout(cart: ShopifyCart): string | null {
  const fbq = getFbq();
  if (!fbq || !cart.lines.length) return null;

  const contentIds = cart.lines.map((line) => line.merchandise.id);
  const value = toNumericValue(cart.cost.subtotalAmount.amount);
  const currency = normalizeCurrency(cart.cost.subtotalAmount.currencyCode);
  const signature = `${cart.id}|${cart.totalQuantity}|${value}|${currency}|${contentIds.slice().sort().join(',')}`;

  const sessionStorageRef = getSafeStorage('session');
  if (firedInitiateCheckoutKeys.has(signature)) return null;
  if (readStoredList(sessionStorageRef, INITIATE_CHECKOUT_SESSION_KEY).includes(signature)) {
    firedInitiateCheckoutKeys.add(signature);
    return null;
  }

  firedInitiateCheckoutKeys.add(signature);
  persistStoredKey(sessionStorageRef, INITIATE_CHECKOUT_SESSION_KEY, signature);

  const eventID = createEventId('ic');
  fbq(
    'track',
    'InitiateCheckout',
    {
      content_ids: contentIds,
      content_type: 'product',
      value,
      currency,
      num_items: cart.totalQuantity,
    },
    { eventID },
  );
  return eventID;
}

/**
 * Only invoke after server-side Razorpay payment signature verification succeeds.
 * Deduplicated permanently per orderId via localStorage + Meta eventID.
 */
export function trackPurchase(payload: VerifiedPurchasePayload): string | null {
  if (!payload.verified) return null;
  const orderId = payload.orderId.trim();
  if (!orderId) return null;

  const fbq = getFbq();
  if (!fbq) return null;

  const localStorageRef = getSafeStorage('local');
  if (firedPurchaseOrderIds.has(orderId)) return null;
  if (readStoredList(localStorageRef, PURCHASE_STORAGE_KEY).includes(orderId)) {
    firedPurchaseOrderIds.add(orderId);
    return null;
  }

  firedPurchaseOrderIds.add(orderId);
  persistStoredKey(localStorageRef, PURCHASE_STORAGE_KEY, orderId);

  const eventParams: Record<string, unknown> = {
    content_type: 'product',
    value: toNumericValue(payload.value),
    currency: normalizeCurrency(payload.currency),
    order_id: orderId,
  };

  if (payload.contentIds && payload.contentIds.length > 0) {
    eventParams.content_ids = payload.contentIds;
  }
  if (typeof payload.numItems === 'number' && payload.numItems > 0) {
    eventParams.num_items = Math.floor(payload.numItems);
  }
  if (payload.paymentId?.trim()) {
    eventParams.payment_id = payload.paymentId.trim();
  }

  const eventID = payload.eventId?.trim() || `purchase_${orderId}`;
  fbq('track', 'Purchase', eventParams, { eventID });
  return eventID;
}
