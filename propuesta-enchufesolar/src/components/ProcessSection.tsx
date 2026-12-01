import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS, getWhatsAppUrl } from '../data/solarez';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopLineRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      if (desktopLineRef.current) {
        gsap.fromTo(
          desktopLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 65%',
              end: 'bottom 60%',
              scrub: true,
            },
          }
        );
      }

      if (mobileLineRef.current) {
        gsap.fromTo(
          mobileLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              end: 'bottom 65%',
              scrub: true,
            },
          }
        );
      }

      gsap.from('.process-card', {
        opacity: 0,
        y: 26,
        stagger: 0.14,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="proceso"
      className="bg-cream text-ink-dark py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm font-semibold text-forest-mid mb-2">
              Nuestro método
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08]">
              De la primera consulta al{' '}
              <span className="text-gradient-solar-light">
                ahorro real en 4 pasos.
              </span>
            </h2>
          </div>

          <MagneticButton
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
          >
            Empezar paso 01 gratis
          </MagneticButton>
        </div>

        <div className="relative">
          {/* Desktop horizontal scroll-scrub line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-0 right-0 h-1 rounded-full bg-line-light overflow-hidden"
          >
            <div
              ref={desktopLineRef}
              className="h-full w-full origin-left bg-gradient-to-r from-forest-mid via-lime to-amber will-change-transform"
            />
          </div>

          {/* Mobile vertical scroll-scrub line */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-0 bottom-0 left-6 w-1 rounded-full bg-line-light overflow-hidden"
          >
            <div
              ref={mobileLineRef}
              className="h-full w-full origin-top bg-gradient-to-b from-forest-mid via-lime to-amber will-change-transform"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="process-card pl-16 lg:pl-0 relative"
              >
                <div className="absolute left-0 top-0 lg:static mb-5 flex h-14 w-14 items-center justify-center rounded-[18px] bg-forest text-lime font-display text-lg font-extrabold tabular-nums shadow-soft-light border-4 border-cream">
                  {step.number}
                </div>

                <div className="rounded-[22px] border border-line-light bg-cream-card p-6 shadow-soft-light h-full">
                  <h3 className="font-display text-xl font-bold text-ink-dark mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-ink-dark-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
