export interface MoneyV2 {
  amount: string;
  currencyCode: string;
}

export interface ShopifyImage {
  id: string | null;
  url: string;
  altText: string | null;
}

export interface ShopifyProductOption {
  id: string;
  name: string;
  values: string[];
}

export interface ShopifySelectedOption {
  name: string;
  value: string;
}

export interface ShopifyVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  currentlyNotInStock: boolean;
  price: MoneyV2;
  compareAtPrice: MoneyV2 | null;
  image: ShopifyImage | null;
  selectedOptions: ShopifySelectedOption[];
}

export interface ShopifyReviewSummary {
  average: number;
  count: number;
}

export interface ShopifyProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  productType: string;
  vendor: string;
  tags: string[];
  availableForSale: boolean;
  updatedAt: string;
  priceRange: {
    minVariantPrice: MoneyV2;
    maxVariantPrice: MoneyV2;
  };
  compareAtPriceRange: {
    minVariantPrice: MoneyV2;
  };
  images: ShopifyImage[];
  options: ShopifyProductOption[];
  variants: ShopifyVariant[];
  reviewSummary: ShopifyReviewSummary | null;
}

export interface ShopifyCartLine {
  id: string;
  quantity: number;
  cost: {
    totalAmount: MoneyV2;
    amountPerQuantity: MoneyV2;
  };
  merchandise: {
    id: string;
    title: string;
    availableForSale: boolean;
    price: MoneyV2;
    compareAtPrice: MoneyV2 | null;
    image: ShopifyImage | null;
    selectedOptions: ShopifySelectedOption[];
    product: {
      id: string;
      handle: string;
      title: string;
    };
  };
}

export interface ShopifyCart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotalAmount: MoneyV2;
    totalAmount: MoneyV2;
  };
  lines: ShopifyCartLine[];
}

export type ShopifyConfigStatus =
  | { configured: true; storeDomain: string; publicToken: string; apiVersion: string }
  | { configured: false; reason: 'missing' | 'invalid_domain' | 'private_token'; message: string };

const DEFAULT_API_VERSION = '2025-01';
const HOSTNAME_REGEX = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;
const API_VERSION_REGEX = /^\d{4}-\d{2}$/;

