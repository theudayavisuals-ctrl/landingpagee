import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { PROCESS_STEPS } from '../data/content';
import type { MotionCapabilities } from '../hooks/useMotionCapabilities';

interface ProcessSectionProps {
  caps: MotionCapabilities;
}

export function ProcessSection({ caps }: ProcessSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const allowReveal = !caps.prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 72%', 'end 58%'],
  });

  const ribbonProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.4,
  });

  return (
    <section id="proses" className="relative bg-white text-[#1A1012] scroll-mt-20">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-32">
        <div className="max-w-2xl mb-14 lg:mb-20">
          <motion.h2
            initial={allowReveal ? { opacity: 0.72, y: 16 } : { opacity: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-[#1A1012] tracking-[-0.03em] leading-[1.06] text-[clamp(2rem,3.6vw,3.25rem)] [text-wrap:balance]"
          >
            Empat langkah sederhana dari ide hingga tayang.
          </motion.h2>
          <p className="mt-4 text-base leading-[1.65] text-[#1A1012]/72 max-w-[52ch]">
            Tanpa istilah teknis yang membingungkan. Setiap tahap jelas agar Anda selalu tahu apa
            yang sedang dikerjakan.
          </p>
        </div>

        {/* Scroll-filling ribbon timeline */}
        <div ref={trackRef} className="relative">
          {/* Desktop curved ribbon path aligned to pass through center x=48 at each step */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-24"
          >
            <svg
              viewBox="0 0 96 800"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              <path
                d="M48,0 L48,100 C48,150 76,170 76,200 C76,230 48,250 48,300 C48,350 20,370 20,400 C20,430 48,450 48,500 C48,550 76,570 76,600 C76,630 48,650 48,700 L48,800"
                fill="none"
                stroke="#F3F1F1"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <motion.path
                d="M48,0 L48,100 C48,150 76,170 76,200 C76,230 48,250 48,300 C48,350 20,370 20,400 C20,430 48,450 48,500 C48,550 76,570 76,600 C76,630 48,650 48,700 L48,800"
                fill="none"
                stroke="#BC1823"
                strokeWidth="6"
                strokeLinecap="round"
                style={{ pathLength: allowReveal ? ribbonProgress : 1 }}
              />
            </svg>
          </div>

          {/* Mobile straight ribbon progress line */}
          <div
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute left-3 top-2 bottom-2 w-[3px] bg-[#F3F1F1]"
          >
            <motion.div
              className="w-full h-full bg-[#BC1823] origin-top"
              style={{ scaleY: allowReveal ? ribbonProgress : 1 }}
            />
          </div>

          <ol className="flex flex-col gap-12 sm:gap-14 lg:gap-16">
            {PROCESS_STEPS.map((step, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.li
                  key={step.index}
                  initial={allowReveal ? { opacity: 0.72, y: 20 } : { opacity: 1 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: allowReveal ? idx * 0.06 : 0, ease: [0.16, 1, 0.3, 1] }}
                  className="relative pl-10 lg:pl-0 grid grid-cols-1 lg:grid-cols-12 items-center"
                >
                  {/* Mobile marker */}
                  <span
                    aria-hidden="true"
                    className="lg:hidden absolute left-[5px] top-1.5 h-[19px] w-[19px] bg-white border-2 border-[#BC1823]"
                  />

                  {/* Desktop step content alternating left/right */}
                  <div
                    className={`lg:col-span-5 ${
                      isLeft
                        ? 'lg:col-start-1 lg:text-right lg:pr-6'
                        : 'lg:col-start-8 lg:text-left lg:pl-6'
                    }`}
                  >
                    <span className="inline-block text-sm font-semibold text-[#BC1823] tabular-nums mb-2">
                      Tahap {step.index}
                    </span>
                    <h3 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.08]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-base sm:text-[17px] font-medium leading-[1.5] text-[#1A1012]">
                      {step.summary}
                    </p>
                    <p className="mt-2.5 text-[15px] leading-[1.65] text-[#1A1012]/70">
                      {step.detail}
                    </p>
                  </div>

                  {/* Desktop center node */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex lg:col-span-2 lg:col-start-6 justify-center relative z-10"
                  >
                    <span className="h-5 w-5 bg-white border-[3px] border-[#BC1823] rotate-45 flex items-center justify-center">
                      <span className="h-1.5 w-1.5 bg-[#BC1823]" />
                    </span>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
