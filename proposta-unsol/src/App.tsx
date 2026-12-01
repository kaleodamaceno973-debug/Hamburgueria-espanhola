import { UnsolIntro, ScrollProgress, UnsolMarquee, useSectionReveal } from './components/UnsolExtras';
import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { UnsolHeader } from './components/UnsolHeader';
import { UnsolHero } from './components/UnsolHero';
import { UnsolServices } from './components/UnsolServices';
import { UnsolCalculator } from './components/UnsolCalculator';
import { UnsolProcessAndProjects } from './components/UnsolProcessAndProjects';
import { UnsolContactAndFooter } from './components/UnsolContactAndFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { UnsolModal } from './components/UnsolModal';
import type { UnsolModalType } from './data/unsolData';
import { solarSound } from './lib/sound';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [muted, setMuted] = useState(false);
  const [modal, setModal] = useState<UnsolModalType>(null);
  useSectionReveal();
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
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.3,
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
      <div className="min-h-screen bg-white text-[#0F172A]">
        <a
          href="#inicio"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#E58E26] focus:text-[#0F172A] focus:px-4 focus:py-2 focus:rounded-xl focus:text-sm focus:font-bold"
        >
          Ir al contenido principal
        </a>

        <UnsolIntro />
        <ScrollProgress />
        <UnsolHeader muted={muted} onToggleMute={toggleMute} />

        <main>
          <UnsolHero />
          <UnsolMarquee />
          <UnsolServices onOpenModal={setModal} />
          <UnsolCalculator onSelectProposal={setPrefillMessage} />
          <UnsolProcessAndProjects />
          <UnsolContactAndFooter
            prefillMessage={prefillMessage}
            onOpenModal={setModal}
          />
        </main>

        <FloatingWhatsApp />
        <UnsolModal modal={modal} onClose={() => setModal(null)} />
      </div>
    </MotionConfig>
  );
}
