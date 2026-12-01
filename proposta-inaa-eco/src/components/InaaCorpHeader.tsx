import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { InaaLogo } from './InaaLogo';
import { INAA_CONTACT } from '../data/inaaCorpData';
import { solarSound } from '../lib/sound';

interface InaaCorpHeaderProps {
  muted: boolean;
  onToggleMute: () => void;
}

const LINKS = [
  { label: 'Qué produce', href: '#obtienes' },
  { label: 'Tecnologías', href: '#tecnologias' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Sectores', href: '#sectores' },
  { label: 'Sumideros', href: '#sumideros' },
];

export function InaaCorpHeader({ muted, onToggleMute }: InaaCorpHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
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

  const scrollTo = (href: string) => {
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
            ? 'bg-[#0A3D2E]/95 backdrop-blur-md border-b border-white/10 shadow-lg'
            : 'bg-transparent border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#inicio');
            }}
            aria-label="INAA - Inicio"
            className="shrink-0"
          >
            <InaaLogo tone="light" />
          </a>

          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-7">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="text-sm font-medium text-emerald-50 hover:text-[#EAB308] whitespace-nowrap transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Activar sonido' : 'Silenciar sonido'}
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
                scrollTo('#contacto');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-2xl bg-[#EAB308] hover:bg-[#CA8A04] text-[#06281E] font-bold text-xs sm:text-sm px-4 py-2.5 whitespace-nowrap transition-colors"
            >
              <span>Hablar con un ingeniero</span>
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
          className="fixed inset-0 z-[100] bg-[#06281E] text-white flex flex-col justify-between p-6 sm:p-10"
        >
          <div className="flex items-center justify-between">
            <InaaLogo tone="light" />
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
                  scrollTo(link.href);
                }}
                className="font-display font-extrabold text-3xl text-white hover:text-[#EAB308] flex items-baseline gap-4"
              >
                <span className="text-sm font-sans font-bold text-[#EAB308] tabular-nums">
                  0{idx + 1}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
            <a
              href={INAA_CONTACT.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-base font-bold text-[#EAB308]"
            >
              <span>Ir a la tienda online</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </nav>

          <div className="pt-6 border-t border-white/15 text-xs text-emerald-200/75 space-y-1">
            <p className="text-white font-medium">{INAA_CONTACT.legalName}</p>
            <p>Propuesta de diseño · Web no oficial</p>
          </div>
        </div>
      )}
    </>
  );
}
