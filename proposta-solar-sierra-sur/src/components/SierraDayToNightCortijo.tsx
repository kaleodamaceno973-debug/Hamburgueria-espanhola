import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BatteryCharging, Home, Zap } from 'lucide-react';
import { DAY_NIGHT_IMAGES } from '../data/sierraSurData';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

// Silueta real de la Sierra Sur y las lomas en la fotografía 4:3 para ocultar el sol al ponerse
const MOUNTAIN_OCCLUDER_CLIP =
  'polygon(0% 21.2%, 5% 20.2%, 10% 19.2%, 14% 18.6%, 19% 19.3%, 24% 21.2%, 29% 21.5%, 34% 21.0%, 39% 22.5%, 45% 23.0%, 50% 23.2%, 56% 22.2%, 61% 20.0%, 66% 18.8%, 72% 17.2%, 76% 15.4%, 82% 14.5%, 88% 14.2%, 93% 12.5%, 97% 10.8%, 100% 10.5%, 100% 100%, 0% 100%)';

// Máscara exacta de los paneles fotovoltaicos sobre el tejado en la fotografía 4:3
const ROOF_PANELS_CLIP = 'polygon(42.1% 45.3%, 51.2% 39.2%, 77.8% 44.4%, 69.6% 53.6%)';

// Huecos exactos de ventanas y arco de puerta (en % sobre el encuadre 4:3) para sutil parpadeo interior al encenderse
const WINDOW_MASK_REGIONS = [
  { left: '38.4%', top: '58.3%', w: '1.5%', h: '2.2%' },
  { left: '44.3%', top: '50.8%', w: '1.2%', h: '1.8%' },
  { left: '50.3%', top: '52.8%', w: '1.3%', h: '1.9%' },
  { left: '53.7%', top: '59.5%', w: '2.0%', h: '3.2%' },
  { left: '58.0%', top: '54.6%', w: '1.6%', h: '2.8%' },
  { left: '58.3%', top: '63.2%', w: '3.2%', h: '7.4%' },
  { left: '64.1%', top: '56.9%', w: '1.7%', h: '2.8%' },
  { left: '64.0%', top: '65.5%', w: '2.4%', h: '3.8%' },
  { left: '83.7%', top: '55.6%', w: '1.8%', h: '3.0%' },
];

// Microestrellas sutiles (1–2 px, opacidad máx. 0.55) en la franja superior de cielo nocturno
const NIGHT_MICRO_STARS = [
  { left: '9%', top: '6%', size: 1.5, delay: '0.2s' },
  { left: '18%', top: '11%', size: 1, delay: '1.1s' },
  { left: '29%', top: '5%', size: 1.5, delay: '0.6s' },
  { left: '38%', top: '13%', size: 1, delay: '1.7s' },
  { left: '49%', top: '7%', size: 2, delay: '0.4s' },
  { left: '58%', top: '12%', size: 1, delay: '1.4s' },
  { left: '67%', top: '6%', size: 1.5, delay: '0.9s' },
  { left: '76%', top: '10%', size: 1, delay: '1.9s' },
  { left: '86%', top: '5%', size: 1.5, delay: '0.5s' },
  { left: '92%', top: '9%', size: 1, delay: '1.3s' },
];

const FINAL_HEADLINE_WORDS = ['Luz', 'propia,', 'sin', 'depender', 'de', 'la', 'red.'];

