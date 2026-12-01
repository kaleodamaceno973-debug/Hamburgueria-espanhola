import { useEffect } from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import {
  UNSOL_CONTACT,
  buildUnsolWhatsApp,
  type UnsolModalType,
} from '../data/unsolData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

interface UnsolModalProps {
  modal: UnsolModalType;
  onClose: () => void;
}

export function UnsolModal({ modal, onClose }: UnsolModalProps) {
  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[110] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl rounded-2xl bg-white text-[#0F172A] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-slate-100 border border-slate-200 flex items-center justify-center text-[#0F172A] cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {modal.type === 'service' ? (
          <div>
            <div className="h-56 overflow-hidden bg-slate-100">
              <ResilientImage
                src={modal.item.image}
                alt={modal.item.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E58E26]">
                {modal.item.tag}
              </span>
              <h3 className="mt-1.5 font-display font-extrabold text-2xl text-[#0F172A]">
                {modal.item.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                {modal.item.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {modal.item.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                  >
                    <Check
                      className="w-4 h-4 text-[#E58E26] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#475569]">
                  Aplicaciones: {modal.item.applications.join(', ')}
                </span>
                <a
                  href={buildUnsolWhatsApp(
                    `Hola Unsol Gestión, me interesa información sobre: ${modal.item.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => solarSound.playTap()}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E58E26] hover:bg-[#cf7d1b] text-[#0F172A] font-bold text-sm px-5 py-2.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Consultar este sistema</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E58E26]">
              Información de la propuesta
            </span>
            <h3 className="mt-1.5 font-display font-extrabold text-2xl text-[#0F172A]">
              {modal.type === 'legal'
                ? 'Aviso legal'
                : modal.type === 'privacidad'
                  ? 'Política de privacidad'
                  : 'Política de cookies'}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#475569] leading-relaxed">
              <p>
                Esta página constituye una <strong>propuesta de diseño conceptual (web no oficial)</strong> elaborada para mostrar la oferta de servicios de <strong>{UNSOL_CONTACT.brand}</strong> en Algeciras y el Campo de Gibraltar.
              </p>
              <p>
                Los teléfonos de atención ({UNSOL_CONTACT.phones.map((p) => p.display).join(' · ')}) y correos electrónicos (administracion@unsolgestion.com / jgarcia@unsolgestion.com) corresponden a los canales públicos de contacto directo de la empresa.
              </p>
              <p>
                Al enviar el formulario o abrir WhatsApp, únicamente se genera un mensaje voluntario en tu propio dispositivo con los datos introducidos, sin almacenamiento en bases de datos de terceros ni rastreadores publicitarios.
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-[#0F172A] text-white font-semibold text-sm px-5 py-2.5 cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
