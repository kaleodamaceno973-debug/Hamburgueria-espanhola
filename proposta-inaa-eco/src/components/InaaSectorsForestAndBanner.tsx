import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Trees } from 'lucide-react';
import {
  INAA_CONTACT,
  INAA_CORP_IMAGES,
  INAA_SECTORS,
} from '../data/inaaCorpData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);

export function InaaSectorsForestAndBanner() {
  const forestRef = useRef<HTMLElement>(null);
  const forestBgRef = useRef<HTMLDivElement>(null);
  const treesCounterRef = useRef<HTMLSpanElement>(null);
  const tonsCounterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (forestRef.current && forestBgRef.current) {
        gsap.to(forestBgRef.current, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: forestRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      const animateCount = (
        el: HTMLSpanElement | null,
        target: number,
        suffix: string
      ) => {
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: forestRef.current,
            start: 'top 75%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val).toLocaleString('es-ES')}${suffix}`;
          },
        });
      };

      animateCount(treesCounterRef.current, 1450, '+');
      animateCount(tonsCounterRef.current, 320, ' t');
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section id="sectores" className="py-20 sm:py-24 bg-[#F7F8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#15803D]">
              Sectores de aplicación
            </p>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#0A3D2E]">
              Soluciones solares a medida para cada actividad
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INAA_SECTORS.map((sector) => (
              <article
                key={sector.name}
                className="group rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-inaa-soft flex flex-col"
              >
                <div className="h-52 overflow-hidden bg-slate-100">
                  <ResilientImage
                    src={sector.image}
                    alt={sector.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-[#0A3D2E]">
                      {sector.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {sector.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="sumideros"
        ref={forestRef}
        className="relative py-24 sm:py-32 bg-[#06281E] text-white overflow-hidden"
      >
        <div
          ref={forestBgRef}
          className="absolute inset-0 -top-20 -bottom-20 z-0 opacity-45"
        >
          <ResilientImage
            src={INAA_CORP_IMAGES.bosque}
            alt="Plantación forestal mediterránea de sumideros de carbono de INAA"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,40,30,0.72) 0%, rgba(10,61,46,0.86) 100%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#EAB308]">
              <Trees className="w-4 h-4" aria-hidden="true" />
              Sumideros de carbono INAA
            </span>
            <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              Cada proyecto de INAA contribuye a plantaciones forestales que absorben CO₂.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-emerald-50/90 leading-relaxed">
              Dejar un Planeta Mejor es parte de nuestro propósito: reforestación activa, plantación de bosques autóctonos y conservación ambiental en paralelo a cada instalación energética.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl">
              <div className="rounded-2xl bg-[#06281E]/85 border border-white/15 p-6 backdrop-blur-sm">
                <span
                  ref={treesCounterRef}
                  className="font-display font-extrabold text-4xl text-[#EAB308] tabular-nums"
                >
                  1.450+
                </span>
                <p className="mt-1.5 text-sm font-medium text-white">
                  Árboles plantados en sumideros
                </p>
                <p className="mt-1 text-[11px] text-emerald-200/70">
                  * Dato ilustrativo de propuesta
                </p>
              </div>

              <div className="rounded-2xl bg-[#06281E]/85 border border-white/15 p-6 backdrop-blur-sm">
                <span
                  ref={tonsCounterRef}
                  className="font-display font-extrabold text-4xl text-[#EAB308] tabular-nums"
                >
                  320 t
                </span>
                <p className="mt-1.5 text-sm font-medium text-white">
                  Toneladas de CO₂ compensadas
                </p>
                <p className="mt-1 text-[11px] text-emerald-200/70">
                  * Dato ilustrativo de propuesta
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#EAB308] text-[#06281E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0A3D2E]">
              Venta directa de fábrica · Certificada Solar Keymark
            </p>
            <h2 className="mt-1.5 font-display font-extrabold text-2xl sm:text-4xl text-[#06281E]">
              Compra equipos solares certificados directamente
            </h2>
          </div>

          <a
            href={INAA_CONTACT.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => solarSound.playTap()}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#0A3D2E] hover:bg-[#06281E] text-white font-bold text-sm sm:text-base px-6 py-4 shadow-md transition-transform duration-150 hover:-translate-y-0.5 shrink-0"
          >
            <span>Visitar la tienda online</span>
            <ArrowUpRight className="w-4 h-4 text-[#EAB308]" aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
