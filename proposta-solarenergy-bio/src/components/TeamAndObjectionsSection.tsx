import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import {
  OBJECTIONS,
  TEAM_MEMBERS,
  buildWhatsAppLink,
} from '../data/solarBioData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

export function TeamAndObjectionsSection() {
  const [coverageOpen, setCoverageOpen] = useState(false);

  return (
    <div className="bg-white text-[#131313]">
      {/* SECTION 9: Nuestro equipo - Personas a tu lado */}
      <section id="equipo" className="py-20 sm:py-26">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.4vw,2.65rem)] leading-[1.1] mb-3">
              Personas a tu lado
            </h2>
            <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
              Conoce a las personas que te acompañan en tu proyecto solar. Elige
              con quién hablar sobre el estudio inicial, tus dudas o los
              siguientes pasos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="rounded-[24px] bg-[#F7F8F9] border border-neutral-200 p-6 sm:p-8 flex flex-col items-center text-center shadow-xs"
              >
                <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full overflow-hidden border-4 border-[#FDB813] mb-5 bg-[#141414]">
                  <ResilientImage
                    src={member.image}
                    alt={`${member.name} - ${member.role} en SolarEnergy.bio`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="font-display font-bold text-xl text-[#131313]">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-[#525252] mb-5">
                  {member.role}
                </p>

                <a
                  href={buildWhatsAppLink(member.whatsapp, member.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => solarSound.playTap()}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto rounded-[16px] bg-[#0B6B45] hover:bg-[#137D4D] text-white font-display font-bold text-sm px-6 py-3 transition-colors tabular-nums"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp {member.phoneDisplay}</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: Pero es que... (Dudas habituales) */}
      <section className="bg-[#F7F8F9] py-18 sm:py-22 border-y border-neutral-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <h2 className="font-display font-extrabold text-[clamp(1.65rem,3vw,2.4rem)] leading-[1.12] text-center mb-10">
            &ldquo;Pero es que…&rdquo; (Dudas habituales)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {OBJECTIONS.map((obj) => (
              <div
                key={obj.myth}
                className="rounded-[20px] bg-white border border-neutral-200 p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className="text-base leading-none mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    ❌
                  </span>
                  <h3 className="font-display font-bold text-base text-[#131313]">
                    &ldquo;{obj.myth}&rdquo;
                  </h3>
                </div>
                <p className="text-sm text-[#525252] leading-relaxed">
                  {obj.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 & 12: Deducciones IRPF + Cobertura y trámites */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 space-y-6">
          {/* Section 11: IRPF yellow left-bordered block */}
          <div className="rounded-[20px] bg-[#F7F8F9] border border-neutral-200 border-l-4 border-l-[#FDB813] p-6 sm:p-8">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#131313] mb-3">
              Deducciones IRPF para tu instalación solar
            </h2>
            <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
              En 2026 existen deducciones IRPF por autoconsumo y por mejoras de
              eficiencia energética, con requisitos y límites diferentes.
              Revisamos la documentación técnica de tu proyecto para que puedas
              valorar con tu asesor fiscal la opción aplicable, sin contar con
              subvenciones no confirmadas.
            </p>
          </div>

          {/* Section 12: Cobertura, diseño y trámites accordion */}
          <div className="rounded-[20px] border-2 border-[#FDB813] bg-[#FFF8E1] overflow-hidden">
            <button
              type="button"
              onClick={() => {
                solarSound.playTap();
                setCoverageOpen((prev) => !prev);
              }}
              aria-expanded={coverageOpen}
              className="w-full min-h-[56px] px-6 py-4 flex items-center justify-between gap-4 text-left font-display font-bold text-sm sm:text-base text-[#131313] hover:bg-[#FDB813]/15 transition-colors cursor-pointer"
            >
              <span>Ver detalles de cobertura y trámites</span>
              <ChevronDown
                className={`h-5 w-5 text-[#131313] shrink-0 transition-transform duration-200 ${
                  coverageOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {coverageOpen && (
              <div className="px-6 pb-6 pt-2 border-t border-[#FDB813]/35 bg-white text-sm text-[#525252] space-y-2.5 leading-relaxed">
                <p>
                  <strong className="text-[#131313]">Cobertura geográfica:</strong>{' '}
                  Málaga capital, Fuengirola, Mijas, Marbella, Estepona, Benalmádena,
                  Torremolinos, Sotogrande y proyectos seleccionados en Andalucía.
                </p>
                <p>
                  <strong className="text-[#131313]">Diseño técnico:</strong>{' '}
                  Memoria y dimensionado con datos PVGIS reales, replanteo de
                  estructuras coplanares o pérgolas BIPV y optimización de sombras.
                </p>
                <p>
                  <strong className="text-[#131313]">Trámites incluidos:</strong>{' '}
                  Comunicación previa o licencia municipal, Certificado de
                  Instalación Eléctrica (CIE), registro en Industria y gestión de
                  compensación de excedentes con tu comercializadora.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
