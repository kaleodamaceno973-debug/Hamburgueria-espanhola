import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ChevronDown } from 'lucide-react';
import {
  PVGIS_SCENARIOS,
  TRUST_CARDS,
  type ModalContentKey,
} from '../data/solarBioData';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);

interface GuideAndPvgisSectionProps {
  onOpenModal: (modal: ModalContentKey) => void;
}

const GUIDE_CHECKLIST = [
  'Dimensionado preciso y simulación anual (PVGIS)',
  'Incentivos municipales vigentes y ayudas aplicables',
  'Legalización y compensación de excedentes',
  'Inscripción PSE en IDAE nº 2025-03854-E-001 y recursos oficiales',
  'FAQ completo sobre autoconsumo solar',
];

export function GuideAndPvgisSection({
  onOpenModal,
}: GuideAndPvgisSectionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const coverCardRef = useRef<HTMLDivElement>(null);

  const [quickSummaryOpen, setQuickSummaryOpen] = useState(false);
  const [assumptionsOpen, setAssumptionsOpen] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (coverCardRef.current) {
        gsap.fromTo(
          coverCardRef.current,
          { rotateY: -10, rotateX: 4, y: 18 },
          {
            rotateY: 6,
            rotateX: -3,
            y: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: coverCardRef.current,
              start: 'top 85%',
              end: 'bottom 20%',
              scrub: true,
            },
          }
        );
      }

      gsap.from('.trust-pillar-card', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.trust-pillars-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* SECTION 13: Guía 2026 del Autoconsumo Solar en Málaga */}
      <section
        id="guia-2026"
        className="solar-guide-bg text-[#131313] py-20 sm:py-28 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#131313] text-white px-4 py-1.5 text-xs font-bold tracking-wide">
                  📖 GUÍA COMPLETA
                </span>
                <span className="inline-flex items-center rounded-full bg-[#FCE08B] text-[#131313] border border-[#131313]/15 px-3.5 py-1.5 text-xs font-bold">
                  Gratis · 2026
                </span>
              </div>

              <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.1rem)] leading-[1.06] text-white mb-5 drop-shadow-xs">
                Guía 2026 del Autoconsumo Solar en Málaga
              </h2>

              <p className="text-base sm:text-lg font-medium text-[#131313] leading-relaxed mb-7 max-w-2xl">
                Todo lo que necesitas saber sobre instalaciones fotovoltaicas en
                Andalucía: trámites, subvenciones, compensación de excedentes y
                buenas prácticas para maximizar tu ahorro.
              </p>

              {/* Checklist Box */}
              <div className="rounded-[20px] bg-white/92 backdrop-blur-xs border border-[#131313]/10 p-5 sm:p-6 mb-7">
                <p className="text-sm font-bold text-[#131313] mb-3">
                  ⓘ Contenidos de la guía:
                </p>
                <ul className="space-y-2.5">
                  {GUIDE_CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#131313]"
                    >
                      <Check
                        className="h-4 w-4 text-[#0B6B45] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    solarSound.playTap();
                    onOpenModal({ type: 'guide' });
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] rounded-[16px] bg-[#131313] hover:bg-neutral-800 text-white font-display font-bold text-sm px-6 py-3 transition-colors cursor-pointer"
                >
                  <span>📖 Leer Guía Completa</span>
                </button>

                <a
                  href="#estudio-gratuito"
                  onClick={() => solarSound.playTap()}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] rounded-[16px] bg-[#FCC02A] hover:bg-[#FFE082] border-2 border-[#131313] text-[#131313] font-display font-bold text-sm px-6 py-3 transition-colors"
                >
                  <span>💬 Pedir Asesoramiento</span>
                </a>
              </div>
            </div>

            {/* 3D Scroll-Tilted Cover Card */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div style={{ perspective: '1000px' }} className="w-full max-w-sm">
                <div
                  ref={coverCardRef}
                  className="rounded-[24px] bg-white border-[3px] border-[#131313] p-7 sm:p-8 shadow-2xl will-change-transform"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#0B6B45] pb-4 border-b border-neutral-200">
                    <span>Junta de Andalucía · Marco 2026</span>
                    <span>PVGIS</span>
                  </div>

                  <div className="py-8">
                    <span className="inline-block rounded-lg bg-[#FFF6D6] text-[#131313] px-2.5 py-1 text-[11px] font-bold mb-4">
                      Documento de referencia
                    </span>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl leading-tight text-[#131313] mb-4">
                      Guía para el fomento del autoconsumo en los municipios
                      andaluces
                    </h3>
                    <p className="text-xs text-[#525252] leading-relaxed">
                      Incluye criterios técnicos municipales, ordenanzas de IBI /
                      ICIO, registro IDAE PSE 2025-03854-E-001 y buenas
                      prácticas de conexión.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-200 flex items-center justify-between text-xs font-bold text-[#131313]">
                    <span>Edición Costa del Sol</span>
                    <span className="text-[#F2A900]">2026</span>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-xs font-bold text-[#131313] text-center">
                🔄 Actualizada para 2026 · Gratis y sin registro
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: Incentivos municipales */}
      <section className="bg-white text-[#131313] pt-18 pb-10 sm:pt-22 sm:pb-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <div className="rounded-[22px] bg-[#F7F8F9] border border-neutral-200 border-l-4 border-l-[#FDB813] p-6 sm:p-8">
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#131313] mb-3">
              Incentivos municipales: solo cuando sigan vigentes
            </h2>
            <p className="text-sm sm:text-base text-[#525252] leading-relaxed mb-4">
              Algunos ayuntamientos mantienen bonificaciones de IBI o ICIO para
              instalaciones solares. Cambian con frecuencia y dependen de la
              ordenanza municipal; comprobamos su vigencia para tu dirección
              antes de incluirlas en el estudio.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm">
              <button
                type="button"
                onClick={() => {
                  solarSound.playTap();
                  onOpenModal({ type: 'municipal' });
                }}
                className="font-bold text-[#0B6B45] hover:text-[#137D4D] underline underline-offset-4 cursor-pointer"
              >
                Consultar información municipal
              </button>
              <span className="text-neutral-400" aria-hidden="true">
                ·
              </span>
              <span className="text-[#525252]">
                Zonas habituales: Málaga, Marbella, Fuengirola, Mijas, Estepona y
                Sotogrande.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15: Por qué confiar en SolarEnergy.bio */}
      <section className="bg-white text-[#131313] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.1] text-center mb-10">
            Por qué confiar en SolarEnergy.bio
          </h2>

          <div className="trust-pillars-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_CARDS.map((card) => (
              <article
                key={card.title}
                className="trust-pillar-card rounded-[20px] bg-[#F7F8F9] border border-neutral-200 border-l-4 border-l-[#FDB813] p-6"
              >
                <h3 className="font-display font-bold text-lg text-[#131313] mb-2.5">
                  {card.title}
                </h3>
                <p className="text-sm text-[#525252] leading-relaxed">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 16: Datos solares en Málaga - PVGIS */}
      <section id="pvgis" className="bg-[#F7F8F9] text-[#131313] py-20 sm:py-26 border-y border-neutral-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs sm:text-sm font-bold text-[#0B6B45] mb-2">
              Sobre esta estimación (Fuente PVGIS) ⓘ
            </p>
            <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.4vw,2.65rem)] leading-[1.1]">
              Datos solares en Málaga – Radiación, ahorro y amortización
            </h2>
          </div>

          {/* Collapsible yellow toggles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            <div className="rounded-[18px] border border-[#FDB813] bg-[#FFF8E1] overflow-hidden">
              <button
                type="button"
                onClick={() => {
                  solarSound.playTap();
                  setQuickSummaryOpen((p) => !p);
                }}
                aria-expanded={quickSummaryOpen}
                className="w-full min-h-[50px] px-5 py-3 flex items-center justify-between gap-3 text-left text-sm font-bold text-[#131313] cursor-pointer"
              >
                <span>ⓘ Ver Resumen rápido (Málaga)</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    quickSummaryOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {quickSummaryOpen && (
                <div className="px-5 pb-4 pt-2 bg-white text-xs sm:text-sm text-[#525252] border-t border-[#FDB813]/30 leading-relaxed">
                  Málaga y la Costa del Sol registran más de 2.900 horas de sol
                  efectivas al año y una irradiación global óptima (~1.900–2.050
                  kWh/m² anuales en plano inclinado), logrando un rendimiento
                  específico ilustrativo en torno a 1.650 kWh por cada kWp
                  instalado sin sombras.
                </div>
              )}
            </div>

            <div className="rounded-[18px] border border-[#FDB813] bg-[#FFF8E1] overflow-hidden">
              <button
                type="button"
                onClick={() => {
                  solarSound.playTap();
                  setAssumptionsOpen((p) => !p);
                }}
                aria-expanded={assumptionsOpen}
                className="w-full min-h-[50px] px-5 py-3 flex items-center justify-between gap-3 text-left text-sm font-bold text-[#131313] cursor-pointer"
              >
                <span>Ver Supuestos del cálculo (ilustrativo)</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    assumptionsOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {assumptionsOpen && (
                <div className="px-5 pb-4 pt-2 bg-white text-xs sm:text-sm text-[#525252] border-t border-[#FDB813]/30 leading-relaxed">
                  Módulos de 600 Wp orientados a sur (30° de inclinación), pérdidas
                  globales del sistema del 14% según PVGIS-SARAH2, cubierta
                  residencial accesible y montaje estándar con legalización CIE.
                </div>
              )}
            </div>
          </div>

          {/* Profitability Scenarios Table */}
          <div className="rounded-[22px] bg-white border border-neutral-200 overflow-hidden shadow-xs">
            <div className="px-6 py-4 border-b border-neutral-200">
              <h3 className="font-display font-bold text-base sm:text-lg text-[#131313]">
                Escenarios de rentabilidad (ejemplo ilustrativo)
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#FDB813] text-[#131313]">
                    <th className="py-3.5 px-6 text-xs sm:text-sm font-display font-bold">
                      Nº placas (600W)
                    </th>
                    <th className="py-3.5 px-6 text-xs sm:text-sm font-display font-bold">
                      Producción anual ilustrativa
                    </th>
                    <th className="py-3.5 px-6 text-xs sm:text-sm font-display font-bold">
                      Inversión aprox.*
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-sm">
                  {PVGIS_SCENARIOS.map((row) => (
                    <tr key={row.panels} className="hover:bg-[#F7F8F9]">
                      <td className="py-4 px-6 font-bold text-[#131313]">
                        {row.panels}
                      </td>
                      <td className="py-4 px-6 font-semibold text-[#0B6B45] tabular-nums">
                        {row.production}
                      </td>
                      <td className="py-4 px-6 font-bold text-[#131313] tabular-nums">
                        {row.investment}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Reference links */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#0B6B45]">
            <button
              type="button"
              onClick={() => {
                solarSound.playTap();
                onOpenModal({ type: 'pvgis-notes' });
              }}
              className="hover:text-[#137D4D] underline underline-offset-4 cursor-pointer"
            >
              Ver notas sobre el cálculo (*)
            </button>
            <button
              type="button"
              onClick={() => {
                solarSound.playTap();
                onOpenModal({ type: 'glossary' });
              }}
              className="hover:text-[#137D4D] underline underline-offset-4 cursor-pointer"
            >
              ? ¿Qué significan estos términos? (Glosario)
            </button>
            <button
              type="button"
              onClick={() => {
                solarSound.playTap();
                onOpenModal({ type: 'methodology' });
              }}
              className="hover:text-[#137D4D] underline underline-offset-4 cursor-pointer"
            >
              ▶ Ver metodología y fuentes oficiales
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
