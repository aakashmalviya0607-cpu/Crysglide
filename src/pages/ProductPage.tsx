import React, { useEffect, useMemo, useState } from 'react';
import {
  AppView,
  FAQ_ITEMS,
  FIRST_GLIDE_CHECKLIST,
  HOW_TO_USE_STEPS,
  SAFETY_GUIDELINES,
  TRUST_HIGHLIGHTS,
} from '../data/product';
import {
  findMatchingVariant,
  formatMoney,
  getInitialSelectedOptions,
  getSavingsAmount,
  hasRealOptions,
  ShopifyProduct,
  ShopifyReviewSummary,
  ShopifyVariant,
} from '../lib/shopify';
import { ResilientImage } from '../components/ResilientImage';
import {
  FormattedDescription,
  getShortProductSummary,
} from '../components/FormattedDescription';
import { SantaSleigh } from '../components/SantaSleigh';
import { HolidayCountdown } from '../components/HolidayCountdown';
import { PrepaidVsCodCard } from '../components/PrepaidVsCodCard';
import { CustomerReviews } from '../components/CustomerReviews';
import { RatingSummaryInline } from '../components/RatingSummaryInline';
import { MIN_REVIEWS_TO_DISPLAY } from '../data/reviews';
import {
  BOGO_UNITS_PER_ORDER,
  HOLIDAY_IMAGES,
  HOLIDAY_THEME_ENABLED,
  IS_NEW_YEAR,
  PREPAID_DISCOUNT_AMOUNT,
  SEASON_COPY,
  getDiscountPercent,
  getPrepaidPrice,
} from '../data/holiday';

interface ProductPageProps {
  product: ShopifyProduct | null;
  isLoadingProducts: boolean;
  isUpdatingCart: boolean;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onAddVariantToBag: (variant: ShopifyVariant, qty: number) => Promise<void>;
  onBuyNow: (variant: ShopifyVariant, qty: number) => Promise<void>;
  onOpenBag: () => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({
  product,
  isLoadingProducts,
  isUpdatingCart,
  onNavigate,
  onAddVariantToBag,
  onBuyNow,
  onOpenBag,
}) => {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedQty, setSelectedQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [checkedSafety, setCheckedSafety] = useState<Record<string, boolean>>({});
  const [liveReviewSummary, setLiveReviewSummary] = useState<ShopifyReviewSummary | null>(null);
  const rawReviewSummary = liveReviewSummary ?? product?.reviewSummary ?? null;
  const effectiveReviewSummary =
    rawReviewSummary && rawReviewSummary.count >= MIN_REVIEWS_TO_DISPLAY
      ? rawReviewSummary
      : null;

  useEffect(() => {
    if (product) {
      setSelectedOptions(getInitialSelectedOptions(product));
      setActiveImageIdx(0);
      setSelectedQty(1);
    }
  }, [product?.id]);

  const activeVariant = useMemo(() => {
    if (!product) return null;
    return findMatchingVariant(product, selectedOptions);
  }, [product, selectedOptions]);

  const shortSummary = useMemo(
    () => (product ? getShortProductSummary(product.description, 175) : ''),
    [product?.description],
  );

  const checkedCount = useMemo(
    () => FIRST_GLIDE_CHECKLIST.filter((item) => checkedSafety[item.id]).length,
    [checkedSafety],
  );
  const allChecked = checkedCount === FIRST_GLIDE_CHECKLIST.length;

  if (isLoadingProducts && !product) {
    return (
      <main
        className={`flex-1 ${
          HOLIDAY_THEME_ENABLED ? 'bg-midnight-950' : 'bg-cobalt-50'
        }`}
      >
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-pulse">
            <div
              className={`lg:col-span-7 aspect-[4/3] rounded-2xl ${
                HOLIDAY_THEME_ENABLED ? 'bg-midnight-800' : 'bg-surface-subtle'
              }`}
            />
            <div
              className={`lg:col-span-5 h-[480px] rounded-2xl ${
                HOLIDAY_THEME_ENABLED ? 'bg-midnight-800' : 'bg-surface-subtle'
              }`}
            />
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="flex-1 bg-midnight-950">
        <div className="max-w-3xl w-full mx-auto px-4 sm:px-8 py-20">
          <div className="bg-surface border border-gold-400/35 rounded-2xl p-10 flex flex-col items-center text-center gap-4 shadow-2xl">
            <span
              className="material-symbols-outlined text-[40px] text-crimson-600"
              aria-hidden="true"
            >
              inventory_2
            </span>
            <h1 className="font-display text-2xl font-semibold text-pine-950">
              This product is no longer available
            </h1>
            <p className="text-sm text-ink-muted max-w-sm">
              It may have been sold out or removed from the catalog. Browse our storefront to see
              what&apos;s in stock.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('storefront', 'products')}
              className={`mt-2 px-6 py-3 rounded-md text-white text-sm font-semibold transition-colors ${
                HOLIDAY_THEME_ENABLED
                  ? 'bg-crimson-600 hover:bg-crimson-700 btn-holiday-shimmer'
                  : 'bg-cobalt-600 hover:bg-cobalt-700'
              }`}
            >
              Back to shop
            </button>
          </div>
        </div>
      </main>
    );
  }

