import { useEffect, useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
} from 'lucide-react';
import {
  COMPANY,
  UI_TRANSLATIONS,
  buildWhatsAppLink,
  type LanguageCode,
  type ModalContentKey,
} from '../data/solarBioData';
import type { CalculatorTransferData } from './SolarCalculator';
import { solarSound } from '../lib/sound';

interface LocationAndContactSectionProps {
  lang: LanguageCode;
  calculatorTransfer: CalculatorTransferData | null;
  onOpenModal: (modal: ModalContentKey) => void;
}

interface ContactErrors {
  name?: string;
  email?: string;
  phone?: string;
  privacy?: string;
}

export function LocationAndContactSection({
  lang,
  calculatorTransfer,
  onOpenModal,
}: LocationAndContactSectionProps) {
  const copy = UI_TRANSLATIONS[lang];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectNotes, setProjectNotes] = useState('');
  const [showOptional, setShowOptional] = useState(false);
  const [contractPower, setContractPower] = useState('');
  const [roofType, setRoofType] = useState('Tejado inclinado de teja');
  const [monthlyBill, setMonthlyBill] = useState('');
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);

  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    whatsappUrl: string;
  } | null>(null);

  useEffect(() => {
    if (!calculatorTransfer) return;
    setShowOptional(true);
    setContractPower(`${calculatorTransfer.powerKw} kW`);
    setProjectNotes(
      `Estimación calculadora: ${calculatorTransfer.dwellingLabel} · Batería: ${calculatorTransfer.batteryLabel} · ${calculatorTransfer.panelsCount} placas (${calculatorTransfer.estimatedKwhYear.toLocaleString('es-ES')} kWh/año).`
    );
  }, [calculatorTransfer]);

  const validate = (): boolean => {
    const next: ContactErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Introduce tu nombre completo.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Introduce un correo electrónico válido.';
    }
    const cleanPhone = phone.replace(/\s+/g, '').replace(/^\+?34/, '');
    if (!/^\d{9}$/.test(cleanPhone)) {
      next.phone = 'Introduce un teléfono válido de 9 dígitos.';
    }
    if (!acceptPrivacy) {
      next.privacy = 'Debes aceptar la política de privacidad para continuar.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) {
      solarSound.playTap();
      return;
    }

    solarSound.playSuccess();
    const msgLines = [
      'Hola SolarEnergy.bio, solicito un Estudio Gratuito desde el formulario web:',
      `Nombre: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Teléfono: ${phone.trim()}`,
      projectNotes.trim() ? `Proyecto: ${projectNotes.trim()}` : '',
      contractPower.trim() ? `Potencia contratada: ${contractPower.trim()}` : '',
      showOptional ? `Tipo de tejado: ${roofType}` : '',
      monthlyBill.trim() ? `Factura mensual aprox.: ${monthlyBill.trim()} €` : '',
    ].filter(Boolean);

    setSubmittedSummary({
      whatsappUrl: buildWhatsAppLink(COMPANY.whatsappNumber, msgLines.join('\n')),
    });
  };

  return (
    <div>
      {/* SECTION 18: Visítanos en Fuengirola */}
      <section id="fuengirola" className="bg-[#F7F8F9] text-[#131313] py-20 sm:py-26 border-t border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display font-extrabold text-[clamp(1.85rem,3.4vw,2.65rem)] leading-[1.1]">
                Visítanos en Fuengirola
              </h2>

              <p className="text-sm sm:text-base text-[#131313] leading-relaxed">
                <strong>Solarenergy.bio</strong> ({COMPANY.legalName}) · CIF:{' '}
                {COMPANY.cif} · {COMPANY.address}
              </p>

              <div className="space-y-3 pt-2 text-sm sm:text-base">
                <div className="flex flex-wrap items-center gap-2 font-bold">
                  <Phone
                    className="h-4 w-4 text-[#FDB813] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={COMPANY.phoneHref}
                    className="text-[#F2A900] hover:underline tabular-nums"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                  <span className="text-neutral-400" aria-hidden="true">
                    |
                  </span>
                  <Mail
                    className="h-4 w-4 text-[#FDB813] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-[#F2A900] hover:underline"
                  >
                    {COMPANY.email}
                  </a>
                </div>

                <div className="flex items-center gap-2 text-sm text-[#525252]">
                  <Clock
                    className="h-4 w-4 text-[#131313] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{COMPANY.hours}</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => solarSound.playTap()}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-[16px] bg-[#FDB813] hover:bg-[#FCC02A] text-[#131313] font-display font-bold text-sm px-6 py-3 transition-colors"
                >
                  <span>Ver en Google Maps</span>
                </a>
              </div>
            </div>

            {/* Embedded Satellite Map with Rounded Corners & Pin Overlay */}
            <div className="lg:col-span-7">
              <div className="relative rounded-[24px] overflow-hidden border border-neutral-300 shadow-card-soft bg-[#141414] h-[340px] sm:h-[400px]">
                <iframe
                  title="Mapa satelital de SolarEnergy.bio en Fuengirola"
                  src={COMPANY.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />

                {/* Top Pin Card */}
                <div className="absolute top-3 left-3 right-3 sm:right-auto sm:max-w-sm rounded-2xl bg-white/95 backdrop-blur-md p-3.5 shadow-lg border border-neutral-200 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="h-8 w-8 rounded-full bg-[#FDB813] text-[#131313] flex items-center justify-center shrink-0">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-xs text-[#131313] truncate">
                        SolarEnergy.bio – Instalación de placas solares
                      </p>
                      <p className="text-[11px] text-[#525252] truncate">
                        C/ Isla Gomera, locales 2–3 · Fuengirola
                      </p>
                    </div>
                  </div>
                  <a
                    href={COMPANY.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-xl bg-[#131313] text-white px-3 py-1.5 text-[11px] font-bold hover:bg-neutral-800 whitespace-nowrap"
                  >
                    Abrir en Maps ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 19: Solicita tu Estudio Gratuito */}
      <section id="estudio-gratuito" className="solar-form-bg text-[#131313] py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display font-extrabold text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.1] mb-2">
              {copy.contactCta}
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#137D4D]">
              Sin compromiso. Objetivo: respuesta en un día laborable (lunes a
              viernes).
            </p>
          </div>

          <div className="rounded-[24px] bg-white border border-neutral-200 p-6 sm:p-10 shadow-card-soft">
            {submittedSummary ? (
              <div
                role="status"
                className="py-8 text-center space-y-5"
              >
                <div className="h-16 w-16 rounded-full bg-[#E4F3EC] text-[#0B6B45] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="font-display font-extrabold text-2xl text-[#131313]">
                  ¡Solicitud registrada correctamente!
                </h3>
                <p className="text-sm sm:text-base text-[#525252] max-w-md mx-auto leading-relaxed">
                  Un ingeniero de SolarEnergy.bio revisará tu tejado por satélite
                  con objetivo de respuesta en un día laborable. Si lo prefieres,
                  envía también los datos ahora mismo por WhatsApp.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={submittedSummary.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-h-[48px] rounded-[16px] bg-[#25D366] hover:bg-[#1ebe5d] text-white font-display font-bold text-sm px-6 py-3 transition-colors"
                  >
                    Enviar resumen por WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="inline-flex items-center justify-center min-h-[48px] rounded-[16px] border border-neutral-300 bg-white text-[#131313] font-display font-bold text-sm px-5 py-3 hover:bg-[#F7F8F9] cursor-pointer"
                  >
                    Editar solicitud
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#131313] mb-1.5"
                    >
                      Nombre completo *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Ej: Juan García"
                      className="w-full min-h-[48px] rounded-[16px] border border-neutral-300 bg-[#F7F8F9] px-4 text-sm text-[#131313] focus-visible:outline-2 focus-visible:outline-[#FDB813]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#131313] mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="tu@email.com"
                      className="w-full min-h-[48px] rounded-[16px] border border-neutral-300 bg-[#F7F8F9] px-4 text-sm text-[#131313] focus-visible:outline-2 focus-visible:outline-[#FDB813]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-semibold text-[#131313] mb-1.5"
                  >
                    Teléfono *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="600 000 000"
                    className="w-full min-h-[48px] rounded-[16px] border border-neutral-300 bg-[#F7F8F9] px-4 text-sm text-[#131313] tabular-nums focus-visible:outline-2 focus-visible:outline-[#FDB813]"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-sm font-semibold text-[#131313] mb-1.5"
                  >
                    Cuéntanos sobre tu proyecto
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    placeholder="Consumo mensual, ubicación…"
                    className="w-full rounded-[16px] border border-neutral-300 bg-[#F7F8F9] p-4 text-sm text-[#131313] focus-visible:outline-2 focus-visible:outline-[#FDB813]"
                  />
                </div>

                {/* Expandable Dashed Green Optional Tech Box */}
                <div className="rounded-[18px] border-2 border-dashed border-[#0B6B45]/50 bg-[#E4F3EC]/45 p-4">
                  <button
                    type="button"
                    onClick={() => {
                      solarSound.playTap();
                      setShowOptional((p) => !p);
                    }}
                    aria-expanded={showOptional}
                    className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0B6B45]">
                      <Plus
                        className={`h-4 w-4 transition-transform ${
                          showOptional ? 'rotate-45' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span>
                        ⊕ ¿Quieres una oferta más profesional? Añade más datos
                        aquí
                      </span>
                    </span>
                    <span className="rounded-full bg-[#FDB813] text-[#131313] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                      OPCIONAL
                    </span>
                  </button>

                  {showOptional && (
                    <div className="mt-4 pt-4 border-t border-[#0B6B45]/20 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor="opt-power"
                          className="block text-xs font-semibold text-[#131313] mb-1"
                        >
                          Potencia contratada
                        </label>
                        <input
                          id="opt-power"
                          type="text"
                          value={contractPower}
                          onChange={(e) => setContractPower(e.target.value)}
                          placeholder="Ej.: 4.6 kW"
                          className="w-full min-h-[42px] rounded-[12px] border border-neutral-300 bg-white px-3 text-sm text-[#131313]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="opt-roof"
                          className="block text-xs font-semibold text-[#131313] mb-1"
                        >
                          Tipo de tejado
                        </label>
                        <select
                          id="opt-roof"
                          value={roofType}
                          onChange={(e) => setRoofType(e.target.value)}
                          className="w-full min-h-[42px] rounded-[12px] border border-neutral-300 bg-white px-3 text-sm text-[#131313]"
                        >
                          <option value="Tejado inclinado de teja">
                            Tejado inclinado de teja
                          </option>
                          <option value="Cubierta plana / azotea">
                            Cubierta plana / azotea
                          </option>
                          <option value="Pérgola BIPV / terraza">
                            Pérgola BIPV / terraza
                          </option>
                          <option value="Chapa sándwich / industrial">
                            Chapa sándwich / industrial
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="opt-bill"
                          className="block text-xs font-semibold text-[#131313] mb-1"
                        >
                          Factura mensual (€)
                        </label>
                        <input
                          id="opt-bill"
                          type="number"
                          min={20}
                          value={monthlyBill}
                          onChange={(e) => setMonthlyBill(e.target.value)}
                          placeholder="Ej.: 140"
                          className="w-full min-h-[42px] rounded-[12px] border border-neutral-300 bg-white px-3 text-sm text-[#131313] tabular-nums"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Cream Privacy Box */}
                <div className="rounded-[16px] bg-[#FFF8E1] border border-[#FDB813] p-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptPrivacy}
                      onChange={(e) => {
                        setAcceptPrivacy(e.target.checked);
                        if (errors.privacy)
                          setErrors({ ...errors, privacy: undefined });
                      }}
                      className="mt-0.5 h-4 w-4 rounded accent-[#0B6B45] shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-[#131313] font-medium">
                      Acepto la{' '}
                      <button
                        type="button"
                        onClick={() =>
                          onOpenModal({ type: 'legal', doc: 'privacidad' })
                        }
                        className="underline font-bold text-[#0B6B45] cursor-pointer"
                      >
                        política de privacidad
                      </button>
                    </span>
                  </label>
                  {errors.privacy && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.privacy}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="solar-submit-gradient w-full min-h-[54px] rounded-[18px] text-[#131313] font-display font-extrabold text-base px-6 py-3.5 shadow-sm hover:opacity-95 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#131313]"
                >
                  Enviar Solicitud
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
