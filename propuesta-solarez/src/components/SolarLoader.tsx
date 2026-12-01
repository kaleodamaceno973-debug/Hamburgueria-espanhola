import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { COMPANY_INFO } from '../data/solarez';

export function SolarLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 1400;
    let rafId = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, ((now - start) / duration) * 100);
      setProgress(Math.round(pct));
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Cargando experiencia solar"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-forest px-6"
        >
          <motion.div
            animate={{ scale: [0.94, 1.06, 0.94] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-amber/15 border border-amber/40"
          >
            <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
              <circle cx="24" cy="24" r="10" fill="hsl(36 100% 64%)" />
              <g stroke="hsl(101 69% 62%)" strokeWidth="2.5" strokeLinecap="round">
                <line x1="24" y1="4" x2="24" y2="9" />
                <line x1="24" y1="39" x2="24" y2="44" />
                <line x1="4" y1="24" x2="9" y2="24" />
                <line x1="39" y1="24" x2="44" y2="24" />
                <line x1="9.8" y1="9.8" x2="13.4" y2="13.4" />
                <line x1="34.6" y1="34.6" x2="38.2" y2="38.2" />
                <line x1="38.2" y1="9.8" x2="34.6" y2="13.4" />
                <line x1="13.4" y1="34.6" x2="9.8" y2="38.2" />
              </g>
            </svg>
          </motion.div>

          <p className="font-display text-sm font-bold tracking-tight text-ink-light mb-4">
            {COMPANY_INFO.name}
          </p>

          <div className="w-56 h-1.5 rounded-full bg-forest-elevated overflow-hidden">
            <div
              style={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-lime to-amber transition-[width] duration-75"
            />
          </div>
          <span className="mt-2.5 text-xs tabular-nums text-ink-light-muted">
            {progress}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
