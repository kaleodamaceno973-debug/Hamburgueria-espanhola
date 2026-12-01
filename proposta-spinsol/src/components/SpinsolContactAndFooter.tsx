import { useEffect, useState, type FormEvent } from 'react';
import {
  Phone,
  MessageCircle,
  Instagram,
  CheckCircle2,
  AlertCircle,
  Cookie,
  X,
} from 'lucide-react';
import { SpinsolLogo } from './SpinsolLogo';
import {
  SPINSOL_COMPANY,
  buildSpinsolWhatsApp,
  type SpinsolModalType,
} from '../data/spinsolData';
import { solarSound } from '../lib/sound';

interface SpinsolContactAndFooterProps {
  prefillMessage: string;
  onOpenModal: (modal: SpinsolModalType) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  town?: string;
  privacy?: string;
}

export function SpinsolContactAndFooter({
  prefillMessage,
  onOpenModal,
}: SpinsolContactAndFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [town, setTown] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const [cookieOpen, setCookieOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [cookieSaved, setCookieSaved] = useState(false);

  useEffect(() => {
    if (!prefillMessage) return;
    setMessage(prefillMessage);
  }, [prefillMessage]);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Indícanos tu nombre.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Introduce un email válido.';
    }
    const cleanPhone = phone.replace(/\s+/g, '').replace(/^\+?34/, '');
    if (!/^\d{9}$/.test(cleanPhone)) {
      next.phone = 'Introduce un teléfono de 9 dígitos.';
    }
    if (town.trim().length < 2) next.town = 'Indícanos tu población.';
    if (!privacyAccepted) {
      next.privacy = 'Debes aceptar la política de privacidad.';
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
    const waText = [
      'Hola SpinSol Project, os escribo desde el formulario de la web:',
      `Nombre: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Teléfono: ${phone.trim()}`,
      `Población: ${town.trim()}`,
      message.trim() ? `Mensaje: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSentUrl(buildSpinsolWhatsApp(waText));
  };

  return (
    <>
      {/* SECTION 12: Hablamos cuando quieras */}
      <section id="contacto" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.1] text-[#0242C0] mb-3">
                  Hablamos cuando quieras
                </h2>
                <p className="text-base text-[#555555] leading-relaxed">
                  Te atiende una persona del equipo, no un centro de llamadas.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={SPINSOL_COMPANY.phone1Href}
                    onClick={() => solarSound.playTap()}
                    className="inline-flex items-center gap-2 font-display font-extrabold text-xl sm:text-2xl text-[#0242C0] hover:text-[#01349A] tabular-nums"
                  >
                    <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{SPINSOL_COMPANY.phone1Display}</span>
                  </a>
                  <span className="text-neutral-300" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={SPINSOL_COMPANY.phone2Href}
                    onClick={() => solarSound.playTap()}
                    className="inline-flex items-center gap-2 font-display font-extrabold text-xl sm:text-2xl text-[#0242C0] hover:text-[#01349A] tabular-nums"
                  >
                    <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{SPINSOL_COMPANY.phone2Display}</span>
                  </a>
                </div>

                <p className="text-sm font-medium text-[#555555]">
                  Trabajamos en {SPINSOL_COMPANY.regions}.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={buildSpinsolWhatsApp(
                    'Hola SpinSol Project, me gustaría hablar sobre una instalación de placas solares.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => solarSound.playTap()}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] rounded-[14px] bg-[#25D366] hover:bg-[#1ebe5d] text-white font-sans font-extrabold text-xs sm:text-sm tracking-widest uppercase px-7 py-3.5 shadow-sm transition-colors"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>ESCRÍBENOS POR WHATSAPP</span>
                </a>
              </div>
            </div>

            {/* Borderless gray-input Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[20px] bg-white border border-neutral-200 p-6 sm:p-9 shadow-spinsol-card">
                {sentUrl ? (
                  <div role="status" className="py-8 text-center space-y-5">
                    <div className="h-16 w-16 rounded-full bg-[#FFF6CC] text-[#0242C0] mx-auto flex items-center justify-center">
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-extrabold text-2xl text-[#0242C0]">
                      ¡Mensaje enviado correctamente!
                    </h3>
                    <p className="text-sm sm:text-base text-[#555555] max-w-md mx-auto">
                      Un técnico de SpinSol Project revisará tu consulta y se
                      pondrá en contacto contigo. También puedes enviarlo
                      directamente por WhatsApp:
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                      <a
                        href={sentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center min-h-[48px] rounded-[14px] bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs tracking-wider uppercase px-6 py-3"
                      >
                        Abrir en WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setSentUrl(null)}
                        className="inline-flex items-center justify-center min-h-[48px] rounded-[14px] bg-[#F7F7F7] text-[#1A1A1A] font-bold text-xs tracking-wider uppercase px-5 py-3 cursor-pointer"
                      >
                        Enviar otra consulta
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="spinsol-name"
                          className="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1.5"
                        >
                          Nombre
                        </label>
                        <input
                          id="spinsol-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name)
                              setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="Tu nombre"
                          className="w-full min-h-[48px] rounded-[12px] bg-[#F7F7F7] border-0 px-4 text-sm text-[#1A1A1A] placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-[#0242C0]"
                        />
                        {errors.name && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-[#0242C0] font-semibold">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="spinsol-email"
                          className="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1.5"
                        >
                          Email
                        </label>
                        <input
                          id="spinsol-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email)
                              setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="tu@email.com"
                          className="w-full min-h-[48px] rounded-[12px] bg-[#F7F7F7] border-0 px-4 text-sm text-[#1A1A1A] placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-[#0242C0]"
                        />
                        {errors.email && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-[#0242C0] font-semibold">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="spinsol-phone"
                          className="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1.5"
                        >
                          Teléfono
                        </label>
                        <input
                          id="spinsol-phone"
                          type="tel"
                          inputMode="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone)
                              setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder="666 000 000"
                          className="w-full min-h-[48px] rounded-[12px] bg-[#F7F7F7] border-0 px-4 text-sm text-[#1A1A1A] tabular-nums placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-[#0242C0]"
                        />
                        {errors.phone && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-[#0242C0] font-semibold">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="spinsol-town"
                          className="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1.5"
                        >
                          Población
                        </label>
                        <input
                          id="spinsol-town"
                          type="text"
                          value={town}
                          onChange={(e) => {
                            setTown(e.target.value);
                            if (errors.town)
                              setErrors({ ...errors, town: undefined });
                          }}
                          placeholder="Madrid, Toledo, Ávila…"
                          className="w-full min-h-[48px] rounded-[12px] bg-[#F7F7F7] border-0 px-4 text-sm text-[#1A1A1A] placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-[#0242C0]"
                        />
                        {errors.town && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-[#0242C0] font-semibold">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.town}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="spinsol-message"
                        className="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1.5"
                      >
                        Tu mensaje
                      </label>
                      <textarea
                        id="spinsol-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Cuéntanos sobre tu tejado, consumo o si te interesa financiación sin entrada…"
                        className="w-full rounded-[12px] bg-[#F7F7F7] border-0 p-4 text-sm text-[#1A1A1A] placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-[#0242C0]"
                      />
                    </div>

                    <div>
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={privacyAccepted}
                          onChange={(e) => {
                            setPrivacyAccepted(e.target.checked);
                            if (errors.privacy)
                              setErrors({ ...errors, privacy: undefined });
                          }}
                          className="mt-0.5 h-4 w-4 rounded accent-[#0242C0]"
                        />
                        <span className="text-xs text-[#555555]">
                          Acepto la{' '}
                          <button
                            type="button"
                            onClick={() => onOpenModal('privacidad')}
                            className="font-bold text-[#0242C0] underline cursor-pointer"
                          >
                            política de privacidad
                          </button>
                        </span>
                      </label>
                      {errors.privacy && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-[#0242C0] font-semibold">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.privacy}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full min-h-[52px] rounded-[14px] bg-[#0242C0] hover:bg-[#01349A] text-white font-sans font-extrabold text-sm tracking-widest uppercase px-6 py-3.5 transition-colors cursor-pointer"
                    >
                      ENVIAR
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: Dark Blue Footer #012878 (never black) */}
      <footer className="bg-[#012878] text-white pt-16 pb-20 sm:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
            <div className="space-y-4">
              <SpinsolLogo variant="white" />
              <p className="text-xs text-white/80 leading-relaxed">
                {SPINSOL_COMPANY.proposalLabel}
              </p>
            </div>

            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#F8D500] mb-4">
                Zonas de trabajo
              </h3>
              <ul className="space-y-2 text-sm text-white/90">
                <li>Comunidad de Madrid</li>
                <li>Castilla-La Mancha</li>
                <li>Castilla y León</li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#F8D500] mb-4">
                Contacto directo
              </h3>
              <ul className="space-y-2.5 text-sm text-white/90">
                <li>
                  <a
                    href={SPINSOL_COMPANY.phone1Href}
                    className="hover:text-[#F8D500] transition-colors tabular-nums"
                  >
                    {SPINSOL_COMPANY.phone1Display}
                  </a>
                </li>
                <li>
                  <a
                    href={SPINSOL_COMPANY.phone2Href}
                    className="hover:text-[#F8D500] transition-colors tabular-nums"
                  >
                    {SPINSOL_COMPANY.phone2Display}
                  </a>
                </li>
                <li className="pt-1">
                  <a
                    href={SPINSOL_COMPANY.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white hover:text-[#F8D500] transition-colors"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#F8D500] mb-4">
                Legal
              </h3>
              <ul className="space-y-2.5 text-sm text-white/90">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('aviso')}
                    className="hover:text-[#F8D500] transition-colors cursor-pointer"
                  >
                    Aviso legal
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('privacidad')}
                    className="hover:text-[#F8D500] transition-colors cursor-pointer"
                  >
                    Política de privacidad
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('cookies')}
                    className="hover:text-[#F8D500] transition-colors cursor-pointer"
                  >
                    Cookies
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
            <p>© {new Date().getFullYear()} SpinSol Project · {SPINSOL_COMPANY.regions}</p>
            <p>{SPINSOL_COMPANY.proposalLabel}</p>
          </div>
        </div>
      </footer>

      {/* Fixed Bottom-Left Round Blue Cookie Button */}
      <button
        type="button"
        onClick={() => {
          solarSound.playTap();
          setCookieSaved(false);
          setCookieOpen(true);
        }}
        aria-label="Configurar cookies"
        title="Configurar cookies"
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 h-12 w-12 rounded-full bg-[#0242C0] hover:bg-[#01349A] text-[#F8D500] shadow-lg inline-flex items-center justify-center transition-transform hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F8D500]"
      >
        <Cookie className="h-5 w-5" aria-hidden="true" />
      </button>

      {cookieOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Preferencias de cookies"
          className="fixed bottom-20 left-4 right-4 sm:right-auto sm:w-96 z-50 rounded-[18px] bg-white text-[#1A1A1A] p-5 shadow-2xl border border-[#0242C0]/20"
        >
          <div className="flex items-center justify-between gap-3 mb-3">
            <h3 className="font-display font-bold text-base text-[#0242C0]">
              Configuración de cookies
            </h3>
            <button
              type="button"
              onClick={() => setCookieOpen(false)}
              aria-label="Cerrar cookies"
              className="h-8 w-8 rounded-full bg-[#F7F7F7] inline-flex items-center justify-center text-[#0242C0] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="text-xs text-[#555555] leading-relaxed mb-4">
            Usamos cookies técnicas necesarias para el funcionamiento básico y
            analíticas opcionales para mejorar la experiencia.
          </p>

          <div className="space-y-2 mb-4 text-xs">
            <div className="flex items-center justify-between rounded-[12px] bg-[#F7F7F7] px-3 py-2.5">
              <span className="font-semibold text-[#1A1A1A]">
                Técnicas esenciales
              </span>
              <span className="font-bold text-[#0242C0]">Activas</span>
            </div>
            <label className="flex items-center justify-between rounded-[12px] bg-[#F7F7F7] px-3 py-2.5 cursor-pointer">
              <span className="font-semibold text-[#1A1A1A]">
                Analítica opcional
              </span>
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                className="h-4 w-4 accent-[#0242C0]"
              />
            </label>
          </div>

          {cookieSaved && (
            <p className="text-xs font-bold text-[#0242C0] mb-3">
              Preferencias guardadas.
            </p>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                solarSound.playSuccess();
                setCookieSaved(true);
                window.setTimeout(() => setCookieOpen(false), 550);
              }}
              className="flex-1 min-h-[42px] rounded-[12px] bg-[#F8D500] text-[#0242C0] font-bold text-xs uppercase tracking-wider px-3 cursor-pointer"
            >
              Guardar
            </button>
            <button
              type="button"
              onClick={() => {
                solarSound.playSuccess();
                setAnalyticsEnabled(true);
                setCookieSaved(true);
                window.setTimeout(() => setCookieOpen(false), 550);
              }}
              className="flex-1 min-h-[42px] rounded-[12px] bg-[#0242C0] text-white font-bold text-xs uppercase tracking-wider px-3 cursor-pointer"
            >
              Aceptar todas
            </button>
          </div>
        </div>
      )}
    </>
  );
}
