import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROFILE_CONFIG, WALLPAPER_ASSET } from '../data/portfolioConfig';

interface LockScreenProps {
  onUnlock: () => void;
}

export function LockScreen({ onUnlock }: LockScreenProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onUnlock();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onUnlock]);

  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div
      onClick={onUnlock}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-between py-20 px-6 text-white cursor-pointer select-none"
    >
      <img
        src={WALLPAPER_ASSET}
        alt="Forest stream backdrop"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/65 backdrop-blur-[2px]" />

      <div className="relative z-10 text-center">
        <div className="text-7xl sm:text-8xl font-semibold tracking-tight font-mono tabular-nums drop-shadow-lg">
          {time}
        </div>
        <div className="text-lg sm:text-xl font-medium text-white/90 mt-2 drop-shadow">
          {date}
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-emerald-800/90 border border-white/30 flex items-center justify-center text-xl font-semibold shadow-xl">
          {PROFILE_CONFIG.initials}
        </div>
        <div className="text-center">
          <div className="text-xl font-semibold drop-shadow">{PROFILE_CONFIG.fullName}</div>
          <div className="text-xs text-white/80 mt-0.5">{PROFILE_CONFIG.venture}</div>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onUnlock();
          }}
          className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/18 hover:bg-white/28 border border-white/30 backdrop-blur-md text-sm font-medium transition-colors"
        >
          Open Desktop
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
