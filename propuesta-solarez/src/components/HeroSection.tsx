import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Sun, Zap } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppUrl } from '../data/solarez';
import { Hero3DScene } from './hero3d';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const HERO_METRICS = [
  {
    id: 'saving',
    target: -70,
    prefix: '',
    suffix: '%',
    label: 'en tu factura de la luz',
    icon: Zap,
  },
  {
    id: 'warranty',
    target: 25,
    prefix: '',
    suffix: ' años',
    label: 'de garantía en paneles',
    icon: Sun,
  },
  {
    id: 'certified',
    target: 100,
    prefix: '',
    suffix: '%',
    label: 'instalación certificada',
    icon: ShieldCheck,
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const metricRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      if (!prefersReduced) {
        gsap.from('.hero-line-inner', {
          yPercent: 110,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          delay: 0.25,
        });

        gsap.from('.hero-fade', {
          opacity: 0,
          y: 20,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.45,
        });

        HERO_METRICS.forEach((metric, i) => {
          const el = metricRefs.current[i];
          if (!el) return;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: metric.target,
            duration: 1.4,
            delay: 0.6 + i * 0.12,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = `${metric.prefix}${Math.round(obj.val)}${metric.suffix}`;
            },
          });
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative min-h-[100svh] flex items-end pt-28 pb-12 sm:pb-16 overflow-hidden bg-forest"
    >
      <Hero3DScene scrollProgressRef={scrollProgressRef} />

      <div
        aria-hidden="true"
        className="hero-grain pointer-events-none absolute inset-0 z-[2]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-forest via-forest/55 to-forest/20"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8">
        <div className="max-w-4xl">
          <p className="hero-fade text-xs sm:text-sm font-medium text-lime mb-4">
            Más de {COMPANY_INFO.installationsCount} hogares en {COMPANY_INFO.city} y Andalucía confían en nosotros
          </p>

          <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.02] text-[clamp(2.4rem,5.6vw,4.9rem)] text-ink-light mb-6">
            <span className="block overflow-hidden">
              <span className="hero-line-inner block">
                Energía solar real
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line-inner block text-gradient-solar">
                para vuestro hogar.
              </span>
            </span>
          </h1>

          <p className="hero-fade text-base sm:text-lg text-ink-light-muted leading-relaxed max-w-2xl mb-8">
            Instalad placas solares de autoconsumo en {COMPANY_INFO.city} con equipo
            propio, tramitación integral de IBI e IRPF y compensación de excedentes.
          </p>

          <div className="hero-fade flex flex-wrap items-center gap-4 mb-12">
            <MagneticButton
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              Estudio gratuito por WhatsApp
            </MagneticButton>

            <MagneticButton href="#calculadora" variant="secondary">
              Calcular vuestro ahorro
            </MagneticButton>
          </div>
        </div>

        <div className="hero-fade grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
          {HERO_METRICS.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.id}
                className="glass-dark rounded-[22px] px-5 py-4 flex items-center gap-4 shadow-deep"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime/15 text-lime">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span
                    ref={(el) => {
                      metricRefs.current[idx] = el;
                    }}
                    className="font-display text-2xl font-bold tabular-nums text-ink-light block leading-tight"
                  >
                    {metric.prefix}
                    {metric.target}
                    {metric.suffix}
                  </span>
                  <span className="text-xs text-ink-light-muted">
                    {metric.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
