import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomCursorAndProgress } from './components/CustomCursorAndProgress';
import { InaaSplash } from './components/InaaSplash';
import { InaaCorpHeader } from './components/InaaCorpHeader';
import { InaaCorpHero } from './components/InaaCorpHero';
import { InaaSolarOutputsAndTech } from './components/InaaSolarOutputsAndTech';
import { InaaSunToProcessSvg } from './components/InaaSunToProcessSvg';
import { InaaSectorsForestAndBanner } from './components/InaaSectorsForestAndBanner';
import { InaaCorpContactFooter } from './components/InaaCorpContactFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { InaaCorpModal } from './components/InaaCorpModal';
import type { InaaCorpModalType } from './data/inaaCorpData';
import { solarSound } from './lib/sound';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [muted, setMuted] = useState(false);
  const [modal, setModal] = useState<InaaCorpModalType>(null);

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
      <div className="min-h-screen bg-[#F7F8F5] text-[#0F172A]">
        <a
          href="#inicio"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[140] focus:bg-[#EAB308] focus:text-[#06281E] focus:px-4 focus:py-2 focus:rounded-xl focus:text-sm focus:font-bold"
        >
          Ir al contenido principal
        </a>

        <CustomCursorAndProgress />
        <InaaSplash />
        <InaaCorpHeader muted={muted} onToggleMute={toggleMute} />

        <main>
          <InaaCorpHero />
          <InaaSolarOutputsAndTech onOpenModal={setModal} />
          <InaaSunToProcessSvg />
          <InaaSectorsForestAndBanner />
          <InaaCorpContactFooter onOpenModal={setModal} />
        </main>

        <FloatingWhatsApp />
        <InaaCorpModal modal={modal} onClose={() => setModal(null)} />
      </div>
    </MotionConfig>
  );
}
