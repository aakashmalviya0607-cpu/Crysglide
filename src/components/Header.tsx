import React, { useState } from 'react';
import { AppView, BRAND_LOGOS } from '../data/product';

interface HeaderProps {
  view: AppView;
  bagCount: number;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onOpenBag: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  view,
  bagCount,
  onNavigate,
  onOpenBag,
}) => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  return (
    <div className="sticky top-0 z-30">
      {showAnnouncement && (
        <div className="bg-gradient-to-r from-pine-950 via-cobalt-700 to-leaf-700 text-white h-9 px-4 flex items-center justify-between gap-4 text-xs font-medium">
          <div className="flex-1 text-center truncate">
            Discreet pan-India delivery in 2–7 days · Secure payments with Razorpay, UPI, Cards &amp; COD
          </div>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="text-white/80 hover:text-white transition-colors shrink-0 p-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      )}

      <header className="bg-surface/95 backdrop-blur-md border-b border-border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Logo */}
          <button
            type="button"
            onClick={() => onNavigate('storefront', 'top')}
            aria-label="Ripkart home"
            className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 rounded-sm whitespace-nowrap shrink-0"
          >
            <img
              src={BRAND_LOGOS.primary}
              alt="Ripkart"
              className="h-8 sm:h-9 w-auto object-contain mix-blend-multiply"
            />
          </button>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium">
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('storefront', 'products');
              }}
              className={`hover:text-cobalt-600 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                view === 'product'
                  ? 'text-cobalt-600 underline underline-offset-8 decoration-cobalt-600'
                  : 'text-ink-muted'
              }`}
            >
              Shop
            </a>
            <a
              href="#fit-check"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('storefront', 'fit-check');
              }}
              className="text-ink-muted hover:text-cobalt-600 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Where to use
            </a>
            <a
              href="#why-crysglide"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('storefront', 'why-crysglide');
              }}
              className="text-ink-muted hover:text-cobalt-600 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Compare
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                if (view === 'product') onNavigate('product', 'how-to-use');
                else onNavigate('storefront', 'how-it-works');
              }}
              className="text-ink-muted hover:text-cobalt-600 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              How to use
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                if (view === 'product') onNavigate('product', 'faq');
                else onNavigate('storefront', 'faq');
              }}
              className="text-ink-muted hover:text-cobalt-600 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <button
            id="open-bag-btn"
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag (${bagCount} items)`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-cobalt-600 text-white text-sm font-semibold hover:bg-cobalt-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              shopping_bag
            </span>
            <span>Bag</span>
            <span className="font-mono text-xs tabular-nums text-mint-200">
              {bagCount}
            </span>
          </button>
        </div>
      </header>
    </div>
  );
};
