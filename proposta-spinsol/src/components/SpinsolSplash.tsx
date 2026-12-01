import { useEffect, useState } from 'react';
import { SpinsolLogo } from './SpinsolLogo';

export function SpinsolSplash() {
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
    }, 1150);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1550);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFFFF] transition-opacity duration-400 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        className="absolute h-60 w-60 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(248,213,0,0.34) 0%, rgba(255,246,204,0.18) 52%, rgba(255,255,255,0) 76%)',
        }}
      />
      <div className="relative animate-sun-horizon flex flex-col items-center">
        <SpinsolLogo variant="color" className="scale-125 sm:scale-150" />
      </div>
    </div>
  );
}
