import { SecuritySection } from './components/SecuritySection';
import { NewsSection } from './components/NewsSection';
import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EntryGate } from './components/EntryGate';
import { installGlobalSfx } from './lib/sfx';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesMarquee } from './components/ServicesMarquee';
import { AboutSection } from './components/AboutSection';
import { CinematicReveal } from './components/CinematicReveal';
import { DemoNotice } from './components/DemoNotice';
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
// Evita saltos en iPhone cuando aparece/desaparece la barra del navegador
ScrollTrigger.config({ ignoreMobileResize: true });

export default function App() {
  const [calculatorPrefill, setCalculatorPrefill] =
    useState<CalculatorPrefill | null>(null);

  useEffect(() => installGlobalSfx(), []);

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
    window.__lenis = lenis;
    if (!window.__solarezEntered) lenis.stop();

    // Mientras no haya WhatsApp real, los botones llevan al formulario de contacto
    const toContact = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#contacto"]');
      if (!a) return;
      e.preventDefault();
      lenis.scrollTo('#contacto', { offset: -70 });
    };
    document.addEventListener('click', toContact, true);

    const rafTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafTick);
      lenis.destroy();
      window.__lenis = undefined;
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

        <DemoNotice />
        <EntryGate />
        <Navbar />

        <main>
          <HeroSection />
          <ServicesMarquee />
          <AboutSection />
          <CinematicReveal />
          <SolarDiscoverySection />
          <ServicesCarousel />
          <SecuritySection />
          <SavingsCalculator onApplyToContact={setCalculatorPrefill} />
          <ProcessSection />
          <ProjectsGallery />
          <TestimonialsMarquee />
          <NewsSection />
          <FaqSection />
          <ContactSection prefillData={calculatorPrefill} />
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
