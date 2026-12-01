import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Check,
  Droplets,
  Flame,
  Leaf,
  Thermometer,
  Wind,
  Zap,
} from 'lucide-react';
import {
  INAA_SOLAR_OUTPUTS,
  INAA_TECHNOLOGIES,
  type InaaCorpModalType,
} from '../data/inaaCorpData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);

interface InaaSolarOutputsAndTechProps {
  onOpenModal: (modal: InaaCorpModalType) => void;
}

const OUTPUT_ICONS = [Zap, Droplets, Flame, Wind, Thermometer, Leaf];

export function InaaSolarOutputsAndTech({
  onOpenModal,
}: InaaSolarOutputsAndTechProps) {
  const outputsRef = useRef<HTMLElement>(null);
  const techPinRef = useRef<HTMLDivElement>(null);
  const [activeTech, setActiveTech] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (outputsRef.current) {
        gsap.from('.solar-output-card', {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: outputsRef.current,
            start: 'top 76%',
            once: true,
          },
          clearProps: 'transform,opacity',
        });

        document.querySelectorAll<HTMLElement>('.output-counter').forEach((el) => {
          const target = Number(el.dataset.target);
          if (Number.isNaN(target)) return;
          const prefix = el.dataset.prefix || '';
          const suffix = el.dataset.suffix || '';
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.25,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: outputsRef.current,
              start: 'top 76%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
            },
          });
        });
      }

      if (techPinRef.current && window.innerWidth >= 1024) {
        ScrollTrigger.create({
          trigger: techPinRef.current,
          start: 'top top+=80',
          end: '+=1600',
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const idx = Math.min(
              INAA_TECHNOLOGIES.length - 1,
              Math.floor(self.progress * INAA_TECHNOLOGIES.length)
            );
            setActiveTech(idx);
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const currentTech = INAA_TECHNOLOGIES[activeTech];

  return (
    <>
      <section
        id="obtienes"
        ref={outputsRef}
        className="py-20 sm:py-24 bg-[#F7F8F5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#15803D]">
              Lo que produce el sol
            </p>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#0A3D2E]">
              Seis vectores energéticos desde la radiación solar
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INAA_SOLAR_OUTPUTS.map((card, i) => {
              const Icon = OUTPUT_ICONS[i % OUTPUT_ICONS.length];
              return (
                <article
                  key={card.id}
                  className="solar-output-card rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-inaa-soft flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#0A3D2E] text-[#EAB308]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                        0{i + 1}
                      </span>
                    </div>

                    <p
                      className={`mt-5 font-display font-extrabold text-2xl sm:text-[1.75rem] text-[#EAB308] tabular-nums ${
                        card.numericTarget !== undefined ? 'output-counter' : ''
                      }`}
                      data-target={card.numericTarget}
                      data-prefix={card.numericPrefix || ''}
                      data-suffix={card.numericSuffix || ''}
                    >
                      {card.metric}
                    </p>

                    <h3 className="mt-1 font-display font-extrabold text-xl text-[#0A3D2E]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="tecnologias" className="bg-white py-16 lg:py-0">
        <div className="lg:hidden max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#15803D]">
              Ingeniería aplicada
            </p>
            <h2 className="mt-2 font-display font-extrabold text-3xl text-[#0A3D2E]">
              Tres tecnologías solares complementarias
            </h2>
          </div>

          {INAA_TECHNOLOGIES.map((tech) => (
            <article
              key={tech.id}
              className="rounded-3xl overflow-hidden border border-slate-200 bg-[#F7F8F5] shadow-sm"
            >
              <div className="h-56 overflow-hidden">
                <ResilientImage
                  src={tech.image}
                  alt={tech.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#15803D]">
                  {tech.tag}
                </span>
                <h3 className="mt-1.5 font-display font-extrabold text-2xl text-[#0A3D2E]">
                  {tech.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {tech.subtitle}
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {tech.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {tech.checks.map((chk) => (
                    <li
                      key={chk}
                      className="flex items-start gap-2 text-xs font-medium text-[#0F172A]"
                    >
                      <Check
                        className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{chk}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => {
                    solarSound.playTap();
                    onOpenModal({ type: 'tech', item: tech });
                  }}
                  className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-[#EAB308] text-[#06281E] font-bold text-sm px-5 py-3 cursor-pointer"
                >
                  <span>Ver ficha técnica</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div
          ref={techPinRef}
          className="hidden lg:flex min-h-[calc(100vh-80px)] items-center max-w-7xl mx-auto px-8 py-12"
        >
          <div className="w-full grid grid-cols-12 gap-12 items-center">
            <div className="col-span-6 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#15803D]">
                  Tecnologías INAA · Desplaza para recorrer
                </p>
                <div className="mt-4 flex gap-2">
                  {INAA_TECHNOLOGIES.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        solarSound.playSwipe();
                        setActiveTech(idx);
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        idx === activeTech
                          ? 'bg-[#0A3D2E] text-[#EAB308]'
                          : 'bg-[#F7F8F5] text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      0{idx + 1}. {t.title.replace('Energía solar ', '')}
                    </button>
                  ))}
                </div>
              </div>

              <div key={currentTech.id} className="animate-[horizon-glow_0.45s_ease-out]">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#15803D]">
                  {currentTech.tag}
                </span>
                <h2 className="mt-2 font-display font-extrabold text-4xl text-[#0A3D2E]">
                  {currentTech.title}
                </h2>
                <p className="mt-2 text-base font-semibold text-slate-700">
                  {currentTech.subtitle}
                </p>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  {currentTech.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {currentTech.checks.map((chk) => (
                    <li
                      key={chk}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#0F172A]"
                    >
                      <Check
                        className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{chk}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => {
                      solarSound.playTap();
                      onOpenModal({ type: 'tech', item: currentTech });
                    }}
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#EAB308] hover:bg-[#CA8A04] text-[#06281E] font-bold text-sm px-6 py-3.5 shadow-sm transition-colors cursor-pointer"
                  >
                    <span>Ver ficha técnica</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="col-span-6 relative h-[500px] rounded-3xl overflow-hidden shadow-inaa-soft bg-[#06281E]">
              {INAA_TECHNOLOGIES.map((t, idx) => (
                <div
                  key={t.id}
                  className={`absolute inset-0 transition-all duration-700 ${
                    idx === activeTech
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105 pointer-events-none'
                  }`}
                >
                  <ResilientImage
                    src={t.image}
                    alt={t.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
