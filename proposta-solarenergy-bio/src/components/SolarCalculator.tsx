import { useMemo, useState } from 'react';
import { Lock } from 'lucide-react';
import {
  BATTERY_OPTIONS,
  DWELLING_PRESETS,
  UI_TRANSLATIONS,
  type LanguageCode,
} from '../data/solarBioData';
import { solarSound } from '../lib/sound';

export interface CalculatorTransferData {
  powerKw: number;
  dwellingLabel: string;
  batteryLabel: string;
  estimatedKwhYear: number;
  panelsCount: number;
  priceRange: string;
}

interface SolarCalculatorProps {
  lang: LanguageCode;
  onUnlockQuote: (data: CalculatorTransferData) => void;
}

export function SolarCalculator({ lang, onUnlockQuote }: SolarCalculatorProps) {
  const [inputMode, setInputMode] = useState<'kw' | 'dwelling'>('kw');
  const [powerKw, setPowerKw] = useState<number>(4.6);
  const [selectedDwelling, setSelectedDwelling] = useState(DWELLING_PRESETS[1]);
  const [selectedBatteryId, setSelectedBatteryId] = useState('none');

  const copy = UI_TRANSLATIONS[lang];

  const activePower = inputMode === 'kw' ? powerKw : selectedDwelling.kw;
  const activeBattery =
    BATTERY_OPTIONS.find((b) => b.id === selectedBatteryId) ??
    BATTERY_OPTIONS[0];

  const result = useMemo(() => {
    // PVGIS Costa del Sol yield approximation (~1.650 kWh/kWp/año) + panel 600W
    const panels = Math.max(4, Math.min(40, Math.round((activePower * 1.15) / 0.6)));
    const installedKwp = panels * 0.6;
    const annualKwh = Math.round(installedKwp * 1650);
    const baseInstallPrice = Math.round(panels * 590 + 1350);
    const totalPrice = baseInstallPrice + activeBattery.cashExtra;
    const annualValue = Math.round(
      annualKwh * (activeBattery.kwh > 0 ? 0.22 : 0.185)
    );
    const paybackYears = (totalPrice / Math.max(annualValue, 1)).toFixed(1);
    const monthlyFinance = Math.round(totalPrice / 108);

    return {
      panels,
      annualKwh,
      totalPrice,
      annualValue,
      paybackYears,
      monthlyFinance,
    };
  }, [activePower, activeBattery]);

  const handleUnlock = () => {
    solarSound.playSuccess();
    onUnlockQuote({
      powerKw: activePower,
      dwellingLabel:
        inputMode === 'kw'
          ? `Potencia contratada ${activePower.toFixed(1)} kW`
          : `${selectedDwelling.label} (~${selectedDwelling.kw} kW)`,
      batteryLabel: `${activeBattery.label} (${activeBattery.sublabel})`,
      estimatedKwhYear: result.annualKwh,
      panelsCount: result.panels,
      priceRange: `~${result.totalPrice.toLocaleString('es-ES')} €`,
    });

    const el = document.getElementById('estudio-gratuito');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="calculadora"
      className="bg-[#F7F8F9] text-[#131313] py-20 sm:py-28 border-y border-neutral-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm sm:text-base font-bold text-[#F2A900] mb-2">
            La hacemos en 1 día
          </p>
          <h2 className="font-display font-extrabold text-[clamp(1.85rem,3.6vw,2.85rem)] leading-[1.1] text-[#131313]">
            Diseña tu instalación en el acto
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Column */}
          <div className="lg:col-span-7 rounded-[24px] bg-white border border-neutral-200 p-6 sm:p-8 shadow-card-soft flex flex-col justify-between gap-7">
            {/* A & B toggle */}
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 rounded-[16px] bg-[#F7F8F9] border border-neutral-200 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    solarSound.playTap();
                    setInputMode('kw');
                  }}
                  className={`min-h-[44px] rounded-[12px] px-3 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    inputMode === 'kw'
                      ? 'bg-[#131313] text-[#FDB813]'
                      : 'text-[#525252] hover:text-[#131313]'
                  }`}
                >
                  A) Potencia contratada (kW)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    solarSound.playTap();
                    setInputMode('dwelling');
                  }}
                  className={`min-h-[44px] rounded-[12px] px-3 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    inputMode === 'dwelling'
                      ? 'bg-[#131313] text-[#FDB813]'
                      : 'text-[#525252] hover:text-[#131313]'
                  }`}
                >
                  B) O tipo de vivienda
                </button>
              </div>

              {inputMode === 'kw' ? (
                <div>
                  <div className="flex items-end justify-between gap-4 mb-3">
                    <label
                      htmlFor="calc-power-input"
                      className="text-sm font-semibold text-[#131313]"
                    >
                      Potencia contratada (kW), ej. 4.6
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        id="calc-power-input"
                        type="number"
                        step="0.1"
                        min={2.3}
                        max={30}
                        value={powerKw}
                        onChange={(e) => {
                          const v = parseFloat(e.target.value);
                          if (!Number.isNaN(v)) {
                            setPowerKw(Math.min(30, Math.max(2.3, v)));
                          }
                        }}
                        className="w-24 min-h-[44px] rounded-[12px] border border-neutral-300 bg-[#F7F8F9] px-3 text-right font-display font-bold text-lg tabular-nums text-[#131313] focus-visible:outline-2 focus-visible:outline-[#FDB813]"
                      />
                      <span className="text-sm font-semibold text-[#525252]">
                        kW
                      </span>
                    </div>
                  </div>
                  <input
                    type="range"
                    aria-label="Selector de potencia contratada en kW"
                    min={2.3}
                    max={20}
                    step={0.1}
                    value={Math.min(20, powerKw)}
                    onChange={(e) => setPowerKw(parseFloat(e.target.value))}
                    className="w-full h-2.5 rounded-full appearance-none bg-neutral-200 accent-[#FDB813] cursor-pointer"
                  />
                  <div className="mt-2 flex justify-between text-xs text-[#525252] tabular-nums">
                    <span>2,3 kW</span>
                    <span>4,6 kW</span>
                    <span>9,2 kW</span>
                    <span>20 kW</span>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-semibold text-[#131313] mb-3">
                    Si no sabes tu potencia, elige tu tipo de inmueble:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {DWELLING_PRESETS.map((item) => {
                      const active = selectedDwelling.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            solarSound.playTap();
                            setSelectedDwelling(item);
                          }}
                          className={`min-h-[48px] rounded-[16px] border px-3 py-2 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#131313] bg-[#131313] text-white'
                              : 'border-neutral-200 bg-[#F7F8F9] text-[#131313] hover:border-[#FDB813]'
                          }`}
                        >
                          <span className="block text-xs font-bold">
                            {item.label}
                          </span>
                          <span
                            className={`text-[11px] tabular-nums ${
                              active ? 'text-[#FDB813]' : 'text-[#525252]'
                            }`}
                          >
                            ~{item.kw} kW ref.
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* C) Battery optional */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-sm font-semibold text-[#131313]">
                  C) Batería opcional
                </span>
                <span className="text-xs font-medium text-[#525252]">
                  *Cylex LFP Premium
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {BATTERY_OPTIONS.map((bat) => {
                  const active = selectedBatteryId === bat.id;
                  return (
                    <button
                      key={bat.id}
                      type="button"
                      onClick={() => {
                        solarSound.playTap();
                        setSelectedBatteryId(bat.id);
                      }}
                      className={`min-h-[70px] rounded-[16px] border p-3 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#FDB813] bg-[#FFF8E1] ring-2 ring-[#FDB813]/40'
                          : 'border-neutral-200 bg-[#F7F8F9] hover:border-[#FDB813]/60'
                      }`}
                    >
                      <span className="block font-display font-bold text-sm text-[#131313]">
                        {bat.label}
                      </span>
                      <span className="block text-xs font-semibold text-[#0B6B45] mt-0.5 tabular-nums">
                        {bat.sublabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* White Output Card */}
          <div className="lg:col-span-5 rounded-[24px] bg-white border border-neutral-200 p-6 sm:p-8 shadow-card-soft flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#525252] mb-4">
                Preestudio instantáneo
              </p>

              <div className="grid grid-cols-2 gap-4 pb-6 border-b border-neutral-200">
                <div className="rounded-[18px] bg-[#F7F8F9] p-4">
                  <span className="block text-xs text-[#525252] mb-1">
                    Energía anual estimada
                  </span>
                  <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#FDB813] tabular-nums">
                    {result.annualKwh.toLocaleString('es-ES')}
                  </span>
                  <span className="block text-xs font-semibold text-[#131313]">
                    kWh/año
                  </span>
                </div>

                <div className="rounded-[18px] bg-[#F7F8F9] p-4">
                  <span className="block text-xs text-[#525252] mb-1">
                    Nº paneles recomendados
                  </span>
                  <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#131313] tabular-nums">
                    {result.panels}
                  </span>
                  <span className="block text-xs font-semibold text-[#525252]">
                    placas de 600W
                  </span>
                </div>
              </div>

              {/* Locked blurred financials */}
              <div className="relative mt-6 rounded-[18px] border border-neutral-200 bg-[#F7F8F9] p-5 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="grid grid-cols-2 gap-4 select-none blur-[5px] opacity-60 pointer-events-none"
                >
                  <div>
                    <span className="block text-[11px] text-[#525252]">
                      Precio instalación est.
                    </span>
                    <span className="font-display font-bold text-lg tabular-nums">
                      {result.totalPrice.toLocaleString('es-ES')} €
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#525252]">
                      Valor energía anual
                    </span>
                    <span className="font-display font-bold text-lg tabular-nums">
                      {result.annualValue.toLocaleString('es-ES')} €/año
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#525252]">
                      Amortización
                    </span>
                    <span className="font-display font-bold text-lg tabular-nums">
                      {result.paybackYears} años
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#525252]">
                      Financiación (10 años)
                    </span>
                    <span className="font-display font-bold text-lg tabular-nums">
                      {result.monthlyFinance} €/mes
                    </span>
                  </div>
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/55 backdrop-blur-[2px] p-4 text-center">
                  <div className="h-10 w-10 rounded-full bg-[#131313] text-[#FDB813] flex items-center justify-center mb-2">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-bold text-[#131313] max-w-[230px]">
                    Desbloquea precio estimado, amortización y cuota a 10 años
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleUnlock}
                className="solar-calc-cta w-full min-h-[54px] rounded-[18px] text-white font-display font-extrabold text-sm sm:text-base px-5 py-3.5 shadow-sm transition-all duration-150 active:scale-[0.99] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#131313]"
              >
                {copy.calcCta}
              </button>
              <p className="mt-2.5 text-[11px] text-[#525252] text-center">
                *Oferta orientativa válida por 15 días
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
