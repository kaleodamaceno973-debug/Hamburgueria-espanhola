import { useEffect, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_IMAGES, COMPANY_INFO, DIFFERENTIALS, getWhatsAppUrl } from '../data/solarez';
import { ResilientImage } from './ResilientImage';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface TiltCardProps {
  metric: string;
  title: string;
  description: string;
}

function TiltDifferentialCard({ metric, title, description }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    'perspective(900px) rotateX(0deg) rotateY(0deg)'
  );

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(900px) rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(
        px * 9
      ).toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`
    );
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={() =>
        setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)')
      }
      style={{ transform }}
      className="rounded-[22px] border border-line-light bg-cream-card p-6 shadow-soft-light transition-transform duration-200 ease-out will-change-transform"
    >
      <span className="font-display text-sm font-bold text-forest-mid block mb-3">
        {metric}
      </span>
      <h3 className="font-display text-lg font-bold text-ink-dark mb-2">
        {title}
      </h3>
      <p className="text-sm text-ink-dark-muted leading-relaxed">{description}</p>
    </div>
  );
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.about-clip-img').forEach((el, i) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(18% 0% 0% 0%)', opacity: 0.6 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );

        gsap.to(el.querySelector('img'), {
          yPercent: i % 2 === 0 ? -8 : 8,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="quienes-somos"
      className="bg-cream text-ink-dark py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center mb-16 sm:mb-20">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-start">
            <div className="about-clip-img col-span-2 aspect-[16/10] overflow-hidden rounded-[22px] bg-forest">
              <ResilientImage
                src={ABOUT_IMAGES[0].src}
                alt={ABOUT_IMAGES[0].alt}
                className="h-[116%] w-full object-cover will-change-transform"
              />
            </div>
            <div className="about-clip-img aspect-[4/3] overflow-hidden rounded-[22px] bg-forest">
              <ResilientImage
                src={ABOUT_IMAGES[1].src}
                alt={ABOUT_IMAGES[1].alt}
                className="h-[116%] w-full object-cover will-change-transform"
              />
            </div>
            <div className="about-clip-img aspect-[4/3] overflow-hidden rounded-[22px] bg-forest translate-y-4">
              <ResilientImage
                src={ABOUT_IMAGES[2].src}
                alt={ABOUT_IMAGES[2].alt}
                className="h-[116%] w-full object-cover will-change-transform"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <p className="text-xs sm:text-sm font-semibold text-forest-mid mb-3">
              Quiénes somos
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.06] text-ink-dark mb-6">
              Ingeniería solar cercana,{' '}
              <span className="text-gradient-solar-light">
                sin intermediarios.
              </span>
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-ink-dark-muted leading-relaxed mb-8">
              <p>
                En <strong className="text-ink-dark font-semibold">{COMPANY_INFO.name}</strong>{' '}
                llevamos {COMPANY_INFO.yearsExperience} años ayudando a familias y
                pymes de {COMPANY_INFO.city} y toda Andalucía a producir su propia
                electricidad con placas solares de primeras marcas.
              </p>
              <p>
                Nuestro equipo propio se encarga de todo: visita técnica,
                instalación limpia en 1 día, gestión de subvenciones, bonificación
                del IBI, deducción en IRPF y activación de vuestros excedentes.
              </p>
            </div>

            <MagneticButton
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              Pedir estudio gratuito
            </MagneticButton>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DIFFERENTIALS.map((item) => (
            <TiltDifferentialCard
              key={item.id}
              metric={item.metric}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
