import { useEffect, useState, type FormEvent } from 'react';
import {
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  CheckCircle2,
} from 'lucide-react';
import {
  UNSOL_CONTACT,
  UNSOL_FAQS,
  buildUnsolWhatsApp,
  type UnsolModalType,
} from '../data/unsolData';
import { UnsolLogo } from './UnsolLogo';
import { solarSound } from '../lib/sound';

interface UnsolContactAndFooterProps {
  prefillMessage: string;
  onOpenModal: (modal: UnsolModalType) => void;
}

export function UnsolContactAndFooter({
  prefillMessage,
  onOpenModal,
}: UnsolContactAndFooterProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('');
  const [projectType, setProjectType] = useState('Autoconsumo vivienda');
  const [message, setMessage] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillMessage) {
      setMessage(prefillMessage);
      setSubmitted(false);
    }
  }, [prefillMessage]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\s+/g, '');
    if (cleanName.length < 2) {
      setError('Indica tu nombre para que podamos dirigirnos a ti.');
      return;
    }
    if (cleanPhone.length < 9) {
      setError('Introduce un teléfono de contacto válido (9 dígitos).');
      return;
    }
    if (!accepted) {
      setError('Debes aceptar el tratamiento de datos para continuar.');
      return;
    }

    solarSound.playSuccess();
    setSubmitted(true);

    const waText = [
      `Hola Unsol Gestión, soy ${cleanName}.`,
      `Teléfono: ${phone.trim()}`,
      locality.trim() ? `Localidad: ${locality.trim()}` : '',
      `Interés: ${projectType}`,
      message.trim() ? `Detalles: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildUnsolWhatsApp(waText), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section id="preguntas" className="py-20 sm:py-24 bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E58E26]">
              Preguntas frecuentes
            </p>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A]">
              Resolvemos tus dudas antes de instalar
            </h2>
          </div>

          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
            {UNSOL_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      solarSound.playTap();
                      setOpenFaq(isOpen ? null : idx);
                    }}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display font-bold text-base sm:text-lg text-[#0F172A]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#E58E26] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed pr-6">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="contacto"
        className="py-20 sm:py-24 bg-[#F8F9FA] border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E58E26]">
                Contacto directo
              </p>
              <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A]">
                Solicita tu presupuesto sin compromiso
              </h2>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                Atendemos desde Algeciras proyectos en todo el Campo de Gibraltar, provincia de Cádiz y territorio nacional.
              </p>

              <div className="mt-8 space-y-5">
                <div className="rounded-2xl bg-white border border-slate-200 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                    Teléfonos de contacto
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {UNSOL_CONTACT.phones.map((item) => (
                      <li key={item.display}>
                        <a
                          href={`tel:${item.tel}`}
                          onClick={() => solarSound.playTap()}
                          className="flex items-center justify-between gap-3 text-sm font-semibold text-[#0F172A] hover:text-[#E58E26] transition-colors"
                        >
                          <span className="inline-flex items-center gap-2 text-[#475569] font-normal">
                            <Phone className="w-4 h-4 text-[#E58E26]" aria-hidden="true" />
                            {item.label}
                          </span>
                          <span className="tabular-nums font-bold">{item.display}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                    Correos electrónicos
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {UNSOL_CONTACT.emails.map((email) => (
                      <li key={email.address}>
                        <a
                          href={`mailto:${email.address}`}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm text-[#0F172A] hover:text-[#E58E26] transition-colors"
                        >
                          <span className="inline-flex items-center gap-2 text-[#475569]">
                            <Mail className="w-4 h-4 text-[#E58E26]" aria-hidden="true" />
                            {email.label}
                          </span>
                          <span className="font-semibold break-all">{email.address}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-start gap-2.5 text-sm text-[#475569] pt-1">
                  <MapPin className="w-4 h-4 text-[#E58E26] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{UNSOL_CONTACT.location}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-9 shadow-unsol-card">
                {submitted ? (
                  <div className="py-10 text-center">
                    <CheckCircle2
                      className="w-12 h-12 text-[#25D366] mx-auto"
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 font-display font-extrabold text-2xl text-[#0F172A]">
                      Solicitud preparada en WhatsApp
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#475569] max-w-md mx-auto">
                      Hemos abierto una conversación directa con tus datos hacia el equipo de Unsol Gestión. También puedes llamarnos al{' '}
                      <strong className="text-[#0F172A]">678 638 111</strong> o escribir a{' '}
                      <strong className="text-[#0F172A]">administracion@unsolgestion.com</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50 cursor-pointer"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="unsol-name"
                          className="block text-xs font-bold uppercase tracking-wider text-[#1E293B] mb-1.5"
                        >
                          Nombre y apellidos *
                        </label>
                        <input
                          id="unsol-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ej. Carlos Domínguez"
                          className="w-full rounded-xl border border-slate-300 bg-[#F8F9FA] px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#E58E26] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="unsol-phone"
                          className="block text-xs font-bold uppercase tracking-wider text-[#1E293B] mb-1.5"
                        >
                          Teléfono móvil *
                        </label>
                        <input
                          id="unsol-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Ej. 600 123 456"
                          className="w-full rounded-xl border border-slate-300 bg-[#F8F9FA] px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#E58E26] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="unsol-locality"
                          className="block text-xs font-bold uppercase tracking-wider text-[#1E293B] mb-1.5"
                        >
                          Localidad / Zona
                        </label>
                        <input
                          id="unsol-locality"
                          type="text"
                          value={locality}
                          onChange={(e) => setLocality(e.target.value)}
                          placeholder="Ej. Algeciras, Los Barrios, Tarifa..."
                          className="w-full rounded-xl border border-slate-300 bg-[#F8F9FA] px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#E58E26] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="unsol-type"
                          className="block text-xs font-bold uppercase tracking-wider text-[#1E293B] mb-1.5"
                        >
                          Tipo de proyecto
                        </label>
                        <select
                          id="unsol-type"
                          value={projectType}
                          onChange={(e) => setProjectType(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-[#F8F9FA] px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#E58E26] focus:bg-white"
                        >
                          <option value="Autoconsumo vivienda">Autoconsumo vivienda</option>
                          <option value="Instalación aislada con baterías">
                            Instalación aislada con baterías
                          </option>
                          <option value="Bombeo de agua solar">Bombeo de agua solar</option>
                          <option value="Empresa, nave o huerto solar">
                            Empresa, nave o huerto solar
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="unsol-msg"
                        className="block text-xs font-bold uppercase tracking-wider text-[#1E293B] mb-1.5"
                      >
                        Detalles de tu consumo o finca
                      </label>
                      <textarea
                        id="unsol-msg"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Cuéntanos si ya tienes factura eléctrica, bomba de riego o si buscas aislar una vivienda..."
                        className="w-full rounded-xl border border-slate-300 bg-[#F8F9FA] px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#E58E26] focus:bg-white resize-y"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-[#475569] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={accepted}
                        onChange={(e) => setAccepted(e.target.checked)}
                        className="mt-0.5 rounded border-slate-300 accent-[#E58E26]"
                      />
                      <span>
                        Acepto el envío de esta solicitud de estudio solar conforme a la{' '}
                        <button
                          type="button"
                          onClick={() => onOpenModal({ type: 'privacidad' })}
                          className="underline font-semibold text-[#0F172A] hover:text-[#E58E26] cursor-pointer"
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

                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <button
                        type="submit"
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#E58E26] hover:bg-[#cf7d1b] text-[#0F172A] font-sans font-bold text-sm px-6 py-3.5 shadow-unsol-amber transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Enviar por WhatsApp</span>
                      </button>

                      <a
                        href={`mailto:administracion@unsolgestion.com?subject=${encodeURIComponent(
                          `Solicitud estudio solar - ${projectType}`
                        )}&body=${encodeURIComponent(
                          `Nombre: ${name}\nTeléfono: ${phone}\nLocalidad: ${locality}\n\n${message}`
                        )}`}
                        onClick={() => solarSound.playTap()}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#0F172A] font-sans font-semibold text-sm px-5 py-3.5 transition-colors"
                      >
                        <Mail className="w-4 h-4 text-[#E58E26]" aria-hidden="true" />
                        <span>Enviar por email</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0F172A] text-slate-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5">
              <UnsolLogo tone="light" />
              <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
                Energías renovables en Algeciras, Campo de Gibraltar y toda España. Autoconsumo conectado a red, instalaciones aisladas, bombeo de agua solar y huertos solares.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F5B041]">
                Contacto
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href="tel:+34678638111"
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    678 638 111 · WhatsApp y presupuestos
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+34678584489"
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    678 584 489 · Atención técnica
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+34956775105"
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    956 775 105 · Oficina Algeciras
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:administracion@unsolgestion.com"
                    className="hover:text-white transition-colors"
                  >
                    administracion@unsolgestion.com
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F5B041]">
                Información
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal({ type: 'legal' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Aviso legal
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal({ type: 'privacidad' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Política de privacidad
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal({ type: 'cookies' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Política de cookies
                  </button>
                </li>
                <li>
                  <a
                    href={buildUnsolWhatsApp('Hola Unsol Gestión, solicito información.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#25D366] hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WhatsApp directo</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
            <p>
              Unsol Gestión · Algeciras (Cádiz) · Propuesta de diseño · Web no oficial
            </p>
            <p>No indexada por buscadores (noindex, nofollow)</p>
          </div>
        </div>
      </footer>
    </>
  );
}
