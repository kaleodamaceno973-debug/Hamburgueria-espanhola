import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getWhatsAppUrl } from '../data/solarez';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const DISCOVERY_STEPS = [
  {
    id: 'captacion',
    num: '01',
    title: 'Captación',
    desc: 'Amanece sobre vuestro tejado y las placas monocristalinas transforman la radiación solar en corriente continua.',
    threshold: 0,
  },
  {
    id: 'conversion',
    num: '02',
    title: 'Conversión',
    desc: 'La energía fluye hacia el inversor inteligente, que la convierte al instante en electricidad lista para el hogar.',
    threshold: 0.42,
  },
  {
    id: 'almacenamiento',
    num: '03',
    title: 'Almacenamiento',
    desc: 'Los excedentes del mediodía cargan vuestra batería del 0% al 100% para seguir consumiendo energía propia de noche.',
    threshold: 0.64,
  },
  {
    id: 'ahorro',
    num: '04',
    title: 'Ahorro',
    desc: 'El hogar se ilumina con energía solar y la factura de la luz cae mes tras mes hasta 1.240 € de ahorro anual.',
    threshold: 0.84,
  },
];

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function rangeProgress(p: number, start: number, end: number) {
  return clamp01((p - start) / (end - start));
}

export function SolarDiscoverySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const isReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    setReducedMotion(isReduced);
    if (isReduced) {
      setProgress(1);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=2400',
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    });

    // Móvil/tablet: la escena también se queda fija mientras avanzan los pasos
    mm.add('(max-width: 1023px)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=1800',
        pin: true,
        scrub: 0.4,
        anticipatePin: 1,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    });

    return () => mm.revert();
  }, []);

  // Derive every animation stage from progress (0 -> 1)
  const dawnT = rangeProgress(progress, 0.0, 0.24);
  const sunArcT = rangeProgress(progress, 0.02, 0.28);
  const sunX = 75 + sunArcT * 270;
  const sunY = 175 - Math.sin(sunArcT * Math.PI * 0.68) * 125;
  const starsOpacity = 1 - rangeProgress(progress, 0.04, 0.2);

  // Panels 1..4 appearing sequentially
  const panelAlphas = [0, 1, 2, 3].map((i) =>
    rangeProgress(progress, 0.16 + i * 0.045, 0.23 + i * 0.045)
  );

  // Sun rays hitting roof
  const raysT = rangeProgress(progress, 0.34, 0.48);

  // Energy flow path to inverter (total length ~260)
  const flowT = rangeProgress(progress, 0.48, 0.66);
  const flowDashOffset = 260 * (1 - flowT);
  const inverterLedOn = progress >= 0.62;

  // Battery 0% -> 100%
  const batteryT = rangeProgress(progress, 0.64, 0.84);
  const batteryPct = Math.round(batteryT * 100);

  // House windows lit
  const windowsT = rangeProgress(progress, 0.8, 0.92);

  // Savings counter 0 -> 1240 €
  const savingsT = rangeProgress(progress, 0.82, 1.0);
  const savingsEur = Math.round(savingsT * 1240);

  // Active step index
  let activeStepIdx = 0;
  for (let i = 0; i < DISCOVERY_STEPS.length; i++) {
    if (progress >= DISCOVERY_STEPS[i].threshold) {
      activeStepIdx = i;
    }
  }

  return (
    <section
      ref={sectionRef}
      id="como-funciona"
      className="relative bg-forest text-ink-light min-h-[100svh] lg:min-h-screen flex flex-col justify-center overflow-hidden border-y border-line-dark pt-16 pb-4 lg:py-0"
    >
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-8 py-2 lg:py-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 lg:gap-4 mb-4 lg:mb-8">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-lime mb-2">
              Cómo funciona vuestro autoconsumo
            </p>
            <h2 className="font-display font-extrabold text-[clamp(1.45rem,3.2vw,2.75rem)] leading-[1.08]">
              Del primer rayo de sol al ahorro en casa.
            </h2>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <span className="text-xs text-ink-light-muted">
              {reducedMotion
                ? 'Vista completa'
                : 'Seguid bajando para ver el ciclo completo'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-center">
          {/* Interactive SVG Storytelling Canvas */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[22px] border border-line-dark bg-forest-mid shadow-deep">
              <svg
                viewBox="0 0 640 390"
                className="w-full h-auto block"
                role="img"
                aria-label="Ilustración interactiva del proceso solar desde el amanecer hasta el ahorro anual"
              >
                <defs>
                  <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1d6fa3" />
                    <stop offset="60%" stopColor="#7fc6ea" />
                    <stop offset="100%" stopColor="#ffd9a0" />
                  </linearGradient>
                  <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#f0a512" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#f0a512" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#f0a512" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="energyLine" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f0a512" />
                    <stop offset="100%" stopColor="#ff6622" />
                  </linearGradient>
                </defs>

                {/* Night background */}
                <rect width="640" height="390" fill="#0b1222" />
                {/* Dawn / Day sky overlay */}
                <rect
                  width="640"
                  height="390"
                  fill="url(#skyDay)"
                  opacity={dawnT}
                />

                {/* Twinkling Stars */}
                <g opacity={starsOpacity} fill="#f4f6f1">
                  <circle cx="80" cy="48" r="1.8" />
                  <circle cx="150" cy="72" r="1.4" />
                  <circle cx="240" cy="36" r="2" />
                  <circle cx="330" cy="64" r="1.4" />
                  <circle cx="430" cy="42" r="1.8" />
                  <circle cx="510" cy="78" r="1.5" />
                  <circle cx="580" cy="46" r="1.6" />
                </g>

                {/* Rising Sun + Halo */}
                <g transform={`translate(${sunX}, ${sunY})`} opacity={0.3 + dawnT * 0.7}>
                  <circle cx="0" cy="0" r="56" fill="url(#sunGlow)" />
                  <circle cx="0" cy="0" r="21" fill="#f0a512" />
                </g>

                {/* Distant hills */}
                <path
                  d="M0 305 Q160 250 320 295 T640 285 L640 390 L0 390 Z"
                  fill="#1f5a3c"
                />
                {/* Ground */}
                <rect x="0" y="325" width="640" height="65" fill="#174a32" />

                {/* Dashed sun rays striking panels */}
                <g
                  stroke="#f0a512"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  opacity={raysT * 0.85}
                >
                  <line x1={sunX} y1={sunY + 18} x2="196" y2="183" />
                  <line x1={sunX} y1={sunY + 18} x2="268" y2="183" />
                  <line x1={sunX} y1={sunY + 18} x2="340" y2="183" />
                </g>

                {/* Modern Andalusian House */}
                <g>
                  {/* Main house body */}
                  <rect
                    x="145"
                    y="212"
                    width="245"
                    height="113"
                    rx="4"
                    fill="#efe9de"
                    stroke="#d8cfbf"
                    strokeWidth="2"
                  />
                  {/* Pitched Roof */}
                  <polygon
                    points="126,214 182,152 354,152 410,214"
                    fill="#2b3140"
                    stroke="#1d222d"
                    strokeWidth="2"
                  />

                  {/* Cumbrera */}
                  <line x1="182" y1="152" x2="354" y2="152" stroke="#454c5e" strokeWidth="3" strokeLinecap="round" />

                  {/* Placas solares sobre el faldón (siguen la perspectiva del tejado) */}
                  {[0, 1, 2, 3].map((i) => {
                    // Bordes del faldón: arriba y=160 (x 175→361), abajo y=206 (x 133→403)
                    const yT = 162;
                    const yB = 204;
                    const xAt = (y: number, f: number) => {
                      const k = (y - 152) / 62; // 0 en la cumbrera, 1 en el alero
                      const l = 182 - 56 * k + 12;
                      const r = 354 + 56 * k - 12;
                      return l + (r - l) * f;
                    };
                    const gap = 0.012;
                    const f0 = i / 4 + gap;
                    const f1 = (i + 1) / 4 - gap;
                    const alpha = panelAlphas[i];
                    const pts = `${xAt(yT, f0)},${yT} ${xAt(yT, f1)},${yT} ${xAt(yB, f1)},${yB} ${xAt(yB, f0)},${yB}`;
                    const midY = (yT + yB) / 2;
                    return (
                      <g key={i} opacity={alpha} transform={`translate(0, ${(1 - alpha) * -12})`}>
                        <polygon points={pts} fill="#1b3f8c" stroke="#b9cdf5" strokeWidth="1.4" strokeLinejoin="round" />
                        {/* rejilla de células */}
                        <line x1={xAt(midY, f0)} y1={midY} x2={xAt(midY, f1)} y2={midY} stroke="#b9cdf5" strokeOpacity="0.45" strokeWidth="0.8" />
                        <line x1={xAt(yT, (f0 + f1) / 2)} y1={yT} x2={xAt(yB, (f0 + f1) / 2)} y2={yB} stroke="#b9cdf5" strokeOpacity="0.45" strokeWidth="0.8" />
                        {/* brillo */}
                        <polygon points={`${xAt(yT, f0)},${yT} ${xAt(yT, f0 + (f1 - f0) * 0.45)},${yT} ${xAt(midY, f0)},${midY}`} fill="#ffffff" fillOpacity={0.14 + raysT * 0.2} />
                      </g>
                    );
                  })}

                  {/* Door */}
                  <rect
                    x="180"
                    y="265"
                    width="36"
                    height="60"
                    rx="3"
                    fill="#5b3a26"
                    stroke="#3f2819"
                    strokeWidth="1.5"
                  />

                  {/* House Windows lighting up */}
                  <g>
                    <rect
                      x="240"
                      y="244"
                      width="48"
                      height="38"
                      rx="4"
                      fill={windowsT > 0.1 ? '#f0a512' : '#33414a'}
                      fillOpacity={0.25 + windowsT * 0.75}
                      stroke="#c9bfae"
                      strokeWidth="2"
                    />
                    <rect
                      x="312"
                      y="244"
                      width="48"
                      height="38"
                      rx="4"
                      fill={windowsT > 0.1 ? '#f0a512' : '#33414a'}
                      fillOpacity={0.25 + windowsT * 0.75}
                      stroke="#c9bfae"
                      strokeWidth="2"
                    />
                  </g>
                </g>

                {/* Glowing energy path from roof to inverter */}
                <path
                  d="M392 204 L436 204 L436 256"
                  fill="none"
                  stroke="#2c2c30"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M392 204 L436 204 L436 256"
                  fill="none"
                  stroke="url(#energyLine)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="260"
                  strokeDashoffset={flowDashOffset}
                />

                {/* Inverter Box */}
                <g transform="translate(414, 256)">
                  <rect
                    width="44"
                    height="56"
                    rx="7"
                    fill="#17181c"
                    stroke="#6b4a2e"
                    strokeWidth="2"
                  />
                  <circle
                    cx="22"
                    cy="20"
                    r="5"
                    fill={inverterLedOn ? '#ff6622' : '#3a3a3d'}
                  />
                  <line
                    x1="12"
                    y1="36"
                    x2="32"
                    y2="36"
                    stroke="#ff6622"
                    strokeOpacity={inverterLedOn ? 0.85 : 0.2}
                    strokeWidth="2"
                  />
                  <text
                    x="22"
                    y="70"
                    textAnchor="middle"
                    fill="#d9d2c6"
                    fontSize="10"
                    fontFamily="Inter, sans-serif"
                  >
                    Inversor
                  </text>
                </g>

                {/* Line from inverter to battery */}
                <line
                  x1="458"
                  y1="284"
                  x2="504"
                  y2="284"
                  stroke={batteryT > 0.02 ? '#ff6622' : '#3a3a3d'}
                  strokeWidth="3"
                />

                {/* Battery 0% -> 100% */}
                <g transform="translate(504, 240)">
                  <rect
                    x="14"
                    y="-6"
                    width="24"
                    height="6"
                    rx="2"
                    fill="#6b4a2e"
                  />
                  <rect
                    width="52"
                    height="82"
                    rx="8"
                    fill="#17181c"
                    stroke="#6b4a2e"
                    strokeWidth="2"
                  />
                  {/* Battery Fill */}
                  <rect
                    x="5"
                    y={5 + 72 * (1 - batteryT)}
                    width="42"
                    height={72 * batteryT}
                    rx="4"
                    fill="url(#energyLine)"
                  />
                  <text
                    x="26"
                    y="48"
                    textAnchor="middle"
                    fill={batteryPct > 45 ? '#101114' : '#f4f6f1'}
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="Sora, sans-serif"
                  >
                    {batteryPct}%
                  </text>
                  <text
                    x="26"
                    y="98"
                    textAnchor="middle"
                    fill="#d9d2c6"
                    fontSize="10"
                    fontFamily="Inter, sans-serif"
                  >
                    Batería
                  </text>
                </g>

                {/* Savings Counter Overlay Card inside SVG */}
                <g transform="translate(24, 24)">
                  <rect
                    width="212"
                    height="66"
                    rx="14"
                    fill="#101114"
                    fillOpacity="0.82"
                    stroke="#ff6622"
                    strokeOpacity="0.35"
                  />
                  <text
                    x="16"
                    y="24"
                    fill="#d9d2c6"
                    fontSize="10.5"
                    fontFamily="Inter, sans-serif"
                  >
                    Ahorro estimado al año
                  </text>
                  <text
                    x="16"
                    y="50"
                    fill="#ff6622"
                    fontSize="24"
                    fontWeight="700"
                    fontFamily="Sora, sans-serif"
                  >
                    {savingsEur.toLocaleString('es-ES')} €
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* 4 Discovery Steps + Progress */}
          <div className="lg:col-span-5 space-y-3 lg:space-y-4">
            {/* Puntos de progreso (móvil) */}
            <div className="flex items-center gap-2 lg:hidden" aria-hidden="true">
              {DISCOVERY_STEPS.map((st, i) => (
                <span key={st.id} className={`h-1.5 rounded-full transition-all duration-300 ${i === activeStepIdx ? 'w-8 bg-lime' : i < activeStepIdx ? 'w-3 bg-amber' : 'w-3 bg-white/15'}`} />
              ))}
            </div>
            {DISCOVERY_STEPS.map((step, idx) => {
              const isActive = idx === activeStepIdx;
              const isDone = progress >= step.threshold;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setProgress(Math.min(1, step.threshold + 0.16))}
                  className={`${isActive ? 'block' : 'hidden lg:block'} w-full text-left rounded-[22px] border p-4 lg:p-5 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
                    isActive
                      ? 'border-lime bg-forest-mid shadow-deep'
                      : isDone
                      ? 'border-line-dark bg-forest-mid/55'
                      : 'border-line-dark/60 bg-forest/40 opacity-65 hover:opacity-90'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-1.5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-display text-sm font-bold tabular-nums ${
                          isActive ? 'text-lime' : 'text-amber'
                        }`}
                      >
                        {step.num}
                      </span>
                      <h3 className="font-display text-lg font-bold text-ink-light">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-ink-light-muted leading-relaxed">
                    {step.desc}
                  </p>
                </button>
              );
            })}

            <div className="pt-1 lg:pt-2">
              <div className="hidden lg:flex items-center justify-between text-xs text-ink-light-muted mb-2">
                <span>Progreso del ciclo solar</span>
                <span className="tabular-nums font-medium text-lime">
                  {Math.round(progress * 100)}%
                </span>
              </div>
              <div className="hidden lg:block h-2 w-full rounded-full bg-forest-mid overflow-hidden">
                <div
                  style={{ width: `${Math.round(progress * 100)}%` }}
                  className="h-full bg-gradient-to-r from-lime to-amber transition-[width] duration-75"
                />
              </div>

              <div className="hidden lg:block mt-6">
                <MagneticButton
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  Quiero este ahorro en mi casa
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
