import { ShopifyCart, ShopifyProduct, ShopifyVariant } from './shopify';

export const META_PIXEL_ID = '2682868605567459';

type FbqFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: FbqFn;
  }
}

function getFbq(): FbqFn | null {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return null;
  }
  return window.fbq;
}

function toNumericValue(amount: string | undefined): number {
  const num = Number(amount);
  return Number.isFinite(num) && num >= 0 ? num : 0;
}

export function trackPageView(): void {
  const fbq = getFbq();
  if (!fbq) return;
  fbq('track', 'PageView');
}

export function trackViewContent(product: ShopifyProduct, variant?: ShopifyVariant | null): void {
  const fbq = getFbq();
  if (!fbq) return;
  const price = variant?.price ?? product.priceRange.minVariantPrice;
  fbq('track', 'ViewContent', {
    content_name: product.title,
    content_ids: [variant?.id ?? product.id],
    content_type: 'product',
    value: toNumericValue(price.amount),
    currency: price.currencyCode || 'INR',
  });
}

export function trackAddToCart(
  variant: ShopifyVariant,
  quantity: number,
  productTitle?: string,
): void {
  const fbq = getFbq();
  if (!fbq) return;
  const unitPrice = toNumericValue(variant.price.amount);
  fbq('track', 'AddToCart', {
    content_name: productTitle || variant.title,
    content_ids: [variant.id],
    content_type: 'product',
    value: unitPrice * Math.max(1, quantity),
    currency: variant.price.currencyCode || 'INR',
    num_items: Math.max(1, quantity),
  });
}

export function trackInitiateCheckout(cart: ShopifyCart): void {
  const fbq = getFbq();
  if (!fbq) return;
  const contentIds = cart.lines.map((line) => line.merchandise.id);
  fbq('track', 'InitiateCheckout', {
    content_ids: contentIds,
    content_type: 'product',
    value: toNumericValue(cart.cost.subtotalAmount.amount),
    currency: cart.cost.subtotalAmount.currencyCode || 'INR',
    num_items: cart.totalQuantity,
  });
}
