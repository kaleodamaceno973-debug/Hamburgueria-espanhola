import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const DEPTH_MARKS = [
  { meters: 50, y: 265 },
  { meters: 100, y: 375 },
  { meters: 150, y: 485 },
  { meters: 200, y: 595 },
  { meters: 250, y: 705 },
];

const CHECK_ITEMS = [
  'Capacidad técnica probada en pozos de hasta 250 metros de profundidad',
  'Arranque progresivo mediante variador solar adaptado a tu bomba',
  'Adiós al gasóleo y a los grupos electrógenos',
];

const OLIVE_TREES = [
  { x: 376, scaleBase: 0.94 },
  { x: 454, scaleBase: 1.02 },
  { x: 530, scaleBase: 0.9 },
];

export function SierraPozo250Pin() {
  const sectionRef = useRef<HTMLElement>(null);

  // Contadores y barras (desktop + móvil comparten refs directos para actualización a 60fps)
  const counterDesktopRef = useRef<HTMLSpanElement>(null);
  const counterMobileRef = useRef<HTMLSpanElement>(null);
  const progressFillMobileRef = useRef<HTMLDivElement>(null);

  // Refs para los 3 checks (desktop + móvil)
  const checkCircleDesktopRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const checkTickDesktopRefs = useRef<(SVGPathElement | null)[]>([]);
  const checkTextDesktopRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const checkRowMobileRefs = useRef<(HTMLLIElement | null)[]>([]);
  const checkCircleMobileRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const checkTickMobileRefs = useRef<(SVGPathElement | null)[]>([]);
  const checkTextMobileRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Refs dentro del SVG sincronizado en una sola Timeline GSAP
  const worldRef = useRef<SVGGElement>(null);
  const sunGroupRef = useRef<SVGGElement>(null);
  const sunRaysRef = useRef<SVGGElement>(null);
  const panelGlowRef = useRef<SVGPolygonElement>(null);
  const cableGlowRef = useRef<SVGPathElement>(null);
  const subCableRef = useRef<SVGLineElement>(null);
  const pumpGroupRef = useRef<SVGGElement>(null);
  const pumpLedRef = useRef<SVGCircleElement>(null);
  const pumpLedHaloRef = useRef<SVGCircleElement>(null);
  const bubblesGroupRef = useRef<SVGGElement>(null);
  const aquiferWaveARef = useRef<SVGPathElement>(null);
  const aquiferWaveBRef = useRef<SVGPathElement>(null);
  const waterPipeRef = useRef<SVGGElement>(null);
  const waterPipeShineRef = useRef<SVGRectElement>(null);
  const irrigationChannelRef = useRef<SVGGElement>(null);
  const waterDropsGroupRef = useRef<SVGGElement>(null);
  const adiosBadgeRef = useRef<SVGGElement>(null);

  const depthMarkerLineRefs = useRef<(SVGLineElement | null)[]>([]);
  const depthMarkerTextRefs = useRef<(SVGTextElement | null)[]>([]);
  const oliveTreeGroupRefs = useRef<(SVGGElement | null)[]>([]);
  const oliveLushCanopyRefs = useRef<(SVGGElement | null)[]>([]);

  // Registro de audio una sola vez por pasada (0->50->100->150->200->250 y gota en superficie)
  const firedMilestonesRef = useRef<Set<number>>(new Set());
  const firedDropRef = useRef(false);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const applyCheckState = (idx: number, active: boolean) => {
      const circles = [
        checkCircleDesktopRefs.current[idx],
        checkCircleMobileRefs.current[idx],
      ];
      const ticks = [
        checkTickDesktopRefs.current[idx],
        checkTickMobileRefs.current[idx],
      ];
      const texts = [
        checkTextDesktopRefs.current[idx],
        checkTextMobileRefs.current[idx],
      ];

      circles.forEach((el) => {
        if (!el) return;
        el.style.backgroundColor = active ? '#F59E0B' : 'transparent';
        el.style.borderColor = active ? '#F59E0B' : 'rgba(255,255,255,0.28)';
        el.style.transform = active ? 'scale(1)' : 'scale(0.92)';
      });

      ticks.forEach((path) => {
        if (!path) return;
        path.style.strokeDashoffset = active ? '0' : '24';
        path.style.opacity = active ? '1' : '0';
      });

      texts.forEach((el) => {
        if (!el) return;
        el.style.color = active ? '#FFFFFF' : 'rgba(231, 229, 228, 0.45)';
      });

      const mobileRow = checkRowMobileRefs.current[idx];
      if (mobileRow) {
        mobileRow.style.opacity = active ? '1' : '0.32';
        mobileRow.style.transform = active ? 'translateY(0)' : 'translateY(3px)';
        mobileRow.style.borderColor = active
          ? 'rgba(245, 158, 11, 0.45)'
          : 'rgba(255, 255, 255, 0.08)';
      }
    };

    const syncDynamicHUD = (p: number) => {
      // Contador exactamente sincronizado con 0.10 -> 0.55 y estado "Caudal activo ✓" en 0.62 -> 1
      let displayText = '0 m';
      let currentDepth = 0;

      if (p < 0.1) {
        currentDepth = 0;
        displayText = '0 m';
      } else if (p < 0.55) {
        const ratio = (p - 0.1) / 0.45;
        currentDepth = Math.round(ratio * 250);
        displayText = `${currentDepth} m`;
      } else if (p < 0.62) {
        currentDepth = 250;
        displayText = '250 m';
      } else {
        currentDepth = 250;
        displayText = prefersReduced ? '250 m · Caudal activo ✓' : 'Caudal activo ✓';
      }

      if (counterDesktopRef.current) {
        counterDesktopRef.current.textContent = displayText;
      }
      if (counterMobileRef.current) {
        counterMobileRef.current.textContent = displayText;
      }
      if (progressFillMobileRef.current) {
        progressFillMobileRef.current.style.transform = `scaleX(${Math.max(0.03, p)})`;
      }

      // Marcas de profundidad: 50 m, 100 m, 150 m, 200 m, 250 m se encienden al pasar
      DEPTH_MARKS.forEach((m, idx) => {
        const lit = currentDepth >= m.meters;
        const line = depthMarkerLineRefs.current[idx];
        const text = depthMarkerTextRefs.current[idx];
        if (line) {
          line.style.stroke = lit ? '#F59E0B' : '#475569';
          line.style.opacity = lit ? '1' : '0.45';
        }
        if (text) {
          text.style.fill = lit ? '#FCD34D' : '#94A3B8';
          text.style.opacity = lit ? '1' : '0.5';
        }

        // Sonido "tic" cada 50 m (una sola vez por pasada mientras baja)
        if (p < 0.1) {
          firedMilestonesRef.current.delete(m.meters);
        } else if (currentDepth >= m.meters && !firedMilestonesRef.current.has(m.meters)) {
          firedMilestonesRef.current.add(m.meters);
          solarSound.playDepthTick();
        } else if (currentDepth < m.meters - 8) {
          firedMilestonesRef.current.delete(m.meters);
        }
      });

      // Sonido clic al entrar en fase Caudal activo (p >= 0.62) y gota al llegar arriba (p >= 0.85)
      if (p >= 0.62 && p < 0.85 && !firedMilestonesRef.current.has(999)) {
        firedMilestonesRef.current.add(999);
        solarSound.playPhaseTick();
      } else if (p < 0.56) {
        firedMilestonesRef.current.delete(999);
      }

      if (p >= 0.85 && !firedDropRef.current) {
        firedDropRef.current = true;
        solarSound.playWaterDrop(true);
      } else if (p < 0.78) {
        firedDropRef.current = false;
      }

      // 3 checks que se marcan progresivamente en su fase
      applyCheckState(0, p >= 0.55); // Al llegar a 250 m
      applyCheckState(1, p >= 0.58); // Al encenderse la bomba
      applyCheckState(2, p >= 0.89); // Al regar el olivar
    };

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px)',
        isMobile: '(max-width: 1023px)',
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.isDesktop);

        // Estados iniciales explícitos (solo transform, opacity, strokeDashoffset)
        gsap.set(worldRef.current, { y: 0 });
        gsap.set(sunGroupRef.current, { y: 18, scale: 0.84, opacity: 0.72, svgOrigin: '78 68' });
        gsap.set(sunRaysRef.current, { opacity: 0, scale: 0.82, svgOrigin: '78 68' });
        gsap.set(panelGlowRef.current, { opacity: 0 });
        gsap.set(cableGlowRef.current, { strokeDasharray: 220, strokeDashoffset: 220, opacity: 0.2 });
        gsap.set(subCableRef.current, { scaleY: 0, svgOrigin: '268 155' });
        gsap.set(pumpGroupRef.current, { x: 0, y: 0 });
        gsap.set(pumpLedRef.current, { opacity: 0 });
        gsap.set(pumpLedHaloRef.current, { opacity: 0, scale: 0.7, svgOrigin: '284 187' });
        gsap.set(bubblesGroupRef.current, { opacity: 0, y: 10 });
        gsap.set(aquiferWaveARef.current, { x: 0 });
        gsap.set(aquiferWaveBRef.current, { x: 0 });
        gsap.set(waterPipeRef.current, { scaleY: 0, svgOrigin: '284 708' });
        gsap.set(waterPipeShineRef.current, { opacity: 0, y: 120 });
        gsap.set(irrigationChannelRef.current, { scaleX: 0, opacity: 0, svgOrigin: '284 140' });
        gsap.set(waterDropsGroupRef.current, { opacity: 0, y: -6 });
        gsap.set(adiosBadgeRef.current, { opacity: 0, y: 10 });

        oliveTreeGroupRefs.current.forEach((tree) => {
          if (tree) {
            gsap.set(tree, {
              scale: 0.9,
              svgOrigin: '0 145',
            });
          }
        });
        oliveLushCanopyRefs.current.forEach((canopy) => {
          if (canopy) gsap.set(canopy, { opacity: 0 });
        });

        // UNA SOLA TIMELINE maestro normalizada exacto de 0.00 a 1.00
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          onUpdate: () => {
            syncDynamicHUD(tl.progress());
          },
          scrollTrigger: prefersReduced
            ? undefined
            : {
                trigger: sectionEl,
                start: 'top top',
                end: isDesktop ? '+=2500' : '+=1600',
                pin: true,
                pinSpacing: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
        });

        // Olas suaves del acuífero presentes a lo largo del timeline (solo translateX)
        tl.to(aquiferWaveARef.current, { x: -34, duration: 1 }, 0);
        tl.to(aquiferWaveBRef.current, { x: 28, duration: 1 }, 0);

        // 0.00 – 0.10: el sol sube, rayos llegan al panel y el cable ámbar se ilumina
        tl.to(sunGroupRef.current, { y: -12, scale: 1, opacity: 1, duration: 0.1 }, 0);
        tl.to(sunRaysRef.current, { opacity: 0.9, scale: 1, duration: 0.09 }, 0.01);
        tl.to(panelGlowRef.current, { opacity: 1, duration: 0.08 }, 0.02);
        tl.to(
          cableGlowRef.current,
          { strokeDashoffset: 0, opacity: 1, duration: 0.09 },
          0.01
        );

        // 0.10 – 0.55: cámara baja por el pozo + bomba desciende + cable sumergible baja al unísono
        tl.to(worldRef.current, { y: -430, duration: 0.45 }, 0.1);
        tl.to(pumpGroupRef.current, { y: 550, duration: 0.45 }, 0.1);
        tl.to(subCableRef.current, { scaleY: 1, duration: 0.45 }, 0.1);

        // 0.55 – 0.62: bomba encendida (LED verde + vibración sutil + burbujas en acuífero)
        tl.to(pumpLedRef.current, { opacity: 1, duration: 0.02 }, 0.55);
        tl.to(
          pumpLedHaloRef.current,
          { opacity: 0.85, scale: 1.35, duration: 0.04 },
          0.55
        );
        tl.to(pumpGroupRef.current, { x: -2, duration: 0.014 }, 0.56);
        tl.to(pumpGroupRef.current, { x: 2, duration: 0.014 }, 0.574);
        tl.to(pumpGroupRef.current, { x: -1.5, duration: 0.014 }, 0.588);
        tl.to(pumpGroupRef.current, { x: 0, duration: 0.014 }, 0.602);
        tl.to(bubblesGroupRef.current, { opacity: 1, y: -16, duration: 0.07 }, 0.55);

        // 0.62 – 0.85: cámara sube y el AGUA SUBE rellenando la tubería de abajo arriba con brillo
        tl.to(worldRef.current, { y: 0, duration: 0.23 }, 0.62);
        tl.to(waterPipeRef.current, { scaleY: 1, duration: 0.23 }, 0.62);
        tl.to(waterPipeShineRef.current, { opacity: 0.9, y: -140, duration: 0.23 }, 0.62);

        // 0.85 – 1.00: canal hacia olivos, gotas, olivos de gris a verde con scale 0.9->1, "Adiós al gasóleo"
        tl.to(
          irrigationChannelRef.current,
          { scaleX: 1, opacity: 1, duration: 0.08 },
          0.85
        );
        tl.to(waterDropsGroupRef.current, { opacity: 1, y: 10, duration: 0.09 }, 0.89);
        oliveTreeGroupRefs.current.forEach((tree, i) => {
          if (tree) {
            tl.to(tree, { scale: 1, duration: 0.09 }, 0.87 + i * 0.015);
          }
        });
        oliveLushCanopyRefs.current.forEach((canopy, i) => {
          if (canopy) {
            tl.to(canopy, { opacity: 1, duration: 0.09 }, 0.87 + i * 0.015);
          }
        });
        tl.to(adiosBadgeRef.current, { opacity: 1, y: 0, duration: 0.08 }, 0.92);

        if (prefersReduced) {
          tl.progress(1);
          syncDynamicHUD(1);
        } else {
          syncDynamicHUD(0);
        }
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="pozo-250"
      ref={sectionRef}
      data-curtain="true"
      className="relative z-20 w-full h-[100svh] bg-[#16261C] text-white overflow-hidden film-grain flex flex-col justify-center pt-[68px] pb-3 sm:pt-[76px] sm:pb-5 lg:pt-24 lg:pb-8 rounded-t-[32px] shadow-[0_-20px_50px_rgba(0,0,0,0.4)]"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center justify-between gap-2.5">
        {/* MÓVIL (<lg): Cabecera + Contador compacto ENCIMA del dibujo */}
        <div className="lg:hidden shrink-0 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F59E0B]">
                Ingeniería hidráulica solar
              </p>
              <h2 className="font-display font-extrabold text-lg sm:text-xl text-white leading-tight">
                Bombeo solar en pozos profundos
              </h2>
            </div>
          </div>

          <div className="rounded-xl bg-[#0E1712] border border-white/10 px-3.5 py-2.5 flex items-center justify-between gap-3">
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-stone-400">
                Profundidad / estado
              </span>
              <span
                ref={counterMobileRef}
                className="font-display font-extrabold text-2xl sm:text-3xl text-[#F59E0B] tabular-nums leading-none"
              >
                0 m
              </span>
            </div>
            <div className="w-24 sm:w-32 shrink-0">
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  ref={progressFillMobileRef}
                  className="h-full w-full origin-left rounded-full bg-[#F59E0B]"
                  style={{ transform: 'scaleX(0.03)' }}
                />
              </div>
              <p className="mt-1 text-[10px] text-right text-stone-400 tabular-nums">
                Objetivo 250 m
              </p>
            </div>
          </div>
        </div>

        {/* DESKTOP (>=lg): Columna izquierda con título, contador y 3 checks */}
        <div className="hidden lg:flex lg:col-span-5 flex-col gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
              Ingeniería hidráulica solar
            </span>
            <h2 className="mt-2 font-display font-extrabold text-4xl text-white leading-tight">
              Bombeo solar en pozos profundos de olivar
            </h2>
          </div>

          <div className="rounded-2xl bg-[#0E1712] border border-white/10 p-6">
            <span className="text-xs uppercase tracking-wider text-stone-400">
              Profundidad de pozo / caudal
            </span>
            <p className="mt-1.5 font-display font-extrabold text-5xl text-[#F59E0B] tabular-nums">
              <span ref={counterDesktopRef}>0 m</span>
            </p>
          </div>

          <ul className="space-y-4">
            {CHECK_ITEMS.map((text, idx) => (
              <li key={text} className="flex items-start gap-3">
                <span
                  ref={(el) => {
                    checkCircleDesktopRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="w-6 h-6 rounded-full border-2 border-white/30 flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-300"
                >
                  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
                    <path
                      ref={(el) => {
                        checkTickDesktopRefs.current[idx] = el;
                      }}
                      d="M3.5 8.5L6.5 11.5L12.5 4.5"
                      stroke="#0E1712"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        strokeDasharray: 24,
                        strokeDashoffset: 24,
                        opacity: 0,
                        transition: 'stroke-dashoffset 0.35s ease, opacity 0.25s ease',
                      }}
                    />
                  </svg>
                </span>
                <span
                  ref={(el) => {
                    checkTextDesktopRefs.current[idx] = el;
                  }}
                  className="text-base leading-snug transition-colors duration-300 text-stone-200/55"
                >
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* DIBUJO SVG INTERACTIVO (Centro en móvil, Derecha en desktop) */}
        <div className="flex-1 min-h-0 lg:flex-none lg:col-span-7 flex items-center justify-center">
          <div className="w-full h-full max-h-full lg:h-[min(500px,68vh)] rounded-2xl sm:rounded-3xl bg-[#0E1712] border border-white/10 p-2 sm:p-4 shadow-2xl flex items-center justify-center overflow-hidden">
            <svg
              viewBox="0 0 600 420"
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-full max-h-full block"
              role="img"
              aria-label="Animación de corte geológico del bombeo solar en olivar hasta 250 metros"
            >
              <defs>
                {/* Degradados del suelo, agua y luz */}
                <linearGradient id="skyDawnGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0E1712" />
                  <stop offset="100%" stopColor="#1E3224" />
                </linearGradient>

                <linearGradient id="waterColumnGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0284C7" />
                  <stop offset="45%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#0EA5E9" />
                </linearGradient>

                <linearGradient id="waterShineGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0" />
                  <stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0" />
                </linearGradient>

                <linearGradient id="aquiferGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0284C7" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#0C4A6E" stopOpacity="0.98" />
                </linearGradient>

                {/* Clip para contener la columna de agua estrictamente dentro del tubo */}
                <clipPath id="pipeBoreClip">
                  <rect x="276" y="142" width="16" height="566" />
                </clipPath>

                {/* Clip del área subterránea / acuífero */}
                <clipPath id="aquiferChamberClip">
                  <rect x="0" y="685" width="600" height="175" />
                </clipPath>
              </defs>

              {/* Mundo geológico continuo (y = 0..860) movido con transform Y por GSAP */}
              <g ref={worldRef}>
                {/* 1. SUPERFICIE (y = 0 .. 145) */}
                <rect x="0" y="0" width="600" height="145" fill="url(#skyDawnGrad)" />

                {/* Sol ámbar naciente */}
                <g ref={sunGroupRef}>
                  <circle cx="78" cy="68" r="28" fill="#F59E0B" fillOpacity="0.18" />
                  <circle cx="78" cy="68" r="18" fill="#F59E0B" />
                </g>

                {/* Rayos hacia el panel solar */}
                <g ref={sunRaysRef} stroke="#FCD34D" strokeLinecap="round">
                  <line x1="94" y1="74" x2="152" y2="92" strokeWidth="1.6" strokeOpacity="0.85" />
                  <line x1="90" y1="81" x2="146" y2="105" strokeWidth="1.4" strokeOpacity="0.7" />
                  <line x1="97" y1="67" x2="164" y2="85" strokeWidth="1.2" strokeOpacity="0.65" />
                </g>

                {/* Estructura y placa fotovoltaica solar */}
                <line x1="172" y1="126" x2="172" y2="145" stroke="#94A3B8" strokeWidth="4" />
                <polygon
                  points="132,126 156,82 214,82 190,126"
                  fill="#0F172A"
                  stroke="#64748B"
                  strokeWidth="2"
                />
                {/* Brillo del panel al recibir el sol */}
                <polygon
                  ref={panelGlowRef}
                  points="135,123 158,85 210,85 188,123"
                  fill="#F59E0B"
                  fillOpacity="0.24"
                  stroke="#F59E0B"
                  strokeWidth="2"
                />
                {/* Celdas fotovoltaicas */}
                <line x1="162" y1="84" x2="148" y2="124" stroke="#334155" strokeWidth="1" />
                <line x1="184" y1="84" x2="170" y2="124" stroke="#334155" strokeWidth="1" />
                <line x1="145" y1="104" x2="200" y2="104" stroke="#334155" strokeWidth="1" />

                {/* Cable superficial de placa al pozo (base oscura + pulso ámbar stroke-dashoffset) */}
                <path
                  d="M 190 124 L 222 124 L 222 140 L 268 140 L 268 155"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  ref={cableGlowRef}
                  d="M 190 124 L 222 124 L 222 140 L 268 140 L 268 155"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Badge "Adiós al gasóleo" en cielo derecho */}
                <g ref={adiosBadgeRef}>
                  <rect
                    x="418"
                    y="16"
                    width="162"
                    height="28"
                    rx="14"
                    fill="#16261C"
                    stroke="#F59E0B"
                    strokeWidth="1.2"
                  />
                  <text
                    x="499"
                    y="34"
                    textAnchor="middle"
                    fill="#FCD34D"
                    fontSize="11.5"
                    fontWeight="800"
                    letterSpacing="0.04em"
                  >
                    ADIÓS AL GASÓLEO ✓
                  </text>
                </g>

                {/* SILUETAS DE OLIVOS ANDALUCES (copa irregular orgánica + tronco retorcido) */}
                {OLIVE_TREES.map((tree, idx) => (
                  <g key={tree.x} transform={`translate(${tree.x}, 0)`}>
                    <g
                      ref={(el) => {
                        oliveTreeGroupRefs.current[idx] = el;
                      }}
                    >
                      {/* Tronco retorcido andaluz y ramas principales */}
                      <path
                        d="M -4 145 Q -6 130 -2 120 Q -8 112 -14 106 M 4 145 Q 5 129 2 119 Q 8 111 13 105 M -2 122 Q 0 112 1 102"
                        fill="none"
                        stroke="#78350F"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M -4 145 L 4 145 L 3 121 L -3 121 Z"
                        fill="#78350F"
                      />

                      {/* Estado inicial: copa gris apagada */}
                      <g fill="#475569" opacity="0.72">
                        <path d="M -28 103 C -32 89, -18 76, -4 79 C 2 71, 22 73, 25 86 C 34 90, 32 106, 20 109 C 11 113, -15 113, -28 103 Z" />
                        <path d="M -18 88 C -14 78, 4 74, 15 84 C 19 92, 4 98, -11 94 Z" fill="#64748B" opacity="0.5" />
                      </g>

                      {/* Estado regado: copa verde olivo vivo (revelada por opacity) */}
                      <g
                        ref={(el) => {
                          oliveLushCanopyRefs.current[idx] = el;
                        }}
                      >
                        <path
                          d="M -28 103 C -32 89, -18 76, -4 79 C 2 71, 22 73, 25 86 C 34 90, 32 106, 20 109 C 11 113, -15 113, -28 103 Z"
                          fill="#15803D"
                        />
                        <path
                          d="M -21 97 C -23 86, -11 78, 1 82 C 9 76, 22 82, 22 93 C 23 102, 10 106, -4 104 Z"
                          fill="#22C55E"
                          opacity="0.65"
                        />
                        <path
                          d="M -10 85 C -3 78, 10 79, 15 86 C 8 90, -2 90, -10 85 Z"
                          fill="#86EFAC"
                          opacity="0.45"
                        />
                      </g>
                    </g>
                  </g>
                ))}

                {/* 2. CAPAS GEOLÓGICAS DE TIERRA (y = 145 .. 860) */}
                <rect x="0" y="145" width="600" height="715" fill="#1C1917" />
                {/* Capa superficial de cultivo */}
                <rect x="0" y="145" width="600" height="22" fill="#3F6212" fillOpacity="0.52" />
                {/* Arcilla roja / tierra fértil */}
                <path
                  d="M 0 225 Q 150 245 310 220 T 600 232 L 600 860 L 0 860 Z"
                  fill="#29201B"
                />
                {/* Estrato calizo */}
                <path
                  d="M 0 385 Q 180 362 340 392 T 600 375 L 600 860 L 0 860 Z"
                  fill="#1E1B18"
                />
                {/* Roca profunda Sierra Sur */}
                <path
                  d="M 0 545 Q 200 572 390 540 T 600 560 L 600 860 L 0 860 Z"
                  fill="#111827"
                  fillOpacity="0.65"
                />

                {/* 3. ACUÍFERO SUBTERRÁNEO (-250 m) CON OLAS ANIMADAS SUAVES */}
                <g clipPath="url(#aquiferChamberClip)">
                  <rect x="0" y="695" width="600" height="165" fill="url(#aquiferGrad)" />
                  <path
                    ref={aquiferWaveARef}
                    d="M 0 698 Q 37.5 688 75 698 T 150 698 T 225 698 T 300 698 T 375 698 T 450 698 T 525 698 T 600 698 T 675 698 L 675 745 L 0 745 Z"
                    fill="#38BDF8"
                    fillOpacity="0.34"
                  />
                  <path
                    ref={aquiferWaveBRef}
                    d="M -75 704 Q -37.5 696 0 704 T 75 704 T 150 704 T 225 704 T 300 704 T 375 704 T 450 704 T 525 704 T 600 704 L 600 755 L -75 755 Z"
                    fill="#0EA5E9"
                    fillOpacity="0.45"
                  />
                  <text
                    x="572"
                    y="788"
                    textAnchor="end"
                    fill="#BAE6FD"
                    fontSize="13"
                    fontWeight="800"
                    letterSpacing="0.06em"
                  >
                    ACUÍFERO SUBTERRÁNEO · 250 m
                  </text>
                </g>

                {/* 4. MARCAS DE PROFUNDIDAD A LOS LADOS (50 m, 100 m, 150 m, 200 m, 250 m) */}
                {DEPTH_MARKS.map((mark, idx) => (
                  <g key={mark.meters}>
                    <line
                      ref={(el) => {
                        depthMarkerLineRefs.current[idx] = el;
                      }}
                      x1="210"
                      y1={mark.y}
                      x2="262"
                      y2={mark.y}
                      stroke="#475569"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                      opacity="0.45"
                    />
                    <text
                      ref={(el) => {
                        depthMarkerTextRefs.current[idx] = el;
                      }}
                      x="202"
                      y={mark.y + 4}
                      textAnchor="end"
                      fill="#94A3B8"
                      fontSize="12"
                      fontWeight="800"
                      opacity="0.5"
                    >
                      -{mark.meters} m
                    </text>
                  </g>
                ))}

                {/* 5. POZO Y TUBERÍA VISIBLE CON PAREDES GRIS OSCURO + RELLENO DE AGUA AZUL */}
                {/* Encamisado externo del pozo */}
                <rect
                  x="262"
                  y="145"
                  width="44"
                  height="610"
                  fill="#090D0B"
                  stroke="#334155"
                  strokeWidth="2"
                />

                {/* Cable sumergible ámbar acompañando a la bomba hasta el acuífero */}
                <line
                  ref={subCableRef}
                  x1="268"
                  y1="155"
                  x2="268"
                  y2="710"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                />

                {/* Cuerpo visible de la tubería hidráulica (paredes gris acero) */}
                <rect
                  x="273"
                  y="140"
                  width="22"
                  height="570"
                  fill="#1E293B"
                  stroke="#64748B"
                  strokeWidth="1.8"
                  rx="2"
                />
                {/* Interior hueco del tubo */}
                <rect x="276" y="142" width="16" height="566" fill="#0F172A" />

                {/* COLUMNA DE AGUA AZUL #38BDF8 CON BRILLO (escala desde bottom sin height/top) */}
                <g clipPath="url(#pipeBoreClip)">
                  <g ref={waterPipeRef}>
                    <rect
                      x="276"
                      y="142"
                      width="16"
                      height="566"
                      fill="url(#waterColumnGrad)"
                    />
                    {/* Brillo blanco/celeste que recorre el interior del tubo */}
                    <rect
                      ref={waterPipeShineRef}
                      x="279"
                      y="142"
                      width="5"
                      height="566"
                      fill="url(#waterShineGrad)"
                    />
                  </g>
                </g>

                {/* Collarín de superficie sobre la boca del pozo */}
                <rect
                  x="256"
                  y="136"
                  width="56"
                  height="11"
                  rx="3"
                  fill="#334155"
                  stroke="#94A3B8"
                  strokeWidth="1.2"
                />

                {/* CANAL / TUBERÍA DE RIEGO EN SUPERFICIE HACIA LOS OLIVOS */}
                <rect
                  x="284"
                  y="137"
                  width="260"
                  height="7"
                  rx="3.5"
                  fill="#1E293B"
                  stroke="#475569"
                  strokeWidth="1"
                />
                <g ref={irrigationChannelRef}>
                  <rect
                    x="284"
                    y="138"
                    width="256"
                    height="5"
                    rx="2.5"
                    fill="#38BDF8"
                  />
                  <rect
                    x="288"
                    y="139"
                    width="248"
                    height="1.6"
                    fill="#E0F2FE"
                    opacity="0.85"
                  />
                </g>

                {/* Gotas de agua cayendo sobre el suelo del olivar */}
                <g ref={waterDropsGroupRef} fill="#7DD3FC">
                  {OLIVE_TREES.map((t) => (
                    <g key={t.x}>
                      <path
                        d={`M ${t.x - 10} 145 C ${t.x - 13} 151, ${t.x - 13} 154, ${t.x - 10} 154 C ${t.x - 7} 154, ${t.x - 7} 151, ${t.x - 10} 145 Z`}
                      />
                      <path
                        d={`M ${t.x + 8} 147 C ${t.x + 5} 153, ${t.x + 5} 156, ${t.x + 8} 156 C ${t.x + 11} 156, ${t.x + 11} 153, ${t.x + 8} 147 Z`}
                      />
                    </g>
                  ))}
                </g>

                {/* 6. BURBUJAS EN EL ACUÍFERO AL ARRANCAR LA BOMBA */}
                <g ref={bubblesGroupRef} fill="#BAE6FD" fillOpacity="0.85">
                  <circle cx="256" cy="730" r="3" />
                  <circle cx="312" cy="724" r="3.5" />
                  <circle cx="250" cy="712" r="2.2" />
                  <circle cx="318" cy="740" r="2.5" />
                  <circle cx="262" cy="746" r="2.8" />
                </g>

                {/* 7. BOMBA SUMERGIBLE CILÍNDRICA CON LED VERDE (baja de y=0 a y=550) */}
                <g ref={pumpGroupRef}>
                  {/* Cuerpo cilíndrico metálico */}
                  <rect
                    x="275"
                    y="155"
                    width="18"
                    height="44"
                    rx="4"
                    fill="#475569"
                    stroke="#CBD5E1"
                    strokeWidth="1.2"
                  />
                  {/* Tapa superior hidráulica */}
                  <rect x="277" y="152" width="14" height="5" rx="1.5" fill="#F59E0B" />
                  {/* Rejilla de aspiración */}
                  <line x1="278" y1="166" x2="290" y2="166" stroke="#0F172A" strokeWidth="1.8" />
                  <line x1="278" y1="171" x2="290" y2="171" stroke="#0F172A" strokeWidth="1.8" />
                  <line x1="278" y1="176" x2="290" y2="176" stroke="#0F172A" strokeWidth="1.8" />
                  {/* Base LED apagada + Halo + LED Verde al encenderse */}
                  <circle cx="284" cy="187" r="3.2" fill="#1E293B" />
                  <circle
                    ref={pumpLedHaloRef}
                    cx="284"
                    cy="187"
                    r="7"
                    fill="#22C55E"
                    fillOpacity="0.4"
                  />
                  <circle ref={pumpLedRef} cx="284" cy="187" r="3.2" fill="#22C55E" />
                </g>
              </g>
            </svg>
          </div>
        </div>

        {/* MÓVIL (<lg): 3 checks compactos DEBAJO del dibujo */}
        <ul className="lg:hidden shrink-0 space-y-1.5 pb-1">
          {CHECK_ITEMS.map((text, idx) => (
            <li
              key={text}
              ref={(el) => {
                checkRowMobileRefs.current[idx] = el;
              }}
              className="flex items-center gap-2.5 rounded-xl bg-[#0E1712]/80 border border-white/10 px-3 py-1.5 transition-[opacity,transform,border-color] duration-300"
              style={{ opacity: 0.32, transform: 'translateY(3px)' }}
            >
              <span
                ref={(el) => {
                  checkCircleMobileRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="w-4 h-4 rounded-full border-2 border-white/30 flex items-center justify-center shrink-0 transition-colors duration-300"
              >
                <svg viewBox="0 0 16 16" className="w-2.5 h-2.5" fill="none">
                  <path
                    ref={(el) => {
                      checkTickMobileRefs.current[idx] = el;
                    }}
                    d="M3.5 8.5L6.5 11.5L12.5 4.5"
                    stroke="#0E1712"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      strokeDasharray: 24,
                      strokeDashoffset: 24,
                      opacity: 0,
                      transition: 'stroke-dashoffset 0.35s ease, opacity 0.25s ease',
                    }}
                  />
                </svg>
              </span>
              <span
                ref={(el) => {
                  checkTextMobileRefs.current[idx] = el;
                }}
                className="text-[11px] sm:text-xs font-medium leading-tight text-stone-200/55 transition-colors duration-300"
              >
                {text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
