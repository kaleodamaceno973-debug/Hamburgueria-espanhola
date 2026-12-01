import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  SIERRA_SERVICES,
  type SierraModalType,
} from '../data/sierraSurData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

interface SierraServicesHCarouselProps {
  onOpenModal: (modal: SierraModalType) => void;
}

export function SierraServicesHCarousel({
  onOpenModal,
}: SierraServicesHCarouselProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const activeStepRef = useRef<HTMLSpanElement>(null);
  const lastActiveIdxRef = useRef(0);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const trackEl = trackRef.current;
    if (!sectionEl || !trackEl) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const setActiveVisual = (activeIdx: number, p: number) => {
      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const isCurrent = idx === activeIdx;
        card.style.transform = isCurrent ? 'scale(1)' : 'scale(0.93)';
        card.style.opacity = isCurrent ? '1' : '0.72';
      });

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.05, p)})`;
      }
      if (activeStepRef.current) {
        activeStepRef.current.textContent = `0${activeIdx + 1} / 0${SIERRA_SERVICES.length}`;
      }
    };

    if (prefersReduced) {
      setActiveVisual(0, 1);
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px)',
        isMobile: '(max-width: 1023px)',
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.isDesktop);
        setActiveVisual(0, 0);

        const getScrollDistance = () => {
          const totalWidth = trackEl.scrollWidth;
          const viewportW = sectionEl.clientWidth || window.innerWidth;
          return Math.max(0, totalWidth - viewportW + (isDesktop ? 64 : 24));
        };

        gsap.to(trackEl, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: isDesktop ? '+=2500' : '+=1600',
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              const rawIdx = Math.min(
                SIERRA_SERVICES.length - 1,
                Math.max(0, Math.round(p * (SIERRA_SERVICES.length - 1)))
              );
              if (rawIdx !== lastActiveIdxRef.current) {
                lastActiveIdxRef.current = rawIdx;
                solarSound.playPhaseTick();
              }
              setActiveVisual(rawIdx, p);
            },
          },
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="servicios"
      ref={sectionRef}
      data-curtain="true"
      className="relative z-30 w-full h-[100svh] bg-[#FAF9F5] overflow-hidden flex flex-col justify-between pt-[68px] pb-4 sm:pt-[76px] sm:pb-6 lg:pt-24 lg:pb-8 rounded-t-[32px] shadow-[0_-20px_50px_rgba(0,0,0,0.28)]"
    >
      {/* Cabecera compacta arriba */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 shrink-0">
        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
          Especialidades de Solar Sierra Sur
        </p>
        <div className="mt-1 overflow-hidden">
          <h2 className="reveal-title-line font-display font-extrabold text-2xl sm:text-4xl text-[#16261C] leading-tight">
            Tres soluciones adaptadas a tu tierra y consumo
          </h2>
        </div>
      </div>

      {/* Carrusel horizontal controlado por el scroll vertical (100svh móvil + desktop) */}
      <div className="flex-1 min-h-0 flex items-center overflow-hidden py-2 sm:py-4">
        <div
          ref={trackRef}
          className="flex flex-row gap-4 sm:gap-7 px-4 sm:px-6 lg:px-8 w-max will-change-transform items-stretch"
        >
          {SIERRA_SERVICES.map((svc, idx) => (
            <article
              key={svc.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="w-[calc(100vw-2rem)] sm:w-[540px] lg:w-[760px] xl:w-[820px] max-h-full shrink-0 rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-stone-200 shadow-lg grid grid-cols-1 lg:grid-cols-12 transition-[transform,opacity] duration-300 will-change-transform"
              style={{
                transform: idx === 0 ? 'scale(1)' : 'scale(0.93)',
                opacity: idx === 0 ? 1 : 0.72,
              }}
            >
              <div
                data-cursor="view"
                onClick={() => {
                  solarSound.playTap();
                  onOpenModal({ type: 'service', item: svc });
                }}
                className="lg:col-span-5 h-32 sm:h-44 lg:h-auto overflow-hidden bg-stone-100 cursor-pointer group"
              >
                <ResilientImage
                  src={svc.image}
                  alt={svc.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="lg:col-span-7 p-4 sm:p-6 lg:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#D97706]">
                    {svc.tag}
                  </span>
                  <h3 className="mt-1 font-display font-extrabold text-lg sm:text-2xl text-[#16261C] leading-snug">
                    {svc.title}
                  </h3>
                  <p className="hidden sm:block mt-1.5 text-sm font-semibold text-[#16261C]/80">
                    {svc.subtitle}
                  </p>
                  <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm text-[#4A554E] leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {svc.summary}
                  </p>

                  <ul className="mt-2.5 sm:mt-4 space-y-1 sm:space-y-2">
                    {svc.checks.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-2 text-[11px] sm:text-sm font-medium text-[#16261C]"
                      >
                        <Check
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D97706] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="hidden sm:flex mt-4 flex-wrap gap-2">
                    {svc.chips.map((chip) => (
                      <span
                        key={chip}
                        className="text-[11px] font-semibold text-[#4A554E]"
                      >
                        {chip} ·
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-3 sm:mt-5 pt-2.5 sm:pt-4 border-t border-stone-100 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      solarSound.playTap();
                      onOpenModal({ type: 'service', item: svc });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#16261C] hover:bg-[#0E1712] text-white font-bold text-xs px-3.5 py-2 sm:px-4 sm:py-2.5 cursor-pointer transition-colors"
                  >
                    <span>Ver detalles completos</span>
                    <ArrowUpRight className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Barra de progreso horizontal inferior */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex-1 h-1.5 rounded-full bg-stone-200 overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left rounded-full bg-[#F59E0B] will-change-transform"
              style={{ transform: 'scaleX(0.05)' }}
            />
          </div>
          <span
            ref={activeStepRef}
            className="text-xs font-bold uppercase tracking-wider text-[#16261C] tabular-nums shrink-0"
          >
            01 / 03
          </span>
        </div>
      </div>
    </section>
  );
}
