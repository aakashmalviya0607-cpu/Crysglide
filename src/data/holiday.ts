import nightSkyImg from '../assets/images/christmas_night_sky_1798037607445.jpg';
import giftLightsImg from '../assets/images/christmas_gift_lights_1798037608322.jpg';
import { MoneyV2 } from '../lib/shopify';

export type SeasonalMode = 'christmas' | 'newyear' | 'off';

/**
 * Optional manual override ('christmas' | 'newyear' | 'off').
 * Leave null to auto-switch from Christmas Sale -> New Year Sale on Dec 26 (IST),
 * and back to evergreen storefront after Jan 5, 2027 (IST).
 */
export const SEASONAL_OVERRIDE: SeasonalMode | null = null;

export const CHRISTMAS_TARGET_ISO = '2026-12-25T23:59:59+05:30';
export const NEW_YEAR_TARGET_ISO = '2026-12-31T23:59:59+05:30';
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

export interface SeasonCopy {
  kicker: string;
  saleName: string;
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
  featuredLabel: 'Christmas featured essential',
  bannerKicker: 'Holiday Gift Event',
  bannerHeadline: 'Christmas Sale price drop is live on Crysglide.',
  heroCta: 'Shop Christmas Sale',
  countdownLabel: 'Christmas ends in',
  countdownTargetIso: CHRISTMAS_TARGET_ISO,
  countdownAria: 'Countdown to end of Christmas Day',
  arrivedMessage: 'Merry Christmas! Festive deals are live now.',
  saleDropNote: 'Christmas Sale',
};

const NEW_YEAR_COPY: SeasonCopy = {
  kicker: 'New Year Sale 2027',
  saleName: 'New Year Sale',
  featuredLabel: 'New Year featured essential',
  bannerKicker: 'New Year Celebration',
  bannerHeadline: 'New Year Sale price drop is live on Crysglide.',
  heroCta: 'Shop New Year Sale',
  countdownLabel: 'New Year ends in',
  countdownTargetIso: NEW_YEAR_TARGET_ISO,
  countdownAria: 'Countdown to New Year 2027',
  arrivedMessage: 'Happy New Year 2027! Festive deals are live now.',
  saleDropNote: 'New Year Sale',
};

export const SEASON_COPY: SeasonCopy = IS_NEW_YEAR ? NEW_YEAR_COPY : CHRISTMAS_COPY;

export const HOLIDAY_IMAGES = {
  nightSky: {
    src: nightSkyImg,
    alt: 'Starry night sky glowing over evergreen pines with warm golden light',
  },
  giftLights: {
    src: giftLightsImg,
    alt: 'Cobalt blue gift box with a crimson satin ribbon nestled among frosted pine branches and warm golden fairy lights',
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
