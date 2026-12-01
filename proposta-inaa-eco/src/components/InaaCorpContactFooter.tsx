import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ExternalLink,
} from 'lucide-react';
import {
  INAA_CONTACT,
  INAA_SECTORS,
  INAA_TECHNOLOGIES,
  buildInaaWhatsApp,
  type InaaCorpModalType,
} from '../data/inaaCorpData';
import { InaaLogo } from './InaaLogo';
import { solarSound } from '../lib/sound';

interface InaaCorpContactFooterProps {
  onOpenModal: (modal: InaaCorpModalType) => void;
}

export function InaaCorpContactFooter({
  onOpenModal,
}: InaaCorpContactFooterProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [sector, setSector] = useState('Industria y procesos térmicos');
  const [message, setMessage] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Indica tu nombre para poder responderte.');
      return;
    }
    if (phone.replace(/\s+/g, '').length < 9) {
      setError('Introduce un número de teléfono válido.');
      return;
    }
    if (!email.includes('@')) {
      setError('Introduce un correo electrónico válido.');
      return;
    }
    if (!accepted) {
      setError('Debes aceptar la política de privacidad para continuar.');
      return;
    }

    solarSound.playSuccess();
    setSubmitted(true);

    const waText = [
      `Hola INAA, soy ${name.trim()}.`,
      company.trim() ? `Empresa: ${company.trim()}` : '',
      `Teléfono: ${phone.trim()}`,
      `Email: ${email.trim()}`,
      `Sector: ${sector}`,
      message.trim() ? `Consulta: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildInaaWhatsApp(waText), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section
        id="contacto"
        className="py-20 sm:py-24 bg-[#F7F8F5] border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#15803D]">
                  Ingeniería y atención directa
                </p>
                <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#0A3D2E]">
                  Hablemos de tu proyecto solar en Alcoy o toda España
                </h2>
              </div>

              <div className="space-y-3">
                <a
                  href={`tel:${INAA_CONTACT.phoneTel}`}
                  onClick={() => solarSound.playTap()}
                  className="flex items-center gap-3 rounded-2xl bg-white border border-slate-200 p-4 hover:border-[#15803D] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#15803D]" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Teléfono directo
                    </p>
                    <p className="font-bold text-[#0A3D2E] tabular-nums">
                      {INAA_CONTACT.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${INAA_CONTACT.email}`}
                  className="flex items-center gap-3 rounded-2xl bg-white border border-slate-200 p-4 hover:border-[#15803D] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#15803D]" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Correo electrónico
                    </p>
                    <p className="font-bold text-[#0A3D2E]">{INAA_CONTACT.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-2xl bg-white border border-slate-200 p-4">
                  <MapPin
                    className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Sede central
                    </p>
                    <p className="text-sm font-semibold text-[#0A3D2E]">
                      {INAA_CONTACT.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
                <iframe
                  title="Mapa de ubicación de INAA en Polígono Industrial Cotes Baixes, Alcoy"
                  src={INAA_CONTACT.mapEmbedUrl}
                  className="w-full h-52 border-0"
                  loading="lazy"
                />
                <div className="px-4 py-2.5 bg-white border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                  <span>Pol. Ind. Cotes Baixes · Alcoy</span>
                  <a
                    href={INAA_CONTACT.mapLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#15803D] hover:underline"
                  >
                    <span>Ampliar mapa</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-9 shadow-inaa-soft">
                {submitted ? (
                  <div className="py-12 text-center">
                    <CheckCircle2
                      className="w-12 h-12 text-[#25D366] mx-auto"
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 font-display font-extrabold text-2xl text-[#0A3D2E]">
                      Consulta preparada en WhatsApp
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-md mx-auto">
                      Hemos abierto una conversación directa hacia ingeniería de INAA con tu sector y datos rellenos.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-2xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0A3D2E] cursor-pointer"
                    >
                      Enviar nueva consulta
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="corp-name"
                          className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
                        >
                          Nombre completo *
                        </label>
                        <input
                          id="corp-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ej. Marta Soler"
                          className="w-full rounded-2xl border border-slate-300 bg-[#F7F8F5] px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#15803D] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="corp-company"
                          className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
                        >
                          Empresa / Organización
                        </label>
                        <input
                          id="corp-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Opcional"
                          className="w-full rounded-2xl border border-slate-300 bg-[#F7F8F5] px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#15803D] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="corp-phone"
                          className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
                        >
                          Teléfono *
                        </label>
                        <input
                          id="corp-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="600 000 000"
                          className="w-full rounded-2xl border border-slate-300 bg-[#F7F8F5] px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#15803D] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="corp-email"
                          className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
                        >
                          Correo electrónico *
                        </label>
                        <input
                          id="corp-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="nombre@empresa.com"
                          className="w-full rounded-2xl border border-slate-300 bg-[#F7F8F5] px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#15803D] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="corp-sector"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
                      >
                        Sector de interés
                      </label>
                      <select
                        id="corp-sector"
                        value={sector}
                        onChange={(e) => setSector(e.target.value)}
                        className="w-full rounded-2xl border border-slate-300 bg-[#F7F8F5] px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#15803D] focus:bg-white"
                      >
                        {INAA_SECTORS.map((s) => (
                          <option key={s.name} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="corp-msg"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
                      >
                        Mensaje / Detalles del proyecto
                      </label>
                      <textarea
                        id="corp-msg"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Cuéntanos demanda térmica, presión de vapor, potencia híbrida o requerimientos..."
                        className="w-full rounded-2xl border border-slate-300 bg-[#F7F8F5] px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#15803D] focus:bg-white"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={accepted}
                        onChange={(e) => setAccepted(e.target.checked)}
                        className="mt-0.5 accent-[#15803D]"
                      />
                      <span>
                        Acepto el tratamiento de mis datos conforme a la{' '}
                        <button
                          type="button"
                          onClick={() => onOpenModal({ type: 'privacidad' })}
                          className="underline font-semibold text-[#0A3D2E] cursor-pointer"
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
                      className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#EAB308] hover:bg-[#CA8A04] text-[#06281E] font-bold text-sm px-6 py-4 transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Enviar por WhatsApp al equipo técnico</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#06281E] text-emerald-100/80 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
            <div className="md:col-span-4">
              <InaaLogo tone="light" />
              <p className="mt-4 text-sm text-emerald-100/70 leading-relaxed">
                {INAA_CONTACT.legalName}. {INAA_CONTACT.address}.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 text-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#EAB308]">
                Tecnologías
              </p>
              {INAA_TECHNOLOGIES.map((t) => (
                <p key={t.id}>
                  <a href="#tecnologias" className="hover:text-white transition-colors">
                    {t.title}
                  </a>
                </p>
              ))}
            </div>

            <div className="md:col-span-3 space-y-2 text-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#EAB308]">
                Sectores
              </p>
              {INAA_SECTORS.map((s) => (
                <p key={s.name}>
                  <a href="#sectores" className="hover:text-white transition-colors">
                    {s.name}
                  </a>
                </p>
              ))}
            </div>

            <div className="md:col-span-2 space-y-2 text-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#EAB308]">
                Legal
              </p>
              <p>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'legal' })}
                  className="hover:text-white cursor-pointer"
                >
                  Aviso legal
                </button>
              </p>
              <p>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'privacidad' })}
                  className="hover:text-white cursor-pointer"
                >
                  Privacidad
                </button>
              </p>
              <p>
                <a
                  href={buildInaaWhatsApp('Hola INAA, solicito información.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#25D366] hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-emerald-200/60">
            <p>© INAA · Instalaciones Naturales Altea S.L. · Propuesta de diseño · Web no oficial</p>
            <p>noindex, nofollow</p>
          </div>
        </div>
      </footer>
    </>
  );
}
