import { useEffect, useState } from 'react';
import { Info, X } from 'lucide-react';

/**
 * Aviso de que es una propuesta de diseño (no la web oficial).
 * Se muestra unos segundos y luego se encoge a una pastilla pequeña para no tapar nada.
 */
export function DemoNotice() {
  const [state, setState] = useState<'open' | 'mini' | 'closed'>('open');

  useEffect(() => {
    if (state !== 'open') return;
    const t = window.setTimeout(() => setState('mini'), 7000);
    return () => clearTimeout(t);
  }, [state]);

  if (state === 'closed') return null;

  if (state === 'mini') {
    return (
      <button
        type="button"
        onClick={() => setState('open')}
        aria-label="Ver aviso: propuesta de diseño no oficial"
        className="fixed bottom-5 left-5 z-40 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-forest/90 px-3 text-[11px] font-semibold text-lime backdrop-blur-md shadow-deep"
      >
        <Info className="h-3.5 w-3.5" aria-hidden="true" /> Demo
      </button>
    );
  }

  return (
    <div
      role="note"
      className="fixed bottom-5 left-5 z-40 flex max-w-[calc(100vw-12.5rem)] items-start gap-2 rounded-[14px] border border-white/15 bg-forest/90 py-2 pl-3 pr-2 text-[10.5px] leading-snug text-ink-light/90 backdrop-blur-md shadow-deep sm:max-w-xs sm:text-[11px]"
    >
      <span>
        <strong className="text-lime">Propuesta de diseño</strong> · Web no oficial creada por Kaleu para EnchufeSolar. Fotos y textos de su web; vídeos, cifras y opiniones de ejemplo.
      </span>
      <button
        type="button"
        onClick={() => setState('mini')}
        aria-label="Minimizar aviso"
        className="-mr-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-ink-light/70 hover:bg-white/10 hover:text-ink-light"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
