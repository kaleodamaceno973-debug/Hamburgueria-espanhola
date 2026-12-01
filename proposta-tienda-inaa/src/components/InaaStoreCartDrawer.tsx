import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Trees,
  X,
} from 'lucide-react';
import {
  buildStoreWhatsApp,
  formatEuro,
  type CartItem,
} from '../data/inaaStoreData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

interface InaaStoreCartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
}

export function InaaStoreCartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
}: InaaStoreCartDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const lines = items
    .map(
      (i) =>
        `• ${i.quantity}x ${i.name} (${i.variantLabel}) = ${formatEuro(
          i.price * i.quantity
        )}`
    )
    .join('\n');

  const waHref = buildStoreWhatsApp(
    `Hola Tienda INAA, me gustaría realizar este pedido:\n${lines}\n\nSubtotal IVA incluido: ${formatEuro(
      subtotal
    )}\n(Incluye 5 € donados a Sumideros de Carbono)`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compra"
      className="fixed inset-0 z-[120] bg-slate-950/65 backdrop-blur-sm flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-white text-[#0F172A] h-full flex flex-col shadow-2xl">
        <div className="px-6 py-5 bg-[#0A3D2E] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#EAB308]" aria-hidden="true" />
            <h2 className="font-display font-extrabold text-xl text-white">
              Tu carrito
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag
                className="w-10 h-10 text-slate-300 mx-auto"
                aria-hidden="true"
              />
              <p className="mt-3 font-display font-bold text-lg text-[#0A3D2E]">
                Tu carrito está vacío
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Explora el catálogo para añadir equipos certificados Solar Keymark.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-2xl bg-[#EAB308] text-[#06281E] font-bold text-sm px-5 py-3 cursor-pointer"
              >
                Seguir comprando
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}-${item.variantId}`}
                className="flex gap-4 rounded-2xl border border-slate-200 p-3.5 bg-[#F7F8F5]"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-white shrink-0">
                  <ResilientImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-bold text-sm text-[#0A3D2E] leading-snug">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {item.variantLabel}
                  </p>
                  <p className="font-display font-extrabold text-sm text-[#15803D] mt-1 tabular-nums">
                    {formatEuro(item.price * item.quantity)} IVA incluido
                  </p>

                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center bg-white border border-slate-200 rounded-xl">
                      <button
                        type="button"
                        aria-label="Reducir cantidad"
                        onClick={() => {
                          solarSound.playTap();
                          onUpdateQty(item.productId, item.variantId, -1);
                        }}
                        className="w-7 h-7 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="px-2.5 text-xs font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Aumentar cantidad"
                        onClick={() => {
                          solarSound.playTap();
                          onUpdateQty(item.productId, item.variantId, 1);
                        }}
                        className="w-7 h-7 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      aria-label="Eliminar artículo"
                      onClick={() => {
                        solarSound.playTap();
                        onRemoveItem(item.productId, item.variantId);
                      }}
                      className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-slate-200 bg-[#F7F8F5] space-y-4">
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs font-semibold text-[#15803D]">
              <Trees className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>5 € donados a sumideros de carbono</span>
            </div>

            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-slate-600">
                Subtotal (IVA incluido)
              </span>
              <span className="font-display font-extrabold text-2xl text-[#0A3D2E] tabular-nums">
                {formatEuro(subtotal)}
              </span>
            </div>

            <div className="space-y-2.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => solarSound.playSuccess()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm px-5 py-3.5 shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enviar pedido por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-[#0A3D2E] font-bold text-sm px-5 py-3 cursor-pointer"
              >
                Seguir comprando
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
