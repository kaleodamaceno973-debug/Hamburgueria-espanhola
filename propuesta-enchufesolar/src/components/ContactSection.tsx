import { sfx } from '../lib/sfx';
import { useEffect, useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { COMPANY_INFO, HAS_WHATSAPP, getWhatsAppUrl } from '../data/solarez';
import type { CalculatorPrefill } from './SavingsCalculator';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  prefillData: CalculatorPrefill | null;
}

interface FormErrors {
  name?: string;
  municipality?: string;
  bill?: string;
}

export function ContactSection({ prefillData }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [municipality, setMunicipality] = useState('');
  const [billAmount, setBillAmount] = useState('140');
  const [propertyType, setPropertyType] = useState<'Vivienda' | 'Empresa'>(
    'Vivienda'
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!prefillData) return;
    setBillAmount(String(prefillData.bill));
    setPropertyType(prefillData.propertyType);
  }, [prefillData]);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Indicarnos vuestro nombre para dirigir el estudio.';
    }
    if (municipality.trim().length < 2) {
      next.municipality = 'Indicarnos vuestro municipio.';
    }
    const numBill = Number(billAmount);
    if (!billAmount.trim() || Number.isNaN(numBill) || numBill < 15) {
      next.bill = 'Introducid un importe aproximado de factura (mín. 15 €).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) {
      sfx.play('close');
      return;
    }

    const lines = [
      `Hola, somos ${name.trim()} y queremos solicitar un Estudio Gratuito con ${COMPANY_INFO.name}.`,
      `Municipio: ${municipality.trim()}`,
      `Tipo de inmueble: ${propertyType}`,
      `Factura mensual aproximada: ${billAmount.trim()} €`,
    ];

    if (prefillData && Number(billAmount) === prefillData.bill) {
      lines.push(
        `Estimación calculadora: ${prefillData.recommendedKwp} kWp · ahorro aprox. ${prefillData.annualSavings} €/año`
      );
    }

    const url = getWhatsAppUrl(lines.join('\n'));
    setSubmittedUrl(url);
    sfx.play('chime');
    if (!HAS_WHATSAPP) return; // propuesta: aún sin WhatsApp real conectado

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <section id="contacto" className="bg-cream text-ink-dark py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold text-forest-mid mb-2">
              Contacto directo
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] mb-5">
              Pedid vuestro{' '}
              <span className="text-gradient-solar-light">
                estudio gratuito hoy.
              </span>
            </h2>
            <p className="text-base text-ink-dark-muted leading-relaxed mb-10">
              Evaluamos vuestra cubierta, calculamos la producción anual y
              comprobamos todas las bonificaciones de IBI e IRPF disponibles en
              vuestro municipio.
            </p>

            <div className="space-y-5 border-t border-line-light pt-8">
              <div className="flex items-start gap-4">
                <MapPin
                  className="h-5 w-5 text-forest-mid shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="text-xs font-semibold text-ink-dark-muted block">
                    Dirección
                  </span>
                  <span className="text-base font-semibold text-ink-dark">
                    {COMPANY_INFO.address}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock
                  className="h-5 w-5 text-forest-mid shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="text-xs font-semibold text-ink-dark-muted block">
                    Horario de atención
                  </span>
                  <span className="text-base font-semibold text-ink-dark">
                    {COMPANY_INFO.hours}
                  </span>
                </div>
              </div>

              {COMPANY_INFO.phoneDisplay && (<div className="flex items-start gap-4">
                <Phone
                  className="h-5 w-5 text-forest-mid shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="text-xs font-semibold text-ink-dark-muted block">
                    Teléfono / WhatsApp
                  </span>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="text-base font-semibold text-ink-dark hover:text-forest-mid tabular-nums"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>)}

              {COMPANY_INFO.email && (<div className="flex items-start gap-4">
                <Mail
                  className="h-5 w-5 text-forest-mid shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="text-xs font-semibold text-ink-dark-muted block">
                    Correo electrónico
                  </span>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-base font-semibold text-ink-dark hover:text-forest-mid"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>)}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[22px] border border-line-light bg-cream-card p-6 sm:p-10 shadow-soft-light">
              <h3 className="font-display text-2xl font-bold text-ink-dark mb-2">
                Estudio gratuito por WhatsApp
              </h3>
              <p className="text-sm text-ink-dark-muted mb-8">
                Rellenad estos cuatro datos y abriremos vuestro mensaje listo en
                WhatsApp para atenderos de inmediato.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-sm font-semibold text-ink-dark mb-2"
                    >
                      Nombre
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Vuestro nombre"
                      className="w-full min-h-[48px] rounded-[16px] border border-line-light bg-cream px-4 py-3 text-sm text-ink-dark placeholder:text-ink-dark-muted/70 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-forest"
                    />
                    {errors.name && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-danger">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-municipality"
                      className="block text-sm font-semibold text-ink-dark mb-2"
                    >
                      Municipio
                    </label>
                    <input
                      id="lead-municipality"
                      type="text"
                      value={municipality}
                      onChange={(e) => {
                        setMunicipality(e.target.value);
                        if (errors.municipality)
                          setErrors({ ...errors, municipality: undefined });
                      }}
                      placeholder="Ej.: Lucena, Cabra, Puente Genil..."
                      className="w-full min-h-[48px] rounded-[16px] border border-line-light bg-cream px-4 py-3 text-sm text-ink-dark placeholder:text-ink-dark-muted/70 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-forest"
                    />
                    {errors.municipality && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-danger">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.municipality}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="lead-bill"
                      className="block text-sm font-semibold text-ink-dark mb-2"
                    >
                      Factura mensual aproximada (€)
                    </label>
                    <input
                      id="lead-bill"
                      type="number"
                      min={15}
                      max={5000}
                      value={billAmount}
                      onChange={(e) => {
                        setBillAmount(e.target.value);
                        if (errors.bill) setErrors({ ...errors, bill: undefined });
                      }}
                      className="w-full min-h-[48px] rounded-[16px] border border-line-light bg-cream px-4 py-3 text-sm text-ink-dark tabular-nums focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-forest"
                    />
                    {errors.bill && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-danger">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.bill}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-ink-dark mb-2">
                      Tipo de instalación
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Vivienda', 'Empresa'] as const).map((t) => {
                        const active = propertyType === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setPropertyType(t)}
                            className={`min-h-[48px] rounded-[16px] border font-display text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                              active
                                ? 'bg-forest text-lime border-forest'
                                : 'bg-cream text-ink-dark-muted border-line-light hover:border-forest'
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <MagneticButton type="submit" variant="primary" className="w-full">
                  Enviar por WhatsApp
                </MagneticButton>

                {submittedUrl && (
                  <div
                    role="status"
                    className="rounded-[16px] border border-forest/20 bg-cream p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5 text-sm text-ink-dark">
                      <CheckCircle2
                        className="h-4 w-4 text-forest-mid shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Mensaje listo para el equipo de {COMPANY_INFO.name}.
                      </span>
                    </div>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-forest-mid underline underline-offset-4 whitespace-nowrap"
                    >
                      Abrir WhatsApp
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
