import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SpinsolSplash } from './components/SpinsolSplash';
import { SpinsolHeader } from './components/SpinsolHeader';
import { SpinsolHero } from './components/SpinsolHero';
import { SpinsolPillars } from './components/SpinsolPillars';
import { SpinsolInstallations } from './components/SpinsolInstallations';
import { SpinsolTestimonials } from './components/SpinsolTestimonials';
import { SpinsolStepsAndMonitor } from './components/SpinsolStepsAndMonitor';
import { SpinsolContactAndFooter } from './components/SpinsolContactAndFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { SpinsolModal } from './components/SpinsolModal';
import type { SpinsolModalType } from './data/spinsolData';
import { solarSound } from './lib/sound';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [muted, setMuted] = useState(false);
  const [modal, setModal] = useState<SpinsolModalType>(null);
  const [prefillMessage, setPrefillMessage] = useState('');

  useEffect(() => {
    const onFirstPointer = () => {
      solarSound.unlock();
      window.removeEventListener('pointerdown', onFirstPointer);
    };
    window.addEventListener('pointerdown', onFirstPointer, { passive: true });
    return () => window.removeEventListener('pointerdown', onFirstPointer);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    solarSound.setMuted(next);
    if (!next) solarSound.playTap();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#1A1A1A]">
        <a
          href="#inicio"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#F8D500] focus:text-[#0242C0] focus:px-4 focus:py-2 focus:rounded-xl focus:text-sm focus:font-bold"
        >
          Ir al contenido principal
        </a>

        <SpinsolSplash />
        <SpinsolHeader muted={muted} onToggleMute={toggleMute} />

        <main>
          <SpinsolHero />
          <SpinsolPillars />
          <SpinsolInstallations onOpenModal={setModal} />
          <SpinsolTestimonials />
          <SpinsolStepsAndMonitor
            onSelectZeroInitial={() =>
              setPrefillMessage(
                'Hola, me gustaría saber cómo funciona la financiación con inversión inicial 0 € en mi caso concreto.'
              )
            }
          />
          <SpinsolContactAndFooter
            prefillMessage={prefillMessage}
            onOpenModal={setModal}
          />
        </main>

        <FloatingWhatsApp />
        <SpinsolModal modal={modal} onClose={() => setModal(null)} />
      </div>
    </MotionConfig>
  );
}
