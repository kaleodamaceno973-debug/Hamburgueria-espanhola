import { useState } from 'react';
import { Leaf, Sun, Clock, Banknote } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

export interface CalculatorPrefill {
  bill: number;
  propertyType: 'Vivienda' | 'Empresa';
  annualSavings: number;
  recommendedKwp: number;
}

interface SavingsCalculatorProps {
  onApplyToContact: (data: CalculatorPrefill) => void;
}

export function SavingsCalculator({ onApplyToContact }: SavingsCalculatorProps) {
  const [monthlyBill, setMonthlyBill] = useState(140);
  const [propertyType, setPropertyType] = useState<'Vivienda' | 'Empresa'>(
    'Vivienda'
  );

  // Realistic Andalusia photovoltaic estimates
  const savingRatio = propertyType === 'Vivienda' ? 0.72 : 0.68;
  const annualSavings = Math.round(monthlyBill * 12 * savingRatio);
  const recommendedKwp = Number(
    Math.max(
      2.2,
      (monthlyBill / (propertyType === 'Vivienda' ? 28 : 24))
    ).toFixed(1)
  );
  const estimatedInvestment = Math.round(
    recommendedKwp * (propertyType === 'Vivienda' ? 1150 : 980)
  );
  const paybackYears = Number(
    Math.max(2.8, estimatedInvestment / Math.max(annualSavings, 1)).toFixed(1)
  );
  const co2AvoidedKg = Math.round(recommendedKwp * 1650 * 0.28);

  // Circular SVG ring math
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const progressFraction = Math.min(1, annualSavings / 3600);
  const strokeDashoffset = circumference * (1 - progressFraction);

  const handlePrefill = () => {
    onApplyToContact({
      bill: monthlyBill,
      propertyType,
      annualSavings,
      recommendedKwp,
    });
    const el = document.getElementById('contacto');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="calculadora"
      className="bg-forest-mid text-ink-light py-24 sm:py-32 border-y border-line-dark"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs sm:text-sm font-semibold text-lime mb-2">
            Calculadora interactiva
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] mb-4">
            Calculad vuestro ahorro solar{' '}
            <span className="text-gradient-solar">en segundos.</span>
          </h2>
          <p className="text-base text-ink-light-muted">
            Ajustad el importe aproximado de vuestra factura de la luz y
            comprobad el potencial de autoconsumo en Andalucía.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Panel */}
          <div className="lg:col-span-6 rounded-[22px] border border-line-dark bg-forest p-6 sm:p-10 flex flex-col justify-between gap-8 shadow-deep">
            <div>
              <span className="text-sm font-medium text-ink-light-muted block mb-3">
                Tipo de inmueble
              </span>
              <div
                role="radiogroup"
                aria-label="Tipo de inmueble"
                className="grid grid-cols-2 gap-3 p-1.5 rounded-[22px] bg-forest-mid border border-line-dark"
              >
                {(['Vivienda', 'Empresa'] as const).map((type) => {
                  const active = propertyType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setPropertyType(type)}
                      className={`min-h-[48px] rounded-[16px] font-display text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-lime text-ink-dark'
                          : 'text-ink-light-muted hover:text-ink-light'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4 mb-4">
                <label
                  htmlFor="bill-slider"
                  className="text-sm font-medium text-ink-light-muted"
                >
                  Factura mensual de la luz
                </label>
                <span className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums text-lime">
                  {monthlyBill} €
                </span>
              </div>

              <input
                id="bill-slider"
                type="range"
                min={30}
                max={400}
                step={5}
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full accent-lime cursor-pointer h-2.5 rounded-full bg-forest-elevated"
              />
              <div className="flex justify-between text-xs text-ink-light-muted mt-2 tabular-nums">
                <span>30 € / mes</span>
                <span>200 € / mes</span>
                <span>400 € / mes</span>
              </div>
            </div>

            <div className="pt-2">
              <MagneticButton
                type="button"
                onClick={handlePrefill}
                variant="primary"
                className="w-full"
              >
                Pedir estudio con estos datos
              </MagneticButton>
            </div>
          </div>

          {/* Live Results Panel */}
          <div className="lg:col-span-6 rounded-[22px] border border-line-dark bg-forest p-6 sm:p-10 flex flex-col sm:flex-row items-center gap-8 shadow-deep">
            <div className="relative shrink-0 flex items-center justify-center">
              <svg
                width="196"
                height="196"
                viewBox="0 0 196 196"
                aria-hidden="true"
                className="-rotate-90"
              >
                <circle
                  cx="98"
                  cy="98"
                  r={radius}
                  fill="none"
                  stroke="hsl(158 36% 22%)"
                  strokeWidth="12"
                />
                <circle
                  cx="98"
                  cy="98"
                  r={radius}
                  fill="none"
                  stroke="url(#calcRingGrad)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-[stroke-dashoffset] duration-300 ease-out"
                />
                <defs>
                  <linearGradient id="calcRingGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="hsl(101 69% 62%)" />
                    <stop offset="100%" stopColor="hsl(36 100% 64%)" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <span className="text-xs text-ink-light-muted">
                  Ahorro anual
                </span>
                <span className="font-display text-3xl font-extrabold tabular-nums text-ink-light mt-1">
                  {annualSavings.toLocaleString('es-ES')} €
                </span>
                <span className="text-[11px] font-medium text-lime mt-0.5">
                  estimado / año
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="rounded-[18px] bg-forest-mid border border-line-dark p-4">
                <Sun className="h-4 w-4 text-amber mb-2" aria-hidden="true" />
                <span className="text-xs text-ink-light-muted block">
                  Potencia ideal
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-ink-light">
                  {recommendedKwp} kWp
                </span>
              </div>

              <div className="rounded-[18px] bg-forest-mid border border-line-dark p-4">
                <Banknote
                  className="h-4 w-4 text-lime mb-2"
                  aria-hidden="true"
                />
                <span className="text-xs text-ink-light-muted block">
                  Inversión aprox.
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-ink-light">
                  {estimatedInvestment.toLocaleString('es-ES')} €
                </span>
              </div>

              <div className="rounded-[18px] bg-forest-mid border border-line-dark p-4">
                <Clock className="h-4 w-4 text-amber mb-2" aria-hidden="true" />
                <span className="text-xs text-ink-light-muted block">
                  Amortización
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-ink-light">
                  {paybackYears} años
                </span>
              </div>

              <div className="rounded-[18px] bg-forest-mid border border-line-dark p-4">
                <Leaf className="h-4 w-4 text-lime mb-2" aria-hidden="true" />
                <span className="text-xs text-ink-light-muted block">
                  CO₂ evitado
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-ink-light">
                  {co2AvoidedKg.toLocaleString('es-ES')} kg
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
