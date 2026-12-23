import React from 'react';
import { HOLIDAY_THEME_ENABLED } from '../data/holiday';

export const SantaSleigh: React.FC = () => {
  if (!HOLIDAY_THEME_ENABLED) return null;

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-5 sm:top-8 h-16 overflow-hidden z-10"
      aria-hidden="true"
    >
      <div className="santa-flight absolute left-0 top-2 flex items-center gap-1.5 text-gold-300/90 drop-shadow-[0_0_12px_rgba(244,201,93,0.55)]">
        {/* Sparkling dust trail */}
        <span className="w-1 h-1 rounded-full bg-gold-300/70 animate-twinkle" />
        <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-twinkle" style={{ animationDelay: '0.4s' }} />
        <span className="w-1 h-1 rounded-full bg-gold-400/80 animate-twinkle" style={{ animationDelay: '0.8s' }} />

        {/* Stylized Santa Sleigh & Reindeer Silhouette */}
        <svg
          width="118"
          height="32"
          viewBox="0 0 118 32"
          fill="currentColor"
          className="shrink-0"
        >
          {/* Sleigh runner & body */}
          <path d="M6 25c6 2 18 2 24-1 2-1 3-3 2-5l-2-5h-3v4H13l-1-6H8l1 8c-2 0-4 2-3 5z" />
          <path d="M4 27h26c2 0 4-1.5 4.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          {/* Santa silhouette with hat & sack */}
          <circle cx="19" cy="11" r="3.1" />
          <path d="M15 9l4-5 3 4z" />
          <circle cx="22.5" cy="7.5" r="1.2" />
          <path d="M14 14c2-1 6-1 8 0l1 5H13z" />
          <circle cx="11.5" cy="15.5" r="3" />
          {/* Reins */}
          <path d="M25 14L94 16" fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
          {/* Reindeer 1 */}
          <g transform="translate(52, 8)">
            <ellipse cx="9" cy="10" rx="6" ry="3.2" />
            <path d="M14 8l4-4 2 2-3 4z" />
            <path d="M18 4l2-3M19 4l3-1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M5 13l-2 6M8 13l-1 6M12 12l2 6M14 12l3 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </g>
          {/* Reindeer 2 */}
          <g transform="translate(82, 6)">
            <ellipse cx="9" cy="10" rx="6" ry="3.2" />
            <path d="M14 8l4-4 2 2-3 4z" />
            <path d="M18 4l2-3M19 4l3-1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M5 13l-2 6M8 13l-1 6M12 12l2 6M14 12l3 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            {/* Tiny Rudolph glowing red nose */}
            <circle cx="20.6" cy="5.8" r="1.2" fill="#E24350" />
          </g>
        </svg>
      </div>
    </div>
  );
};
