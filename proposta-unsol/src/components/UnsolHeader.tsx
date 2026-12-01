import { useEffect, useState } from 'react';
import { Menu, Volume2, VolumeX, X, ArrowUpRight } from 'lucide-react';
import { UnsolLogo } from './UnsolLogo';
import { UNSOL_CONTACT } from '../data/unsolData';
import { solarSound } from '../lib/sound';

interface UnsolHeaderProps {
  muted: boolean;
  onToggleMute: () => void;
}

const NAV_LINKS = [
  { label: 'Soluciones', href: '#soluciones' },
  { label: 'Calculadora', href: '#calculadora' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Preguntas', href: '#preguntas' },
];

export function UnsolHeader({ muted, onToggleMute }: UnsolHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const scrollToSection = (href: string) => {
    solarSound.playTap();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
            : 'bg-[#0F172A]/85 backdrop-blur-md border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#inicio');
            }}
            aria-label="Unsol Gestión - Inicio"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E58E26] rounded-lg"
          >
            <UnsolLogo tone={scrolled ? 'dark' : 'light'} />
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className={`text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E58E26] rounded ${
                  scrolled
                    ? 'text-[#1E293B] hover:text-[#E58E26]'
                    : 'text-slate-200 hover:text-[#F5B041]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Activar sonido' : 'Silenciar sonido'}
              className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors cursor-pointer ${
                scrolled
                  ? 'border-slate-200 text-slate-600 hover:bg-slate-100'
                  : 'border-white/20 text-white hover:bg-white/10'
              }`}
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
                scrollToSection('#contacto');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#E58E26] hover:bg-[#cf7d1b] text-[#0F172A] font-sans font-bold text-sm px-4 py-2.5 whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E58E26]"
            >
              <span>Estudio gratuito</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => {
                solarSound.playTap();
                setMenuOpen(true);
              }}
              aria-label="Abrir menú de navegación"
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border transition-colors cursor-pointer ${
                scrolled
                  ? 'border-slate-200 text-[#0F172A] hover:bg-slate-100'
                  : 'border-white/20 text-white hover:bg-white/10'
              }`}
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
          aria-label="Menú principal"
          className="fixed inset-0 z-[100] bg-[#0F172A] text-white flex flex-col justify-between p-6 sm:p-10"
        >
          <div className="flex items-center justify-between">
            <UnsolLogo tone="light" />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Cerrar menú"
              className="w-11 h-11 rounded-xl border border-white/20 flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto" aria-label="Menú móvil">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="font-display font-extrabold text-3xl text-white hover:text-[#F5B041] transition-colors flex items-baseline gap-4"
              >
                <span className="text-sm font-sans font-bold text-[#E58E26] tabular-nums">
                  0{idx + 1}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contacto');
              }}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-[#E58E26] text-[#0F172A] font-bold text-base px-6 py-4"
            >
              <span>Solicitar presupuesto en Algeciras</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </nav>

          <div className="pt-6 border-t border-white/15 flex flex-col gap-1 text-xs text-slate-400">
            <p className="text-slate-300 font-medium">{UNSOL_CONTACT.location}</p>
            <p>Propuesta de diseño · Web no oficial</p>
          </div>
        </div>
      )}
    </>
  );
}
