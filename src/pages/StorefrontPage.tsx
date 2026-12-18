import React, { useState } from 'react';
import {
  AppView,
  CRYSGLIDE_PRODUCT,
  GALLERY_IMAGES,
  HERO_IMAGE,
  MISSION_IMAGE,
} from '../data/product';
import { ResilientImage } from '../components/ResilientImage';

interface StorefrontPageProps {
  onNavigate: (view: AppView, hash?: string) => void;
  onAddToBag: (qty: number) => void;
  onOpenQuickView: () => void;
}

export const StorefrontPage: React.FC<StorefrontPageProps> = ({
  onNavigate,
  onAddToBag,
  onOpenQuickView,
}) => {
  const showcaseImages = GALLERY_IMAGES.slice(0, 3);
  const [selectedShowcaseIdx, setSelectedShowcaseIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const activeShowcase = showcaseImages[selectedShowcaseIdx];

  const handleAddPack = () => {
    onAddToBag(1);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 900);
  };

  return (
    <main id="top" className="flex-1">
      {/* Asymmetric Hero Section */}
      <section className="py-12 lg:py-section border-b border-light-surface-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant font-label text-label-sm">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  verified
                </span>
                <span>Gentle crystal pad for Indian skin</span>
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Smooth skin without the razor burn or salon bill.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-balance">
              Meet Crysglide Pad by Ripkart — a reusable crystal-textured hair remover built for
              Indian students and Gen Z. Zero blades, zero hot wax, and comes in a Him &amp; Her
              Pack of 2.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('storefront', 'products');
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span>Shop Pack of 2 · ₹599</span>
              </a>

              <a
                href="#mission"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('storefront', 'mission');
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span>Read our mission</span>
              </a>
            </div>

            {/* Compact Trust Strip */}
            <div className="pt-gutter-md border-t border-light-surface-variant grid grid-cols-3 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  Pack of 2
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Him &amp; Her value set
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  ₹599 prepaid
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  ₹100 off · ₹699 COD
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  2–7 days
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Pan-India delivery
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-md">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackLabel={HERO_IMAGE.fallbackLabel}
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-gutter-md bg-light-surface-container-lowest border-t border-light-surface-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-secondary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                  <span className="font-label text-label-lg text-light-on-surface tabular-nums">
                    4.8 / 5
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    trusted by 12,400+ customers
                  </span>
                </div>
                <span className="shrink-0 inline-flex items-center px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                  <span>In stock</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Product Showcase (Single SKU, No Variants) */}
      <section id="products" className="py-12 lg:py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                One pack · Zero guesswork
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Crysglide Pad, Pack of 2 (Him &amp; Her)
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Gentle crystal-textured pad for fine arm and leg hair. No cream, no blades, no
                batteries — and the pack of 2 means you both get one.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('product')}
              className="shrink-0 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap"
            >
              <span>View full product page</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          {/* Flagship Product Card */}
          <article
            data-product-id={CRYSGLIDE_PRODUCT.id}
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
          >
            {/* Left: Product Gallery Preview */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="relative rounded-lg overflow-hidden bg-light-surface-container-low border border-light-surface-variant">
                <ResilientImage
                  src={activeShowcase.src}
                  alt={activeShowcase.alt}
                  fallbackLabel={activeShowcase.fallbackLabel}
                  className="w-full aspect-[4/3] object-cover"
                />
                <span className="absolute top-3 left-3 inline-flex items-center px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                  <span>Pack of 2 · Him &amp; Her</span>
                </span>
              </div>

              <div className="grid grid-cols-3 gap-gutter-sm">
                {showcaseImages.map((img, idx) => {
                  const isActive = idx === selectedShowcaseIdx;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setSelectedShowcaseIdx(idx)}
                      aria-label={`Preview ${img.thumbAlt}`}
                      aria-pressed={isActive}
                      className={`rounded-md overflow-hidden bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors ${
                        isActive
                          ? 'border-2 border-light-primary'
                          : 'border border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      <ResilientImage
                        src={img.src}
                        alt={img.thumbAlt}
                        fallbackLabel={img.fallbackLabel}
                        className="w-full aspect-[4/3] object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Offer, Key Benefits & Actions */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-baseline gap-gutter-md">
                  <span className="font-mono text-headline-lg-mobile lg:text-headline-lg text-light-primary tabular-nums">
                    ₹599
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface-variant line-through tabular-nums">
                    ₹699
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm">
                    <span>₹100 off on prepaid</span>
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Pay ₹599 online via UPI / Cards, or ₹699 on Cash on Delivery.
                </p>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Glide it lightly over clean, dry skin in small circular motions to buff away fine
                arm and leg hair and surface dullness in a couple of minutes.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <li className="flex items-start gap-gutter-sm p-gutter-sm rounded-md bg-light-surface-container-low border border-light-surface-variant">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    inventory_2
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface">
                    2 × Crysglide Pads (one for him &amp; her, or home &amp; hostel)
                  </span>
                </li>
                <li className="flex items-start gap-gutter-sm p-gutter-sm rounded-md bg-light-surface-container-low border border-light-surface-variant">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    bolt
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface">
                    No cream, no blades, no batteries to keep buying
                  </span>
                </li>
                <li className="flex items-start gap-gutter-sm p-gutter-sm rounded-md bg-light-surface-container-low border border-light-surface-variant">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    autorenew
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface">
                    Reusable — wipe clean, let dry, and use again
                  </span>
                </li>
                <li className="flex items-start gap-gutter-sm p-gutter-sm rounded-md bg-light-surface-container-low border border-light-surface-variant">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    local_shipping
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface">
                    2–7 day delivery across India · 24-hr return policy
                  </span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-light-surface-variant">
                <button
                  type="button"
                  onClick={handleAddPack}
                  className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
                >
                  <span>{justAdded ? 'Added' : 'Add Pack of 2 to bag'}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenQuickView}
                  className="inline-flex items-center justify-center px-gutter-md py-3 rounded-md bg-light-surface-container-low text-light-on-surface font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap"
                >
                  <span>Specs &amp; box</span>
                </button>
              </div>
            </div>
          </article>

          {/* Why Switch From Razors & Salon Wax */}
          <div className="flex flex-col gap-gutter-md pt-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Why students are switching from razors &amp; hot wax
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                A side-by-side look at what one Crysglide Pack of 2 replaces in your monthly
                routine.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              <article className="h-full bg-light-surface-container-lowest border-2 border-light-primary rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-headline text-title-lg text-light-primary">
                      Crysglide Pack of 2
                    </span>
                    <span className="font-mono text-mono-md text-light-primary tabular-nums">
                      ₹599
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Dry-use crystal pad for fine arm and leg hair. Zero blades, zero heat, and
                    reusable for months.
                  </p>
                </div>
                <span className="font-label text-label-sm text-light-primary">
                  One-time buy · Him &amp; Her included
                </span>
              </article>

              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-headline text-title-lg text-light-on-surface">
                      Disposable Razors
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      ₹300+/mo
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Requires shaving foam, dulls in 2–3 uses, and often leaves razor bumps, nicks,
                    and prickly regrowth.
                  </p>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Recurring blade refills &amp; plastic waste
                </span>
              </article>

              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-headline text-title-lg text-light-on-surface">
                      Salon Hot Wax
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      ₹1,200+/visit
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                    Painful pulls, sticky residue, and scheduling appointments before college fests
                    or weekend trips.
                  </p>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Painful &amp; hard on a student budget
                </span>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Ripkart Mission Section */}
      <section
        id="mission"
        className="py-12 lg:py-section bg-light-surface-container-low border-y border-light-surface-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container-lowest">
              <ResilientImage
                src={MISSION_IMAGE.src}
                alt={MISSION_IMAGE.alt}
                fallbackLabel={MISSION_IMAGE.fallbackLabel}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                Ripkart&apos;s Mission
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Ending painful waxing appointments and overpriced plastic razors for India&apos;s
                Gen Z.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Ripkart started in Bengaluru with a simple question: why do young women on a
                student budget have to choose between painful hot-wax strips, recurring ₹1,500 salon
                visits, and disposable razors that cause ingrown bumps?
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
                Our mission is to build honest, science-backed personal care tools that last for
                years — not weeks. Every Crysglide unit is tested on diverse Indian skin tones and
                built to fit in a hostel shelf or college tote.
              </p>
            </div>

            {/* 3 Mission Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                <span
                  className="material-symbols-outlined text-[22px] text-light-primary"
                  aria-hidden="true"
                >
                  spa
                </span>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Zero razor burn
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Nano-etched glass buffs hair at the surface without nicks or strawberry legs.
                </p>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                <span
                  className="material-symbols-outlined text-[22px] text-light-primary"
                  aria-hidden="true"
                >
                  savings
                </span>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Student-first pricing
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  One ₹599 prepaid pack (Pack of 2) replaces months of cartridge refills and salon
                  trips.
                </p>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                <span
                  className="material-symbols-outlined text-[22px] text-light-primary"
                  aria-hidden="true"
                >
                  recycling
                </span>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Less plastic waste
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Reusable crystal-textured pad means zero single-use blades in landfills.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* How Crysglide Works Section */}
      <section id="how-it-works" className="py-12 lg:py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              How Crysglide works in 3 gentle steps
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              No charging cables, no creams, and no prep time. Use it on dry skin right in your
              dorm or room.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[24px] text-light-primary"
                aria-hidden="true"
              >
                wb_sunny
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Start on dry skin
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Dry skin only — do not use on wet skin or with water, soap, or cream so the
                crystal surface grips fine hair cleanly.
              </p>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[24px] text-light-primary"
                aria-hidden="true"
              >
                motion_photos_on
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Glide in light circles
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Hold the pad flat and apply light pressure — don&apos;t press hard. Stop once the
                area feels smooth.
              </p>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[24px] text-light-primary"
                aria-hidden="true"
              >
                clean_hands
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Wipe clean &amp; store dry
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                Wipe off residue, moisturize afterwards, and let the pad dry fully before storing in
                a dry place.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
