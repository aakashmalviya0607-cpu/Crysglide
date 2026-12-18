import React from 'react';
import { AppView, BRAND_LOGOS } from '../data/product';

interface FooterProps {
  view: AppView;
}

export const Footer: React.FC<FooterProps> = ({ view }) => {
  const maxWidthClass = view === 'checkout' ? 'max-w-6xl' : 'max-w-7xl';
  const guaranteeText =
    view === 'storefront' ? '30-day skin comfort guarantee' : '24-hour return policy';

  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant py-gutter-xl">
      <div
        className={`${maxWidthClass} mx-auto px-gutter-md lg:px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg`}
      >
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <img
              src={BRAND_LOGOS.primary}
              alt="Ripkart"
              className="h-8 w-auto object-contain mix-blend-multiply"
            />
            <span className="font-body text-body-sm text-light-on-surface-variant">
              · Bengaluru, India
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Painless nano-crystal grooming built for Indian students and Gen Z. Support: care@ripkart.in
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            UPI · Cards · Cash on Delivery
          </span>
          <span className="font-label text-label-sm text-light-primary">{guaranteeText}</span>
        </div>
      </div>
    </footer>
  );
};
