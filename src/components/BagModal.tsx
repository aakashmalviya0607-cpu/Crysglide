import React, { useEffect, useRef } from 'react';
import { BRAND_LOGOS } from '../data/product';
import { formatMoney, isSafeHttpsUrl, ShopifyCart } from '../lib/shopify';
import {
  BOGO_UNITS_PER_ORDER,
  HOLIDAY_THEME_ENABLED,
  IS_NEW_YEAR,
  PREPAID_DISCOUNT_AMOUNT,
  SEASON_COPY,
  getPrepaidPrice,
} from '../data/holiday';
import { ResilientImage } from './ResilientImage';
import { trackInitiateCheckout } from '../lib/metaPixel';

interface BagModalProps {
  isOpen: boolean;
  cart: ShopifyCart | null;
  isUpdating: boolean;
  error: string | null;
  onClose: () => void;
  onUpdateLineQty: (lineId: string, quantity: number) => void;
  onRemoveLine: (lineId: string) => void;
  onOpenProduct: (handle: string) => void;
}

function getCheckoutTarget(): '_blank' | '_self' {
  try {
    return window.self !== window.top ? '_blank' : '_self';
  } catch {
    return '_blank';
  }
}

export const BagModal: React.FC<BagModalProps> = ({
  isOpen,
  cart,
  isUpdating,
  error,
  onClose,
  onUpdateLineQty,
  onRemoveLine,
  onOpenProduct,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const lines = cart?.lines ?? [];
  const hasLines = lines.length > 0;
  const safeCheckoutUrl = cart && isSafeHttpsUrl(cart.checkoutUrl) ? cart.checkoutUrl : null;
  const subtotalText = cart ? formatMoney(cart.cost.subtotalAmount) : '₹0';
  const prepaidSubtotal = cart && hasLines ? getPrepaidPrice(cart.cost.subtotalAmount) : null;
  const totalPads = (cart?.totalQuantity ?? 0) * (IS_NEW_YEAR ? BOGO_UNITS_PER_ORDER : 1);
  const checkoutTarget = getCheckoutTarget();

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-pine-950/60 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Right-Edge Slide-Over Drawer */}
      <aside className="relative z-10 w-full max-w-md bg-surface h-full flex flex-col shadow-2xl border-l border-border-hairline animate-drawer-in">
        {/* Header */}
        <header className="px-6 py-5 border-b border-border-hairline flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={BRAND_LOGOS.mark}
              alt="Ripkart"
              className="w-8 h-8 rounded-md object-cover shrink-0"
            />
            <div>
              <h2
                id="bag-drawer-title"
                className="font-display text-lg font-semibold text-ink leading-tight"
              >
                Your bag
              </h2>
              <p className="text-xs text-ink-subtle tabular-nums">
                {cart?.totalQuantity ?? 0}{' '}
                {(cart?.totalQuantity ?? 0) === 1 ? 'item' : 'items'} · Discreet pan-India shipping
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        {/* Holiday Delivery & Offer Strip */}
        <div
          className={`px-6 py-3 border-b flex items-center gap-2 text-xs font-medium ${
            HOLIDAY_THEME_ENABLED
              ? 'bg-gold-100 border-gold-400/45 text-pine-950'
              : 'bg-mint-100 border-mint-200 text-pine-950'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[16px] shrink-0 ${
              HOLIDAY_THEME_ENABLED ? 'text-crimson-600' : 'text-leaf-600'
            }`}
            aria-hidden="true"
          >
            {HOLIDAY_THEME_ENABLED ? 'card_giftcard' : 'local_shipping'}
          </span>
          <span>
            {IS_NEW_YEAR
              ? hasLines
                ? `New Year offer: ${totalPads} pads will ship with your order`
                : 'New Year offer: 2 pads ship per item ordered'
              : HOLIDAY_THEME_ENABLED
                ? `${SEASON_COPY.saleName} price drop applied · Discreet 2–7 day delivery`
                : 'Discreet pan-India delivery · Arrives in 2–7 days'}
          </span>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
          {error && (
            <div
              role="alert"
              className="rounded-md bg-error-bg text-error-ink px-4 py-3 text-xs leading-relaxed"
            >
              {error}
            </div>
          )}

          {hasLines ? (
            lines.map((line) => {
              const variantLabel =
                line.merchandise.title && line.merchandise.title !== 'Default Title'
                  ? line.merchandise.title
                  : null;
              const lineImage = line.merchandise.image?.url;

              return (
                <div
                  key={line.id}
                  className="flex items-start gap-4 pb-4 border-b border-border-hairline last:border-b-0"
                >
                  {lineImage ? (
                    <ResilientImage
                      src={lineImage}
                      alt={line.merchandise.image?.altText || line.merchandise.product.title}
                      fallbackLabel={line.merchandise.product.title}
                      className="w-20 h-20 rounded-md object-cover border border-border-hairline bg-surface-muted shrink-0"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-md border border-border-hairline bg-surface-muted flex items-center justify-center text-pine-800 shrink-0">
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                        inventory_2
                      </span>
                    </div>
                  )}

                  <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenProduct(line.merchandise.product.handle);
                        }}
                        className="text-left font-display text-sm font-semibold text-ink hover:text-pine-800 transition-colors leading-snug line-clamp-2"
                      >
                        {line.merchandise.product.title}
                      </button>
                      <button
                        type="button"
                        disabled={isUpdating}
                        onClick={() => onRemoveLine(line.id)}
                        aria-label={`Remove ${line.merchandise.product.title}`}
                        className="text-ink-subtle hover:text-coral-600 disabled:opacity-50 transition-colors shrink-0 p-0.5"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          delete
                        </span>
                      </button>
                    </div>

                    {variantLabel && (
                      <span className="text-xs text-ink-subtle">{variantLabel}</span>
                    )}

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div className="inline-flex items-center border border-border-hairline rounded-md bg-cobalt-50">
                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() =>
                            line.quantity <= 1
                              ? onRemoveLine(line.id)
                              : onUpdateLineQty(line.id, line.quantity - 1)
                          }
                          aria-label={`Decrease quantity for ${line.merchandise.product.title}`}
                          className="w-8 h-8 flex items-center justify-center text-ink hover:bg-surface-muted rounded-l-md disabled:opacity-50 transition-colors"
                        >
                          −
                        </button>
                        <span className="w-7 text-center font-mono text-xs text-ink tabular-nums">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() => onUpdateLineQty(line.id, line.quantity + 1)}
                          aria-label={`Increase quantity for ${line.merchandise.product.title}`}
                          className="w-8 h-8 flex items-center justify-center text-ink hover:bg-surface-muted rounded-r-md disabled:opacity-50 transition-colors"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-mono text-sm font-semibold text-ink tabular-nums">
                        {formatMoney(line.cost.totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-12">
              <span className="material-symbols-outlined text-[40px] text-pine-800/60" aria-hidden="true">
                shopping_bag
              </span>
              <p className="font-display text-base font-semibold text-ink">Your bag is empty</p>
              <p className="text-sm text-ink-muted max-w-[26ch]">
                Add your favorite crystal grooming essential to continue.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-5 py-2.5 rounded-md bg-cobalt-600 text-white text-sm font-medium hover:bg-cobalt-700 transition-colors"
              >
                Continue shopping
              </button>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <footer className="px-6 py-5 border-t border-border-hairline bg-cobalt-50 flex flex-col gap-4">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <span className="font-display text-sm font-semibold text-pine-950">Subtotal</span>
                <p className="flex items-center gap-1 text-xs text-ink-subtle">
                  <span
                    className="material-symbols-outlined text-[14px] text-leaf-600 shrink-0"
                    aria-hidden="true"
                  >
                    local_shipping
                  </span>
                  <strong className="font-semibold text-leaf-700">Free shipping</strong>
                  <span aria-hidden="true">·</span>
                  <span>Inclusive of all taxes</span>
                </p>
              </div>
              <span className="font-mono text-xl font-semibold text-pine-950 tabular-nums">
                {subtotalText}
              </span>
            </div>

            {prepaidSubtotal && (
              <div className="rounded-lg bg-mint-100 border border-leaf-600/30 px-3.5 py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-pine-950 leading-snug">
                  <span
                    className="material-symbols-outlined text-[16px] text-leaf-700 shrink-0"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                  <span>
                    <strong className="font-semibold text-leaf-700">
                      Extra ₹{PREPAID_DISCOUNT_AMOUNT} off prepaid
                    </strong>{' '}
                    when paying via UPI, cards, or netbanking
                  </span>
                </div>
                <span className="font-mono text-sm font-bold text-leaf-700 tabular-nums shrink-0">
                  {formatMoney(prepaidSubtotal)}
                </span>
              </div>
            )}
          </div>

          {hasLines && safeCheckoutUrl && cart ? (
            <a
              href={safeCheckoutUrl}
              target={checkoutTarget}
              rel="noopener noreferrer"
              onClick={() => {
                if (!isUpdating) trackInitiateCheckout(cart);
              }}
              className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md text-white font-display text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 transition-colors whitespace-nowrap ${
                HOLIDAY_THEME_ENABLED
                  ? 'bg-crimson-600 hover:bg-crimson-700 focus-visible:ring-crimson-600 btn-holiday-shimmer'
                  : 'bg-cobalt-600 hover:bg-cobalt-700 focus-visible:ring-cobalt-600'
              } ${
                isUpdating ? 'pointer-events-none opacity-60' : ''
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                lock
              </span>
              <span>{isUpdating ? 'Updating bag…' : 'Proceed to checkout'}</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              className={`w-full inline-flex items-center justify-center px-6 py-3.5 rounded-md text-white font-display text-sm font-semibold opacity-40 pointer-events-none whitespace-nowrap ${
                HOLIDAY_THEME_ENABLED ? 'bg-crimson-600' : 'bg-cobalt-600'
              }`}
            >
              <span>Proceed to checkout</span>
            </button>
          )}

          <div className="flex items-center justify-center gap-2 text-xs text-ink-subtle">
            <span className="material-symbols-outlined text-[15px] text-leaf-600" aria-hidden="true">
              verified_user
            </span>
            <span>Secure payments by Razorpay · UPI · Cards · COD</span>
          </div>
        </footer>
      </aside>
    </div>
  );
};
