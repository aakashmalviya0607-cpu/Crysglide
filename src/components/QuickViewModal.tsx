import React, { useEffect, useRef } from 'react';
import {
  formatMoney,
  getSavingsAmount,
  ShopifyProduct,
  ShopifyVariant,
} from '../lib/shopify';
import { getShortProductSummary } from './FormattedDescription';
import { getDiscountPercent, HOLIDAY_THEME_ENABLED } from '../data/holiday';

interface QuickViewModalProps {
  isOpen: boolean;
  product: ShopifyProduct | null;
  selectedVariant: ShopifyVariant | null;
  isAdding: boolean;
  onClose: () => void;
  onAddAndOpenBag: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  isOpen,
  product,
  selectedVariant,
  isAdding,
  onClose,
  onAddAndOpenBag,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && product && !dialog.open) {
      dialog.showModal();
    } else if ((!isOpen || !product) && dialog.open) {
      dialog.close();
    }
  }, [isOpen, product]);

  const activePrice = selectedVariant?.price ?? product?.priceRange.minVariantPrice;
  const activeCompareAt = selectedVariant?.compareAtPrice;
  const savings = activePrice ? getSavingsAmount(activePrice, activeCompareAt) : null;
  const discountPct = activePrice ? getDiscountPercent(activePrice, activeCompareAt) : null;
  const isAvailable = selectedVariant
    ? selectedVariant.availableForSale
    : Boolean(product?.availableForSale);

  const metaParts: string[] = [];
  if (product?.vendor) metaParts.push(product.vendor);
  if (product?.productType) metaParts.push(product.productType);
  metaParts.push(isAvailable ? 'In stock' : 'Sold out');

  return (
    <dialog
      ref={dialogRef}
      id="quickview-modal"
      aria-labelledby="qv-title"
      aria-describedby="qv-body"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="m-auto rounded-xl bg-surface text-ink border border-border-hairline p-6 sm:p-8 max-w-lg w-[calc(100%-2rem)] shadow-2xl backdrop:bg-pine-950/60"
    >
      {product && (
        <>
          <header className="flex items-start justify-between gap-4 pb-4 border-b border-border-hairline">
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
                {metaParts.map((part, idx) => (
                  <React.Fragment key={part}>
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span className={part === 'Sold out' ? 'text-coral-600' : ''}>{part}</span>
                  </React.Fragment>
                ))}
              </div>
              <h2 id="qv-title" className="font-display text-xl font-semibold text-ink">
                {product.title}
              </h2>
              <div className="flex items-baseline gap-2.5 pt-1">
                <span className="font-mono text-lg font-semibold text-cobalt-700 tabular-nums">
                  {formatMoney(activePrice)}
                </span>
                {savings && activeCompareAt && (
                  <>
                    <span className="font-mono text-sm text-ink-subtle line-through tabular-nums">
                      {formatMoney(activeCompareAt)}
                    </span>
                    <span className="text-xs font-semibold text-crimson-600">
                      Save {formatMoney(savings)}
                      {discountPct ? ` · ${discountPct}% OFF` : ''}
                    </span>
                  </>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </header>

          <div id="qv-body" className="py-5 flex flex-col gap-4">
            {selectedVariant && selectedVariant.title !== 'Default Title' && (
              <div className="text-sm text-ink-muted">
                Selected option:{' '}
                <strong className="font-semibold text-ink">{selectedVariant.title}</strong>
              </div>
            )}

            {product.description && (
              <p className="text-sm text-ink-muted leading-relaxed">
                {getShortProductSummary(product.description, 220)}
              </p>
            )}

            <div className="pt-3 border-t border-border-hairline grid grid-cols-2 gap-3 text-xs text-ink-muted">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-leaf-600" aria-hidden="true">
                  verified_user
                </span>
                <span>Razorpay secured</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-leaf-600" aria-hidden="true">
                  local_shipping
                </span>
                <span>2–7 day delivery</span>
              </div>
            </div>
          </div>

          <footer className="flex items-center justify-end gap-3 pt-4 border-t border-border-hairline">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-md bg-cobalt-50 text-pine-950 text-sm font-medium hover:bg-cobalt-100 transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              disabled={!isAvailable || isAdding}
              onClick={onAddAndOpenBag}
              className={`px-6 py-2.5 rounded-md text-white text-sm font-semibold disabled:opacity-50 disabled:pointer-events-none transition-colors ${
                HOLIDAY_THEME_ENABLED
                  ? 'bg-crimson-600 hover:bg-crimson-700 btn-holiday-shimmer'
                  : 'bg-cobalt-600 hover:bg-cobalt-700'
              }`}
            >
              {!isAvailable ? 'Sold out' : isAdding ? 'Adding…' : 'Add to bag'}
            </button>
          </footer>
        </>
      )}
    </dialog>
  );
};
