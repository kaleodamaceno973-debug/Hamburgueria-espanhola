import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  SIERRA_CONTACT,
  buildSierraWhatsApp,
  type SierraModalType,
} from '../data/sierraSurData';
import { SierraSurLogo } from './SierraSurLogo';
import { solarSound } from '../lib/sound';

interface SierraContactAndFooterProps {
  prefillMessage: string;
  onOpenModal: (modal: SierraModalType) => void;
  onNavigate: (selector: string) => void;
}

export function SierraContactAndFooter({
  prefillMessage,
  onOpenModal,
  onNavigate,
}: SierraContactAndFooterProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('');
  const [type, setType] = useState('Olivar / Bombeo solar hasta 250 m');
  const [message, setMessage] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState('');
  const [submittedWaUrl, setSubmittedWaUrl] = useState('');

  useEffect(() => {
    if (prefillMessage) {
      setMessage(prefillMessage);
      setSubmittedWaUrl('');
    }
  }, [prefillMessage]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Por favor, indícanos tu nombre.');
      return;
    }
    if (phone.replace(/\s+/g, '').length < 9) {
      setError('Introduce un teléfono válido de 9 dígitos.');
      return;
    }
    if (!accepted) {
      setError('Debes aceptar la política de privacidad.');
      return;
    }

    solarSound.playSuccess();
    const waText = [
      `Hola Solar Sierra Sur, soy ${name.trim()}.`,
      `Teléfono: ${phone.trim()}`,
      locality.trim() ? `Municipio: ${locality.trim()}` : '',
      `Tipo de instalación: ${type}`,
      message.trim() ? `Detalles: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedWaUrl(buildSierraWhatsApp(waText));
  };

  return (
    <>
      {/* 13. Contacto y ubicación en Alcalá la Real */}
      <section
        id="contacto"
        data-curtain="true"
        className="relative z-[80] py-20 sm:py-24 bg-[#FAF9F5] border-t border-stone-200 rounded-t-[32px] shadow-[0_-20px_50px_rgba(0,0,0,0.28)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="reveal-fade text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
                Atención cercana en Alcalá la Real
              </p>
              <div className="mt-2 overflow-hidden">
                <h2 className="reveal-title-line font-display font-extrabold text-3xl sm:text-4xl text-[#16261C]">
                  Solicita tu estudio gratuito
                </h2>
              </div>
              <p className="reveal-fade mt-2 text-sm text-[#4A554E] leading-relaxed">
                Cuéntanos sobre tu pozo, vivienda o cortijo aislado en Jaén, Córdoba o Granada y te asesoramos personalmente.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`tel:${SIERRA_CONTACT.phoneTel}`}
                onClick={() => solarSound.playTap()}
                className="flex items-center gap-3.5 rounded-2xl bg-white border border-stone-200 p-4 hover:border-[#D97706] transition-colors"
              >
                <Phone className="w-5 h-5 text-[#D97706] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    Teléfono / WhatsApp
                  </p>
                  <p className="font-bold text-[#16261C] tabular-nums">
                    {SIERRA_CONTACT.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${SIERRA_CONTACT.email}`}
                className="flex items-center gap-3.5 rounded-2xl bg-white border border-stone-200 p-4 hover:border-[#D97706] transition-colors"
              >
                <Mail className="w-5 h-5 text-[#D97706] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    Correo electrónico
                  </p>
                  <p className="font-bold text-[#16261C]">{SIERRA_CONTACT.email}</p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 rounded-2xl bg-white border border-stone-200 p-4">
                <MapPin className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    Sede técnica
                  </p>
                  <p className="text-sm font-semibold text-[#16261C]">
                    {SIERRA_CONTACT.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-sm">
              <iframe
                title="Mapa de ubicación Solar Sierra Sur en Av. Iberoamérica 46, Alcalá la Real"
                src={SIERRA_CONTACT.mapEmbedUrl}
                className="w-full h-52 border-0"
                loading="lazy"
              />
              <div className="px-4 py-2.5 bg-white border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
                <span>Av. Iberoamérica, 46 (Local 2) · Alcalá la Real</span>
                <a
                  href={SIERRA_CONTACT.mapLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#D97706] hover:underline"
                >
                  <span>Ver mapa</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-10 shadow-xl">
              {submittedWaUrl ? (
                <div className="py-8 text-center">
                  <CheckCircle2
                    className="w-14 h-14 text-[#25D366] mx-auto"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display font-extrabold text-2xl text-[#16261C]">
                    ¡Tu consulta está lista para enviar!
                  </h3>
                  <p className="mt-2 text-sm text-[#4A554E] max-w-md mx-auto leading-relaxed">
                    Pulsa el botón verde para abrir WhatsApp con tus datos ya redactados, o llámanos directamente al{' '}
                    <strong className="text-[#16261C] tabular-nums">
                      {SIERRA_CONTACT.phoneDisplay}
                    </strong>
                    .
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={submittedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => solarSound.playTap()}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm px-6 py-3.5 shadow-lg"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Abrir WhatsApp con mi estudio</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedWaUrl('')}
                      className="rounded-xl border border-stone-300 bg-[#FAF9F5] px-5 py-3.5 text-sm font-semibold text-[#16261C] cursor-pointer"
                    >
                      Modificar datos
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="sierra-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#16261C] mb-1.5"
                      >
                        Nombre *
                      </label>
                      <input
                        id="sierra-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Tu nombre completo"
                        className="w-full rounded-xl border border-stone-300 bg-[#FAF9F5] px-4 py-3 text-sm text-[#16261C] focus:border-[#F59E0B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="sierra-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#16261C] mb-1.5"
                      >
                        Teléfono *
                      </label>
                      <input
                        id="sierra-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="600 000 000"
                        className="w-full rounded-xl border border-stone-300 bg-[#FAF9F5] px-4 py-3 text-sm text-[#16261C] focus:border-[#F59E0B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="sierra-loc"
                        className="block text-xs font-bold uppercase tracking-wider text-[#16261C] mb-1.5"
                      >
                        Municipio
                      </label>
                      <input
                        id="sierra-loc"
                        type="text"
                        value={locality}
                        onChange={(e) => setLocality(e.target.value)}
                        placeholder="Alcalá la Real, Priego, Martos..."
                        className="w-full rounded-xl border border-stone-300 bg-[#FAF9F5] px-4 py-3 text-sm text-[#16261C] focus:border-[#F59E0B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="sierra-type"
                        className="block text-xs font-bold uppercase tracking-wider text-[#16261C] mb-1.5"
                      >
                        Tipo de proyecto
                      </label>
                      <select
                        id="sierra-type"
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="w-full rounded-xl border border-stone-300 bg-[#FAF9F5] px-4 py-3 text-sm text-[#16261C] focus:border-[#F59E0B] focus:outline-none"
                      >
                        <option value="Vivienda (Autoconsumo Clase A)">Vivienda</option>
                        <option value="Olivar / Bombeo solar hasta 250 m">
                          Olivar / Bombeo
                        </option>
                        <option value="Cortijo aislado con acumuladores">
                          Cortijo aislado
                        </option>
                        <option value="Empresa o nave industrial">Empresa</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="sierra-msg"
                      className="block text-xs font-bold uppercase tracking-wider text-[#16261C] mb-1.5"
                    >
                      Mensaje o datos de consumo
                    </label>
                    <textarea
                      id="sierra-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Indícanos consumo eléctrico, potencia de bomba, metros del pozo o consulta sobre financiación sin intereses..."
                      className="w-full rounded-xl border border-stone-300 bg-[#FAF9F5] px-4 py-3 text-sm text-[#16261C] focus:border-[#F59E0B] focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-[#4A554E] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={accepted}
                      onChange={(e) => setAccepted(e.target.checked)}
                      className="mt-0.5 accent-[#D97706]"
                    />
                    <span>
                      He leído y acepto la{' '}
                      <button
                        type="button"
                        onClick={() => onOpenModal({ type: 'privacidad' })}
                        className="underline font-semibold text-[#16261C] cursor-pointer"
                      >
                        política de privacidad
                      </button>
                      .
                    </span>
                  </label>

                  {error && (
                    <p role="alert" className="text-xs font-semibold text-red-600">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-amber-sheen w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0E1712] font-bold text-sm px-6 py-4 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Preparar envío por WhatsApp</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 14. Footer cinematográfico con silueta SVG de la Sierra Sur */}
      <footer className="relative z-[85] bg-[#0E1712] text-stone-300 film-grain">
        <div className="w-full bg-[#FAF9F5] overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="w-full h-12 sm:h-16 block"
            aria-hidden="true"
          >
            <path
              d="M0 80 L0 48 L180 22 L360 54 L560 16 L760 46 L980 20 L1210 52 L1440 24 L1440 80 Z"
              fill="#16261C"
              fillOpacity="0.65"
            />
            <path
              d="M0 80 L0 60 L240 38 L460 66 L720 34 L940 62 L1190 36 L1440 58 L1440 80 Z"
              fill="#0E1712"
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <SierraSurLogo tone="light" />
              <p className="text-sm text-stone-400 max-w-sm leading-relaxed">
                {SIERRA_CONTACT.tagline}. Especialistas en bombeo solar profundo para olivar, autoconsumo fotovoltaico Clase A e instalaciones aisladas.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F59E0B]">
                Soluciones
              </p>
              <ul className="space-y-2 text-stone-300">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#pozo-250')}
                    className="hover:text-[#F59E0B] cursor-pointer"
                  >
                    Bombeo solar hasta 250 m
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#servicios')}
                    className="hover:text-[#F59E0B] cursor-pointer"
                  >
                    Autoconsumo Clase A
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#dia-noche')}
                    className="hover:text-[#F59E0B] cursor-pointer"
                  >
                    Instalaciones aisladas
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#calculadora')}
                    className="hover:text-[#F59E0B] cursor-pointer"
                  >
                    Calculadora de ahorro
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F59E0B]">
                Zonas de servicio y contacto
              </p>
              <p className="text-stone-200 font-semibold">
                Sierra Sur · Jaén · Córdoba · Granada
              </p>
              <p className="text-stone-400 text-xs">{SIERRA_CONTACT.address}</p>
              <p className="text-stone-200 tabular-nums">
                Tel. {SIERRA_CONTACT.phoneDisplay} · {SIERRA_CONTACT.email}
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-400">
            <p>© Solar Sierra Sur · Propuesta de diseño · Web no oficial</p>
            <div className="flex flex-wrap gap-5">
              <button
                type="button"
                onClick={() => onOpenModal({ type: 'legal' })}
                className="hover:text-white cursor-pointer"
              >
                Aviso legal
              </button>
              <button
                type="button"
                onClick={() => onOpenModal({ type: 'privacidad' })}
                className="hover:text-white cursor-pointer"
              >
                Privacidad
              </button>
              <button
                type="button"
                onClick={() => onOpenModal({ type: 'cookies' })}
                className="hover:text-white cursor-pointer"
              >
                Cookies
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
