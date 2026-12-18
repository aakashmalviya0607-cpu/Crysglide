import React, { useEffect, useRef } from 'react';
import { BRAND_LOGOS, CRYSGLIDE_PRODUCT } from '../data/product';

interface BagModalProps {
  isOpen: boolean;
  bagQty: number;
  onClose: () => void;
  onIncrement: () => void;
  onDecrement: () => void;
  onProceedToCheckout: () => void;
}

export const BagModal: React.FC<BagModalProps> = ({
  isOpen,
  bagQty,
  onClose,
  onIncrement,
  onDecrement,
  onProceedToCheckout,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const subtotalPrepaid = bagQty * CRYSGLIDE_PRODUCT.prepaidPrice;

  return (
    <dialog
      ref={dialogRef}
      id="bag-modal"
      aria-labelledby="bag-title"
      aria-describedby="bag-body"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="m-auto rounded-xl bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant p-gutter-lg max-w-lg w-[calc(100%-2rem)] shadow-xl backdrop:bg-light-inverse-surface/60"
    >
      <header className="flex items-start justify-between gap-gutter-md mb-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <img
            src={BRAND_LOGOS.mark}
            alt="Ripkart mark"
            className="w-9 h-9 rounded-md object-cover shrink-0"
          />
          <div>
            <h2 id="bag-title" className="font-headline text-title-lg text-light-on-surface">
              Your Ripkart bag
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              ₹100 off on prepaid orders · Delivery in 2–7 days
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close shopping bag"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      <div id="bag-body" className="flex flex-col gap-gutter-md mb-gutter-lg">
        {bagQty > 0 ? (
          <div className="flex items-center justify-between gap-gutter-md p-gutter-sm rounded-md bg-light-surface-container-low border border-light-surface-variant">
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-light-on-surface">
                {CRYSGLIDE_PRODUCT.name}
              </span>
              <span className="font-mono text-body-sm text-light-primary tabular-nums">
                ₹{CRYSGLIDE_PRODUCT.prepaidPrice.toLocaleString('en-IN')} prepaid (₹
                {CRYSGLIDE_PRODUCT.codPrice.toLocaleString('en-IN')} COD) × {bagQty}
              </span>
            </div>
            <div className="flex items-center gap-gutter-xs shrink-0">
              <button
                type="button"
                onClick={onDecrement}
                aria-label={`Decrease ${CRYSGLIDE_PRODUCT.name}`}
                className="w-8 h-8 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container transition-colors"
              >
                -
              </button>
              <button
                type="button"
                onClick={onIncrement}
                aria-label={`Increase ${CRYSGLIDE_PRODUCT.name}`}
                className="w-8 h-8 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container transition-colors"
              >
                +
              </button>
            </div>
          </div>
        ) : (
          <div className="py-gutter-lg text-center font-body text-body-md text-light-on-surface-variant">
            Your bag is empty. Add Crysglide Pad (Pack of 2) to get started.
          </div>
        )}
      </div>

      <footer className="flex items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-surface-variant">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Prepaid total (₹100 off/pack)
          </span>
          <span className="font-mono text-mono-md text-light-primary tabular-nums">
            ₹{subtotalPrepaid.toLocaleString('en-IN')}
          </span>
        </div>
        <button
          type="button"
          disabled={bagQty === 0}
          onClick={onProceedToCheckout}
          className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container disabled:pointer-events-none disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
        >
          <span>Proceed to delivery</span>
        </button>
      </footer>
    </dialog>
  );
};
