import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppUrl } from '../data/solarez';
import { TRABAJOS_URL } from '../data/videos';
import { SoundToggle } from './SoundToggle';

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#quienes-somos' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Calculadora', href: '#calculadora' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 28);
      if (currentY > 120 && currentY > lastYRef.current && !mobileOpen) {
        setHidden(true);
      } else if (currentY < lastYRef.current || currentY <= 120) {
        setHidden(false);
      }
      lastYRef.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  const whatsappUrl = getWhatsAppUrl();

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'bg-forest/85 backdrop-blur-md border-b border-line-dark'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            className="group flex items-center gap-2.5 font-display text-base sm:text-lg font-bold tracking-tight text-ink-light whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime rounded-sm"
          >
            <svg viewBox="0 0 40 40" className="h-8 w-8 transition-transform duration-700 group-hover:rotate-90" aria-hidden="true">
              <circle cx="20" cy="20" r="8" fill="#ffb547" />
              <g stroke="#86e05b" strokeWidth="3" strokeLinecap="round">
                <path d="M20 3v5M20 32v5M3 20h5M32 20h5M8 8l3.5 3.5M28.5 28.5 32 32M8 32l3.5-3.5M28.5 11.5 32 8" />
              </g>
            </svg>
            <span>
              SOLAREZ<span className="text-lime"> ENERGY</span>
            </span>
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-light-muted hover:text-lime transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime rounded-sm"
              >
                {link.label}
              </a>
            ))}
            <a
              href={TRABAJOS_URL}
              target="_blank"
              rel="noopener"
              data-sfx="whoosh"
              className="inline-flex items-center gap-1 text-sm font-semibold text-amber hover:text-lime transition-colors whitespace-nowrap py-1"
            >
              Trabajos <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <SoundToggle />
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-lime hover:bg-lime-hover text-ink-dark text-sm font-semibold px-4 py-2.5 rounded-[22px] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              <span>Estudio gratuito</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              data-sfx="whoosh"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-[22px] border border-line-dark bg-forest/70 text-ink-light hover:border-lime transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 92% 4%)', opacity: 0.7 }}
            animate={{ clipPath: 'circle(150% at 92% 4%)', opacity: 1 }}
            exit={{ clipPath: 'circle(0% at 92% 4%)', opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 lg:hidden bg-forest flex flex-col justify-between px-6 pt-24 pb-10"
          >
            <nav aria-label="Menú móvil" className="flex flex-col gap-4">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.35 }}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-3xl font-bold text-ink-light hover:text-lime py-2 border-b border-line-dark/70"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <a
                href={TRABAJOS_URL}
                target="_blank"
                rel="noopener"
                data-sfx="whoosh"
                onClick={() => setMobileOpen(false)}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 border border-amber/50 text-amber font-display font-semibold text-base px-6 py-3.5 rounded-[22px]"
              >
                <span>▶ Ver nuestros trabajos en vídeo</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-lime text-ink-dark font-display font-semibold text-base px-6 py-3.5 rounded-[22px]"
              >
                <span>Pedir estudio gratuito por WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <p className="text-xs text-ink-light-muted text-center">
                {COMPANY_INFO.address} · {COMPANY_INFO.phoneDisplay}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
