import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EntranceSplash } from './components/EntranceSplash';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { TrustSection } from './components/TrustSection';
import {
  SolarCalculator,
  type CalculatorTransferData,
} from './components/SolarCalculator';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TeamAndObjectionsSection } from './components/TeamAndObjectionsSection';
import { GuideAndPvgisSection } from './components/GuideAndPvgisSection';
import { FaqSection } from './components/FaqSection';
import { LocationAndContactSection } from './components/LocationAndContactSection';
import { AdiosElectricasAndFooter } from './components/AdiosElectricasAndFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { DetailModal } from './components/DetailModal';
import type { LanguageCode, ModalContentKey } from './data/solarBioData';
import { solarSound } from './lib/sound';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [lang, setLang] = useState<LanguageCode>('ES');
  const [muted, setMuted] = useState<boolean>(false);
  const [activeModal, setActiveModal] = useState<ModalContentKey | null>(null);
  const [calculatorTransfer, setCalculatorTransfer] =
    useState<CalculatorTransferData | null>(null);

  useEffect(() => {
    const onFirstTouch = () => {
      solarSound.unlock();
      window.removeEventListener('pointerdown', onFirstTouch);
    };
    window.addEventListener('pointerdown', onFirstTouch, { passive: true });
    return () => window.removeEventListener('pointerdown', onFirstTouch);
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
    const nextMuted = !muted;
    setMuted(nextMuted);
    solarSound.setMuted(nextMuted);
    if (!nextMuted) {
      solarSound.playTap();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#131313]">
        <a
          href="#inicio"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#FDB813] focus:text-[#131313] focus:px-4 focus:py-2 focus:rounded-xl focus:text-sm focus:font-bold"
        >
          Ir al contenido principal
        </a>

        <EntranceSplash />
        <HeaderNav lang={lang} muted={muted} onToggleMute={toggleMute} />

        <main>
          <HeroSection lang={lang} />
          <TrustSection />
          <SolarCalculator
            lang={lang}
            onUnlockQuote={setCalculatorTransfer}
          />
          <GoogleReviewsSection />
          <ProjectsSection onOpenModal={setActiveModal} />
          <TeamAndObjectionsSection />
          <GuideAndPvgisSection onOpenModal={setActiveModal} />
          <FaqSection />
          <LocationAndContactSection
            lang={lang}
            calculatorTransfer={calculatorTransfer}
            onOpenModal={setActiveModal}
          />
        </main>

        <AdiosElectricasAndFooter
          lang={lang}
          onChangeLang={setLang}
          onOpenModal={setActiveModal}
        />

        <FloatingWhatsApp />
        <DetailModal modal={activeModal} onClose={() => setActiveModal(null)} />
      </div>
    </MotionConfig>
  );
}
