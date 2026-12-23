import React, { useState } from 'react';
import { AppView, BRAND_LOGOS } from '../data/product';
import { HOLIDAY_COUPON_CODE, HOLIDAY_THEME_ENABLED } from '../data/holiday';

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
        <div
          className={`h-9 px-4 flex items-center justify-between gap-4 text-xs font-medium text-white ${
            HOLIDAY_THEME_ENABLED
              ? 'bg-gradient-to-r from-crimson-700 via-leaf-700 to-crimson-700 border-b border-gold-400/25'
              : 'bg-gradient-to-r from-pine-950 via-cobalt-700 to-leaf-700'
          }`}
        >
          <div className="flex-1 text-center truncate">
            {HOLIDAY_THEME_ENABLED
              ? HOLIDAY_COUPON_CODE
                ? `Christmas Night Sale · Use code ${HOLIDAY_COUPON_CODE} at Razorpay checkout · Discreet 2–7 day delivery`
                : 'Christmas Night Sale · Festive offers available at Razorpay checkout · Discreet 2–7 day delivery'
              : 'Discreet pan-India delivery in 2–7 days · Secure payments with Razorpay, UPI, Cards & COD'}
          </div>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="text-white/80 hover:text-white transition-colors shrink-0 p-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-300 rounded"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      )}

      <header
        className={`backdrop-blur-md border-b ${
          HOLIDAY_THEME_ENABLED
            ? 'bg-midnight-950/90 border-gold-400/20 text-white'
            : 'bg-surface/95 border-border-hairline text-ink'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Logo */}
          <button
            type="button"
            onClick={() => onNavigate('storefront', 'top')}
            aria-label="Ripkart home"
            className={`flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-md whitespace-nowrap shrink-0 ${
              HOLIDAY_THEME_ENABLED ? 'bg-surface px-2.5 py-1 shadow-sm' : ''
            }`}
          >
            <img
              src={BRAND_LOGOS.primary}
              alt="Ripkart"
              className="h-7 sm:h-8 w-auto object-contain"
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
              className={`transition-colors duration-150 whitespace-nowrap shrink-0 ${
                HOLIDAY_THEME_ENABLED
                  ? view === 'product'
                    ? 'text-gold-300 underline underline-offset-8 decoration-gold-300'
                    : 'text-white/80 hover:text-gold-300'
                  : view === 'product'
                    ? 'text-cobalt-600 underline underline-offset-8 decoration-cobalt-600'
                    : 'text-ink-muted hover:text-cobalt-600'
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
              className={`transition-colors duration-150 whitespace-nowrap shrink-0 ${
                HOLIDAY_THEME_ENABLED
                  ? 'text-white/80 hover:text-gold-300'
                  : 'text-ink-muted hover:text-cobalt-600'
              }`}
            >
              Where to use
            </a>
            <a
              href="#why-crysglide"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('storefront', 'why-crysglide');
              }}
              className={`transition-colors duration-150 whitespace-nowrap shrink-0 ${
                HOLIDAY_THEME_ENABLED
                  ? 'text-white/80 hover:text-gold-300'
                  : 'text-ink-muted hover:text-cobalt-600'
              }`}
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
              className={`transition-colors duration-150 whitespace-nowrap shrink-0 ${
                HOLIDAY_THEME_ENABLED
                  ? 'text-white/80 hover:text-gold-300'
                  : 'text-ink-muted hover:text-cobalt-600'
              }`}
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
              className={`transition-colors duration-150 whitespace-nowrap shrink-0 ${
                HOLIDAY_THEME_ENABLED
                  ? 'text-white/80 hover:text-gold-300'
                  : 'text-ink-muted hover:text-cobalt-600'
              }`}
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
            className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-white text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 transition-colors duration-150 whitespace-nowrap shrink-0 ${
              HOLIDAY_THEME_ENABLED
                ? 'bg-crimson-600 hover:bg-crimson-700 btn-holiday-shimmer'
                : 'bg-cobalt-600 hover:bg-cobalt-700'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              shopping_bag
            </span>
            <span>Bag</span>
            <span
              className={`font-mono text-xs tabular-nums ${
                HOLIDAY_THEME_ENABLED ? 'text-gold-300' : 'text-mint-200'
              }`}
            >
              {bagCount}
            </span>
          </button>
        </div>
      </header>
    </div>
  );
};
