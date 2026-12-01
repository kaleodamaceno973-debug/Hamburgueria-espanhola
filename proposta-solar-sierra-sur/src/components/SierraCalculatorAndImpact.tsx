import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Compass,
  MessageCircle,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import {
  CALC_MODES,
  SIERRA_TIMELINE_STEPS,
  buildSierraWhatsApp,
  type CalcMode,
} from '../data/sierraSurData';
import { solarSound } from '../lib/sound';

interface SierraCalculatorAndImpactProps {
  onSelectProposal: (summary: string) => void;
  onNavigate: (selector: string) => void;
}

function RollingNumber({
  value,
  decimals = 0,
  suffix = '',
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(value);
  const currentRef = useRef(value);

  useEffect(() => {
    const startVal = currentRef.current;
    const diff = value - startVal;
    if (Math.abs(diff) < 0.01) {
      setDisplay(value);
      currentRef.current = value;
      return;
    }

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setDisplay(value);
      currentRef.current = value;
      return;
    }

    const startTime = performance.now();
    const duration = 360;
    let raf = 0;

    const frame = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = startVal + diff * eased;
      currentRef.current = next;
      setDisplay(next);
      if (t < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        currentRef.current = value;
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals).replace('.', ',')
      : Math.round(display).toLocaleString('es-ES');

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function SierraCalculatorAndImpact({
  onSelectProposal,
  onNavigate,
}: SierraCalculatorAndImpactProps) {
  const [modeId, setModeId] = useState<CalcMode>('autoconsumo');
  const activeMode = useMemo(
    () => CALC_MODES.find((m) => m.id === modeId) ?? CALC_MODES[0],
    [modeId]
  );
  const [sliderVal, setSliderVal] = useState<number>(CALC_MODES[0].defaultVal);

  const handleModeSwitch = (id: CalcMode) => {
    solarSound.playTap();
    setModeId(id);
    const nextMode = CALC_MODES.find((m) => m.id === id);
    if (nextMode) setSliderVal(nextMode.defaultVal);
  };

  const results = useMemo(() => {
    if (modeId === 'autoconsumo') {
      const kwp = Math.max(2.2, +(sliderVal * 0.032).toFixed(1));
      const panels = Math.max(4, Math.ceil((kwp * 1000) / 550));
      const annualSavings = Math.round(sliderVal * 12 * 0.72);
      const payback = +((kwp * 1150) / Math.max(450, annualSavings)).toFixed(1);
      const tenYearWithSolar = Math.round(sliderVal * 12 * 10 * 0.28 + kwp * 1150);
      const tenYearWithout = Math.round(sliderVal * 12 * 10 * 1.15);
      return {
        kwp,
        panels,
        annualSavings,
        payback,
        solarPct: Math.min(82, Math.max(28, Math.round((tenYearWithSolar / tenYearWithout) * 100))),
        extraLabel: 'Compensación de excedentes',
        extraValue: 'Activa',
      };
    }

    if (modeId === 'bombeo') {
      const kwp = Math.max(2.8, +(sliderVal * 0.736 * 1.45).toFixed(1));
      const panels = Math.max(6, Math.ceil((kwp * 1000) / 550));
      const annualSavings = Math.round(sliderVal * 340);
      const payback = +((kwp * 1250) / Math.max(700, annualSavings)).toFixed(1);
      const tenYearWithSolar = Math.round(kwp * 1250);
      const tenYearWithout = Math.round(annualSavings * 10);
      return {
        kwp,
        panels,
        annualSavings,
        payback,
        solarPct: Math.min(72, Math.max(22, Math.round((tenYearWithSolar / tenYearWithout) * 100))),
        extraLabel: 'Profundidad máxima',
        extraValue: 'Hasta 250 m',
      };
    }

    const kwp = Math.max(2.4, +(sliderVal * 0.42).toFixed(1));
    const panels = Math.max(4, Math.ceil((kwp * 1000) / 550));
    const batteryKwh = Math.round(sliderVal * 1.6);
    const annualSavings = Math.round(sliderVal * 215);
    const payback = +(
      (kwp * 1100 + batteryKwh * 320) /
      Math.max(600, annualSavings * 1.35)
    ).toFixed(1);
    return {
      kwp,
      panels,
      annualSavings,
      payback,
      solarPct: 31,
      extraLabel: 'Acumulación recomendada',
      extraValue: `${batteryKwh} kWh`,
    };
  }, [modeId, sliderVal]);

  const activeIdx = CALC_MODES.findIndex((m) => m.id === modeId);

  const proposalSummary = useMemo(
    () =>
      `Estudio orientativo (${activeMode.label}): ${sliderVal} ${activeMode.unit} · Potencia estimada ${results.kwp} kWp (${results.panels} placas Clase A) · Ahorro estimado ${results.annualSavings} €/año · Amortización aprox. ${results.payback} años.`,
    [activeMode, sliderVal, results]
  );

  // Entradas gestionadas por el motor global de ScrollTrigger en App.tsx (con once: true)

  const TIMELINE_ICONS = [Compass, Sun, ShieldCheck];

  return (
    <>
      {/* 7. Calculadora interactiva de ahorro */}
      <section
        id="calculadora"
        data-curtain="true"
        className="relative z-50 py-20 sm:py-24 bg-[#FAF9F5] border-t border-stone-200 rounded-t-[32px] shadow-[0_-20px_50px_rgba(0,0,0,0.3)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="reveal-fade inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>Simulador energético Solar Sierra Sur</span>
            </div>
            <div className="mt-2 overflow-hidden">
              <h2 className="reveal-title-line font-display font-extrabold text-3xl sm:text-5xl text-[#16261C] leading-tight">
                Calcula la instalación y el ahorro para tu caso
              </h2>
            </div>
          </div>

          <div className="reveal-fade mt-10 rounded-3xl bg-white border border-stone-200 shadow-xl p-6 sm:p-10">
            {/* Selector de 3 modos con indicador deslizante ámbar */}
            <div className="relative grid grid-cols-1 sm:grid-cols-3 rounded-2xl bg-[#FAF9F5] p-1.5 border border-stone-200">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-1.5 bottom-1.5 left-1.5 rounded-xl bg-[#F59E0B] shadow-sm transition-transform duration-300 ease-out"
                style={{
                  width: 'calc((100% - 12px) / 3)',
                  transform: `translateX(${activeIdx * 100}%)`,
                }}
              />
              {CALC_MODES.map((m) => {
                const isSelected = m.id === modeId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleModeSwitch(m.id)}
                    className={`relative z-10 rounded-xl px-4 py-3 text-sm font-bold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#F59E0B] sm:bg-transparent text-[#0E1712]'
                        : 'text-[#4A554E] hover:text-[#16261C]'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Control deslizante + gráfico de amortización */}
              <div className="lg:col-span-6 space-y-6">
                <div className="rounded-2xl bg-[#FAF9F5] border border-stone-200 p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <label
                      htmlFor="sierra-calc-range"
                      className="text-sm font-bold text-[#16261C]"
                    >
                      {activeMode.sliderLabel}
                    </label>
                    <span className="font-display font-extrabold text-3xl text-[#D97706] tabular-nums">
                      {sliderVal} <span className="text-base text-[#16261C]">{activeMode.unit}</span>
                    </span>
                  </div>

                  <input
                    id="sierra-calc-range"
                    type="range"
                    min={activeMode.min}
                    max={activeMode.max}
                    step={activeMode.step}
                    value={sliderVal}
                    onChange={(e) => setSliderVal(Number(e.target.value))}
                    className="mt-5 w-full accent-[#F59E0B] h-2.5 rounded-lg cursor-pointer"
                  />

                  <div className="mt-2 flex justify-between text-xs font-medium text-stone-500 tabular-nums">
                    <span>
                      {activeMode.min} {activeMode.unit}
                    </span>
                    <span>
                      {activeMode.max} {activeMode.unit}
                    </span>
                  </div>

                  <p className="mt-4 text-xs text-[#4A554E] leading-relaxed">
                    {activeMode.helper}
                  </p>
                </div>

                {/* Gráfico de barras comparativo a 10 años */}
                <div className="rounded-2xl bg-[#16261C] text-white p-6 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F59E0B]">
                    Comparativa de gasto energético (10 años)
                  </p>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs text-stone-300 mb-1">
                        <span>Sin instalación solar (red o gasóleo)</span>
                        <span className="font-bold">100 % gasto</span>
                      </div>
                      <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full w-full rounded-full bg-stone-500" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-amber-200 mb-1">
                        <span>Con Solar Sierra Sur (inversión + mínimo término fijo)</span>
                        <span className="font-bold tabular-nums">{results.solarPct} %</span>
                      </div>
                      <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#F59E0B] transition-all duration-500"
                          style={{ width: `${results.solarPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Resultados numéricos + Botón enviar estudio por WhatsApp */}
              <div className="lg:col-span-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#FAF9F5] border border-stone-200 p-5">
                    <p className="text-xs font-semibold text-[#4A554E]">
                      Potencia fotovoltaica
                    </p>
                    <p className="mt-1 font-display font-extrabold text-3xl text-[#16261C]">
                      <RollingNumber value={results.kwp} decimals={1} suffix=" kWp" />
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FAF9F5] border border-stone-200 p-5">
                    <p className="text-xs font-semibold text-[#4A554E]">
                      Paneles Clase A (550 W)
                    </p>
                    <p className="mt-1 font-display font-extrabold text-3xl text-[#16261C]">
                      <RollingNumber value={results.panels} suffix=" uds." />
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#16261C] text-white p-5">
                    <p className="text-xs font-semibold text-stone-300">
                      Ahorro anual estimado
                    </p>
                    <p className="mt-1 font-display font-extrabold text-3xl text-[#F59E0B]">
                      <RollingNumber value={results.annualSavings} suffix=" €" />
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FAF9F5] border border-stone-200 p-5">
                    <p className="text-xs font-semibold text-[#4A554E]">
                      Amortización estimada
                    </p>
                    <p className="mt-1 font-display font-extrabold text-3xl text-[#16261C]">
                      <RollingNumber value={results.payback} decimals={1} suffix=" años" />
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
                  <span className="font-semibold text-[#16261C]">
                    {results.extraLabel}
                  </span>
                  <span className="font-bold text-[#D97706]">{results.extraValue}</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildSierraWhatsApp(
                      `Hola Solar Sierra Sur, me gustaría validar mi ${proposalSummary}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => solarSound.playTap()}
                    className="btn-amber-sheen flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0E1712] font-bold text-sm px-5 py-3.5 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Enviar este estudio por WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      solarSound.playTap();
                      onSelectProposal(proposalSummary);
                      onNavigate('#contacto');
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-[#16261C] font-semibold text-sm px-5 py-3.5 cursor-pointer"
                  >
                    <span>Pasar al formulario</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="text-xs text-[#4A554E]">
                  * Estimación orientativa basada en la irradiación de la Sierra Sur de Jaén. Solicita presupuesto técnico cerrado sin compromiso.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Banda de cifras / trayectoria en verde oscuro film-grain */}
      <section
        id="impacto"
        data-curtain="true"
        className="relative z-[55] bg-[#0E1712] text-white py-20 sm:py-24 film-grain overflow-hidden rounded-t-[32px] shadow-[0_-20px_50px_rgba(0,0,0,0.35)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="reveal-stagger-card rounded-3xl bg-[#16261C] border border-white/10 p-7">
              <p className="font-display font-extrabold text-4xl sm:text-5xl text-[#F59E0B] tabular-nums">
                +<span data-counter-target="18">18</span> años
              </p>
              <p className="mt-2 font-display font-bold text-lg text-white">
                Innovando en Alcalá la Real
              </p>
              <p className="mt-1.5 text-sm text-stone-300">
                Trayectoria consolidada acompañando a agricultores, hogares y empresas de la comarca.
              </p>
            </div>

            <div className="reveal-stagger-card rounded-3xl bg-[#16261C] border border-white/10 p-7">
              <p className="font-display font-extrabold text-4xl sm:text-5xl text-[#F59E0B] tabular-nums">
                <span data-counter-target="250">250</span> m
              </p>
              <p className="mt-2 font-display font-bold text-lg text-white">
                Profundidad de bombeo
              </p>
              <p className="mt-1.5 text-sm text-stone-300">
                Ingeniería solar dimensionada para pozos profundos de olivar sin gasóleo.
              </p>
            </div>

            <div className="reveal-stagger-card rounded-3xl bg-[#16261C] border border-white/10 p-7">
              <p className="font-display font-extrabold text-4xl sm:text-5xl text-[#F59E0B]">
                Clase A
              </p>
              <p className="mt-2 font-display font-bold text-lg text-white">
                Placas fotovoltaicas
              </p>
              <p className="mt-1.5 text-sm text-stone-300">
                Módulos seleccionados para soportar el calor estival de Jaén, Córdoba y Granada.
              </p>
            </div>

            <div className="reveal-stagger-card rounded-3xl bg-[#16261C] border border-white/10 p-7">
              <p className="font-display font-extrabold text-4xl sm:text-5xl text-[#F59E0B] tabular-nums">
                0 %
              </p>
              <p className="mt-2 font-display font-bold text-lg text-white">
                Intereses disponibles
              </p>
              <p className="mt-1.5 text-sm text-stone-300">
                Financiación sin intereses pensada para que la energía del sol trabaje desde el día uno.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Línea de tiempo vertical "Cómo trabajamos" */}
      <section
        id="como-trabajamos"
        data-curtain="true"
        className="relative z-[60] py-20 sm:py-24 bg-white border-t border-stone-200 rounded-t-[32px] shadow-[0_-20px_50px_rgba(0,0,0,0.3)]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="reveal-fade text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
              Método de trabajo
            </p>
            <div className="mt-2 overflow-hidden">
              <h2 className="reveal-title-line font-display font-extrabold text-3xl sm:text-4xl text-[#16261C]">
                Del estudio en finca o tejado al primer kilovatio solar
              </h2>
            </div>
          </div>

          <div className="relative mt-12 pl-6 sm:pl-10 border-l-2 border-amber-400 space-y-8">
            {SIERRA_TIMELINE_STEPS.map((st, idx) => {
              const Icon = TIMELINE_ICONS[idx % TIMELINE_ICONS.length];
              return (
                <div
                  key={st.num}
                  className="reveal-stagger-card relative rounded-3xl bg-[#FAF9F5] border border-stone-200 p-6 sm:p-8 shadow-sm"
                >
                  <span className="absolute -left-[39px] sm:-left-[55px] top-7 w-7 h-7 rounded-full bg-[#F59E0B] border-4 border-white shadow flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-[#0E1712]" />
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#16261C] text-[#F59E0B] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#D97706] tabular-nums">
                        Paso {st.num}
                      </span>
                      <h3 className="font-display font-extrabold text-xl text-[#16261C]">
                        {st.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3 text-sm sm:text-base text-[#4A554E] leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