export function normalizeStoreDomain(raw: string): string | null {
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return null;
  const withoutProtocol = trimmed.replace(/^https?:\/\//, '');
  const hostname = withoutProtocol.split('/')[0].split('?')[0].split('#')[0].trim();
  if (!hostname || !HOSTNAME_REGEX.test(hostname)) {
    return null;
  }
  return hostname;
}

export function isSafeHttpsUrl(rawUrl: string | null | undefined): rawUrl is string {
  if (!rawUrl) return false;
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function resolveCheckoutUrl(rawUrl: string | null | undefined): string | null {
  if (!isSafeHttpsUrl(rawUrl)) return null;
  try {
    const parsed = new URL(rawUrl);
    const config = getShopifyConfig();
    if (config.configured) {
      const targetHost = parsed.hostname.toLowerCase();
      const storeHost = config.storeDomain.toLowerCase();
      const appHost =
        typeof window !== 'undefined' ? window.location.hostname.toLowerCase() : '';
      const isDedicatedCheckoutSubdomain = targetHost.startsWith('checkout.');
      const isMyshopify = targetHost.endsWith('.myshopify.com');

      // When a custom root domain (e.g. ripkart.store) serves this headless site,
      // Shopify still puts it in checkoutUrl if it is set as Primary Domain.
      // Route checkout directly to the store's .myshopify.com host unless the user
      // explicitly configured a dedicated checkout.* subdomain.
      if (
        targetHost !== storeHost &&
        !isDedicatedCheckoutSubdomain &&
        (targetHost === appHost || (storeHost.endsWith('.myshopify.com') && !isMyshopify))
      ) {
        parsed.hostname = config.storeDomain;
      }
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function getShopifyConfig(): ShopifyConfigStatus {
  const rawDomain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN ?? '';
  const rawToken = import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN ?? '';
  const rawVersion = import.meta.env.VITE_SHOPIFY_STOREFRONT_API_VERSION ?? DEFAULT_API_VERSION;

  const trimmedDomain = rawDomain.trim();
  const trimmedToken = rawToken.trim();

  if (!trimmedDomain || !trimmedToken) {
    return {
      configured: false,
      reason: 'missing',
      message:
        'Shopify Storefront settings are not added yet. Add VITE_SHOPIFY_STORE_DOMAIN and VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN in AI Studio Settings → Secrets.',
    };
  }

  // Block accidental use of Shopify Admin or private API tokens in browser code
  if (/^(shpat_|shppa_|shpca_|shpss_)/i.test(trimmedToken)) {
    return {
      configured: false,
      reason: 'private_token',
      message:
        'A private/Admin Shopify token was detected. For security, please replace it with a Public Storefront access token.',
    };
  }

  const storeDomain = normalizeStoreDomain(trimmedDomain);
  if (!storeDomain) {
    return {
      configured: false,
      reason: 'invalid_domain',
      message:
        'The Shopify store domain format looks invalid. Enter only your domain, such as your-store.myshopify.com.',
    };
  }

  const apiVersion = API_VERSION_REGEX.test(rawVersion.trim())
    ? rawVersion.trim()
    : DEFAULT_API_VERSION;

  return {
    configured: true,
    storeDomain,
    publicToken: trimmedToken,
    apiVersion,
  };
}

export function formatMoney(money: MoneyV2 | null | undefined): string {
  if (!money) return '';
  const amount = Number(money.amount);
  if (!Number.isFinite(amount)) return money.amount;
  const currency = money.currencyCode || 'INR';
  const locale = currency === 'INR' ? 'en-IN' : 'en-US';
  const hasDecimals = Math.abs(amount % 1) > 0.001;
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: hasDecimals ? 2 : 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(hasDecimals ? 2 : 0)}`;
  }
}

export function getSavingsAmount(price: MoneyV2, compareAt: MoneyV2 | null | undefined): MoneyV2 | null {
  if (!compareAt) return null;
  const p = Number(price.amount);
  const c = Number(compareAt.amount);
  if (!Number.isFinite(p) || !Number.isFinite(c) || c <= p) return null;
  return {
    amount: String(c - p),
    currencyCode: price.currencyCode,
  };
}

interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}

async function shopifyFetch<T>(
  query: string,
  variables: Record<string, unknown> = {}
): Promise<T> {
  const config = getShopifyConfig();
  if (!config.configured) {
    throw new Error(config.message);
  }

  const endpoint = `https://${config.storeDomain}/api/${config.apiVersion}/graphql.json`;

  const response = await fetch(endpoint, {
    method: 'POST',
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': config.publicToken,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error(
        'Shopify rejected the access token. Double-check that you copied the Public Storefront access token and enabled product & cart permissions.'
      );
    }
    throw new Error(`Could not reach Shopify (status ${response.status}). Please try again.`);
  }

  const json = (await response.json()) as GraphQLResponse<T>;
  if (json.errors && json.errors.length > 0) {
    throw new Error(json.errors[0].message || 'Shopify returned an error.');
  }
  if (!json.data) {
    throw new Error('Shopify returned an empty response.');
  }

  return json.data;
}

const PRODUCT_FRAGMENT = `
  id
  handle
  title
  description
  descriptionHtml
  productType
  vendor
  tags
  availableForSale
  updatedAt
  priceRange {
    minVariantPrice {
      amount
      currencyCode
    }
    maxVariantPrice {
      amount
      currencyCode
    }
  }
  compareAtPriceRange {
    minVariantPrice {
      amount
      currencyCode
    }
  }
  images(first: 20) {
    nodes {
      id
      url
      altText
    }
  }
  options {
    id
    name
    values
  }
  variants(first: 100) {
    nodes {
      id
      title
      availableForSale
      currentlyNotInStock
      price {
        amount
        currencyCode
      }
      compareAtPrice {
        amount
        currencyCode
      }
      image {
        id
        url
        altText
      }
      selectedOptions {
        name
        value
      }
    }
  }
  metafields(identifiers: [
    { namespace: "reviews", key: "rating" },
    { namespace: "reviews", key: "rating_count" }
  ]) {
    namespace
    key
    value
  }
`;

const GET_PRODUCTS_QUERY = `
  query GetProducts($first: Int!, $after: String) {
    products(first: $first, after: $after) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        ${PRODUCT_FRAGMENT}
      }
    }
  }
`;

const CART_FRAGMENT = `
  id
  checkoutUrl
  totalQuantity
  cost {
    subtotalAmount {
      amount
      currencyCode
    }
    totalAmount {
      amount
      currencyCode
    }
  }
  lines(first: 50) {
    nodes {
      id
      quantity
      cost {
        totalAmount {
          amount
          currencyCode
        }
        amountPerQuantity {
          amount
          currencyCode
        }
      }
      merchandise {
        ... on ProductVariant {
          id
          title
          availableForSale
          price {
            amount
            currencyCode
          }
          compareAtPrice {
            amount
            currencyCode
          }
          image {
            id
            url
            altText
          }
          selectedOptions {
            name
            value
          }
          product {
            id
            handle
            title
          }
        }
      }
    }
  }
`;

const GET_CART_QUERY = `
  query GetCart($cartId: ID!) {
    cart(id: $cartId) {
      ${CART_FRAGMENT}
    }
  }
`;

const CART_CREATE_MUTATION = `
  mutation CartCreate($lines: [CartLineInput!]) {
    cartCreate(input: { lines: $lines }) {
      cart {
        ${CART_FRAGMENT}
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_LINES_ADD_MUTATION = `
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        ${CART_FRAGMENT}
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_LINES_UPDATE_MUTATION = `
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        ${CART_FRAGMENT}
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_LINES_REMOVE_MUTATION = `
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        ${CART_FRAGMENT}
      }
      userErrors {
        field
        message
      }
    }
  }
