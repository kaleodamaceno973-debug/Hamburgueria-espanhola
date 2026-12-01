import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { sfx } from '../lib/sfx';
import { CompassMark, SolarezLogoStacked } from './SolarezLogo';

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
 * Pantalla de entrada automática: carga la experiencia y entra sola (sin botones).
 * El sol "explota" en un destello dorado que descubre el hero. El sonido está activado
 * por defecto y arranca con el primer toque (los navegadores no permiten antes).
 */
export function EntryGate() {
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const enteredRef = useRef(false);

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

  // En cuanto termina de cargar, entra sola
  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => enter(), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const enter = () => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    if (sfx.ready()) sfx.play('intro'); // solo si el audio ya está desbloqueado por un toque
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
      onPointerDown={() => progress > 60 && enter()}
      className="fixed inset-0 z-[200] overflow-hidden bg-[radial-gradient(ellipse_at_50%_120%,#2a160a_0%,#0a0a0b_55%,#030303_100%)] text-ink-light"
    >
      {/* Estrellas */}
      <div aria-hidden="true" className="gate-stars absolute inset-0 opacity-60" />
      {/* Horizonte */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-amber/25 via-amber/5 to-transparent" />

      {/* Sol */}
      <div aria-hidden="true" className="absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2">
        <div className="gate-sun relative h-36 w-36 sm:h-44 sm:w-44">
          <span className="gate-glow pointer-events-none absolute inset-[-90%] rounded-full bg-[radial-gradient(circle,rgba(232,102,29,0.45)_0%,rgba(236,170,60,0.12)_38%,transparent_65%)]" />
          <span className="gate-ring absolute inset-[-10%] rounded-full border border-[#e8661d]/40" />
          <span className="gate-ring gate-ring-2 absolute inset-[-40%] rounded-full border border-[#e8661d]/20" />
          <CompassMark className="gate-compass relative h-full w-full" />
        </div>
      </div>

      <div className="gate-ui absolute inset-x-0 bottom-[8%] sm:bottom-[12%] flex flex-col items-center px-6 text-center">
        <h1 className="sr-only">SOLAREZ ENERGY</h1>
        <SolarezLogoStacked />
        <p className="mt-4 text-sm text-ink-light-muted">La perfección no es un detalle, <span className="text-lime font-semibold">es nuestro estándar.</span></p>

        <div className="mt-8 w-56">
          <div className="h-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-lime to-amber" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-2.5 font-display text-xs tabular-nums text-ink-light/60">{Math.round(progress)}%</p>
        </div>
      </div>

      <div aria-hidden="true" className="gate-flash pointer-events-none absolute inset-0 bg-[radial-gradient(circle,#fff8e1_0%,#ffd27a_60%,#ffb547_100%)] opacity-0" />
    </div>
  );
}
