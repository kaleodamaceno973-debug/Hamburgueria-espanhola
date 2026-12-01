import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  GALLERY_PROJECTS,
  SIERRA_CONTACT,
  buildSierraWhatsApp,
  type SierraModalType,
} from '../data/sierraSurData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

interface SierraModalProps {
  modal: SierraModalType;
  onClose: () => void;
}

export function SierraModal({ modal, onClose }: SierraModalProps) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    if (modal?.type === 'gallery') {
      setGalleryIdx(modal.index);
    }
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (modal.type === 'gallery') {
        if (e.key === 'ArrowRight') {
          setGalleryIdx((prev) => (prev + 1) % GALLERY_PROJECTS.length);
        } else if (e.key === 'ArrowLeft') {
          setGalleryIdx(
            (prev) => (prev - 1 + GALLERY_PROJECTS.length) % GALLERY_PROJECTS.length
          );
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [modal, onClose]);

  if (!modal) return null;

  if (modal.type === 'gallery') {
    const activeProject = GALLERY_PROJECTS[galleryIdx] ?? GALLERY_PROJECTS[0];
    const goPrev = () => {
      solarSound.playTap();
      setGalleryIdx(
        (prev) => (prev - 1 + GALLERY_PROJECTS.length) % GALLERY_PROJECTS.length
      );
    };
    const goNext = () => {
      solarSound.playTap();
      setGalleryIdx((prev) => (prev + 1) % GALLERY_PROJECTS.length);
    };

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Galería ampliada de proyectos"
        className="fixed inset-0 z-[130] bg-[#0E1712]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
        onTouchEnd={(e) => {
          if (touchStartX === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX;
          const diff = touchStartX - endX;
          if (diff > 45) goNext();
          else if (diff < -45) goPrev();
          setTouchStartX(null);
        }}
      >
        <div className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-[#16261C] border border-white/15 shadow-2xl">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar galería"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#0E1712]/80 hover:bg-[#F59E0B] text-white hover:text-[#0E1712] border border-white/20 flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="relative h-[55vh] sm:h-[66vh] bg-[#0E1712]">
            <ResilientImage
              src={activeProject.image}
              alt={activeProject.alt}
              className="w-full h-full object-cover"
            />

            <button
              type="button"
              onClick={goPrev}
              aria-label="Proyecto anterior"
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0E1712]/80 hover:bg-[#F59E0B] text-white hover:text-[#0E1712] border border-white/20 flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Proyecto siguiente"
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0E1712]/80 hover:bg-[#F59E0B] text-white hover:text-[#0E1712] border border-white/20 flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
                0{galleryIdx + 1} / 0{GALLERY_PROJECTS.length} · Imagen de ejemplo
              </span>
              <h3 className="mt-1 font-display font-extrabold text-xl text-white">
                {activeProject.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-stone-300">
                {activeProject.subtitle}
              </p>
            </div>

            <a
              href={buildSierraWhatsApp(
                `Hola Solar Sierra Sur, me interesa una solución similar a: ${activeProject.title}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => solarSound.playTap()}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0E1712] font-bold text-xs sm:text-sm px-5 py-3"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Solicitar estudio similar</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[130] bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl rounded-3xl bg-white text-[#16261C] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-stone-100 border border-stone-200 flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {modal.type === 'service' ? (
          <div>
            <div className="h-56 overflow-hidden bg-stone-100">
              <ResilientImage
                src={modal.item.image}
                alt={modal.item.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D97706]">
                {modal.item.tag}
              </span>
              <h3 className="mt-1.5 font-display font-extrabold text-2xl text-[#16261C]">
                {modal.item.title}
              </h3>
              <p className="mt-3 text-sm text-[#4A554E] leading-relaxed">
                {modal.item.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {modal.item.checks.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-sm text-[#16261C]">
                    <Check
                      className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {modal.item.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-stone-200 bg-[#FAF9F5] px-2.5 py-1 text-xs font-semibold text-[#4A554E]"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-stone-200 flex justify-end">
                <a
                  href={buildSierraWhatsApp(
                    `Hola Solar Sierra Sur, solicito información sobre: ${modal.item.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => solarSound.playTap()}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0E1712] font-bold text-sm px-5 py-3"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Consultar por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D97706]">
              Propuesta de diseño · Web no oficial
            </span>
            <h3 className="mt-1.5 font-display font-extrabold text-2xl text-[#16261C]">
              {modal.type === 'legal'
                ? 'Aviso legal'
                : modal.type === 'privacidad'
                  ? 'Política de privacidad'
                  : 'Política de cookies'}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#4A554E] leading-relaxed">
              <p>
                Esta experiencia web constituye una <strong>propuesta de diseño conceptual (web no oficial)</strong> sobre la actividad de <strong>{SIERRA_CONTACT.brand}</strong> ({SIERRA_CONTACT.address}).
              </p>
              <p>
                Canales públicos de atención: {SIERRA_CONTACT.phoneDisplay} · {SIERRA_CONTACT.email}. Los formularios preparan el mensaje directamente hacia tu dispositivo mediante WhatsApp sin almacenar bases de datos externas ni cookies publicitarias.
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-[#16261C] text-white font-semibold text-sm px-5 py-2.5 cursor-pointer"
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
