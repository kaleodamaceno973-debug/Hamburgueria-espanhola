import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';
import { sfx } from '../lib/sfx';

declare global {
  interface Window {
    __solarezEntered?: boolean;
    __lenis?: { stop: () => void; start: () => void };
  }
}

export const ENTER_EVENT = 'solarez:enter';

/** Ejecuta fn cuando el visitante ha entrado (o ya, si ya entró). */
export function onEntered(fn: () => void) {
  if (window.__solarezEntered) {
    fn();
    return () => {};
  }
  const h = () => fn();
  window.addEventListener(ENTER_EVENT, h, { once: true });
  return () => window.removeEventListener(ENTER_EVENT, h);
}

/**
 * Pantalla de entrada: carga la experiencia y deja elegir con o sin sonido.
 * Al entrar, el sol "explota" en un destello dorado que descubre el hero.
 */
export function EntryGate() {
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const primaryRef = useRef<HTMLButtonElement>(null);

  // Progreso de carga (espera al vídeo del hero o 3,5 s como máximo)
  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    window.__lenis?.stop();
    let done = false;
    const start = performance.now();
    let raf = 0;
    const finish = () => {
      if (done) return;
      done = true;
    };
    const vid = document.querySelector<HTMLVideoElement>('.hero-video');
    vid?.addEventListener('canplaythrough', finish, { once: true });
    const timer = window.setTimeout(finish, 3500);
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const target = done ? 100 : Math.min(92, 100 * (1 - Math.exp(-t * 1.1)));
      setProgress((p) => {
        const next = p + (target - p) * 0.12;
        return next > 99.5 ? 100 : next;
      });
      if (!(done && t > 0.6)) raf = requestAnimationFrame(tick);
      else {
        setProgress(100);
        setReady(true);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      vid?.removeEventListener('canplaythrough', finish);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    primaryRef.current?.focus({ preventScroll: true });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) gsap.from('.gate-choice', { y: 24, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'expo.out' });
  }, [ready]);

  const enter = (withSound: boolean) => {
    sfx.setEnabled(withSound, false);
    if (withSound) sfx.play('intro');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const done = () => {
      document.documentElement.style.overflow = '';
      window.__lenis?.start();
      window.__solarezEntered = true;
      window.dispatchEvent(new Event(ENTER_EVENT));
      setVisible(false);
    };
    if (reduced) {
      gsap.to(rootRef.current, { autoAlpha: 0, duration: 0.3, onComplete: done });
      return;
    }
    const tl = gsap.timeline({ onComplete: done });
    tl.to('.gate-ui', { y: -30, autoAlpha: 0, duration: 0.5, ease: 'power2.in' })
      .to('.gate-sun', { scale: 1.25, duration: 0.5, ease: 'power2.inOut' }, 0)
      .to('.gate-sun', { scale: 60, duration: 1.1, ease: 'expo.in' }, 0.5)
      .to('.gate-flash', { opacity: 1, duration: 0.35, ease: 'power2.in' }, 1.25)
      .add(() => {
        window.__solarezEntered = true;
        window.dispatchEvent(new Event(ENTER_EVENT));
        document.documentElement.style.overflow = '';
        window.__lenis?.start();
      }, 1.55)
      .to(rootRef.current, { autoAlpha: 0, duration: 0.9, ease: 'power2.out' }, 1.6);
  };

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Bienvenida a SOLAREZ ENERGY"
      className="fixed inset-0 z-[200] overflow-hidden bg-[radial-gradient(ellipse_at_50%_120%,#1c4a33_0%,#08231a_55%,#04140e_100%)] text-ink-light"
    >
      {/* Estrellas */}
      <div aria-hidden="true" className="gate-stars absolute inset-0 opacity-60" />
      {/* Horizonte */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-amber/25 via-amber/5 to-transparent" />

      {/* Sol */}
      <div aria-hidden="true" className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2">
        <div className="gate-sun relative h-28 w-28 sm:h-36 sm:w-36 rounded-full bg-[radial-gradient(circle,#fff4cf_0%,#ffc95f_45%,#ff9a3c_100%)]">
          <span className="gate-glow pointer-events-none absolute inset-[-120%] rounded-full bg-[radial-gradient(circle,rgba(255,190,90,0.55)_0%,rgba(255,170,70,0.18)_35%,transparent_65%)]" />
          <span className="gate-ring absolute inset-[-28%] rounded-full border border-amber/40" />
          <span className="gate-ring gate-ring-2 absolute inset-[-60%] rounded-full border border-amber/20" />
        </div>
      </div>

      <div className="gate-ui absolute inset-x-0 bottom-[8%] sm:bottom-[12%] flex flex-col items-center px-6 text-center">
        <p className="font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.4em] text-lime mb-3">Energía solar · Jaén</p>
        <h1 className="font-display text-[clamp(2rem,7vw,4rem)] font-extrabold leading-none tracking-[-0.04em]">
          SOLAREZ <span className="text-gradient-solar">ENERGY</span>
        </h1>

        {!ready ? (
          <div className="mt-8 w-56">
            <div className="h-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-lime to-amber" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-2.5 font-display text-xs tabular-nums text-ink-light/60">{Math.round(progress)}%</p>
          </div>
        ) : (
          <div className="mt-8 flex w-full max-w-sm flex-col items-center gap-3">
            <button
              ref={primaryRef}
              type="button"
              data-sfx-off
              onClick={() => enter(true)}
              className="gate-choice group relative inline-flex w-full min-h-[56px] items-center justify-center gap-3 overflow-hidden rounded-full bg-lime px-7 font-display text-base font-bold text-ink-dark shadow-[0_18px_40px_-12px_rgba(134,224,91,0.7)] transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent group-hover:translate-x-full transition-transform duration-700" />
              <Volume2 className="h-5 w-5" aria-hidden="true" />
              Entrar con sonido
            </button>
            <button
              type="button"
              data-sfx-off
              onClick={() => enter(false)}
              className="gate-choice inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-medium text-ink-light/70 hover:text-ink-light"
            >
              <VolumeX className="h-4 w-4" aria-hidden="true" />
              Entrar sin sonido
            </button>
            <p className="gate-choice mt-1 text-[11px] text-ink-light/45">Recomendado con sonido 🎧</p>
          </div>
        )}
      </div>

      <div aria-hidden="true" className="gate-flash pointer-events-none absolute inset-0 bg-[radial-gradient(circle,#fff8e1_0%,#ffd27a_60%,#ffb547_100%)] opacity-0" />
    </div>
  );
}
