import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Clock } from 'lucide-react';
import { NEWS } from '../data/solarez';

gsap.registerPlugin(ScrollTrigger);

/** "Últimas novedades": artículos reales del blog de EnchufeSolar. */
export function NewsSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.batch('.news-card', {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.fromTo(els, { y: 60, autoAlpha: 0, clipPath: 'inset(20% 0 0 0 round 22px)' }, { y: 0, autoAlpha: 1, clipPath: 'inset(0% 0 0 0 round 22px)', stagger: 0.12, duration: 1, ease: 'expo.out' }),
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="novedades" className="bg-forest text-ink-light py-24 sm:py-32 border-t border-line-dark">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-xs sm:text-sm font-semibold text-lime mb-3">Blog</p>
        <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06]">
          Últimas <span className="text-gradient-solar">novedades.</span>
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {NEWS.map((n) => (
            <a
              key={n.id}
              href="https://enchufesolar.com/"
              target="_blank"
              rel="noopener noreferrer"
              data-sfx="whoosh"
              className="news-card group relative block overflow-hidden rounded-[22px] border border-line-dark bg-forest-mid"
            >
              <div className="aspect-[16/8] overflow-hidden">
                <img src={n.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
              </div>
              <div className="p-5 sm:p-6">
                <p className="flex items-center gap-1.5 text-xs text-ink-light-muted"><Clock className="h-3.5 w-3.5" aria-hidden="true" /> {n.date}</p>
                <h3 className="mt-2 font-display text-lg sm:text-xl font-bold leading-snug">{n.title}</h3>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-amber">
                  Leer más <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
