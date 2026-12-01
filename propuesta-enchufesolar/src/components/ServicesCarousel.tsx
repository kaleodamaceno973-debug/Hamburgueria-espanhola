import { useRef, useState, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight, Wind, Snowflake, Sun } from 'lucide-react';
import { SERVICES_CAROUSEL, getWhatsAppUrl } from '../data/solarez';
import { LazyVideo } from './LazyVideo';
import { sfx } from '../lib/sfx';

const SERVICE_VIDEOS: Record<string, { src: string; poster: string }> = {
  residencial: { src: '/videos/villa-piscina-m.mp4', poster: '/videos/villa-piscina.jpg' },
  empresas: { src: '/videos/finca-agricola.mp4', poster: '/videos/finca-agricola.jpg' },
  baterias: { src: '/videos/bateria-inversor.mp4', poster: '/videos/bateria-inversor.jpg' },
  cargador: { src: '/videos/cargador-ve.mp4', poster: '/videos/cargador-ve.jpg' },
  'instalacion-rapida': { src: '/videos/instaladores-tejado.mp4', poster: '/videos/instaladores-tejado.jpg' },
  mantenimiento: { src: '/videos/olivar-bombeo.mp4', poster: '/videos/olivar-bombeo.jpg' },
};

export function ServicesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0 });

  const scrollToCard = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(SERVICES_CAROUSEL.length - 1, index));
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
      if (clamped !== activeDot) sfx.play('swipe');
      setActiveDot(clamped);
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children) as HTMLElement[];
    let closestIdx = 0;
    let minDiff = Infinity;
    children.forEach((child, idx) => {
      const diff = Math.abs(child.offsetLeft - track.scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setActiveDot(closestIdx);
  };

  const onMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
    };
  };

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragState.current.isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.4;
    track.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDrag = () => {
    dragState.current.isDown = false;
  };

  return (
    <section
      id="servicios"
      className="bg-cream text-ink-dark py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-forest-mid mb-2">
              Nuestros servicios
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] text-ink-dark">
              Soluciones fotovoltaicas{' '}
              <span className="text-gradient-solar-light">a vuestra medida.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToCard(activeDot - 1)}
              aria-label="Servicio anterior"
              className="h-12 w-12 inline-flex items-center justify-center rounded-[22px] border border-line-light bg-cream-card text-ink-dark hover:border-forest hover:bg-forest hover:text-ink-light transition-colors duration-150 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToCard(activeDot + 1)}
              aria-label="Siguiente servicio"
              className="h-12 w-12 inline-flex items-center justify-center rounded-[22px] border border-line-light bg-cream-card text-ink-dark hover:border-forest hover:bg-forest hover:text-ink-light transition-colors duration-150 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
          className="no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 cursor-grab active:cursor-grabbing select-none"
        >
          {SERVICES_CAROUSEL.map((item) => (
            <article
              key={item.id}
              className="snap-start shrink-0 w-[84vw] sm:w-[360px] lg:w-[390px] rounded-[22px] border border-line-light bg-cream-card overflow-hidden shadow-soft-light flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-forest">
                  {SERVICE_VIDEOS[item.id] ? (
                    <LazyVideo
                      src={SERVICE_VIDEOS[item.id].src}
                      poster={SERVICE_VIDEOS[item.id].poster}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  ) : item.image ? (
                    <img src={item.image} alt={item.imageAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                  ) : (
                    <div aria-hidden="true" className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_30%_30%,#ffb547_0%,#86e05b_35%,#0f3527_80%)]">
                      <Wind className="absolute left-[12%] top-[22%] h-20 w-20 text-white/85 animate-pulse" />
                      <Snowflake className="absolute right-[16%] top-[18%] h-12 w-12 text-white/70" />
                      <Sun className="absolute right-[26%] bottom-[16%] h-14 w-14 text-amber" />
                    </div>
                  )}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/50 via-transparent to-transparent" />
                  <span className="sr-only">{item.imageAlt}</span>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-ink-dark mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-dark-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-line-light/70 flex items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-dark-muted">Estudio sin compromiso</span>

                <a
                  href={getWhatsAppUrl(item.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[48px] px-4 py-2.5 rounded-[22px] bg-forest hover:bg-forest-mid text-ink-light text-sm font-semibold transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Estudio gratuito</span>
                  <ArrowUpRight className="h-4 w-4 text-lime" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div
          className="mt-6 flex items-center justify-center gap-2"
          aria-label="Indicadores de carrusel"
        >
          {SERVICES_CAROUSEL.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`Ver ${item.title}`}
              className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                idx === activeDot
                  ? 'w-8 bg-forest'
                  : 'w-2.5 bg-line-light hover:bg-forest-mid/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
