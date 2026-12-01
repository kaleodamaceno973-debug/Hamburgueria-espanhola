import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Play, ShieldCheck, Sun, Zap } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppUrl } from '../data/solarez';
import { MagneticButton } from './MagneticButton';
import { onEntered } from './EntryGate';
import { TRABAJOS_URL } from '../data/videos';

gsap.registerPlugin(ScrollTrigger);

// Vídeos del hero: se van encadenando con fundido, como un tráiler
const isSmall = typeof window !== 'undefined' && window.innerWidth < 768;
const HERO_SLIDES = [
  { src: isSmall ? '/videos/villa-piscina-m.mp4' : '/videos/villa-piscina.mp4', poster: '/videos/villa-piscina.jpg', label: 'Villa con autoconsumo' },
  { src: '/videos/instaladores-tejado.mp4', poster: '/videos/instaladores-tejado.jpg', label: 'Montaje con equipo propio' },
  { src: '/videos/olivar-bombeo.mp4', poster: '/videos/olivar-bombeo.jpg', label: 'Bombeo solar en olivar' },
  { src: '/videos/cargador-ve.mp4', poster: '/videos/cargador-ve.jpg', label: 'Recarga solar del coche' },
];
const SLIDE_SECONDS = 6;

const HERO_METRICS = [
  { id: 'saving', target: -70, suffix: '%', label: 'en tu factura de la luz', icon: Zap },
  { id: 'warranty', target: 25, suffix: ' años', label: 'de garantía en paneles', icon: Sun },
  { id: 'certified', target: 100, suffix: '%', label: 'instalación certificada', icon: ShieldCheck },
];