`;

interface RawMetafield {
  namespace?: string;
  key?: string;
  value?: string;
}

interface RawProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml?: string;
  productType: string;
  vendor: string;
  tags: string[];
  availableForSale: boolean;
  updatedAt: string;
  priceRange: ShopifyProduct['priceRange'];
  compareAtPriceRange: ShopifyProduct['compareAtPriceRange'];
  images: { nodes: ShopifyImage[] };
  options: ShopifyProductOption[];
  variants: { nodes: ShopifyVariant[] };
  metafields?: Array<RawMetafield | null>;
}

interface RawCart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: ShopifyCart['cost'];
  lines: { nodes: ShopifyCartLine[] };
}

function parseReviewMetafields(metafields: Array<RawMetafield | null> | undefined): ShopifyReviewSummary | null {
  if (!Array.isArray(metafields)) return null;
  let average: number | null = null;
  let count: number | null = null;

  for (const field of metafields) {
    if (!field || typeof field.value !== 'string') continue;
    if (field.namespace === 'reviews' && field.key === 'rating') {
      try {
        const parsed = JSON.parse(field.value) as { value?: string | number };
        const num = Number(parsed?.value);
        if (Number.isFinite(num) && num > 0 && num <= 5) {
          average = Math.round(num * 10) / 10;
        }
      } catch {
        const num = Number(field.value);
        if (Number.isFinite(num) && num > 0 && num <= 5) {
          average = Math.round(num * 10) / 10;
        }
      }
    } else if (field.namespace === 'reviews' && field.key === 'rating_count') {
      const num = Math.floor(Number(field.value));
      if (Number.isFinite(num) && num > 0) {
        count = num;
      }
    }
  }

  if (average === null || count === null || count <= 0) return null;
  return { average, count };
}

function mapProduct(raw: RawProduct): ShopifyProduct {
  const safeImages = (raw.images?.nodes ?? []).filter((img) => isSafeHttpsUrl(img.url));
  const safeVariants = (raw.variants?.nodes ?? []).map((variant) => ({
    ...variant,
    image: variant.image && isSafeHttpsUrl(variant.image.url) ? variant.image : null,
  }));

  return {
    id: raw.id,
    handle: raw.handle,
    title: raw.title,
    description: raw.description ?? '',
    descriptionHtml: raw.descriptionHtml ?? '',
    productType: raw.productType ?? '',
    vendor: raw.vendor ?? '',
    tags: raw.tags ?? [],
    availableForSale: Boolean(raw.availableForSale),
    updatedAt: raw.updatedAt,
    priceRange: raw.priceRange,
    compareAtPriceRange: raw.compareAtPriceRange,
    images: safeImages,
    options: raw.options ?? [],
    variants: safeVariants,
    reviewSummary: parseReviewMetafields(raw.metafields),
  };
}

function mapCart(raw: RawCart | null | undefined): ShopifyCart | null {
  const safeCheckoutUrl = resolveCheckoutUrl(raw?.checkoutUrl);
  if (!raw || !safeCheckoutUrl) return null;
  const safeLines = (raw.lines?.nodes ?? []).map((line) => ({
    ...line,
    merchandise: {
      ...line.merchandise,
      image:
        line.merchandise.image && isSafeHttpsUrl(line.merchandise.image.url)
          ? line.merchandise.image
          : null,
    },
  }));
  return {
    id: raw.id,
    checkoutUrl: safeCheckoutUrl,
    totalQuantity: raw.totalQuantity ?? 0,
    cost: raw.cost,
    lines: safeLines,
  };
}

export async function fetchAllProducts(): Promise<ShopifyProduct[]> {
  const products: ShopifyProduct[] = [];
  let hasNextPage = true;
  let after: string | null = null;
  let pageCount = 0;

  while (hasNextPage && pageCount < 10) {
    const data: {
      products: {
        pageInfo: { hasNextPage: boolean; endCursor: string | null };
        nodes: RawProduct[];
      };
    } = await shopifyFetch(GET_PRODUCTS_QUERY, { first: 50, after });

    const nodes = data.products?.nodes ?? [];
    for (const node of nodes) {
      products.push(mapProduct(node));
    }

    hasNextPage = Boolean(data.products?.pageInfo?.hasNextPage);
    after = data.products?.pageInfo?.endCursor ?? null;
    pageCount += 1;
  }

  return products;
}

export async function fetchCart(cartId: string): Promise<ShopifyCart | null> {
  const data = await shopifyFetch<{ cart: RawCart | null }>(GET_CART_QUERY, { cartId });
  return mapCart(data.cart);
}

export async function createCart(
  merchandiseId: string,
  quantity: number
): Promise<ShopifyCart> {
  const data = await shopifyFetch<{
    cartCreate: { cart: RawCart | null; userErrors: Array<{ message: string }> };
  }>(CART_CREATE_MUTATION, {
    lines: [{ merchandiseId, quantity }],
  });

  const userError = data.cartCreate?.userErrors?.[0]?.message;
  if (userError) throw new Error(userError);

  const cart = mapCart(data.cartCreate?.cart);
  if (!cart) throw new Error('Could not create Shopify cart.');
  return cart;
}

export async function addCartLines(
  cartId: string,
  merchandiseId: string,
  quantity: number
): Promise<ShopifyCart> {
  const data = await shopifyFetch<{
    cartLinesAdd: { cart: RawCart | null; userErrors: Array<{ message: string }> };
  }>(CART_LINES_ADD_MUTATION, {
    cartId,
    lines: [{ merchandiseId, quantity }],
  });

  const userError = data.cartLinesAdd?.userErrors?.[0]?.message;
  if (userError) throw new Error(userError);

  const cart = mapCart(data.cartLinesAdd?.cart);
  if (!cart) throw new Error('Could not update Shopify cart.');
  return cart;
}

export async function updateCartLineQuantity(
  cartId: string,
  lineId: string,
  quantity: number
): Promise<ShopifyCart> {
  const data = await shopifyFetch<{
    cartLinesUpdate: { cart: RawCart | null; userErrors: Array<{ message: string }> };
  }>(CART_LINES_UPDATE_MUTATION, {
    cartId,
    lines: [{ id: lineId, quantity }],
  });

  const userError = data.cartLinesUpdate?.userErrors?.[0]?.message;
  if (userError) throw new Error(userError);

  const cart = mapCart(data.cartLinesUpdate?.cart);
  if (!cart) throw new Error('Could not update item quantity.');
  return cart;
}

export async function removeCartLine(cartId: string, lineId: string): Promise<ShopifyCart> {
  const data = await shopifyFetch<{
    cartLinesRemove: { cart: RawCart | null; userErrors: Array<{ message: string }> };
  }>(CART_LINES_REMOVE_MUTATION, {
    cartId,
    lineIds: [lineId],
  });

  const userError = data.cartLinesRemove?.userErrors?.[0]?.message;
  if (userError) throw new Error(userError);

  const cart = mapCart(data.cartLinesRemove?.cart);
  if (!cart) throw new Error('Could not remove item from cart.');
  return cart;
}

export function findMatchingVariant(
  product: ShopifyProduct,
  selectedOptions: Record<string, string>
): ShopifyVariant | null {
  if (!product.variants.length) return null;
  if (product.variants.length === 1) return product.variants[0];

  const exact = product.variants.find((variant) =>
    variant.selectedOptions.every(
      (opt) => selectedOptions[opt.name] === opt.value
    )
  );
  return exact ?? product.variants[0];
}

export function hasRealOptions(product: ShopifyProduct): boolean {
  if (product.options.length === 0) return false;
  if (
    product.options.length === 1 &&
    product.options[0].name === 'Title' &&
    product.options[0].values.length === 1 &&
    product.options[0].values[0] === 'Default Title'
  ) {
    return false;
  }
  return true;
}

export function getInitialSelectedOptions(product: ShopifyProduct): Record<string, string> {
  const preferredVariant =
    product.variants.find((v) => v.availableForSale) ?? product.variants[0];
  const initial: Record<string, string> = {};
  if (preferredVariant) {
    for (const opt of preferredVariant.selectedOptions) {
      initial[opt.name] = opt.value;
    }
  } else {
    for (const opt of product.options) {
      if (opt.values[0]) {
        initial[opt.name] = opt.values[0];
      }
    }
  }
  return initial;
}