  const images = product.images;
  const activeImage =
    activeImageIdx === -1 && activeVariant?.image
      ? activeVariant.image
      : images[activeImageIdx] ?? activeVariant?.image ?? images[0] ?? null;
  const activePrice = activeVariant?.price ?? product.priceRange.minVariantPrice;
  const activeCompareAt = activeVariant?.compareAtPrice ?? null;
  const savings = getSavingsAmount(activePrice, activeCompareAt);
  const discountPercent = getDiscountPercent(activePrice, activeCompareAt);
  const isAvailable = activeVariant ? activeVariant.availableForSale : product.availableForSale;
  const hasDescription = Boolean(
    product.descriptionHtml.trim() || product.description.trim(),
  );
  const careGuideImage = images[images.length - 1] ?? images[0] ?? null;

  const displayImageIndex = activeImageIdx >= 0 ? activeImageIdx : 0;

  const handlePrevImage = () => {
    if (images.length <= 1) return;
    setActiveImageIdx((curr) => {
      const safe = curr >= 0 ? curr : 0;
      return safe === 0 ? images.length - 1 : safe - 1;
    });
  };

  const handleNextImage = () => {
    if (images.length <= 1) return;
    setActiveImageIdx((curr) => {
      const safe = curr >= 0 ? curr : 0;
      return (safe + 1) % images.length;
    });
  };

  const handleOptionSelect = (optionName: string, value: string) => {
    const next = { ...selectedOptions, [optionName]: value };
    setSelectedOptions(next);
    const matched = findMatchingVariant(product, next);
    if (matched?.image?.url) {
      const idx = images.findIndex((i) => i.url === matched.image?.url);
      setActiveImageIdx(idx >= 0 ? idx : -1);
    }
  };

