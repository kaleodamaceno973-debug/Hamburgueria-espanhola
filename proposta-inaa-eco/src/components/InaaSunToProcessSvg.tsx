import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function InaaSunToProcessSvg() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [heatPct, setHeatPct] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setHeatPct(1);
      return;
    }

    const ctx = gsap.context(() => {
      if (!containerRef.current) return;
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top+=72',
        end: '+=900',
        pin: window.innerWidth >= 1024,
        scrub: true,
        onUpdate: (self) => {
          setHeatPct(self.progress);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const pipeColor =
    heatPct < 0.35 ? '#38BDF8' : heatPct < 0.7 ? '#F59E0B' : '#EA580C';

  return (
    <section
      id="proceso"
      ref={containerRef}
      className="bg-[#06281E] text-white py-20 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#EAB308]">
              Del sol al proceso
            </p>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-white">
              Transformación térmica e híbrida en circuito continuo
            </h2>
            <p className="mt-3 text-sm sm:text-base text-emerald-100/80 leading-relaxed">
              Los rayos solares inciden sobre el captador híbrido/térmico, elevan la temperatura del fluido portador de azul a naranja térmico y alimentan tres salidas simultáneas sin combustibles fósiles.
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs uppercase tracking-wider text-emerald-200/70">
              Temperatura del fluido
            </span>
            <p className="font-display font-extrabold text-3xl text-[#EAB308] tabular-nums">
              {Math.round(22 + heatPct * 378)} °C
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-[#0A3D2E] border border-white/10 p-4 sm:p-8 shadow-2xl">
          <svg
            viewBox="0 0 920 340"
            className="w-full h-auto"
            role="img"
            aria-label="Diagrama animado del sol al captador y salida en electricidad, agua caliente y vapor"
          >
            <defs>
              <linearGradient id="fluidHeatGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset={`${Math.max(20, Math.round(heatPct * 65))}%`} stopColor={pipeColor} />
                <stop offset="100%" stopColor="#EA580C" />
              </linearGradient>
            </defs>

            {/* Sol */}
            <circle cx="90" cy="80" r="34" fill="#EAB308" />
            <g stroke="#EAB308" strokeWidth="3" strokeDasharray="8 6" className="animate-pipe-flow">
              <line x1="130" y1="92" x2="245" y2="145" />
              <line x1="125" y1="115" x2="235" y2="175" />
              <line x1="110" y1="125" x2="220" y2="205" />
            </g>

            {/* Captador solar */}
            <g>
              <rect
                x="230"
                y="120"
                width="175"
                height="120"
                rx="16"
                fill="#06281E"
                stroke="#EAB308"
                strokeWidth="3"
              />
              <line x1="255" y1="145" x2="380" y2="145" stroke={pipeColor} strokeWidth="6" strokeLinecap="round" />
              <line x1="255" y1="175" x2="380" y2="175" stroke={pipeColor} strokeWidth="6" strokeLinecap="round" />
              <line x1="255" y1="205" x2="380" y2="205" stroke={pipeColor} strokeWidth="6" strokeLinecap="round" />
              <text x="317" y="268" textAnchor="middle" fill="#D1FAE5" fontSize="13" fontWeight="700">
                CAPTADOR HÍBRIDO / CONCENTRACIÓN
              </text>
            </g>

            {/* Circuito principal de tuberías animadas */}
            <path
              d="M405 180 L550 180 L615 80 L700 80"
              fill="none"
              stroke="url(#fluidHeatGrad)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M405 180 L550 180 L615 80 L700 80"
              fill="none"
              stroke="#FEF08A"
              strokeWidth="2.5"
              strokeDasharray="10 10"
              className="animate-pipe-flow"
            />

            <path
              d="M405 180 L700 180"
              fill="none"
              stroke="url(#fluidHeatGrad)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M405 180 L700 180"
              fill="none"
              stroke="#FED7AA"
              strokeWidth="2.5"
              strokeDasharray="10 10"
              className="animate-pipe-flow"
            />

            <path
              d="M405 180 L550 180 L615 280 L700 280"
              fill="none"
              stroke="url(#fluidHeatGrad)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M405 180 L550 180 L615 280 L700 280"
              fill="none"
              stroke="#FFEDD5"
              strokeWidth="2.5"
              strokeDasharray="10 10"
              className="animate-pipe-flow"
            />

            {/* Salidas */}
            <g transform="translate(705, 50)">
              <rect width="190" height="58" rx="14" fill="#06281E" stroke="#EAB308" strokeWidth="2" />
              <text x="95" y="27" textAnchor="middle" fill="#EAB308" fontSize="14" fontWeight="800">
                ELECTRICIDAD
              </text>
              <text x="95" y="45" textAnchor="middle" fill="#D1FAE5" fontSize="11">
                Autoconsumo 100 % verde
              </text>
            </g>

            <g transform="translate(705, 150)">
              <rect width="190" height="58" rx="14" fill="#06281E" stroke="#FB923C" strokeWidth="2" />
              <text x="95" y="27" textAnchor="middle" fill="#FB923C" fontSize="14" fontWeight="800">
                AGUA CALIENTE
              </text>
              <text x="95" y="45" textAnchor="middle" fill="#D1FAE5" fontSize="11">
                ACS, piscinas y calefacción
              </text>
            </g>

            <g transform="translate(705, 250)">
              <rect width="190" height="58" rx="14" fill="#06281E" stroke="#EA580C" strokeWidth="2" />
              <text x="95" y="27" textAnchor="middle" fill="#F97316" fontSize="14" fontWeight="800">
                VAPOR / 400 °C
              </text>
              <text x="95" y="45" textAnchor="middle" fill="#D1FAE5" fontSize="11">
                Hasta 30 bares industriales
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
