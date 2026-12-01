import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { sfx } from '../lib/sfx';

/** Botón de altavoz: activa/desactiva los sonidos de la web. */
export function SoundToggle({ className = '' }: { className?: string }) {
  const [on, setOn] = useState(sfx.isEnabled());
  useEffect(() => sfx.subscribe(setOn), []);

  return (
    <button
      type="button"
      data-sfx-off
      onClick={() => {
        if (on) {
          sfx.play('toggleOff');
          sfx.setEnabled(false, false);
        } else {
          sfx.setEnabled(true);
        }
      }}
      aria-pressed={on}
      aria-label={on ? 'Desactivar sonido' : 'Activar sonido'}
      title={on ? 'Sonido activado' : 'Sonido desactivado'}
      className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
        on ? 'border-lime/60 bg-lime/15 text-lime' : 'border-white/20 bg-white/5 text-ink-light/80 hover:bg-white/10'
      } ${className}`}
    >
      {on ? <Volume2 className="h-5 w-5" aria-hidden="true" /> : <VolumeX className="h-5 w-5" aria-hidden="true" />}
      {on && (
        <span aria-hidden="true" className="absolute inset-0 rounded-full border border-lime/50 animate-ping opacity-40" />
      )}
    </button>
  );
}
