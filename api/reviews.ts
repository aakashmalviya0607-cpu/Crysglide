// Vercel Serverless Function: Secure server-side proxy for Judge.me (Shopify Reviews App)
// Reads JUDGEME_PRIVATE_TOKEN from server env vars ONLY — never expose private tokens in browser code.

interface ApiRequest {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => void;
  json: (payload: unknown) => void;
}

interface JudgeMePicture {
  urls?: {
    small?: string;
    compact?: string;
    huge?: string;
    original?: string;
  };
  hidden?: boolean;
}

interface JudgeMeRawReview {
  id?: number | string;
  title?: string | null;
  body?: string | null;
  rating?: number;
  created_at?: string;
  verified?: string | boolean | null;
  hidden?: boolean;
  published?: boolean;
  curated?: string;
  reviewer?: {
    name?: string | null;
    verified_buyer?: boolean;
  };
  pictures?: JudgeMePicture[];
}

function getEnv(): Record<string, string | undefined> {
  return (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
}

function firstQueryValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0]?.trim() ?? '';
  return typeof value === 'string' ? value.trim() : '';
}

function normalizeDomain(raw: string | undefined): string {
  if (!raw) return '';
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .split('/')[0]
    .split('?')[0]
    .trim();
}

function isSafeHttps(url: unknown): url is string {
  if (typeof url !== 'string' || !url.startsWith('https://')) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  const env = getEnv();
  const shopDomain = normalizeDomain(env.JUDGEME_SHOP_DOMAIN || env.VITE_SHOPIFY_STORE_DOMAIN);
  const privateToken = env.JUDGEME_PRIVATE_TOKEN?.trim() ?? '';

  if (req.method === 'GET') {
    if (!shopDomain || !privateToken) {
      res.setHeader('Cache-Control', 'no-store');
      res.status(200).json({
        configured: false,
        source: 'judgeme',
        reviews: [],
        totalCount: 0,
        averageRating: 0,
        breakdown: [5, 4, 3, 2, 1].map((star) => ({ star, count: 0, pct: 0 })),
      });
      return;
    }

    const rawProductId = firstQueryValue(req.query?.product_id);
    const productId = /^\d+$/.test(rawProductId) ? rawProductId : '';

    try {
      const params = new URLSearchParams({
        api_token: privateToken,
        shop_domain: shopDomain,
        per_page: '100',
        page: '1',
      });
      if (productId) {
        params.set('product_external_id', productId);
      }

      const upstream = await fetch(`https://judge.me/api/v1/reviews?${params.toString()}`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });

      if (!upstream.ok) {
        res.status(502).json({
          configured: true,
          error: `Could not reach Judge.me (status ${upstream.status}).`,
        });
        return;
      }

      const data = (await upstream.json()) as { reviews?: JudgeMeRawReview[] };
      const rawReviews = Array.isArray(data.reviews) ? data.reviews : [];

      const published = rawReviews.filter((r) => {
        if (r.hidden) return false;
        if (r.published === false) return false;
        if (typeof r.curated === 'string' && r.curated.toLowerCase() === 'spam') return false;
        return typeof r.body === 'string' && r.body.trim().length > 0;
      });

      const reviews = published.map((r) => {
        const ratingNum = Math.min(5, Math.max(1, Math.round(Number(r.rating) || 5)));
        const pictures = (Array.isArray(r.pictures) ? r.pictures : [])
          .filter((pic) => !pic.hidden)
          .map((pic) => {
            const thumb = pic.urls?.compact || pic.urls?.small || pic.urls?.original || pic.urls?.huge;
            const full = pic.urls?.huge || pic.urls?.original || pic.urls?.compact || pic.urls?.small;
            return { thumb, full };
          })
          .filter((pic): pic is { thumb: string; full: string } => isSafeHttps(pic.thumb) && isSafeHttps(pic.full));

        const verified =
          r.verified === true ||
          r.verified === 'verified_buyer' ||
          r.verified === 'confirmed-buyer' ||
          r.reviewer?.verified_buyer === true;

        return {
          id: `jm_${String(r.id ?? Math.random())}`,
          author: (r.reviewer?.name || 'Customer').trim().slice(0, 60),
          rating: ratingNum as 1 | 2 | 3 | 4 | 5,
          title: r.title?.trim() ? r.title.trim().slice(0, 120) : undefined,
          body: (r.body ?? '').trim().slice(0, 1500),
          createdAt: r.created_at || new Date().toISOString(),
          verified,
          pictures,
          source: 'judgeme' as const,
        };
      });

      const totalCount = reviews.length;
      const sum = reviews.reduce((acc, item) => acc + item.rating, 0);
      const averageRating = totalCount > 0 ? Math.round((sum / totalCount) * 10) / 10 : 0;
      const breakdown = [5, 4, 3, 2, 1].map((star) => {
        const count = reviews.filter((item) => item.rating === star).length;
        return { star, count, pct: totalCount > 0 ? Math.round((count / totalCount) * 100) : 0 };
      });

      res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
      res.status(200).json({
        configured: true,
        source: 'judgeme',
        reviews,
        totalCount,
        averageRating,
        breakdown,
      });
    } catch {
      res.status(502).json({
        configured: true,
        error: 'Failed to load reviews from Judge.me.',
      });
    }
    return;
  }

  if (req.method === 'POST') {
    if (!shopDomain || !privateToken) {
      res.status(503).json({
        configured: false,
        error: 'Shopify reviews app is not connected yet.',
      });
      return;
    }

    let bodyObj: Record<string, unknown> = {};
    if (typeof req.body === 'string') {
      try {
        bodyObj = JSON.parse(req.body) as Record<string, unknown>;
      } catch {
        res.status(400).json({ error: 'Invalid JSON payload.' });
        return;
      }
    } else if (req.body && typeof req.body === 'object') {
      bodyObj = req.body as Record<string, unknown>;
    }

    const name = typeof bodyObj.name === 'string' ? bodyObj.name.trim().slice(0, 60) : '';
    const email = typeof bodyObj.email === 'string' ? bodyObj.email.trim().slice(0, 120) : '';
    const title = typeof bodyObj.title === 'string' ? bodyObj.title.trim().slice(0, 100) : '';
    const body = typeof bodyObj.body === 'string' ? bodyObj.body.trim().slice(0, 1000) : '';
    const rawRating = Number(bodyObj.rating);
    const rating = Number.isFinite(rawRating) ? Math.min(5, Math.max(1, Math.round(rawRating))) : 0;
    const rawProductId = typeof bodyObj.productId === 'string' ? bodyObj.productId.trim() : '';
    const productId = /^\d+$/.test(rawProductId) ? rawProductId : '';

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your name.' });
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (rating < 1 || rating > 5) {
      res.status(400).json({ error: 'Please choose a rating between 1 and 5.' });
      return;
    }
    if (body.length < 15) {
      res.status(400).json({ error: 'Please write at least 15 characters.' });
      return;
    }
    if (!productId) {
      res.status(400).json({ error: 'Missing product identifier.' });
      return;
    }

    try {
      const upstream = await fetch('https://judge.me/api/v1/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          shop_domain: shopDomain,
          api_token: privateToken,
          platform: 'shopify',
          id: productId,
          email,
          name,
          rating,
          title,
          body,
        }),
      });

      if (!upstream.ok) {
        res.status(502).json({ error: 'Could not submit your review right now. Please try again.' });
        return;
      }

      res.status(201).json({ ok: true });
    } catch {
      res.status(502).json({ error: 'Could not reach the reviews service.' });
    }
    return;
  }

  res.status(405).json({ error: 'Method not allowed.' });
}
