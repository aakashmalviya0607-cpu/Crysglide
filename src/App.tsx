import { useCallback, useEffect, useState } from 'react';
import { AppView } from './data/product';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BagModal } from './components/BagModal';
import { QuickViewModal } from './components/QuickViewModal';
import { StorefrontPage } from './pages/StorefrontPage';
import { ProductPage } from './pages/ProductPage';
import { CheckoutPage } from './pages/CheckoutPage';

const BAG_STORAGE_KEY = 'ripkart_crysglide_bag_qty';

function getInitialView(): AppView {
  const hash = window.location.hash.replace('#', '');
  if (hash.startsWith('product')) return 'product';
  if (hash.startsWith('checkout')) return 'checkout';
  return 'storefront';
}

function getInitialBagQty(): number {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    const parsed = raw ? parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export default function App() {
  const [view, setView] = useState<AppView>(getInitialView);
  const [bagQty, setBagQty] = useState<number>(getInitialBagQty);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, String(bagQty));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [bagQty]);

  useEffect(() => {
    const titles: Record<AppView, string> = {
      storefront: 'Ripkart — Crysglide Painless Crystal Hair Remover',
      product: 'Crysglide Pad, Pack of 2 (Him & Her) — Ripkart',
      checkout: 'Delivery & Checkout — Ripkart',
    };
    document.title = titles[view];
  }, [view]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('product')) setView('product');
      else if (hash.startsWith('checkout')) setView('checkout');
      else if (hash === '' || hash === 'storefront') setView('storefront');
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
        : nextView === 'product'
          ? sectionId
            ? `#product-${sectionId}`
            : '#product'
          : '#checkout';

    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    window.setTimeout(() => {
      if (sectionId && sectionId !== 'top') {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 40);
  }, []);

  const handleAddToBag = useCallback((qtyToAdd: number) => {
    setBagQty((prev) => prev + qtyToAdd);
  }, []);

  const handleProceedToCheckout = useCallback(() => {
    setIsBagOpen(false);
    setBagQty((prev) => (prev < 1 ? 1 : prev));
    handleNavigate('checkout');
  }, [handleNavigate]);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        view={view}
        bagCount={bagQty}
        onNavigate={handleNavigate}
        onOpenBag={() => setIsBagOpen(true)}
      />

      {view === 'storefront' && (
        <StorefrontPage
          onNavigate={handleNavigate}
          onAddToBag={handleAddToBag}
          onOpenQuickView={() => setIsQuickViewOpen(true)}
        />
      )}

      {view === 'product' && (
        <ProductPage
          onNavigate={handleNavigate}
          onAddToBag={handleAddToBag}
          onOpenBag={() => setIsBagOpen(true)}
        />
      )}

      {view === 'checkout' && (
        <CheckoutPage
          qty={bagQty}
          onUpdateQty={(newQty) => setBagQty(newQty)}
          onOrderSuccess={() => setBagQty(0)}
          onNavigate={handleNavigate}
        />
      )}

      <Footer view={view} />

      <BagModal
        isOpen={isBagOpen}
        bagQty={bagQty}
        onClose={() => setIsBagOpen(false)}
        onIncrement={() => setBagQty((q) => q + 1)}
        onDecrement={() => setBagQty((q) => Math.max(0, q - 1))}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <QuickViewModal
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        onAddAndOpenBag={() => {
          setBagQty((q) => q + 1);
          setIsQuickViewOpen(false);
          setIsBagOpen(true);
        }}
      />
    </div>
  );
}
