import { useEffect, useRef, useState, type TouchEvent } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  ARMILLA_IMAGE,
  PROJECT_SLIDES,
  type ModalContentKey,
} from '../data/solarBioData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

interface ProjectsSectionProps {
  onOpenModal: (modal: ModalContentKey) => void;
}

export function ProjectsSection({ onOpenModal }: ProjectsSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const slideImageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const current = PROJECT_SLIDES[activeSlide];

  useEffect(() => {
    const wrap = slideImageRef.current;
    if (!wrap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo(
      wrap,
      { clipPath: 'inset(0% 100% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.75,
        ease: 'power3.out',
      }
    );
  }, [activeSlide]);

  const goTo = (index: number) => {
    solarSound.playTap();
    const len = PROJECT_SLIDES.length;
    setActiveSlide(((index % len) + len) % len);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 42) {
      goTo(delta > 0 ? activeSlide + 1 : activeSlide - 1);
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="proyectos"
      className="bg-[#141414] text-white py-20 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="max-w-3xl mb-12">
          <h2 className="font-display font-extrabold text-[clamp(1.85rem,3.6vw,2.85rem)] leading-[1.08] text-white mb-4">
            Nuestros Proyectos Reales
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
            Selección de obras y casos publicados en Málaga, la Costa del Sol y
            Granada. No constituye un inventario completo ni una cifra auditada
            de proyectos.
          </p>
        </div>

        {/* Featured White Pergola Card */}
        <article className="rounded-[24px] bg-white text-[#131313] overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch mb-12">
          <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[360px] bg-[#141414] overflow-hidden">
            <ResilientImage
              src={ARMILLA_IMAGE}
              alt="Pérgola solar BIPV con paneles de doble vidrio en Armilla, Granada"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center">
            <span className="inline-block self-start rounded-full bg-[#FFF6D6] text-[#131313] border border-[#FDB813] px-3 py-1 text-[11px] font-bold tracking-wider uppercase mb-4">
              INSTALACIÓN REAL · ARMILLA, GRANADA
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#131313] mb-3">
              Una pérgola solar integrada en la terraza
            </h3>
            <p className="text-sm sm:text-base text-[#525252] leading-relaxed mb-7">
              Estructura blanca, paneles de doble vidrio y un espacio exterior
              que conserva la luz. Recorre esta instalación de SolarEnergy.bio en
              una galería de fotografías reales.
            </p>
            <div>
              <button
                type="button"
                onClick={() => {
                  solarSound.playTap();
                  onOpenModal({
                    type: 'project',
                    title: 'Pérgola solar integrada en Armilla, Granada',
                    subtitle: 'INSTALACIÓN REAL · ESTRUCTURA BIPV DOBLE VIDRIO',
                    description:
                      'Pérgola de aluminio blanco lacado diseñada a medida para integrar módulos bifaciales de doble vidrio sin restar luminosidad a la terraza ni al salón interior.',
                    specs: [
                      'Módulos vidrio-vidrio semitransparentes con paso de luz natural',
                      'Estructura lacada en blanco texturizado con evacuación pluvial oculta',
                      'Producción limpia durante todo el año + sombra confortable en verano',
                    ],
                    image: ARMILLA_IMAGE,
                  });
                }}
                className="inline-flex items-center justify-center min-h-[48px] rounded-[16px] bg-[#FDB813] hover:bg-[#FCC02A] text-[#131313] font-display font-bold text-sm px-6 py-3 transition-colors cursor-pointer"
              >
                Ver el proyecto y sus fotografías
              </button>
            </div>
          </div>
        </article>

        {/* 7-Slide Full Carousel */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative rounded-[24px] overflow-hidden bg-black border border-white/10"
        >
          <div className="relative aspect-[16/10] sm:aspect-[16/8] w-full overflow-hidden">
            <div ref={slideImageRef} className="h-full w-full">
              <ResilientImage
                key={current.id}
                src={current.image}
                alt={current.imageAlt}
                className="h-full w-full object-cover ken-burns-active"
              />
            </div>

            {/* Scrim for contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15 pointer-events-none"
            />

            {/* Arrows */}
            <button
              type="button"
              onClick={() => goTo(activeSlide - 1)}
              aria-label="Caso anterior"
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-black/55 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeSlide + 1)}
              aria-label="Siguiente caso"
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-black/55 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Bottom Content Overlay */}
            <div className="absolute bottom-0 inset-x-0 z-10 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h3 className="font-display font-extrabold text-xl sm:text-3xl text-white mb-1.5">
                  {current.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-neutral-200">
                  {current.meta}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  solarSound.playTap();
                  onOpenModal({
                    type: 'project',
                    title: current.title,
                    subtitle: current.meta,
                    description: current.summary,
                    specs: current.specs,
                    image: current.image,
                  });
                }}
                className="inline-flex items-center justify-center min-h-[46px] rounded-[16px] bg-[#FDB813] hover:bg-[#FCC02A] text-[#131313] font-display font-bold text-sm px-5 py-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {current.ctaLabel}
              </button>
            </div>
          </div>
        </div>

        {/* Pagination Dots (active yellow pill) */}
        <div
          className="mt-6 flex items-center justify-center gap-2"
          aria-label="Paginación de casos reales"
        >
          {PROJECT_SLIDES.map((slide, idx) => {
            const active = idx === activeSlide;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Ver ${slide.title}`}
                className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                  active
                    ? 'w-8 bg-[#FDB813]'
                    : 'w-2.5 bg-white/30 hover:bg-white/55'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
