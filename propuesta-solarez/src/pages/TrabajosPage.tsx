import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { getWhatsAppUrl } from '../data/solarez';
import { CATEGORY_LABEL, WORK_CATEGORIES, WORK_VIDEOS, type WorkVideo } from '../data/videos';
import { sfx, installGlobalSfx } from '../lib/sfx';
import { SoundToggle } from '../components/SoundToggle';
import { DemoNotice } from '../components/DemoNotice';
import { LazyVideo } from '../components/LazyVideo';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ */
/* Reel tipo "stories": vídeos a pantalla completa que avanzan solos   */
/* ------------------------------------------------------------------ */
function StoriesReel({ onOpen }: { onOpen: (v: WorkVideo) => void }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const fill = useRef<(HTMLSpanElement | null)[]>([]);
  const holdTimer = useRef<number>(0);
  const held = useRef(false);
  const total = WORK_VIDEOS.length;

  const go = useCallback((n: number) => {
    setIdx((cur) => {
      const next = (n + total) % total;
      if (next !== cur) sfx.play('whoosh');
      return next;
    });
  }, [total]);

  // Reproducir el vídeo activo y actualizar las barras
  useEffect(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === idx) {
        v.currentTime = 0;
        if (!paused) v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
    fill.current.forEach((f, i) => {
      if (f) f.style.transform = `scaleX(${i < idx ? 1 : 0})`;
    });
    if (!reduced()) {
      gsap.fromTo('.story-title', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' });
      gsap.fromTo(`.story-slide-${idx}`, { scale: 1.08 }, { scale: 1, duration: 1.4, ease: 'expo.out' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  useEffect(() => {
    const v = vids.current[idx];
    if (!v) return;
    if (paused) v.pause();
    else v.play().catch(() => {});
  }, [paused, idx]);

  // Progreso de la barra activa
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const v = vids.current[idx];
      const f = fill.current[idx];
      if (v && f && v.duration) f.style.transform = `scaleX(${Math.min(1, v.currentTime / v.duration)})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [idx]);

  // Teclado
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('[data-lightbox-open]')) return;
      if (e.key === 'ArrowRight') go(idx + 1);
      if (e.key === 'ArrowLeft') go(idx - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [idx, go]);

  const current = WORK_VIDEOS[idx];

  // Mantener pulsado = pausa (como en las stories)
  const down = () => {
    held.current = false;
    holdTimer.current = window.setTimeout(() => {
      held.current = true;
      setPaused(true);
    }, 220);
  };
  const up = (dir: number) => {
    clearTimeout(holdTimer.current);
    if (held.current) {
      setPaused(false);
      return;
    }
    go(idx + dir);
  };

  return (
    <section aria-label="Trabajos en vídeo" className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-black">
      {WORK_VIDEOS.map((v, i) => (
        <div
          key={v.id}
          className={`story-slide-${i} absolute inset-0 transition-opacity duration-700 ${i === idx ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={i !== idx}
        >
          <video
            ref={(el) => { vids.current[i] = el; }}
            src={Math.abs(i - idx) <= 1 || (idx === total - 1 && i === 0) ? v.src : undefined}
            poster={v.poster}
            muted
            playsInline
            preload={i === idx ? 'auto' : 'metadata'}
            onEnded={() => i === idx && go(idx + 1)}
            className="h-full w-full object-cover"
          />
        </div>
      ))}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />

      {/* Barras de progreso */}
      <div className="absolute inset-x-0 top-[76px] z-20 mx-auto flex max-w-5xl gap-1.5 px-5 sm:px-8">
        {WORK_VIDEOS.map((v, i) => (
          <button
            key={v.id}
            type="button"
            onClick={() => go(i)}
            aria-label={`Ver ${v.title}`}
            className="h-6 flex-1 cursor-pointer py-2.5"
          >
            <span className="block h-[3px] overflow-hidden rounded-full bg-white/30">
              <span ref={(el) => { fill.current[i] = el; }} className="block h-full w-full origin-left bg-white" style={{ transform: 'scaleX(0)' }} />
            </span>
          </button>
        ))}
      </div>

      {/* Zonas táctiles: izquierda = anterior, derecha = siguiente, mantener = pausa */}
      <button type="button" data-sfx-off aria-label="Vídeo anterior" className="absolute left-0 top-24 bottom-40 z-10 w-1/3 cursor-w-resize"
        onPointerDown={down} onPointerUp={() => up(-1)} onPointerLeave={() => clearTimeout(holdTimer.current)} />
      <button type="button" data-sfx-off aria-label="Vídeo siguiente" className="absolute right-0 top-24 bottom-40 z-10 w-2/3 cursor-e-resize"
        onPointerDown={down} onPointerUp={() => up(1)} onPointerLeave={() => clearTimeout(holdTimer.current)} />

      {/* Texto */}
      <div className="absolute inset-x-0 bottom-0 z-20 mx-auto max-w-5xl px-5 pb-10 sm:px-8 sm:pb-14">
        <div className="story-title">
          <div className="mb-3 flex items-center gap-3">
            <span className="rounded-full bg-lime px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-dark">
              {CATEGORY_LABEL[current.category]}
            </span>
            <span className="font-display text-sm tabular-nums text-white/70">
              {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
          <h1 className="max-w-3xl font-display text-[clamp(2rem,6vw,4.4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white">
            {current.title}
          </h1>
          <p className="mt-3 max-w-xl text-base text-white/80 sm:text-lg">{current.description}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onOpen(current)}
            data-sfx="open"
            className="relative z-30 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-5 font-display text-sm font-bold text-ink-dark transition-transform hover:scale-105"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" /> Ver a pantalla completa
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Reproducir' : 'Pausar'}
            className="relative z-30 grid h-12 w-12 place-items-center rounded-full border border-white/30 text-white backdrop-blur-md hover:bg-white/10"
          >
            {paused ? <Play className="h-4 w-4 fill-current" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          </button>
          <div className="relative z-30 ml-auto hidden gap-2 sm:flex">
            <button type="button" onClick={() => go(idx - 1)} aria-label="Anterior" className="grid h-12 w-12 place-items-center rounded-full border border-white/30 text-white backdrop-blur-md hover:bg-white/10">
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(idx + 1)} aria-label="Siguiente" className="grid h-12 w-12 place-items-center rounded-full bg-lime text-ink-dark hover:scale-105 transition-transform">
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <p className="mt-5 text-xs text-white/50 sm:hidden">Toca para avanzar · mantén pulsado para pausar</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Visor a pantalla completa                                          */
/* ------------------------------------------------------------------ */
function Lightbox({ list, index, onClose, onNav }: { list: WorkVideo[]; index: number; onClose: () => void; onNav: (i: number) => void }) {
  const v = list[index];
  const ref = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const startX = useRef<number | null>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    if (!reduced()) gsap.fromTo(ref.current, { opacity: 0 }, { opacity: 1, duration: 0.35 });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNav(index + 1);
      if (e.key === 'ArrowLeft') onNav(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [index, onClose, onNav]);

  useEffect(() => {
    setPlaying(true);
    if (!reduced()) gsap.fromTo('.lb-video', { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'expo.out' });
  }, [index]);

  const toggle = () => {
    const el = vid.current;
    if (!el) return;
    if (el.paused) { el.play().catch(() => {}); setPlaying(true); } else { el.pause(); setPlaying(false); }
  };

  return (
    <div
      ref={ref}
      data-lightbox-open
      role="dialog"
      aria-modal="true"
      aria-label={v.title}
      className="fixed inset-0 z-[150] flex flex-col bg-black/95 backdrop-blur-xl"
      onPointerDown={(e) => { startX.current = e.clientX; }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 60) onNav(index + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="flex items-center justify-between gap-4 px-5 pt-5 sm:px-8">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-lime">{CATEGORY_LABEL[v.category]} · {index + 1}/{list.length}</p>
          <h2 className="truncate font-display text-lg font-bold text-white sm:text-2xl">{v.title}</h2>
        </div>
        <button type="button" onClick={onClose} data-sfx="close" aria-label="Cerrar" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-3 py-4 sm:px-20">
        <video
          key={v.id}
          ref={vid}
          src={v.src}
          poster={v.poster}
          autoPlay
          muted
          loop
          playsInline
          onClick={toggle}
          className="lb-video max-h-full w-full max-w-6xl rounded-[18px] object-contain shadow-2xl"
        />
        {!playing && (
          <button type="button" onClick={toggle} aria-label="Reproducir" className="absolute grid h-20 w-20 place-items-center rounded-full bg-white/90 text-ink-dark">
            <Play className="h-8 w-8 translate-x-[2px] fill-current" aria-hidden="true" />
          </button>
        )}
        <button type="button" onClick={() => onNav(index - 1)} data-sfx="swipe" aria-label="Anterior" className="absolute left-4 hidden h-14 w-14 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:grid">
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => onNav(index + 1)} data-sfx="swipe" aria-label="Siguiente" className="absolute right-4 hidden h-14 w-14 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:grid">
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <div className="flex items-center justify-between gap-3 px-5 pb-6 sm:px-8">
        <p className="hidden max-w-xl text-sm text-white/70 sm:block">{v.description}</p>
        <p className="text-xs text-white/50 sm:hidden">Desliza para ver más</p>
        <a
          href={getWhatsAppUrl(`Hola, he visto vuestro trabajo "${v.title}" y quiero algo así. ¿Me hacéis un estudio gratuito?`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-lime px-5 font-display text-sm font-bold text-ink-dark"
        >
          Quiero algo así <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */
export function TrabajosPage() {
  const [filter, setFilter] = useState<(typeof WORK_CATEGORIES)[number]['id']>('todos');
  const [lightbox, setLightbox] = useState<{ list: WorkVideo[]; index: number } | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => installGlobalSfx(), []);

  const list = useMemo(() => (filter === 'todos' ? WORK_VIDEOS : WORK_VIDEOS.filter((v) => v.category === filter)), [filter]);

  const open = useCallback((v: WorkVideo, from: WorkVideo[] = WORK_VIDEOS) => {
    sfx.play('open');
    setLightbox({ list: from, index: Math.max(0, from.findIndex((x) => x.id === v.id)) });
  }, []);
  const close = useCallback(() => {
    sfx.play('close');
    setLightbox(null);
    history.replaceState(null, '', location.pathname);
  }, []);
  const nav = useCallback((i: number) => {
    setLightbox((lb) => (lb ? { ...lb, index: (i + lb.list.length) % lb.list.length } : lb));
    sfx.play('swipe');
  }, []);

  // Abrir directamente el vídeo del enlace (#villa, #olivar...)
  useEffect(() => {
    const fromHash = () => {
      const id = location.hash.slice(1);
      const v = WORK_VIDEOS.find((x) => x.id === id);
      if (v) setLightbox({ list: WORK_VIDEOS, index: WORK_VIDEOS.indexOf(v) });
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  // Animación de la rejilla al filtrar o al aparecer
  useEffect(() => {
    if (reduced() || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.work-card');
    gsap.fromTo(cards, { y: 50, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.06, ease: 'expo.out' });
  }, [filter]);

  return (
    <div className="min-h-screen bg-forest text-ink-light">
      {/* Cabecera */}
      <header className="fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-black/70 to-transparent">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-3 px-5 sm:px-8">
          <a href="/" className="flex items-center gap-2.5 font-display text-base font-bold text-white sm:text-lg">
            <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
              <circle cx="20" cy="20" r="8" fill="#ffb547" />
              <g stroke="#86e05b" strokeWidth="3" strokeLinecap="round"><path d="M20 3v5M20 32v5M3 20h5M32 20h5M8 8l3.5 3.5M28.5 28.5 32 32M8 32l3.5-3.5M28.5 11.5 32 8" /></g>
            </svg>
            <span className="hidden sm:inline">SOLAREZ<span className="text-lime"> ENERGY</span></span>
          </a>
          <div className="flex items-center gap-2.5">
            <a href="/" className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-4 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/10">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> <span>Volver<span className="hidden sm:inline"> a la web</span></span>
            </a>
            <SoundToggle />
          </div>
        </div>
      </header>

      <StoriesReel onOpen={(v) => open(v)} />

      {/* Todos los trabajos */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-lime">Galería</p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold leading-[1.04] tracking-[-0.04em]">
              Así trabajamos <span className="text-gradient-solar">en Jaén y Andalucía.</span>
            </h2>
          </div>
          <div role="tablist" aria-label="Filtrar trabajos" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0">
            {WORK_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={filter === c.id}
                onClick={() => setFilter(c.id)}
                className={`min-h-[44px] shrink-0 rounded-full px-5 text-sm font-semibold transition-colors ${
                  filter === c.id ? 'bg-lime text-ink-dark' : 'border border-line-dark text-ink-light/80 hover:bg-forest-mid'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {list.map((v) => (
            <button
              key={v.id}
              type="button"
              data-sfx-off
              onClick={() => open(v, list)}
              className="work-card group relative aspect-[4/5] overflow-hidden rounded-[22px] border border-line-dark bg-forest-mid text-left shadow-deep sm:aspect-[4/3] lg:aspect-[4/5]"
            >
              <LazyVideo src={v.src} poster={v.poster} className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                {CATEGORY_LABEL[v.category]}
              </span>
              <span aria-hidden="true" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-ink-dark transition-transform duration-300 group-hover:scale-110">
                <Play className="h-4 w-4 translate-x-[1px] fill-current" />
              </span>
              <span className="absolute inset-x-5 bottom-5 block">
                <span className="block font-display text-xl font-bold leading-tight text-white">{v.title}</span>
                <span className="mt-1.5 block text-sm text-white/75">{v.description}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-line-dark">
        <video src="/videos/paneles-detalle.mp4" poster="/videos/paneles-detalle.jpg" autoPlay muted loop playsInline aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:py-32">
          <h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] font-extrabold leading-[1] tracking-[-0.04em]">
            ¿Vuestro tejado es <span className="text-gradient-solar">el siguiente?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-ink-light/80">Estudio gratuito y sin compromiso. Os respondemos por WhatsApp en el día.</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] items-center gap-2 rounded-full bg-lime px-8 font-display text-base font-bold text-ink-dark shadow-[0_18px_40px_-12px_rgba(134,224,91,0.7)] transition-transform hover:scale-105">
              Pedir estudio gratuito <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a href="/#calculadora" className="inline-flex min-h-[56px] items-center gap-2 rounded-full border border-white/30 px-7 font-display text-base font-semibold text-white hover:bg-white/10">
              Calcular mi ahorro
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-line-dark px-5 py-8 text-center text-xs text-ink-light-muted">
        © {new Date().getFullYear()} SOLAREZ ENERGY S.L · Jaén
      </footer>

      {lightbox && <Lightbox list={lightbox.list} index={lightbox.index} onClose={close} onNav={nav} />}
      <DemoNotice />
    </div>
  );
}
