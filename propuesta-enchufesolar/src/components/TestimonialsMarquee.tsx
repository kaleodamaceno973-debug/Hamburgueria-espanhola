import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/solarez';

export function TestimonialsMarquee() {
  const repeated = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="opiniones"
      className="bg-cream text-ink-dark py-24 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-12">
        <p className="text-xs sm:text-sm font-semibold text-forest-mid mb-2">
          Opiniones de ejemplo
        </p>
        <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08]">
          Historias de ahorro{' '}
          <span className="text-gradient-solar-light">y confianza en Andalucía.</span>
        </h2>
      </div>

      <div className="pause-on-hover relative w-full overflow-hidden py-2">
        <div className="animate-marquee-slow flex w-max gap-6 px-4 will-change-transform">
          {repeated.map((item, idx) => (
            <blockquote
              key={`${item.id}-${idx}`}
              className="w-[310px] sm:w-[370px] shrink-0 rounded-[22px] border border-line-light bg-cream-card p-6 sm:p-7 shadow-soft-light flex flex-col justify-between gap-6"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-amber mb-4"
                  aria-label="Valoración 5 de 5 estrellas"
                >
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-amber text-amber"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-ink-dark leading-relaxed">
                  “{item.quote}”
                </p>
              </div>

              <footer className="pt-4 border-t border-line-light/70 flex items-center justify-between text-xs sm:text-sm">
                <strong className="font-display font-bold text-ink-dark">
                  {item.name}
                </strong>
                <span className="text-ink-dark-muted">{item.location}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
