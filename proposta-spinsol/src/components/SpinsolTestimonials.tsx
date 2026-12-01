import { useRef, useState, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { SPINSOL_TESTIMONIALS } from '../data/spinsolData';
import { solarSound } from '../lib/sound';

export function SpinsolTestimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);
  const drag = useRef({ down: false, startX: 0, scrollLeft: 0 });

  const scrollTo = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(SPINSOL_TESTIMONIALS.length - 1, idx));
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      solarSound.playTap();
      track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
      setActiveDot(clamped);
    }
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((c, idx) => {
      const dist = Math.abs(c.offsetLeft - track.scrollLeft);
      if (dist < bestDist) {
        bestDist = dist;
        best = idx;
      }
    });
    setActiveDot(best);
  };

  const onMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    drag.current = {
      down: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
    };
  };

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !drag.current.down) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    track.scrollLeft = drag.current.scrollLeft - (x - drag.current.startX) * 1.3;
  };

  return (
    <section id="testimonios" className="bg-[#F7F7F7] py-20 sm:py-26">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <h2 className="font-display font-extrabold text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.1] text-[#0242C0]">
            Lo que dicen nuestros clientes
          </h2>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollTo(activeDot - 1)}
              aria-label="Testimonio anterior"
              className="h-11 w-11 inline-flex items-center justify-center rounded-[12px] border border-[#0242C0]/30 bg-white text-[#0242C0] hover:bg-[#0242C0] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo(activeDot + 1)}
              aria-label="Siguiente testimonio"
              className="h-11 w-11 inline-flex items-center justify-center rounded-[12px] border border-[#0242C0]/30 bg-white text-[#0242C0] hover:bg-[#0242C0] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={onScroll}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={() => (drag.current.down = false)}
          onMouseLeave={() => (drag.current.down = false)}
          className="no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 cursor-grab active:cursor-grabbing select-none"
        >
          {SPINSOL_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="snap-start shrink-0 w-[86vw] sm:w-[380px] lg:w-[400px] rounded-[18px] bg-white border border-neutral-200 p-7 shadow-spinsol-card flex flex-col justify-between gap-6"
            >
              <div>
                <div
                  className="inline-flex items-center gap-1 mb-4"
                  aria-label="5 de 5 estrellas"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className="h-4 w-4 fill-[#F8D500] text-[#F8D500]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-200">
                <p className="font-display font-extrabold text-base text-[#0242C0]">
                  {item.name}
                </p>
                <p className="text-xs font-medium text-[#555555] mt-0.5">
                  {item.city}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
