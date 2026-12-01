import { useEffect, useState } from 'react';

const LETTERS = 'SOLAR SIERRA SUR'.split('');

export function SierraDawnIntro() {
  const [step, setStep] = useState<'night' | 'dawn' | 'flash' | 'done'>('night');

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setStep('done');
      return;
    }

    const t1 = window.setTimeout(() => setStep('dawn'), 220);
    const t2 = window.setTimeout(() => setStep('flash'), 1950);
    const t3 = window.setTimeout(() => setStep('done'), 2550);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  if (step === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[140] pointer-events-none flex flex-col items-center justify-center overflow-hidden transition-all duration-700 ${
        step === 'flash'
          ? 'opacity-0 scale-110'
          : 'opacity-100'
      }`}
      style={{
        background:
          step === 'night'
            ? 'linear-gradient(180deg, #070F1E 0%, #0E1712 100%)'
            : 'linear-gradient(180deg, #1E1B2E 0%, #7C2D12 52%, #0E1712 100%)',
      }}
    >
      <div className="relative w-full max-w-xl px-6 flex flex-col items-center">
        <div className="relative w-full h-44 sm:h-52 flex items-end justify-center overflow-hidden">
          {/* Rayos de abanico */}
          <div
            className={`absolute bottom-4 w-72 h-72 rounded-full transition-all duration-1000 ${
              step === 'dawn' || step === 'flash'
                ? 'opacity-55 scale-110'
                : 'opacity-0 scale-50'
            }`}
            style={{
              background:
                'conic-gradient(from 180deg, transparent 0deg, rgba(245,158,11,0.45) 14deg, transparent 28deg, rgba(245,158,11,0.35) 52deg, transparent 70deg, rgba(245,158,11,0.4) 98deg, transparent 120deg)',
            }}
          />

          {/* Sol ámbar naciente */}
          <div
            className={`w-28 h-28 rounded-full bg-[#F59E0B] shadow-[0_0_90px_rgba(245,158,11,0.85)] transition-all duration-[1400ms] ease-out ${
              step === 'flash'
                ? 'scale-[16] opacity-90'
                : step === 'dawn'
                  ? '-translate-y-6 scale-100'
                  : 'translate-y-24 scale-75'
            }`}
          />

          {/* Silueta montañosa en capas */}
          <svg
            viewBox="0 0 600 110"
            className="relative z-10 w-full h-24"
            preserveAspectRatio="none"
          >
            <path
              d="M0 110 L0 68 L90 36 L175 64 L270 24 L370 58 L465 30 L550 56 L600 42 L600 110 Z"
              fill="#16261C"
            />
            <path
              d="M0 110 L0 84 L125 56 L220 82 L335 48 L445 78 L545 55 L600 72 L600 110 Z"
              fill="#0E1712"
            />
          </svg>
        </div>

        <div className="mt-6 flex flex-wrap justify-center tracking-[0.22em] font-display font-extrabold text-xl sm:text-3xl text-white">
          {LETTERS.map((ch, idx) => (
            <span
              key={`${ch}-${idx}`}
              className={`inline-block transition-all duration-500 ${
                idx >= 6 ? 'text-[#F59E0B]' : 'text-white'
              } ${
                step === 'dawn'
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-3'
              }`}
              style={{ transitionDelay: `${250 + idx * 38}ms` }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </div>
        <p className="mt-2 text-xs uppercase tracking-[0.24em] text-amber-300/80">
          Alcalá la Real · Sierra Sur
        </p>
      </div>
    </div>
  );
}
