import React, { useEffect, useMemo, useState } from 'react';
import {
  AppView,
  COMPARISON_ROWS,
  FAQ_ITEMS,
  FaqCategory,
  FIRST_GLIDE_CHECKLIST,
  FIT_CHECK_ITEMS,
  HERO_IMAGE,
  MISSION_IMAGE,
  QUICK_BENEFITS,
  RITUAL_STEPS,
  TRUST_HIGHLIGHTS,
} from '../data/product';
import {
  findMatchingVariant,
  formatMoney,
  getInitialSelectedOptions,
  getSavingsAmount,
  hasRealOptions,
  ShopifyConfigStatus,
  ShopifyProduct,
  ShopifyReviewSummary,
  ShopifyVariant,
} from '../lib/shopify';
import { ResilientImage } from '../components/ResilientImage';
import { getShortProductSummary } from '../components/FormattedDescription';
import { SantaSleigh } from '../components/SantaSleigh';
import { HolidayCountdown } from '../components/HolidayCountdown';
import { PrepaidVsCodCard } from '../components/PrepaidVsCodCard';
import { CustomerReviews } from '../components/CustomerReviews';
import { RatingSummaryInline } from '../components/RatingSummaryInline';
import { MIN_REVIEWS_TO_DISPLAY } from '../data/reviews';
import {
  BOGO_USE_CASES,
  HOLIDAY_IMAGES,
  HOLIDAY_THEME_ENABLED,
  IS_NEW_YEAR,
  PREPAID_DISCOUNT_AMOUNT,
  SEASON_COPY,
  getDiscountPercent,
  getPrepaidPrice,
} from '../data/holiday';

interface StorefrontPageProps {
  configStatus: ShopifyConfigStatus;
  products: ShopifyProduct[];
  isLoadingProducts: boolean;
  productsError: string | null;
  isUpdatingCart: boolean;
  onRefreshProducts: () => void;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onOpenProduct: (handle: string) => void;
  onAddVariantToBag: (variant: ShopifyVariant, qty: number) => Promise<void>;
  onOpenQuickView: (product: ShopifyProduct, variant: ShopifyVariant | null) => void;
}

const BENEFIT_TONES = {
  cobalt: {
    card: 'bg-cobalt-50 border-cobalt-100',
    icon: 'bg-cobalt-600 text-white',
    title: 'text-pine-950',
  },
  amber: {
    card: 'bg-amber-50 border-amber-100',
    icon: 'bg-amber-600 text-white',
    title: 'text-pine-950',
  },
  mint: {
    card: 'bg-mint-100 border-mint-200',
    icon: 'bg-leaf-600 text-white',
    title: 'text-pine-950',
  },
  coral: {
    card: 'bg-coral-100/75 border-coral-100',
    icon: 'bg-coral-500 text-white',
    title: 'text-pine-950',
  },
};

const RITUAL_ACCENTS = {
  amber: {
    panel: 'bg-amber-100 border-amber-600/25',
    badge: 'text-amber-700',
    iconBox: 'bg-amber-600 text-white',
    bar: 'bg-amber-600',
    divider: 'border-amber-700/15',
    activeBtn: 'bg-amber-50 border-amber-600 shadow-sm',
  },
  cobalt: {
    panel: 'bg-cobalt-100 border-cobalt-600/25',
    badge: 'text-cobalt-700',
    iconBox: 'bg-cobalt-600 text-white',
    bar: 'bg-cobalt-600',
    divider: 'border-cobalt-700/15',
    activeBtn: 'bg-cobalt-50 border-cobalt-600 shadow-sm',
  },
  mint: {
    panel: 'bg-mint-100 border-leaf-600/25',
    badge: 'text-leaf-700',
    iconBox: 'bg-leaf-600 text-white',
    bar: 'bg-leaf-600',
    divider: 'border-leaf-700/15',
    activeBtn: 'bg-mint-100/60 border-leaf-600 shadow-sm',
  },
};

const FAQ_TABS: { id: FaqCategory; label: string }[] = [
  { id: 'all', label: 'All questions' },
  { id: 'usage', label: 'Using it' },
  { id: 'safety', label: 'Safety' },
  { id: 'orders', label: 'Orders & COD' },
];

