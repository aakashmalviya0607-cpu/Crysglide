import React, { useEffect, useState } from 'react';
import { CHRISTMAS_TARGET_ISO } from '../data/holiday';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function getTimeLeft(): TimeLeft {
  const diff = new Date(CHRISTMAS_TARGET_ISO).getTime() - Date.now();
  if (!Number.isFinite(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, arrived: false };
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export const HolidayCountdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (timeLeft.arrived) {
    return (
      <div className="inline-flex items-center gap-2 text-sm font-semibold text-gold-300">
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          celebration
        </span>
        <span>Merry Christmas! Festive deals are live now.</span>
      </div>
    );
  }

  const cells = [
    { label: 'Days', value: pad(timeLeft.days) },
    { label: 'Hrs', value: pad(timeLeft.hours) },
    { label: 'Min', value: pad(timeLeft.minutes) },
    { label: 'Sec', value: pad(timeLeft.seconds) },
  ];

  return (
    <div
      className="flex flex-wrap items-center gap-3"
      aria-label="Countdown to end of Christmas Day"
    >
      <span className="text-xs font-semibold text-gold-300 tracking-wide whitespace-nowrap">
        Christmas ends in
      </span>
      <div className="flex items-center gap-2">
        {cells.map((cell) => (
          <div
            key={cell.label}
            className="min-w-[48px] rounded-lg bg-midnight-950/70 border border-gold-400/35 px-2.5 py-1.5 text-center backdrop-blur-sm"
          >
            <div className="font-mono text-base sm:text-lg font-semibold text-gold-300 leading-none tabular-nums">
              {cell.value}
            </div>
            <div className="text-[10px] text-white/70 mt-1 leading-none">
              {cell.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
