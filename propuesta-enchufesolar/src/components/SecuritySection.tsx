import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HardHat, Wrench, Grid3x3, ShieldCheck, Phone } from 'lucide-react';
import { getWhatsAppUrl } from '../data/solarez';

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  { icon: HardHat, title: 'Seguridad en altura', desc: 'Instaladores certificados y sistemas de protección para trabajos en cubierta.' },
  { icon: Wrench, title: 'Accesos seguros', desc: 'Escaleras y recorridos pensados para inspección y mantenimiento.' },
  { icon: Grid3x3, title: 'Lucernarios protegidos', desc: 'Mallado y protección de puntos frágiles en cubierta.' },
  { icon: ShieldCheck, title: 'Mantenimiento fácil', desc: 'Pasillos técnicos y accesos preparados para intervenir con seguridad.' },
];

/** "Seguridad y compañías aseguradoras" (texto de la web de EnchufeSolar). */
export function SecuritySection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.sec-diagram', { clipPath: 'inset(0 100% 0 0)' }, {
        clipPath: 'inset(0 0% 0 0)', ease: 'none',
        scrollTrigger: { trigger: '.sec-diagram', start: 'top 85%', end: 'top 35%', scrub: 0.6 },
      });
      gsap.from('.sec-item', { y: 40, autoAlpha: 0, stagger: 0.1, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.sec-items', start: 'top 80%' } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="seguridad" className="bg-cream text-ink-dark py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-xs sm:text-sm font-semibold text-lime mb-3">Seguridad y compañías aseguradoras</p>
        <h2 className="max-w-4xl font-display font-extrabold text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.06]">
          Más que placas solares: instalaciones preparadas para{' '}
          <span className="text-gradient-solar-light">mantenimiento, inspecciones y aseguradoras.</span>
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <p className="text-lg font-semibold text-ink-dark">
              En una cubierta industrial, la seguridad no empieza cuando hay un problema. Empieza en el diseño.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-dark-muted">
              El nuevo marco de seguridad para autoconsumo industrial pone el foco en que la instalación fotovoltaica pueda{' '}
              <strong className="text-ink-dark">desenergizarse de forma segura</strong>, con puntos de corte accesibles, señalización
              clara y recorridos que faciliten la intervención en caso de emergencia.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-dark-muted">
              En EnchufeSolar integramos estos criterios desde el primer plano para que tu instalación no solo produzca energía:
              también sea <strong className="text-ink-dark">segura, mantenible y defendible ante inspecciones, auditorías o requisitos de tu compañía aseguradora</strong>.
            </p>
            <div className="sec-diagram mt-8 overflow-hidden rounded-[22px] border border-line-light bg-white p-3 shadow-soft-light">
              <img src="/img/seguridad.jpg" alt="Esquema de cubierta industrial con pasillos técnicos, barandillas y lucernarios protegidos" loading="lazy" className="w-full rounded-[14px]" />
            </div>
          </div>
          <ul className="sec-items lg:col-span-5 space-y-4">
            {ITEMS.map(({ icon: Icon, title, desc }) => (
              <li key={title} className="sec-item flex gap-4 rounded-[22px] border border-line-light bg-cream-card p-5 shadow-soft-light">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amber/15 text-amber">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-lg font-bold">{title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-dark-muted">{desc}</span>
                </span>
              </li>
            ))}
            <li className="sec-item rounded-[22px] bg-gradient-to-br from-lime to-amber p-6 text-white">
              <p className="font-display text-xl font-bold">Somos instaladores certificados</p>
              <p className="mt-1 text-sm text-white/85">¿Quieres que te llamemos?</p>
              <a href={getWhatsAppUrl('Hola, quiero que me llaméis para hablar de mi instalación.')} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 font-display font-bold text-ink-dark transition-transform hover:scale-105">
                <Phone className="h-4 w-4" aria-hidden="true" /> Solicitar llamada
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
