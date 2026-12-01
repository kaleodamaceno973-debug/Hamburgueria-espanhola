import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MessageCircle, MapPin } from 'lucide-react';
import { UNSOL_HERO_IMAGE, buildUnsolWhatsApp } from '../data/unsolData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);

export function UnsolHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.unsol-hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to(bgRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (selector: string) => {
    solarSound.playTap();
    const target = document.querySelector(selector);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative min-h-[92vh] sm:min-h-[88vh] flex flex-col justify-end overflow-hidden bg-[#0F172A] pt-28 pb-12 sm:pb-16"
    >
      <div ref={bgRef} className="absolute inset-0 -top-12 -bottom-12 z-0">
        <ResilientImage
          src={UNSOL_HERO_IMAGE}
          alt="Instalación de placas solares fotovoltaicas sobre vivienda con vistas a la Bahía de Algeciras"
          priority
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0.78) 48%, rgba(15, 23, 42, 0.35) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40"
          style={{
            background:
              'linear-gradient(180deg, rgba(15, 23, 42, 0) 0%, rgba(15, 23, 42, 0.94) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="unsol-hero-stagger flex flex-wrap items-center gap-x-4 gap-y-2 mb-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5B041]">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Algeciras · Campo de Gibraltar · Toda España
            </span>
            <span className="text-xs text-slate-400">
              Propuesta de diseño · Web no oficial
            </span>
          </div>

          <h1 className="unsol-hero-stagger font-display font-extrabold text-white text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] tracking-tight">
            Energía solar diseñada para durar frente al{' '}
            <span className="text-[#F5B041]">Estrecho</span>.
          </h1>

          <p className="unsol-hero-stagger mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            En <strong className="text-white font-semibold">Unsol Gestión</strong> proyectamos, instalamos y legalizamos sistemas de autoconsumo conectado a red, instalaciones aisladas con baterías y bombeo de agua solar para viviendas, fincas y empresas.
          </p>

          <div className="unsol-hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo('#calculadora')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E58E26] hover:bg-[#cf7d1b] text-[#0F172A] font-sans font-bold text-sm sm:text-base px-6 py-3.5 shadow-unsol-amber transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B041]"
            >
              <span>Calcular mi instalación</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={buildUnsolWhatsApp(
                'Hola Unsol Gestión, me gustaría solicitar un estudio solar gratuito en Algeciras / Campo de Gibraltar.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => solarSound.playTap()}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 backdrop-blur-sm text-white font-sans font-semibold text-sm sm:text-base px-6 py-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
              <span>Hablar por WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="unsol-hero-stagger mt-12 sm:mt-16 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <p className="font-display font-extrabold text-xl sm:text-2xl text-white tabular-nums">
              +1.820 h/año
            </p>
            <p className="text-sm text-slate-300 mt-1">
              Aprovechamiento solar medio en la Bahía de Algeciras y Cádiz
            </p>
          </div>
          <div>
            <p className="font-display font-extrabold text-xl sm:text-2xl text-white">
              Llave en mano
            </p>
            <p className="text-sm text-slate-300 mt-1">
              Permisos municipales, registro en Industria y subvenciones incluidos
            </p>
          </div>
          <div>
            <p className="font-display font-extrabold text-xl sm:text-2xl text-white tabular-nums">
              678 638 111
            </p>
            <p className="text-sm text-slate-300 mt-1">
              Atención técnica directa desde Algeciras para todo el Campo de Gibraltar
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
