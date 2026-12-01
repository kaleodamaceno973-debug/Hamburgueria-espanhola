import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, Calculator, MapPin, Mouse } from 'lucide-react';
import { HERO_SCENES } from '../data/sierraSurData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

interface SierraTrailerHeroProps {
  onNavigate: (selector: string) => void;
}

const HEADLINE_WORDS = ['El', 'sol', 'de', 'Jaén,', 'trabajando', 'para', 'ti.'];

const DUST_PARTICLES_DESKTOP = [
  { left: '14%', top: '28%', delay: '0s' },
  { left: '34%', top: '62%', delay: '1.2s' },
  { left: '58%', top: '24%', delay: '2.4s' },
  { left: '72%', top: '52%', delay: '0.7s' },
  { left: '84%', top: '34%', delay: '3.1s' },
  { left: '24%', top: '76%', delay: '1.8s' },
];

export function SierraTrailerHero({ onNavigate }: SierraTrailerHeroProps) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isMobileView, setIsMobileView] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const bgDarkenRef = useRef<HTMLDivElement>(null);
  const contentParallaxRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsMobileView(window.innerWidth < 1024);
    const onResize = () => setIsMobileView(window.innerWidth < 1024);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !heroRef.current) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px)',
        isMobile: '(max-width: 1023px)',
      },
      () => {
        gsap.from('.hero-letter-reveal', {
          y: 36,
          opacity: 0,
          duration: 0.65,
          stagger: 0.04,
          delay: 0.25,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-fade-in', {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          delay: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        // Escena Hero al bajar: fondo hace zoom 1->1.15 y se oscurece; titular sube más rápido y desaparece con desenfoque
        const heroTl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            pin: true,
            pinSpacing: false,
            scrub: true,
            anticipatePin: 1,
          },
        });

        heroTl.to(bgParallaxRef.current, { scale: 1.15, duration: 1 }, 0);
        heroTl.to(bgDarkenRef.current, { opacity: 0.78, duration: 1 }, 0);
        heroTl.to(
          contentParallaxRef.current,
          { yPercent: -26, opacity: 0, filter: 'blur(8px)', duration: 0.85 },
          0
        );
        heroTl.to(scrollCueRef.current, { opacity: 0, y: 14, duration: 0.18 }, 0);
      },
      heroRef
    );

    return () => mm.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isMobileView) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setMouseOffset({ x, y });
  };

  const currentScene = HERO_SCENES[sceneIdx];
  const activeParticles = isMobileView
    ? DUST_PARTICLES_DESKTOP.slice(0, 2)
    : DUST_PARTICLES_DESKTOP;

  return (
    <section
      id="inicio"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0E1712] pt-20 pb-8 sm:pt-24 sm:pb-12 z-0"
    >
      {/* Fondo tráiler con zoom scroll 1 -> 1.15 + mouse parallax en desktop */}
      <div
        ref={bgParallaxRef}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transform: isMobileView
              ? 'scale(1.03)'
              : `translate3d(${mouseOffset.x * -0.5}px, ${mouseOffset.y * -0.5}px, 0) scale(1.04)`,
          }}
        >
          {HERO_SCENES.map((scene, idx) => (
            <div
              key={scene.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                idx === sceneIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <div
                className={`w-full h-full ${
                  idx === sceneIdx ? 'animate-ken-burns-trailer' : ''
                }`}
              >
                <ResilientImage
                  src={scene.image}
                  alt={scene.alt}
                  priority={idx === 0}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          ))}
        </div>

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(14, 23, 18, 0.92) 0%, rgba(22, 38, 28, 0.72) 52%, rgba(14, 23, 18, 0.38) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              'linear-gradient(180deg, rgba(14, 23, 18, 0) 0%, rgba(14, 23, 18, 0.96) 100%)',
          }}
        />
        {/* Oscurecimiento progresivo al bajar */}
        <div
          ref={bgDarkenRef}
          aria-hidden="true"
          className="absolute inset-0 bg-[#0E1712] opacity-0 pointer-events-none"
        />
      </div>

      {/* Partículas de polvo dorado (reducidas en móvil para 60fps) */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        {activeParticles.map((p, idx) => (
          <span
            key={idx}
            className="dust-particle absolute w-1.5 h-1.5 rounded-full bg-[#F59E0B]"
            style={{ left: p.left, top: p.top, animationDelay: p.delay }}
          />
        ))}
      </div>

      {/* Stories progress bars arriba */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-2">
        <div className="grid grid-cols-4 gap-2 max-w-md">
          {HERO_SCENES.map((scene, idx) => (
            <button
              key={scene.id}
              type="button"
              aria-label={`Escena ${idx + 1}: ${scene.label}`}
              onClick={() => {
                solarSound.playTap();
                setSceneIdx(idx);
              }}
              className="h-1.5 rounded-full bg-white/20 overflow-hidden cursor-pointer"
            >
              <div
                className={`h-full transition-all duration-500 ${
                  idx <= sceneIdx ? 'w-full bg-[#F59E0B]' : 'w-0'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Titular + botones (sube más rápido que fondo + desaparece con desenfoque al bajar) */}
      <div
        ref={contentParallaxRef}
        className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-auto py-4 will-change-[transform,opacity,filter]"
      >
        <div className="max-w-4xl">
          <div className="hero-fade-in flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 sm:mb-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              Más de 18 años innovando en Alcalá la Real
            </span>
            <span className="text-xs text-stone-300/75">
              Propuesta de diseño · Web no oficial
            </span>
          </div>

          <h1 className="font-display font-extrabold text-white text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.03] tracking-tight">
            {HEADLINE_WORDS.map((word, wi) => {
              const highlight = word.includes('Jaén') || word.includes('ti');
              return (
                <span key={`${word}-${wi}`} className="inline-block mr-[0.25em] overflow-hidden">
                  {word.split('').map((ch, ci) => (
                    <span
                      key={`${ch}-${ci}`}
                      className={`hero-letter-reveal inline-block ${
                        highlight ? 'text-[#F59E0B]' : 'text-white'
                      }`}
                    >
                      {ch}
                    </span>
                  ))}
                </span>
              );
            })}
          </h1>

          <p className="hero-fade-in mt-4 sm:mt-5 text-sm sm:text-xl text-stone-200 leading-relaxed max-w-2xl">
            Bombeo solar para olivar hasta 250 m, autoconsumo con paneles Clase A e instalaciones aisladas para cortijos.
          </p>

          <div className="hero-fade-in mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onNavigate('#contacto')}
              className="btn-amber-sheen inline-flex items-center gap-2 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0E1712] font-bold text-sm sm:text-base px-6 py-3.5 sm:px-7 sm:py-4 shadow-xl transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Pedir estudio gratuito</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('#calculadora')}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 hover:bg-white/15 backdrop-blur-md text-white font-semibold text-sm sm:text-base px-5 py-3.5 sm:px-6 sm:py-4 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              <span>Calcular mi ahorro</span>
            </button>
          </div>
        </div>
      </div>

      {/* Pie del hero: Indicador "Desliza" animado + Rótulo escena */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
        <button
          ref={scrollCueRef}
          type="button"
          onClick={() => onNavigate('#cinta')}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-stone-300 hover:text-[#F59E0B] transition-colors cursor-pointer"
        >
          <Mouse className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
          <span>Desliza</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-[#F59E0B]" aria-hidden="true" />
        </button>

        <div className="rounded-xl bg-[#0E1712]/80 border border-white/15 backdrop-blur-md px-4 py-2 text-xs font-semibold text-stone-200">
          <span className="text-[#F59E0B] mr-2">●</span>
          {currentScene.label}
        </div>
      </div>
    </section>
  );
}
