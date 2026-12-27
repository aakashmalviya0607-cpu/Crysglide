import React from 'react';
import { formatMoney, MoneyV2 } from '../lib/shopify';
import {
  getPrepaidPrice,
  IS_NEW_YEAR,
  PREPAID_DISCOUNT_AMOUNT,
} from '../data/holiday';

interface PrepaidVsCodCardProps {
  price: MoneyV2 | null | undefined;
  variant?: 'compact' | 'full';
  darkSurface?: boolean;
}

export const PrepaidVsCodCard: React.FC<PrepaidVsCodCardProps> = ({
  price,
  variant = 'compact',
  darkSurface = false,
}) => {
  const prepaidPrice = getPrepaidPrice(price);
  if (!price || !prepaidPrice) return null;

  if (variant === 'compact') {
    return (
      <div
        className="rounded-xl border border-border-hairline overflow-hidden bg-surface"
        aria-label="Prepaid versus Cash on Delivery savings comparison"
      >
        <div className="grid grid-cols-2 divide-x divide-border-hairline">
          {/* Prepaid option */}
          <div className="p-3 bg-mint-100/90 flex flex-col gap-1">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[11px] font-bold uppercase tracking-wide text-leaf-700">
                Prepaid
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-leaf-600 text-white whitespace-nowrap">
                Save ₹{PREPAID_DISCOUNT_AMOUNT}
              </span>
            </div>
            <span className="font-mono text-lg font-bold text-pine-950 tabular-nums leading-tight">
              {formatMoney(prepaidPrice)}
            </span>
            <span className="text-[11px] font-medium text-leaf-700 leading-snug">
              UPI, cards &amp; netbanking
            </span>
          </div>

          {/* COD option */}
          <div className="p-3 bg-cobalt-50/70 flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-subtle">
              COD
            </span>
            <span className="font-mono text-lg font-semibold text-pine-950 tabular-nums leading-tight">
              {formatMoney(price)}
            </span>
            <span className="text-[11px] text-ink-subtle leading-snug">
              Pay cash at doorstep
            </span>
          </div>
        </div>
        <div className="px-3 py-1.5 border-t border-border-hairline bg-surface text-[11px] text-ink-muted flex items-center gap-1.5">
          <span
            className="material-symbols-outlined text-[14px] text-leaf-600 shrink-0"
            aria-hidden="true"
          >
            verified
          </span>
          <span>
            {IS_NEW_YEAR
              ? `2 pads included on both · ₹${PREPAID_DISCOUNT_AMOUNT} off applies automatically online.`
              : `₹${PREPAID_DISCOUNT_AMOUNT} off applies automatically when you pay online at checkout.`}
          </span>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label="Compare Prepaid and Cash on Delivery"
      className={`rounded-2xl border p-6 sm:p-8 flex flex-col gap-6 ${
        darkSurface
          ? 'bg-midnight-900/90 border-gold-400/30 shadow-2xl'
          : 'bg-surface border-border-hairline shadow-sm'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span
            className={`text-xs font-semibold uppercase tracking-wider ${
              darkSurface ? 'text-gold-300' : 'text-leaf-700'
            }`}
          >
            {IS_NEW_YEAR ? 'Smart checkout savings' : 'Smart checkout savings'}
          </span>
          <h3
            className={`font-display text-2xl font-bold tracking-[-0.02em] ${
              darkSurface ? 'text-white' : 'text-pine-950'
            }`}
          >
            Prepaid vs Cash on Delivery
          </h3>
        </div>
        <p
          className={`text-xs sm:text-sm max-w-md ${
            darkSurface ? 'text-white/75' : 'text-ink-muted'
          }`}
        >
          {IS_NEW_YEAR ? 'Both options ship 2 pads (1 paid + 1 free) with discreet 2–7 day delivery. Save ' : 'Same discreet unbranded 2–7 day delivery on both. Save '}
          <strong className={darkSurface ? 'text-mint-200 font-semibold' : 'text-leaf-700 font-semibold'}>
            ₹{PREPAID_DISCOUNT_AMOUNT} more
          </strong>{' '}
          when you pay online at Razorpay checkout.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {/* Prepaid Winner Card */}
        <div className="rounded-xl border-2 border-leaf-600 bg-mint-100 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-8 h-8 rounded-lg bg-leaf-600 text-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-[18px]">verified</span>
                </span>
                <div>
                  <h4 className="font-display text-base font-bold text-pine-950 leading-tight">
                    Pay Online (Prepaid)
                  </h4>
                  <span className="text-[11px] font-medium text-leaf-700">
                    {IS_NEW_YEAR ? 'Best New Year BOGO value' : 'Recommended · Best price'}
                  </span>
                </div>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-leaf-600 text-white whitespace-nowrap">
                Save ₹{PREPAID_DISCOUNT_AMOUNT}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
              <span className="font-mono text-3xl font-bold text-pine-950 tabular-nums">
                {formatMoney(prepaidPrice)}
              </span>
              <span className="font-mono text-sm text-ink-subtle line-through tabular-nums">
                {formatMoney(price)}
              </span>
            </div>
          </div>

          <ul className="flex flex-col gap-2 pt-3 border-t border-leaf-700/20 text-xs sm:text-sm text-pine-950">
            {IS_NEW_YEAR && (
              <li className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-[16px] text-leaf-700 shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span>2 Crysglide pads packed (1 paid + 1 FREE)</span>
              </li>
            )}
            <li className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[16px] text-leaf-700 shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>Extra ₹{PREPAID_DISCOUNT_AMOUNT} discount applied automatically</span>
            </li>
            <li className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[16px] text-leaf-700 shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>UPI, Google Pay, PhonePe, Cards &amp; Netbanking</span>
            </li>
          </ul>
        </div>

        {/* COD Standard Card */}
        <div className="rounded-xl border border-border-hairline bg-surface p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-8 h-8 rounded-lg bg-cobalt-100 text-cobalt-700 flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-[18px]">payments</span>
                </span>
                <div>
                  <h4 className="font-display text-base font-bold text-pine-950 leading-tight">
                    Cash on Delivery (COD)
                  </h4>
                  <span className="text-[11px] font-medium text-ink-subtle">
                    Pay cash at your doorstep
                  </span>
                </div>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-cobalt-50 text-ink-muted border border-border-hairline whitespace-nowrap">
                Standard
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
              <span className="font-mono text-3xl font-bold text-pine-950 tabular-nums">
                {formatMoney(price)}
              </span>
            </div>
          </div>

          <ul className="flex flex-col gap-2 pt-3 border-t border-border-hairline text-xs sm:text-sm text-ink-muted">
            {IS_NEW_YEAR && (
              <li className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-[16px] text-cobalt-600 shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span>2 Crysglide pads packed (1 paid + 1 FREE)</span>
              </li>
            )}
            <li className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[16px] text-ink-subtle shrink-0"
                aria-hidden="true"
              >
                remove_circle_outline
              </span>
              <span>Does not include the extra ₹{PREPAID_DISCOUNT_AMOUNT} online discount</span>
            </li>
            <li className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[16px] text-cobalt-600 shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>Discreet unbranded packaging · 2–7 day delivery</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
