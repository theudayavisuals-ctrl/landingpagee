import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { NAV_LINKS, SERVICE_BLOCKS } from '../data/content';
import type { MotionCapabilities } from '../hooks/useMotionCapabilities';
import { LOGO_SRC, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../utils/studio';
import { ambientAudio } from '../utils/ambientAudio';
import { MagneticButton } from './MagneticButton';
import { RibbonDivider } from './RibbonDivider';

interface ClosingAndFooterProps {
  caps: MotionCapabilities;
  onNavigate: (href: string) => void;
}

export function ClosingAndFooter({ caps, onNavigate }: ClosingAndFooterProps) {
  const waUrl = buildWhatsAppUrl();
  const allowReveal = !caps.prefersReducedMotion;

  return (
    <>
      <RibbonDivider topColor="#F3F1F1" bottomColor="#BC1823" variant="sweep-right" />

      {/* Closing CTA */}
      <section
        id="kontak"
        className="relative bg-[#BC1823] text-white on-red overflow-hidden scroll-mt-20"
      >
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        >
          <path
            d="M0,310 C280,140 580,380 940,180 C1180,46 1320,20 1440,80 L1440,420 L0,420 Z"
            fill="#6E0C13"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl">
            <motion.h2
              initial={allowReveal ? { opacity: 0.78, y: 18 } : { opacity: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-white tracking-[-0.03em] leading-[1.03] text-[clamp(2.15rem,4.6vw,4.25rem)] [text-wrap:balance]"
            >
              Ceritakan bisnis Anda, kita susun langkah berikutnya lewat WhatsApp.
            </motion.h2>

            <p className="mt-6 text-base sm:text-lg leading-[1.6] text-white/90 max-w-[50ch]">
              Mulai dari percakapan santai tanpa kewajiban. Kirim gambaran usaha atau tautan yang
              sudah ada agar diskusi lebih cepat terarah.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <MagneticButton
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                enableMagnetic={caps.isDesktop && caps.canHover && !caps.prefersReducedMotion}
                className="h-12 sm:h-14 px-6 sm:px-8 bg-white text-[#BC1823] hover:bg-[#F3F1F1] font-semibold text-sm sm:text-base"
              >
                <span>Konsultasi lewat WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" aria-hidden="true" />
              </MagneticButton>

              <span className="text-sm sm:text-base font-medium text-white/90 tabular-nums">
                {WHATSAPP_DISPLAY}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer — extra bottom padding on mobile so sticky WhatsApp bar never covers links */}
      <footer className="bg-[#1A1012] text-white pt-14 sm:pt-16 pb-24 md:pb-12">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
            <div className="lg:col-span-5">
              <a
                href="#beranda"
                onClick={(e) => {
                  e.preventDefault();
                  ambientAudio.playClick();
                  onNavigate('#beranda');
                }}
                className="inline-flex items-center gap-3"
              >
                <span className="h-10 w-10 bg-[#BC1823] overflow-hidden inline-flex shrink-0">
                  <img
                    src={LOGO_SRC}
                    alt="Logo UdayaVisuals"
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </span>
                <span className="font-display font-bold text-xl tracking-tight">
                  UdayaVisuals
                </span>
              </a>
              <p className="mt-4 text-sm leading-[1.65] text-white/68 max-w-[38ch]">
                Studio pembuatan aplikasi web dan desain untuk perusahaan, hospitality, dan UMKM.
              </p>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-white mb-4">Navigasi</h3>
              <ul className="space-y-2.5 text-sm text-white/70">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        ambientAudio.playClick();
                        onNavigate(link.href);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#faq"
                    onClick={(e) => {
                      e.preventDefault();
                      ambientAudio.playClick();
                      onNavigate('#faq');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-white mb-4">Layanan</h3>
              <ul className="space-y-2.5 text-sm text-white/70">
                {SERVICE_BLOCKS.map((service) => (
                  <li key={service.id}>
                    <a
                      href={`#layanan-${service.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        ambientAudio.playClick();
                        onNavigate(`#layanan-${service.id}`);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-sm font-semibold text-white mb-4">Kontak langsung</h3>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => ambientAudio.playClick()}
                className="inline-flex items-center gap-2 text-lg font-display font-semibold text-white hover:text-[#F5B7BC] transition-colors tabular-nums"
              >
                <span>{WHATSAPP_DISPLAY}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <p className="mt-2 text-xs text-white/55">
                WhatsApp untuk konsultasi proyek baru.
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-white/52">
            <span>© 2026 UdayaVisuals.</span>
            <span>Web &amp; desain untuk bisnis yang ingin dipercaya.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
