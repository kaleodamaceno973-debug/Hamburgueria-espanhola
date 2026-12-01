import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  STORE_CONTACT,
  buildStoreWhatsApp,
  type StoreModalType,
} from '../data/inaaStoreData';
import { InaaLogo } from './InaaLogo';
import { solarSound } from '../lib/sound';

interface InaaStoreContactFooterProps {
  onOpenModal: (modal: StoreModalType) => void;
}

export function InaaStoreContactFooter({
  onOpenModal,
}: InaaStoreContactFooterProps) {
  return (
    <footer
      id="contacto"
      className="bg-[#06281E] text-emerald-100/85 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <InaaLogo tone="light" />
            <p className="text-sm text-emerald-100/75 leading-relaxed max-w-sm">
              Tienda online de equipos solares térmicos, captadores de tubos y paneles fotovoltaicos híbridos PVT certificados Solar Keymark.
            </p>
            <p className="inline-flex items-start gap-2 text-sm text-white">
              <MapPin
                className="w-4 h-4 text-[#EAB308] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{STORE_CONTACT.address}</span>
            </p>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#EAB308]">
              Contacto directo Tienda
            </p>
            <p>
              <a
                href={`tel:${STORE_CONTACT.phoneTel}`}
                onClick={() => solarSound.playTap()}
                className="inline-flex items-center gap-2 hover:text-white tabular-nums font-semibold"
              >
                <Phone className="w-4 h-4 text-[#EAB308]" aria-hidden="true" />
                <span>{STORE_CONTACT.phoneDisplay}</span>
              </a>
            </p>
            <p>
              <a
                href={`mailto:${STORE_CONTACT.email}`}
                className="inline-flex items-center gap-2 hover:text-white font-semibold"
              >
                <Mail className="w-4 h-4 text-[#EAB308]" aria-hidden="true" />
                <span>{STORE_CONTACT.email}</span>
              </a>
            </p>
            <p>
              <a
                href={buildStoreWhatsApp(
                  'Hola Tienda INAA, tengo una consulta sobre envío o producto.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#25D366] hover:underline font-semibold"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Atención directa por WhatsApp</span>
              </a>
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#EAB308]">
              Información legal
            </p>
            <p>
              <button
                type="button"
                onClick={() =>
                  onOpenModal({ type: 'policy', kind: 'legal' })
                }
                className="hover:text-white cursor-pointer"
              >
                Aviso legal
              </button>
            </p>
            <p>
              <button
                type="button"
                onClick={() =>
                  onOpenModal({ type: 'policy', kind: 'privacidad' })
                }
                className="hover:text-white cursor-pointer"
              >
                Privacidad
              </button>
            </p>
            <p>
              <button
                type="button"
                onClick={() =>
                  onOpenModal({ type: 'policy', kind: 'envio' })
                }
                className="hover:text-white cursor-pointer"
              >
                Política de envíos
              </button>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-emerald-200/65">
          <p>
            © {STORE_CONTACT.legalName} · Propuesta de diseño · Web no oficial
          </p>
          <p>noindex, nofollow</p>
        </div>
      </div>
    </footer>
  );
}
