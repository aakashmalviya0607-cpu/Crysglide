import nightSkyImg from '../assets/images/newyear_bogo_hero_1798403593859.jpg';
import giftLightsImg from '../assets/images/newyear_bogo_duo_1798403597122.jpg';
import { MoneyV2 } from '../lib/shopify';

export type SeasonalMode = 'christmas' | 'newyear' | 'off';

/**
 * Optional manual override ('christmas' | 'newyear' | 'off').
 * Set to 'newyear' for the active New Year 2027 Buy 1 Get 1 Free campaign.
 * Change to null to revert to date-based auto switching.
 */
export const SEASONAL_OVERRIDE: SeasonalMode | null = 'newyear';

export const CHRISTMAS_TARGET_ISO = '2026-12-25T23:59:59+05:30';
export const NEW_YEAR_TARGET_ISO = '2027-01-01T23:59:59+05:30';
export const NEW_YEAR_END_ISO = '2027-01-05T23:59:59+05:30';

export function getSeasonalMode(nowMs: number = Date.now()): SeasonalMode {
  if (SEASONAL_OVERRIDE) return SEASONAL_OVERRIDE;
  const christmasEnd = new Date(CHRISTMAS_TARGET_ISO).getTime();
  const newYearEnd = new Date(NEW_YEAR_END_ISO).getTime();
  if (nowMs <= christmasEnd) return 'christmas';
  if (nowMs <= newYearEnd) return 'newyear';
  return 'off';
}

export const ACTIVE_SEASON: SeasonalMode = getSeasonalMode();
export const IS_NEW_YEAR = ACTIVE_SEASON === 'newyear';

/** True while either Christmas Sale or New Year Sale theme is active */
export const HOLIDAY_THEME_ENABLED = ACTIVE_SEASON !== 'off';

/** Total pads shipped per 1 paid unit during the New Year Buy 1 Get 1 Free offer */
export const BOGO_UNITS_PER_ORDER = 2;

export interface SeasonCopy {
  kicker: string;
  saleName: string;
  offerShort: string;
  offerLong: string;
  featuredLabel: string;
  bannerKicker: string;
  bannerHeadline: string;
  heroCta: string;
  countdownLabel: string;
  countdownTargetIso: string;
  countdownAria: string;
  arrivedMessage: string;
  saleDropNote: string;
}

const CHRISTMAS_COPY: SeasonCopy = {
  kicker: 'Christmas Night Sale',
  saleName: 'Christmas Sale',
  offerShort: 'Festive Price',
  offerLong: 'Christmas Sale price drop applied automatically',
  featuredLabel: 'Christmas featured essential',
  bannerKicker: 'Holiday Gift Event',
  bannerHeadline: 'Christmas Sale price drop is live on Crysglide.',
  heroCta: 'Shop the Christmas Sale',
  countdownLabel: 'Christmas ends in',
  countdownTargetIso: CHRISTMAS_TARGET_ISO,
  countdownAria: 'Countdown to end of Christmas Day',
  arrivedMessage: 'Merry Christmas! Festive deals are live now.',
  saleDropNote: 'Christmas Sale',
};

const NEW_YEAR_COPY: SeasonCopy = {
  kicker: 'New Year 2027',
  saleName: 'New Year Sale',
  offerShort: 'Buy 1, Get 1 Free',
  offerLong: 'Buy 1, Get 1 Free — 2 pads included in every order',
  featuredLabel: 'New Year featured essential',
  bannerKicker: 'New Year Offer',
  bannerHeadline: 'Order one Crysglide pad, receive a second one free.',
  heroCta: 'Shop the New Year Sale',
  countdownLabel: 'Offer ends in',
  countdownTargetIso: NEW_YEAR_TARGET_ISO,
  countdownAria: 'Countdown to end of New Year offer',
  arrivedMessage: 'Happy New Year 2027! Your offer is live now.',
  saleDropNote: 'New Year Offer',
};

export const SEASON_COPY: SeasonCopy = IS_NEW_YEAR ? NEW_YEAR_COPY : CHRISTMAS_COPY;

export const BOGO_USE_CASES = [
  {
    icon: 'home',
    title: 'One at home, one in your bag',
    desc: 'Keep one pad on your shelf and slip the free second pad into your college, gym, or travel pouch.',
  },
  {
    icon: 'inventory_2',
    title: 'Fresh backup ready anytime',
    desc: 'Buying for yourself? You get a brand-new spare pad included free so you never pay shipping twice.',
  },
  {
    icon: 'card_giftcard',
    title: 'Or gift the free one',
    desc: 'Give the extra pad to a sister, roommate, or friend for the New Year—at zero extra cost.',
  },
] as const;

export const HOLIDAY_IMAGES = {
  nightSky: {
    src: nightSkyImg,
    alt: 'Midnight obsidian sky lit by golden New Year fireworks and warm bokeh glow',
  },
  giftLights: {
    src: giftLightsImg,
    alt: 'Two matching metallic cobalt-blue Crysglide crystal grooming pads presented side by side with a champagne-gold satin ribbon',
  },
};

/** Flat discount applied automatically on prepaid orders at Razorpay checkout */
export const PREPAID_DISCOUNT_AMOUNT = 100;

/** Returns the prepaid price after subtracting PREPAID_DISCOUNT_AMOUNT, or null if not applicable */
export function getPrepaidPrice(price: MoneyV2 | null | undefined): MoneyV2 | null {
  if (!price) return null;
  const amount = Number(price.amount);
  if (!Number.isFinite(amount) || amount <= PREPAID_DISCOUNT_AMOUNT) return null;
  return {
    amount: String(amount - PREPAID_DISCOUNT_AMOUNT),
    currencyCode: price.currencyCode,
  };
}

/** Returns the effective per-pad price when BOGO (2 pads per paid item) is active */
export function getPerPadPrice(price: MoneyV2 | null | undefined): MoneyV2 | null {
  if (!price) return null;
  const amount = Number(price.amount);
  if (!Number.isFinite(amount) || amount <= 0) return null;
  const perPad = Math.round((amount / BOGO_UNITS_PER_ORDER) * 100) / 100;
  return {
    amount: String(perPad),
    currencyCode: price.currencyCode,
  };
}

export function getDiscountPercent(
  price: MoneyV2 | null | undefined,
  compareAt: MoneyV2 | null | undefined,
): number | null {
  if (!price || !compareAt) return null;
  const p = Number(price.amount);
  const c = Number(compareAt.amount);
  if (!Number.isFinite(p) || !Number.isFinite(c) || c <= p || c <= 0) return null;
  return Math.round(((c - p) / c) * 100);
}
