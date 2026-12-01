import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Instagram } from 'lucide-react';
import {
  DIFFICULTY_SOLUTIONS,
  REGIONAL_INSTALLATIONS,
  SPINSOL_COMPANY,
  type SpinsolModalType,
} from '../data/spinsolData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);

interface SpinsolInstallationsProps {
  onOpenModal: (modal: SpinsolModalType) => void;
}

export function SpinsolInstallations({
  onOpenModal,
}: SpinsolInstallationsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [desktopIdx, setDesktopIdx] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.spinsol-clip-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.7 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const scrollDesktopTrack = (nextIdx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(
      0,
      Math.min(REGIONAL_INSTALLATIONS.length - 1, nextIdx)
    );
    const child = track.children[clamped] as HTMLElement | undefined;
    if (child) {
      solarSound.playTap();
      track.scrollTo({ left: child.offsetLeft, behavior: 'smooth' });
      setDesktopIdx(clamped);
    }
  };

  return (
    <div ref={rootRef}>
      {/* SECTION 6: Instalaciones reales en tu zona */}
      <section id="instalaciones" className="bg-white py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <h2 className="font-display font-extrabold text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.1] text-[#0242C0] mb-3">
                Instalaciones reales en tu zona
              </h2>
              <p className="text-base text-[#555555] leading-relaxed">
                Trabajamos en Madrid, Castilla-La Mancha y Castilla y León. Es
                muy probable que ya tengamos instalaciones cerca de ti.
              </p>
            </div>

            {/* Desktop horizontal carousel controls */}
            <div className="hidden md:flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollDesktopTrack(desktopIdx - 1)}
                aria-label="Instalación anterior"
                className="h-11 w-11 inline-flex items-center justify-center rounded-[12px] border border-[#0242C0]/30 bg-white text-[#0242C0] hover:bg-[#0242C0] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollDesktopTrack(desktopIdx + 1)}
                aria-label="Siguiente instalación"
                className="h-11 w-11 inline-flex items-center justify-center rounded-[12px] border border-[#0242C0]/30 bg-white text-[#0242C0] hover:bg-[#0242C0] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Mobile stacked vertically; Desktop horizontal carousel */}
          <div
            ref={trackRef}
            className="flex flex-col md:flex-row md:overflow-x-auto md:snap-x md:snap-mandatory no-scrollbar gap-6 pb-2"
          >
            {REGIONAL_INSTALLATIONS.map((item) => (
              <article
                key={item.id}
                onClick={() => {
                  solarSound.playTap();
                  onOpenModal({
                    type: 'project',
                    region: item.region,
                    location: item.location,
                    panels: item.panels,
                    inverter: item.inverter,
                    image: item.image,
                    summary: item.summary,
                  });
                }}
                className="md:snap-start md:shrink-0 md:w-[440px] lg:w-[480px] rounded-[18px] bg-white border border-neutral-200 overflow-hidden shadow-spinsol-card group cursor-pointer"
              >
                <div className="spinsol-clip-reveal aspect-[4/3] overflow-hidden bg-[#0242C0]">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="font-display font-extrabold text-xl text-[#0242C0] mb-4">
                    {item.region}
                  </h3>

                  <dl className="divide-y divide-neutral-200 text-sm">
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#555555]">
                        Paneles
                      </dt>
                      <dd className="font-semibold text-[#1A1A1A] text-right">
                        {item.panels}
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#555555]">
                        Inversor
                      </dt>
                      <dd className="font-semibold text-[#1A1A1A] text-right">
                        {item.inverter}
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#555555]">
                        Ubicación
                      </dt>
                      <dd className="font-semibold text-[#1A1A1A] text-right">
                        {item.location}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>

          {/* Section 6 Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                const first = REGIONAL_INSTALLATIONS[0];
                solarSound.playTap();
                onOpenModal({
                  type: 'project',
                  region: first.region,
                  location: first.location,
                  panels: first.panels,
                  inverter: first.inverter,
                  image: first.image,
                  summary: first.summary,
                });
              }}
              className="inline-flex items-center justify-center min-h-[48px] rounded-[14px] bg-[#0242C0] hover:bg-[#01349A] text-white font-sans font-bold text-xs sm:text-sm tracking-widest uppercase px-7 py-3 transition-colors cursor-pointer"
            >
              VER PROYECTOS
            </button>

            <a
              href={SPINSOL_COMPANY.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => solarSound.playTap()}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-[14px] border-2 border-[#0242C0] bg-white hover:bg-[#F7F7F7] text-[#0242C0] font-sans font-bold text-xs sm:text-sm tracking-widest uppercase px-6 py-3 transition-colors"
            >
              <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>SÍGUENOS EN INSTAGRAM</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 7: Instalamos sea cual sea la dificultad */}
      <section id="dificultad" className="bg-white pb-20 sm:pb-26 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-extrabold text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.1] text-[#0242C0] mb-3">
              Instalamos sea cual sea la dificultad
            </h2>
            <p className="text-base text-[#555555] leading-relaxed">
              Nos adaptamos a cualquier tejado o superficie, siempre de la forma
              más eficiente y respetando los protocolos de seguridad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DIFFICULTY_SOLUTIONS.map((sol) => (
              <article
                key={sol.id}
                className="rounded-[18px] bg-[#F7F7F7] border border-neutral-200 overflow-hidden shadow-spinsol-card group"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#0242C0]">
                  <ResilientImage
                    src={sol.image}
                    alt={sol.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display font-extrabold text-xl text-[#0242C0] mb-2">
                    {sol.title}
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed">
                    {sol.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
