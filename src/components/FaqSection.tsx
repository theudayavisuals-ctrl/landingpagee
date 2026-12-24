import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQ_ITEMS } from '../data/content';
import type { MotionCapabilities } from '../hooks/useMotionCapabilities';
import { ambientAudio } from '../utils/ambientAudio';

interface FaqSectionProps {
  caps: MotionCapabilities;
}

export function FaqSection({ caps }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);
  const allowReveal = !caps.prefersReducedMotion;

  const toggleItem = (id: string) => {
    ambientAudio.playClick();
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faq" className="relative bg-[#F3F1F1] text-[#1A1012] scroll-mt-20">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <motion.h2
              initial={allowReveal ? { opacity: 0.72, y: 16 } : { opacity: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-[#1A1012] tracking-[-0.03em] leading-[1.06] text-[clamp(1.9rem,3.2vw,2.9rem)] [text-wrap:balance]"
            >
              Pertanyaan yang sering ditanyakan.
            </motion.h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#1A1012]/72 max-w-[36ch]">
              Jawaban di samping menggunakan placeholder agar Anda dapat menyesuaikannya dengan
              kebijakan harga, waktu, revisi, dan perawatan studio Anda sendiri.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#1A1012]/15 divide-y divide-[#1A1012]/15">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={allowReveal ? { opacity: 0.76, y: 12 } : { opacity: 1 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: allowReveal ? idx * 0.06 : 0 }}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                    >
                      <span className="font-display font-semibold text-xl sm:text-[22px] tracking-[-0.015em] text-[#1A1012] group-hover:text-[#BC1823] transition-colors">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-9 w-9 shrink-0 inline-flex items-center justify-center border border-[#1A1012]/20 group-hover:border-[#BC1823] group-hover:text-[#BC1823] transition-colors"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 text-[15px] sm:text-base leading-[1.68] text-[#1A1012]/78 max-w-[66ch]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
