import React, { useState } from 'react';
import {
  AppView,
  CRYSGLIDE_PRODUCT,
  FAQ_ITEMS,
  GALLERY_IMAGES,
  HOW_TO_USE_STEPS,
  SAFETY_GUIDELINES,
  WHY_YOU_WILL_LIKE_IT,
} from '../data/product';
import { ResilientImage } from '../components/ResilientImage';

interface ProductPageProps {
  onNavigate: (view: AppView, hash?: string) => void;
  onAddToBag: (qty: number) => void;
  onOpenBag: () => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({
  onNavigate,
  onAddToBag,
  onOpenBag,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedQty, setSelectedQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const activeImage = GALLERY_IMAGES[activeImageIdx];
  const careGuideImage = GALLERY_IMAGES[5];

  const handleAddToCart = () => {
    onAddToBag(selectedQty);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1000);
  };

  return (
    <main className="flex-1">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin pt-gutter-lg">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('storefront', 'top');
            }}
            className="hover:text-light-primary transition-colors"
          >
            Home
          </a>
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            chevron_right
          </span>
          <a
            href="#products"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('storefront', 'products');
            }}
            className="hover:text-light-primary transition-colors"
          >
            Products
          </a>
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            chevron_right
          </span>
          <span className="text-light-on-surface">Crysglide Pad, Pack of 2 (Him &amp; Her)</span>
        </nav>
      </div>

      {/* Product Hero: Gallery + Buy Box */}
      <section className="py-gutter-lg lg:py-gutter-xl border-b border-light-surface-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: 6-Image Interactive Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="rounded-xl overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <ResilientImage
                src={activeImage.src}
                alt={activeImage.alt}
                fallbackLabel={activeImage.fallbackLabel}
                className="w-full aspect-[4/3] object-contain bg-light-surface-container-lowest"
              />
            </div>

            <div
              className="grid grid-cols-3 sm:grid-cols-6 gap-gutter-sm"
              role="group"
              aria-label="Product gallery thumbnails"
            >
              {GALLERY_IMAGES.map((img, idx) => {
                const active = idx === activeImageIdx;
                return (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-pressed={active}
                    className={`rounded-md overflow-hidden bg-light-surface-container-lowest p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors ${
                      active
                        ? 'border-2 border-light-primary'
                        : 'border border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <ResilientImage
                      src={img.src}
                      alt={img.thumbAlt}
                      fallbackLabel={img.fallbackLabel}
                      className="w-full aspect-square object-cover rounded-sm"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Buy Box */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                  <span>Pack of 2 · Him &amp; Her</span>
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm">
                  <span>₹100 off prepaid</span>
                </span>
              </div>

              <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Crysglide Pad, Pack of 2 (Him &amp; Her)
              </h1>

              {/* Pricing & Prepaid Offer */}
              <div className="flex flex-wrap items-baseline gap-gutter-md pt-gutter-xs">
                <span className="font-mono text-headline-md text-light-primary tabular-nums">
                  ₹699
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Inclusive of all taxes · Pay online &amp; save ₹100
                </span>
              </div>
            </div>

            {/* Prepaid Highlight Box */}
            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[20px] text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              >
                bolt
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">
                  Prepaid Offer: Get it for ₹599
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Save ₹100 instantly on UPI, debit/credit card, or netbanking. Cash on Delivery
                  (COD) also available.
                </span>
              </div>
            </div>

            {/* Short Description */}
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              Gentle crystal-textured pad for fine arm and leg hair. No cream, no blades, no
              batteries. Reusable, and the pack of 2 means you both get one.
            </p>

            {/* Quantity + Add to Cart */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm">
                <div className="inline-flex w-fit items-center border border-light-outline-variant rounded-md bg-light-surface-container-lowest">
                  <button
                    type="button"
                    onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-11 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low rounded-l-md transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      remove
                    </span>
                  </button>
                  <span className="w-10 text-center font-mono text-mono-md text-light-on-surface tabular-nums">
                    {selectedQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-11 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low rounded-r-md transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      add
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    shopping_bag
                  </span>
                  <span>
                    {justAdded
                      ? 'Added to Cart'
                      : `Add to Cart — ₹${(selectedQty * CRYSGLIDE_PRODUCT.codPrice).toLocaleString('en-IN')}`}
                  </span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => {
                    onAddToBag(selectedQty);
                    onNavigate('checkout');
                  }}
                  className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-surface-container-low text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors whitespace-nowrap"
                >
                  <span>
                    Buy now (₹{(selectedQty * CRYSGLIDE_PRODUCT.prepaidPrice).toLocaleString('en-IN')}{' '}
                    Prepaid)
                  </span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
                {justAdded && (
                  <button
                    type="button"
                    onClick={onOpenBag}
                    className="shrink-0 px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
                  >
                    View bag
                  </button>
                )}
              </div>
            </div>

            {/* What's in the Box */}
            <div className="pt-gutter-md border-t border-light-surface-variant flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-title-md text-light-on-surface">
                What&apos;s in the box
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                2 × Crysglide Pad (colours may vary, for example blue and pink)
              </p>
            </div>

            {/* Delivery & Returns Quick Strip */}
            <div className="pt-gutter-md border-t border-light-surface-variant grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-[18px] text-light-primary"
                  aria-hidden="true"
                >
                  local_shipping
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Delivery in 2–7 days
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-[18px] text-light-primary"
                  aria-hidden="true"
                >
                  assignment_return
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  24-hour return policy
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Description & Why You'll Like It */}
      <section className="py-12 lg:py-section border-b border-light-surface-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Full Description */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              About the product
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Smooth skin, the simple way
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              The Crysglide Pad has a fine crystal-textured surface. Glide it lightly over dry skin
              in small circular motions to buff away fine hair and surface dullness. No creams, no
              blades and no charging, so you can use it at home in a couple of minutes.
            </p>
          </div>

          {/* Why You'll Like It (6 Points) */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h3 className="font-headline text-headline-md text-light-on-surface">
              Why you&apos;ll like it
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
              {WHY_YOU_WILL_LIKE_IT.map((item) => (
                <div
                  key={item.title}
                  className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex items-start gap-gutter-sm"
                >
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    <strong className="text-light-on-surface font-semibold">{item.title}</strong>{' '}
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How to Use & Care */}
      <section
        id="how-to-use"
        className="py-12 lg:py-section bg-light-surface-container-low border-b border-light-surface-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              How to use
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Follow these five gentle steps on dry skin for comfortable, everyday smoothing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 rounded-xl overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <ResilientImage
                src={careGuideImage.src}
                alt={careGuideImage.alt}
                fallbackLabel={careGuideImage.fallbackLabel}
                className="w-full aspect-square object-cover"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
                {HOW_TO_USE_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className={`h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm ${
                      item.fullWidth ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <span className="font-mono text-mono-md text-light-primary tabular-nums">
                      {item.step}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface">{item.text}</p>
                  </div>
                ))}
              </div>

              {/* Care Callout */}
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col sm:flex-row sm:items-center gap-gutter-md">
                <span
                  className="material-symbols-outlined text-[24px] text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  clean_hands
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Care instructions
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Wipe the surface clean after each use, let it dry fully and store it in a dry
                    place.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Good to Know (Safety & Honest Expectations) */}
      <section className="py-12 lg:py-section border-b border-light-surface-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              Safety &amp; Expectations
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Good to know (please read)
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              We want you to have a safe, comfortable experience. Please read these guidelines
              before your first glide.
            </p>
          </div>

          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm">
            <ul className="flex flex-col gap-gutter-md font-body text-body-md text-light-on-surface-variant">
              {SAFETY_GUIDELINES.map((item) => (
                <li key={item.text} className="flex items-start gap-gutter-sm">
                  <span
                    className={`material-symbols-outlined text-[20px] ${item.colorClass} shrink-0 mt-0.5`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span>
                    {item.boldPrefix && (
                      <strong className="text-light-on-surface font-semibold">
                        {item.boldPrefix}
                      </strong>
                    )}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ & Delivery/Returns */}
      <section id="faq" className="py-12 lg:py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* FAQ Accordion */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Frequently asked questions
            </h2>

            <div className="flex flex-col gap-gutter-sm">
              {FAQ_ITEMS.map((faq) => (
                <details
                  key={faq.question}
                  open={faq.defaultOpen}
                  className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md"
                >
                  <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-headline text-title-md text-light-on-surface">
                    <span>{faq.question}</span>
                    <span
                      className="material-symbols-outlined text-[20px] text-light-primary shrink-0 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </summary>
                  <p className="pt-gutter-sm font-body text-body-md text-light-on-surface-variant">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Delivery and Returns Card */}
          <div className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[24px] text-light-primary"
                aria-hidden="true"
              >
                local_shipping
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Delivery and returns
              </h2>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant">
              Delivery in 2-7 days. 24-hour return policy. Pay online and save ₹100. COD is
              available.
            </p>

            <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Cash on Delivery (COD)
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  ₹699
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-light-primary font-semibold">
                  Prepaid (UPI / Cards)
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">₹599</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
