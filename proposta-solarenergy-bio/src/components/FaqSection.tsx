import { useMemo, useState } from 'react';
import { Plus, Minus, Search } from 'lucide-react';
import {
  COMPANY,
  FAQ_GROUPS,
  buildWhatsAppLink,
  type FaqCategory,
} from '../data/solarBioData';
import { solarSound } from '../lib/sound';

const CATEGORY_TABS: { id: FaqCategory; label: string }[] = [
  { id: 'Residencial', label: '🏡 Residencial' },
  { id: 'Industrial / Empresa', label: '🏭 Industrial / Empresa' },
  { id: 'Comunidades', label: '🏢 Comunidades' },
  { id: 'Baterías', label: '🔋 Baterías' },
];

export function FaqSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory | null>(
    null
  );
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ a1: true });

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_GROUPS.map((group) => {
      const filteredItems = group.items.filter((item) => {
        const matchesCat =
          !selectedCategory || item.categories.includes(selectedCategory);
        const matchesSearch =
          !q ||
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q);
        return matchesCat && matchesSearch;
      });
      return { ...group, items: filteredItems };
    }).filter((group) => group.items.length > 0);
  }, [searchQuery, selectedCategory]);

  const toggleItem = (id: string) => {
    solarSound.playTap();
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="faq" className="bg-white text-[#131313] py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display font-extrabold text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.1] mb-3">
            Preguntas Frecuentes
          </h2>
          <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
            Resolvemos tus dudas sobre coste, ahorro, trámites y legalización.
            Elige tu perfil para ver respuestas personalizadas.
          </p>
        </div>

        {/* Live Search */}
        <div className="relative mb-6">
          <Search
            className="h-4 w-4 text-[#525252] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="🔍 Buscar duda (ej: precio, baterías, subvenciones)"
            aria-label="Buscar pregunta frecuente"
            className="w-full min-h-[50px] rounded-full border border-neutral-300 bg-[#F7F8F9] pl-11 pr-5 text-sm text-[#131313] placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-[#FDB813]"
          />
        </div>

        {/* Category Filter Pills (active in black) */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {CATEGORY_TABS.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  solarSound.playTap();
                  setSelectedCategory(active ? null : tab.id);
                }}
                className={`min-h-[42px] rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#131313] text-white'
                    : 'bg-[#F7F8F9] text-[#131313] border border-neutral-200 hover:border-[#FDB813]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Grouped A-G Accordions */}
        {filteredGroups.length === 0 ? (
          <div className="rounded-[20px] bg-[#F7F8F9] border border-neutral-200 p-8 text-center">
            <p className="text-sm font-semibold text-[#131313] mb-2">
              No hemos encontrado preguntas para esa búsqueda.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory(null);
              }}
              className="text-xs font-bold text-[#0B6B45] underline cursor-pointer"
            >
              Ver todas las preguntas
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {filteredGroups.map((group) => (
              <div key={group.letter}>
                <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#FDB813] mb-4">
                  {group.letter}. {group.title}
                </h3>

                <div className="space-y-3">
                  {group.items.map((item) => {
                    const isOpen = !!openIds[item.id];
                    return (
                      <div
                        key={item.id}
                        className="rounded-[18px] bg-white border border-neutral-200 overflow-hidden shadow-2xs"
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-expanded={isOpen}
                          className="w-full min-h-[54px] px-5 py-4 flex items-center justify-between gap-4 text-left font-display font-bold text-sm sm:text-base text-[#131313] hover:bg-[#F7F8F9] transition-colors cursor-pointer"
                        >
                          <span>{item.question}</span>
                          <span className="h-8 w-8 rounded-full bg-[#FFF8E1] text-[#FDB813] inline-flex items-center justify-center shrink-0">
                            {isOpen ? (
                              <Minus className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <Plus className="h-4 w-4" aria-hidden="true" />
                            )}
                          </span>
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-5 pt-1 text-sm text-[#525252] leading-relaxed border-t border-neutral-100">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Final Cream CTA Box */}
        <div className="mt-14 rounded-[24px] bg-[#FFF8E1] border-2 border-[#FDB813] p-6 sm:p-8 text-center">
          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#131313] mb-2">
            ¿No encuentras tu respuesta?
          </h3>
          <p className="text-sm sm:text-base text-[#525252] mb-6">
            Nuestros ingenieros analizan tu caso gratis.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#estudio-gratuito"
              onClick={() => solarSound.playTap()}
              className="inline-flex items-center justify-center min-h-[48px] rounded-[16px] bg-[#FDB813] hover:bg-[#FCC02A] text-[#131313] font-display font-bold text-sm px-6 py-3 transition-colors"
            >
              Solicitar Estudio Gratuito
            </a>
            <a
              href={buildWhatsAppLink(
                COMPANY.whatsappNumber,
                'Hola, tengo una consulta técnica sobre placas solares con SolarEnergy.bio.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => solarSound.playTap()}
              className="inline-flex items-center justify-center min-h-[48px] rounded-[16px] bg-[#25D366] hover:bg-[#1ebe5d] text-white font-display font-bold text-sm px-6 py-3 transition-colors"
            >
              💬 WhatsApp Directo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
