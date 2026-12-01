import { useEffect } from 'react';
import { X } from 'lucide-react';
import {
  SPINSOL_COMPANY,
  buildSpinsolWhatsApp,
  type SpinsolModalType,
} from '../data/spinsolData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

interface SpinsolModalProps {
  modal: SpinsolModalType;
  onClose: () => void;
}

export function SpinsolModal({ modal, onClose }: SpinsolModalProps) {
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
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#012878]/65 backdrop-blur-xs"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-[20px] bg-white text-[#1A1A1A] p-6 sm:p-8 shadow-2xl border border-neutral-200">
        <button
          type="button"
          onClick={() => {
            solarSound.playTap();
            onClose();
          }}
          aria-label="Cerrar ventana"
          className="absolute top-4 right-4 h-10 w-10 rounded-full bg-[#FFF6CC] hover:bg-[#F8D500] inline-flex items-center justify-center text-[#0242C0] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {typeof modal === 'object' && modal.type === 'project' ? (
          <div className="space-y-5">
            <div className="rounded-[16px] overflow-hidden aspect-[4/3] bg-[#0242C0]">
              <ResilientImage
                src={modal.image}
                alt={`Instalación SpinSol Project en ${modal.location}`}
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0242C0] mb-1">
                {modal.region}
              </p>
              <h3 className="font-display font-extrabold text-2xl text-[#1A1A1A] mb-2">
                {modal.location}
              </h3>
              <p className="text-sm text-[#555555] leading-relaxed mb-4">
                {modal.summary}
              </p>
              <dl className="divide-y divide-neutral-200 text-sm mb-6">
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-xs font-bold uppercase text-[#555555]">
                    Paneles
                  </dt>
                  <dd className="font-semibold text-[#1A1A1A]">{modal.panels}</dd>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-xs font-bold uppercase text-[#555555]">
                    Inversor
                  </dt>
                  <dd className="font-semibold text-[#1A1A1A]">
                    {modal.inverter}
                  </dd>
                </div>
              </dl>

              <a
                href={buildSpinsolWhatsApp(
                  `Hola SpinSol Project, me interesa una instalación parecida a la de ${modal.location} (${modal.panels}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[48px] rounded-[14px] bg-[#F8D500] hover:bg-[#ffe126] text-[#0242C0] font-bold text-xs tracking-wider uppercase px-6 py-3"
              >
                SOLICITAR ESTUDIO SIMILAR ▸
              </a>
            </div>
          </div>
        ) : (
          <div className="space-y-4 pr-6">
            <h3 className="font-display font-extrabold text-2xl text-[#0242C0]">
              {modal === 'aviso' && 'Aviso Legal'}
              {modal === 'privacidad' && 'Política de Privacidad'}
              {modal === 'cookies' && 'Política de Cookies'}
            </h3>
            <p className="text-sm text-[#555555] leading-relaxed">
              <strong className="text-[#1A1A1A]">
                {SPINSOL_COMPANY.proposalLabel}:
              </strong>{' '}
              Esta web es una propuesta visual e interactiva no oficial dedicada
              a SpinSol Project ({SPINSOL_COMPANY.regions}).
            </p>
            <p className="text-sm text-[#555555] leading-relaxed">
              Teléfonos de contacto directo: {SPINSOL_COMPANY.phone1Display} y{' '}
              {SPINSOL_COMPANY.phone2Display}. Los datos del formulario solo se
              emplean para preparar tu consulta o abrir tu mensaje por WhatsApp.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
