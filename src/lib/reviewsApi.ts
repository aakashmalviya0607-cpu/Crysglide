import { CustomerReview } from '../data/reviews';

export interface RatingBreakdownRow {
  star: number;
  count: number;
  pct: number;
}

export interface RemoteReviewsState {
  status: 'idle' | 'loading' | 'ready' | 'unconfigured' | 'error';
  configured: boolean;
  reviews: CustomerReview[];
  totalCount: number;
  averageRating: number;
  breakdown: RatingBreakdownRow[];
}

export interface SubmitJudgeMeReviewInput {
  productId: string;
  name: string;
  email: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title?: string;
  body: string;
}

/**
 * Extracts numeric Shopify product ID from a Storefront GraphQL GID.
 * Example: "gid://shopify/Product/8765432109876" -> "8765432109876"
 */
export function extractNumericShopifyId(gid: string | null | undefined): string | null {
  if (!gid) return null;
  const match = gid.match(/(\d+)$/);
  return match ? match[1] : null;
}

export async function fetchShopifyAppReviews(productGid?: string | null): Promise<RemoteReviewsState> {
  const numericId = extractNumericShopifyId(productGid);
  const query = numericId ? `?product_id=${encodeURIComponent(numericId)}` : '';

  try {
    const response = await fetch(`/api/reviews${query}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      return {
        status: 'unconfigured',
        configured: false,
        reviews: [],
        totalCount: 0,
        averageRating: 0,
        breakdown: [5, 4, 3, 2, 1].map((star) => ({ star, count: 0, pct: 0 })),
      };
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        status: 'unconfigured',
        configured: false,
        reviews: [],
        totalCount: 0,
        averageRating: 0,
        breakdown: [5, 4, 3, 2, 1].map((star) => ({ star, count: 0, pct: 0 })),
      };
    }

    const payload = (await response.json()) as {
      configured?: boolean;
      reviews?: CustomerReview[];
      totalCount?: number;
      averageRating?: number;
      breakdown?: RatingBreakdownRow[];
      error?: string;
    };

    if (!payload.configured) {
      return {
        status: 'unconfigured',
        configured: false,
        reviews: [],
        totalCount: 0,
        averageRating: 0,
        breakdown: [5, 4, 3, 2, 1].map((star) => ({ star, count: 0, pct: 0 })),
      };
    }

    if (payload.error) {
      return {
        status: 'error',
        configured: true,
        reviews: [],
        totalCount: 0,
        averageRating: 0,
        breakdown: [5, 4, 3, 2, 1].map((star) => ({ star, count: 0, pct: 0 })),
      };
    }

    return {
      status: 'ready',
      configured: true,
      reviews: Array.isArray(payload.reviews) ? payload.reviews : [],
      totalCount: typeof payload.totalCount === 'number' ? payload.totalCount : 0,
      averageRating: typeof payload.averageRating === 'number' ? payload.averageRating : 0,
      breakdown: Array.isArray(payload.breakdown)
        ? payload.breakdown
        : [5, 4, 3, 2, 1].map((star) => ({ star, count: 0, pct: 0 })),
    };
  } catch {
    return {
      status: 'unconfigured',
      configured: false,
      reviews: [],
      totalCount: 0,
      averageRating: 0,
      breakdown: [5, 4, 3, 2, 1].map((star) => ({ star, count: 0, pct: 0 })),
    };
  }
}

export async function submitShopifyAppReview(
  input: SubmitJudgeMeReviewInput,
): Promise<{ ok: boolean; error?: string; unconfigured?: boolean }> {
  try {
    const response = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(input),
    });

    if (response.status === 404 || response.status === 503) {
      return { ok: false, unconfigured: true };
    }

    const payload = (await response.json().catch(() => ({}))) as {
      ok?: boolean;
      error?: string;
      configured?: boolean;
    };

    if (payload.configured === false) {
      return { ok: false, unconfigured: true };
    }

    if (!response.ok || !payload.ok) {
      return { ok: false, error: payload.error || 'Could not submit review right now.' };
    }

    return { ok: true };
  } catch {
    return { ok: false, unconfigured: true };
  }
}
