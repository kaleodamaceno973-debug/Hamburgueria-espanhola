import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { FAQS, getWhatsAppUrl } from '../data/solarez';
import { MagneticButton } from './MagneticButton';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <section
      id="faq"
      className="bg-forest-mid text-ink-light py-24 sm:py-32 border-y border-line-dark"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs sm:text-sm font-semibold text-lime mb-2">
            Preguntas frecuentes
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] mb-4">
            Resolvemos vuestras dudas{' '}
            <span className="text-gradient-solar">antes de empezar.</span>
          </h2>
          <p className="text-sm sm:text-base text-ink-light-muted">
            Todo lo que necesitáis saber sobre subvenciones, IBI, IRPF, plazos,
            excedentes y financiación.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-[22px] border border-line-dark bg-forest overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="w-full min-h-[56px] px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-lime"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-ink-light">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-9 w-9 shrink-0 rounded-full flex items-center justify-center transition-colors duration-150 ${
                      isOpen
                        ? 'bg-lime text-ink-dark'
                        : 'bg-forest-elevated text-lime'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm sm:text-base text-ink-light-muted leading-relaxed border-t border-line-dark/60 pt-4">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <MagneticButton
            href={getWhatsAppUrl('Hola, tengo una consulta sobre placas solares y subvenciones.')}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
          >
            Consultar con un técnico por WhatsApp
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