  const handleAddToCart = async () => {
    if (!activeVariant || !isAvailable) return;
    await onAddVariantToBag(activeVariant, selectedQty);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1600);
  };

  const toggleChecklistItem = (id: string) => {
    setCheckedSafety((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const totalLinePrice = {
    amount: String(Number(activePrice.amount) * selectedQty),
    currencyCode: activePrice.currencyCode,
  };
  const prepaidTotalPrice = getPrepaidPrice(totalLinePrice);
  const totalPads = selectedQty * (IS_NEW_YEAR ? BOGO_UNITS_PER_ORDER : 1);

  return (
    <main
      className={`flex-1 pb-24 lg:pb-0 ${
        HOLIDAY_THEME_ENABLED ? 'bg-midnight-950' : 'bg-cobalt-50'
      }`}
    >
      {/* 1. Starry Christmas Night Product Hero */}
      <section
        className={`relative overflow-hidden border-b ${
          HOLIDAY_THEME_ENABLED
            ? 'bg-midnight-950 border-gold-400/20'
            : 'bg-cobalt-50 border-border-hairline'
        }`}
      >
        {HOLIDAY_THEME_ENABLED && (
          <>
            <img
              src={HOLIDAY_IMAGES.nightSky.src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-midnight-950/90 via-midnight-900/82 to-midnight-950"
              aria-hidden="true"
            />
            <SantaSleigh />
          </>
        )}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-6 pb-12 lg:pb-16 flex flex-col gap-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className={`flex flex-wrap items-center gap-2 text-xs ${
              HOLIDAY_THEME_ENABLED ? 'text-white/70' : 'text-ink-subtle'
            }`}
          >
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('storefront', 'top');
              }}
              className={`transition-colors ${
                HOLIDAY_THEME_ENABLED ? 'hover:text-gold-300' : 'hover:text-cobalt-600'
              }`}
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('storefront', 'products');
              }}
              className={`transition-colors ${
                HOLIDAY_THEME_ENABLED ? 'hover:text-gold-300' : 'hover:text-cobalt-600'
              }`}
            >
              Shop
            </a>
            <span aria-hidden="true">/</span>
            <span
              className={`font-medium ${
                HOLIDAY_THEME_ENABLED ? 'text-gold-300' : 'text-ink'
              }`}
            >
              {product.title}
            </span>
          </nav>

          {/* Split Gallery + Sticky Buy Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Gallery Column */}
            <div className="lg:col-span-7 flex flex-col gap-4 lg:sticky lg:top-28">
              <div
                className={`relative rounded-2xl overflow-hidden bg-surface border shadow-2xl ${
                  HOLIDAY_THEME_ENABLED
                    ? 'border-gold-400/40 shadow-midnight-950/70'
                    : 'border-border-hairline shadow-sm'
                }`}
              >
                {activeImage ? (
                  <ResilientImage
                    src={activeImage.url}
                    alt={activeImage.altText || product.title}
                    fallbackLabel={product.title}
                    className="w-full aspect-[4/3] object-contain bg-surface"
                  />
                ) : (
                  <div className="w-full aspect-[4/3] flex items-center justify-center text-cobalt-600 bg-cobalt-50">
                    <span className="material-symbols-outlined text-[44px]" aria-hidden="true">
                      image
                    </span>
                  </div>
                )}

                {/* Discount Badge */}
                {HOLIDAY_THEME_ENABLED && discountPercent !== null && (
                  <div className="absolute top-4 left-4 rounded-lg bg-crimson-600 text-white border border-gold-300/70 px-3 py-1.5 shadow-lg flex items-center gap-1.5">
                    <span
                      className="material-symbols-outlined text-[15px] text-gold-300 animate-twinkle"
                      aria-hidden="true"
                    >
                      auto_awesome
                    </span>
                    <span className="font-mono text-sm font-bold tabular-nums">
                      {discountPercent}% OFF
                    </span>
                  </div>
                )}

                {/* Gallery Arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      aria-label="Previous product image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-midnight-950/75 hover:bg-midnight-950 text-white border border-white/20 backdrop-blur-sm flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                    >
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        chevron_left
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      aria-label="Next product image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-midnight-950/75 hover:bg-midnight-950 text-white border border-white/20 backdrop-blur-sm flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                    >
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        chevron_right
                      </span>
                    </button>
                    <span className="absolute bottom-3 right-3 rounded-md bg-midnight-950/75 text-white/95 border border-white/15 backdrop-blur-sm px-2.5 py-1 font-mono text-[11px] tabular-nums">
                      {displayImageIndex + 1} / {images.length}
                    </span>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div
                  className="grid grid-cols-4 sm:grid-cols-6 gap-3"
                  role="group"
                  aria-label="Product gallery thumbnails"
                >
                  {images.map((img, idx) => {
                    const active = idx === activeImageIdx;
                    return (
                      <button
                        key={img.id || img.url}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        aria-pressed={active}
                        className={`rounded-xl overflow-hidden bg-surface border p-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${
                          active
                            ? HOLIDAY_THEME_ENABLED
                              ? 'border-gold-400 ring-2 ring-gold-400/70 -translate-y-0.5'
                              : 'border-cobalt-600 ring-2 ring-cobalt-600/40'
                            : HOLIDAY_THEME_ENABLED
                              ? 'border-white/20 opacity-75 hover:opacity-100 hover:border-gold-300/60'
                              : 'border-border-hairline opacity-75 hover:opacity-100'
                        }`}
                      >
                        <ResilientImage
                          src={img.url}
                          alt={img.altText || product.title}
                          fallbackLabel={product.title}
                          className="w-full aspect-square object-cover rounded-[8px]"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Compact Grounded Spec Strip under gallery */}
              <div
                className={`grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1`}
              >
                {[
                  { label: '0 blades', sub: 'No sharp edges', tone: 'text-gold-300' },
                  { label: 'Dry skin', sub: 'No foam or water', tone: 'text-mint-200' },
                  { label: 'Razorpay', sub: 'UPI, cards & COD', tone: 'text-cobalt-100' },
                  { label: '2–7 days', sub: 'Discreet shipping', tone: 'text-coral-100' },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    className={`rounded-xl border px-3.5 py-3 flex flex-col gap-0.5 ${
                      HOLIDAY_THEME_ENABLED
                        ? 'bg-midnight-900/75 border-white/15 backdrop-blur-sm'
                        : 'bg-surface border-border-hairline'
                    }`}
                  >
                    <span
                      className={`font-mono text-sm font-semibold tabular-nums ${
                        HOLIDAY_THEME_ENABLED ? spec.tone : 'text-cobalt-700'
                      }`}
                    >
                      {spec.label}
                    </span>
                    <span
                      className={`text-[11px] leading-snug ${
                        HOLIDAY_THEME_ENABLED ? 'text-white/70' : 'text-ink-subtle'
                      }`}
                    >
                      {spec.sub}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Festive Sticky Buy Box */}
            <div
              className={`lg:col-span-5 rounded-2xl bg-surface border overflow-hidden shadow-2xl lg:sticky lg:top-28 ${
                HOLIDAY_THEME_ENABLED ? 'border-gold-400/45' : 'border-border-hairline'
              }`}
            >
              {HOLIDAY_THEME_ENABLED && (
                <div className="bg-gradient-to-r from-midnight-950 via-crimson-700 to-midnight-950 border-b border-gold-400/30 px-6 py-2.5 flex items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wide">
                    <span
                      className="material-symbols-outlined text-[15px] text-gold-300 animate-twinkle"
                      aria-hidden="true"
                    >
                      {IS_NEW_YEAR ? 'celebration' : 'auto_awesome'}
                    </span>
                    <span>{SEASON_COPY.kicker}</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-gold-300 tabular-nums whitespace-nowrap">
                    {IS_NEW_YEAR
                      ? `${totalPads} Pads Included`
                      : discountPercent !== null
                        ? `${discountPercent}% OFF`
                        : SEASON_COPY.offerShort}
                  </span>
                </div>
              )}

              <div className="p-6 sm:p-8 flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
                    {product.vendor && <span>{product.vendor}</span>}
                    {product.vendor && <span aria-hidden="true">·</span>}
                    {product.productType && (
                      <>
                        <span>{product.productType}</span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span
                      className={
                        isAvailable
                          ? 'text-leaf-700 font-semibold'
                          : 'text-coral-600 font-semibold'
                      }
                    >
                      {isAvailable ? 'In stock · Ready to ship' : 'Sold out'}
                    </span>
                  </div>

                  <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-pine-950 text-balance leading-tight">
                    {product.title}
                  </h1>

                  <div className="flex flex-col gap-0.5 pt-1">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-mono text-3xl font-bold text-pine-950 tabular-nums leading-none">
                        {prepaidTotalPrice
                          ? formatMoney(prepaidTotalPrice)
                          : formatMoney(totalLinePrice)}
                      </span>
                      <span className="text-sm font-medium text-leaf-700">
                        {prepaidTotalPrice ? 'prepaid' : 'COD'}
                      </span>
                      {activeCompareAt && savings && (
                        <span className="font-mono text-sm text-ink-subtle line-through tabular-nums">
                          {formatMoney({
                            amount: String(Number(activeCompareAt.amount) * selectedQty),
                            currencyCode: activeCompareAt.currencyCode,
                          })}
                        </span>
                      )}
                    </div>
                    {prepaidTotalPrice && (
                      <span className="text-xs text-ink-subtle tabular-nums">
                        {formatMoney(totalLinePrice)} COD
                      </span>
                    )}
                    <div className="pt-1">
                      <RatingSummaryInline
                        rating={effectiveReviewSummary?.average}
                        count={effectiveReviewSummary?.count}
                        tone="light"
                        onClick={() => scrollToSection('reviews')}
                      />
                    </div>
                  </div>
                  <p className="flex flex-wrap items-center gap-1.5 text-xs text-ink-subtle">
                    <span
                      className="material-symbols-outlined text-[15px] text-leaf-600 shrink-0"
                      aria-hidden="true"
                    >
                      local_shipping
                    </span>
                    <strong className="font-semibold text-leaf-700">Free shipping</strong>
                    <span aria-hidden="true">·</span>
                    <span>Inclusive of all taxes</span>
                    <span aria-hidden="true">·</span>
                    <span>2–7 day discreet delivery</span>
                  </p>
                  <PrepaidVsCodCard price={totalLinePrice} variant="compact" />
                </div>

                {/* Live Christmas Countdown inside sleek dark strip */}
                {HOLIDAY_THEME_ENABLED && (
                  <div className="rounded-xl bg-midnight-950 border border-gold-400/25 px-4 py-3.5 flex flex-col gap-2.5">
                    <HolidayCountdown />
                    <div className="pt-2 border-t border-white/10 flex items-center gap-2 text-xs text-white/85">
                      <span
                        className="material-symbols-outlined text-[15px] text-gold-300 shrink-0"
                        aria-hidden="true"
                      >
                        card_giftcard
                      </span>
                      <span>
                        {IS_NEW_YEAR
                          ? `Buy ${selectedQty}, get ${selectedQty} FREE — ${totalPads} pads will ship in your order. No coupon needed.`
                          : savings && activeCompareAt
                            ? `${SEASON_COPY.saleDropNote} price drop: down from ${formatMoney(activeCompareAt)} to ${formatMoney(activePrice)} — no coupon needed.`
                            : `${SEASON_COPY.saleDropNote} price already applied — no coupon needed.`}
                      </span>
                    </div>
                  </div>
                )}

                {hasRealOptions(product) && (
                  <div className="flex flex-col gap-4 pt-2 border-t border-border-hairline">
                    {product.options.map((option) => (
                      <div key={option.id} className="flex flex-col gap-2">
                        <span className="text-xs font-semibold text-ink">
                          {option.name}:{' '}
                          <span className="font-normal text-ink-muted">
                            {selectedOptions[option.name]}
                          </span>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {option.values.map((val) => {
                            const isSelected = selectedOptions[option.name] === val;
                            return (
                              <button
                                key={val}
                                type="button"
                                onClick={() => handleOptionSelect(option.name, val)}
                                aria-pressed={isSelected}
                                className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                                  isSelected
                                    ? HOLIDAY_THEME_ENABLED
                                      ? 'bg-crimson-600 text-white border border-crimson-600'
                                      : 'bg-cobalt-600 text-white border border-cobalt-600'
                                    : 'bg-cobalt-50 text-pine-950 border border-border-hairline hover:border-cobalt-600'
                                }`}
                              >
                                {val}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {shortSummary && (
                  <div className="flex flex-col gap-1.5">
                    <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                      {shortSummary}
                    </p>
                    {hasDescription && (
                      <a
                        href="#product-details"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection('product-details');
                        }}
                        className="text-xs font-semibold text-cobalt-600 hover:text-pine-950 underline underline-offset-4 w-fit"
                      >
                        Read full description
                      </a>
                    )}
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-stretch gap-3">
                    <div className="inline-flex items-center border border-border-hairline rounded-md bg-cobalt-50">
                      <button
                        type="button"
                        onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="w-10 h-12 flex items-center justify-center text-ink hover:bg-surface-muted rounded-l-md transition-colors"
                      >
                        −
                      </button>
                      <span className="w-9 text-center font-mono text-sm font-semibold text-ink tabular-nums">
                        {selectedQty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedQty((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="w-10 h-12 flex items-center justify-center text-ink hover:bg-surface-muted rounded-r-md transition-colors"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      disabled={!isAvailable || !activeVariant || isUpdatingCart}
                      onClick={handleAddToCart}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-white font-display text-sm font-semibold disabled:opacity-50 disabled:pointer-events-none transition-colors whitespace-nowrap shadow-md ${
                        HOLIDAY_THEME_ENABLED
                          ? 'bg-crimson-600 hover:bg-crimson-700 btn-holiday-shimmer shadow-crimson-700/25'
                          : 'bg-cobalt-600 hover:bg-cobalt-700'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        {justAdded ? 'check_circle' : 'shopping_bag'}
                      </span>
                      <span>
                        {!isAvailable
                          ? 'Sold out'
                          : justAdded
                            ? 'Added to bag'
                            : isUpdatingCart
                              ? 'Adding…'
                              : 'Add to bag'}
                      </span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={!isAvailable || !activeVariant || isUpdatingCart}
                      onClick={() => activeVariant && onBuyNow(activeVariant, selectedQty)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-mint-100 text-pine-950 border border-leaf-600/35 font-display text-sm font-semibold hover:bg-mint-200 disabled:opacity-50 disabled:pointer-events-none transition-colors whitespace-nowrap"
                    >
                      <span
                        className="material-symbols-outlined text-[17px] text-leaf-700"
                        aria-hidden="true"
                      >
                        lock
                      </span>
                      <span>Proceed to checkout</span>
                    </button>

                    {justAdded && (
                      <button
                        type="button"
                        onClick={onOpenBag}
                        className="shrink-0 px-4 py-3 rounded-md bg-cobalt-50 border border-cobalt-600/30 text-pine-950 text-xs font-semibold hover:border-cobalt-600 transition-colors whitespace-nowrap"
                      >
                        View bag
                      </button>
                    )}
                  </div>
                </div>

                {/* 4-Point Trust Grid */}
                <div className="pt-5 border-t border-border-hairline grid grid-cols-2 gap-x-4 gap-y-4">
                  {TRUST_HIGHLIGHTS.map((item) => (
                    <div key={item.title} className="flex items-start gap-2.5">
                      <span
                        className="material-symbols-outlined text-[18px] text-leaf-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-ink">{item.title}</span>
                        <span className="text-[11px] text-ink-subtle leading-snug">
                          {item.subtitle}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Editorial Product Description */}
      {hasDescription && (
        <section
          id="product-details"
          className="py-16 lg:py-20 bg-surface border-b border-border-hairline"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28">
              <div className="flex flex-col gap-2">
                <span
                  className={`text-xs font-semibold tracking-wide ${
                    HOLIDAY_THEME_ENABLED ? 'text-crimson-600' : 'text-cobalt-600'
                  }`}
                >
                  Product description
                </span>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-pine-950 text-balance">
                  Everything about {product.title}
                </h2>
              </div>

              <nav
                aria-label="Product sections"
                className="flex flex-col gap-1 pt-4 border-t border-border-hairline text-sm"
              >
                {[
                  { id: 'product-details', label: 'Overview & details', active: true },
                  { id: 'how-to-use', label: 'How to use & care', active: false },
                  { id: 'safety-notes', label: 'Before your first glide', active: false },
                  ...(effectiveReviewSummary
                    ? [{ id: 'reviews', label: 'Customer reviews', active: false }]
                    : []),
                  { id: 'faq', label: 'Frequently asked questions', active: false },
                ].map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className={`py-2.5 px-3.5 rounded-lg transition-colors ${
                      link.active
                        ? HOLIDAY_THEME_ENABLED
                          ? 'bg-crimson-100 text-crimson-700 font-semibold'
                          : 'bg-cobalt-50 text-cobalt-700 font-semibold'
                        : 'text-ink-muted hover:bg-cobalt-50 hover:text-pine-950 font-medium'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="rounded-xl bg-cobalt-50 border border-cobalt-100 p-4 flex items-center justify-between gap-3">
                <div className="flex flex-col">
                  <span className="font-mono text-lg font-bold text-pine-950 tabular-nums">
                    {formatMoney(activePrice)}
                  </span>
                  <span className="text-[11px] text-ink-subtle">
                    {isAvailable ? 'Ready to ship today' : 'Currently sold out'}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={!isAvailable || !activeVariant || isUpdatingCart}
                  onClick={handleAddToCart}
                  className={`px-4 py-2.5 rounded-md text-white text-xs font-semibold disabled:opacity-50 whitespace-nowrap transition-colors ${
                    HOLIDAY_THEME_ENABLED
                      ? 'bg-crimson-600 hover:bg-crimson-700'
                      : 'bg-cobalt-600 hover:bg-cobalt-700'
                  }`}
                >
                  Add to bag
                </button>
              </div>
            </div>

            <div className="lg:col-span-8">
              <FormattedDescription
                descriptionHtml={product.descriptionHtml}
                description={product.description}
              />
            </div>
          </div>
        </section>
      )}

      {/* 3. Midnight How to Use & Care */}
      <section
        id="how-to-use"
        className={`py-16 lg:py-24 border-b ${
          HOLIDAY_THEME_ENABLED
            ? 'bg-gradient-to-br from-midnight-900 via-midnight-800 to-pine-950 border-gold-400/20'
            : 'bg-cobalt-50 border-border-hairline'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-xl">
              <span
                className={`text-xs font-semibold tracking-wide ${
                  HOLIDAY_THEME_ENABLED ? 'text-gold-300' : 'text-cobalt-600'
                }`}
              >
                Usage guide
              </span>
              <h2
                className={`font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] ${
                  HOLIDAY_THEME_ENABLED ? 'text-white' : 'text-pine-950'
                }`}
              >
                How to use &amp; care
              </h2>
            </div>
            <p
              className={`text-sm max-w-sm leading-relaxed ${
                HOLIDAY_THEME_ENABLED ? 'text-white/75' : 'text-ink-muted'
              }`}
            >
              Follow these simple steps for clean, dry, gentle sessions with no blades or cream.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {careGuideImage && (
              <div
                className={`lg:col-span-5 rounded-2xl overflow-hidden bg-surface border shadow-xl ${
                  HOLIDAY_THEME_ENABLED ? 'border-gold-400/35' : 'border-border-hairline'
                }`}
              >
                <ResilientImage
                  src={careGuideImage.url}
                  alt={careGuideImage.altText || product.title}
                  fallbackLabel={product.title}
                  className="w-full aspect-square object-cover"
                />
              </div>
            )}

            <div
              className={`${
                careGuideImage ? 'lg:col-span-7' : 'lg:col-span-12'
              } grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch`}
            >
              {HOW_TO_USE_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className={`rounded-xl p-5 flex flex-col gap-2.5 border shadow-sm transition-transform hover:-translate-y-0.5 ${
                    item.fullWidth
                      ? 'sm:col-span-2 bg-mint-100 border-leaf-600/30'
                      : 'bg-surface border-border-hairline'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-bold tabular-nums px-2 py-0.5 rounded ${
                        idx === 0
                          ? 'bg-amber-100 text-amber-700'
                          : idx === 4
                            ? 'bg-mint-200/80 text-leaf-700'
                            : 'bg-cobalt-100 text-cobalt-700'
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>
                  <p className="text-sm text-ink leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive First-Glide Checklist + Safety Notes */}
      <section id="safety-notes" className="py-16 lg:py-24 bg-amber-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-coral-600 tracking-wide">
                Please read first
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-pine-950 text-balance">
                Good to know before your first glide
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed">
                We want every session to feel calm and comfortable. Keep these quick reminders in
                mind before you begin.
              </p>
            </div>

            <div className="bg-surface border border-amber-100 rounded-2xl p-6 divide-y divide-border-hairline shadow-sm">
              {SAFETY_GUIDELINES.map((item) => (
                <div
                  key={item.text}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3 text-sm text-ink-muted"
                >
                  <span
                    className={`material-symbols-outlined text-[18px] ${item.colorClass} shrink-0 mt-0.5`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span>
                    {item.boldPrefix && (
                      <strong className="font-semibold text-ink">{item.boldPrefix}</strong>
                    )}
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 5-Point Checklist */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="bg-surface border border-amber-100 rounded-2xl p-5 flex flex-col gap-3 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-sm font-semibold text-pine-950">
                  {allChecked ? 'All set for a gentle glide' : 'First-glide readiness checklist'}
                </span>
                <span
                  className={`font-mono text-sm font-semibold tabular-nums ${
                    allChecked ? 'text-leaf-700' : 'text-amber-700'
                  }`}
                >
                  {checkedCount} / {FIRST_GLIDE_CHECKLIST.length}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-amber-100 overflow-hidden">
                <div
                  className={`h-full origin-left transition-transform duration-200 ${
                    allChecked ? 'bg-leaf-600' : 'bg-amber-600'
                  }`}
                  style={{
                    transform: `scaleX(${checkedCount / FIRST_GLIDE_CHECKLIST.length})`,
                  }}
                />
              </div>
            </div>

            {FIRST_GLIDE_CHECKLIST.map((item) => {
              const checked = Boolean(checkedSafety[item.id]);
              return (
                <label
                  key={item.id}
                  className={`flex items-start gap-4 p-5 rounded-xl border cursor-pointer transition-all ${
                    checked
                      ? 'bg-mint-100 border-leaf-600/40'
                      : 'bg-surface border-amber-100 hover:border-amber-600'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleChecklistItem(item.id)}
                    className="sr-only"
                  />
                  <span
                    className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      checked
                        ? 'bg-leaf-600 border-leaf-600 text-white'
                        : 'bg-surface border-border-strong text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-[16px]">check</span>
                  </span>
                  <span
                    className={`text-sm sm:text-[15px] leading-relaxed ${
                      checked ? 'text-pine-950 font-medium' : 'text-ink'
                    }`}
                  >
                    {item.label}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Compact Festive Order & Delivery Banner */}
      {HOLIDAY_THEME_ENABLED && (
        <section className="bg-midnight-950 py-12 border-b border-gold-400/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="rounded-2xl overflow-hidden border border-gold-400/35 bg-gradient-to-r from-midnight-900 to-pine-950 grid grid-cols-1 md:grid-cols-12 items-stretch shadow-2xl">
              <div className="md:col-span-4 min-h-[180px] relative">
                <img
                  src={HOLIDAY_IMAGES.giftLights.src}
                  alt={HOLIDAY_IMAGES.giftLights.alt}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-transparent to-midnight-900/90"
                  aria-hidden="true"
                />
              </div>
              <div className="md:col-span-8 p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex flex-col gap-2 max-w-lg">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                    {IS_NEW_YEAR ? 'New Year Offer' : 'Festive checkout'}
                  </span>
                  <h2 className="font-display text-2xl font-bold text-white leading-snug">
                    Ready to order {product.title}?
                  </h2>
                  <p className="text-sm text-white/80">
                    {IS_NEW_YEAR
                      ? `${totalPads} pads ship with this order (buy ${selectedQty}, get ${selectedQty} free). `
                      : `${SEASON_COPY.saleDropNote} pricing is already applied—no coupon needed. `}
                    Save ₹{PREPAID_DISCOUNT_AMOUNT} automatically when paying online. Discreet delivery across India in 2–7 days.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!isAvailable || !activeVariant || isUpdatingCart}
                  onClick={() => activeVariant && onBuyNow(activeVariant, selectedQty)}
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-crimson-600 hover:bg-crimson-700 text-white font-display text-sm font-semibold btn-holiday-shimmer disabled:opacity-50 transition-colors whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    lock
                  </span>
                  <span>Proceed to checkout</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5.5 Customer Reviews & Trust Guarantees */}
      <CustomerReviews
        id="reviews"
        productId={product.id}
        productTitle={product.title}
        metafieldSummary={product.reviewSummary}
        surfaceTone="cobalt"
        onSummaryChange={setLiveReviewSummary}
      />

      {/* 6. Hairline FAQ Accordion */}
      <section
        id="faq"
        className={`py-16 lg:py-20 ${
          HOLIDAY_THEME_ENABLED
            ? 'bg-gradient-to-b from-midnight-900 to-midnight-950'
            : 'bg-cobalt-50'
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-8 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span
              className={`text-xs font-semibold tracking-wide ${
                HOLIDAY_THEME_ENABLED ? 'text-gold-300' : 'text-cobalt-600'
              }`}
            >
              Answers
            </span>
            <h2
              className={`font-display text-3xl font-semibold tracking-[-0.02em] ${
                HOLIDAY_THEME_ENABLED ? 'text-white' : 'text-pine-950'
              }`}
            >
              Frequently asked questions
            </h2>
          </div>

          <div className="bg-surface border border-border-hairline rounded-2xl px-6 sm:px-8 divide-y divide-border-hairline shadow-xl">
            {FAQ_ITEMS.map((faq) => (
              <details key={faq.question} open={faq.defaultOpen} className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base font-semibold text-pine-950 hover:text-cobalt-600 transition-colors">
                  <span>{faq.question}</span>
                  <span
                    className={`material-symbols-outlined text-[20px] shrink-0 transition-transform group-open:rotate-180 ${
                      HOLIDAY_THEME_ENABLED ? 'text-crimson-600' : 'text-cobalt-600'
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <p className="pt-3 text-sm text-ink-muted leading-relaxed max-w-prose">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Sticky Add-to-Bag Bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 lg:hidden px-4 py-3 border-t backdrop-blur-md flex items-center justify-between gap-3 ${
          HOLIDAY_THEME_ENABLED
            ? 'bg-midnight-950/95 border-gold-400/30'
            : 'bg-surface/95 border-border-hairline'
        }`}
      >
        <div className="flex flex-col min-w-0">
          <div className="flex items-baseline gap-1.5">
            <span
              className={`font-mono text-lg font-bold tabular-nums leading-none ${
                HOLIDAY_THEME_ENABLED ? 'text-gold-300' : 'text-pine-950'
              }`}
            >
              {prepaidTotalPrice ? formatMoney(prepaidTotalPrice) : formatMoney(totalLinePrice)}
            </span>
            <span
              className={`text-xs font-medium ${
                HOLIDAY_THEME_ENABLED ? 'text-white/85' : 'text-leaf-700'
              }`}
            >
              {prepaidTotalPrice ? 'prepaid' : 'COD'}
            </span>
          </div>
          <span
            className={`text-[11px] truncate tabular-nums mt-0.5 ${
              HOLIDAY_THEME_ENABLED ? 'text-white/70' : 'text-ink-subtle'
            }`}
          >
            {prepaidTotalPrice ? `${formatMoney(totalLinePrice)} COD` : product.title}
          </span>
        </div>

        <button
          type="button"
          disabled={!isAvailable || !activeVariant || isUpdatingCart}
          onClick={handleAddToCart}
          className={`shrink-0 inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-md text-white font-display text-sm font-semibold disabled:opacity-50 whitespace-nowrap ${
            HOLIDAY_THEME_ENABLED
              ? 'bg-crimson-600 hover:bg-crimson-700 btn-holiday-shimmer'
              : 'bg-cobalt-600 hover:bg-cobalt-700'
          }`}
        >
          <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
            {justAdded ? 'check_circle' : 'shopping_bag'}
          </span>
          <span>
            {!isAvailable ? 'Sold out' : justAdded ? 'Added' : 'Add to bag'}
          </span>
        </button>
      </div>
    </main>
  );
};
