import { MessageCircle } from 'lucide-react';
import { COMPANY, buildWhatsAppLink } from '../data/solarBioData';
import { solarSound } from '../lib/sound';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink(
        COMPANY.whatsappNumber,
        'Hola SolarEnergy.bio, me gustaría solicitar un estudio solar gratuito en Málaga / Costa del Sol.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir WhatsApp directo con SolarEnergy.bio"
      onClick={() => solarSound.playTap()}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 min-h-[52px] rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-display font-bold text-sm px-5 py-3 shadow-lg transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#131313]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
