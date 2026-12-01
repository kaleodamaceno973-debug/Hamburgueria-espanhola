import { useMemo, useState } from 'react';
import { ArrowRight, BatteryCharging, Droplets, Factory, Home } from 'lucide-react';
import {
  CALCULATOR_MODES,
  type CalculatorMode,
} from '../data/unsolData';
import { solarSound } from '../lib/sound';

interface UnsolCalculatorProps {
  onSelectProposal: (summary: string) => void;
}

const MODE_ICONS: Record<CalculatorMode, typeof Home> = {
  autoconsumo: Home,
  aislada: BatteryCharging,
  bombeo: Droplets,
  empresa: Factory,
};

export function UnsolCalculator({ onSelectProposal }: UnsolCalculatorProps) {
  const [mode, setMode] = useState<CalculatorMode>('autoconsumo');
  const currentPreset = useMemo(
    () => CALCULATOR_MODES.find((m) => m.id === mode) ?? CALCULATOR_MODES[0],
    [mode]
  );
  const [value, setValue] = useState<number>(currentPreset.defaultValue);
  const [withBattery, setWithBattery] = useState<boolean>(false);

  const handleModeChange = (nextMode: CalculatorMode) => {
    solarSound.playTap();
    const preset = CALCULATOR_MODES.find((m) => m.id === nextMode);
    setMode(nextMode);
    if (preset) {
      setValue(preset.defaultValue);
      setWithBattery(nextMode === 'aislada');
    }
  };

  const results = useMemo(() => {
    if (mode === 'autoconsumo') {
      const kWp = Math.max(2.5, Math.min(12, Number(((value / 130) * 4.5).toFixed(1))));
      const panels = Math.max(5, Math.round((kWp * 1000) / 550));
      const annualKwh = Math.round(kWp * 1780);
      const savingsPct = withBattery ? 0.78 : 0.6;
      const annualSavings = Math.round(value * 12 * savingsPct);
      return {
        primaryLabel: 'Potencia recomendada',
        primaryValue: `${kWp} kWp`,
        secondaryMetricLabel: 'Módulos 550 W',
        secondaryMetricValue: `${panels} placas`,
        thirdMetricLabel: 'Generación estimada (Cádiz)',
        thirdMetricValue: `${annualKwh.toLocaleString('es-ES')} kWh/año`,
        highlightLabel: withBattery
          ? 'Ahorro estimado con batería híbrida'
          : 'Ahorro estimado en factura eléctrica',
        highlightValue: `${annualSavings.toLocaleString('es-ES')} €/año`,
      };
    }

    if (mode === 'aislada') {
      const kWp = Number(((value / 14) * 5.5).toFixed(1));
      const panels = Math.max(6, Math.round((kWp * 1000) / 550));
      const batteryKwh = Math.max(10, Math.round(value * 1.45));
      return {
        primaryLabel: 'Campo fotovoltaico sugerido',
        primaryValue: `${kWp} kWp`,
        secondaryMetricLabel: 'Módulos 550 W',
        secondaryMetricValue: `${panels} placas`,
        thirdMetricLabel: 'Acumulación litio recomendada',
        thirdMetricValue: `${batteryKwh} kWh útiles`,
        highlightLabel: 'Autonomía estimada en vivienda aislada',
        highlightValue: '365 días · Sin factura de red',
      };
    }

    if (mode === 'bombeo') {
      const kWp = Number((value * 1.25).toFixed(1));
      const panels = Math.max(4, Math.round((kWp * 1000) / 550));
      const dailyHours = '6 - 8 h/día';
      const dieselSaved = Math.round(value * 580);
      return {
        primaryLabel: 'Campo solar para variador',
        primaryValue: `${kWp} kWp`,
        secondaryMetricLabel: 'Módulos 550 W',
        secondaryMetricValue: `${panels} placas`,
        thirdMetricLabel: 'Ventana diaria de bombeo',
        thirdMetricValue: dailyHours,
        highlightLabel: 'Ahorro anual frente a grupo diésel / red',
        highlightValue: `${dieselSaved.toLocaleString('es-ES')} €/año`,
      };
    }

    const kWp = Number(Math.max(10, (value / 1000) * 18).toFixed(1));
    const panels = Math.round((kWp * 1000) / 580);
    const annualKwh = Math.round(kWp * 1790);
    const annualSavings = Math.round(value * 12 * 0.56);
    return {
      primaryLabel: 'Potencia industrial estimada',
      primaryValue: `${kWp} kWp`,
      secondaryMetricLabel: 'Módulos industriales 580 W',
      secondaryMetricValue: `${panels} placas`,
      thirdMetricLabel: 'Producción diurna directa',
      thirdMetricValue: `${annualKwh.toLocaleString('es-ES')} kWh/año`,
      highlightLabel: 'Reducción estimada de gasto eléctrico',
      highlightValue: `${annualSavings.toLocaleString('es-ES')} €/año`,
    };
  }, [mode, value, withBattery]);

  const handleRequestStudy = () => {
    solarSound.playSuccess();
    const batteryNote =
      mode === 'autoconsumo'
        ? withBattery
          ? ' (con opción de batería)'
          : ' (sin batería por ahora)'
        : '';
    onSelectProposal(
      `Hola Unsol Gestión, he usado la calculadora orientativa para "${currentPreset.label}" (${value} ${currentPreset.unit}${batteryNote} -> ref. ${results.primaryValue} / ${results.secondaryMetricValue}). Me gustaría un estudio técnico personalizado.`
    );
    const contact = document.querySelector('#contacto');
    if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="calculadora"
      className="py-20 sm:py-24 bg-[#0F172A] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F5B041]">
              Dimensionamiento orientativo
            </p>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-white">
              Calcula la potencia solar que necesita tu proyecto
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Estimación preliminar calculada con la radiación media de Algeciras y la provincia de Cádiz. El estudio definitivo lo realiza nuestro equipo tras revisar tu caso.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-[#131C2B] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                1. Tipo de instalación
              </p>
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CALCULATOR_MODES.map((item) => {
                  const Icon = MODE_ICONS[item.id];
                  const active = item.id === mode;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleModeChange(item.id)}
                      className={`flex flex-col items-start gap-2 rounded-xl px-3.5 py-3 text-left border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#E58E26] border-[#E58E26] text-[#0F172A]'
                          : 'bg-[#0F172A] border-white/10 text-slate-200 hover:border-white/25'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 ${active ? 'text-[#0F172A]' : 'text-[#F5B041]'}`}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-bold leading-snug">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8">
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="unsol-calc-range"
                    className="text-sm font-semibold text-white"
                  >
                    {currentPreset.inputLabel}
                  </label>
                  <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5B041] tabular-nums">
                    {value.toLocaleString('es-ES')} {currentPreset.unit}
                  </span>
                </div>

                <input
                  id="unsol-calc-range"
                  type="range"
                  min={currentPreset.min}
                  max={currentPreset.max}
                  step={currentPreset.step}
                  value={value}
                  onChange={(e) => setValue(Number(e.target.value))}
                  className="mt-4 w-full accent-[#E58E26] cursor-pointer h-2 bg-slate-800 rounded-lg"
                />

                <div className="mt-2 flex justify-between text-xs text-slate-400 tabular-nums">
                  <span>
                    {currentPreset.min} {currentPreset.unit}
                  </span>
                  <span>
                    {currentPreset.max} {currentPreset.unit}
                  </span>
                </div>

                <p className="mt-3 text-sm text-slate-300">{currentPreset.helper}</p>
              </div>

              {mode === 'autoconsumo' && (
                <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      ¿Incluir batería para consumo nocturno?
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Aumenta la cuota de autoconsumo hasta cerca del 80 %.
                    </p>
                  </div>
                  <div className="inline-flex rounded-xl bg-[#0F172A] p-1 border border-white/10">
                    <button
                      type="button"
                      onClick={() => {
                        solarSound.playTap();
                        setWithBattery(false);
                      }}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        !withBattery
                          ? 'bg-white text-[#0F172A]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Sin batería
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        solarSound.playTap();
                        setWithBattery(true);
                      }}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        withBattery
                          ? 'bg-[#E58E26] text-[#0F172A]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Con batería
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white text-[#0F172A] p-6 sm:p-8 flex flex-col justify-between shadow-unsol-card">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E58E26]">
                Resultado orientativo
              </p>
              <div className="mt-4 pb-5 border-b border-slate-200">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  {results.primaryLabel}
                </p>
                <p className="mt-1 font-display font-extrabold text-4xl text-[#0F172A] tabular-nums">
                  {results.primaryValue}
                </p>
              </div>

              <dl className="mt-5 space-y-3.5">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <dt className="text-[#475569]">{results.secondaryMetricLabel}</dt>
                  <dd className="font-bold text-[#0F172A] tabular-nums">
                    {results.secondaryMetricValue}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 text-sm">
                  <dt className="text-[#475569]">{results.thirdMetricLabel}</dt>
                  <dd className="font-bold text-[#0F172A] tabular-nums">
                    {results.thirdMetricValue}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 rounded-xl bg-[#FEF5E7] border border-[#E58E26]/30 p-4">
                <p className="text-xs font-semibold text-[#475569]">
                  {results.highlightLabel}
                </p>
                <p className="mt-1 font-display font-extrabold text-2xl text-[#0F172A] tabular-nums">
                  {results.highlightValue}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleRequestStudy}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-sans font-bold text-sm px-5 py-3.5 transition-colors cursor-pointer"
              >
                <span>Solicitar estudio con estos datos</span>
                <ArrowRight className="w-4 h-4 text-[#F5B041]" aria-hidden="true" />
              </button>
              <p className="mt-2.5 text-[11px] text-[#475569] text-center">
                Cálculo orientativo sujeto a visita técnica y análisis de factura real.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
