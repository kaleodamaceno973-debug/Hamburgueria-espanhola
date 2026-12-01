import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Award, BadgePercent, FileCheck2, Trees } from 'lucide-react';
import { STORE_IMAGES, STORE_VENTAJAS } from '../data/inaaStoreData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);

const VENTAJAS_ICONS = [BadgePercent, Award, FileCheck2, Trees];

export function InaaStoreHero() {
  const ventajasRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !ventajasRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.store-ventaja-card', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ventajasRef.current,
          start: 'top 80%',
          once: true,
        },
        clearProps: 'transform,opacity',
      });
    }, ventajasRef);

    return () => ctx.revert();
  }, []);

  const scrollToCatalog = () => {
    solarSound.playTap();
    const el = document.querySelector('#catalogo');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section
        id="inicio"
        className="relative min-h-[78vh] flex flex-col justify-end overflow-hidden bg-[#06281E] pt-32 sm:pt-36 pb-14 sm:pb-20"
      >
        <div className="absolute inset-0 overflow-hidden z-0">
          <div className="w-full h-full animate-ken-burns">
            <ResilientImage
              src={STORE_IMAGES.hero}
              alt="Instalación solar fotovoltaica híbrida y térmica certificada INAA en Alcoy"
              priority
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(6, 40, 30, 0.94) 0%, rgba(10, 61, 46, 0.80) 52%, rgba(6, 40, 30, 0.40) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#EAB308]">
                Tienda Oficial de Equipos Solares INAA · Alcoy
              </span>
              <span className="text-xs text-emerald-200/75">
                Propuesta de diseño · Web no oficial
              </span>
            </div>

            <h1 className="font-display font-extrabold text-white text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.07]">
              Equipos solares certificados,{' '}
              <span className="text-[#EAB308]">directos de fábrica</span>
            </h1>

            <p className="mt-4 text-base sm:text-xl text-emerald-50/90 font-medium">
              Solar Keymark · Cumplimiento CTE · Envío a toda España
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={scrollToCatalog}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#EAB308] hover:bg-[#CA8A04] text-[#06281E] font-bold text-sm sm:text-base px-6 py-4 shadow-lg transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Ver catálogo</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={ventajasRef}
        className="py-12 sm:py-16 bg-[#F7F8F5] border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STORE_VENTAJAS.map((v, i) => {
            const Icon = VENTAJAS_ICONS[i % VENTAJAS_ICONS.length];
            return (
              <div
                key={v.title}
                className="store-ventaja-card rounded-2xl bg-white border border-slate-200 p-6 shadow-sm"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0A3D2E] text-[#EAB308]">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display font-extrabold text-lg text-[#0A3D2E]">
                  {v.title}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
