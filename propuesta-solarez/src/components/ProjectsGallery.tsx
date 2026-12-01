import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play } from 'lucide-react';
import { getWhatsAppUrl } from '../data/solarez';
import { PromoReviews } from './PromoReviews';
import { CATEGORY_LABEL, TRABAJOS_URL, WORK_VIDEOS } from '../data/videos';
import { LazyVideo } from './LazyVideo';
import { sfx } from '../lib/sfx';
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
      // Cada vídeo se revela al entrar en pantalla: cortina de abajo arriba,
      // el vídeo se acerca y el texto sube (efecto "estreno de cine")
      const tiles = gsap.utils.toArray<HTMLElement>('.project-tile');
      gsap.set(tiles, { clipPath: 'inset(100% 0% 0% 0% round 22px)' });
      gsap.set('.project-tile video', { scale: 1.35 });
      gsap.set('.project-tile .tile-text', { y: 40, opacity: 0 });
      ScrollTrigger.batch(tiles, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          const els = batch as HTMLElement[];
          gsap.to(els, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.3, ease: 'expo.inOut', stagger: 0.15 });
          gsap.to(els.map((e) => e.querySelector('video')), { scale: 1, duration: 2, ease: 'expo.out', stagger: 0.15 });
          gsap.to(els.map((e) => e.querySelector('.tile-text')), { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.15, delay: 0.5 });
          if ((window.__solarezEntered ?? true)) sfx.play('whoosh');
        },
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
              Proyectos realizados · Jaén y Andalucía
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08]">
              Nuestros trabajos,{' '}
              <span className="text-gradient-solar">en vídeo.</span>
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

        <div className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-5 auto-rows-[200px] sm:auto-rows-[260px]">
          {WORK_VIDEOS.map((v, i) => (
            <a
              key={v.id}
              href={`${TRABAJOS_URL}#${v.id}`}
              target="_blank"
              rel="noopener"
              data-sfx="whoosh"
              className={`project-tile group relative overflow-hidden rounded-[22px] border border-line-dark bg-forest-mid shadow-deep ${
                [
                  'col-span-2 md:col-span-7 md:row-span-2',
                  'col-span-1 md:col-span-5',
                  'col-span-1 md:col-span-5',
                  'col-span-1 md:col-span-6',
                  'col-span-1 md:col-span-6',
                  'col-span-1 md:col-span-6',
                  'col-span-1 md:col-span-6',
                ][i] ?? 'col-span-1 md:col-span-6'
              }`}
            >
              <LazyVideo
                src={v.src}
                poster={v.poster}
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/10 to-transparent" />
              <span className="absolute left-3 top-3 sm:left-4 sm:top-4 rounded-full bg-black/35 px-2.5 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-ink-light backdrop-blur-md">
                {CATEGORY_LABEL[v.category]}
              </span>
              <span aria-hidden="true" className="absolute right-3 top-3 sm:right-4 sm:top-4 grid h-9 w-9 sm:h-11 sm:w-11 place-items-center rounded-full bg-white/90 text-ink-dark opacity-0 scale-75 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100">
                <Play className="h-4 w-4 translate-x-[1px] fill-current" />
              </span>
              <div className="tile-text absolute inset-x-3 bottom-3 sm:inset-x-5 sm:bottom-5">
                <h3 className="font-display text-sm sm:text-xl font-bold leading-tight text-ink-light">{v.title}</h3>
                <p className="mt-1 hidden sm:block text-sm text-ink-light/75">{v.description}</p>
              </div>
            </a>
          ))}
        </div>

        <PromoReviews />

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagneticButton href={TRABAJOS_URL} target="_blank" rel="noopener" variant="primary">
            Ver todos los trabajos en vídeo
          </MagneticButton>
          <a
            href={getWhatsAppUrl('Hola, he visto vuestros trabajos y quiero un estudio gratuito para mi cubierta.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[48px] px-5 rounded-[22px] border border-line-dark text-sm font-semibold text-ink-light hover:bg-forest-mid transition-colors"
          >
            Pedir estudio gratuito <ArrowUpRight className="h-4 w-4 text-lime" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
