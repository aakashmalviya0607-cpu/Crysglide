import React, { useEffect, useMemo, useState } from 'react';
import {
  buildReviewMailtoHref,
  CustomerReview,
  deleteLocalReview,
  loadLocalReviews,
  MIN_REVIEWS_TO_DISPLAY,
  PUBLISHED_REVIEWS,
  REVIEW_AREAS,
  saveLocalReview,
  TRUST_COMMITMENTS,
} from '../data/reviews';
import {
  extractNumericShopifyId,
  fetchShopifyAppReviews,
  RemoteReviewsState,
  submitShopifyAppReview,
} from '../lib/reviewsApi';
import { ShopifyReviewSummary } from '../lib/shopify';
import { HOLIDAY_THEME_ENABLED } from '../data/holiday';

interface CustomerReviewsProps {
  id?: string;
  productId?: string | null;
  productTitle?: string;
  metafieldSummary?: ShopifyReviewSummary | null;
  surfaceTone?: 'cobalt' | 'surface';
  onSummaryChange?: (summary: ShopifyReviewSummary | null) => void;
}

const STAR_VALUES = [1, 2, 3, 4, 5] as const;

function formatReviewDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

const StarRow: React.FC<{ rating: number; size?: 'sm' | 'md' }> = ({ rating, size = 'sm' }) => {
  const px = size === 'md' ? 'text-[22px]' : 'text-[17px]';
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
      role="img"
    >
      {STAR_VALUES.map((star) => {
        const filled = star <= Math.round(rating);
        return (
          <span
            key={star}
            className={`material-symbols-outlined ${px} ${
              filled ? 'text-gold-400' : 'text-border-strong'
            }`}
            style={{ fontVariationSettings: filled ? "'FILL' 1" : "'FILL' 0" }}
            aria-hidden="true"
          >
            star
          </span>
        );
      })}
    </div>
  );
};

