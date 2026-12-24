import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { SERVICE_BLOCKS } from '../data/content';
import type { MotionCapabilities } from '../hooks/useMotionCapabilities';
import { getActiveServiceIndex } from '../utils/studio';
import { ambientAudio } from '../utils/ambientAudio';
import { RibbonDivider } from './RibbonDivider';

interface ServicesSectionProps {
  caps: MotionCapabilities;
}

export function ServicesSection({ caps }: ServicesSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const allowPin = caps.isDesktop && !caps.prefersReducedMotion;
  const allowReveal = !caps.prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = getActiveServiceIndex(latest, SERVICE_BLOCKS.length);
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const scrollToService = (id: string) => {
    ambientAudio.playClick();
    const el = document.getElementById(`layanan-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: caps.prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
    }
  };

  return (
    <section id="layanan" className="relative bg-white text-[#1A1012] scroll-mt-20">
      <div
        ref={containerRef}
        className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-32"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: pinned on desktop, static on mobile */}
          <div className={allowPin ? 'lg:col-span-4 lg:sticky lg:top-28' : 'lg:col-span-4'}>
            <motion.h2
              initial={allowReveal ? { opacity: 0.72, y: 16 } : { opacity: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-[#1A1012] tracking-[-0.03em] leading-[1.06] text-[clamp(2rem,3.4vw,3.1rem)] [text-wrap:balance]"
            >
              Dirancang sesuai cara bisnis Anda bekerja.
            </motion.h2>

            <p className="mt-5 text-base leading-[1.65] text-[#1A1012]/72 max-w-[36ch]">
              Kebutuhan perusahaan B2B berbeda dengan villa atau UMKM. Kami menyusun tampilan dan
              alur setiap proyek dari masalah yang paling sering dihadapi pengunjung Anda.
            </p>

            {/* Interactive desktop service index */}
            <div className="mt-10 hidden lg:flex flex-col border-t border-[#1A1012]/12">
              {SERVICE_BLOCKS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToService(item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`group flex items-baseline justify-between gap-4 py-4 border-b border-[#1A1012]/12 text-left transition-colors duration-200 cursor-pointer ${
                      isActive ? 'text-[#BC1823]' : 'text-[#1A1012]/55 hover:text-[#1A1012]'
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="text-xs font-semibold tabular-nums">{item.index}</span>
                      <span className="font-display font-semibold text-xl tracking-tight">
                        {item.title}
                      </span>
                    </span>
                    <span
                      className={`h-[2px] transition-all duration-300 ${
                        isActive ? 'w-10 bg-[#BC1823]' : 'w-3 bg-[#1A1012]/20 group-hover:w-6'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column: three distinct editorial compositions */}
          <div className="lg:col-span-8 flex flex-col gap-14 sm:gap-20 lg:gap-28">
            {/* 01. Perusahaan — crisp white Swiss editorial split */}
            <motion.article
              id="layanan-perusahaan"
              initial={allowReveal ? { opacity: 0.72, y: 24 } : { opacity: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="scroll-mt-28 border-t-2 border-[#BC1823] pt-8 sm:pt-10 lg:min-h-[58vh] flex flex-col justify-center"
            >
              <div className="flex items-baseline gap-3 text-sm text-[#1A1012]/60 mb-3">
                <span className="font-semibold text-[#BC1823] tabular-nums">01</span>
                <span aria-hidden="true">·</span>
                <span>Layanan</span>
              </div>
              <h3 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.08]">
                {SERVICE_BLOCKS[0].title}
              </h3>
              <p className="mt-2.5 text-lg text-[#1A1012]/72 max-w-[52ch]">
                {SERVICE_BLOCKS[0].subtitle}
              </p>

              <div className="mt-9 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
                <div className="md:col-span-5 md:pr-4">
                  <h4 className="text-sm font-semibold text-[#1A1012] mb-2.5">
                    Masalah yang umum dihadapi
                  </h4>
                  <p className="text-[15px] leading-[1.65] text-[#1A1012]/75">
                    {SERVICE_BLOCKS[0].problem}
                  </p>
                  <p className="mt-5 pt-4 border-t border-[#1A1012]/12 text-xs leading-relaxed text-[#1A1012]/60">
                    {SERVICE_BLOCKS[0].note}
                  </p>
                </div>

                <div className="md:col-span-7 flex flex-col gap-7">
                  <div>
                    <h4 className="text-sm font-semibold text-[#1A1012] mb-3">Yang kami buat</h4>
                    <ul className="divide-y divide-[#1A1012]/10 border-t border-b border-[#1A1012]/10">
                      {SERVICE_BLOCKS[0].deliverables.map((item, idx) => (
                        <motion.li
                          key={item}
                          initial={allowReveal ? { opacity: 0.78, y: 10 } : { opacity: 1 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{ duration: 0.4, delay: allowReveal ? idx * 0.07 : 0 }}
                          className="py-3 text-[15px] leading-snug text-[#1A1012]/85 flex items-baseline gap-3"
                        >
                          <span className="text-xs font-semibold text-[#BC1823] tabular-nums shrink-0">
                            0{idx + 1}
                          </span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-[#1A1012] mb-2.5">Contoh hasil</h4>
                    <ul className="space-y-1.5 text-[15px] leading-relaxed text-[#1A1012]/75">
                      {SERVICE_BLOCKS[0].outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-baseline gap-2.5">
                          <span className="text-[#BC1823]" aria-hidden="true">
                            —
                          </span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.article>

            {/* 02. Hospitality — warm Abu Muda canvas with curved ribbon accent */}
            <motion.article
              id="layanan-hospitality"
              initial={allowReveal ? { opacity: 0.72, y: 24 } : { opacity: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="scroll-mt-28 relative bg-[#F3F1F1] overflow-hidden lg:min-h-[60vh] flex flex-col justify-center"
            >
              {/* Subtle curved ribbon top band */}
              <svg
                viewBox="0 0 800 56"
                preserveAspectRatio="none"
                className="w-full h-10 sm:h-12 block"
                aria-hidden="true"
              >
                <path
                  d="M0,0 L800,0 L800,26 C580,66 360,-4 0,44 Z"
                  fill="#BC1823"
                />
              </svg>

              <div className="p-6 sm:p-10 lg:p-12">
                <div className="flex items-baseline gap-3 text-sm text-[#1A1012]/60 mb-3">
                  <span className="font-semibold text-[#BC1823] tabular-nums">02</span>
                  <span aria-hidden="true">·</span>
                  <span>Layanan</span>
                </div>
                <h3 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.08]">
                  {SERVICE_BLOCKS[1].title}
                </h3>
                <p className="mt-2.5 text-lg text-[#1A1012]/72 max-w-[52ch]">
                  {SERVICE_BLOCKS[1].subtitle}
                </p>

                <div className="mt-8 pb-8 border-b border-[#1A1012]/12">
                  <h4 className="text-sm font-semibold text-[#1A1012] mb-2">
                    Masalah yang umum dihadapi
                  </h4>
                  <p className="font-display text-lg sm:text-xl leading-[1.45] text-[#1A1012]/88 max-w-[56ch]">
                    {SERVICE_BLOCKS[1].problem}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-sm font-semibold text-[#1A1012] mb-3">Yang kami buat</h4>
                    <ul className="space-y-3">
                      {SERVICE_BLOCKS[1].deliverables.map((item, idx) => (
                        <motion.li
                          key={item}
                          initial={allowReveal ? { opacity: 0.78, y: 10 } : { opacity: 1 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{ duration: 0.4, delay: allowReveal ? idx * 0.07 : 0 }}
                          className="text-[15px] leading-[1.55] text-[#1A1012]/80 flex items-baseline gap-2.5"
                        >
                          <span className="text-[#BC1823]" aria-hidden="true">
                            /
                          </span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:pl-6 md:border-l md:border-[#1A1012]/12 flex flex-col justify-between gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-[#1A1012] mb-3">Contoh hasil</h4>
                      <ul className="space-y-2.5 text-[15px] leading-[1.55] text-[#1A1012]/80">
                        {SERVICE_BLOCKS[1].outcomes.map((outcome) => (
                          <li key={outcome} className="flex items-baseline gap-2.5">
                            <span className="text-[#BC1823]" aria-hidden="true">
                              —
                            </span>
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="text-xs leading-relaxed text-[#1A1012]/60">
                      {SERVICE_BLOCKS[1].note}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>

            {/* 03. UMKM — high-contrast Hitam Tinta block with red ribbon sweep */}
            <motion.article
              id="layanan-umkm"
              initial={allowReveal ? { opacity: 0.72, y: 24 } : { opacity: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="scroll-mt-28 relative bg-[#1A1012] text-white on-red overflow-hidden p-6 sm:p-10 lg:p-12 lg:min-h-[58vh] flex flex-col justify-center"
            >
              {/* Subtle corner ribbon */}
              <svg
                viewBox="0 0 280 200"
                className="pointer-events-none absolute -bottom-10 -right-10 w-56 h-40 opacity-90"
                aria-hidden="true"
              >
                <path
                  d="M0,200 C80,140 160,60 280,20 L280,200 Z"
                  fill="#6E0C13"
                />
                <path
                  d="M70,200 C130,155 190,100 280,82 L280,200 Z"
                  fill="#BC1823"
                />
              </svg>

              <div className="relative z-10">
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-white/15">
                  <div>
                    <div className="flex items-baseline gap-3 text-sm text-white/65 mb-2.5">
                      <span className="font-semibold text-[#F5B7BC] tabular-nums">03</span>
                      <span aria-hidden="true">·</span>
                      <span>Layanan</span>
                    </div>
                    <h3 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.08]">
                      {SERVICE_BLOCKS[2].title}
                    </h3>
                  </div>
                  <p className="text-[15px] text-white/75 max-w-[34ch]">
                    {SERVICE_BLOCKS[2].subtitle}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-8">
                  <div className="md:col-span-6">
                    <h4 className="text-sm font-semibold text-white mb-2.5">
                      Masalah yang umum dihadapi
                    </h4>
                    <p className="text-[15px] leading-[1.65] text-white/78">
                      {SERVICE_BLOCKS[2].problem}
                    </p>
                    <h4 className="text-sm font-semibold text-white mt-8 mb-3">Contoh hasil</h4>
                    <ul className="space-y-2 text-[15px] leading-relaxed text-white/80">
                      {SERVICE_BLOCKS[2].outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-baseline gap-2.5">
                          <span className="text-[#F5B7BC]" aria-hidden="true">
                            —
                          </span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:col-span-6 flex flex-col justify-between gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-3">Yang kami buat</h4>
                      <ul className="divide-y divide-white/12 border-t border-b border-white/12">
                        {SERVICE_BLOCKS[2].deliverables.map((item, idx) => (
                          <motion.li
                            key={item}
                            initial={allowReveal ? { opacity: 0.78, y: 10 } : { opacity: 1 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.4, delay: allowReveal ? idx * 0.07 : 0 }}
                            className="py-3 text-[15px] leading-snug text-white/88"
                          >
                            {item}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                    <p className="text-xs leading-relaxed text-white/60 max-w-[38ch]">
                      {SERVICE_BLOCKS[2].note}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          </div>
        </div>
      </div>

      <RibbonDivider topColor="#FFFFFF" bottomColor="#F3F1F1" variant="sweep-right" />
    </section>
  );
}
