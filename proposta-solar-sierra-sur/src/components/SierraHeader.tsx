import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { SierraSurLogo } from './SierraSurLogo';
import { SIERRA_CONTACT } from '../data/sierraSurData';
import { solarSound } from '../lib/sound';

interface SierraHeaderProps {
  muted: boolean;
  onToggleMute: () => void;
  onNavigate: (selector: string) => void;
}

const LINKS = [
  { label: '250 metros', href: '#pozo-250' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cortijo aislado', href: '#dia-noche' },
  { label: 'Calculadora', href: '#calculadora' },
  { label: 'Proyectos', href: '#galeria' },
];

export function SierraHeader({
  muted,
  onToggleMute,
  onNavigate,
}: SierraHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastYRef = useRef(0);
  const lastTsRef = useRef(performance.now());

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const now = performance.now();
      const dy = y - lastYRef.current;
      const dt = Math.max(16, now - lastTsRef.current);
      const velocity = (dy / dt) * 1000;

      setScrolled(y > 80);

      if (menuOpen || y <= 80) {
        setHidden(false);
      } else if (dy > 8 && velocity > 420 && y > 160) {
        setHidden(true);
      } else if (dy < -4) {
        setHidden(false);
      }

      lastYRef.current = y;
      lastTsRef.current = now;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLink = (href: string) => {
    setMenuOpen(false);
    setHidden(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 will-change-transform ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'bg-[#0E1712]/90 backdrop-blur-md border-b border-white/10 shadow-xl'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleLink('#inicio');
            }}
            aria-label="Solar Sierra Sur - Inicio"
            className="shrink-0"
          >
            <SierraSurLogo tone="light" />
          </a>

          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-7">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(link.href);
                }}
                className="text-sm font-medium text-stone-200 hover:text-[#F59E0B] whitespace-nowrap transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Activar audio interactivo' : 'Silenciar audio'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {muted ? (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                handleLink('#contacto');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0E1712] font-bold text-xs sm:text-sm px-4 py-2.5 whitespace-nowrap transition-colors"
            >
              <span>Pedir estudio</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => {
                solarSound.playTap();
                setMenuOpen(true);
              }}
              aria-label="Abrir menú"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/20 text-white hover:bg-white/10 cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú móvil"
          className="fixed inset-0 z-[120] bg-[#0E1712] text-white flex flex-col justify-between p-6 sm:p-10 film-grain"
        >
          <div className="flex items-center justify-between">
            <SierraSurLogo tone="light" />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Cerrar menú"
              className="w-11 h-11 rounded-xl border border-white/20 flex items-center justify-center text-white cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto" aria-label="Menú móvil">
            {LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(link.href);
                }}
                className="font-display font-extrabold text-3xl text-white hover:text-[#F59E0B] flex items-baseline gap-4"
              >
                <span className="text-sm font-sans font-bold text-[#F59E0B] tabular-nums">
                  0{idx + 1}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                handleLink('#contacto');
              }}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] text-[#0E1712] font-bold text-base px-6 py-4"
            >
              <span>Consúltenos sin compromiso</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </nav>

          <div className="pt-6 border-t border-white/15 text-xs text-stone-400 space-y-1">
            <p className="text-white font-medium">{SIERRA_CONTACT.address}</p>
            <p>Propuesta de diseño · Web no oficial</p>
          </div>
        </div>
      )}
    </>
  );
}
