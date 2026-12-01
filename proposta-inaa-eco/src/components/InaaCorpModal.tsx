import { useEffect } from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import {
  INAA_CONTACT,
  buildInaaWhatsApp,
  type InaaCorpModalType,
} from '../data/inaaCorpData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

interface InaaCorpModalProps {
  modal: InaaCorpModalType;
  onClose: () => void;
}

export function InaaCorpModal({ modal, onClose }: InaaCorpModalProps) {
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
      className="fixed inset-0 z-[120] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl rounded-3xl bg-white text-[#0F172A] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-slate-100 border border-slate-200 flex items-center justify-center text-[#0F172A] cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {modal.type === 'tech' ? (
          <div>
            <div className="h-56 overflow-hidden bg-slate-100">
              <ResilientImage
                src={modal.item.image}
                alt={modal.item.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#15803D]">
                {modal.item.tag}
              </span>
              <h3 className="mt-1.5 font-display font-extrabold text-2xl text-[#0A3D2E]">
                {modal.item.title}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-slate-700">
                {modal.item.subtitle}
              </p>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {modal.item.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {modal.item.checks.map((chk) => (
                  <li key={chk} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                    <Check
                      className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{chk}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-slate-200 flex justify-end">
                <a
                  href={buildInaaWhatsApp(
                    `Hola INAA, solicito ficha técnica y estudio de: ${modal.item.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => solarSound.playTap()}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#EAB308] hover:bg-[#CA8A04] text-[#06281E] font-bold text-sm px-5 py-3"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Solicitar estudio por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#15803D]">
              Información legal de la propuesta
            </span>
            <h3 className="mt-1.5 font-display font-extrabold text-2xl text-[#0A3D2E]">
              {modal.type === 'legal' ? 'Aviso legal' : 'Política de privacidad'}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
              <p>
                Esta web constituye una <strong>propuesta de diseño conceptual (web no oficial)</strong> sobre la actividad de <strong>{INAA_CONTACT.legalName}</strong>, {INAA_CONTACT.address}.
              </p>
              <p>
                Los datos públicos de contacto ({INAA_CONTACT.phoneDisplay} · {INAA_CONTACT.email}) redirigen a WhatsApp o correo electrónico de forma directa sin almacenar registros en bases de datos de terceros.
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-2xl bg-[#0A3D2E] text-white font-semibold text-sm px-5 py-2.5 cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
