export interface ReviewPicture {
  thumb: string;
  full: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  city?: string;
  areaUsed?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title?: string;
  body: string;
  createdAt: string;
  verified?: boolean;
  localOnly?: boolean;
  pictures?: ReviewPicture[];
  source?: 'judgeme' | 'manual' | 'local';
}

export const REVIEW_AREAS = [
  'Arms',
  'Legs',
  'Hands & fingers',
  'Feet & toes',
  'Bought as a gift',
] as const;

export const LOCAL_REVIEWS_STORAGE_KEY = 'ripkart_local_reviews_v1';

/** Minimum number of published real reviews required before showing ratings/reviews publicly */
export const MIN_REVIEWS_TO_DISPLAY = 10;

/**
 * Published verified customer reviews.
 * Add real buyer feedback received via email, WhatsApp, or Instagram DMs here.
 */
export const PUBLISHED_REVIEWS: CustomerReview[] = [];

export const TRUST_COMMITMENTS = [
  {
    icon: 'verified_user',
    title: 'Real reviews only',
    desc: 'We never post paid or fake ratings. Every published review comes from a real buyer.',
  },
  {
    icon: 'local_shipping',
    title: 'Free discreet delivery',
    desc: 'Plain outer packaging shipped across India in 2–7 days with free shipping included.',
  },
  {
    icon: 'lock',
    title: 'Protected checkout',
    desc: 'Pay safely with Razorpay, UPI, Cards, or Cash on Delivery directly at checkout.',
  },
  {
    icon: 'support_agent',
    title: 'Direct support',
    desc: 'Questions or order help? Reach our Delhi team anytime at ripkart.in@gmail.com.',
  },
] as const;

export function loadLocalReviews(): CustomerReview[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is CustomerReview => {
      if (!item || typeof item !== 'object') return false;
      const r = item as Record<string, unknown>;
      return (
        typeof r.id === 'string' &&
        typeof r.author === 'string' &&
        typeof r.body === 'string' &&
        typeof r.rating === 'number' &&
        r.rating >= 1 &&
        r.rating <= 5 &&
        typeof r.createdAt === 'string'
      );
    });
  } catch {
    return [];
  }
}

export function saveLocalReview(review: CustomerReview): CustomerReview[] {
  const existing = loadLocalReviews().filter((item) => item.id !== review.id);
  const next = [review, ...existing].slice(0, 20);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LOCAL_REVIEWS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  }
  return next;
}

export function deleteLocalReview(reviewId: string): CustomerReview[] {
  const next = loadLocalReviews().filter((item) => item.id !== reviewId);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LOCAL_REVIEWS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  }
  return next;
}

export function buildReviewMailtoHref(review: CustomerReview): string {
  const subject = `Crysglide Review (${review.rating}/5) — ${review.author}`;
  const lines = [
    `Name: ${review.author}`,
    review.city ? `City: ${review.city}` : null,
    review.areaUsed ? `Used on: ${review.areaUsed}` : null,
    `Rating: ${review.rating} / 5`,
    review.title ? `Headline: ${review.title}` : null,
    '',
    review.body,
    '',
    '(Please attach an order number if you would like a Verified Buyer label.)',
  ].filter((line): line is string => line !== null);

  return `mailto:ripkart.in@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    lines.join('\n'),
  )}`;
}