// Polvo dorado flotando a contraluz (canvas 2D ligero)
function useGoldenDust(canvasRef: React.RefObject<HTMLCanvasElement | null>, enabled: boolean) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, visible = true;
    const N = window.innerWidth < 768 ? 45 : 90;
    const parts = Array.from({ length: N }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.3) * 0.00025, vy: -(Math.random() * 0.0004 + 0.00012),
      a: Math.random() * 0.6 + 0.2, t: Math.random() * Math.PI * 2,
    }));
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
    });
    io.observe(canvas);
    function draw() {
      if (!visible) return;
      ctx!.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.t += 0.02; p.x += p.vx; p.y += p.vy;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        if (p.x > 1.02) p.x = -0.02;
        const tw = 0.6 + Math.sin(p.t) * 0.4;
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(255, 210, 140, ${p.a * tw})`;
        ctx!.shadowColor = 'rgba(255, 190, 100, 0.9)';
        ctx!.shadowBlur = 8;
        ctx!.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [canvasRef, enabled]);
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const dustRef = useRef<HTMLCanvasElement>(null);
  const metricRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useGoldenDust(dustRef, !prefersReduced);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray<HTMLElement>('.hero-slide');
      const vids = gsap.utils.toArray<HTMLVideoElement>('.hero-slide video');
      const caption = section.querySelector<HTMLElement>('.hero-caption-text');
      const bars = gsap.utils.toArray<HTMLElement>('.hero-bar-fill');

      if (prefersReduced) {
        gsap.set(slides[0], { autoAlpha: 1 });
        vids[0]?.pause();
        return;
      }

      // Tráiler: cada vídeo ~6 s con zoom lento y fundido al siguiente
      gsap.set(slides, { autoAlpha: 0 });
      gsap.set(slides[0], { autoAlpha: 1 });
      const loop = gsap.timeline({ repeat: -1, paused: true });
      slides.forEach((slide, i) => {
        const next = (i + 1) % slides.length;
        const at = i * SLIDE_SECONDS;
        loop
          .add(() => {
            if (caption) caption.textContent = HERO_SLIDES[i].label;
            gsap.fromTo(caption, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'expo.out' });
          }, at)
          .fromTo(vids[i], { scale: 1.14 }, { scale: 1, duration: SLIDE_SECONDS + 1.2, ease: 'none' }, at)
          .fromTo(bars[i], { scaleX: 0 }, { scaleX: 1, duration: SLIDE_SECONDS, ease: 'none' }, at)
          .set(bars[i], { scaleX: 0 }, at + SLIDE_SECONDS)
          .add(() => {
            const v = vids[next];
            v.currentTime = 0;
            v.play().catch(() => {});
          }, at + SLIDE_SECONDS - 1.2)
          .to(slides[next], { autoAlpha: 1, duration: 1.2, ease: 'power2.inOut' }, at + SLIDE_SECONDS - 1.2)
          .to(slide, { autoAlpha: 0, duration: 1.2, ease: 'power2.inOut' }, at + SLIDE_SECONDS - 1.2)
          .add(() => vids[i].pause(), at + SLIDE_SECONDS + 0.05);
      });
      // Pausar el tráiler cuando el hero no se ve
      ScrollTrigger.create({
        trigger: section, start: 'top bottom', end: 'bottom top',
        onToggle: (st) => {
          if (!window.__solarezEntered) return;
          if (st.isActive) { loop.play(); } else { loop.pause(); vids.forEach((v) => v.pause()); }
        },
      });

      // Entrada cinematográfica
      const intro = gsap.timeline({ paused: true });
      intro
        .from('.hero-curtain', { scaleY: 1, duration: 1.4, ease: 'expo.inOut' })
        .from('.hero-media', { scale: 1.25, filter: 'brightness(0.2)', duration: 2.2, ease: 'expo.out' }, 0.2)
        .from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.9, ease: 'expo.out' }, 0.9)
        .from('.hero-line-inner', { yPercent: 115, rotate: 2, duration: 1.3, stagger: 0.12, ease: 'expo.out' }, 1.0)
        .from('.hero-fade', { y: 26, opacity: 0, duration: 1, stagger: 0.1, ease: 'expo.out' }, 1.3)
        .from('.hero-metric', { y: 40, opacity: 0, duration: 1.1, stagger: 0.1, ease: 'expo.out' }, 1.5)
        .add(() => {
          HERO_METRICS.forEach((m, i) => {
            const el = metricRefs.current[i];
            if (!el) return;
            const o = { v: 0 };
            gsap.to(o, { v: m.target, duration: 1.6, ease: 'power2.out', onUpdate: () => { el.textContent = `${Math.round(o.v)}${m.suffix}`; } });
          });
        }, 1.6);
      onEntered(() => {
        intro.play(0.25);
        vids[0]?.play().catch(() => {});
        loop.play(0);
      });

      // Parallax con el ratón (solo punteros finos)
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const qx = gsap.quickTo('.hero-media', 'x', { duration: 1.2, ease: 'power3' });
        const qy = gsap.quickTo('.hero-media', 'y', { duration: 1.2, ease: 'power3' });
        const qfx = gsap.quickTo('.hero-flare', 'x', { duration: 1.6, ease: 'power3' });
        const qfy = gsap.quickTo('.hero-flare', 'y', { duration: 1.6, ease: 'power3' });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          qx(nx * -24); qy(ny * -16); qfx(nx * 60); qfy(ny * 40);
        };
        section.addEventListener('pointermove', onMove);
      }

      // Scroll: la imagen se acerca y oscurece, el texto sube
      gsap.to('.hero-parallax', {
        scale: 1.15, yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-content', {
        yPercent: -25, opacity: 0, ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-vignette', {
        opacity: 1, ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative min-h-[100svh] flex items-end pt-28 pb-10 sm:pb-14 overflow-hidden bg-forest"
    >
      {/* Fotos */}
      <div className="hero-parallax absolute inset-0 z-0 will-change-transform">
        <div className="hero-media absolute -inset-8 will-change-transform">
          {HERO_SLIDES.map((sl, i) => (
            <div key={sl.src} className="hero-slide absolute inset-0" style={{ opacity: i === 0 ? 1 : 0 }}>
              <video
                className={`${i === 0 ? 'hero-video ' : ''}h-full w-full object-cover will-change-transform`}
                src={sl.src}
                poster={sl.poster}
                muted
                playsInline
                loop
                preload={i === 0 ? 'auto' : 'metadata'}
                disablePictureInPicture
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Luz cinematográfica */}
      <div aria-hidden="true" className="hero-flare pointer-events-none absolute z-[1] right-[-10%] top-[-15%] h-[80vh] w-[80vh] rounded-full bg-[radial-gradient(circle,rgba(255,150,70,0.5),rgba(232,102,29,0.16)_40%,transparent_70%)] mix-blend-screen" />
      <div aria-hidden="true" className="hero-rays pointer-events-none absolute z-[1] inset-0 mix-blend-screen opacity-60" />
      <canvas ref={dustRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] h-full w-full" />

      {/* Gradientes para legibilidad */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-forest via-forest/45 to-forest/10" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-r from-forest/80 via-forest/25 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-40 bg-gradient-to-b from-forest/70 to-transparent" />
      <div aria-hidden="true" className="hero-vignette pointer-events-none absolute inset-0 z-[3] bg-forest opacity-0" />
      <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0 z-[3]" />
      {/* Cortina de entrada */}
      <div aria-hidden="true" className="hero-curtain pointer-events-none absolute inset-0 z-[4] origin-top bg-forest" style={{ transform: 'scaleY(0)' }} />

      <div className="hero-content relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8">
        <div className="max-w-4xl">
          <p className="hero-eyebrow mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-ink-light backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            Energía solar en {COMPANY_INFO.city} · Autoconsumo, PPA y recarga VE
          </p>

          <h1 className="font-display font-extrabold tracking-[-0.04em] leading-[0.98] text-[clamp(2.4rem,6.2vw,5.6rem)] text-ink-light mb-6 drop-shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line-inner block text-ink-light/90">La perfección no es un detalle,</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line-inner block text-gradient-solar">es nuestro estándar.</span>
            </span>
          </h1>

          <p className="hero-fade text-base sm:text-lg text-ink-light/85 leading-relaxed max-w-2xl mb-8">
            Diseñamos sistemas fotovoltaicos a medida, tanto para particulares como para pymes.
            Ahorra en tu factura desde el primer día y gana independencia energética sin complicaciones.
          </p>

          <div className="hero-fade flex flex-wrap items-center gap-3 sm:gap-4 mb-10 sm:mb-12">
            <MagneticButton href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" variant="primary">
              Estudio gratuito por WhatsApp
            </MagneticButton>
            <MagneticButton href="#calculadora" variant="secondary">
              Calcular vuestro ahorro
            </MagneticButton>
            <a
              href={TRABAJOS_URL}
              target="_blank"
              rel="noopener"
              data-sfx="whoosh"
              className="group inline-flex items-center gap-3 rounded-full py-2 pr-3 text-sm font-semibold text-ink-light"
            >
              <span className="relative grid h-11 w-11 place-items-center rounded-full bg-white text-ink-dark transition-transform duration-300 group-hover:scale-110">
                <span aria-hidden="true" className="absolute inset-0 rounded-full bg-white/60 animate-ping" />
                <Play className="relative h-4 w-4 translate-x-[1px] fill-current" aria-hidden="true" />
              </span>
              Ver nuestros trabajos
            </a>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 max-w-4xl">
          {HERO_METRICS.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div key={metric.id} className="hero-metric glass-dark rounded-[18px] sm:rounded-[22px] px-3 py-3 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 shadow-deep">
                <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-amber/20 text-amber">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>
                <div>
                  <span
                    ref={(el) => { metricRefs.current[idx] = el; }}
                    className="font-display text-lg sm:text-2xl font-bold tabular-nums text-ink-light block leading-tight whitespace-nowrap"
                  >
                    {metric.target}{metric.suffix}
                  </span>
                  <span className="text-[11px] sm:text-xs text-ink-light-muted leading-tight block">{metric.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rótulo del vídeo actual + barras tipo "stories" */}
      <div aria-hidden="true" className="hidden md:block absolute z-10 right-8 bottom-28 w-72">
        <div className="mb-3 flex gap-1.5">
          {HERO_SLIDES.map((sl) => (
            <span key={sl.src} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
              <span className="hero-bar-fill block h-full w-full origin-left scale-x-0 bg-white" />
            </span>
          ))}
        </div>
        <p className="overflow-hidden text-right text-xs font-semibold uppercase tracking-[0.2em] text-ink-light/80">
          <span className="hero-caption-text inline-block">{HERO_SLIDES[0].label}</span>
        </p>
      </div>

      <a href="#quienes-somos" aria-label="Bajar" className="hidden md:flex absolute z-10 bottom-8 right-8 h-12 w-12 items-center justify-center rounded-full border border-white/25 text-ink-light backdrop-blur-md hover:bg-white/10 transition-colors">
        <ArrowDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
