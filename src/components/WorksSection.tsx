import { type MouseEvent, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { CONCEPT_WORKS, type ConceptWork } from '../data/content';
import type { MotionCapabilities } from '../hooks/useMotionCapabilities';
import { buildWhatsAppUrl, computeTilt } from '../utils/studio';
import { ambientAudio } from '../utils/ambientAudio';
import { ConceptPreview } from './ConceptMockups';
import { RibbonDivider } from './RibbonDivider';

interface WorksSectionProps {
  caps: MotionCapabilities;
}

interface TiltCardProps {
  work: ConceptWork;
  index: number;
  enableTilt: boolean;
  allowReveal: boolean;
  onSelect: (work: ConceptWork) => void;
}

function TiltWorkCard({ work, index, enableTilt, allowReveal, onSelect }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rawShadowX = useMotionValue(0);
  const rawShadowY = useMotionValue(14);

  const springCfg = { stiffness: 260, damping: 24, mass: 0.6 };
  const rotateX = useSpring(rawRx, springCfg);
  const rotateY = useSpring(rawRy, springCfg);
  const shadowX = useSpring(rawShadowX, springCfg);
  const shadowY = useSpring(rawShadowY, springCfg);

  const boxShadow = useTransform(
    [shadowX, shadowY],
    ([sx, sy]) => `${sx}px ${sy}px 36px -14px rgba(26, 16, 18, 0.22)`
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    const tilt = computeTilt(relX, relY, 6);
    rawRx.set(tilt.rotateX);
    rawRy.set(tilt.rotateY);
    rawShadowX.set(tilt.shadowX);
    rawShadowY.set(tilt.shadowY);
  };

  const handleMouseLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    rawShadowX.set(0);
    rawShadowY.set(14);
  };

  return (
    <motion.article
      initial={allowReveal ? { opacity: 0.72, y: 26 } : { opacity: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.55, delay: allowReveal ? (index % 2) * 0.09 : 0, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <button
        type="button"
        onClick={() => {
          ambientAudio.playClick();
          onSelect(work);
        }}
        className="w-full text-left cursor-pointer focus-visible:outline-offset-4 block"
        aria-label={`Lihat rincian konsep ${work.title}`}
      >
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ perspective: enableTilt ? 1100 : undefined }}
        >
          <motion.div
            style={
              enableTilt
                ? { rotateX, rotateY, boxShadow, transformStyle: 'preserve-3d' }
                : undefined
            }
            className="transition-shadow duration-200 will-change-transform"
          >
            <ConceptPreview workId={work.id} />
          </motion.div>
        </div>

        <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#1A1012]/12 pb-4">
          <div>
            <h3 className="font-display font-bold text-2xl tracking-[-0.02em] text-[#1A1012] group-hover:text-[#BC1823] transition-colors">
              {work.title}
            </h3>
            <p className="mt-1 text-sm text-[#1A1012]/62">{work.caption}</p>
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-[#1A1012]/75 group-hover:text-[#BC1823] whitespace-nowrap shrink-0 transition-colors">
            <span>Lihat detail</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </button>
    </motion.article>
  );
}

export function WorksSection({ caps }: WorksSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedWork, setSelectedWork] = useState<ConceptWork | null>(null);

  const allowParallax = !caps.prefersReducedMotion && caps.isDesktop;
  const allowReveal = !caps.prefersReducedMotion;
  const enableTilt = caps.isDesktop && caps.canHover && !caps.prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Asymmetric column scroll speeds
  const colAY = useTransform(scrollYProgress, [0, 1], allowParallax ? [28, -28] : [0, 0]);
  const colBY = useTransform(scrollYProgress, [0, 1], allowParallax ? [-22, 46] : [0, 0]);

  const leftWorks = [CONCEPT_WORKS[0], CONCEPT_WORKS[2]];
  const rightWorks = [CONCEPT_WORKS[1], CONCEPT_WORKS[3]];

  return (
    <section
      id="karya"
      ref={sectionRef}
      className="relative bg-[#F3F1F1] text-[#1A1012] overflow-x-clip scroll-mt-20"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14 lg:mb-20">
          <div className="lg:col-span-7">
            <motion.h2
              initial={allowReveal ? { opacity: 0.72, y: 16 } : { opacity: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-[#1A1012] tracking-[-0.03em] leading-[1.06] text-[clamp(2rem,3.6vw,3.3rem)] [text-wrap:balance]"
            >
              Contoh arah desain yang bisa langsung kita sesuaikan.
            </motion.h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-[1.65] text-[#1A1012]/72 max-w-[46ch]">
              Seluruh pratinjau di bawah adalah konsep desain HTML/CSS sebagai gambaran arah tata
              letak dan struktur, siap diganti dengan proyek asli Anda.
            </p>
          </div>
        </div>

        {/* Asymmetric 2-column grid with subtle parallax difference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <motion.div
            style={allowParallax ? { y: colAY } : undefined}
            className="lg:col-span-7 flex flex-col gap-12 lg:gap-16"
          >
            {leftWorks.map((work, idx) => (
              <TiltWorkCard
                key={work.id}
                work={work}
                index={idx * 2}
                enableTilt={enableTilt}
                allowReveal={allowReveal}
                onSelect={setSelectedWork}
              />
            ))}
          </motion.div>

          <motion.div
            style={allowParallax ? { y: colBY } : undefined}
            className="lg:col-span-5 lg:pt-20 flex flex-col gap-12 lg:gap-16"
          >
            {rightWorks.map((work, idx) => (
              <TiltWorkCard
                key={work.id}
                work={work}
                index={idx * 2 + 1}
                enableTilt={enableTilt}
                allowReveal={allowReveal}
                onSelect={setSelectedWork}
              />
            ))}
          </motion.div>
        </div>
      </div>

      <RibbonDivider topColor="#F3F1F1" bottomColor="#FFFFFF" variant="sweep-left" />

      {/* Concept Detail Modal */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedWork(null)}
            className="fixed inset-0 z-50 bg-[#1A1012]/70 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="concept-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white text-[#1A1012] p-5 sm:p-8 relative"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#1A1012]/12">
                <div>
                  <p className="text-sm text-[#1A1012]/60">{selectedWork.caption}</p>
                  <h3
                    id="concept-modal-title"
                    className="font-display font-bold text-2xl sm:text-3xl tracking-tight mt-1"
                  >
                    {selectedWork.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedWork(null)}
                  aria-label="Tutup rincian konsep"
                  className="h-10 w-10 inline-flex items-center justify-center border border-[#1A1012]/18 hover:border-[#1A1012] shrink-0 cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6">
                <ConceptPreview workId={selectedWork.id} />
              </div>

              <p className="mt-6 text-[15px] sm:text-base leading-[1.65] text-[#1A1012]/80">
                {selectedWork.summary}
              </p>

              <ul className="mt-5 divide-y divide-[#1A1012]/10 border-t border-b border-[#1A1012]/10">
                {selectedWork.focus.map((point) => (
                  <li key={point} className="py-3 text-sm sm:text-[15px] text-[#1A1012]/82">
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#1A1012]/58">
                  Konsep desain HTML/CSS · siap disesuaikan dengan materi asli Anda
                </span>
                <a
                  href={buildWhatsAppUrl(selectedWork.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => ambientAudio.playClick()}
                  className="inline-flex items-center gap-2 h-11 px-5 bg-[#BC1823] text-white hover:bg-[#6E0C13] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Diskusikan konsep serupa</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
