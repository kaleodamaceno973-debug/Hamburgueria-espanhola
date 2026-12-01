import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sfx } from '../lib/sfx';

gsap.registerPlugin(ScrollTrigger);

const LINES = [
  { big: '25 años', small: 'produciendo energía desde vuestro tejado' },
  { big: '1 día', small: 'de instalación en la mayoría de viviendas' },
  { big: '-70%', small: 'en la factura de la luz desde el primer mes' },
];

/**
 * Sección "descubrir con el scroll": la foto empieza como una tarjeta pequeña,
 * se expande a pantalla completa mientras se hace scroll y van apareciendo
 * las cifras clave una tras otra.
 */
export function CinematicReveal() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.reveal-line');
      if (reduced) {
        gsap.set('.reveal-frame', { clipPath: 'inset(0% 0% 0% 0% round 0px)' });
        gsap.set(items, { autoAlpha: 1, y: 0 });
        return;
      }
      gsap.set(items, { autoAlpha: 0, y: 60 });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${window.innerHeight * 3}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const startClip = window.innerWidth < 768
        ? 'inset(30% 6% 16% 6% round 26px)'
        : 'inset(24% 18% 20% 18% round 32px)';
      gsap.set('.reveal-frame', { clipPath: startClip });
      tl.fromTo('.reveal-frame',
        { clipPath: startClip },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 2 }, 0)
        .fromTo('.reveal-img', { scale: 1.35 }, { scale: 1, duration: 2 }, 0)
        .fromTo('.reveal-intro', { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -60, duration: 0.8 }, 0.4)
        .to('.reveal-shade', { opacity: 1, duration: 1 }, 1.2)
        .to('.reveal-sun', { scale: 1.4, opacity: 1, duration: 3 }, 0.8);

      items.forEach((el, i) => {
        const at = 2 + i * 1.3;
        tl.to(el, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' }, at);
        // Golpe sonoro cuando aparece cada cifra (solo bajando)
        tl.add(() => {
          if ((tl.scrollTrigger?.direction ?? 1) > 0) sfx.play('impact');
        }, at + 0.05);
        if (i < items.length - 1) tl.to(el, { autoAlpha: 0, y: -60, duration: 0.6, ease: 'power2.in' }, at + 0.9);
      });
      tl.to({}, { duration: 0.6 });

      // El vídeo solo se reproduce mientras la sección está en pantalla
      const vid = section.querySelector<HTMLVideoElement>('.reveal-video');
      ScrollTrigger.create({
        trigger: section, start: 'top bottom', end: 'bottom top',
        onToggle: (st) => {
          if (!vid) return;
          if (st.isActive) { if (!vid.currentSrc) vid.load(); vid.play().catch(() => {}); } else vid.pause();
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} aria-label="Lo que el sol puede hacer por vuestra casa" className="relative h-[100svh] overflow-hidden bg-forest">
      <div className="reveal-intro absolute inset-x-0 top-[10%] sm:top-[9%] z-10 px-5 text-center">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-lime mb-3">Seguid bajando</p>
        <h2 className="font-display font-extrabold text-[clamp(1.9rem,4.5vw,3.6rem)] leading-[1.05] text-ink-light">
          Vuestro tejado tiene <span className="text-gradient-solar">un superpoder</span>.
        </h2>
      </div>

      <div className="reveal-frame absolute inset-0 overflow-hidden will-change-[clip-path]" style={{ clipPath: 'inset(24% 18% 20% 18% round 32px)' }}>
<video
          src="/videos/paneles-detalle.mp4"
          poster="/videos/paneles-detalle.jpg"
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          aria-hidden="true"
          className="reveal-img reveal-video h-full w-full object-cover will-change-transform"
        />
        <div className="reveal-shade absolute inset-0 bg-gradient-to-t from-forest via-forest/50 to-forest/20 opacity-30" />
        <div aria-hidden="true" className="reveal-sun absolute right-[8%] top-[6%] h-[45vh] w-[45vh] rounded-full bg-[radial-gradient(circle,rgba(255,200,120,0.6),rgba(255,150,60,0.15)_45%,transparent_70%)] mix-blend-screen opacity-40" />
      </div>

      <div className="absolute inset-0 z-10 grid place-items-center px-5 pointer-events-none">
        <div className="relative w-full max-w-4xl text-center">
          {LINES.map((l) => (
            <div key={l.big} className="reveal-line absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0">
              <p className="font-display font-extrabold text-[clamp(4rem,15vw,11rem)] leading-none tracking-[-0.05em] text-gradient-solar drop-shadow-[0_10px_40px_rgba(0,0,0,0.4)]">
                {l.big}
              </p>
              <p className="mt-3 text-lg sm:text-2xl font-medium text-ink-light">{l.small}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
