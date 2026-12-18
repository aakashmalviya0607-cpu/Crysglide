import React, { useEffect, useRef } from 'react';
import { CRYSGLIDE_PRODUCT } from '../data/product';

interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddAndOpenBag: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  isOpen,
  onClose,
  onAddAndOpenBag,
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

  return (
    <dialog
      ref={dialogRef}
      id="quickview-modal"
      aria-labelledby="qv-title"
      aria-describedby="qv-desc qv-body"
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
        <div>
          <h2 id="qv-title" className="font-headline text-title-lg text-light-on-surface">
            {CRYSGLIDE_PRODUCT.name}
          </h2>
          <p id="qv-desc" className="font-mono text-mono-md text-light-primary tabular-nums">
            ₹{CRYSGLIDE_PRODUCT.prepaidPrice.toLocaleString('en-IN')} prepaid · ₹
            {CRYSGLIDE_PRODUCT.codPrice.toLocaleString('en-IN')} COD
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product specs"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      <div id="qv-body" className="flex flex-col gap-gutter-sm mb-gutter-lg">
        <p className="font-body text-body-md text-light-on-surface-variant">
          {CRYSGLIDE_PRODUCT.summary}
        </p>
        <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant list-disc pl-5">
          {CRYSGLIDE_PRODUCT.specs.map((spec) => (
            <li key={spec}>{spec}</li>
          ))}
        </ul>
      </div>

      <footer className="flex items-center justify-end gap-gutter-sm">
        <button
          type="button"
          onClick={onClose}
          className="px-gutter-md py-2.5 rounded-md bg-light-surface-container-low text-light-on-surface font-label text-label-lg hover:bg-light-surface-container transition-colors"
        >
          <span>Close</span>
        </button>
        <button
          type="button"
          onClick={onAddAndOpenBag}
          className="px-gutter-lg py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
        >
          <span>Add to bag</span>
        </button>
      </footer>
    </dialog>
  );
};
