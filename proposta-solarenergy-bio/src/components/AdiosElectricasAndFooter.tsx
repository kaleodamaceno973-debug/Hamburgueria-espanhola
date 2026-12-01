import { useState } from 'react';
import { Instagram, X } from 'lucide-react';
import {
  COMPANY,
  UI_TRANSLATIONS,
  type LanguageCode,
  type ModalContentKey,
} from '../data/solarBioData';
import { solarSound } from '../lib/sound';

interface AdiosElectricasAndFooterProps {
  lang: LanguageCode;
  onChangeLang: (next: LanguageCode) => void;
  onOpenModal: (modal: ModalContentKey) => void;
}

const LANGUAGES: LanguageCode[] = ['ES', 'EN', 'SV', 'DE', 'FI'];

export function AdiosElectricasAndFooter({
  lang,
  onChangeLang,
  onOpenModal,
}: AdiosElectricasAndFooterProps) {
  const [cookieDrawerOpen, setCookieDrawerOpen] = useState(false);
  const [analyticsCookies, setAnalyticsCookies] = useState(true);
  const [cookieSavedMsg, setCookieSavedMsg] = useState(false);

  const copy = UI_TRANSLATIONS[lang];

  return (
    <>
      {/* SECTION 20: Adiós Eléctricas (exclusive #7CF500 lime green accent) */}
      <section
        id="adios-electricas"
        className="bg-[#111111] text-white py-20 sm:py-28 border-b border-white/10"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-8 text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#7CF500] mb-4">
            UNA SOLUCIÓN ESPECIALIZADA DE SOLARENERGY.BIO
          </p>

          <h2 className="font-display font-extrabold text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] text-white mb-5">
            ¿Tu objetivo no es solo ahorrar, sino depender menos?
          </h2>

          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mx-auto mb-8">
            Para viviendas con grandes baterías, respaldo ante cortes o
            desconexión total de la red, hemos creado{' '}
            <strong className="text-white">Adiós Eléctricas</strong>: nuestra
            línea de autonomía energética y sistemas off-grid.
          </p>

          <button
            type="button"
            onClick={() => {
              solarSound.playTap();
              onOpenModal({ type: 'adios' });
            }}
            className="inline-flex items-center justify-center min-h-[52px] rounded-full bg-[#7CF500] hover:bg-[#8ef726] text-[#111111] font-display font-extrabold text-sm sm:text-base px-8 py-3.5 transition-colors cursor-pointer"
          >
            Descubre Adiós Eléctricas →
          </button>

          <p className="mt-5 text-xs text-neutral-400">
            Ingeniería e instalación respaldadas por SolarEnergy.bio
          </p>
        </div>
      </section>

      {/* SECTION 21: Black Footer #111111 */}
      <footer className="bg-[#111111] text-white pt-16 pb-20 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-white/10">
            {/* Column 1: Datos de contacto */}
            <div className="lg:col-span-1 space-y-3">
              <h3 className="font-display font-bold text-xs tracking-wider uppercase text-white">
                <span className="text-[#FDB813]">&gt;</span> DATOS DE CONTACTO
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                <li>
                  📍 {COMPANY.legalName} · Calle Isla Gomera, locales 2–3 · 29640
                  Fuengirola, Málaga · España
                </li>
                <li>
                  ✉️{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="hover:text-[#FDB813] transition-colors"
                  >
                    {COMPANY.email}
                  </a>
                </li>
                <li>
                  📞{' '}
                  <a
                    href={COMPANY.phoneHref}
                    className="hover:text-[#FDB813] transition-colors tabular-nums"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </li>
                <li>🆔 VAT {COMPANY.vat}</li>
              </ul>

              <div className="pt-2">
                <a
                  href={COMPANY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de SolarEnergy.bio"
                  onClick={() => solarSound.playTap()}
                  className="inline-flex items-center gap-2 rounded-2xl bg-white/10 hover:bg-[#FDB813] hover:text-[#131313] text-white px-3.5 py-2 text-xs font-semibold transition-colors"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Column 2: SERVICIOS */}
            <div>
              <h3 className="font-display font-bold text-xs tracking-wider uppercase text-white mb-4">
                SERVICIOS
              </h3>
              <ul className="space-y-2.5 text-sm text-neutral-300">
                <li>
                  <a href="#inicio" className="hover:text-white transition-colors">
                    Residencial
                  </a>
                </li>
                <li>
                  <a href="#inicio" className="hover:text-white transition-colors">
                    Industrial
                  </a>
                </li>
                <li>
                  <a href="#pvgis" className="hover:text-white transition-colors">
                    Precios y rentabilidad
                  </a>
                </li>
                <li>
                  <a
                    href="#calculadora"
                    className="hover:text-white transition-colors"
                  >
                    Calculadora solar
                  </a>
                </li>
                <li>
                  <a
                    href="#adios-electricas"
                    className="hover:text-white transition-colors"
                  >
                    Off-grid
                  </a>
                </li>
                <li>
                  <a
                    href="#adios-electricas"
                    className="text-[#FDB813] font-semibold hover:underline"
                  >
                    Adiós Eléctricas
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: TECNOLOGÍA */}
            <div>
              <h3 className="font-display font-bold text-xs tracking-wider uppercase text-white mb-4">
                TECNOLOGÍA
              </h3>
              <ul className="space-y-2.5 text-sm text-neutral-300">
                <li>
                  <a
                    href="#proyectos"
                    className="hover:text-white transition-colors"
                  >
                    Inversores Huawei
                  </a>
                </li>
                <li>
                  <a
                    href="#proyectos"
                    className="hover:text-white transition-colors"
                  >
                    Paneles Trina Vertex
                  </a>
                </li>
                <li>
                  <a
                    href="#proyectos"
                    className="hover:text-white transition-colors"
                  >
                    SoliTek BIPV
                  </a>
                </li>
                <li>
                  <a
                    href="#calculadora"
                    className="hover:text-white transition-colors"
                  >
                    Aerotermia
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: RECURSOS */}
            <div>
              <h3 className="font-display font-bold text-xs tracking-wider uppercase text-white mb-4">
                RECURSOS
              </h3>
              <ul className="space-y-2.5 text-sm text-neutral-300">
                <li>
                  <a
                    href="#guia-2026"
                    className="hover:text-white transition-colors"
                  >
                    Guía solar
                  </a>
                </li>
                <li>
                  <a href="#cifras" className="hover:text-white transition-colors">
                    Certificaciones Oficiales
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    Ayudas y requisitos
                  </a>
                </li>
                <li>
                  <a
                    href="#calculadora"
                    className="hover:text-white transition-colors"
                  >
                    Baterías
                  </a>
                </li>
                <li>
                  <a
                    href="#estudio-gratuito"
                    className="hover:text-white transition-colors"
                  >
                    Contacto
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 5: LEGAL & EMPRESA */}
            <div>
              <h3 className="font-display font-bold text-xs tracking-wider uppercase text-white mb-4">
                LEGAL &amp; EMPRESA
              </h3>
              <ul className="space-y-2.5 text-sm text-neutral-300">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal({ type: 'legal', doc: 'aviso' })}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Aviso Legal
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({ type: 'legal', doc: 'privacidad' })
                    }
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Política de Privacidad
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal({ type: 'legal', doc: 'cookies' })}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Política de Cookies
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({ type: 'legal', doc: 'terminos' })
                    }
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Términos y Condiciones
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright & Language Pill */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="text-center md:text-left space-y-1">
              <p className="text-xs text-neutral-400">
                {copy.footerCopyright}
              </p>
              <p className="text-[11px] text-neutral-500">
                {copy.proposalTag}
              </p>
            </div>

            <div
              className="inline-flex items-center rounded-full bg-white/10 p-1 border border-white/15 shrink-0"
              role="group"
              aria-label="Selector de idioma"
            >
              {LANGUAGES.map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      solarSound.playTap();
                      onChangeLang(code);
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FDB813] text-[#131313]'
                        : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </footer>

      {/* Fixed bottom-left Configurar cookies button */}
      <button
        type="button"
        onClick={() => {
          solarSound.playTap();
          setCookieSavedMsg(false);
          setCookieDrawerOpen(true);
        }}
        className="fixed bottom-4 left-4 z-40 rounded-full bg-[#131313]/90 hover:bg-[#131313] text-neutral-200 border border-white/20 px-3.5 py-2 text-[11px] font-medium backdrop-blur-sm shadow-md transition-colors cursor-pointer"
      >
        Configurar cookies
      </button>

      {/* Cookie Configuration Modal/Banner */}
      {cookieDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Configurar preferencias de cookies"
          className="fixed bottom-16 left-4 right-4 sm:right-auto sm:w-96 z-50 rounded-[20px] bg-white text-[#131313] p-5 shadow-2xl border border-neutral-200"
        >
          <div className="flex items-center justify-between gap-3 mb-3">
            <h3 className="font-display font-bold text-sm text-[#131313]">
              Configuración de cookies
            </h3>
            <button
              type="button"
              onClick={() => setCookieDrawerOpen(false)}
              aria-label="Cerrar cookies"
              className="h-8 w-8 rounded-full bg-[#F7F8F9] inline-flex items-center justify-center cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="text-xs text-[#525252] leading-relaxed mb-4">
            Utilizamos cookies técnicas esenciales para la calculadora y el
            mapa, así como analíticas opcionales.
          </p>

          <div className="space-y-2.5 mb-4 text-xs">
            <label className="flex items-center justify-between p-2.5 rounded-xl bg-[#F7F8F9]">
              <span className="font-semibold">Cookies técnicas necesarias</span>
              <span className="text-[#0B6B45] font-bold">Siempre activas</span>
            </label>
            <label className="flex items-center justify-between p-2.5 rounded-xl bg-[#F7F8F9] cursor-pointer">
              <span className="font-semibold">Medición y experiencia</span>
              <input
                type="checkbox"
                checked={analyticsCookies}
                onChange={(e) => setAnalyticsCookies(e.target.checked)}
                className="h-4 w-4 accent-[#0B6B45]"
              />
            </label>
          </div>

          {cookieSavedMsg && (
            <p className="text-xs font-semibold text-[#0B6B45] mb-3">
              Preferencias guardadas.
            </p>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                solarSound.playSuccess();
                setCookieSavedMsg(true);
                window.setTimeout(() => setCookieDrawerOpen(false), 600);
              }}
              className="flex-1 min-h-[40px] rounded-xl bg-[#FDB813] text-[#131313] font-display font-bold text-xs px-3 cursor-pointer"
            >
              Guardar preferencias
            </button>
            <button
              type="button"
              onClick={() => {
                solarSound.playSuccess();
                setAnalyticsCookies(true);
                setCookieSavedMsg(true);
                window.setTimeout(() => setCookieDrawerOpen(false), 600);
              }}
              className="flex-1 min-h-[40px] rounded-xl bg-[#131313] text-white font-display font-bold text-xs px-3 cursor-pointer"
            >
              Aceptar todas
            </button>
          </div>
        </div>
      )}
    </>
  );
}
