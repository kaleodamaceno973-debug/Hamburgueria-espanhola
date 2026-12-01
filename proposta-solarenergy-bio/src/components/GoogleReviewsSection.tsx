import { useRef, useState, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight, Star } from 'lucide-react';
import { COMPANY, GOOGLE_REVIEWS } from '../data/solarBioData';
import { solarSound } from '../lib/sound';

export function GoogleReviewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const dragState = useRef({ down: false, startX: 0, scrollLeft: 0 });

  const scrollToSlide = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(GOOGLE_REVIEWS.length - 1, idx));
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      solarSound.playTap();
      track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
      setActiveIndex(clamped);
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const items = Array.from(track.children) as HTMLElement[];
    let bestIdx = 0;
    let bestDist = Infinity;
    items.forEach((el, i) => {
      const dist = Math.abs(el.offsetLeft - track.scrollLeft);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    });
    setActiveIndex(bestIdx);
  };

  const onMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      down: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
    };
  };

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragState.current.down) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    track.scrollLeft = dragState.current.scrollLeft - (x - dragState.current.startX) * 1.3;
  };

  const stopDrag = () => {
    dragState.current.down = false;
  };

  return (
    <section id="opiniones" className="bg-white text-[#131313] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Top Google Maps Summary Card */}
        <div className="rounded-[24px] bg-[#E4F3EC] border border-[#0B6B45]/20 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="space-y-2">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0B6B45]">
              Opiniones reales
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display font-extrabold text-xl sm:text-2xl text-[#131313]">
                Google Maps · 4,8
              </span>
              <span
                className="inline-flex items-center gap-0.5 text-[#FDB813]"
                aria-label="5 de 5 estrellas"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className="h-5 w-5 fill-[#FDB813] text-[#FDB813]"
                    aria-hidden="true"
                  />
                ))}
              </span>
              <span className="text-sm sm:text-base font-semibold text-[#0B6B45]">
                · 66 reseñas en Google
              </span>
            </div>
          </div>

          <a
            href={COMPANY.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => solarSound.playTap()}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-[16px] bg-[#0B6B45] hover:bg-[#137D4D] text-white font-display font-bold text-sm px-6 py-3 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Ver todas en Google ↗</span>
          </a>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.4vw,2.65rem)] leading-[1.1] text-[#131313]">
            Lo que dicen nuestros clientes
          </h2>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Reseña anterior"
              className="h-11 w-11 inline-flex items-center justify-center rounded-2xl border border-neutral-300 bg-white text-[#131313] hover:border-[#0B6B45] hover:text-[#0B6B45] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Siguiente reseña"
              className="h-11 w-11 inline-flex items-center justify-center rounded-2xl border border-neutral-300 bg-white text-[#131313] hover:border-[#0B6B45] hover:text-[#0B6B45] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Swipeable Review Cards */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
          className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 cursor-grab active:cursor-grabbing select-none"
        >
          {GOOGLE_REVIEWS.map((rev) => (
            <article
              key={rev.id}
              className="snap-start shrink-0 w-[86vw] sm:w-[360px] lg:w-[390px] rounded-[22px] bg-[#F7F8F9] border border-neutral-200 p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display font-bold text-base text-[#131313]">
                      {rev.author}
                    </h3>
                    <span className="text-xs text-[#525252]">{rev.date}</span>
                  </div>
                  <div
                    className="inline-flex items-center gap-0.5 shrink-0"
                    aria-label={`${rev.rating} estrellas`}
                  >
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#FDB813] text-[#FDB813]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-[#131313] leading-relaxed">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              <a
                href={COMPANY.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => solarSound.playTap()}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B6B45] hover:text-[#137D4D] underline underline-offset-4"
              >
                <span>Leer esta reseña en Google</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <p className="mt-4 text-xs text-[#525252] text-center">
          Puntuación y reseñas obtenidas directamente de Google Maps.
        </p>
      </div>
    </section>
  );
}
