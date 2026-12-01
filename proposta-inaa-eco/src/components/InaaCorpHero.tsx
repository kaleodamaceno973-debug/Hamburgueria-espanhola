import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Leaf, MessageCircle } from 'lucide-react';
import { INAA_CONTACT, INAA_CORP_IMAGES } from '../data/inaaCorpData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

const HERO_WORDS = [
  'Energía',
  'solar',
  'para',
  'cada',
  'necesidad:',
  'electricidad,',
  'calor,',
  'agua',
  'y',
  'vapor',
];

export function InaaCorpHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-word', {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        delay: 0.35,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-fade', {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        delay: 0.75,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    solarSound.playTap();
    const el = document.querySelector('#contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-[#06281E] pt-28 pb-14 sm:pb-20"
    >
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="w-full h-full animate-ken-burns">
          <ResilientImage
            src={INAA_CORP_IMAGES.hero}
            alt="Sede de ingeniería solar INAA en Alcoy con instalación fotovoltaica híbrida y térmica"
            priority
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(6, 40, 30, 0.94) 0%, rgba(10, 61, 46, 0.78) 52%, rgba(6, 40, 30, 0.42) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-36"
          style={{
            background:
              'linear-gradient(180deg, rgba(6, 40, 30, 0) 0%, rgba(6, 40, 30, 0.96) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="hero-fade flex flex-wrap items-center gap-x-4 gap-y-2 mb-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#EAB308]">
              <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
              Alcoy (Alicante) · Instalaciones Naturales Altea S.L.
            </span>
            <span className="text-xs text-emerald-200/75">
              Propuesta de diseño · Web no oficial
            </span>
          </div>

          <h1 className="font-display font-extrabold text-white text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] tracking-tight">
            {HERO_WORDS.map((word, i) => {
              const highlight =
                word.includes('electricidad') ||
                word.includes('calor') ||
                word.includes('agua') ||
                word.includes('vapor');
              return (
                <span
                  key={`${word}-${i}`}
                  className={`hero-word inline-block mr-[0.26em] ${
                    highlight ? 'text-[#EAB308]' : 'text-white'
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </h1>

          <p className="hero-fade mt-5 text-base sm:text-xl text-emerald-50/90 leading-relaxed max-w-2xl font-normal">
            Ingeniería solar térmica, híbrida y de concentración desde Alcoy para viviendas, industria, hostelería y agricultura.
          </p>

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToContact}
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[#EAB308] hover:bg-[#CA8A04] text-[#06281E] font-bold text-sm sm:text-base px-6 py-4 shadow-lg transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Hablar con un ingeniero</span>
            </button>

            <a
              href={INAA_CONTACT.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => solarSound.playTap()}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-white/60 hover:border-white bg-white/10 hover:bg-white/15 backdrop-blur-sm text-white font-semibold text-sm sm:text-base px-6 py-3.5 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Ir a la tienda online</span>
              <ArrowUpRight className="w-4 h-4 text-[#EAB308]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
