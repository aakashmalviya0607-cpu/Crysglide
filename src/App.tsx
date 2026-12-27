import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppView } from './data/product';
import { getPolicyDocument, isPolicySlug, PolicySlug } from './data/policies';
import {
  addCartLines,
  createCart,
  fetchAllProducts,
  fetchCart,
  getShopifyConfig,
  isSafeHttpsUrl,
  removeCartLine,
  ShopifyCart,
  ShopifyProduct,
  ShopifyVariant,
  updateCartLineQuantity,
} from './lib/shopify';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BagModal } from './components/BagModal';
import { QuickViewModal } from './components/QuickViewModal';
import { StorefrontPage } from './pages/StorefrontPage';
import { ProductPage } from './pages/ProductPage';
import { PolicyPage } from './pages/PolicyPage';
import { Snowfall } from './components/Snowfall';
import {
  markInitialPageViewTracked,
  trackAddToCart,
  trackInitiateCheckout,
  trackPageView,
  trackViewContent,
} from './lib/metaPixel';

const CART_ID_STORAGE_KEY = 'ripkart_shopify_cart_id';

function parseHashRoute(): {
  view: AppView;
  handle: string | null;
  policySlug: PolicySlug;
} {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('policy/')) {
    const slug = hash.slice('policy/'.length);
    return {
      view: 'policy',
      handle: null,
      policySlug: isPolicySlug(slug) ? slug : 'returns',
    };
  }
  if (hash.startsWith('product/')) {
    const handle = decodeURIComponent(hash.slice('product/'.length));
    return { view: 'product', handle: handle || null, policySlug: 'returns' };
  }
  if (hash === 'product') {
    return { view: 'product', handle: null, policySlug: 'returns' };
  }
  return { view: 'storefront', handle: null, policySlug: 'returns' };
}

