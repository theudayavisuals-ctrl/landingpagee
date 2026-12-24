import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import type { MotionCapabilities } from '../hooks/useMotionCapabilities';
import { LOGO_SRC, buildWhatsAppUrl, computeMouseParallax } from '../utils/studio';
import { MagneticButton } from './MagneticButton';
import { RibbonDivider } from './RibbonDivider';

interface HeroSectionProps {
  caps: MotionCapabilities;
}

export function HeroSection({ caps }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const allowParallax = !caps.prefersReducedMotion;
  const allowMouseParallax = caps.isDesktop && caps.canHover && !caps.prefersReducedMotion;

  // Scroll parallax: 3 distinct layers at different speeds (lighter on mobile)
  const bgYRange = allowParallax ? (caps.isDesktop ? 130 : 42) : 0;
  const logoYRange = allowParallax ? (caps.isDesktop ? 82 : 28) : 0;
  const copyYRange = allowParallax ? (caps.isDesktop ? 36 : 12) : 0;

  const bgScrollY = useTransform(scrollYProgress, [0, 1], [0, bgYRange]);
  const logoScrollY = useTransform(scrollYProgress, [0, 1], [0, logoYRange]);
  const copyScrollY = useTransform(scrollYProgress, [0, 1], [0, copyYRange]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 1, allowParallax ? 0.55 : 1]);

  // Mouse parallax (max 20px, damped spring, desktop hover only)
  const rawBgMouseX = useMotionValue(0);
  const rawBgMouseY = useMotionValue(0);
  const rawLogoMouseX = useMotionValue(0);
  const rawLogoMouseY = useMotionValue(0);
  const rawCopyMouseX = useMotionValue(0);
  const rawCopyMouseY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 24, mass: 0.8 };
  const bgMouseX = useSpring(rawBgMouseX, springConfig);
  const bgMouseY = useSpring(rawBgMouseY, springConfig);
  const logoMouseX = useSpring(rawLogoMouseX, springConfig);
  const logoMouseY = useSpring(rawLogoMouseY, springConfig);
  const copyMouseX = useSpring(rawCopyMouseX, springConfig);
  const copyMouseY = useSpring(rawCopyMouseY, springConfig);

  useEffect(() => {
    if (!allowMouseParallax) {
      rawBgMouseX.set(0);
      rawBgMouseY.set(0);
      rawLogoMouseX.set(0);
      rawLogoMouseY.set(0);
      rawCopyMouseX.set(0);
      rawCopyMouseY.set(0);
      return;
    }

    const handleMove = (e: MouseEvent) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const bg = computeMouseParallax(e.clientX, e.clientY, w, h, -0.55, 20);
      const logo = computeMouseParallax(e.clientX, e.clientY, w, h, 1.0, 20);
      const copy = computeMouseParallax(e.clientX, e.clientY, w, h, 0.28, 20);

      rawBgMouseX.set(bg.x);
      rawBgMouseY.set(bg.y);
      rawLogoMouseX.set(logo.x);
      rawLogoMouseY.set(logo.y);
      rawCopyMouseX.set(copy.x);
      rawCopyMouseY.set(copy.y);
    };

    const handleLeave = () => {
      rawBgMouseX.set(0);
      rawBgMouseY.set(0);
      rawLogoMouseX.set(0);
      rawLogoMouseY.set(0);
      rawCopyMouseX.set(0);
      rawCopyMouseY.set(0);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [
    allowMouseParallax,
    rawBgMouseX,
    rawBgMouseY,
    rawLogoMouseX,
    rawLogoMouseY,
    rawCopyMouseX,
    rawCopyMouseY,
  ]);

  const waUrl = buildWhatsAppUrl();

  return (
    <section
      id="beranda"
      ref={sectionRef}
      className="relative bg-[#BC1823] text-white on-red overflow-x-clip pt-16 lg:pt-[72px]"
    >
      <div className="relative min-h-[calc(100svh-4rem)] lg:min-h-[calc(100svh-4.5rem)] flex flex-col lg:flex-row lg:items-center justify-between overflow-hidden">
        {/* Layer 2 (Desktop): Oversized original V ribbon logo cropped on the right side (exact #BC1823 match) */}
        <motion.div
          aria-hidden="true"
          style={allowParallax ? { y: logoScrollY, x: logoMouseX } : undefined}
          className="hidden lg:flex pointer-events-none absolute inset-y-0 right-0 z-[1] items-center justify-end w-[64%]"
        >
          <motion.div
            style={allowMouseParallax ? { y: logoMouseY } : undefined}
            className="relative translate-x-[24%] translate-y-[-2%] w-[820px] h-[820px] xl:w-[920px] xl:h-[920px]"
          >
            <img
              src={LOGO_SRC}
              alt=""
              className="w-full h-full object-contain select-none"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </motion.div>

        {/* Layer 1: Deep red curved ribbon silhouette sweeping cleanly over the lower edge */}
        <motion.div
          aria-hidden="true"
          style={allowParallax ? { y: bgScrollY, x: bgMouseX } : undefined}
          className="pointer-events-none absolute inset-0 z-[2]"
        >
          <motion.div
            style={allowMouseParallax ? { y: bgMouseY } : undefined}
            className="absolute -bottom-16 -left-16 w-[135%] lg:w-[120%] h-[32%] lg:h-[40%]"
          >
            <svg
              viewBox="0 0 1440 360"
              preserveAspectRatio="none"
              className="w-full h-full block"
            >
              <path
                d="M0,160 C260,30 560,270 900,150 C1140,68 1290,118 1440,185 L1440,360 L0,360 Z"
                fill="#8F1019"
                fillOpacity="0.92"
              />
              <path
                d="M0,235 C320,165 650,310 1000,205 C1210,142 1340,162 1440,210 L1440,360 L0,360 Z"
                fill="#6E0C13"
                fillOpacity="0.95"
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* Layer 3: Editorial headline & primary WhatsApp CTA */}
        <motion.div
          style={allowParallax ? { y: copyScrollY, opacity: copyOpacity, x: copyMouseX } : undefined}
          className="relative z-10 w-full mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-10 pb-6 sm:pt-16 sm:pb-10 lg:py-28"
        >
          <motion.div
            style={allowMouseParallax ? { y: copyMouseY } : undefined}
            className="max-w-[760px]"
          >
            <motion.h1
              initial={{ opacity: 1, y: allowParallax ? 18 : 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-white tracking-[-0.03em] leading-[1.03] text-[clamp(2.25rem,5.2vw,4.75rem)] [text-wrap:balance]"
            >
              Web dan desain yang membuat bisnis Anda dipercaya sejak pandangan pertama.
            </motion.h1>

            <motion.p
              initial={{ opacity: 1, y: allowParallax ? 14 : 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-7 max-w-[54ch] text-base sm:text-lg lg:text-[19px] leading-[1.6] text-white/92"
            >
              UdayaVisuals merancang dan membangun website serta aplikasi web untuk perusahaan,
              hotel, villa, restoran, kafe, dan UMKM agar pengunjung yakin menghubungi Anda.
            </motion.p>

            <motion.div
              initial={{ opacity: 1, y: allowParallax ? 12 : 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 sm:mt-11"
            >
              <MagneticButton
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                enableMagnetic={caps.isDesktop && caps.canHover && !caps.prefersReducedMotion}
                className="h-12 sm:h-14 px-6 sm:px-8 bg-white text-[#BC1823] hover:bg-[#F3F1F1] font-semibold text-sm sm:text-base tracking-[-0.01em]"
              >
                <span>Konsultasi lewat WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" aria-hidden="true" />
              </MagneticButton>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Mobile/Tablet dedicated logo band below text (zero overlap with headline) */}
        <motion.div
          aria-hidden="true"
          style={allowParallax ? { y: logoScrollY } : undefined}
          className="lg:hidden relative z-[1] w-full flex justify-end overflow-hidden -mt-4 pb-2"
        >
          <div className="w-[235px] h-[210px] sm:w-[320px] sm:h-[260px] translate-x-[16%]">
            <img
              src={LOGO_SRC}
              alt=""
              className="w-full h-full object-contain object-right-top select-none"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>

      <RibbonDivider topColor="transparent" bottomColor="#FFFFFF" variant="double-wave" />
    </section>
  );
}
