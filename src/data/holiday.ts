import nightSkyImg from '../assets/images/christmas_night_sky_1798037607445.jpg';
import giftLightsImg from '../assets/images/christmas_gift_lights_1798037608322.jpg';
import { MoneyV2 } from '../lib/shopify';

/** Set to false on Dec 26 to easily switch off festive visuals */
export const HOLIDAY_THEME_ENABLED = true;

/** Countdown target: end of Christmas Day (IST) */
export const CHRISTMAS_TARGET_ISO = '2026-12-25T23:59:59+05:30';

export const HOLIDAY_IMAGES = {
  nightSky: {
    src: nightSkyImg,
    alt: 'Starry Christmas night sky with Santa Claus sleigh and reindeer gliding past a glowing full moon over snowy evergreen pines',
  },
  giftLights: {
    src: giftLightsImg,
    alt: 'Cobalt blue holiday gift box with a crimson satin ribbon nestled among frosted pine branches and warm golden fairy lights',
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
