import { useEffect, useState } from 'react';
import { InaaLogo } from './InaaLogo';

export function InaaSplash() {
  const [phase, setPhase] = useState<'enter' | 'zoom' | 'done'>('enter');

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setPhase('done');
      return;
    }

    const t1 = window.setTimeout(() => setPhase('zoom'), 1250);
    const t2 = window.setTimeout(() => setPhase('done'), 1950);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[130] bg-[#06281E] flex flex-col items-center justify-center overflow-hidden pointer-events-none transition-opacity duration-700 ${
        phase === 'zoom' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        <div className="relative w-44 h-28 flex items-end justify-center overflow-hidden">
          <div
            className={`w-24 h-24 rounded-full bg-[#EAB308] shadow-[0_0_60px_rgba(234,179,8,0.65)] transition-transform duration-1000 ease-out ${
              phase === 'zoom'
                ? 'scale-[14] opacity-20'
                : 'translate-y-4 scale-100'
            }`}
          />
          <div className="absolute bottom-0 inset-x-0 h-[2px] bg-emerald-400/50" />
        </div>

        <div className="mt-5 transition-opacity duration-500">
          <InaaLogo tone="light" />
        </div>
      </div>
    </div>
  );
}
