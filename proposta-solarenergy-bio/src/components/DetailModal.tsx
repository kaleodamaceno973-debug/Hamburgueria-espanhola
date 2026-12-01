import { useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import {
  COMPANY,
  buildWhatsAppLink,
  type ModalContentKey,
} from '../data/solarBioData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

interface DetailModalProps {
  modal: ModalContentKey | null;
  onClose: () => void;
}

export function DetailModal({ modal, onClose }: DetailModalProps) {
  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[24px] bg-white text-[#131313] p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={() => {
            solarSound.playTap();
            onClose();
          }}
          aria-label="Cerrar ventana"
          className="absolute top-4 right-4 h-10 w-10 rounded-full bg-[#F7F8F9] hover:bg-neutral-200 inline-flex items-center justify-center text-[#131313] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {modal.type === 'project' && (
          <div className="space-y-5">
            <div className="rounded-[18px] overflow-hidden aspect-[16/9] bg-[#141414]">
              <ResilientImage
                src={modal.image}
                alt={modal.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#F2A900] mb-1">
                {modal.subtitle}
              </p>
              <h3 className="font-display font-extrabold text-2xl text-[#131313] mb-3">
                {modal.title}
              </h3>
              <p className="text-sm text-[#525252] leading-relaxed mb-4">
                {modal.description}
              </p>
              <ul className="space-y-2 mb-6">
                {modal.specs.map((sp) => (
                  <li
                    key={sp}
                    className="flex items-start gap-2 text-sm text-[#131313]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-[#0B6B45] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{sp}</span>
                  </li>
                ))}
              </ul>
              <a
                href={buildWhatsAppLink(
                  COMPANY.whatsappNumber,
                  `Hola, me interesa una solución similar al proyecto "${modal.title}".`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[48px] rounded-[16px] bg-[#FDB813] hover:bg-[#FCC02A] text-[#131313] font-display font-bold text-sm px-6 py-3"
              >
                Consultar proyecto similar por WhatsApp
              </a>
            </div>
          </div>
        )}

        {modal.type === 'guide' && (
          <div className="space-y-4 pr-6">
            <span className="inline-block rounded-full bg-[#131313] text-white px-3 py-1 text-xs font-bold">
              📖 GUÍA 2026 · MÁLAGA Y ANDALUCÍA
            </span>
            <h3 className="font-display font-extrabold text-2xl text-[#131313]">
              Guía 2026 del Autoconsumo Solar en Málaga
            </h3>
            <p className="text-sm text-[#525252] leading-relaxed">
              Resumen práctico elaborado para ayudar a propietarios de Málaga y
              la Costa del Sol a entender cada fase del autoconsumo antes de
              invertir:
            </p>
            <div className="space-y-3 text-sm text-[#131313] leading-relaxed">
              <div className="rounded-2xl bg-[#F7F8F9] p-4">
                <strong>1. Dimensionado PVGIS sin sobredimensionar:</strong>{' '}
                Ajustamos el número de módulos de 600W según tu curva horaria
                real y orientación del tejado, evitando picos desperdiciados.
              </div>
              <div className="rounded-2xl bg-[#F7F8F9] p-4">
                <strong>2. Legalización e inscripción oficial:</strong> Registro
                PSE en IDAE nº 2025-03854-E-001, boletín eléctrico CIE y alta
                de compensación de excedentes.
              </div>
              <div className="rounded-2xl bg-[#F7F8F9] p-4">
                <strong>3. Ordenanzas municipales e IRPF 2026:</strong> Revisión
                previa de ordenanzas vigentes en tu ayuntamiento (IBI / ICIO) y
                entrega de documentación técnica para valorar deducciones IRPF.
              </div>
            </div>
            <a
              href="#estudio-gratuito"
              onClick={onClose}
              className="inline-flex items-center justify-center min-h-[48px] rounded-[16px] bg-[#FDB813] text-[#131313] font-display font-bold text-sm px-6 py-3"
            >
              Solicitar estudio adaptado a mi vivienda
            </a>
          </div>
        )}

        {modal.type === 'municipal' && (
          <div className="space-y-4 pr-6">
            <h3 className="font-display font-extrabold text-2xl text-[#131313]">
              Incentivos municipales en la Costa del Sol
            </h3>
            <p className="text-sm text-[#525252] leading-relaxed">
              Las ordenanzas fiscales de IBI e ICIO pueden modificarse cada
              ejercicio presupuestario. Verificamos siempre el texto municipal
              vigente para tu referencia catastral antes de estimar bonificaciones:
            </p>
            <ul className="space-y-2 text-sm text-[#131313]">
              <li>
                <strong>Málaga capital, Fuengirola y Mijas:</strong> Comprobamos
                requisitos de potencia mínima, porcentaje bonificado y duración
                vigente en la ordenanza del año en curso.
              </li>
              <li>
                <strong>Marbella, Estepona y Sotogrande (San Roque):</strong>{' '}
                Validamos si aplica bonificación sobre IBI residencial o licencia
                urbanística (ICIO) para obra menor o declaración responsable.
              </li>
            </ul>
          </div>
        )}

        {(modal.type === 'pvgis-notes' ||
          modal.type === 'glossary' ||
          modal.type === 'methodology') && (
          <div className="space-y-4 pr-6">
            <h3 className="font-display font-extrabold text-2xl text-[#131313]">
              {modal.type === 'pvgis-notes' && 'Notas sobre el cálculo (*)'}
              {modal.type === 'glossary' && 'Glosario técnico fotovoltaico'}
              {modal.type === 'methodology' &&
                'Metodología y fuentes oficiales (PVGIS)'}
            </h3>
            <div className="space-y-3 text-sm text-[#525252] leading-relaxed">
              {modal.type === 'pvgis-notes' && (
                <>
                  <p>
                    * Los importes orientativos mostrados en la tabla PVGIS
                    corresponden a instalaciones residenciales estándar en
                    cubierta accesible en provincia de Málaga con tramitación
                    incluida y sin almacenamiento en baterías.
                  </p>
                  <p>
                    El presupuesto definitivo depende de visita o revisión
                    satelital, longitud de cableado, protecciones existentes y
                    estructura requerida.
                  </p>
                </>
              )}
              {modal.type === 'glossary' && (
                <>
                  <p>
                    <strong className="text-[#131313]">kWp (kilovatio pico):</strong>{' '}
                    Potencia máxima nominal que generan los paneles en
                    condiciones estándar de laboratorio.
                  </p>
                  <p>
                    <strong className="text-[#131313]">MWh / kWh al año:</strong>{' '}
                    Energía total eléctrica producida a lo largo de 12 meses.
                  </p>
                  <p>
                    <strong className="text-[#131313]">Excedentes:</strong>{' '}
                    Energía instantánea no consumida que se vierte a red para
                    compensación en factura o se guarda en batería LFP.
                  </p>
                </>
              )}
              {modal.type === 'methodology' && (
                <>
                  <p>
                    Las estimaciones de irradiación y producción específica se
                    calculan mediante la herramienta oficial{' '}
                    <strong className="text-[#131313]">
                      PVGIS (Photovoltaic Geographical Information System)
                    </strong>{' '}
                    de la Comisión Europea (base de datos solar SARAH2 para
                    coordenadas de Málaga / Fuengirola).
                  </p>
                  <p>
                    Datos corporativos y habilitación contrastables en IDAE (nº
                    2025-03854-E-001) y BORME.
                  </p>
                </>
              )}
            </div>
          </div>
        )}

        {modal.type === 'adios' && (
          <div className="space-y-4 pr-6">
            <span className="inline-block rounded-full bg-[#111111] text-[#7CF500] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider">
              Adiós Eléctricas · Off-Grid
            </span>
            <h3 className="font-display font-extrabold text-2xl text-[#131313]">
              Autonomía energética y sistemas aislados o con backup total
            </h3>
            <p className="text-sm text-[#525252] leading-relaxed">
              Diseñamos arquitecturas híbridas con inversores Victron / Huawei y
              bancos de baterías LFP de alta capacidad para fincas aisladas,
              viviendas con cortes frecuentes o clientes que desean reducir al
              mínimo su dependencia de red.
            </p>
            <a
              href={buildWhatsAppLink(
                COMPANY.whatsappNumber,
                'Hola, quiero información sobre Adiós Eléctricas (autonomía energética y sistemas off-grid).'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[48px] rounded-full bg-[#7CF500] text-[#111111] font-display font-extrabold text-sm px-6 py-3"
            >
              Hablar con ingeniería Off-Grid
            </a>
          </div>
        )}

        {modal.type === 'legal' && (
          <div className="space-y-4 pr-6">
            <h3 className="font-display font-extrabold text-2xl text-[#131313]">
              {modal.doc === 'aviso' && 'Aviso Legal'}
              {modal.doc === 'privacidad' && 'Política de Privacidad'}
              {modal.doc === 'cookies' && 'Política de Cookies'}
              {modal.doc === 'terminos' && 'Términos y Condiciones'}
            </h3>
            <div className="space-y-3 text-sm text-[#525252] leading-relaxed">
              <p>
                <strong className="text-[#131313]">
                  Propuesta de diseño · Web no oficial:
                </strong>{' '}
                Esta página constituye una maqueta de propuesta creativa y
                funcional.
              </p>
              <p>
                Titular de marca referenciado: {COMPANY.legalName} · CIF{' '}
                {COMPANY.cif} (VAT {COMPANY.vat}) · {COMPANY.address} ·{' '}
                {COMPANY.email} · {COMPANY.phoneDisplay}.
              </p>
              <p>
                Los datos introducidos en los formularios se utilizan
                exclusivamente para generar tu resumen de estudio solar o abrir
                tu consulta voluntaria mediante WhatsApp.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
