import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check } from 'lucide-react';
import { UNSOL_SERVICES, type UnsolModalType } from '../data/unsolData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);

interface UnsolServicesProps {
  onOpenModal: (modal: UnsolModalType) => void;
}

export function UnsolServices({ onOpenModal }: UnsolServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.unsol-service-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [leadService, ...secondaryServices] = UNSOL_SERVICES;

  return (
    <section
      id="soluciones"
      ref={sectionRef}
      className="py-20 sm:py-24 bg-[#FFFFFF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E58E26]">
            Especialidades técnicas
          </p>
          <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A]">
            Soluciones solares adaptadas a cada finca, vivienda o industria
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Desde autoconsumo conectado a red hasta sistemas aislados sin acometida eléctrica o bombeo agrícola de alto caudal. Cada instalación se calcula desde cero.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <article className="unsol-service-card lg:col-span-7 group rounded-2xl overflow-hidden border border-slate-200 bg-[#F8F9FA] flex flex-col">
            <div className="relative h-64 sm:h-80 overflow-hidden">
              <ResilientImage
                src={leadService.image}
                alt={leadService.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(15,23,42,0.05) 30%, rgba(15,23,42,0.75) 100%)',
                }}
              />
              <span className="absolute bottom-4 left-5 text-xs font-bold uppercase tracking-[0.16em] text-[#F5B041]">
                {leadService.tag}
              </span>
            </div>

            <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="font-display font-extrabold text-2xl text-[#0F172A]">
                  {leadService.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#E58E26]">
                  {leadService.subtitle}
                </p>
                <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                  {leadService.summary}
                </p>

                <ul className="mt-5 space-y-2">
                  {leadService.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                    >
                      <Check
                        className="w-4 h-4 text-[#E58E26] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#475569]">
                  {leadService.applications.join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    solarSound.playTap();
                    onOpenModal({ type: 'service', item: leadService });
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F172A] hover:text-[#E58E26] transition-colors shrink-0 cursor-pointer"
                >
                  <span>Ficha técnica</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            {secondaryServices.map((service) => (
              <article
                key={service.id}
                className="unsol-service-card group rounded-2xl overflow-hidden border border-slate-200 bg-white hover:border-[#E58E26]/60 transition-colors flex flex-col sm:flex-row lg:flex-row"
              >
                <div className="sm:w-44 lg:w-40 h-48 sm:h-auto shrink-0 overflow-hidden bg-slate-100">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E58E26]">
                      {service.tag}
                    </span>
                    <h3 className="mt-1 font-display font-extrabold text-lg text-[#0F172A]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {service.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        solarSound.playTap();
                        onOpenModal({ type: 'service', item: service });
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#0F172A] hover:text-[#E58E26] transition-colors cursor-pointer"
                    >
                      <span>Ver detalles</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
