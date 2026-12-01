import { useEffect, useState } from 'react';
import { Menu, X, Volume2, VolumeX, ArrowUpRight, Phone } from 'lucide-react';
import { SpinsolLogo } from './SpinsolLogo';
import {
  SPINSOL_COMPANY,
  buildSpinsolWhatsApp,
} from '../data/spinsolData';
import { solarSound } from '../lib/sound';

interface SpinsolHeaderProps {
  muted: boolean;
  onToggleMute: () => void;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#pilares', label: 'Mostramos · Hacemos · Avanzamos' },
  { href: '#credenciales', label: 'Empresa certificada' },
  { href: '#instalaciones', label: 'Instalaciones reales' },
  { href: '#dificultad', label: 'Soluciones de montaje' },
  { href: '#testimonios', label: 'Opiniones de clientes' },
  { href: '#paso-a-paso', label: 'Paso a paso' },
  { href: '#monitorizacion', label: 'Monitorización en vivo' },
  { href: '#contacto', label: 'Contacto y estudio' },
];

export function SpinsolHeader({ muted, onToggleMute }: SpinsolHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? 'shadow-spinsol-soft' : 'border-b border-neutral-100'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="#inicio"
              onClick={() => solarSound.playTap()}
              aria-label="SpinSol Project inicio"
              className="rounded-xl focus-visible:outline-2 focus-visible:outline-[#0242C0] shrink-0"
            >
              <SpinsolLogo variant="color" />
            </a>
            <span className="hidden sm:inline-block text-[11px] font-medium text-[#555555] bg-[#F7F7F7] border border-neutral-200 rounded-full px-3 py-0.5 whitespace-nowrap">
              {SPINSOL_COMPANY.proposalLabel}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Activar sonidos de botones' : 'Silenciar sonidos'}
              title={muted ? 'Activar sonido' : 'Silenciar'}
              className="h-11 w-11 inline-flex items-center justify-center rounded-[12px] text-[#0242C0] hover:bg-[#FFF6CC] transition-colors cursor-pointer"
            >
              {muted ? (
                <VolumeX className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                solarSound.playTap();
                setMenuOpen(true);
              }}
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
              className="h-11 w-11 inline-flex items-center justify-center rounded-[12px] bg-[#0242C0] hover:bg-[#01349A] text-white transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Blue #0242C0 Menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú principal SpinSol Project"
          className="fixed inset-0 z-[90] bg-[#0242C0] text-white flex flex-col justify-between overflow-y-auto p-6 sm:p-10"
        >
          <div className="mx-auto max-w-4xl w-full flex items-center justify-between pb-6 border-b border-white/20">
            <div>
              <SpinsolLogo variant="white" />
              <p className="text-xs text-white/80 mt-2">
                {SPINSOL_COMPANY.proposalLabel}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                solarSound.playTap();
                setMenuOpen(false);
              }}
              aria-label="Cerrar menú"
              className="h-12 w-12 rounded-[14px] bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Enlaces principales"
            className="mx-auto max-w-4xl w-full py-8 grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  solarSound.playTap();
                  setMenuOpen(false);
                }}
                className="flex items-center justify-between gap-4 rounded-[14px] px-4 py-3.5 text-lg sm:text-xl font-display font-bold text-white hover:bg-white/10 hover:text-[#F8D500] transition-colors"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-5 w-5 text-[#F8D500] shrink-0" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="mx-auto max-w-4xl w-full pt-6 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-sm font-bold">
              <a
                href={SPINSOL_COMPANY.phone1Href}
                className="inline-flex items-center gap-2 text-white hover:text-[#F8D500] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#F8D500]" aria-hidden="true" />
                <span>{SPINSOL_COMPANY.phone1Display}</span>
              </a>
              <a
                href={SPINSOL_COMPANY.phone2Href}
                className="inline-flex items-center gap-2 text-white hover:text-[#F8D500] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#F8D500]" aria-hidden="true" />
                <span>{SPINSOL_COMPANY.phone2Display}</span>
              </a>
            </div>

            <a
              href={buildSpinsolWhatsApp(
                'Hola SpinSol Project, me gustaría solicitar información sobre una instalación fotovoltaica.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => solarSound.playTap()}
              className="inline-flex items-center justify-center min-h-[48px] rounded-[14px] bg-[#F8D500] hover:bg-[#ffe12b] text-[#0242C0] font-bold text-sm tracking-wider uppercase px-6 py-3"
            >
              QUIERO SABER MÁS ▸
            </a>
          </div>
        </div>
      )}
    </>
  );
}
