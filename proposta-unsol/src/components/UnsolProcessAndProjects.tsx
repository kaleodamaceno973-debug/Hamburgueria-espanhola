import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';
import {
  REGIONAL_PROJECTS,
  UNSOL_PROCESS_STEPS,
} from '../data/unsolData';
import { ResilientImage } from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

export function UnsolProcessAndProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'power2.out',
            duration: 0.9,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              once: true,
            },
          }
        );
      }

      gsap.from('.unsol-step-item', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="proceso"
      ref={sectionRef}
      className="py-20 sm:py-24 bg-[#F8F9FA] text-[#0F172A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E58E26]">
            Ingeniería y tramitación
          </p>
          <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A]">
            Nos encargamos del diseño, el montaje y todos los trámites legales
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Instalar paneles solares exige coordinación con el Ayuntamiento, Industria y la comercializadora. En Unsol Gestión resolvemos todo el expediente de principio a fin.
          </p>
        </div>

        <div className="relative mt-12">
          <div
            ref={lineRef}
            className="hidden lg:block absolute top-6 left-0 right-0 h-[2px] bg-[#E58E26]/45 origin-left"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {UNSOL_PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="unsol-step-item rounded-2xl bg-white border border-slate-200 p-6 shadow-sm"
              >
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#0F172A] text-[#F5B041] font-display font-extrabold text-sm tabular-nums">
                  {step.number}
                </div>
                <h3 className="mt-5 font-display font-extrabold text-lg text-[#0F172A]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E58E26]">
                Ámbito de actuación
              </p>
              <h3 className="mt-1.5 font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A]">
                Soluciones habituales en el Campo de Gibraltar
              </h3>
            </div>
            <p className="text-sm text-[#475569] max-w-md">
              Proyectos adaptados al clima costero del Estrecho, explotaciones rurales y naves industriales de la comarca.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {REGIONAL_PROJECTS.map((proj) => (
              <article
                key={proj.municipality}
                className="rounded-2xl overflow-hidden bg-white border border-slate-200 flex flex-col"
              >
                <div className="h-52 overflow-hidden bg-slate-100">
                  <ResilientImage
                    src={proj.image}
                    alt={proj.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E58E26]">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{proj.zone}</span>
                    </div>
                    <h4 className="mt-1.5 font-display font-extrabold text-lg text-[#0F172A]">
                      {proj.municipality}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-[#1E293B]">
                      {proj.type} ·{' '}
                      <span className="text-[#E58E26] tabular-nums">
                        {proj.power}
                      </span>
                    </p>
                    <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                      {proj.detail}
                    </p>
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
