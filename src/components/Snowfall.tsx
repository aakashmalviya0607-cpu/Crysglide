import React, { useMemo } from 'react';
import { HOLIDAY_THEME_ENABLED, IS_NEW_YEAR } from '../data/holiday';

interface Flake {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
}

export const Snowfall: React.FC = () => {
  const flakes = useMemo<Flake[]>(() => {
    const count = 26;
    return Array.from({ length: count }, (_, i) => {
      // Deterministic pseudo-random spread so flakes never flicker on re-render
      const seed = (i * 37 + 13) % 100;
      const seed2 = (i * 53 + 7) % 100;
      return {
        id: i,
        left: `${(i * 3.9 + (seed % 7)) % 100}%`,
        size: 3 + (i % 4) * 1.4,
        duration: `${10 + (seed % 11)}s`,
        delay: `-${(seed2 % 16)}s`,
        opacity: 0.25 + (i % 5) * 0.13,
        drift: `${(i % 2 === 0 ? 1 : -1) * (12 + (seed % 24))}px`,
      };
    });
  }, []);

  if (!HOLIDAY_THEME_ENABLED) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-40 overflow-hidden"
      aria-hidden="true"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className={`snow-flake absolute top-[-12px] rounded-full ${
            IS_NEW_YEAR
              ? flake.id % 2 === 0
                ? 'bg-gold-300'
                : 'bg-gold-100'
              : 'bg-white'
          }`}
          style={
            {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              '--snow-drift': flake.drift,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
