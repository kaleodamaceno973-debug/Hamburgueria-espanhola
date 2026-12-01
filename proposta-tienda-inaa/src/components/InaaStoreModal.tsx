import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  Send,
  ShieldCheck,
  ShoppingCart,
  X,
} from 'lucide-react';
import {
  STORE_CONTACT,
  buildStoreWhatsApp,
  formatEuro,
  type StoreModalType,
  type StoreProduct,
} from '../data/inaaStoreData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

interface InaaStoreModalProps {
  modal: StoreModalType;
  onClose: () => void;
  onAddToCart: (
    product: StoreProduct,
    variantId: string,
    quantity: number,
    sourceRect?: DOMRect
  ) => void;
}

export function InaaStoreModal({
  modal,
  onClose,
  onAddToCart,
}: InaaStoreModalProps) {
  const [variantId, setVariantId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [priceFlash, setPriceFlash] = useState(false);

  const [empresa, setEmpresa] = useState('');
  const [cif, setCif] = useState('');
  const [provincia, setProvincia] = useState('');
  const [volumen, setVolumen] = useState('1 a 5 instalaciones / mes');
  const [b2bError, setB2bError] = useState('');
  const [b2bSent, setB2bSent] = useState(false);

  useEffect(() => {
    if (!modal) return;
    if (modal.type === 'product') {
      setVariantId(modal.product.variants[0].id);
      setQuantity(1);
      setActivePhotoIdx(0);
    }
    if (modal.type === 'b2b') {
      setB2bError('');
      setB2bSent(false);
    }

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

  const handleSelectVariant = (id: string) => {
    solarSound.playTap();
    setVariantId(id);
    setPriceFlash(true);
    window.setTimeout(() => setPriceFlash(false), 320);
  };

  const handleB2BSubmit = (e: FormEvent, mode: 'instalador' | 'distribuidor') => {
    e.preventDefault();
    setB2bError('');
    if (empresa.trim().length < 2) {
      setB2bError('Indica el nombre de tu empresa.');
      return;
    }
    if (cif.trim().length < 5) {
      setB2bError('Introduce un CIF / NIF válido.');
      return;
    }
    if (provincia.trim().length < 2) {
      setB2bError('Indica tu provincia de actuación.');
      return;
    }

    solarSound.playSuccess();
    setB2bSent(true);

    const roleText =
      mode === 'instalador' ? 'Instalador Profesional' : 'Distribuidor INAA';
    window.open(
      buildStoreWhatsApp(
        `Hola Tienda INAA, solicito alta B2B como ${roleText}:\n• Empresa: ${empresa.trim()}\n• CIF: ${cif.trim()}\n• Provincia: ${provincia.trim()}\n• Volumen estimado: ${volumen}`
      ),
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className={`fixed inset-0 z-[115] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center ${
        modal.type === 'product' ? 'p-0 sm:p-4' : 'p-4'
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full bg-white text-[#0F172A] shadow-2xl overflow-y-auto ${
          modal.type === 'product'
            ? 'h-full sm:h-auto sm:max-h-[92vh] sm:max-w-2xl sm:rounded-3xl'
            : 'max-w-lg max-h-[90vh] rounded-3xl'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="fixed sm:absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-slate-100 border border-slate-200 flex items-center justify-center text-[#0F172A] shadow-sm cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {modal.type === 'product' && (() => {
          const p = modal.product;
          const activeVar =
            p.variants.find((v) => v.id === variantId) || p.variants[0];
          const mainImage = p.gallery[activePhotoIdx] || p.image;
          return (
            <div>
              <div className="bg-slate-100">
                <div className="h-64 sm:h-72 overflow-hidden">
                  <ResilientImage
                    src={mainImage}
                    alt={p.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                {p.gallery.length > 1 && (
                  <div className="px-6 py-3 flex gap-3 bg-[#F7F8F5] border-b border-slate-200">
                    {p.gallery.map((img, i) => (
                      <button
                        key={`${p.id}-thumb-${i}`}
                        type="button"
                        onClick={() => {
                          solarSound.playTap();
                          setActivePhotoIdx(i);
                        }}
                        aria-label={`Vista ${i + 1}`}
                        className={`w-14 h-12 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          activePhotoIdx === i
                            ? 'border-[#EAB308] scale-105'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <ResilientImage
                          src={img}
                          alt={`${p.name} vista ${i + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-lg bg-[#EAB308] text-[#06281E] font-extrabold uppercase tracking-wider px-2.5 py-1">
                      {p.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#15803D]">
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                      {p.certified}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display font-extrabold text-2xl sm:text-3xl text-[#0A3D2E]">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {p.shortDesc}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Selecciona configuración
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {p.variants.map((v) => {
                      const active = v.id === activeVar.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => handleSelectVariant(v.id)}
                          className={`rounded-2xl px-4 py-2.5 text-xs font-bold border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#0A3D2E] border-[#0A3D2E] text-[#EAB308]'
                              : 'bg-[#F7F8F5] border-slate-200 text-[#0F172A] hover:border-[#15803D]'
                          }`}
                        >
                          {v.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <ul className="space-y-2 pt-1">
                  {p.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#0F172A]"
                    >
                      <Check
                        className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Importe total · IVA incluido
                    </span>
                    <span
                      className={`inline-block font-display font-extrabold text-3xl text-[#15803D] tabular-nums transition-transform duration-200 ${
                        priceFlash ? 'scale-110' : 'scale-100'
                      }`}
                    >
                      {formatEuro(activeVar.price * quantity)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="inline-flex items-center rounded-2xl border border-slate-300 bg-[#F7F8F5]">
                      <button
                        type="button"
                        aria-label="Menos cantidad"
                        onClick={() => {
                          solarSound.playTap();
                          setQuantity((q) => Math.max(1, q - 1));
                        }}
                        className="w-10 h-11 flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span className="px-3 font-bold text-sm tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Más cantidad"
                        onClick={() => {
                          solarSound.playTap();
                          setQuantity((q) => q + 1);
                        }}
                        className="w-10 h-11 flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        onAddToCart(p, activeVar.id, quantity, rect);
                        onClose();
                      }}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-2xl bg-[#EAB308] hover:bg-[#CA8A04] text-[#06281E] font-bold text-sm px-6 py-3.5 shadow-sm cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                      <span>Añadir al carrito</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {modal.type === 'b2b' && (
          <div className="p-6 sm:p-8">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#15803D]">
              Canal Profesional INAA
            </span>
            <h3 className="mt-1.5 font-display font-extrabold text-2xl text-[#0A3D2E]">
              {modal.mode === 'instalador'
                ? 'Alta para instaladores profesionales'
                : 'Solicitud para distribuidores INAA'}
            </h3>

            {b2bSent ? (
              <div className="py-8 text-center">
                <CheckCircle2
                  className="w-12 h-12 text-[#25D366] mx-auto"
                  aria-hidden="true"
                />
                <p className="mt-3 font-display font-bold text-lg text-[#0A3D2E]">
                  Solicitud B2B preparada en WhatsApp
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Nuestro departamento comercial de Alcoy atenderá tu alta con tarifas netas profesionales.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-5 rounded-2xl bg-[#0A3D2E] text-white font-bold text-sm px-5 py-2.5 cursor-pointer"
                >
                  Cerrar
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => handleB2BSubmit(e, modal.mode)}
                noValidate
                className="mt-5 space-y-4"
              >
                <div>
                  <label
                    htmlFor="b2b-empresa"
                    className="block text-xs font-bold uppercase tracking-wider mb-1"
                  >
                    Empresa / Razón social *
                  </label>
                  <input
                    id="b2b-empresa"
                    type="text"
                    required
                    value={empresa}
                    onChange={(e) => setEmpresa(e.target.value)}
                    placeholder="Ej. Instalaciones Levante S.L."
                    className="w-full rounded-2xl border border-slate-300 bg-[#F7F8F5] px-4 py-3 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="b2b-cif"
                      className="block text-xs font-bold uppercase tracking-wider mb-1"
                    >
                      CIF / NIF *
                    </label>
                    <input
                      id="b2b-cif"
                      type="text"
                      required
                      value={cif}
                      onChange={(e) => setCif(e.target.value)}
                      placeholder="B03000000"
                      className="w-full rounded-2xl border border-slate-300 bg-[#F7F8F5] px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="b2b-provincia"
                      className="block text-xs font-bold uppercase tracking-wider mb-1"
                    >
                      Provincia *
                    </label>
                    <input
                      id="b2b-provincia"
                      type="text"
                      required
                      value={provincia}
                      onChange={(e) => setProvincia(e.target.value)}
                      placeholder="Alicante, Valencia..."
                      className="w-full rounded-2xl border border-slate-300 bg-[#F7F8F5] px-4 py-3 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="b2b-volumen"
                    className="block text-xs font-bold uppercase tracking-wider mb-1"
                  >
                    Volumen estimado
                  </label>
                  <select
                    id="b2b-volumen"
                    value={volumen}
                    onChange={(e) => setVolumen(e.target.value)}
                    className="w-full rounded-2xl border border-slate-300 bg-[#F7F8F5] px-4 py-3 text-sm"
                  >
                    <option value="1 a 5 instalaciones / mes">1 a 5 equipos / mes</option>
                    <option value="5 a 15 instalaciones / mes">5 a 15 equipos / mes</option>
                    <option value="Más de 15 instalaciones / mes">
                      Más de 15 equipos / mes (distribución mayorista)
                    </option>
                  </select>
                </div>

                {b2bError && (
                  <p role="alert" className="text-xs font-semibold text-red-600">
                    {b2bError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#EAB308] hover:bg-[#CA8A04] text-[#06281E] font-bold text-sm px-5 py-3.5 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Enviar solicitud B2B por WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        )}

        {modal.type === 'policy' && (
          <div className="p-6 sm:p-8">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#15803D]">
              Propuesta de diseño · Web no oficial
            </span>
            <h3 className="mt-1.5 font-display font-extrabold text-2xl text-[#0A3D2E]">
              {modal.kind === 'envio'
                ? 'Política de envíos'
                : modal.kind === 'legal'
                  ? 'Aviso legal'
                  : 'Política de privacidad'}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
              <p>
                Esta tienda online es una <strong>propuesta de diseño conceptual (web no oficial)</strong> basada en el catálogo público de <strong>{STORE_CONTACT.legalName}</strong> ({STORE_CONTACT.address}).
              </p>
              <p>
                No existe pasarela de pago automática: el carrito se guarda localmente en tu navegador (localStorage) y al confirmar compone el detalle para envío directo por WhatsApp ({STORE_CONTACT.phoneDisplay}) o correo ({STORE_CONTACT.email}).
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
