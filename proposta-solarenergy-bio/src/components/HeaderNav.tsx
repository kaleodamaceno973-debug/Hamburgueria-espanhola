import { useEffect, useState } from 'react';
import { Menu, X, Volume2, VolumeX, ArrowUpRight } from 'lucide-react';
import { SolarLogo } from './SolarLogo';
import { COMPANY, UI_TRANSLATIONS, buildWhatsAppLink, type LanguageCode } from '../data/solarBioData';
import { solarSound } from '../lib/sound';

interface HeaderNavProps {
  lang: LanguageCode;
  muted: boolean;
  onToggleMute: () => void;
}

const MENU_LINKS = [
  { href: '#inicio', label: 'Inicio y estudio rápido' },
  { href: '#cifras', label: 'Acreditación IDAE y RC' },
  { href: '#proceso', label: 'Revisión por satélite' },
  { href: '#calculadora', label: 'Calculadora instantánea' },
  { href: '#opiniones', label: 'Opiniones de Google' },
  { href: '#proyectos', label: 'Proyectos BIPV reales' },
  { href: '#equipo', label: 'Nuestro equipo' },
  { href: '#guia-2026', label: 'Guía 2026 Málaga' },
  { href: '#pvgis', label: 'Datos solares PVGIS' },
  { href: '#faq', label: 'Preguntas Frecuentes' },
  { href: '#fuengirola', label: 'Oficina en Fuengirola' },
  { href: '#estudio-gratuito', label: 'Solicitar Estudio Gratuito' },
];

export function HeaderNav({ lang, muted, onToggleMute }: HeaderNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const copy = UI_TRANSLATIONS[lang];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-header-scroll border-b border-neutral-200/80'
            : 'bg-gradient-to-b from-black/55 to-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="#inicio"
              onClick={() => solarSound.playTap()}
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDB813] rounded-lg shrink-0"
              aria-label="SolarEnergy.bio inicio"
            >
              <SolarLogo
                variant={scrolled ? 'dark-text' : 'light-text'}
                className="text-xl sm:text-2xl"
              />
            </a>
            <span
              className={`hidden sm:inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full whitespace-nowrap transition-colors ${
                scrolled
                  ? 'bg-[#F7F8F9] text-[#525252] border border-neutral-200'
                  : 'bg-black/35 text-white/85 border border-white/15 backdrop-blur-sm'
              }`}
            >
              {copy.proposalTag}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Activar sonidos de interfaz' : 'Silenciar sonidos'}
              title={muted ? 'Activar sonido' : 'Silenciar'}
              className={`h-11 w-11 inline-flex items-center justify-center rounded-2xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FDB813] ${
                scrolled
                  ? 'text-[#131313] hover:bg-[#F7F8F9]'
                  : 'text-white hover:bg-white/15'
              }`}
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
                setDrawerOpen(true);
              }}
              aria-label="Abrir menú de navegación"
              aria-expanded={drawerOpen}
              className={`h-11 w-11 inline-flex items-center justify-center rounded-2xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FDB813] ${
                scrolled
                  ? 'bg-[#F7F8F9] text-[#131313] hover:bg-[#FDB813]/20'
                  : 'bg-white/15 backdrop-blur-sm text-white hover:bg-white/25'
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out navigation drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[80] flex justify-end">
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            aria-hidden="true"
          />

          <nav
            aria-label="Menú principal"
            className="relative z-10 w-full max-w-sm bg-white text-[#131313] h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-neutral-200">
                <div>
                  <SolarLogo variant="dark-text" className="text-xl" />
                  <p className="text-[11px] text-[#525252] mt-1">
                    {copy.proposalTag}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    solarSound.playTap();
                    setDrawerOpen(false);
                  }}
                  aria-label="Cerrar menú"
                  className="h-11 w-11 inline-flex items-center justify-center rounded-2xl bg-[#F7F8F9] text-[#131313] hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-[#525252] mt-6 mb-3">
                {copy.menuTitle}
              </p>
              <ul className="space-y-1">
                {MENU_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => {
                        solarSound.playTap();
                        setDrawerOpen(false);
                      }}
                      className="flex items-center justify-between px-3 py-2.5 rounded-2xl text-sm font-medium text-[#131313] hover:bg-[#F7F8F9] hover:text-[#0B6B45] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#FDB813]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-neutral-200 space-y-3">
              <a
                href={buildWhatsAppLink(
                  COMPANY.whatsappNumber,
                  'Hola, quiero solicitar un estudio solar gratuito con SolarEnergy.bio.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => solarSound.playTap()}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0B6B45] hover:bg-[#137D4D] text-white font-display font-bold text-sm px-5 py-3 transition-colors"
              >
                <span>WhatsApp {COMPANY.phoneDisplay}</span>
              </a>
              <p className="text-xs text-[#525252] text-center">
                {COMPANY.hours}
              </p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
