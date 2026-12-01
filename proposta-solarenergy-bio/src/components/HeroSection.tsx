import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import {
  COMPANY,
  HERO_IMAGE,
  UI_TRANSLATIONS,
  buildWhatsAppLink,
  type LanguageCode,
} from '../data/solarBioData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  lang: LanguageCode;
}

interface HeroErrors {
  cp?: string;
  phone?: string;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  const [propertyType, setPropertyType] = useState('Casa / Chalet / Adosado');
  const [cp, setCp] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<HeroErrors>({});
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const copy = UI_TRANSLATIONS[lang];

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.15,
        }
      );

      gsap.to(bg, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: HeroErrors = {};
    const cleanCp = cp.replace(/\s+/g, '');
    const cleanPhone = phone.replace(/\s+/g, '');

    if (!/^\d{5}$/.test(cleanCp)) {
      next.cp = 'Introduce un Código Postal válido (5 dígitos).';
    }
    if (!/^[679]\d{8}$/.test(cleanPhone.replace(/^\+?34/, ''))) {
      next.phone = 'Introduce un teléfono móvil válido de España.';
    }

    setErrors(next);
    if (Object.keys(next).length > 0) {
      solarSound.playTap();
      return;
    }

    solarSound.playSuccess();
    const msg = [
      'Hola SolarEnergy.bio, quiero saber si me compensa poner placas solares.',
      `Tipo de vivienda: ${propertyType}`,
      `Código Postal: ${cleanCp}`,
      `Teléfono móvil: ${phone.trim()}`,
    ].join('\n');

    const url = buildWhatsAppLink(COMPANY.whatsappNumber, msg);
    setWaUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative min-h-[92vh] sm:min-h-[96vh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden bg-[#131313]"
    >
      {/* Parallax Costa del Sol Villa Backdrop */}
      <div
        ref={bgRef}
        className="absolute -inset-y-12 inset-x-0 pointer-events-none will-change-transform"
      >
        <ResilientImage
          src={HERO_IMAGE}
          alt="Villa de la Costa del Sol con placas solares y vistas al mar al atardecer"
          priority
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Measured dark gradient scrim for AA text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/58 to-black/82 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6 text-white">
            <p className="hero-reveal inline-block text-xs font-semibold tracking-wide text-[#FCC02A] mb-4">
              {copy.proposalTag}
            </p>

            <h1 className="hero-reveal font-display font-extrabold text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] text-white mb-4">
              {copy.heroTitle}
            </h1>

            <p className="hero-reveal font-display text-xl sm:text-2xl font-bold text-[#FDB813] mb-5">
              {copy.heroSubtitle}
            </p>

            <p className="hero-reveal text-base sm:text-lg font-semibold text-white leading-relaxed mb-3 max-w-xl">
              {copy.heroLead}
            </p>

            <p className="hero-reveal text-sm sm:text-base text-neutral-200 leading-relaxed max-w-xl">
              {copy.heroQuickPrompt}
            </p>
          </div>

          {/* Right White Lead Form Card */}
          <div className="lg:col-span-6 hero-reveal">
            <div className="rounded-[22px] bg-white text-[#131313] p-6 sm:p-8 shadow-card-soft border border-white/60">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="hero-property-type"
                    className="block text-sm font-semibold text-[#131313] mb-1.5"
                  >
                    🏡 ¿Qué tipo de vivienda es?
                  </label>
                  <select
                    id="hero-property-type"
                    value={propertyType}
                    onChange={(e) => {
                      solarSound.playTap();
                      setPropertyType(e.target.value);
                    }}
                    className="w-full min-h-[48px] rounded-[16px] border border-neutral-300 bg-[#F7F8F9] px-4 text-sm font-medium text-[#131313] focus-visible:outline-2 focus-visible:outline-[#FDB813]"
                  >
                    <option value="Casa / Chalet / Adosado">
                      Casa / Chalet / Adosado
                    </option>
                    <option value="Comunidad de Vecinos">
                      Comunidad de Vecinos
                    </option>
                    <option value="Nave / Empresa">Nave / Empresa</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="hero-cp"
                      className="block text-sm font-semibold text-[#131313] mb-1.5"
                    >
                      Código Postal
                    </label>
                    <input
                      id="hero-cp"
                      type="text"
                      inputMode="numeric"
                      maxLength={5}
                      value={cp}
                      onChange={(e) => {
                        setCp(e.target.value.replace(/[^\d]/g, ''));
                        if (errors.cp) setErrors({ ...errors, cp: undefined });
                      }}
                      placeholder="Ej.: 29640"
                      className="w-full min-h-[48px] rounded-[16px] border border-neutral-300 bg-[#F7F8F9] px-4 text-sm text-[#131313] tabular-nums placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-[#FDB813]"
                    />
                    {errors.cp && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.cp}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="hero-phone"
                      className="block text-sm font-semibold text-[#131313] mb-1.5"
                    >
                      Teléfono móvil
                    </label>
                    <input
                      id="hero-phone"
                      type="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone)
                          setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="Ej.: 600 000 000"
                      className="w-full min-h-[48px] rounded-[16px] border border-neutral-300 bg-[#F7F8F9] px-4 text-sm text-[#131313] tabular-nums placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-[#FDB813]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[54px] rounded-[16px] bg-[#FDB813] hover:bg-[#FCC02A] text-[#131313] font-display font-extrabold text-sm sm:text-base tracking-wide px-5 py-3.5 shadow-sm transition-transform duration-150 active:scale-[0.99] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#131313]"
                >
                  {copy.heroCta}
                </button>
              </form>

              <div className="mt-4 pt-4 border-t border-neutral-200 space-y-2 text-center">
                <p className="text-xs text-[#525252] leading-relaxed">
                  🔒 Sin factura • Sin compromiso •{' '}
                  <strong className="text-[#131313]">
                    Para empezar: tipo de vivienda, CP y teléfono de contacto
                  </strong>
                </p>
                <p className="text-xs font-semibold text-[#137D4D]">
                  ⚡ Objetivo: respuesta en un día laborable
                </p>

                {waUrl && (
                  <div
                    role="status"
                    className="mt-3 rounded-2xl bg-[#E4F3EC] text-[#0B6B45] px-4 py-2.5 text-xs font-semibold flex items-center justify-between gap-3 text-left"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Consulta lista en WhatsApp.
                    </span>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-bold whitespace-nowrap"
                    >
                      Abrir chat
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
