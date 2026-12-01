import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MARQUEE_ITEMS } from '../data/sierraSurData';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function SierraDoubleMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current || !row1Ref.current || !row2Ref.current) return;

    const ctx = gsap.context(() => {
      const tween1 = gsap.to(row1Ref.current, {
        xPercent: -50,
        duration: 28,
        ease: 'none',
        repeat: -1,
      });

      const tween2 = gsap.fromTo(
        row2Ref.current,
        { xPercent: -50 },
        {
          xPercent: 0,
          duration: 30,
          ease: 'none',
          repeat: -1,
        }
      );

      let resetTimer = 0;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const dir = self.direction >= 0 ? 1 : -1;
          const speedBoost = 1 + Math.min(3.5, Math.abs(velocity) / 480);
          tween1.timeScale(dir * speedBoost);
          tween2.timeScale(dir * speedBoost);

          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            tween1.timeScale(dir);
            tween2.timeScale(dir);
          }, 160);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      id="cinta"
      ref={sectionRef}
      data-curtain="true"
      className="relative z-10 py-10 bg-[#0E1712] overflow-hidden border-y border-white/10 film-grain rounded-t-[32px] shadow-[0_-20px_50px_rgba(0,0,0,0.45)]"
    >
      <div className="-rotate-1 space-y-3 py-1">
        <div ref={row1Ref} className="flex w-max will-change-transform">
          {repeated.map((item, idx) => (
            <span
              key={`row1-${idx}`}
              className="inline-flex items-center font-display font-extrabold text-xl sm:text-2xl uppercase tracking-tight text-white mx-4 whitespace-nowrap"
            >
              <span className={idx % 3 === 0 ? 'text-[#F59E0B]' : 'text-white'}>
                {item}
              </span>
              <span className="ml-8 text-[#D97706]">·</span>
            </span>
          ))}
        </div>

        <div ref={row2Ref} className="flex w-max will-change-transform">
          {repeated.map((item, idx) => (
            <span
              key={`row2-${idx}`}
              className="inline-flex items-center font-display font-extrabold text-xl sm:text-2xl uppercase tracking-tight text-stone-400 mx-4 whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="ml-8 text-[#F59E0B]">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
