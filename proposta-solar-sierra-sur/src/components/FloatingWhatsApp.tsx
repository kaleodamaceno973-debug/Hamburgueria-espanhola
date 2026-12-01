import { MessageCircle } from 'lucide-react';
import { buildSierraWhatsApp } from '../data/sierraSurData';
import { solarSound } from '../lib/sound';

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group">
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute right-full mr-3 top-1/2 -translate-y-1/2 rounded-xl bg-[#0E1712] text-white border border-white/15 px-3 py-1.5 text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl"
      >
        ¿Hablamos?
      </div>
      <a
        href={buildSierraWhatsApp(
          'Hola Solar Sierra Sur, me gustaría solicitar información sobre placas solares.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp a Solar Sierra Sur"
        onClick={() => solarSound.playTap()}
        className="relative inline-flex items-center gap-2 min-h-[52px] rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-sans font-bold text-xs tracking-wider uppercase px-5 py-3 shadow-lg transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 pointer-events-none"
        />
        <MessageCircle className="h-5 w-5 shrink-0 relative z-10" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap relative z-10">
          ¿Hablamos?
        </span>
      </a>
    </div>
  );
}
