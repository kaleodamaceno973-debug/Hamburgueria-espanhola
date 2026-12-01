import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Volume2, VolumeX } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppUrl } from '../data/solarez';

gsap.registerPlugin(ScrollTrigger);

export const PROMO_VIDEO = { src: '/videos/opiniones-solarez.mp4', poster: '/videos/opiniones-solarez.jpg' };

/**
 * Vídeo real de SOLAREZ "Lo que dicen de nosotros" (reseñas de Google).
 * Arranca en silencio (los navegadores lo exigen) y se puede activar el sonido.
 */
export function PromoReviews({ compact = false }: { compact?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [loaded, setLoaded] = useState(false);

  // Carga diferida + play/pause según visibilidad
  useEffect(() => {
    const el = rootRef.current;
    const v = videoRef.current;
    if (!el || !v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoaded(true);
          void v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: '200px 0px', threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (loaded) void videoRef.current?.play().catch(() => {});
  }, [loaded]);

  // Entrada cinematográfica
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.promo-frame',
        { clipPath: 'inset(18% 18% 18% 18% round 40px)', scale: 0.92 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 28px)',
          scale: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 85%', end: 'top 35%', scrub: 0.6 },
        }
      );
      gsap.from('.promo-text > *', {
        y: 40,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 75%' },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    if (!next) {
      v.volume = 0.9;
      if (v.ended || v.currentTime > v.duration - 1) v.currentTime = 0;
    }
    void v.play().catch(() => {});
    setMuted(next);
  };

  return (
    <div ref={rootRef} className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-14 ${compact ? '' : 'mt-20 sm:mt-28'}`}>
      <div className="lg:col-span-6 lg:order-2">
        <div className="promo-frame relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-[28px] border border-white/10 bg-black shadow-[0_40px_90px_-30px_rgba(232,102,29,0.55)]">
          <video
            ref={videoRef}
            src={loaded ? PROMO_VIDEO.src : undefined}
            poster={PROMO_VIDEO.poster}
            muted
            loop
            playsInline
            preload="none"
            className="h-full w-full object-cover"
            aria-label="Vídeo de SOLAREZ ENERGY con reseñas de sus clientes"
          />
          <button
            type="button"
            data-sfx-off
            onClick={toggleSound}
            aria-pressed={!muted}
            className={`absolute bottom-4 right-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:scale-105 ${
              muted ? 'bg-lime text-ink-dark animate-pulse' : 'bg-black/60 text-white'
            }`}
          >
            {muted ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4" aria-hidden="true" />}
            {muted ? 'Activar sonido' : 'Silenciar'}
          </button>
        </div>
      </div>

      <div className="promo-text lg:col-span-6 lg:order-1">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-lime mb-3">Reseñas reales en Google</p>
        <h3 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-light">
          ¡Lo que dicen <span className="text-gradient-solar">de nosotros!</span>
        </h3>
        <div className="mt-4 flex items-center gap-1 text-amber" aria-label="5 estrellas">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="h-5 w-5 fill-current" aria-hidden="true" />
          ))}
        </div>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-light-muted">
          Clientes de {COMPANY_INFO.city} cuentan su experiencia: presupuesto claro, instalación limpia y un equipo
          joven que cumple plazos. Échale un vistazo a sus reseñas.
        </p>
        <a
          href={getWhatsAppUrl('Hola, he visto las reseñas y quiero un estudio gratuito.')}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-lime px-7 font-display font-bold text-ink-dark transition-transform hover:scale-[1.03]"
        >
          Quiero ser el próximo cliente
        </a>
      </div>
    </div>
  );
}
