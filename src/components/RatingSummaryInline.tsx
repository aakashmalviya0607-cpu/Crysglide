import React from 'react';
import { MIN_REVIEWS_TO_DISPLAY } from '../data/reviews';

interface RatingSummaryInlineProps {
  rating: number | null | undefined;
  count: number | null | undefined;
  tone?: 'dark' | 'light';
  href?: string;
  onClick?: () => void;
}

/**
 * Displays a real verified rating summary beside product pricing.
 * Renders nothing until at least MIN_REVIEWS_TO_DISPLAY published reviews exist.
 */
export const RatingSummaryInline: React.FC<RatingSummaryInlineProps> = ({
  rating,
  count,
  tone = 'light',
  href = '#reviews',
  onClick,
}) => {
  if (!rating || !count || rating <= 0 || count < MIN_REVIEWS_TO_DISPLAY) {
    return null;
  }

  const clamped = Math.min(5, Math.max(0, rating));
  const fullStars = Math.round(clamped);
  const textClass =
    tone === 'dark'
      ? 'text-white/85 hover:text-gold-300'
      : 'text-ink-muted hover:text-cobalt-700';
  const strongClass = tone === 'dark' ? 'text-white' : 'text-pine-950';

  return (
    <a
      href={href}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`inline-flex items-center gap-1.5 text-xs transition-colors w-fit ${textClass}`}
      aria-label={`Rated ${clamped.toFixed(1)} out of 5 based on ${count} reviews. Jump to reviews.`}
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`material-symbols-outlined text-[15px] leading-none ${
              star <= fullStars ? 'text-gold-400' : tone === 'dark' ? 'text-white/25' : 'text-border-strong'
            }`}
            style={{ fontVariationSettings: star <= fullStars ? "'FILL' 1" : "'FILL' 0" }}
          >
            star
          </span>
        ))}
      </span>
      <span className={`font-mono font-semibold tabular-nums ${strongClass}`}>
        {clamped.toFixed(1)}
      </span>
      <span className="underline underline-offset-4 decoration-current/40 tabular-nums">
        ({count} {count === 1 ? 'review' : 'reviews'})
      </span>
    </a>
  );
};
