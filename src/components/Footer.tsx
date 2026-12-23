import React from 'react';
import { AppView, BRAND_LOGOS } from '../data/product';
import {
  BUSINESS_ADDRESS,
  POLICY_DOCUMENTS,
  PolicySlug,
  SUPPORT_EMAIL,
} from '../data/policies';

interface FooterProps {
  view: AppView;
  onNavigate?: (view: AppView, sectionId?: string) => void;
  onOpenPolicy?: (slug: PolicySlug) => void;
}

export const Footer: React.FC<FooterProps> = ({ view, onNavigate, onOpenPolicy }) => {
  const linkClass =
    'text-sm text-white/75 hover:text-mint-200 transition-colors duration-150 text-left';

  return (
    <footer className="bg-gradient-to-br from-midnight-950 via-midnight-900 to-midnight-800 text-white border-t border-gold-400/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="inline-flex items-center bg-surface rounded-md px-3 py-1.5 w-fit">
              <img
                src={BRAND_LOGOS.primary}
                alt="Ripkart"
                className="h-7 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-white/80 max-w-sm leading-relaxed">
              Reusable crystal-textured grooming for fine arm and leg hair—just apply a little
              water before rubbing. Shipped discreetly across India.
            </p>
            <p className="text-sm text-mint-200">
              Support:{' '}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="underline underline-offset-4 hover:text-white transition-colors"
              >
                {SUPPORT_EMAIL}
              </a>
            </p>
            <p className="text-xs text-white/65 max-w-sm leading-relaxed">
              {BUSINESS_ADDRESS}
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Explore
            </h3>
            <button
              type="button"
              onClick={() => onNavigate?.('storefront', 'products')}
              className={linkClass}
            >
              Shop catalog
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('storefront', 'fit-check')}
              className={linkClass}
            >
              Where to use
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('storefront', 'why-crysglide')}
              className={linkClass}
            >
              Compare options
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('storefront', 'how-it-works')}
              className={linkClass}
            >
              How to use
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate?.(view === 'product' ? 'product' : 'storefront', 'faq')
              }
              className={linkClass}
            >
              FAQ
            </button>
          </div>

          {/* Policies Column */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Policies
            </h3>
            {POLICY_DOCUMENTS.map((policy) => (
              <a
                key={policy.slug}
                href={`#policy/${policy.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenPolicy?.(policy.slug);
                }}
                className={linkClass}
              >
                {policy.navLabel}
              </a>
            ))}
          </div>

          {/* Payments & Promise */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Secure Payments &amp; Delivery
            </h3>
            <p className="text-sm text-white/80 leading-relaxed">
              Pay safely with <strong className="text-white font-semibold">Razorpay</strong> (UPI,
              Google Pay, PhonePe, Debit &amp; Credit Cards, Netbanking) or choose{' '}
              <strong className="text-white font-semibold">Cash on Delivery</strong>.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-2 text-xs text-mint-200">
              <span>Discreet packaging</span>
              <span aria-hidden="true">·</span>
              <span>2–7 day delivery</span>
              <span aria-hidden="true">·</span>
              <span>Razorpay &amp; COD</span>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <span>© 2026 Ripkart · India</span>
          <span>Encrypted payments powered by Razorpay · UPI · Cards · COD</span>
        </div>
      </div>
    </footer>
  );
};
