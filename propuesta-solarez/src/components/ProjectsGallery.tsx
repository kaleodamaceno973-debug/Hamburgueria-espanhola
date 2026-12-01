import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Zap } from 'lucide-react';
import { PROJECTS_GALLERY, getWhatsAppUrl } from '../data/solarez';
import { ResilientImage } from './ResilientImage';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const PROJECT_COUNTERS = [
  { id: 'inst', value: 1450, suffix: '+', label: 'Instalaciones ejecutadas' },
  { id: 'mw', value: 18.4, decimals: 1, suffix: ' MWp', label: 'Potencia solar instalada' },
  { id: 'co2', value: 9200, suffix: ' t', label: 'Toneladas de CO₂ evitadas' },
];

export function ProjectsGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      PROJECT_COUNTERS.forEach((item, idx) => {
        const el = counterRefs.current[idx];
        if (!el) return;
        const state = { val: 0 };
        gsap.to(state, {
          val: item.value,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
          onUpdate: () => {
            const formatted = item.decimals
              ? state.val.toFixed(item.decimals).replace('.', ',')
              : Math.round(state.val).toLocaleString('es-ES');
            el.textContent = `${formatted}${item.suffix}`;
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="proyectos"
      className="bg-forest text-ink-light py-24 sm:py-32 border-y border-line-dark"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-semibold text-lime mb-2">
              Proyectos realizados
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08]">
              Obras reales en{' '}
              <span className="text-gradient-solar">Jaén y Andalucía.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 grid grid-cols-3 gap-4">
            {PROJECT_COUNTERS.map((c, idx) => (
              <div
                key={c.id}
                className="rounded-[22px] border border-line-dark bg-forest-mid p-4 sm:p-5"
              >
                <span
                  ref={(el) => {
                    counterRefs.current[idx] = el;
                  }}
                  className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold tabular-nums text-lime block"
                >
                  {c.decimals
                    ? c.value.toFixed(c.decimals).replace('.', ',')
                    : c.value.toLocaleString('es-ES')}
                  {c.suffix}
                </span>
                <span className="text-xs text-ink-light-muted mt-1 block">
                  {c.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 auto-rows-[240px] sm:auto-rows-[270px]">
          {PROJECTS_GALLERY.map((proj) => (
            <article
              key={proj.id}
              className={`group relative overflow-hidden rounded-[22px] border border-line-dark bg-forest-mid shadow-deep ${proj.spanClass}`}
            >
              <ResilientImage
                src={proj.image}
                alt={proj.imageAlt}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest/85 via-transparent to-transparent"
              />

              <div className="glass-dark absolute inset-x-4 bottom-4 rounded-[18px] px-4 py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-display text-sm sm:text-base font-bold text-ink-light truncate">
                    {proj.title}
                  </h3>
                  <p className="flex items-center gap-1.5 text-xs text-ink-light-muted mt-0.5 truncate">
                    <MapPin className="h-3.5 w-3.5 text-lime shrink-0" aria-hidden="true" />
                    <span>{proj.location}</span>
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-display font-bold tabular-nums text-amber shrink-0">
                  <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{proj.power}</span>
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <MagneticButton
            href={getWhatsAppUrl(
              'Hola, he visto vuestros proyectos en Jaén y quiero un estudio gratuito para mi cubierta.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
          >
            Solicitar estudio gratuito
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