export const StorefrontPage: React.FC<StorefrontPageProps> = ({
  configStatus,
  products,
  isLoadingProducts,
  productsError,
  isUpdatingCart,
  onRefreshProducts,
  onNavigate,
  onOpenProduct,
  onAddVariantToBag,
  onOpenQuickView,
}) => {
  const featuredProduct = products[0] ?? null;
  const additionalProducts = products.slice(1);

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [selectedShowcaseIdx, setSelectedShowcaseIdx] = useState(0);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [activeRitualIdx, setActiveRitualIdx] = useState(0);
  const [activeFitId, setActiveFitId] = useState<string>(FIT_CHECK_ITEMS[0].id);
  const [checkedSafety, setCheckedSafety] = useState<Record<string, boolean>>({});
  const [faqCategory, setFaqCategory] = useState<FaqCategory>('all');
  const [liveReviewSummary, setLiveReviewSummary] = useState<ShopifyReviewSummary | null>(null);
  const rawReviewSummary = liveReviewSummary ?? featuredProduct?.reviewSummary ?? null;
  const effectiveReviewSummary =
    rawReviewSummary && rawReviewSummary.count >= MIN_REVIEWS_TO_DISPLAY
      ? rawReviewSummary
      : null;

  useEffect(() => {
    if (featuredProduct) {
      setSelectedOptions(getInitialSelectedOptions(featuredProduct));
      setSelectedShowcaseIdx(0);
    }
  }, [featuredProduct?.id]);

  const featuredVariant = useMemo(() => {
    if (!featuredProduct) return null;
    return findMatchingVariant(featuredProduct, selectedOptions);
  }, [featuredProduct, selectedOptions]);

  const showcaseImages = useMemo(() => featuredProduct?.images ?? [], [featuredProduct]);

  const activeShowcaseImage = useMemo(() => {
    if (featuredVariant?.image?.url && selectedShowcaseIdx === -1) {
      return featuredVariant.image;
    }
    return showcaseImages[selectedShowcaseIdx] ?? featuredVariant?.image ?? showcaseImages[0] ?? null;
  }, [featuredVariant, showcaseImages, selectedShowcaseIdx]);

  const featuredPrice = featuredVariant?.price ?? featuredProduct?.priceRange.minVariantPrice ?? null;
  const featuredCompareAt = featuredVariant?.compareAtPrice ?? null;
  const featuredSavings = featuredPrice ? getSavingsAmount(featuredPrice, featuredCompareAt) : null;
  const featuredDiscountPct = featuredPrice
    ? getDiscountPercent(featuredPrice, featuredCompareAt)
    : null;
  const featuredPrepaidPrice = featuredPrice ? getPrepaidPrice(featuredPrice) : null;
  const featuredAvailable = featuredVariant
    ? featuredVariant.availableForSale
    : Boolean(featuredProduct?.availableForSale);

  const activeRitual = RITUAL_STEPS[activeRitualIdx];
  const activeRitualStyle = RITUAL_ACCENTS[activeRitual.accent];
  const activeFit = FIT_CHECK_ITEMS.find((item) => item.id === activeFitId) ?? FIT_CHECK_ITEMS[0];

  const checkedCount = useMemo(
    () => FIRST_GLIDE_CHECKLIST.filter((item) => checkedSafety[item.id]).length,
    [checkedSafety],
  );
  const allChecked = checkedCount === FIRST_GLIDE_CHECKLIST.length;

  const filteredFaqs = useMemo(() => {
    if (faqCategory === 'all') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === faqCategory);
  }, [faqCategory]);

  const handleOptionSelect = (optionName: string, value: string) => {
    const next = { ...selectedOptions, [optionName]: value };
    setSelectedOptions(next);
    if (featuredProduct) {
      const matched = findMatchingVariant(featuredProduct, next);
      if (matched?.image?.url) {
        const idx = featuredProduct.images.findIndex((i) => i.url === matched.image?.url);
        setSelectedShowcaseIdx(idx >= 0 ? idx : -1);
      }
    }
  };

  const handleAddFeatured = async () => {
    if (!featuredVariant || !featuredVariant.availableForSale) return;
    await onAddVariantToBag(featuredVariant, 1);
    setJustAddedId(featuredVariant.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === featuredVariant.id ? null : curr));
    }, 1100);
  };

  const handleAddGridProduct = async (product: ShopifyProduct) => {
    const defaultVariant =
      product.variants.find((v) => v.availableForSale) ?? product.variants[0];
    if (!defaultVariant || !defaultVariant.availableForSale) {
      onOpenProduct(product.handle);
      return;
    }
    await onAddVariantToBag(defaultVariant, 1);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1100);
  };

  const toggleChecklistItem = (id: string) => {
    setCheckedSafety((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main id="top" className="flex-1">
      {/* 1. New Year 2027 BOGO Hero */}
      <section className="relative bg-midnight-950 border-b border-gold-400/25 overflow-hidden">
        {HOLIDAY_THEME_ENABLED && (
          <>
            <img
              src={HOLIDAY_IMAGES.nightSky.src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-midnight-950/95 via-midnight-950/80 to-midnight-950/55"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-midnight-950 to-transparent"
              aria-hidden="true"
            />
            <SantaSleigh />
          </>
        )}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-5 pt-2">
              {HOLIDAY_THEME_ENABLED && (
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-gold-300">
                  <span
                    className="material-symbols-outlined text-[16px] text-gold-400 animate-twinkle"
                    aria-hidden="true"
                  >
                    celebration
                  </span>
                  <span>{SEASON_COPY.kicker}</span>
                </div>
              )}

              <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white text-balance">
                {IS_NEW_YEAR
                  ? 'Buy 1, Get 1 Free this New Year.'
                  : 'Smooth skin, zero blades, zero salon bills.'}
              </h1>

              <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-lg text-pretty">
                {IS_NEW_YEAR
                  ? 'Pay for one Crysglide pad and receive a second one completely free—no coupon needed. Keep one at home, carry one in your bag, or gift the extra pad. Gentle dry-skin use, zero blades, discreet India delivery.'
                  : 'Meet Crysglide by Ripkart—a reusable crystal-textured pad made for fine arm and leg hair on dry skin. No sharp blades, no messy foam, and discreet delivery right to your doorstep.'}
              </p>

              {featuredPrice && (
                <div className="flex flex-col gap-0.5 pt-1">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-3xl sm:text-4xl font-bold text-gold-300 tabular-nums leading-none">
                      {featuredPrepaidPrice
                        ? formatMoney(featuredPrepaidPrice)
                        : formatMoney(featuredPrice)}
                    </span>
                    <span className="text-sm font-medium text-white/90">
                      {featuredPrepaidPrice ? 'prepaid' : 'COD'}
                    </span>
                  </div>
                  {featuredPrepaidPrice && (
                    <span className="text-xs sm:text-sm text-white/70 tabular-nums">
                      {formatMoney(featuredPrice)} COD
                    </span>
                  )}
                  <span className="text-xs text-white/60 flex items-center gap-1.5 pt-0.5">
                    <span className="font-semibold text-mint-200">Free shipping</span>
                    <span aria-hidden="true">·</span>
                    <span>Inclusive of all taxes</span>
                  </span>
                  <div className="pt-1">
                    <RatingSummaryInline
                      rating={effectiveReviewSummary?.average}
                      count={effectiveReviewSummary?.count}
                      tone="dark"
                      onClick={() => onNavigate('storefront', 'reviews')}
                    />
                  </div>
                </div>
              )}

              {HOLIDAY_THEME_ENABLED && (
                <div className="pt-1">
                  <HolidayCountdown />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#product-image"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('storefront', 'product-image');
                  }}
                  className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md text-white font-display text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-950 transition-colors duration-150 whitespace-nowrap ${
                    HOLIDAY_THEME_ENABLED
                      ? 'bg-crimson-600 hover:bg-crimson-700 focus-visible:ring-gold-400 btn-holiday-shimmer shadow-lg shadow-crimson-700/35'
                      : 'bg-cobalt-600 hover:bg-cobalt-700 focus-visible:ring-cobalt-500'
                  }`}
                >
                  <span>{SEASON_COPY.heroCta}</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>

                <a
                  href="#bogo-offer"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('storefront', IS_NEW_YEAR ? 'bogo-offer' : 'fit-check');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-md bg-white/10 text-white border border-gold-400/40 backdrop-blur-sm font-display text-sm font-semibold hover:bg-white/20 hover:border-gold-300 transition-colors whitespace-nowrap"
                >
                  <span>{IS_NEW_YEAR ? 'How the offer works' : 'Check where to use'}</span>
                </a>
              </div>
            </div>

            {/* Grounded Factual Highlight Strip */}
            <div className="pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-5">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-sm sm:text-base font-semibold text-gold-300">
                  0 blades
                </span>
                <span className="text-xs text-white/75 leading-snug">
                  No sharp edges or nicks
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-sm sm:text-base font-semibold text-mint-200">
                  Dry skin
                </span>
                <span className="text-xs text-white/75 leading-snug">
                  No water or cream needed
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-sm sm:text-base font-semibold text-cobalt-100">
                  {`₹${PREPAID_DISCOUNT_AMOUNT} off`}
                </span>
                <span className="text-xs text-white/75 leading-snug">
                  Auto on prepaid orders
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-sm sm:text-base font-semibold text-mint-200">
                  Free shipping
                </span>
                <span className="text-xs text-white/75 leading-snug">
                  Discreet 2–7 day delivery
                </span>
              </div>
            </div>
          </div>

          {/* New Year BOGO Duo Hero Showcase */}
          <div className="lg:col-span-6 flex">
            <div
              className={`relative w-full rounded-xl overflow-hidden bg-midnight-900 border shadow-2xl min-h-[340px] lg:min-h-[490px] ${
                HOLIDAY_THEME_ENABLED
                  ? 'border-gold-400/50 animate-hero-float shadow-midnight-950/70'
                  : 'border-border-hairline'
              }`}
            >
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackLabel={HERO_IMAGE.fallbackLabel}
                className="w-full h-full object-cover"
              />
              {!IS_NEW_YEAR && HOLIDAY_THEME_ENABLED && featuredDiscountPct !== null && (
                <div className="absolute top-4 right-4 rounded-lg bg-crimson-600 text-white border border-gold-300/70 px-3.5 py-2 shadow-lg flex flex-col items-end leading-none">
                  <span className="font-mono text-lg font-bold tabular-nums">
                    {featuredDiscountPct}% OFF
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-wider text-gold-100 mt-1">
                    {SEASON_COPY.offerShort}
                  </span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight-950/95 via-midnight-950/60 to-transparent p-6 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-gold-300">
                    Crystal-textured surface
                  </span>
                  <span className="font-display text-lg font-semibold text-white">
                    Gentle dry-skin glide for arms &amp; legs.
                  </span>
                </div>
                <span className="text-xs font-medium text-white/95 whitespace-nowrap shrink-0">
                  {isLoadingProducts
                    ? 'Checking stock'
                    : featuredProduct
                      ? featuredAvailable
                        ? 'Ready to ship'
                        : 'Restocking soon'
                      : 'Discreet delivery'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four-Color Benefit Strip */}
      <section className="bg-surface border-b border-border-hairline py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {QUICK_BENEFITS.map((item) => {
            const tone = BENEFIT_TONES[item.tone];
            return (
              <div
                key={item.title}
                className={`rounded-xl border p-5 flex items-start gap-3.5 ${tone.card}`}
              >
                <span
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${tone.icon}`}
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {item.icon}
                  </span>
                </span>
                <div className="flex flex-col gap-1">
                  <h2 className={`font-display text-sm font-semibold ${tone.title}`}>
                    {item.title}
                  </h2>
                  <p className="text-xs text-ink-muted leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2.5 New Year Buy 1 Get 1 Free Offer Banner + Single-Buyer Reassurance */}
      {HOLIDAY_THEME_ENABLED && (
        <section
          id="bogo-offer"
          className="bg-midnight-950 border-b border-gold-400/20 py-12 lg:py-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-8">
            <div className="relative rounded-2xl overflow-hidden border border-gold-400/40 bg-gradient-to-br from-midnight-900 via-midnight-800 to-midnight-950 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[300px]">
                <ResilientImage
                  src={HOLIDAY_IMAGES.giftLights.src}
                  alt={HOLIDAY_IMAGES.giftLights.alt}
                  fallbackLabel="Two Crysglide pads — New Year Offer"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-transparent via-transparent to-midnight-900/90"
                  aria-hidden="true"
                />
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center gap-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                  <span
                    className="material-symbols-outlined text-[16px] text-gold-400"
                    aria-hidden="true"
                  >
                    card_giftcard
                  </span>
                  <span>{SEASON_COPY.bannerKicker}</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white text-balance">
                  {SEASON_COPY.bannerHeadline}
                </h2>

                <div className="flex flex-col gap-0.5">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    {featuredPrice && (
                      <span className="font-mono text-3xl font-bold text-gold-300 tabular-nums leading-none">
                        {featuredPrepaidPrice
                          ? formatMoney(featuredPrepaidPrice)
                          : formatMoney(featuredPrice)}
                      </span>
                    )}
                    <span className="text-sm font-medium text-white/90">
                      {featuredPrepaidPrice ? 'prepaid' : 'COD'}
                    </span>
                    {featuredCompareAt && featuredSavings && (
                      <span className="font-mono text-sm text-white/50 line-through tabular-nums">
                        {formatMoney(featuredCompareAt)}
                      </span>
                    )}
                  </div>
                  {featuredPrice && featuredPrepaidPrice && (
                    <span className="text-xs text-white/70 tabular-nums">
                      {formatMoney(featuredPrice)} COD
                    </span>
                  )}
                </div>

                <p className="text-sm text-white/80 leading-relaxed max-w-xl">
                  {IS_NEW_YEAR
                    ? `Order one pad and we pack a second Crysglide pad free in every parcel—no coupon needed. Save ₹${PREPAID_DISCOUNT_AMOUNT} automatically when paying online.`
                    : featuredSavings && featuredCompareAt
                      ? `${SEASON_COPY.saleDropNote} discount already applied—save ${formatMoney(featuredSavings)} directly off ${formatMoney(featuredCompareAt)}. No coupon needed.`
                      : `${SEASON_COPY.saleDropNote} pricing is already applied—no coupon needed.`}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#product-image"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('storefront', 'product-image');
                    }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-crimson-600 hover:bg-crimson-700 text-white font-display text-sm font-semibold btn-holiday-shimmer transition-colors whitespace-nowrap"
                  >
                    <span>{SEASON_COPY.heroCta}</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Single-Buyer Reassurance Grid */}
            {IS_NEW_YEAR && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                {BOGO_USE_CASES.map((useCase) => (
                  <div
                    key={useCase.title}
                    className="rounded-xl border border-gold-400/20 bg-midnight-900/75 p-5 flex items-start gap-3.5"
                  >
                    <span
                      className="w-10 h-10 rounded-lg bg-gold-400/15 border border-gold-400/30 text-gold-300 flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {useCase.icon}
                      </span>
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-display text-sm font-semibold text-white">
                        {useCase.title}
                      </h3>
                      <p className="text-xs text-white/75 leading-relaxed">{useCase.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. Flagship Collection Showcase */}
      <section
        id="products"
        className={`py-16 lg:py-24 ${
          HOLIDAY_THEME_ENABLED
            ? 'bg-gradient-to-b from-midnight-900 to-midnight-950 border-b border-gold-400/15'
            : 'bg-cobalt-50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-12">
          <div
            className={`flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b ${
              HOLIDAY_THEME_ENABLED ? 'border-white/15' : 'border-border-hairline'
            }`}
          >
            <div className="flex flex-col gap-2 max-w-2xl">
              <span
                className={`text-xs font-semibold tracking-wide ${
                  HOLIDAY_THEME_ENABLED ? 'text-gold-300' : 'text-cobalt-600'
                }`}
              >
                {HOLIDAY_THEME_ENABLED ? SEASON_COPY.featuredLabel : 'Featured essential'}
              </span>
              <h2
                className={`font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-balance ${
                  HOLIDAY_THEME_ENABLED ? 'text-white' : 'text-pine-950'
                }`}
              >
                {featuredProduct ? featuredProduct.title : 'Crafted for simple, gentle grooming'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              {featuredProduct && (
                <button
                  type="button"
                  onClick={() => onOpenProduct(featuredProduct.handle)}
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-8 transition-colors whitespace-nowrap ${
                    HOLIDAY_THEME_ENABLED
                      ? 'text-gold-300 hover:text-white decoration-gold-300/40 hover:decoration-white'
                      : 'text-cobalt-600 hover:text-pine-950 decoration-cobalt-600/40 hover:decoration-pine-950'
                  }`}
                >
                  <span>Full product page</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Unconfigured State */}
          {!configStatus.configured && (
            <div className="bg-surface border border-border-hairline rounded-xl p-8 sm:p-10 max-w-2xl flex flex-col gap-3">
              <h3 className="font-display text-xl font-semibold text-ink">
                Storefront catalog is being prepared
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                Our products are temporarily unavailable in this preview. Please check back shortly.
              </p>
            </div>
          )}

          {/* Error State */}
          {configStatus.configured && productsError && (
            <div
              role="alert"
              className="bg-error-bg text-error-ink rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-base font-semibold">
                  Could not load products right now
                </h3>
                <p className="text-sm">{productsError}</p>
              </div>
              <button
                type="button"
                onClick={onRefreshProducts}
                className="shrink-0 px-5 py-2.5 rounded-md bg-surface text-ink text-sm font-medium border border-border-hairline hover:bg-surface-muted transition-colors whitespace-nowrap"
              >
                Try again
              </button>
            </div>
          )}

          {/* Loading Skeleton */}
          {configStatus.configured && isLoadingProducts && !featuredProduct && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center animate-pulse">
              <div className="lg:col-span-7 aspect-[4/3] rounded-xl bg-surface-subtle" />
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="h-8 w-36 rounded-md bg-surface-subtle" />
                <div className="h-5 w-full rounded-md bg-surface-subtle" />
                <div className="h-5 w-4/5 rounded-md bg-surface-subtle" />
                <div className="h-12 w-full rounded-md bg-surface-subtle mt-4" />
              </div>
            </div>
          )}

          {/* Empty State */}
          {configStatus.configured && !isLoadingProducts && !productsError && products.length === 0 && (
            <div className="bg-surface border border-border-hairline rounded-xl p-12 text-center flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-[32px] text-cobalt-600" aria-hidden="true">
                inventory_2
              </span>
              <h3 className="font-display text-lg font-semibold text-ink">
                New drops arriving soon
              </h3>
              <p className="text-sm text-ink-muted max-w-md">
                Nothing is currently listed for sale. Check back shortly for our next release.
              </p>
            </div>
          )}

          {/* Featured Flagship Product Split */}
          {featuredProduct && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Gallery Stage */}
              <div id="product-image" className="lg:col-span-7 flex flex-col gap-4 scroll-mt-28">
                <div className="rounded-xl overflow-hidden bg-surface border border-border-hairline shadow-sm">
                  {activeShowcaseImage ? (
                    <ResilientImage
                      src={activeShowcaseImage.url}
                      alt={activeShowcaseImage.altText || featuredProduct.title}
                      fallbackLabel={featuredProduct.title}
                      className="w-full aspect-[4/3] object-cover"
                    />
                  ) : (
                    <div className="w-full aspect-[4/3] flex items-center justify-center text-cobalt-600 bg-cobalt-50">
                      <span className="material-symbols-outlined text-[40px]" aria-hidden="true">
                        image
                      </span>
                    </div>
                  )}
                </div>

                {showcaseImages.length > 1 && (
                  <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                    {showcaseImages.slice(0, 5).map((img, idx) => {
                      const isActive = idx === selectedShowcaseIdx;
                      return (
                        <button
                          key={img.id || img.url}
                          type="button"
                          onClick={() => setSelectedShowcaseIdx(idx)}
                          aria-label={`View image ${idx + 1}`}
                          aria-pressed={isActive}
                          className={`rounded-lg overflow-hidden bg-surface border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 ${
                            isActive
                              ? 'border-cobalt-600 ring-2 ring-cobalt-600/30'
                              : 'border-border-hairline opacity-75 hover:opacity-100'
                          }`}
                        >
                          <ResilientImage
                            src={img.url}
                            alt={img.altText || featuredProduct.title}
                            fallbackLabel={featuredProduct.title}
                            className="w-full aspect-[4/3] object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Clean Contiguous Purchase Panel */}
              <div className="lg:col-span-5 bg-surface border border-border-hairline rounded-xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
                    {featuredProduct.vendor && <span>{featuredProduct.vendor}</span>}
                    {featuredProduct.vendor && <span aria-hidden="true">·</span>}
                    {featuredProduct.productType && (
                      <>
                        <span>{featuredProduct.productType}</span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span
                      className={
                        featuredAvailable ? 'text-leaf-700 font-semibold' : 'text-coral-600 font-semibold'
                      }
                    >
                      {featuredAvailable ? 'In stock' : 'Sold out'}
                    </span>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-mono text-3xl font-semibold text-pine-950 tabular-nums leading-none">
                        {featuredPrepaidPrice
                          ? formatMoney(featuredPrepaidPrice)
                          : formatMoney(featuredPrice)}
                      </span>
                      <span className="text-sm font-medium text-leaf-700">
                        {featuredPrepaidPrice ? 'prepaid' : 'COD'}
                      </span>
                      {featuredSavings && featuredCompareAt && (
                        <span className="font-mono text-sm text-ink-subtle line-through tabular-nums">
                          {formatMoney(featuredCompareAt)}
                        </span>
                      )}
                    </div>
                    {featuredPrepaidPrice && (
                      <span className="text-xs text-ink-subtle tabular-nums">
                        {formatMoney(featuredPrice)} COD
                      </span>
                    )}
                    <div className="pt-1">
                      <RatingSummaryInline
                        rating={effectiveReviewSummary?.average}
                        count={effectiveReviewSummary?.count}
                        tone="light"
                        onClick={() => onNavigate('storefront', 'reviews')}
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
                  <PrepaidVsCodCard price={featuredPrice} variant="compact" />
                  {!IS_NEW_YEAR && HOLIDAY_THEME_ENABLED && (
                    <div className="rounded-lg bg-gold-100 border border-gold-400/60 px-3 py-2 flex items-center gap-2 text-xs font-medium text-pine-950">
                      <span
                        className="material-symbols-outlined text-[15px] text-crimson-600 shrink-0"
                        aria-hidden="true"
                      >
                        local_offer
                      </span>
                      <span>
                        {featuredSavings && featuredCompareAt
                          ? `${SEASON_COPY.saleDropNote} price drop · Save ${formatMoney(featuredSavings)} automatically`
                          : `${SEASON_COPY.saleDropNote} price already applied · No coupon needed`}
                      </span>
                    </div>
                  )}
                </div>

                {featuredProduct.description && (
                  <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                    {getShortProductSummary(featuredProduct.description, 175)}
                  </p>
                )}

                {/* Dynamic Option Selectors */}
                {hasRealOptions(featuredProduct) && (
                  <div className="flex flex-col gap-4 pt-2 border-t border-border-hairline">
                    {featuredProduct.options.map((option) => (
                      <div key={option.id} className="flex flex-col gap-2">
                        <span className="text-xs font-semibold text-ink">
                          {option.name}:{' '}
                          <span className="font-normal text-ink-muted">
                            {selectedOptions[option.name]}
                          </span>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {option.values.map((val) => {
                            const active = selectedOptions[option.name] === val;
                            return (
                              <button
                                key={val}
                                type="button"
                                onClick={() => handleOptionSelect(option.name, val)}
                                aria-pressed={active}
                                className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                                  active
                                    ? 'bg-cobalt-600 text-white border border-cobalt-600'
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

                <div className="flex flex-col gap-2.5 pt-2">
                  <button
                    type="button"
                    disabled={!featuredAvailable || !featuredVariant || isUpdatingCart}
                    onClick={handleAddFeatured}
                    className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md text-white font-display text-sm font-semibold disabled:opacity-50 disabled:pointer-events-none transition-colors duration-150 whitespace-nowrap ${
                      HOLIDAY_THEME_ENABLED
                        ? 'bg-crimson-600 hover:bg-crimson-700 btn-holiday-shimmer'
                        : 'bg-cobalt-600 hover:bg-cobalt-700'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      shopping_bag
                    </span>
                    <span>
                      {!featuredAvailable
                        ? 'Sold out'
                        : justAddedId === featuredVariant?.id
                          ? 'Added to bag'
                          : isUpdatingCart
                            ? 'Adding…'
                            : 'Add to bag'}
                    </span>
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(featuredProduct.handle)}
                      className="px-4 py-2.5 rounded-md bg-cobalt-50 border border-border-hairline text-pine-950 text-xs font-semibold hover:border-cobalt-600 transition-colors whitespace-nowrap"
                    >
                      View full details
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenQuickView(featuredProduct, featuredVariant)}
                      className="px-4 py-2.5 rounded-md bg-mint-100/70 border border-mint-200 text-pine-950 text-xs font-semibold hover:border-leaf-600 transition-colors whitespace-nowrap"
                    >
                      Quick view
                    </button>
                  </div>
                </div>

                {/* 4-Point Customer Trust Grid */}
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
            </article>
          )}

          {/* Prepaid vs COD Savings Comparison Card */}
          {featuredProduct && featuredPrice && (
            <PrepaidVsCodCard
              price={featuredPrice}
              variant="full"
              darkSurface={HOLIDAY_THEME_ENABLED}
            />
          )}

          {/* Additional Catalog Grid (shown only when >1 product is published) */}
          {additionalProducts.length > 0 && (
            <div
              className={`flex flex-col gap-6 pt-8 border-t ${
                HOLIDAY_THEME_ENABLED ? 'border-white/15' : 'border-border-hairline'
              }`}
            >
              <h3
                className={`font-display text-2xl font-semibold ${
                  HOLIDAY_THEME_ENABLED ? 'text-white' : 'text-pine-950'
                }`}
              >
                More from Ripkart
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
                {additionalProducts.map((product) => {
                  const firstImg = product.images[0];
                  const minPrice = product.priceRange.minVariantPrice;
                  const compareMin = product.compareAtPriceRange.minVariantPrice;
                  const hasDiscount = Number(compareMin?.amount ?? 0) > Number(minPrice.amount);
                  const discountPct = getDiscountPercent(minPrice, compareMin);

                  return (
                    <article
                      key={product.id}
                      className="h-full bg-surface border border-border-hairline rounded-xl overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-md transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product.handle)}
                        className="text-left flex flex-col flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600"
                      >
                        <div className="bg-surface-muted aspect-[4/3] w-full overflow-hidden">
                          {firstImg ? (
                            <ResilientImage
                              src={firstImg.url}
                              alt={firstImg.altText || product.title}
                              fallbackLabel={product.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-cobalt-600">
                              <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                                inventory_2
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="p-5 flex flex-col gap-1.5 flex-1">
                          <div className="flex items-center justify-between gap-2 text-xs text-ink-subtle">
                            <span className="truncate">
                              {product.productType || product.vendor || 'Ripkart'}
                            </span>
                            <span className={product.availableForSale ? 'text-leaf-700 font-medium' : 'text-coral-600 font-medium'}>
                              {product.availableForSale ? 'In stock' : 'Sold out'}
                            </span>
                          </div>
                          <h4 className="font-display text-base font-semibold text-ink">
                            {product.title}
                          </h4>
                          <div className="flex flex-wrap items-baseline gap-2 pt-2 mt-auto">
                            <span className="font-mono text-sm font-semibold text-pine-950 tabular-nums">
                              {formatMoney(minPrice)}
                            </span>
                            {hasDiscount && (
                              <>
                                <span className="font-mono text-xs text-ink-subtle line-through tabular-nums">
                                  {formatMoney(compareMin)}
                                </span>
                                {discountPct !== null && (
                                  <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-crimson-100 text-crimson-700">
                                    {discountPct}% OFF
                                  </span>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      </button>

                      <div className="px-5 pb-5 flex items-center gap-2">
                        <button
                          type="button"
                          disabled={!product.availableForSale || isUpdatingCart}
                          onClick={() => handleAddGridProduct(product)}
                          className={`flex-1 px-4 py-2.5 rounded-md text-white text-xs font-semibold disabled:opacity-50 disabled:pointer-events-none transition-colors whitespace-nowrap ${
                            HOLIDAY_THEME_ENABLED
                              ? 'bg-crimson-600 hover:bg-crimson-700 btn-holiday-shimmer'
                              : 'bg-cobalt-600 hover:bg-cobalt-700'
                          }`}
                        >
                          {!product.availableForSale
                            ? 'Sold out'
                            : justAddedId === product.id
                              ? 'Added'
                              : 'Add to bag'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product.handle)}
                          className="px-4 py-2.5 rounded-md bg-cobalt-50 border border-border-hairline text-pine-950 text-xs font-semibold hover:border-cobalt-600 transition-colors whitespace-nowrap"
                        >
                          View
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Interactive "Where To Use" Area Checker */}
      <section id="fit-check" className="py-16 lg:py-24 bg-cobalt-50 border-y border-border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-xs font-semibold text-cobalt-600 tracking-wide">
                Interactive guide
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-pine-950 text-balance">
                Check where it works—and where to skip it.
              </h2>
            </div>
            <p className="text-sm text-ink-muted max-w-sm">
              Tap any area or skin condition below for an honest answer before you glide.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Selector Buttons */}
            <div
              className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3 content-start"
              role="group"
              aria-label="Select a body area or condition"
            >
              {FIT_CHECK_ITEMS.map((item) => {
                const isSelected = item.id === activeFit.id;
                const isBest = item.verdict === 'best';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveFitId(item.id)}
                    aria-pressed={isSelected}
                    className={`p-4 rounded-xl border text-left flex flex-col justify-between gap-4 min-h-[112px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 ${
                      isSelected
                        ? isBest
                          ? 'bg-leaf-600 text-white border-leaf-600 shadow-md -translate-y-0.5'
                          : 'bg-coral-500 text-white border-coral-500 shadow-md -translate-y-0.5'
                        : 'bg-surface text-ink border-border-hairline hover:border-cobalt-600'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[24px] ${
                        isSelected
                          ? 'text-white'
                          : isBest
                            ? 'text-leaf-600'
                            : 'text-coral-600'
                      }`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-display text-sm font-semibold leading-tight">
                        {item.label}
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          isSelected
                            ? 'text-white/90'
                            : isBest
                              ? 'text-leaf-700'
                              : 'text-coral-600'
                        }`}
                      >
                        {isBest ? 'Recommended' : 'Skip / avoid'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Result Card */}
            <div
              key={activeFit.id}
              className={`lg:col-span-6 rounded-xl border p-8 sm:p-10 flex flex-col justify-between gap-6 animate-fade-up ${
                activeFit.verdict === 'best'
                  ? 'bg-mint-100 border-leaf-600/30'
                  : 'bg-coral-100 border-coral-500/30'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span
                    className={`text-xs font-semibold tracking-wide ${
                      activeFit.verdict === 'best' ? 'text-leaf-700' : 'text-coral-600'
                    }`}
                  >
                    {activeFit.verdict === 'best' ? 'Yes · Great match' : 'No · Do not use here'}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-pine-950 tracking-[-0.02em]">
                    {activeFit.headline}
                  </h3>
                </div>
                <span
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    activeFit.verdict === 'best'
                      ? 'bg-leaf-600 text-white'
                      : 'bg-coral-500 text-white'
                  }`}
                >
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    {activeFit.verdict === 'best' ? 'check_circle' : 'block'}
                  </span>
                </span>
              </div>

              <p className="text-base text-pine-950/85 leading-relaxed">{activeFit.summary}</p>

              <div
                className={`pt-5 border-t text-sm font-medium ${
                  activeFit.verdict === 'best'
                    ? 'border-leaf-700/20 text-leaf-700'
                    : 'border-coral-600/20 text-coral-600'
                }`}
              >
                Tip: {activeFit.tip}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Vibrant Deep Ocean Comparison Band */}
      <section
        id="why-crysglide"
        className="bg-gradient-to-br from-pine-950 via-pine-900 to-cobalt-700 text-white py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-xs font-semibold text-mint-200 tracking-wide">
                Side-by-side comparison
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white text-balance">
                How it compares to razors and hot wax.
              </h2>
            </div>
            <p className="text-sm text-white/80 max-w-sm leading-relaxed">
              An honest look at how a reusable dry-skin crystal pad differs from everyday grooming
              options.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="py-4 pr-6 text-xs font-semibold text-white/70 w-[24%]">
                    What matters
                  </th>
                  <th className="py-4 px-5 text-sm font-display font-semibold text-pine-950 bg-mint-200 rounded-t-lg w-[28%]">
                    Crysglide by Ripkart
                  </th>
                  <th className="py-4 px-5 text-sm font-display font-medium text-white/80 w-[24%]">
                    Disposable Razors
                  </th>
                  <th className="py-4 pl-5 text-sm font-display font-medium text-white/80 w-[24%]">
                    Salon Hot Wax
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, idx) => {
                  const isLast = idx === COMPARISON_ROWS.length - 1;
                  return (
                    <tr key={row.feature} className="border-b border-white/10 last:border-b-0">
                      <td className="py-4 pr-6 text-sm font-medium text-white">{row.feature}</td>
                      <td
                        className={`py-4 px-5 text-sm font-semibold text-pine-950 bg-mint-100 ${
                          isLast ? 'rounded-b-lg' : ''
                        }`}
                      >
                        {row.crysglide}
                      </td>
                      <td className="py-4 px-5 text-sm text-white/75">{row.razors}</td>
                      <td className="py-4 pl-5 text-sm text-white/75">{row.wax}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. Interactive 3-Step Dry-Skin Ritual */}
      <section id="how-it-works" className="py-16 lg:py-24 bg-surface border-b border-border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="text-xs font-semibold text-cobalt-600 tracking-wide">
                The 3-step ritual
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-pine-950 text-balance">
                Simple, dry, and ready in minutes.
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveRitualIdx((prev) => (prev === 0 ? RITUAL_STEPS.length - 1 : prev - 1))
                }
                aria-label="Previous step"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-border-hairline bg-cobalt-50 text-pine-950 hover:border-cobalt-600 transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                type="button"
                onClick={() => setActiveRitualIdx((prev) => (prev + 1) % RITUAL_STEPS.length)}
                aria-label="Next step"
                className="inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-md bg-cobalt-600 text-white text-xs font-semibold hover:bg-cobalt-700 transition-colors whitespace-nowrap"
              >
                <span>Next step</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Step Selector Stack */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {RITUAL_STEPS.map((step, idx) => {
                const isActive = idx === activeRitualIdx;
                const style = RITUAL_ACCENTS[step.accent];
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveRitualIdx(idx)}
                    aria-pressed={isActive}
                    className={`text-left p-5 rounded-xl border transition-all flex items-start gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 ${
                      isActive
                        ? style.activeBtn
                        : 'bg-cobalt-50 border-border-hairline hover:border-border-strong'
                    }`}
                  >
                    <span
                      className={`font-mono text-sm font-semibold tabular-nums shrink-0 mt-0.5 ${
                        isActive ? style.badge : 'text-ink-subtle'
                      }`}
                    >
                      {step.number}.
                    </span>
                    <div className="flex flex-col gap-1">
                      <span className="font-display text-base font-semibold text-pine-950">
                        {step.title}
                      </span>
                      <span className="text-sm text-ink-muted leading-snug">
                        {step.shortDesc}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Color-Shifting Spotlight Panel */}
            <div
              key={activeRitual.number}
              className={`lg:col-span-7 border rounded-xl p-8 sm:p-10 flex flex-col justify-between gap-8 animate-fade-up ${activeRitualStyle.panel}`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between gap-4">
                  <span className={`font-mono text-sm font-semibold tabular-nums ${activeRitualStyle.badge}`}>
                    Step {activeRitual.number} of 03
                  </span>
                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${activeRitualStyle.iconBox}`}
                  >
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                      {activeRitual.icon}
                    </span>
                  </span>
                </div>

                {/* Progress Bar (compositor scaleX) */}
                <div className="h-1.5 w-full rounded-full bg-white/70 overflow-hidden">
                  <div
                    className={`h-full origin-left transition-transform duration-300 ${activeRitualStyle.bar}`}
                    style={{ transform: `scaleX(${(activeRitualIdx + 1) / RITUAL_STEPS.length})` }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-pine-950 tracking-[-0.02em]">
                  {activeRitual.title}
                </h3>
                <p className="text-base text-pine-950/85 leading-relaxed max-w-prose">
                  {activeRitual.detail}
                </p>
              </div>

              <div className={`pt-5 border-t text-sm font-medium text-pine-950 ${activeRitualStyle.divider}`}>
                Tip: {activeRitual.tip}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Interactive First-Glide Checklist */}
      <section id="safety" className="py-16 lg:py-24 bg-amber-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-amber-700 tracking-wide">
                First-glide checklist
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-pine-950 text-balance">
                Ready for a gentle first try?
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Tick each point below before your first session. Every line matches the real care
                instructions for this grooming tool.
              </p>
            </div>

            <div className="bg-surface border border-amber-100 rounded-xl p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-sm font-semibold text-pine-950">
                  {allChecked ? 'All set for a gentle glide' : 'Your readiness progress'}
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
              <p className="text-xs text-ink-muted leading-relaxed">
                {allChecked
                  ? 'Remember to stop right away if any irritation occurs. Keep the pad clean and dry afterwards.'
                  : 'Check off all 5 reminders to confirm your skin is prepped safely.'}
              </p>
              {checkedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setCheckedSafety({})}
                  className="text-xs font-semibold text-amber-700 hover:text-pine-950 underline underline-offset-4 w-fit"
                >
                  Reset checklist
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-3">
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
                  <span className={`text-sm sm:text-[15px] leading-relaxed ${checked ? 'text-pine-950 font-medium' : 'text-ink'}`}>
                    {item.label}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Sunlit Story & Aftercare Split */}
      <section id="mission" className="py-16 lg:py-24 bg-surface border-b border-border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-xl overflow-hidden border border-border-hairline bg-mint-100 min-h-[300px] shadow-sm">
              <ResilientImage
                src={MISSION_IMAGE.src}
                alt={MISSION_IMAGE.alt}
                fallbackLabel={MISSION_IMAGE.fallbackLabel}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-xs font-semibold text-leaf-700 tracking-wide">
                Our story
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-pine-950 text-balance">
                Simple, honest grooming without blades or sticky wax.
              </h2>
              <p className="text-base text-ink-muted leading-relaxed max-w-prose">
                Ripkart started with one straightforward idea: everyday grooming for fine arm and
                leg hair should not require sharp disposable blades, smelly creams, or messy wax
                sessions. We keep things transparent—clear dry-skin instructions, honest limits, and
                discreet shipping across India.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t border-border-hairline">
              <div className="rounded-xl bg-cobalt-50 border border-cobalt-100 p-4 flex flex-col gap-1.5">
                <h3 className="font-display text-sm font-semibold text-cobalt-700">No sharp blades</h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Smooths fine hair using a crystal-textured dry surface.
                </p>
              </div>
              <div className="rounded-xl bg-mint-100 border border-mint-200 p-4 flex flex-col gap-1.5">
                <h3 className="font-display text-sm font-semibold text-leaf-700">Easy to keep clean</h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Wipe off residue and store dry between uses—no refills.
                </p>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-100 p-4 flex flex-col gap-1.5">
                <h3 className="font-display text-sm font-semibold text-amber-700">Honest guidance</h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Clear advice on where to use it and which spots to avoid.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8.5 Customer Reviews & Trust Guarantees */}
      <CustomerReviews
        id="reviews"
        productId={featuredProduct?.id ?? null}
        productTitle={featuredProduct?.title || 'Crysglide'}
        metafieldSummary={featuredProduct?.reviewSummary ?? null}
        surfaceTone="cobalt"
        onSummaryChange={setLiveReviewSummary}
      />

      {/* 9. Filterable FAQ Accordion */}
      <section
        id="faq"
        className={`py-16 lg:py-24 ${
          HOLIDAY_THEME_ENABLED
            ? 'bg-gradient-to-b from-midnight-900 to-midnight-950 border-t border-gold-400/15'
            : 'bg-cobalt-50'
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span
                className={`text-xs font-semibold tracking-wide ${
                  HOLIDAY_THEME_ENABLED ? 'text-gold-300' : 'text-cobalt-600'
                }`}
              >
                Answers
              </span>
              <h2
                className={`font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] ${
                  HOLIDAY_THEME_ENABLED ? 'text-white' : 'text-pine-950'
                }`}
              >
                Frequently asked questions
              </h2>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-surface border border-border-hairline rounded-lg">
              {FAQ_TABS.map((tab) => {
                const active = faqCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFaqCategory(tab.id)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? HOLIDAY_THEME_ENABLED
                          ? 'bg-crimson-600 text-white'
                          : 'bg-cobalt-600 text-white'
                        : 'text-ink-muted hover:text-pine-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-surface border border-border-hairline rounded-xl px-6 sm:px-8 divide-y divide-border-hairline">
            {filteredFaqs.map((faq) => (
              <details key={faq.question} open={faq.defaultOpen} className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base font-semibold text-pine-950 hover:text-cobalt-600 transition-colors">
                  <span>{faq.question}</span>
                  <span
                    className="material-symbols-outlined text-[20px] text-cobalt-600 shrink-0 transition-transform group-open:rotate-180"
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
    </main>
  );
};
