import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS } from '../data/content';
import { LOGO_SRC, buildWhatsAppUrl } from '../utils/studio';
import { ambientAudio } from '../utils/ambientAudio';

interface NavbarProps {
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onNavigate: (href: string) => void;
}

export function Navbar({ audioEnabled, onToggleAudio, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 64);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    ambientAudio.playClick();
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  const waUrl = buildWhatsAppUrl();

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-white text-[#1A1012] border-b border-[#1A1012]/10'
          : 'bg-[#BC1823] text-white on-red'
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 h-16 lg:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Original Logo + Brand Name */}
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#beranda');
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:rounded"
          aria-label="UdayaVisuals — Kembali ke atas"
        >
          <span className="inline-flex h-8 w-8 lg:h-9 lg:w-9 overflow-hidden bg-[#BC1823] shrink-0">
            <img
              src={LOGO_SRC}
              alt="Logo UdayaVisuals"
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="font-display font-bold text-lg tracking-tight leading-none">
            UdayaVisuals
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links (Desktop) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-8 text-[15px] font-medium"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className={`relative whitespace-nowrap shrink-0 py-1 transition-opacity duration-200 hover:opacity-75 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:transition-[width] after:duration-200 hover:after:w-full ${
                scrolled ? 'after:bg-[#BC1823]' : 'after:bg-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Sound toggle (always visible) + WhatsApp primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleAudio}
            aria-pressed={audioEnabled}
            aria-label={audioEnabled ? 'Matikan suara latar' : 'Nyalakan suara latar'}
            title={audioEnabled ? 'Matikan suara' : 'Nyalakan suara'}
            className={`inline-flex items-center justify-center gap-2 h-10 px-2.5 sm:px-3 text-sm font-medium border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
              scrolled
                ? audioEnabled
                  ? 'border-[#BC1823] bg-[#BC1823]/8 text-[#BC1823]'
                  : 'border-[#1A1012]/18 text-[#1A1012] hover:border-[#1A1012]/40'
                : audioEnabled
                  ? 'border-white bg-white/15 text-white'
                  : 'border-white/35 text-white hover:border-white'
            }`}
          >
            {audioEnabled ? (
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden lg:inline text-xs font-medium">
              {audioEnabled ? 'Suara aktif' : 'Suara'}
            </span>
          </button>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => ambientAudio.playClick()}
            className={`hidden sm:inline-flex items-center gap-1.5 h-10 px-4 text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 ${
              scrolled
                ? 'bg-[#BC1823] text-white hover:bg-[#6E0C13]'
                : 'bg-white text-[#BC1823] hover:bg-[#F3F1F1]'
            }`}
          >
            <span>Chat WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => {
              ambientAudio.playClick();
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className={`md:hidden inline-flex items-center justify-center h-10 w-10 border transition-colors shrink-0 ${
              scrolled ? 'border-[#1A1012]/18 text-[#1A1012]' : 'border-white/35 text-white'
            }`}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-panel"
            aria-label="Navigasi ponsel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`md:hidden px-5 pb-5 pt-2 border-t ${
              scrolled
                ? 'bg-white text-[#1A1012] border-[#1A1012]/10'
                : 'bg-[#6E0C13] text-white border-white/15'
            }`}
          >
            <div className="flex flex-col divide-y divide-current/10">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="py-3.5 text-base font-medium flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                </a>
              ))}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  ambientAudio.playClick();
                  setMobileMenuOpen(false);
                }}
                className="py-3.5 text-base font-semibold flex items-center justify-between"
              >
                <span>Chat WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