function getSavedCartId(): string | null {
  try {
    return window.localStorage.getItem(CART_ID_STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveCartId(cartId: string | null): void {
  try {
    if (cartId) {
      window.localStorage.setItem(CART_ID_STORAGE_KEY, cartId);
    } else {
      window.localStorage.removeItem(CART_ID_STORAGE_KEY);
    }
  } catch {
    // Ignore storage failures in restricted contexts
  }
}

export default function App() {
  const configStatus = useMemo(() => getShopifyConfig(), []);

  const initialRoute = useMemo(() => parseHashRoute(), []);
  const [view, setView] = useState<AppView>(initialRoute.view);
  const [activeProductHandle, setActiveProductHandle] = useState<string | null>(
    initialRoute.handle
  );
  const [activePolicySlug, setActivePolicySlug] = useState<PolicySlug>(
    initialRoute.policySlug
  );

  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState<boolean>(configStatus.configured);
  const [productsError, setProductsError] = useState<string | null>(null);

  const [cart, setCart] = useState<ShopifyCart | null>(null);
  const [isUpdatingCart, setIsUpdatingCart] = useState(false);
  const [cartError, setCartError] = useState<string | null>(null);

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [quickViewTarget, setQuickViewTarget] = useState<{
    product: ShopifyProduct;
    variant: ShopifyVariant | null;
  } | null>(null);

  const loadProducts = useCallback(async () => {
    if (!configStatus.configured) {
      setIsLoadingProducts(false);
      setProducts([]);
      setProductsError(null);
      return;
    }

    setIsLoadingProducts(true);
    setProductsError(null);
    try {
      const liveProducts = await fetchAllProducts();
      setProducts(liveProducts);
    } catch {
      setProductsError('We could not refresh the catalog right now. Please try again in a moment.');
    } finally {
      setIsLoadingProducts(false);
    }
  }, [configStatus.configured]);

  const hydrateCart = useCallback(async () => {
    if (!configStatus.configured) return;
    const savedId = getSavedCartId();
    if (!savedId) return;
    try {
      const existing = await fetchCart(savedId);
      if (existing) {
        setCart(existing);
      } else {
        saveCartId(null);
        setCart(null);
      }
    } catch {
      saveCartId(null);
      setCart(null);
    }
  }, [configStatus.configured]);

  useEffect(() => {
    loadProducts();
    hydrateCart();
  }, [loadProducts, hydrateCart]);

  useEffect(() => {
    if (!configStatus.configured) return;

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        loadProducts();
      }
    };
    const handleFocus = () => {
      loadProducts();
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', handleFocus);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', handleFocus);
    };
  }, [configStatus.configured, loadProducts]);

  const activeProduct = useMemo(() => {
    if (!products.length) return null;
    if (activeProductHandle) {
      return products.find((p) => p.handle === activeProductHandle) ?? null;
    }
    return products[0] ?? null;
  }, [products, activeProductHandle]);

  useEffect(() => {
    if (view === 'product' && activeProduct) {
      document.title = `${activeProduct.title} — Ripkart`;
    } else if (view === 'policy') {
      document.title = `${getPolicyDocument(activePolicySlug).title} — Ripkart`;
    } else {
      document.title = 'Ripkart — Smooth Skin, Zero Burn';
    }
  }, [view, activeProduct, activePolicySlug]);

  const currentRouteKey = `${view}:${activeProductHandle ?? ''}:${activePolicySlug}`;
  const hasTrackedInitialPageViewRef = useRef(false);
  useEffect(() => {
    if (!hasTrackedInitialPageViewRef.current) {
      hasTrackedInitialPageViewRef.current = true;
      markInitialPageViewTracked(currentRouteKey);
      return;
    }
    trackPageView(currentRouteKey);
  }, [currentRouteKey]);

  const lastViewedProductIdRef = useRef<string | null>(null);
  useEffect(() => {
    if (view === 'product' && activeProduct) {
      if (lastViewedProductIdRef.current !== activeProduct.id) {
        lastViewedProductIdRef.current = activeProduct.id;
        trackViewContent(activeProduct);
      }
    } else {
      lastViewedProductIdRef.current = null;
    }
  }, [view, activeProduct]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashRoute();
      setView(next.view);
      setActiveProductHandle(next.handle);
      setActivePolicySlug(next.policySlug);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback((nextView: AppView, sectionId?: string) => {
    setView(nextView);
    const nextHash =
      nextView === 'storefront'
        ? sectionId && sectionId !== 'top'
          ? `#${sectionId}`
          : '#storefront'
        : activeProductHandle
          ? `#product/${encodeURIComponent(activeProductHandle)}`
          : '#product';

    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    window.setTimeout(() => {
      if (sectionId && sectionId !== 'top') {
        const el =
          document.getElementById(sectionId) ||
          (sectionId === 'product-image' ? document.getElementById('products') : null);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 40);
  }, [activeProductHandle]);

  const handleOpenProduct = useCallback((handle: string) => {
    setActiveProductHandle(handle);
    setView('product');
    const nextHash = `#product/${encodeURIComponent(handle)}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenPolicy = useCallback((slug: PolicySlug) => {
    setActivePolicySlug(slug);
    setView('policy');
    const nextHash = `#policy/${slug}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const cartActionInFlightRef = useRef(false);

  const handleAddVariantToBag = useCallback(
    async (variant: ShopifyVariant, qty: number): Promise<void> => {
      if (cartActionInFlightRef.current) return;
      cartActionInFlightRef.current = true;
      setCartError(null);
      setIsUpdatingCart(true);
      try {
        let updatedCart: ShopifyCart;
        if (cart?.id) {
          try {
            updatedCart = await addCartLines(cart.id, variant.id, qty);
          } catch {
            saveCartId(null);
            updatedCart = await createCart(variant.id, qty);
          }
        } else {
          updatedCart = await createCart(variant.id, qty);
        }
        saveCartId(updatedCart.id);
        setCart(updatedCart);
        const ownerProduct = products.find((p) =>
          p.variants.some((v) => v.id === variant.id),
        );
        trackAddToCart(variant, qty, ownerProduct?.title);
      } catch {
        setCartError('Could not add this item to your bag right now. Please try again.');
        setIsBagOpen(true);
      } finally {
        cartActionInFlightRef.current = false;
        setIsUpdatingCart(false);
      }
    },
    [cart, products]
  );

  const handleUpdateLineQty = useCallback(
    async (lineId: string, quantity: number) => {
      if (!cart?.id) return;
      setCartError(null);
      setIsUpdatingCart(true);
      try {
        const updatedCart = await updateCartLineQuantity(cart.id, lineId, quantity);
        setCart(updatedCart);
      } catch {
        setCartError('Could not update item quantity right now. Please try again.');
      } finally {
        setIsUpdatingCart(false);
      }
    },
    [cart]
  );

  const handleRemoveLine = useCallback(
    async (lineId: string) => {
      if (!cart?.id) return;
      setCartError(null);
      setIsUpdatingCart(true);
      try {
        const updatedCart = await removeCartLine(cart.id, lineId);
        setCart(updatedCart);
      } catch {
        setCartError('Could not remove this item right now. Please try again.');
      } finally {
        setIsUpdatingCart(false);
      }
    },
    [cart]
  );

  const handleBuyNow = useCallback(
    async (variant: ShopifyVariant, qty: number) => {
      if (cartActionInFlightRef.current) return;
      cartActionInFlightRef.current = true;
      setCartError(null);
      setIsUpdatingCart(true);
      try {
        const nextCart = cart?.id
          ? await addCartLines(cart.id, variant.id, qty).catch(() => createCart(variant.id, qty))
          : await createCart(variant.id, qty);
        saveCartId(nextCart.id);
        setCart(nextCart);
        trackInitiateCheckout(nextCart);

        const isEmbedded = (() => {
          try {
            return window.self !== window.top;
          } catch {
            return true;
          }
        })();

        if (!isEmbedded && isSafeHttpsUrl(nextCart.checkoutUrl)) {
          window.location.assign(nextCart.checkoutUrl);
        } else {
          setIsBagOpen(true);
        }
      } catch {
        setCartError('Could not start checkout right now. Please try again.');
        setIsBagOpen(true);
      } finally {
        cartActionInFlightRef.current = false;
        setIsUpdatingCart(false);
      }
    },
    [cart]
  );

  return (
    <div className="min-h-screen flex flex-col bg-midnight-950 text-ink font-body relative">
      <Snowfall />
      <Header
        view={view}
        bagCount={cart?.totalQuantity ?? 0}
        onNavigate={handleNavigate}
        onOpenBag={() => setIsBagOpen(true)}
      />

      {view === 'storefront' ? (
        <StorefrontPage
          configStatus={configStatus}
          products={products}
          isLoadingProducts={isLoadingProducts}
          productsError={productsError}
          isUpdatingCart={isUpdatingCart}
          onRefreshProducts={loadProducts}
          onNavigate={handleNavigate}
          onOpenProduct={handleOpenProduct}
          onAddVariantToBag={handleAddVariantToBag}
          onOpenQuickView={(product, variant) => {
            trackViewContent(product, variant);
            setQuickViewTarget({ product, variant });
          }}
        />
      ) : view === 'policy' ? (
        <PolicyPage
          slug={activePolicySlug}
          onSelectPolicy={handleOpenPolicy}
          onNavigate={handleNavigate}
        />
      ) : (
        <ProductPage
          product={activeProduct}
          isLoadingProducts={isLoadingProducts}
          isUpdatingCart={isUpdatingCart}
          onNavigate={handleNavigate}
          onAddVariantToBag={handleAddVariantToBag}
          onBuyNow={handleBuyNow}
          onOpenBag={() => setIsBagOpen(true)}
        />
      )}

      <Footer view={view} onNavigate={handleNavigate} onOpenPolicy={handleOpenPolicy} />

      <BagModal
        isOpen={isBagOpen}
        cart={cart}
        isUpdating={isUpdatingCart}
        error={cartError}
        onClose={() => setIsBagOpen(false)}
        onUpdateLineQty={handleUpdateLineQty}
        onRemoveLine={handleRemoveLine}
        onOpenProduct={handleOpenProduct}
      />

      <QuickViewModal
        isOpen={Boolean(quickViewTarget)}
        product={quickViewTarget?.product ?? null}
        selectedVariant={quickViewTarget?.variant ?? null}
        isAdding={isUpdatingCart}
        onClose={() => setQuickViewTarget(null)}
        onAddAndOpenBag={async () => {
          const targetVariant =
            quickViewTarget?.variant ??
            quickViewTarget?.product.variants.find((v) => v.availableForSale) ??
            quickViewTarget?.product.variants[0];
          setQuickViewTarget(null);
          if (targetVariant) {
            await handleAddVariantToBag(targetVariant, 1);
            setIsBagOpen(true);
          }
        }}
      />
    </div>
  );
}
