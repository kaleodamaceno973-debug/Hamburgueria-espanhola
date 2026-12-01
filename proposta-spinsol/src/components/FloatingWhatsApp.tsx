import { MessageCircle } from 'lucide-react';
import { buildSpinsolWhatsApp } from '../data/spinsolData';
import { solarSound } from '../lib/sound';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildSpinsolWhatsApp(
        'Hola SpinSol Project, me gustaría solicitar asesoramiento sobre placas solares.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir WhatsApp de SpinSol Project"
      onClick={() => solarSound.playTap()}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 min-h-[52px] rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-sans font-extrabold text-xs tracking-wider uppercase px-5 py-3 shadow-lg transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0242C0]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
