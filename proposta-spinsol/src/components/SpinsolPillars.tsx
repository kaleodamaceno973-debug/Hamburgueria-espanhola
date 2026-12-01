import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, FileCheck2, Award, Headphones, Check } from 'lucide-react';
import {
  BLUE_BENEFITS,
  CREDENTIALS_LIST,
  THREE_PILLARS,
} from '../data/spinsolData';

gsap.registerPlugin(ScrollTrigger);

function renderBenefitIcon(kind: string) {
  const cls = 'h-6 w-6 text-[#F8D500]';
  switch (kind) {
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'file':
      return <FileCheck2 className={cls} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
    default:
      return <Headphones className={cls} aria-hidden="true" />;
  }
}

export function SpinsolPillars() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.pillar-top-bar').forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      gsap.from('.pillar-block', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.pillars-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* SECTION 3: Franja azul #0242C0 con 4 beneficios */}
      <section className="bg-[#0242C0] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {BLUE_BENEFITS.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-4"
              >
                <div className="h-14 w-14 rounded-full border-2 border-[#F8D500] bg-[#01349A] flex items-center justify-center shrink-0">
                  {renderBenefitIcon(item.icon)}
                </div>
                <div>
                  <h2 className="font-sans font-extrabold text-sm sm:text-base uppercase tracking-wide text-white leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-sm text-white/85 mt-1">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Mostramos · Hacemos · Avanzamos */}
      <section id="pilares" className="bg-white py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="pillars-grid grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {THREE_PILLARS.map((pillar) => (
              <article
                key={pillar.num}
                className="pillar-block flex flex-col"
              >
                <div
                  aria-hidden="true"
                  className="pillar-top-bar h-1.5 w-full rounded-full bg-[#F8D500] origin-left mb-6"
                />
                <span className="font-display font-extrabold text-3xl text-[#F8D500] tabular-nums mb-2">
                  {pillar.num}
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0242C0] mb-4">
                  {pillar.title}
                </h2>
                <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                  {pillar.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Empresa registrada y certificada como instaladora */}
      <section id="credenciales" className="bg-[#F7F7F7] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.4vw,2.65rem)] leading-[1.12] text-[#0242C0] mb-5">
                Empresa registrada y certificada como instaladora
              </h2>
              <p className="text-base text-[#555555] leading-relaxed">
                Nuestra aventura empezó en septiembre de 2024 con la idea de
                cambiar el sector: mostrando seriedad y profesionalidad. Para
                eso contamos con departamento de ingeniería, equipo propio de
                instaladores y un servicio posventa que te acompaña en todo
                momento.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[18px] bg-white border border-neutral-200 border-l-4 border-l-[#F8D500] p-7 sm:p-9 shadow-spinsol-card">
                <h3 className="font-display font-extrabold text-xl text-[#1A1A1A] mb-5">
                  Nuestras credenciales
                </h3>
                <ul className="space-y-3.5">
                  {CREDENTIALS_LIST.map((cred) => (
                    <li
                      key={cred}
                      className="flex items-start gap-3 text-sm sm:text-base font-medium text-[#1A1A1A]"
                    >
                      <span className="h-6 w-6 rounded-full bg-[#FFF6CC] text-[#0242C0] inline-flex items-center justify-center shrink-0 mt-0.5">
                        <Check
                          className="h-4 w-4 text-[#F8D500] stroke-[3]"
                          aria-hidden="true"
                        />
                      </span>
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
