import { useEffect, useState } from 'react';
import { SolarLogo } from './SolarLogo';

export function EntranceSplash() {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
    }, 1450);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1950);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFFFF] transition-opacity duration-500 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        className="absolute h-64 w-64 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(253,184,19,0.28) 0%, rgba(252,192,42,0.08) 48%, rgba(255,255,255,0) 74%)',
        }}
      />
      <div className="relative animate-splash-logo text-center px-6">
        <SolarLogo variant="dark-text" className="text-3xl sm:text-5xl" />
        <p className="mt-3 text-[11px] font-medium tracking-[0.14em] uppercase text-[#525252]">
          Málaga y la Costa del Sol
        </p>
      </div>
    </div>
  );
}