export const CustomerReviews: React.FC<CustomerReviewsProps> = ({
  id = 'reviews',
  productId = null,
  productTitle = 'Crysglide',
  metafieldSummary = null,
  surfaceTone = 'cobalt',
  onSummaryChange,
}) => {
  const [localReviews, setLocalReviews] = useState<CustomerReview[]>(() => loadLocalReviews());
  const [remoteState, setRemoteState] = useState<RemoteReviewsState>({
    status: 'loading',
    configured: false,
    reviews: [],
    totalCount: 0,
    averageRating: 0,
    breakdown: [5, 4, 3, 2, 1].map((star) => ({ star, count: 0, pct: 0 })),
  });
  const [filterMode, setFilterMode] = useState<'all' | 'photos'>('all');
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [author, setAuthor] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [areaUsed, setAreaUsed] = useState<string>(REVIEW_AREAS[0]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<{
    mode: 'judgeme' | 'local';
    author: string;
    review?: CustomerReview;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetchShopifyAppReviews(productId).then((next) => {
      if (active) {
        setRemoteState(next);
      }
    });
    return () => {
      active = false;
    };
  }, [productId]);

  const numericProductId = extractNumericShopifyId(productId);
  const isJudgeMeConnected = remoteState.configured && remoteState.status === 'ready';

  const publishedReviews = useMemo(
    () => (isJudgeMeConnected ? remoteState.reviews : PUBLISHED_REVIEWS),
    [isJudgeMeConnected, remoteState.reviews],
  );

  const allReviews = useMemo(
    () => [...localReviews, ...publishedReviews],
    [localReviews, publishedReviews],
  );

  const photoReviewsCount = useMemo(
    () => allReviews.filter((r) => Array.isArray(r.pictures) && r.pictures.length > 0).length,
    [allReviews],
  );

  const visibleReviews = useMemo(
    () =>
      filterMode === 'photos'
        ? allReviews.filter((r) => Array.isArray(r.pictures) && r.pictures.length > 0)
        : allReviews,
    [allReviews, filterMode],
  );

  const ratingStats = useMemo(() => {
    if (isJudgeMeConnected && remoteState.totalCount > 0) {
      return {
        count: remoteState.totalCount,
        average: remoteState.averageRating,
        breakdown: remoteState.breakdown,
        hasDistribution: true,
      };
    }

    if (metafieldSummary && metafieldSummary.count > 0) {
      return {
        count: metafieldSummary.count,
        average: metafieldSummary.average,
        breakdown: [],
        hasDistribution: false,
      };
    }

    const count = PUBLISHED_REVIEWS.length;
    if (count === 0) {
      return { count: 0, average: 0, breakdown: [], hasDistribution: false };
    }

    const sum = PUBLISHED_REVIEWS.reduce((acc, item) => acc + item.rating, 0);
    const breakdown = [5, 4, 3, 2, 1].map((star) => {
      const starCount = PUBLISHED_REVIEWS.filter((item) => item.rating === star).length;
      return { star, count: starCount, pct: Math.round((starCount / count) * 100) };
    });
    return {
      count,
      average: Math.round((sum / count) * 10) / 10,
      breakdown,
      hasDistribution: true,
    };
  }, [isJudgeMeConnected, remoteState, metafieldSummary]);

  const meetsDisplayThreshold = ratingStats.count >= MIN_REVIEWS_TO_DISPLAY;

  useEffect(() => {
    if (!onSummaryChange) return;
    if (meetsDisplayThreshold && ratingStats.average > 0) {
      onSummaryChange({ average: ratingStats.average, count: ratingStats.count });
    } else {
      onSummaryChange(null);
    }
  }, [onSummaryChange, meetsDisplayThreshold, ratingStats.average, ratingStats.count]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanAuthor = author.trim();
    const cleanEmail = email.trim();
    const cleanBody = body.trim();

    if (cleanAuthor.length < 2) {
      setFormError('Please enter your first name or initials.');
      return;
    }
    if (isJudgeMeConnected && (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail))) {
      setFormError('Please enter a valid email address so your review can be verified.');
      return;
    }
    if (cleanBody.length < 15) {
      setFormError('Please write at least a short sentence (15+ characters) about your experience.');
      return;
    }

    setFormError(null);

    if (isJudgeMeConnected && numericProductId) {
      setIsSubmitting(true);
      const res = await submitShopifyAppReview({
        productId: numericProductId,
        name: cleanAuthor.slice(0, 60),
        email: cleanEmail.slice(0, 120),
        rating,
        title: title.trim() ? title.trim().slice(0, 100) : undefined,
        body: cleanBody.slice(0, 1000),
      });
      setIsSubmitting(false);

      if (res.ok) {
        setSubmittedNotice({ mode: 'judgeme', author: cleanAuthor });
        setAuthor('');
        setEmail('');
        setCity('');
        setTitle('');
        setBody('');
        setRating(5);
        setIsFormOpen(false);
        return;
      }

      if (!res.unconfigured) {
        setFormError(res.error || 'Could not submit your review right now. Please try again.');
        return;
      }
    }

    const newReview: CustomerReview = {
      id: `local_${Date.now()}`,
      author: cleanAuthor.slice(0, 50),
      city: city.trim() ? city.trim().slice(0, 40) : undefined,
      areaUsed,
      rating,
      title: title.trim() ? title.trim().slice(0, 80) : undefined,
      body: cleanBody.slice(0, 600),
      createdAt: new Date().toISOString(),
      verified: false,
      localOnly: true,
      source: 'local',
    };

    const next = saveLocalReview(newReview);
    setLocalReviews(next);
    setSubmittedNotice({ mode: 'local', author: cleanAuthor, review: newReview });
    setAuthor('');
    setEmail('');
    setCity('');
    setTitle('');
    setBody('');
    setRating(5);
    setIsFormOpen(false);
  };

  const handleRemoveLocal = (reviewId: string) => {
    setLocalReviews(deleteLocalReview(reviewId));
    if (submittedNotice?.review?.id === reviewId) {
      setSubmittedNotice(null);
    }
  };

  const bgClass =
    surfaceTone === 'cobalt'
      ? 'bg-cobalt-50 border-b border-border-hairline'
      : 'bg-surface border-b border-border-hairline';

  // Keep the reviews section quietly hidden until enough real reviews exist to build trust.
  if (!meetsDisplayThreshold) {
    return null;
  }

  return (
    <section id={id} className={`py-16 lg:py-24 scroll-mt-24 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span
              className={`text-xs font-semibold tracking-wide ${
                HOLIDAY_THEME_ENABLED ? 'text-crimson-600' : 'text-cobalt-600'
              }`}
            >
              Customer reviews
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-pine-950 text-balance">
              Honest feedback from {productTitle} buyers
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              We keep reviews genuine—no paid comments or invented scores. Tried {productTitle}? Share how it worked on your dry skin.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsFormOpen((prev) => !prev);
              setSubmittedNotice(null);
            }}
            className={`shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md font-display text-sm font-semibold transition-colors whitespace-nowrap ${
              isFormOpen
                ? 'bg-surface border border-border-strong text-ink hover:bg-surface-muted'
                : HOLIDAY_THEME_ENABLED
                  ? 'bg-crimson-600 hover:bg-crimson-700 text-white shadow-sm'
                  : 'bg-cobalt-600 hover:bg-cobalt-700 text-white shadow-sm'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {isFormOpen ? 'close' : 'rate_review'}
            </span>
            <span>{isFormOpen ? 'Close form' : 'Write a review'}</span>
          </button>
        </div>

        {/* Submission Confirmation Banner */}
        {submittedNotice && (
          <div
            role="status"
            className="rounded-xl border border-leaf-600/35 bg-mint-100 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-[22px] text-leaf-700 shrink-0 mt-0.5"
                aria-hidden="true"
              >
                check_circle
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-base font-semibold text-pine-950">
                  {submittedNotice.mode === 'judgeme'
                    ? `Thank you, ${submittedNotice.author}—your review has been submitted.`
                    : `Thank you, ${submittedNotice.author}—your review is saved on this device.`}
                </h3>
                <p className="text-xs sm:text-sm text-pine-950/80 leading-relaxed">
                  {submittedNotice.mode === 'judgeme'
                    ? 'It has been sent to our Shopify reviews app and will appear here as soon as it is approved.'
                    : 'To have it verified and shown to all shoppers on ripkart.store, send it to our team in one click below.'}
                </p>
              </div>
            </div>
            {submittedNotice.mode === 'local' && submittedNotice.review && (
              <a
                href={buildReviewMailtoHref(submittedNotice.review)}
                className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-pine-950 text-white text-xs font-semibold hover:bg-cobalt-700 transition-colors whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  mail
                </span>
                <span>Send to publish</span>
              </a>
            )}
          </div>
        )}

        {/* Review Submission Form */}
        {isFormOpen && (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-border-hairline bg-surface p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-12 flex flex-col gap-2">
              <span className="text-xs font-semibold text-ink">Your rating</span>
              <div className="flex items-center gap-1" role="radiogroup" aria-label="Star rating">
                {STAR_VALUES.map((star) => {
                  const selected = star <= rating;
                  return (
                    <button
                      key={star}
                      type="button"
                      role="radio"
                      aria-checked={star === rating}
                      aria-label={`${star} star${star === 1 ? '' : 's'}`}
                      onClick={() => setRating(star)}
                      className="p-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 transition-transform hover:scale-110"
                    >
                      <span
                        className={`material-symbols-outlined text-[28px] ${
                          selected ? 'text-gold-400' : 'text-border-strong'
                        }`}
                        style={{ fontVariationSettings: selected ? "'FILL' 1" : "'FILL' 0" }}
                        aria-hidden="true"
                      >
                        star
                      </span>
                    </button>
                  );
                })}
                <span className="ml-2 font-mono text-xs font-semibold text-ink-muted tabular-nums">
                  {rating}.0 / 5
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-1.5">
              <label htmlFor="review-author" className="text-xs font-semibold text-ink">
                Your name *
              </label>
              <input
                id="review-author"
                type="text"
                required
                maxLength={50}
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Priya S."
                className="w-full px-3.5 py-2.5 rounded-md border border-border-hairline bg-surface text-sm text-ink placeholder:text-ink-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600"
              />
            </div>

            {isJudgeMeConnected ? (
              <div className="lg:col-span-4 flex flex-col gap-1.5">
                <label htmlFor="review-email" className="text-xs font-semibold text-ink">
                  Email (private, for verification) *
                </label>
                <input
                  id="review-email"
                  type="email"
                  required
                  maxLength={120}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-md border border-border-hairline bg-surface text-sm text-ink placeholder:text-ink-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600"
                />
              </div>
            ) : (
              <div className="lg:col-span-4 flex flex-col gap-1.5">
                <label htmlFor="review-city" className="text-xs font-semibold text-ink">
                  City (optional)
                </label>
                <input
                  id="review-city"
                  type="text"
                  maxLength={40}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Delhi"
                  className="w-full px-3.5 py-2.5 rounded-md border border-border-hairline bg-surface text-sm text-ink placeholder:text-ink-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600"
                />
              </div>
            )}

            <div className="lg:col-span-4 flex flex-col gap-1.5">
              <label htmlFor="review-area" className="text-xs font-semibold text-ink">
                Where did you use it?
              </label>
              <select
                id="review-area"
                value={areaUsed}
                onChange={(e) => setAreaUsed(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-md border border-border-hairline bg-surface text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600"
              >
                {REVIEW_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-12 flex flex-col gap-1.5">
              <label htmlFor="review-title" className="text-xs font-semibold text-ink">
                Short headline (optional)
              </label>
              <input
                id="review-title"
                type="text"
                maxLength={80}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Gentle on dry arms, easy to pack"
                className="w-full px-3.5 py-2.5 rounded-md border border-border-hairline bg-surface text-sm text-ink placeholder:text-ink-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600"
              />
            </div>

            <div className="lg:col-span-12 flex flex-col gap-1.5">
              <label htmlFor="review-body" className="text-xs font-semibold text-ink">
                Your experience *
              </label>
              <textarea
                id="review-body"
                required
                rows={4}
                maxLength={600}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="How did it feel on your skin? What did you like or wish was better?"
                className="w-full px-3.5 py-2.5 rounded-md border border-border-hairline bg-surface text-sm text-ink placeholder:text-ink-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 resize-y"
              />
              <span className="text-[11px] text-ink-subtle self-end tabular-nums">
                {body.length} / 600
              </span>
            </div>

            {formError && (
              <div
                role="alert"
                className="lg:col-span-12 rounded-md bg-error-bg text-error-ink px-4 py-2.5 text-xs font-medium"
              >
                {formError}
              </div>
            )}

            <div className="lg:col-span-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-border-hairline">
              <p className="text-xs text-ink-subtle leading-relaxed">
                {isJudgeMeConnected
                  ? 'Submitted directly to our verified Shopify reviews feed (Judge.me). Your email is never shown publicly.'
                  : 'Reviews save immediately on your device, and you can email them to '}
                {!isJudgeMeConnected && (
                  <>
                    <a
                      href="mailto:ripkart.in@gmail.com"
                      className="text-cobalt-600 underline underline-offset-4 hover:text-pine-950"
                    >
                      ripkart.in@gmail.com
                    </a>{' '}
                    to be verified and published for everyone.
                  </>
                )}
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`shrink-0 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md text-white font-display text-sm font-semibold disabled:opacity-50 transition-colors whitespace-nowrap ${
                  HOLIDAY_THEME_ENABLED
                    ? 'bg-crimson-600 hover:bg-crimson-700'
                    : 'bg-cobalt-600 hover:bg-cobalt-700'
                }`}
              >
                {isSubmitting ? 'Submitting…' : isJudgeMeConnected ? 'Submit review' : 'Save review'}
              </button>
            </div>
          </form>
        )}

        {/* Main Content: Summary + Reviews OR Honest Early-Buyer Trust Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Summary Panel */}
          <div className="lg:col-span-4 rounded-2xl border border-border-hairline bg-surface p-6 sm:p-7 flex flex-col gap-5 shadow-sm">
            {ratingStats.count > 0 ? (
              <>
                <div className="flex items-end gap-3">
                  <span className="font-mono text-4xl font-bold text-pine-950 tabular-nums leading-none">
                    {ratingStats.average.toFixed(1)}
                  </span>
                  <div className="flex flex-col gap-1 pb-0.5">
                    <StarRow rating={ratingStats.average} />
                    <span className="text-xs text-ink-subtle tabular-nums">
                      Based on {ratingStats.count}{' '}
                      {ratingStats.count === 1 ? 'review' : 'reviews'}
                    </span>
                  </div>
                </div>

                {ratingStats.hasDistribution && ratingStats.breakdown.length > 0 && (
                  <div className="flex flex-col gap-2 pt-3 border-t border-border-hairline">
                    {ratingStats.breakdown.map((row) => (
                      <div key={row.star} className="flex items-center gap-3 text-xs">
                        <span className="w-7 font-mono text-ink-muted tabular-nums">
                          {row.star} ★
                        </span>
                        <div className="flex-1 h-2 rounded-full bg-surface-subtle overflow-hidden">
                          <div
                            className="h-full bg-gold-400 origin-left transition-transform duration-300"
                            style={{ transform: `scaleX(${row.pct / 100})` }}
                          />
                        </div>
                        <span className="w-8 text-right font-mono text-ink-subtle tabular-nums">
                          {row.count}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {isJudgeMeConnected && (
                  <span className="text-[11px] text-ink-subtle pt-2 border-t border-border-hairline">
                    Synced live from Shopify reviews (Judge.me)
                  </span>
                )}
              </>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-100 text-amber-700 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    forum
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-lg font-semibold text-pine-950">
                    Be among the first reviewers
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    We are collecting verified feedback from our New Year buyers. If you ordered {productTitle}, your honest note helps the next shopper decide with confidence.
                  </p>
                </div>
                <a
                  href="mailto:ripkart.in@gmail.com?subject=My%20Crysglide%20Review"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt-600 hover:text-pine-950 underline underline-offset-4 w-fit"
                >
                  <span>Already tried it? Email your feedback</span>
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            )}
          </div>

          {/* Right Column: Filterable Review Cards (+ Photos) and Trust Commitments */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {allReviews.length > 0 && (
              <>
                {photoReviewsCount > 0 && (
                  <div className="inline-flex items-center gap-1 p-1 bg-surface border border-border-hairline rounded-lg w-fit">
                    <button
                      type="button"
                      onClick={() => setFilterMode('all')}
                      aria-pressed={filterMode === 'all'}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                        filterMode === 'all'
                          ? 'bg-pine-950 text-white'
                          : 'text-ink-muted hover:text-pine-950'
                      }`}
                    >
                      All reviews ({allReviews.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setFilterMode('photos')}
                      aria-pressed={filterMode === 'photos'}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                        filterMode === 'photos'
                          ? 'bg-pine-950 text-white'
                          : 'text-ink-muted hover:text-pine-950'
                      }`}
                    >
                      With photos ({photoReviewsCount})
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {visibleReviews.map((review) => (
                    <article
                      key={review.id}
                      className="rounded-xl border border-border-hairline bg-surface p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm"
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex items-start justify-between gap-3">
                          <StarRow rating={review.rating} />
                          {review.verified ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-leaf-700 whitespace-nowrap">
                              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                                verified
                              </span>
                              Verified buyer
                            </span>
                          ) : review.localOnly ? (
                            <span className="text-[11px] font-medium text-ink-subtle whitespace-nowrap">
                              Saved on your device
                            </span>
                          ) : null}
                        </div>

                        {review.title && (
                          <h3 className="font-display text-base font-semibold text-pine-950 leading-snug">
                            {review.title}
                          </h3>
                        )}

                        <p className="text-sm text-ink-muted leading-relaxed whitespace-pre-line">
                          {review.body}
                        </p>

                        {Array.isArray(review.pictures) && review.pictures.length > 0 && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {review.pictures.slice(0, 4).map((pic, idx) => (
                              <button
                                key={`${review.id}-pic-${idx}`}
                                type="button"
                                onClick={() => setLightboxUrl(pic.full)}
                                aria-label={`Enlarge review photo ${idx + 1} from ${review.author}`}
                                className="w-16 h-16 rounded-lg overflow-hidden border border-border-hairline bg-surface-muted hover:border-cobalt-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 transition-colors"
                              >
                                <img
                                  src={pic.thumb}
                                  alt={`Buyer photo by ${review.author}`}
                                  loading="lazy"
                                  className="w-full h-full object-cover"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t border-border-hairline flex flex-wrap items-center justify-between gap-2 text-xs text-ink-subtle">
                        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                          <strong className="font-semibold text-ink">{review.author}</strong>
                          {review.city && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{review.city}</span>
                            </>
                          )}
                          {review.areaUsed && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{review.areaUsed}</span>
                            </>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <span>{formatReviewDate(review.createdAt)}</span>
                          {review.localOnly && (
                            <>
                              <a
                                href={buildReviewMailtoHref(review)}
                                className="font-semibold text-cobalt-600 hover:text-pine-950 underline underline-offset-4"
                              >
                                Email
                              </a>
                              <button
                                type="button"
                                onClick={() => handleRemoveLocal(review.id)}
                                aria-label={`Remove draft review by ${review.author}`}
                                className="text-ink-subtle hover:text-error-ink transition-colors"
                              >
                                Remove
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}

            {/* Verifiable Trust Guarantees Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              {TRUST_COMMITMENTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border-hairline bg-surface p-5 flex items-start gap-3.5 shadow-sm"
                >
                  <span
                    className="w-10 h-10 rounded-lg bg-mint-100 border border-leaf-600/20 text-leaf-700 flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-sm font-semibold text-pine-950">
                      {item.title}
                    </h3>
                    <p className="text-xs text-ink-muted leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Buyer Photo Lightbox Modal */}
      {lightboxUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Customer review photo preview"
          onClick={() => setLightboxUrl(null)}
          className="fixed inset-0 z-50 bg-midnight-950/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="relative max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxUrl(null)}
              aria-label="Close photo preview"
              className="absolute -top-11 right-0 inline-flex items-center gap-1 text-white/90 hover:text-white text-xs font-semibold"
            >
              <span>Close</span>
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
            <img
              src={lightboxUrl}
              alt="Customer review photo"
              className="w-full max-h-[80vh] object-contain rounded-xl bg-midnight-900 shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
};