export function SierraDayToNightCortijo() {
  const sectionRef = useRef<HTMLElement>(null);

  // Capas de fotografías apiladas (fondo + máscara frontal de montañas para ocultar el sol)
  const sunsetBgRef = useRef<HTMLImageElement>(null);
  const sunsetFgRef = useRef<HTMLImageElement>(null);
  const nightBgRef = useRef<HTMLImageElement>(null);
  const nightFgRef = useRef<HTMLImageElement>(null);

  // Sol real (trayectoria parabólica con transform puro)
  const sunTrackXRef = useRef<HTMLDivElement>(null);
  const sunTrackYRef = useRef<HTMLDivElement>(null);
  const sunBodyRef = useRef<HTMLDivElement>(null);
  const sunSunsetTintRef = useRef<HTMLDivElement>(null);

  // Destellos y reflejo en placas solares
  const lensFlareRef = useRef<HTMLDivElement>(null);
  const panelSheenRef = useRef<HTMLDivElement>(null);

  // Capas nocturnas (estrellas + parpadeo suave en ventanas)
  const starsOverlayRef = useRef<HTMLDivElement>(null);
  const windowsFlickerRef = useRef<HTMLDivElement>(null);

  // Etiqueta inferior dentro de la foto
  const badgePhaseDayRef = useRef<HTMLSpanElement>(null);
  const badgePhaseSunsetRef = useRef<HTMLSpanElement>(null);
  const badgePhaseNightRef = useRef<HTMLSpanElement>(null);
  const badgeBatteryTextRef = useRef<HTMLSpanElement>(null);

  // Tarjeta "Estado de acumuladores" (desktop + móvil, sincronizada con etiqueta)
  const batteryGlowDesktopRef = useRef<HTMLDivElement>(null);
  const batteryPctDesktopRef = useRef<HTMLSpanElement>(null);
  const batteryBarDesktopRef = useRef<HTMLDivElement>(null);
  const batteryStatusDesktopRef = useRef<HTMLParagraphElement>(null);
  const batteryPulseDesktopRef = useRef<HTMLSpanElement>(null);
  const nightFlowDesktopRef = useRef<HTMLDivElement>(null);
  const boltDesktopRef = useRef<HTMLSpanElement>(null);

  const batteryGlowMobileRef = useRef<HTMLDivElement>(null);
  const batteryPctMobileRef = useRef<HTMLSpanElement>(null);
  const batteryBarMobileRef = useRef<HTMLDivElement>(null);
  const batteryStatusMobileRef = useRef<HTMLSpanElement>(null);
  const batteryPulseMobileRef = useRef<HTMLSpanElement>(null);
  const nightFlowMobileRef = useRef<HTMLSpanElement>(null);

  const headlineWordDesktopRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const headlineWordMobileRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const fired100Ref = useRef(false);
  const firedWindowsRef = useRef(false);

  // Precargar las tres imágenes del cortijo (día, atardecer, noche) al montar
  useEffect(() => {
    [DAY_NIGHT_IMAGES.day, DAY_NIGHT_IMAGES.sunset, DAY_NIGHT_IMAGES.night].forEach(
      (src) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
      }
    );
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const updateSunArc = (p: number) => {
      // Trayectoria solar activa de 0 -> 0.72: x de 15% a 80%, parábola de ~15.8% -> cima 12% -> 38% (tras la sierra)
      const u = Math.min(1, Math.max(0, p / 0.72));
      const xPct = 15 + u * 65;
      const yPct = 50.45 * u * u - 28.25 * u + 15.8;

      if (sunTrackXRef.current) {
        sunTrackXRef.current.style.transform = `translate3d(${xPct}%, 0, 0)`;
      }
      if (sunTrackYRef.current) {
        sunTrackYRef.current.style.transform = `translate3d(0, ${yPct}%, 0)`;
      }

      // Al acercarse al atardecer (u 0.6 -> 1), el disco solar se agranda un poco y se tiñe de naranja-rosa
      const sunsetFactor = Math.min(1, Math.max(0, (p - 0.44) / 0.24));
      const sunOpacity =
        prefersReduced || p >= 0.72
          ? 0
          : p <= 0.62
            ? 1
            : Math.max(0, 1 - (p - 0.62) / 0.1);
      const sunScale = 1 + sunsetFactor * 0.26;

      if (sunBodyRef.current) {
        sunBodyRef.current.style.opacity = String(sunOpacity);
        sunBodyRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${sunScale})`;
      }
      if (sunSunsetTintRef.current) {
        sunSunsetTintRef.current.style.opacity = String(sunsetFactor);
      }

      // Destello óptico diagonal solo mientras el sol está alto
      if (lensFlareRef.current) {
        const flareAlpha =
          !prefersReduced && p >= 0.05 && p <= 0.52
            ? Math.sin(((p - 0.05) / 0.47) * Math.PI) * 0.52
            : 0;
        lensFlareRef.current.style.opacity = String(flareAlpha);
        lensFlareRef.current.style.transform = `translate3d(${(u - 0.3) * 14}%, ${(0.5 - u) * 6}%, 0)`;
      }

      // Brillo solar recorriendo las placas del tejado durante la fase de día (0 -> 0.55)
      if (panelSheenRef.current) {
        const dayU = Math.min(1, Math.max(0, p / 0.55));
        const sheenAlpha =
          !prefersReduced && p <= 0.55 ? Math.sin(dayU * Math.PI) * 0.85 : 0;
        panelSheenRef.current.style.opacity = String(sheenAlpha);
        panelSheenRef.current.style.transform = `translate3d(${-40 + dayU * 80}%, 0, 0) skewX(-18deg)`;
      }
    };

    const syncHUD = (p: number) => {
      let batteryPct = 0;
      if (prefersReduced) {
        batteryPct = 100;
      } else if (p <= 0.55) {
        batteryPct = Math.round((p / 0.55) * 100);
      } else if (p <= 0.72) {
        batteryPct = 100;
      } else {
        batteryPct = Math.round(100 - ((p - 0.72) / 0.28) * 30);
      }

      const pctLabel = `${batteryPct} %`;
      const scaleVal = `scaleX(${Math.max(0.03, batteryPct / 100)})`;
      const isComplete = prefersReduced || (p >= 0.55 && p < 0.72);
      const isNight = prefersReduced || p >= 0.72;

      const statusMsg = prefersReduced
        ? 'Energía almacenada para toda la noche'
        : p < 0.55
          ? 'Paneles captando sol en la Sierra Sur y cargando baterías'
          : p < 0.72
            ? 'Energía almacenada para toda la noche'
            : 'Consumo nocturno silencioso desde acumuladores solares';

      // Etiqueta dentro de la foto (siempre el mismo número exacto)
      if (badgeBatteryTextRef.current) {
        badgeBatteryTextRef.current.textContent = `Batería ${pctLabel}`;
      }
      if (badgePhaseDayRef.current) {
        badgePhaseDayRef.current.style.opacity = !prefersReduced && p < 0.55 ? '1' : '0';
      }
      if (badgePhaseSunsetRef.current) {
        badgePhaseSunsetRef.current.style.opacity =
          !prefersReduced && p >= 0.55 && p < 0.72 ? '1' : '0';
      }
      if (badgePhaseNightRef.current) {
        badgePhaseNightRef.current.style.opacity =
          prefersReduced || p >= 0.72 ? '1' : '0';
      }

      // Tarjeta "Estado de acumuladores" (desktop + móvil)
      [batteryPctDesktopRef.current, batteryPctMobileRef.current].forEach((el) => {
        if (el) el.textContent = pctLabel;
      });
      [batteryBarDesktopRef.current, batteryBarMobileRef.current].forEach((bar) => {
        if (bar) {
          bar.style.transform = scaleVal;
          bar.style.background = isComplete
            ? 'linear-gradient(90deg, #16A34A 0%, #22C55E 65%, #86EFAC 100%)'
            : 'linear-gradient(90deg, #D97706 0%, #F59E0B 60%, #FDE047 100%)';
        }
      });

      [batteryGlowDesktopRef.current, batteryGlowMobileRef.current].forEach((glow) => {
        if (glow) glow.style.opacity = isComplete ? '1' : '0';
      });
      [batteryPulseDesktopRef.current, batteryPulseMobileRef.current].forEach((el) => {
        if (el) el.style.opacity = isComplete ? '1' : '0';
      });

      if (batteryStatusDesktopRef.current) {
        batteryStatusDesktopRef.current.textContent = statusMsg;
      }
      if (batteryStatusMobileRef.current) {
        batteryStatusMobileRef.current.textContent = statusMsg;
      }

      if (boltDesktopRef.current) {
        boltDesktopRef.current.style.opacity = p < 0.55 && !prefersReduced ? '1' : '0.35';
        boltDesktopRef.current.style.transform =
          p < 0.55 && !prefersReduced ? 'scale(1.12)' : 'scale(0.95)';
      }

      if (nightFlowDesktopRef.current) {
        nightFlowDesktopRef.current.style.opacity = isNight ? '1' : '0';
        nightFlowDesktopRef.current.style.transform = isNight
          ? 'translate3d(0, 0, 0)'
          : 'translate3d(0, 4px, 0)';
      }
      if (nightFlowMobileRef.current) {
        nightFlowMobileRef.current.style.opacity = isNight ? '1' : '0';
      }

      // Señales sonoras sincronizadas (solo si el usuario ya interactuó)
      if (!prefersReduced) {
        if (p >= 0.55 && !fired100Ref.current) {
          fired100Ref.current = true;
          solarSound.playChargeDing();
        } else if (p < 0.48) {
          fired100Ref.current = false;
        }

        if (p >= 0.73 && !firedWindowsRef.current) {
          firedWindowsRef.current = true;
          solarSound.playWindowWarmClick();
        } else if (p < 0.68) {
          firedWindowsRef.current = false;
        }
      }
    };

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px)',
        isMobile: '(max-width: 1023px)',
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.isDesktop);

        gsap.set([sunsetBgRef.current, sunsetFgRef.current], { opacity: 0 });
        gsap.set([nightBgRef.current, nightFgRef.current], {
          opacity: 0,
          filter: 'brightness(0.86)',
        });
        gsap.set(starsOverlayRef.current, { opacity: 0 });
        gsap.set(windowsFlickerRef.current, { opacity: 0 });

        headlineWordDesktopRefs.current.forEach((w) => {
          if (w) gsap.set(w, { opacity: 0, y: 18 });
        });
        headlineWordMobileRefs.current.forEach((w) => {
          if (w) gsap.set(w, { opacity: 0, y: 10 });
        });

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          onUpdate: () => {
            const p = tl.progress();
            updateSunArc(p);
            syncHUD(p);
          },
          scrollTrigger: prefersReduced
            ? undefined
            : {
                trigger: sectionEl,
                start: 'top top',
                end: isDesktop ? '+=2200' : '+=1600',
                pin: true,
                pinSpacing: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
        });

        // 0.45 – 0.64: Fundido suave Día -> Atardecer (cielo naranja-rosa, sombras largas)
        tl.to(
          [sunsetBgRef.current, sunsetFgRef.current],
          { opacity: 1, duration: 0.16 },
          0.45
        );

        // 0.70 – 0.80: Fundido Atardecer -> Noche (foto cortijo-noche.jpg)
        tl.to(
          [nightBgRef.current, nightFgRef.current],
          { opacity: 1, duration: 0.1 },
          0.7
        );

        // 0.73 – 0.86: Ligero parpadeo y subida de brillo interior de las ventanas (0.6 -> 1)
        tl.to(
          [nightBgRef.current, nightFgRef.current],
          { filter: 'brightness(1)', duration: 0.12 },
          0.73
        );
        tl.to(windowsFlickerRef.current, { opacity: 0.6, duration: 0.03 }, 0.73);
        tl.to(windowsFlickerRef.current, { opacity: 0.38, duration: 0.015 }, 0.76);
        tl.to(windowsFlickerRef.current, { opacity: 0.92, duration: 0.025 }, 0.775);
        tl.to(windowsFlickerRef.current, { opacity: 0.65, duration: 0.015 }, 0.8);
        tl.to(windowsFlickerRef.current, { opacity: 0.85, duration: 0.04 }, 0.815);
        tl.to(starsOverlayRef.current, { opacity: 0.58, duration: 0.14 }, 0.74);

        // 0.84 – 0.99: Titular final palabra por palabra en blanco/ámbar nítido
        FINAL_HEADLINE_WORDS.forEach((_, idx) => {
          const wDesk = headlineWordDesktopRefs.current[idx];
          const wMob = headlineWordMobileRefs.current[idx];
          const wStart = 0.84 + idx * 0.021;
          if (wDesk) {
            tl.to(wDesk, { opacity: 1, y: 0, duration: 0.035 }, wStart);
          }
          if (wMob) {
            tl.to(wMob, { opacity: 1, y: 0, duration: 0.035 }, wStart);
          }
        });

        tl.to({}, { duration: 0.001 }, 0.999);

        if (prefersReduced) {
          tl.progress(1);
          updateSunArc(1);
          syncHUD(1);
        } else {
          updateSunArc(0);
          syncHUD(0);
        }
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="dia-noche"
      ref={sectionRef}
      data-curtain="true"
      className="relative z-40 w-full h-[100svh] bg-[#0E1712] text-white overflow-hidden film-grain flex flex-col justify-center pt-[68px] pb-3 sm:pt-[76px] sm:pb-5 lg:pt-24 lg:pb-8 rounded-t-[32px] shadow-[0_-20px_50px_rgba(0,0,0,0.45)]"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center justify-center gap-2.5 sm:gap-3">
        {/* DESKTOP (>=lg): Titular final palabra por palabra + Tarjeta batería integrada */}
        <div className="hidden lg:flex lg:col-span-5 flex-col gap-6">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
            Del día a la noche · Cortijo aislado
          </div>

          <h2 className="font-display font-extrabold text-4xl xl:text-[2.75rem] text-white leading-[1.08] min-h-[2.3em]">
            {FINAL_HEADLINE_WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                ref={(el) => {
                  headlineWordDesktopRefs.current[idx] = el;
                }}
                className={`inline-block mr-[0.26em] will-change-transform ${
                  word.includes('propia') || word.includes('red')
                    ? 'text-[#F59E0B]'
                    : 'text-white'
                }`}
              >
                {word}
              </span>
            ))}
          </h2>

          <p className="text-base text-stone-300 leading-relaxed">
            Sin línea eléctrica ni costes de enganche: de día cargas tus acumuladores al máximo y por la noche tu cortijo disfruta iluminación y confort completo.
          </p>

          <div className="relative rounded-2xl bg-[#16261C] border border-white/10 p-5 space-y-3 shadow-xl">
            <div
              ref={batteryGlowDesktopRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl border border-emerald-400/65 shadow-[0_0_26px_rgba(34,197,94,0.24)] opacity-0 transition-opacity duration-300"
            />
            <div className="relative flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-stone-100">
                <BatteryCharging className="w-5 h-5 text-[#F59E0B]" aria-hidden="true" />
                <span>Estado de acumuladores</span>
                <span
                  ref={boltDesktopRef}
                  aria-hidden="true"
                  className="inline-flex items-center text-[#F59E0B] transition-all duration-200"
                >
                  <Zap className="w-4 h-4 fill-[#F59E0B]" />
                </span>
              </span>

              <div className="flex items-center gap-2">
                <span
                  ref={batteryPulseDesktopRef}
                  className="opacity-0 transition-opacity duration-300 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Energía almacenada
                </span>
                <span
                  ref={batteryPctDesktopRef}
                  className="font-display font-extrabold text-3xl text-[#F59E0B] tabular-nums"
                >
                  0 %
                </span>
              </div>
            </div>

            <div className="relative h-3.5 rounded-full bg-[#0E1712] overflow-hidden p-0.5 border border-white/10">
              <div
                ref={batteryBarDesktopRef}
                className="relative h-full w-full origin-left rounded-full overflow-hidden will-change-transform"
                style={{
                  transform: 'scaleX(0.03)',
                  background: 'linear-gradient(90deg, #D97706 0%, #F59E0B 60%, #FDE047 100%)',
                }}
              >
                <div className="animate-battery-shine absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent" />
              </div>
            </div>

            <p ref={batteryStatusDesktopRef} className="relative text-xs text-stone-300">
              Paneles captando sol en la Sierra Sur y cargando baterías
            </p>

            <div
              ref={nightFlowDesktopRef}
              className="relative opacity-0 pt-2 border-t border-white/10 flex items-center gap-2.5 text-xs font-semibold text-amber-200 transition-all duration-300 will-change-transform"
            >
              <span className="shrink-0">Batería</span>
              <svg viewBox="0 0 180 14" className="flex-1 h-3.5" aria-hidden="true">
                <line
                  x1="2"
                  y1="7"
                  x2="174"
                  y2="7"
                  stroke="#334155"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <line
                  x1="2"
                  y1="7"
                  x2="174"
                  y2="7"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  className="animate-water-flow"
                />
              </svg>
              <span className="inline-flex items-center gap-1 shrink-0 text-white">
                <Home className="w-3.5 h-3.5 text-[#FFC56B]" aria-hidden="true" />
                Casa
              </span>
            </div>
          </div>
        </div>

        {/* BLOQUE ÚNICO: ESCENA 4:3 COMPLETA SIN RECORTE LATERAL + SOL REAL TRAS LA SIERRA + 3 FOTOS APILADAS */}
        <div className="w-full lg:col-span-7 flex flex-col justify-center items-center gap-2 sm:gap-2.5">
          <div className="lg:hidden w-full shrink-0 flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F59E0B]">
              Del día a la noche · Cortijo aislado
            </span>
          </div>

          <div className="relative w-full max-w-[min(100%,calc(48svh*1.3333))] lg:max-w-[min(100%,calc(min(510px,66vh)*1.3333))] aspect-[4/3] mx-auto rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-[#050814] shadow-2xl">
            {/* CAPA 0 (Fondo): Las 3 fotografías apiladas con encuadre idéntico (Día -> Atardecer -> Noche) */}
            <img
              src={DAY_NIGHT_IMAGES.day}
              alt="Cortijo andaluz con placas solares de día en la Sierra Sur"
              loading="eager"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover select-none"
            />
            <img
              ref={sunsetBgRef}
              src={DAY_NIGHT_IMAGES.sunset}
              alt="Cortijo andaluz al atardecer con cielo naranja-rosa"
              loading="eager"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover opacity-0 will-change-[opacity] select-none"
            />
            <img
              ref={nightBgRef}
              src={DAY_NIGHT_IMAGES.night}
              alt="Cortijo andaluz iluminado por la noche bajo las estrellas"
              loading="eager"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover opacity-0 will-change-[opacity,filter] select-none"
            />

            {/* CAPA 1 (Cielo): SOL REAL en trayectoria parabólica (detrás de la máscara de la Sierra) */}
            <div
              ref={sunTrackXRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 will-change-transform"
              style={{ transform: 'translate3d(15%, 0, 0)' }}
            >
              <div
                ref={sunTrackYRef}
                className="absolute inset-0 will-change-transform"
                style={{ transform: 'translate3d(0, 15.8%, 0)' }}
              >
                <div
                  ref={sunBodyRef}
                  className="absolute top-0 left-0 w-[26%] aspect-square flex items-center justify-center will-change-transform"
                  style={{ transform: 'translate3d(-50%, -50%, 0) scale(1)' }}
                >
                  {/* Resplandor atmosférico amplio en modo screen */}
                  <div
                    className="absolute inset-0 rounded-full mix-blend-screen"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255,214,130,0.48) 0%, rgba(245,158,11,0.18) 42%, rgba(245,158,11,0) 72%)',
                    }}
                  />
                  {/* Tinte atardecer naranja-rosa alrededor del disco */}
                  <div
                    ref={sunSunsetTintRef}
                    className="absolute inset-[10%] rounded-full mix-blend-screen opacity-0 will-change-[opacity]"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(249,115,22,0.72) 0%, rgba(244,63,94,0.42) 48%, rgba(244,63,94,0) 75%)',
                    }}
                  />
                  {/* Halo radial #FFC24D -> transparente */}
                  <div
                    className="absolute w-[44%] h-[44%] rounded-full mix-blend-screen"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255,194,77,0.92) 0%, rgba(255,194,77,0.4) 55%, rgba(255,194,77,0) 100%)',
                    }}
                  />
                  {/* Disco solar pequeño (~5% del ancho del encuadre) con núcleo #FFF6D5 */}
                  <div
                    className="relative w-[19.2%] h-[19.2%] rounded-full shadow-[0_0_16px_rgba(255,246,213,0.95)]"
                    style={{
                      background:
                        'radial-gradient(circle, #FFF6D5 0%, #FFE58F 60%, #FFC24D 100%)',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* CAPA 2 (Oclusor de Montañas + Cortijo): misma foto recortada por la cresta real de la Sierra Sur */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              style={{ clipPath: MOUNTAIN_OCCLUDER_CLIP }}
            >
              <img
                src={DAY_NIGHT_IMAGES.day}
                alt=""
                loading="eager"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover select-none"
              />
              <img
                ref={sunsetFgRef}
                src={DAY_NIGHT_IMAGES.sunset}
                alt=""
                loading="eager"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-0 will-change-[opacity] select-none"
              />
              <img
                ref={nightFgRef}
                src={DAY_NIGHT_IMAGES.night}
                alt=""
                loading="eager"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-0 will-change-[opacity,filter] select-none"
              />
            </div>

            {/* CAPA 3: Destello en placas solares del tejado + lens flare suave + estrellas 1-2px + ligero parpadeo interior */}
            {/* Reflejo solar recorriendo las placas del tejado */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[24]"
              style={{ clipPath: ROOF_PANELS_CLIP }}
            >
              <div
                ref={panelSheenRef}
                className="absolute inset-y-0 left-[38%] w-[26%] mix-blend-screen opacity-0 will-change-transform"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,246,213,0.65) 50%, rgba(255,255,255,0) 100%)',
                }}
              />
            </div>

            {/* Lens flare suave (3 círculos translúcidos en diagonal cuando el sol está alto) */}
            <div
              ref={lensFlareRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[25] opacity-0 mix-blend-screen will-change-transform"
            >
              <span
                className="absolute w-7 h-7 sm:w-9 sm:h-9 rounded-full"
                style={{
                  left: '44%',
                  top: '27%',
                  background:
                    'radial-gradient(circle, rgba(255,232,175,0.42) 0%, rgba(255,194,77,0) 72%)',
                }}
              />
              <span
                className="absolute w-4 h-4 sm:w-5 sm:h-5 rounded-full"
                style={{
                  left: '51%',
                  top: '35%',
                  background:
                    'radial-gradient(circle, rgba(255,250,220,0.48) 0%, rgba(255,194,77,0) 75%)',
                }}
              />
              <span
                className="absolute w-10 h-10 sm:w-12 sm:h-12 rounded-full"
                style={{
                  left: '57%',
                  top: '42%',
                  background:
                    'radial-gradient(circle, rgba(253,186,116,0.28) 0%, rgba(245,158,11,0) 72%)',
                }}
              />
            </div>

            {/* Microestrellas sutiles (1–2 px, opacidad máx. 0.58) en el cielo de noche */}
            <div
              ref={starsOverlayRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[25] opacity-0 will-change-[opacity]"
            >
              {NIGHT_MICRO_STARS.map((s, idx) => (
                <span
                  key={idx}
                  className="animate-star-twinkle absolute rounded-full bg-amber-50/90"
                  style={{
                    left: s.left,
                    top: s.top,
                    width: `${s.size}px`,
                    height: `${s.size}px`,
                    animationDelay: s.delay,
                  }}
                />
              ))}
            </div>

            {/* Capa de luz cálida suave estrictamente recortada a las ventanas para simular encendido (0.6 -> 1) */}
            <div
              ref={windowsFlickerRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[26] opacity-0 mix-blend-screen will-change-[opacity]"
            >
              {WINDOW_MASK_REGIONS.map((win, idx) => (
                <span
                  key={idx}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-[2px]"
                  style={{
                    left: win.left,
                    top: win.top,
                    width: win.w,
                    height: win.h,
                    background:
                      'radial-gradient(circle, rgba(255,228,165,0.62) 0%, rgba(255,197,107,0.28) 65%, rgba(255,197,107,0) 100%)',
                  }}
                />
              ))}
            </div>

            {/* Etiqueta inferior sincronizada dentro de la foto */}
            <div className="absolute inset-x-0 bottom-0 z-30 pointer-events-none p-2.5 sm:p-4">
              <div className="rounded-xl sm:rounded-2xl bg-[#0E1712]/85 backdrop-blur-md border border-white/15 px-3 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between gap-2 text-[11px] sm:text-xs font-semibold">
                <div className="relative h-4 sm:h-5 flex-1 overflow-hidden">
                  <span
                    ref={badgePhaseDayRef}
                    className="absolute inset-0 flex items-center text-[#F59E0B] truncate transition-opacity duration-300"
                  >
                    Modo Día · Generación solar y carga
                  </span>
                  <span
                    ref={badgePhaseSunsetRef}
                    className="absolute inset-0 flex items-center text-emerald-400 truncate opacity-0 transition-opacity duration-300"
                  >
                    Atardecer · Energía almacenada
                  </span>
                  <span
                    ref={badgePhaseNightRef}
                    className="absolute inset-0 flex items-center text-amber-200 truncate opacity-0 transition-opacity duration-300"
                  >
                    Modo Noche · Consumo desde baterías
                  </span>
                </div>

                <span
                  ref={badgeBatteryTextRef}
                  className="shrink-0 text-white font-bold tabular-nums"
                >
                  Batería 0 %
                </span>
              </div>
            </div>
          </div>

          {/* MÓVIL (<lg): Titular final palabra por palabra + Tarjeta batería compacta */}
          <div className="lg:hidden w-full shrink-0 space-y-2">
            <h2 className="font-display font-extrabold text-lg sm:text-xl leading-tight min-h-[1.35em]">
              {FINAL_HEADLINE_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  ref={(el) => {
                    headlineWordMobileRefs.current[idx] = el;
                  }}
                  className={`inline-block mr-[0.25em] will-change-transform ${
                    word.includes('propia') || word.includes('red')
                      ? 'text-[#F59E0B]'
                      : 'text-white'
                  }`}
                >
                  {word}
                </span>
              ))}
            </h2>

            <div className="relative rounded-xl bg-[#16261C] border border-white/10 px-3.5 py-2.5 space-y-1.5">
              <div
                ref={batteryGlowMobileRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl border border-emerald-400/65 shadow-[0_0_20px_rgba(34,197,94,0.22)] opacity-0 transition-opacity duration-300"
              />
              <div className="relative flex items-center justify-between text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 text-stone-100">
                  <BatteryCharging className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                  <span>Estado de acumuladores</span>
                  <span
                    ref={batteryPulseMobileRef}
                    className="opacity-0 transition-opacity duration-300 inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Lista
                  </span>
                </span>
                <span
                  ref={batteryPctMobileRef}
                  className="font-display font-extrabold text-xl text-[#F59E0B] tabular-nums"
                >
                  0 %
                </span>
              </div>

              <div className="relative h-2.5 rounded-full bg-[#0E1712] overflow-hidden p-0.5 border border-white/10">
                <div
                  ref={batteryBarMobileRef}
                  className="relative h-full w-full origin-left rounded-full overflow-hidden will-change-transform"
                  style={{
                    transform: 'scaleX(0.03)',
                    background:
                      'linear-gradient(90deg, #D97706 0%, #F59E0B 60%, #FDE047 100%)',
                  }}
                >
                  <div className="animate-battery-shine absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent" />
                </div>
              </div>

              <div className="relative flex items-center justify-between gap-2 text-[10px] text-stone-300">
                <span ref={batteryStatusMobileRef} className="truncate">
                  Paneles captando sol en la Sierra Sur y cargando baterías
                </span>
                <span
                  ref={nightFlowMobileRef}
                  className="shrink-0 inline-flex items-center gap-1 text-amber-300 font-semibold transition-opacity duration-200"
                  style={{ opacity: 0 }}
                >
                  <Zap className="w-3 h-3" aria-hidden="true" />
                  <span>Batería → Casa</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
