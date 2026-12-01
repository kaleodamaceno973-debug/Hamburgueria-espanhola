import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sun, MapPin, Clock } from 'lucide-react';
import { HERO_STATS, HERO_SUNRISE_IMAGE, SPINSOL_COMPANY } from '../data/spinsolData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);

function renderStatIcon(icon: string) {
  const cls = 'h-6 w-6 text-[#F8D500] shrink-0';
  if (icon === 'sun') return <Sun className={cls} aria-hidden="true" />;
  if (icon === 'map') return <MapPin className={cls} aria-hidden="true" />;
  return <Clock className={cls} aria-hidden="true" />;
}

export function SpinsolHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-word', {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        delay: 0.2,
      });

      gsap.from('.hero-fade', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        delay: 0.45,
      });

      gsap.utils.toArray<HTMLElement>('.hero-counter-val').forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          delay: 0.4,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
          },
        });
      });

      gsap.to(bg, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative min-h-[88vh] sm:min-h-[92vh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden bg-[#FFFFFF]"
    >
      {/* Background Sunrise Installer Photo + Parallax */}
      <div
        ref={bgRef}
        className="absolute -inset-y-10 inset-x-0 pointer-events-none will-change-transform"
      >
        <ResilientImage
          src={HERO_SUNRISE_IMAGE}
          alt="Instalador de SpinSol Project montando paneles solares sobre tejado al amanecer"
          priority
          className="h-full w-full object-cover object-right"
        />
      </div>

      {/* White Left-to-Right Scrim Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/92 to-[#FFFFFF]/25 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF]/90 via-transparent to-[#FFFFFF]/55 sm:hidden pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-8">
        <div className="max-w-3xl">
          <p className="hero-fade inline-block text-xs font-semibold text-[#555555] mb-5 sm:hidden">
            {SPINSOL_COMPANY.proposalLabel}
          </p>

          {/* Word-by-word Giant Bitter Uppercase Headline */}
          <h1 className="font-display font-extrabold uppercase tracking-tight leading-[1.03] text-[clamp(2.5rem,6vw,4.75rem)] mb-8">
            <span className="hero-word inline-block text-[#0242C0] mr-4">
              MOSTRAMOS.
            </span>
            <span className="hero-word inline-block text-[#0242C0] mr-4">
              HACEMOS.
            </span>
            <span className="hero-word inline-block bg-[#0242C0] text-[#F8D500] px-3.5 py-0.5 rounded-[14px] mt-1 sm:mt-2">
              AVANZAMOS.
            </span>
          </h1>

          {/* 3 Stats separated by thin vertical lines */}
          <div className="hero-fade grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-neutral-300 rounded-[18px] bg-white/90 backdrop-blur-xs border border-neutral-200 shadow-spinsol-card mb-9 max-w-2xl">
            {HERO_STATS.map((stat) => (
              <div key={stat.id} className="p-4 sm:p-5 flex items-center gap-3.5">
                <div className="h-11 w-11 rounded-full bg-[#FFF6CC] flex items-center justify-center shrink-0">
                  {renderStatIcon(stat.icon)}
                </div>
                <div>
                  <div
                    className="hero-counter-val font-display font-extrabold text-xl sm:text-2xl text-[#0242C0] tabular-nums leading-none"
                    data-target={stat.target}
                    data-prefix={stat.prefix}
                    data-suffix={stat.suffix}
                  >
                    {stat.prefix}
                    {stat.target}
                    {stat.suffix}
                  </div>
                  <span className="block text-[11px] font-bold tracking-wider uppercase text-[#555555] mt-1">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="hero-fade">
            <a
              href="#pilares"
              onClick={() => solarSound.playTap()}
              className="inline-flex items-center justify-center min-h-[54px] rounded-[14px] bg-[#F8D500] hover:bg-[#ffe126] text-[#0242C0] font-sans font-extrabold text-sm sm:text-base tracking-widest uppercase px-8 py-4 shadow-spinsol-soft transition-transform duration-150 active:scale-[0.98]"
            >
              QUIERO SABER MÁS ▸
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
