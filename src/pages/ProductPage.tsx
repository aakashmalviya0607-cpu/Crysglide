import React, { useEffect, useMemo, useState } from 'react';
import {
  AppView,
  FAQ_ITEMS,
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
  ShopifyVariant,
} from '../lib/shopify';
import { ResilientImage } from '../components/ResilientImage';
import {
  FormattedDescription,
  getShortProductSummary,
} from '../components/FormattedDescription';
import {
  HOLIDAY_COUPON_CODE,
  HOLIDAY_THEME_ENABLED,
  getDiscountPercent,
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

  if (isLoadingProducts && !product) {
    return (
      <main className="flex-1 bg-cobalt-50">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-pulse">
            <div className="lg:col-span-7 aspect-[4/3] rounded-xl bg-surface-subtle" />
            <div className="lg:col-span-5 h-96 rounded-xl bg-surface-subtle" />
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="flex-1 bg-cobalt-50">
        <div className="max-w-3xl w-full mx-auto px-4 sm:px-8 py-16">
          <div className="bg-surface border border-border-hairline rounded-xl p-10 flex flex-col items-center text-center gap-4">
          <span className="material-symbols-outlined text-[36px] text-pine-800" aria-hidden="true">
            inventory_2
          </span>
          <h1 className="font-display text-2xl font-semibold text-ink">
            This product is no longer available
          </h1>
          <p className="text-sm text-ink-muted max-w-sm">
            It may have been sold out or removed from the catalog. Browse our other items below.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('storefront', 'products')}
            className="mt-2 px-6 py-2.5 rounded-md bg-pine-950 text-white text-sm font-semibold hover:bg-pine-800 transition-colors"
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
  const shortSummary = useMemo(
    () => getShortProductSummary(product.description, 175),
    [product.description],
  );
  const hasDescription = Boolean(
    product.descriptionHtml.trim() || product.description.trim(),
  );
  const careGuideImage = images[images.length - 1] ?? images[0] ?? null;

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
    }, 1400);
  };

  const totalLinePrice = {
    amount: String(Number(activePrice.amount) * selectedQty),
    currencyCode: activePrice.currencyCode,
  };

  return (
    <main className="flex-1 bg-cobalt-50">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('storefront', 'top');
            }}
            className="hover:text-pine-800 transition-colors"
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
            className="hover:text-pine-800 transition-colors"
          >
            Shop
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-ink font-medium">{product.title}</span>
        </nav>
      </div>

      {/* Product Hero: Sticky Gallery + Sticky Buy Box */}
      <section className="py-8 lg:py-12 border-b border-border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-4 lg:sticky lg:top-28">
            <div className="rounded-xl overflow-hidden bg-surface border border-border-hairline">
              {activeImage ? (
                <ResilientImage
                  src={activeImage.url}
                  alt={activeImage.altText || product.title}
                  fallbackLabel={product.title}
                  className="w-full aspect-[4/3] object-contain bg-surface"
                />
              ) : (
                <div className="w-full aspect-[4/3] flex items-center justify-center text-pine-800 bg-surface-muted">
                  <span className="material-symbols-outlined text-[40px]" aria-hidden="true">
                    image
                  </span>
                </div>
              )}
            </div>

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
                      className={`rounded-lg overflow-hidden bg-surface border p-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine-800 ${
                        active
                          ? 'border-pine-950 ring-1 ring-pine-950'
                          : 'border-border-hairline opacity-75 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={img.url}
                        alt={img.altText || product.title}
                        fallbackLabel={product.title}
                        className="w-full aspect-square object-cover rounded-[5px]"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Buy Box */}
          <div className="lg:col-span-5 bg-surface border border-border-hairline rounded-xl p-6 sm:p-8 flex flex-col gap-6 lg:sticky lg:top-28">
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
                <span className={isAvailable ? 'text-leaf-700 font-semibold' : 'text-coral-600 font-semibold'}>
                  {isAvailable ? 'In stock' : 'Sold out'}
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-pine-950 text-balance">
                {product.title}
              </h1>

              <div className="flex flex-wrap items-baseline gap-3 pt-1">
                <span className="font-mono text-2xl sm:text-3xl font-semibold text-pine-950 tabular-nums">
                  {formatMoney(activePrice)}
                </span>
                {activeCompareAt && savings && (
                  <>
                    <span className="font-mono text-base text-ink-subtle line-through tabular-nums">
                      {formatMoney(activeCompareAt)}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                        HOLIDAY_THEME_ENABLED
                          ? 'bg-crimson-100 text-crimson-700'
                          : 'bg-coral-100 text-coral-600'
                      }`}
                    >
                      Save {formatMoney(savings)}
                      {discountPercent !== null ? ` · ${discountPercent}% OFF` : ''}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-ink-subtle">
                Inclusive of all taxes · Free pan-India delivery included
              </p>
              {HOLIDAY_THEME_ENABLED && (
                <div className="mt-1 rounded-lg bg-gold-100 border border-gold-400/60 px-3.5 py-2.5 flex items-center gap-2 text-xs font-medium text-pine-950">
                  <span
                    className="material-symbols-outlined text-[16px] text-crimson-600 shrink-0"
                    aria-hidden="true"
                  >
                    featured_seasonal_and_gifts
                  </span>
                  <span>
                    {HOLIDAY_COUPON_CODE
                      ? `Christmas offer: apply code ${HOLIDAY_COUPON_CODE} at Razorpay checkout.`
                      : 'Extra Christmas coupons apply securely at Razorpay checkout.'}
                  </span>
                </div>
              )}
            </div>

            {hasRealOptions(product) && (
              <div className="flex flex-col gap-4 pt-4 border-t border-border-hairline">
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
                            className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                              isSelected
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
                      document
                        .getElementById('product-details')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-xs font-semibold text-cobalt-600 hover:text-pine-950 underline underline-offset-4 w-fit"
                  >
                    Read full description
                  </a>
                )}
              </div>
            )}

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
                  <span className="w-9 text-center font-mono text-sm text-ink tabular-nums">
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
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-white font-display text-sm font-semibold disabled:opacity-50 disabled:pointer-events-none transition-colors whitespace-nowrap ${
                    HOLIDAY_THEME_ENABLED
                      ? 'bg-crimson-600 hover:bg-crimson-700 btn-holiday-shimmer'
                      : 'bg-cobalt-600 hover:bg-cobalt-700'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    shopping_bag
                  </span>
                  <span>
                    {!isAvailable
                      ? 'Sold out'
                      : justAdded
                        ? 'Added to bag'
                        : isUpdatingCart
                          ? 'Adding…'
                          : `Add to bag — ${formatMoney(totalLinePrice)}`}
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={!isAvailable || !activeVariant || isUpdatingCart}
                  onClick={() => activeVariant && onBuyNow(activeVariant, selectedQty)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-mint-100 text-pine-950 border border-leaf-600/30 font-display text-sm font-semibold hover:bg-mint-200 disabled:opacity-50 disabled:pointer-events-none transition-colors whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[17px] text-leaf-700" aria-hidden="true">
                    lock
                  </span>
                  <span>Proceed to checkout</span>
                </button>

                {justAdded && (
                  <button
                    type="button"
                    onClick={onOpenBag}
                    className="shrink-0 px-4 py-3 rounded-md bg-cobalt-50 border border-border-hairline text-pine-950 text-xs font-semibold hover:border-cobalt-600 transition-colors whitespace-nowrap"
                  >
                    View bag
                  </button>
                )}
              </div>
            </div>

            {/* Trust Grid */}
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
      </section>

      {/* Editorial Product Description */}
      {hasDescription && (
        <section id="product-details" className="py-16 lg:py-20 bg-surface border-b border-border-hairline">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-cobalt-600 tracking-wide">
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
                <a
                  href="#product-details"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('product-details')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="py-2 px-3 rounded-md bg-cobalt-50 text-cobalt-700 font-semibold transition-colors"
                >
                  Overview &amp; details
                </a>
                <a
                  href="#how-to-use"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('how-to-use')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="py-2 px-3 rounded-md text-ink-muted hover:bg-cobalt-50 hover:text-pine-950 font-medium transition-colors"
                >
                  How to use &amp; care
                </a>
                <a
                  href="#safety-notes"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('safety-notes')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="py-2 px-3 rounded-md text-ink-muted hover:bg-cobalt-50 hover:text-pine-950 font-medium transition-colors"
                >
                  Before your first glide
                </a>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('faq')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="py-2 px-3 rounded-md text-ink-muted hover:bg-cobalt-50 hover:text-pine-950 font-medium transition-colors"
                >
                  Frequently asked questions
                </a>
              </nav>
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

      {/* How to Use & Care */}
      <section id="how-to-use" className="py-16 lg:py-20 bg-cobalt-50 border-b border-border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="text-xs font-semibold text-cobalt-600 tracking-wide">Usage guide</span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-pine-950">
              How to use &amp; care
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {careGuideImage && (
              <div className="lg:col-span-5 rounded-xl overflow-hidden bg-surface border border-border-hairline shadow-sm">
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
              } flex flex-col gap-4`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                {HOW_TO_USE_STEPS.map((item, idx) => (
                  <div
                    key={item.step}
                    className={`bg-surface border border-border-hairline rounded-xl p-5 flex flex-col gap-2 ${
                      item.fullWidth ? 'sm:col-span-2 bg-mint-100 border-mint-200' : ''
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        idx === 0
                          ? 'text-amber-700'
                          : idx === 4
                            ? 'text-leaf-700'
                            : 'text-cobalt-600'
                      }`}
                    >
                      {item.step}
                    </span>
                    <p className="text-sm text-ink leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Guidelines */}
      <section id="safety-notes" className="py-16 lg:py-20 bg-amber-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-2">
            <span className="text-xs font-semibold text-coral-600 tracking-wide">
              Please read first
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-ink text-balance">
              Good to know before your first glide
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed max-w-sm">
              We want every session to feel calm and comfortable. Keep these quick tips in mind.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-border-hairline border-y border-border-hairline">
            {SAFETY_GUIDELINES.map((item) => (
              <div key={item.text} className="py-4 flex items-start gap-3 text-sm text-ink-muted">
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
      </section>

      {/* Hairline FAQ Accordion */}
      <section
        id="faq"
        className={`py-16 lg:py-20 ${
          HOLIDAY_THEME_ENABLED
            ? 'bg-gradient-to-b from-midnight-900 to-midnight-950 border-t border-gold-400/15'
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

          <div className="bg-surface border border-border-hairline rounded-xl px-6 sm:px-8 divide-y divide-border-hairline">
            {FAQ_ITEMS.map((faq) => (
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
