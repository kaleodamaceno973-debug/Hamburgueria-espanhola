import { useState } from 'react';
import {
  ChevronDown,
  Maximize2,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  CTA_NIGHT_IMAGE,
  GALLERY_PROJECTS,
  SIERRA_CONTACT,
  SIERRA_FAQS,
  buildSierraWhatsApp,
  type SierraModalType,
} from '../data/sierraSurData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

interface SierraBentoGalleryAndFaqProps {
  onOpenModal: (modal: SierraModalType) => void;
  onNavigate: (selector: string) => void;
}

export function SierraBentoGalleryAndFaq({
  onOpenModal,
  onNavigate,
}: SierraBentoGalleryAndFaqProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 10. Galería Bento con clip-path y zoom scroll reveal */}
      <section
        id="galeria"
        data-curtain="true"
        className="relative z-[65] py-20 sm:py-24 bg-[#FAF9F5] border-t border-stone-200 rounded-t-[32px] shadow-[0_-20px_50px_rgba(0,0,0,0.2)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="reveal-fade text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
                Galería visual
              </p>
              <div className="mt-2 overflow-hidden">
                <h2 className="reveal-title-line font-display font-extrabold text-3xl sm:text-4xl text-[#16261C]">
                  Soluciones en olivar, teja andaluza y cortijos aislados
                </h2>
              </div>
            </div>
            <p className="reveal-fade text-xs font-medium text-[#4A554E]">
              Imágenes de ejemplo · Haz clic para ampliar
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
            {GALLERY_PROJECTS.map((item, index) => (
              <button
                key={item.title}
                type="button"
                data-cursor="view"
                onClick={() => {
                  solarSound.playTap();
                  onOpenModal({ type: 'gallery', index });
                }}
                className={`reveal-img-wrap group relative text-left overflow-hidden rounded-3xl bg-[#16261C] h-72 sm:h-80 shadow-lg cursor-pointer ${item.span}`}
              >
                <div className="reveal-img-inner w-full h-full will-change-transform">
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(14,23,18,0.12) 0%, rgba(14,23,18,0.88) 100%)',
                  }}
                />

                <span className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 backdrop-blur-md text-white border border-white/20 opacity-90 group-hover:bg-[#F59E0B] group-hover:text-[#0E1712] transition-colors">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>

                <div className="absolute bottom-5 left-5 right-5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F59E0B]">
                    Imágenes de ejemplo
                  </span>
                  <h3 className="mt-1 font-display font-extrabold text-xl text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-stone-200">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Preguntas frecuentes (Acordeón animado) */}
      <section
        id="preguntas"
        data-curtain="true"
        className="relative z-[70] py-20 bg-white border-t border-stone-200 rounded-t-[32px] shadow-[0_-20px_50px_rgba(0,0,0,0.2)]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="reveal-fade text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
              Dudas frecuentes
            </p>
            <div className="mt-2 overflow-hidden">
              <h2 className="reveal-title-line font-display font-extrabold text-3xl sm:text-4xl text-[#16261C]">
                Todo lo que debes saber antes de instalar
              </h2>
            </div>
          </div>

          <div className="mt-10 divide-y divide-stone-200 border-y border-stone-200">
            {SIERRA_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="reveal-stagger-card py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      solarSound.playTap();
                      setOpenFaq(isOpen ? null : idx);
                    }}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display font-bold text-base sm:text-lg text-[#16261C]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#D97706] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100 mt-3'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm sm:text-base text-[#4A554E] leading-relaxed pr-6">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. Cierre cinematográfico nocturno CTA con parallax 0.3x */}
      <section
        id="cta-final"
        data-curtain="true"
        className="relative z-[75] py-24 sm:py-32 bg-[#0E1712] text-white overflow-hidden film-grain rounded-t-[32px] shadow-[0_-20px_50px_rgba(0,0,0,0.4)]"
      >
        <div
          data-parallax="bg"
          className="absolute -inset-y-12 inset-x-0 z-0 opacity-45 will-change-transform"
        >
          <ResilientImage
            src={CTA_NIGHT_IMAGE}
            alt="Cortijo en Alcalá la Real iluminado bajo la noche estrellada con energía solar"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,23,18,0.88) 0%, rgba(22,38,28,0.72) 50%, rgba(14,23,18,0.95) 100%)',
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="reveal-fade inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#F59E0B]">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Más de 18 años en la Sierra Sur</span>
          </div>

          <div className="mt-4 overflow-hidden">
            <h2 className="reveal-title-line font-display font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              ¿Hablamos de tu finca, tu casa o tu cortijo?
            </h2>
          </div>

          <p className="reveal-fade mt-4 text-base sm:text-lg text-stone-200 max-w-2xl mx-auto leading-relaxed">
            Atención directa desde Alcalá la Real para Jaén, Córdoba y Granada. Estudio técnico sin compromiso y financiación sin intereses.
          </p>

          <div className="reveal-fade mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`tel:${SIERRA_CONTACT.phoneTel}`}
              onClick={() => solarSound.playTap()}
              className="btn-amber-sheen inline-flex items-center gap-2 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0E1712] font-bold text-sm sm:text-base px-7 py-4 shadow-xl transition-transform hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Llamar al {SIERRA_CONTACT.phoneDisplay}</span>
            </a>

            <a
              href={buildSierraWhatsApp(
                'Hola Solar Sierra Sur, me gustaría pedir un estudio para mi instalación solar.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => solarSound.playTap()}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm sm:text-base px-7 py-4 shadow-xl transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Escribir por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('#contacto')}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 hover:bg-white/15 backdrop-blur-md text-white font-semibold text-sm px-6 py-4 cursor-pointer transition-colors"
            >
              <span>Rellenar formulario</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
