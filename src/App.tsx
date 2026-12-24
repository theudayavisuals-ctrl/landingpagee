import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useMotionCapabilities } from './hooks/useMotionCapabilities';
import { ambientAudio } from './utils/ambientAudio';
import { buildWhatsAppUrl } from './utils/studio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WorksSection } from './components/WorksSection';
import { ProcessSection } from './components/ProcessSection';
import { FaqSection } from './components/FaqSection';
import { ClosingAndFooter } from './components/ClosingAndFooter';

export default function App() {
  const caps = useMotionCapabilities();
  const lenisRef = useRef<Lenis | null>(null);
  const [audioEnabled, setAudioEnabled] = useState(false);

  // Initialize Lenis smooth scroll only when reduced motion is off
  useEffect(() => {
    if (caps.prefersReducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [caps.prefersReducedMotion]);

  // Stop ambient audio on unmount
  useEffect(() => {
    return () => {
      ambientAudio.stop();
    };
  }, []);

  const handleToggleAudio = useCallback(() => {
    setAudioEnabled((prev) => {
      if (!prev) {
        const started = ambientAudio.start();
        if (started) {
          ambientAudio.playClick();
        }
        return started;
      }
      ambientAudio.playClick();
      ambientAudio.stop();
      return false;
    });
  }, []);

  const handleNavigate = useCallback(
    (href: string) => {
      if (!href.startsWith('#')) return;
      if (href === '#beranda') {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { duration: 0.9 });
        } else {
          window.scrollTo({ top: 0, behavior: caps.prefersReducedMotion ? 'auto' : 'smooth' });
        }
        return;
      }
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -68, duration: 0.95 });
      } else {
        target.scrollIntoView({ behavior: caps.prefersReducedMotion ? 'auto' : 'smooth' });
      }
    },
    [caps.prefersReducedMotion]
  );

  const waUrl = buildWhatsAppUrl();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#1A1012] overflow-x-clip">
        <Navbar
          audioEnabled={audioEnabled}
          onToggleAudio={handleToggleAudio}
          onNavigate={handleNavigate}
        />

        <main>
          <HeroSection caps={caps} />
          <ServicesSection caps={caps} />
          <WorksSection caps={caps} />
          <ProcessSection caps={caps} />
          <FaqSection caps={caps} />
          <ClosingAndFooter caps={caps} onNavigate={handleNavigate} />
        </main>

        {/* Mobile sticky bottom WhatsApp CTA (56px height; keeps combined top+bottom sticky under 15% of 844px) */}
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#1A1012]/12 px-4 py-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => ambientAudio.playClick()}
            className="w-full h-10 inline-flex items-center justify-center gap-2 bg-[#BC1823] text-white font-semibold text-sm active:bg-[#6E0C13] transition-colors"
          >
            <span>Konsultasi lewat WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </MotionConfig>
  );
}
