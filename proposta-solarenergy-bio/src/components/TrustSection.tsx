import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, FileCheck2, CheckCircle2, Sun, Award, Clock } from 'lucide-react';
import {
  TRUST_FIGURES,
  RIBBON_ITEMS,
  WORTH_IT_PILLS,
  PROCESS_STEPS,
} from '../data/solarBioData';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);

function renderRibbonIcon(kind: string) {
  const cls = 'h-4 w-4 text-[#FDB813] shrink-0';
  switch (kind) {
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'file':
      return <FileCheck2 className={cls} aria-hidden="true" />;
    case 'check':
      return <CheckCircle2 className={cls} aria-hidden="true" />;
    case 'sun':
      return <Sun className={cls} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
    default:
      return <Clock className={cls} aria-hidden="true" />;
  }
}

export function TrustSection() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Section 3 counters
      gsap.utils.toArray<HTMLElement>('.trust-counter-num').forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const suffix = el.dataset.suffix || '';
        if (!target) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val).toLocaleString('es-ES')}${suffix}`;
          },
        });
      });

      // Section 4 pills appear one by one
      gsap.from('.worth-pill', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.16,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.worth-pills-wrap',
          start: 'top 84%',
          once: true,
        },
      });

      // Section 5 progress line draw + step fade-up
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.steps-grid-wrap',
              start: 'top 80%',
              end: 'bottom 65%',
              scrub: true,
            },
          }
        );
      }

      gsap.from('.process-step-card', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.steps-grid-wrap',
          start: 'top 82%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const repeatedRibbon = [...RIBBON_ITEMS, ...RIBBON_ITEMS];

  return (
    <div ref={rootRef}>
      {/* SECTION 3: Cifras de confianza + Cinta deslizante */}
      <section
        id="cifras"
        className="bg-white text-[#131313] pt-16 pb-12 sm:pt-20 sm:pb-14 border-b border-neutral-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {TRUST_FIGURES.map((item) => (
              <div
                key={item.id}
                className="rounded-[20px] bg-[#F7F8F9] border border-neutral-200/80 p-6 flex flex-col justify-between"
              >
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#FDB813] tabular-nums mb-2">
                  {item.targetNumber ? (
                    <span
                      className="trust-counter-num"
                      data-target={item.targetNumber}
                      data-suffix={item.suffix || ''}
                    >
                      {item.value}
                    </span>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </div>
                <p className="text-sm text-[#131313] font-medium leading-snug">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#525252] text-center max-w-3xl mx-auto">
            IDAE y BORME son fuentes oficiales. La póliza de RC es documentación
            aportada por la empresa y la garantía es una condición contractual.
          </p>
        </div>

        {/* Cinta deslizante con iconos */}
        <div className="mt-10 bg-[#131313] text-white py-3.5 overflow-hidden">
          <div className="flex w-max animate-solar-ribbon items-center gap-10 whitespace-nowrap">
            {repeatedRibbon.map((entry, idx) => (
              <div
                key={`${entry.text}-${idx}`}
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium px-2"
              >
                {renderRibbonIcon(entry.icon)}
                <span>{entry.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: ¿Vale la pena poner placas en mi casa? */}
      <section className="bg-[#F7F8F9] text-[#131313] py-16 sm:py-22">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 text-center">
          <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.4vw,2.65rem)] leading-[1.12] text-[#131313] mb-8">
            ¿Vale la pena poner placas en mi casa?
          </h2>

          <div className="worth-pills-wrap flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8">
            {WORTH_IT_PILLS.map((pill) => (
              <div
                key={pill.text}
                className="worth-pill inline-flex items-center gap-2 rounded-full bg-[#FFF6D6] border border-[#FDB813]/45 px-5 py-3 text-sm sm:text-base font-semibold text-[#131313] shadow-xs"
              >
                <span aria-hidden="true">{pill.emoji}</span>
                <span>{pill.text}</span>
              </div>
            ))}
          </div>

          <p className="text-base sm:text-lg text-[#525252] leading-relaxed max-w-2xl mx-auto">
            Si cumples estas condiciones, merece la pena estudiar tu caso.
            Revisaremos consumo, tejado y costes antes de estimar el ahorro.
          </p>
        </div>
      </section>

      {/* SECTION 5: Antes de instalar nada, hacemos esto */}
      <section id="proceso" className="bg-white text-[#131313] py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1] text-[#131313]">
              Antes de instalar nada, hacemos esto:
            </h2>
          </div>

          <div className="steps-grid-wrap relative">
            {/* Horizontal scroll-drawn line on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[3px] bg-neutral-200 rounded-full overflow-hidden"
            >
              <div
                ref={progressLineRef}
                className="h-full w-full bg-[#FDB813] origin-left"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((step) => (
                <article
                  key={step.number}
                  className="process-step-card relative rounded-[22px] bg-[#F7F8F9] border border-neutral-200/80 p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="h-14 w-14 rounded-2xl bg-white border-2 border-[#FDB813] flex items-center justify-center text-2xl mb-5 shadow-xs relative z-10">
                      <span aria-hidden="true">{step.emoji}</span>
                    </div>
                    <p className="text-xs font-bold text-[#F2A900] uppercase tracking-wider mb-1">
                      Paso {step.number}
                    </p>
                    <h3 className="font-display font-bold text-lg text-[#131313] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#525252] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <a
              href="#estudio-gratuito"
              onClick={() => solarSound.playTap()}
              className="inline-flex items-center justify-center min-h-[50px] rounded-[18px] border-2 border-[#FDB813] bg-white hover:bg-[#FFF8E1] text-[#131313] font-display font-bold text-sm sm:text-base px-7 py-3 transition-colors"
            >
              Quiero que reviséis mi caso gratis
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
