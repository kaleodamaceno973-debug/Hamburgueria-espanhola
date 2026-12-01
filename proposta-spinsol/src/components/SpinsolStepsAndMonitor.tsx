import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Compass,
  Wrench,
  FileCheck2,
  Activity,
  Sun,
  Home,
  Zap,
} from 'lucide-react';
import { SPINSOL_STEPS } from '../data/spinsolData';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);

interface SpinsolStepsAndMonitorProps {
  onSelectZeroInitial: () => void;
}

function renderStepIcon(icon: string) {
  const cls = 'h-6 w-6 text-[#0242C0]';
  switch (icon) {
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'file':
      return <FileCheck2 className={cls} aria-hidden="true" />;
    default:
      return <Activity className={cls} aria-hidden="true" />;
  }
}

export function SpinsolStepsAndMonitor({
  onSelectZeroInitial,
}: SpinsolStepsAndMonitorProps) {
  const stepsWrapRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);

  const [liveActive, setLiveActive] = useState(true);
  const [telemetry, setTelemetry] = useState({
    pv: 4.853,
    home: 0.129,
    grid: 4.724,
  });

  useEffect(() => {
    const wrap = stepsWrapRef.current;
    const fill = lineFillRef.current;
    if (!wrap || !fill) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: true,
          },
        }
      );

      gsap.from('.spinsol-step-row', {
        x: -20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 80%',
          once: true,
        },
      });
    }, wrap);

    return () => ctx.revert();
  }, []);

  // Slight realistic telemetry updates every 2.4s
  useEffect(() => {
    if (!liveActive) return;
    const id = window.setInterval(() => {
      setTelemetry(() => {
        const deltaPv = (Math.random() - 0.5) * 0.12;
        const deltaHome = (Math.random() - 0.5) * 0.03;
        const pv = Number((4.853 + deltaPv).toFixed(3));
        const home = Number(Math.max(0.095, 0.129 + deltaHome).toFixed(3));
        const grid = Number(Math.max(0.1, pv - home).toFixed(3));
        return { pv, home, grid };
      });
    }, 2400);
    return () => window.clearInterval(id);
  }, [liveActive]);

  const formatKw = (v: number) => `${v.toFixed(3).replace('.', ',')} kW`;

  return (
    <div>
      {/* SECTION 9: Paso a paso de tu instalación */}
      <section id="paso-a-paso" className="bg-white py-20 sm:py-26">
        <div className="mx-auto max-w-4xl px-4 sm:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display font-extrabold text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.1] text-[#0242C0] mb-3">
              Paso a paso de tu instalación
            </h2>
            <p className="text-base text-[#555555]">
              Sabes en todo momento qué va a pasar y cuándo.
            </p>
          </div>

          <div ref={stepsWrapRef} className="relative pl-4 sm:pl-6">
            {/* Vertical Connecting Line Track */}
            <div
              aria-hidden="true"
              className="absolute left-[43px] sm:left-[51px] top-8 bottom-8 w-1 rounded-full bg-neutral-200 overflow-hidden"
            >
              <div
                ref={lineFillRef}
                className="w-full h-full bg-[#F8D500] origin-top"
              />
            </div>

            <div className="space-y-8">
              {SPINSOL_STEPS.map((step) => (
                <article
                  key={step.number}
                  className="spinsol-step-row relative flex items-start gap-5 sm:gap-7"
                >
                  <div className="relative z-10 h-14 w-14 rounded-full bg-[#FFF6CC] border-2 border-[#F8D500] flex items-center justify-center shrink-0 shadow-xs">
                    {renderStepIcon(step.icon)}
                  </div>

                  <div className="rounded-[16px] bg-[#F7F7F7] border border-neutral-200 p-5 sm:p-6 flex-1">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#0242C0]">
                      Paso 0{step.number}
                    </span>
                    <h3 className="font-display font-extrabold text-xl text-[#1A1A1A] mt-0.5 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: Tu planta, vigilada de lunes a viernes */}
      <section id="monitorizacion" className="bg-[#F7F7F7] py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <h2 className="font-display font-extrabold text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.1] text-[#0242C0] mb-5">
                Tu planta, vigilada de lunes a viernes
              </h2>

              <div className="space-y-4 text-base text-[#555555] leading-relaxed">
                <p>
                  Con la puesta en marcha te damos acceso a la aplicación para
                  controlar tu planta fotovoltaica: producción, consumo y energía
                  vertida a la red, en tiempo real.
                </p>
                <p>
                  Y no te dejamos solo con ella. Nuestro equipo monitoriza de
                  lunes a viernes las plantas de todos nuestros clientes:{' '}
                  <strong className="text-[#1A1A1A]">
                    si detectamos una incidencia que no has visto, te llamamos
                    nosotros.
                  </strong>
                </p>
              </div>
            </div>

            {/* Animated Smartphone App Mockup */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-[360px] rounded-[34px] bg-[#0242C0] p-3 shadow-spinsol-soft">
                <div className="rounded-[26px] bg-white p-5 sm:p-6 text-[#1A1A1A]">
                  {/* Phone App Header */}
                  <div className="flex items-start justify-between gap-3 pb-4 border-b border-neutral-200">
                    <div>
                      <p className="font-display font-extrabold text-base text-[#0242C0]">
                        Mi instalación
                      </p>
                      <p className="text-xs font-medium text-[#555555] mt-0.5 tabular-nums">
                        10 °C ~ 32 °C
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <span className="inline-flex items-center rounded-full bg-[#FFF6CC] text-[#0242C0] border border-[#F8D500] px-2.5 py-0.5 text-[11px] font-bold">
                        Normal
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          solarSound.playTap();
                          setLiveActive((p) => !p);
                        }}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          liveActive
                            ? 'bg-[#0242C0] text-[#F8D500]'
                            : 'bg-neutral-200 text-[#555555]'
                        }`}
                      >
                        {liveActive ? 'Datos en vivo' : 'Pausado'}
                      </button>
                    </div>
                  </div>

                  {/* Animated Power Flow Graph */}
                  <div className="pt-6 pb-2">
                    {/* Top FV Node */}
                    <div className="mx-auto w-44 rounded-[16px] bg-[#FFF6CC] border-2 border-[#F8D500] p-3.5 text-center shadow-2xs">
                      <div className="h-8 w-8 rounded-full bg-[#0242C0] text-[#F8D500] mx-auto mb-1.5 flex items-center justify-center">
                        <Sun className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#555555]">
                        FV
                      </span>
                      <span className="font-display font-extrabold text-lg text-[#0242C0] tabular-nums">
                        {formatKw(telemetry.pv)}
                      </span>
                    </div>

                    {/* SVG Energy Flow Lines with Moving Yellow Dots */}
                    <div className="relative h-16 w-full my-1">
                      <svg
                        viewBox="0 0 260 64"
                        className="w-full h-full"
                        fill="none"
                        aria-hidden="true"
                      >
                        {/* Left Path FV -> Consumo */}
                        <path
                          id="spinsol-flow-left"
                          d="M130 2 V26 Q130 34 122 34 H68 Q60 34 60 42 V62"
                          stroke="#0242C0"
                          strokeOpacity="0.22"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        {/* Right Path FV -> Red */}
                        <path
                          id="spinsol-flow-right"
                          d="M130 2 V26 Q130 34 138 34 H192 Q200 34 200 42 V62"
                          stroke="#0242C0"
                          strokeOpacity="0.22"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />

                        {liveActive && (
                          <>
                            <circle r="4.5" fill="#F8D500" stroke="#0242C0" strokeWidth="1.2">
                              <animateMotion
                                dur="2s"
                                repeatCount="indefinite"
                                path="M130 2 V26 Q130 34 122 34 H68 Q60 34 60 42 V62"
                              />
                            </circle>
                            <circle r="4.5" fill="#F8D500" stroke="#0242C0" strokeWidth="1.2">
                              <animateMotion
                                dur="1.6s"
                                repeatCount="indefinite"
                                path="M130 2 V26 Q130 34 138 34 H192 Q200 34 200 42 V62"
                              />
                            </circle>
                            <circle r="4.5" fill="#F8D500" stroke="#0242C0" strokeWidth="1.2">
                              <animateMotion
                                dur="1.6s"
                                begin="0.8s"
                                repeatCount="indefinite"
                                path="M130 2 V26 Q130 34 138 34 H192 Q200 34 200 42 V62"
                              />
                            </circle>
                          </>
                        )}
                      </svg>
                    </div>

                    {/* Bottom Two Nodes: Consumo & Red eléctrica */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-[16px] bg-[#F7F7F7] border border-neutral-200 p-3 text-center">
                        <div className="h-8 w-8 rounded-full bg-[#FFF6CC] text-[#0242C0] mx-auto mb-1.5 flex items-center justify-center">
                          <Home className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <span className="block text-[11px] font-bold text-[#555555]">
                          Consumo
                        </span>
                        <span className="font-display font-extrabold text-sm text-[#1A1A1A] tabular-nums">
                          {formatKw(telemetry.home)}
                        </span>
                      </div>

                      <div className="rounded-[16px] bg-[#F7F7F7] border border-neutral-200 p-3 text-center">
                        <div className="h-8 w-8 rounded-full bg-[#FFF6CC] text-[#0242C0] mx-auto mb-1.5 flex items-center justify-center">
                          <Zap className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <span className="block text-[11px] font-bold text-[#555555]">
                          Red eléctrica
                        </span>
                        <span className="font-display font-extrabold text-sm text-[#0242C0] tabular-nums">
                          {formatKw(telemetry.grid)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: Inversión inicial: 0 € (Blue Strip #0242C0) */}
      <section className="bg-[#0242C0] text-white py-20 sm:py-24 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-8">
          <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.15rem)] leading-[1.08] text-[#F8D500] mb-5">
            Inversión inicial: 0 €
          </h2>
          <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-8 max-w-2xl mx-auto">
            Financiación a medida para que tu instalación se pague sola con lo que
            ya estás pagando de luz. Te explicamos cómo funciona en tu caso
            concreto, sin compromiso.
          </p>
          <a
            href="#contacto"
            onClick={() => {
              solarSound.playTap();
              onSelectZeroInitial();
            }}
            className="inline-flex items-center justify-center min-h-[52px] rounded-[14px] bg-[#F8D500] hover:bg-[#ffe126] text-[#0242C0] font-sans font-extrabold text-sm tracking-widest uppercase px-8 py-3.5 transition-transform duration-150 active:scale-[0.98]"
          >
            AVERIGUA CÓMO
          </a>
        </div>
      </section>
    </div>
  );
}
