import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SierraCursorCurtainAndProgress } from './components/SierraCursorCurtainAndProgress';
import { SierraDawnIntro } from './components/SierraDawnIntro';
import { SierraHeader } from './components/SierraHeader';
import { SierraTrailerHero } from './components/SierraTrailerHero';
import { SierraDoubleMarquee } from './components/SierraDoubleMarquee';
import { SierraPozo250Pin } from './components/SierraPozo250Pin';
import { SierraServicesHCarousel } from './components/SierraServicesHCarousel';
import { SierraDayToNightCortijo } from './components/SierraDayToNightCortijo';
import { SierraCalculatorAndImpact } from './components/SierraCalculatorAndImpact';
import { SierraBentoGalleryAndFaq } from './components/SierraBentoGalleryAndFaq';
import { SierraContactAndFooter } from './components/SierraContactAndFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { SierraModal } from './components/SierraModal';
import type { SierraModalType } from './data/sierraSurData';
import { solarSound } from './lib/sound';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function App() {
  const [muted, setMuted] = useState(false);
  const [modal, setModal] = useState<SierraModalType>(null);
  const [prefillMessage, setPrefillMessage] = useState('');
  const [curtainActive, setCurtainActive] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const onFirstGesture = () => {
      solarSound.unlock();
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
    window.addEventListener('touchstart', onFirstGesture, { passive: true });
    window.addEventListener('keydown', onFirstGesture, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
  }, []);

  // Lenis + GSAP ScrollTrigger + Motor global de entradas y transiciones
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px)',
        isMobile: '(max-width: 1023px)',
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.isDesktop);
        const lowConcurrency =
          typeof navigator !== 'undefined' &&
          typeof navigator.hardwareConcurrency === 'number' &&
          navigator.hardwareConcurrency <= 4;

        // 1. Títulos con máscara (yPercent 110 + rotate 3 -> 0)
        gsap.utils.toArray<HTMLElement>('.reveal-title-line').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: 110, rotate: 3, opacity: 0 },
            {
              yPercent: 0,
              rotate: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.08,
              ease: 'expo.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });

        // 2. Párrafos y botones (fade + subida 40px)
        ScrollTrigger.batch('.reveal-fade', {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              { y: 40, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.72,
                stagger: 0.09,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              }
            );
          },
        });

        // 3. Imágenes con clip-path de abajo arriba y zoom interno 1.25 -> 1
        ScrollTrigger.batch('.reveal-img-wrap', {
          start: 'top 85%',
          once: true,
          onEnter: (batch) => {
            solarSound.playImageRevealWhoosh();
            gsap.fromTo(
              batch,
              { clipPath: 'inset(100% 0% 0% 0%)' },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 0.9,
                stagger: 0.12,
                ease: 'expo.out',
                clearProps: 'clipPath',
              }
            );
            batch.forEach((wrap) => {
              const inner = wrap.querySelector('.reveal-img-inner');
              if (inner) {
                gsap.fromTo(
                  inner,
                  { scale: 1.25 },
                  {
                    scale: 1,
                    duration: 1.05,
                    ease: 'expo.out',
                    clearProps: 'transform',
                  }
                );
              }
            });
          },
        });

        // 4. Tarjetas y listas escalonadas con ligero rebote
        ScrollTrigger.batch('.reveal-stagger-card', {
          start: 'top 87%',
          once: true,
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              { y: 34, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                stagger: 0.1,
                ease: 'back.out(1.25)',
                clearProps: 'transform,opacity',
              }
            );
          },
        });

        // 5. Contadores numéricos que suben desde 0 hasta el valor exacto (once: true)
        document
          .querySelectorAll<HTMLElement>('[data-counter-target]')
          .forEach((el) => {
            const targetVal = Number(el.dataset.counterTarget || '0');
            const obj = { val: 0 };
            ScrollTrigger.create({
              trigger: el,
              start: 'top 88%',
              once: true,
              onEnter: () => {
                gsap.to(obj, {
                  val: targetVal,
                  duration: 1.25,
                  ease: 'power2.out',
                  onUpdate: () => {
                    el.textContent = String(Math.round(obj.val));
                  },
                  onComplete: () => {
                    el.textContent = String(targetVal);
                  },
                });
              },
            });
          });

        // 6. Cortina redondeada entre secciones (radius 32px -> 0 al entrar en foco)
        document
          .querySelectorAll<HTMLElement>('[data-curtain="true"]')
          .forEach((sec) => {
            gsap.fromTo(
              sec,
              { borderTopLeftRadius: '32px', borderTopRightRadius: '32px' },
              {
                borderTopLeftRadius: '0px',
                borderTopRightRadius: '0px',
                ease: 'none',
                scrollTrigger: {
                  trigger: sec,
                  start: 'top 90%',
                  end: 'top 15%',
                  scrub: true,
                },
              }
            );
          });

        // 7. Parallax en capas secundarias (0.3x fondos, 0.6x imágenes; omitido en móvil lento)
        if (isDesktop || !lowConcurrency) {
          document
            .querySelectorAll<HTMLElement>('[data-parallax="bg"]')
            .forEach((el) => {
              gsap.fromTo(
                el,
                { yPercent: -8 },
                {
                  yPercent: 12,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: el.parentElement || el,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                  },
                }
              );
            });
        }
      }
    );

    const doRefresh = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };

    document.fonts?.ready.then(doRefresh);

    const imgs = Array.from(document.querySelectorAll('img'));
    const pendingImgs = imgs.filter((img) => !img.complete);
    pendingImgs.forEach((img) => {
      img.addEventListener('load', doRefresh, { once: true });
      img.addEventListener('error', doRefresh, { once: true });
    });

    const refreshTimer = window.setTimeout(doRefresh, 320);

    return () => {
      window.clearTimeout(refreshTimer);
      pendingImgs.forEach((img) => {
        img.removeEventListener('load', doRefresh);
        img.removeEventListener('error', doRefresh);
      });
      mm.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    solarSound.setMuted(next);
    if (!next) solarSound.playTap();
  };

  const handleNavigate = useCallback((selector: string) => {
    solarSound.playWhoosh();
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const highlightTargetTitle = () => {
      const target = document.querySelector(selector);
      if (!target) return;
      const heading = target.querySelector('h1, h2');
      if (heading instanceof HTMLElement) {
        heading.classList.remove('nav-title-highlight');
        void heading.offsetWidth;
        heading.classList.add('nav-title-highlight');
        window.setTimeout(() => heading.classList.remove('nav-title-highlight'), 1300);
      }
    };

    const scrollNow = () => {
      const target = document.querySelector(selector);
      if (!target) return;
      const isFullViewportPin =
        selector === '#inicio' ||
        selector === '#pozo-250' ||
        selector === '#servicios' ||
        selector === '#dia-noche';
      if (lenisRef.current && target instanceof HTMLElement) {
        lenisRef.current.scrollTo(target, {
          offset: isFullViewportPin ? 0 : -80,
          duration: 1.4,
          onComplete: highlightTargetTitle,
        });
      } else {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        window.setTimeout(highlightTargetTitle, 450);
      }
    };

    if (prefersReduced) {
      scrollNow();
      return;
    }

    setCurtainActive(true);
    window.setTimeout(scrollNow, 220);
    window.setTimeout(() => setCurtainActive(false), 540);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF9F5] text-[#16261C]">
        <a
          href="#inicio"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[145] focus:bg-[#F59E0B] focus:text-[#0E1712] focus:px-4 focus:py-2 focus:rounded-xl focus:text-sm focus:font-bold"
        >
          Ir al contenido principal
        </a>

        <SierraDawnIntro />
        <SierraCursorCurtainAndProgress curtainActive={curtainActive} />
        <SierraHeader
          muted={muted}
          onToggleMute={toggleMute}
          onNavigate={handleNavigate}
        />

        <main>
          <SierraTrailerHero onNavigate={handleNavigate} />
          <SierraDoubleMarquee />
          <SierraPozo250Pin />
          <SierraServicesHCarousel onOpenModal={setModal} />
          <SierraDayToNightCortijo />
          <SierraCalculatorAndImpact
            onSelectProposal={setPrefillMessage}
            onNavigate={handleNavigate}
          />
          <SierraBentoGalleryAndFaq
            onOpenModal={setModal}
            onNavigate={handleNavigate}
          />
          <SierraContactAndFooter
            prefillMessage={prefillMessage}
            onOpenModal={setModal}
            onNavigate={handleNavigate}
          />
        </main>

        <FloatingWhatsApp />
        <SierraModal modal={modal} onClose={() => setModal(null)} />
      </div>
    </MotionConfig>
  );
}
