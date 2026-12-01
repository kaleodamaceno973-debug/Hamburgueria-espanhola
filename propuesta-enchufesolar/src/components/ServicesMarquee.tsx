import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MARQUEE_SERVICES } from '../data/solarez';

gsap.registerPlugin(ScrollTrigger);

export function ServicesMarquee() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 24,
        ease: 'none',
      });

      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity());
          const boost = gsap.utils.clamp(1, 3.8, 1 + velocity / 650);
          gsap.to(tween, {
            timeScale: boost,
            duration: 0.35,
            overwrite: true,
          });
        },
      });
    }, wrapper);

    return () => ctx.revert();
  }, []);

  const repeated = [...MARQUEE_SERVICES, ...MARQUEE_SERVICES];

  return (
    <div
      ref={wrapperRef}
      aria-label="Servicios destacados"
      className="relative z-10 -my-4 py-4 overflow-hidden bg-lime text-ink-dark -rotate-1 scale-[1.03] border-y border-ink-dark/10"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8">
            <span className="font-display text-sm sm:text-base font-bold tracking-tight uppercase">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-forest shrink-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
