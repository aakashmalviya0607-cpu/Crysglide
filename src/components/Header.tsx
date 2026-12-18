import React from 'react';
import { AppView, BRAND_LOGOS } from '../data/product';

interface HeaderProps {
  view: AppView;
  bagCount: number;
  onNavigate: (view: AppView, hash?: string) => void;
  onOpenBag: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  view,
  bagCount,
  onNavigate,
  onOpenBag,
}) => {
  if (view === 'checkout') {
    return (
      <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-md lg:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('product')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to product</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('storefront')}
            aria-label="Ripkart home"
            className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm whitespace-nowrap shrink-0"
          >
            <img
              src={BRAND_LOGOS.primary}
              alt="Ripkart"
              className="h-9 w-auto object-contain mix-blend-multiply"
            />
          </button>

          <div className="flex items-center gap-gutter-xs text-light-primary whitespace-nowrap shrink-0">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              lock
            </span>
            <span className="hidden sm:inline font-label text-label-sm">Secure checkout</span>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('storefront', 'top')}
          aria-label="Ripkart home"
          className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm whitespace-nowrap shrink-0"
        >
          <img
            src={BRAND_LOGOS.primary}
            alt="Ripkart"
            className="h-9 w-auto object-contain mix-blend-multiply"
          />
        </button>

        {view === 'storefront' ? (
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('storefront', 'products');
              }}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Crysglide Pad
            </a>
            <a
              href="#mission"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('storefront', 'mission');
              }}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Our mission
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('storefront', 'how-it-works');
              }}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              How Crysglide works
            </a>
          </nav>
        ) : (
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('storefront', 'products');
              }}
              className="font-label text-label-lg text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Products
            </a>
            <a
              href="#mission"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('storefront', 'mission');
              }}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Our mission
            </a>
            <a
              href="#how-to-use"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('product', 'how-to-use');
              }}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              How to use
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('product', 'faq');
              }}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>
        )}

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            id="open-bag-btn"
            type="button"
            onClick={onOpenBag}
            aria-label="Open shopping bag"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
              shopping_bag
            </span>
            <span>Bag</span>
            <span
              id="bag-count-badge"
              role="status"
              className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm tabular-nums"
            >
              <span>{bagCount}</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
