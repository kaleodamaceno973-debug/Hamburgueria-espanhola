import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SolarLoader } from './components/SolarLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesMarquee } from './components/ServicesMarquee';
import { AboutSection } from './components/AboutSection';
import { SolarDiscoverySection } from './components/SolarDiscoverySection';
import { ServicesCarousel } from './components/ServicesCarousel';
import {
  SavingsCalculator,
  type CalculatorPrefill,
} from './components/SavingsCalculator';
import { ProcessSection } from './components/ProcessSection';
import { ProjectsGallery } from './components/ProjectsGallery';
import { TestimonialsMarquee } from './components/TestimonialsMarquee';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [calculatorPrefill, setCalculatorPrefill] =
    useState<CalculatorPrefill | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const rafTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafTick);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-forest text-ink-light selection:bg-lime selection:text-ink-dark">
        <a
          href="#inicio"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-lime focus:text-ink-dark focus:px-4 focus:py-2 focus:rounded-[16px] focus:text-sm focus:font-semibold"
        >
          Ir al contenido principal
        </a>

        <div
          role="note"
          className="fixed bottom-5 left-5 z-40 max-w-[calc(100vw-11rem)] rounded-[16px] border border-white/15 bg-forest/85 px-3.5 py-2 text-[11px] leading-snug text-ink-light/90 backdrop-blur-md shadow-deep"
        >
          <strong className="text-lime">Propuesta de diseño</strong> · Web no oficial creada por Kaleu. Cifras y opiniones de ejemplo.
        </div>
        <SolarLoader />
        <Navbar />

        <main>
          <HeroSection />
          <ServicesMarquee />
          <AboutSection />
          <SolarDiscoverySection />
          <ServicesCarousel />
          <SavingsCalculator onApplyToContact={setCalculatorPrefill} />
          <ProcessSection />
          <ProjectsGallery />
          <TestimonialsMarquee />
          <FaqSection />
          <ContactSection prefillData={calculatorPrefill} />
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
