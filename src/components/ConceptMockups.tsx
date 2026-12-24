import type { ConceptWork } from '../data/content';

interface ConceptPreviewProps {
  workId: ConceptWork['id'];
}

/**
 * Pure HTML/CSS miniature website & app mockups for the Karya section.
 * Easy to swap with real client screenshots later.
 */
export function ConceptPreview({ workId }: ConceptPreviewProps) {
  if (workId === 'arka-konstanta') {
    return (
      <div className="w-full bg-white text-[#1A1012] border border-[#1A1012]/12 overflow-hidden select-none">
        {/* Browser hairline bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1A1012]/10 bg-[#FAF9F9] text-[11px] text-[#1A1012]/55">
          <span className="font-medium tracking-tight text-[#1A1012]/80">arkakonstanta.id</span>
          <span>Profil · Layanan · Kontak</span>
        </div>

        {/* Mini site body */}
        <div className="p-5 sm:p-7">
          <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#1A1012]/10">
            <span className="font-display font-bold text-base tracking-tight">Arka Konstanta</span>
            <span className="text-[11px] text-[#1A1012]/55">Arsitektur &amp; Sipil</span>
          </div>

          <div className="grid grid-cols-12 gap-4 py-6 items-end">
            <div className="col-span-8">
              <p className="font-display font-semibold text-xl sm:text-2xl leading-[1.08] tracking-[-0.025em] [text-wrap:balance]">
                Ruang kerja yang dirancang untuk bertahan lama.
              </p>
              <p className="mt-2.5 text-[11px] sm:text-xs leading-relaxed text-[#1A1012]/65 max-w-[34ch]">
                Perencanaan struktur, pengawasan konstruksi, dan renovasi fasilitas usaha.
              </p>
            </div>
            <div className="col-span-4 flex justify-end">
              <div className="w-full aspect-[4/3] bg-[#F3F1F1] relative overflow-hidden border border-[#1A1012]/8">
                {/* Architectural elevation lines */}
                <svg viewBox="0 0 120 90" className="w-full h-full block" aria-hidden="true">
                  <rect x="0" y="0" width="120" height="90" fill="#ECEAE8" />
                  <rect x="18" y="24" width="52" height="66" fill="#1A1012" />
                  <rect x="30" y="34" width="8" height="44" fill="#ECEAE8" opacity="0.22" />
                  <rect x="46" y="34" width="8" height="44" fill="#ECEAE8" opacity="0.22" />
                  <rect x="64" y="42" width="38" height="48" fill="#BC1823" />
                  <line x1="0" y1="89" x2="120" y2="89" stroke="#1A1012" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>

          <div className="border-t border-[#1A1012]/12 divide-y divide-[#1A1012]/10 text-[11px] sm:text-xs">
            <div className="py-2.5 flex items-center justify-between gap-2">
              <span className="font-medium">01. Gudang Distribusi Barat</span>
              <span className="text-[#1A1012]/50">Struktur Baja</span>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-2">
              <span className="font-medium">02. Kantor Regional Timur</span>
              <span className="text-[#1A1012]/50">Interior &amp; MEP</span>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-2">
              <span className="font-medium">03. Fasilitas Bengkel Utama</span>
              <span className="text-[#1A1012]/50">Renovasi</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (workId === 'sagara-ubud') {
    return (
      <div className="w-full bg-[#F7F4F1] text-[#1A1012] border border-[#1A1012]/12 overflow-hidden select-none">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1A1012]/10 bg-white/80 text-[11px] text-[#1A1012]/55">
          <span className="font-medium text-[#1A1012]/80">sagaraubud.com</span>
          <span>Suite · Dining · Reservasi</span>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex items-center justify-between mb-5">
            <span className="font-display font-semibold text-base tracking-tight">Sagara Ubud</span>
            <span className="text-[11px] border border-[#1A1012]/25 px-2.5 py-1 text-[#1A1012]/80">
              Cek Kamar
            </span>
          </div>

          {/* Flat editorial villa frame */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E6DED7] mb-5">
            <svg viewBox="0 0 320 200" className="w-full h-full block" aria-hidden="true">
              <rect width="320" height="200" fill="#E6DED7" />
              {/* Distant hills */}
              <path d="M0,108 Q80,76 168,100 T320,86 L320,200 L0,200 Z" fill="#D5C8BD" />
              <path d="M0,124 Q110,104 220,122 T320,112 L320,200 L0,200 Z" fill="#C4B5A9" />
              {/* Subtle warm sun disc */}
              <circle cx="256" cy="48" r="21" fill="#BC1823" opacity="0.82" />
              {/* Tropical pavilion architecture */}
              <rect x="42" y="92" width="144" height="54" fill="#FAF7F4" />
              <polygon points="28,94 114,56 200,94" fill="#1A1012" />
              <line x1="28" y1="94" x2="200" y2="94" stroke="#BC1823" strokeWidth="2.5" />
              <rect x="58" y="106" width="32" height="40" fill="#2A1D1F" />
              <rect x="98" y="106" width="32" height="40" fill="#2A1D1F" />
              <rect x="138" y="106" width="32" height="40" fill="#2A1D1F" />
              {/* Stone terrace & reflection pool */}
              <rect x="0" y="146" width="320" height="54" fill="#9E8F84" />
              <rect x="42" y="152" width="212" height="24" fill="#2B1C1E" opacity="0.46" />
              <line x1="60" y1="160" x2="232" y2="160" stroke="#FAF7F4" strokeWidth="0.9" opacity="0.5" />
              <line x1="84" y1="168" x2="210" y2="168" stroke="#FAF7F4" strokeWidth="0.9" opacity="0.35" />
              {/* Vertical timber columns */}
              <line x1="50" y1="94" x2="50" y2="146" stroke="#1A1012" strokeWidth="2" />
              <line x1="178" y1="94" x2="178" y2="146" stroke="#1A1012" strokeWidth="2" />
            </svg>
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#1A1012]/78 via-[#1A1012]/32 to-transparent text-white">
              <p className="font-display font-semibold text-lg sm:text-xl leading-tight">
                Tenang di tepi lembah Ubud.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 border-t border-[#1A1012]/12 pt-3.5 text-[11px]">
            <div>
              <span className="block text-[#1A1012]/50">Check-in</span>
              <span className="font-medium text-[#1A1012]">Pilih tanggal</span>
            </div>
            <div className="border-l border-[#1A1012]/10 pl-3">
              <span className="block text-[#1A1012]/50">Tamu</span>
              <span className="font-medium text-[#1A1012]">2 Dewasa</span>
            </div>
            <div className="border-l border-[#1A1012]/10 pl-3 flex items-end justify-end">
              <span className="font-semibold text-[#BC1823]">WhatsApp</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (workId === 'kopi-rakit') {
    return (
      <div className="w-full bg-[#1A1012] text-white border border-[#1A1012] overflow-hidden select-none">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/12 text-[11px] text-white/55">
          <span className="font-medium text-white/85">kopirakit.id</span>
          <span>Menu · Biji · Lokasi</span>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/15">
            <div>
              <span className="font-display font-bold text-lg tracking-tight block">Kopi Rakit</span>
              <span className="text-[11px] text-white/60">Sangrai harian &amp; ruang seduh</span>
            </div>
            <span className="text-[11px] text-white/65 text-right tabular-nums">
              07.00 – 22.00
            </span>
          </div>

          <div className="py-5">
            <p className="font-display font-semibold text-xl leading-[1.12] tracking-[-0.02em] max-w-[20ch]">
              Seduhan bersih dari biji pilihan Nusantara.
            </p>
          </div>

          <div className="divide-y divide-white/12 border-t border-white/15 text-xs">
            <div className="py-2.5 flex items-baseline justify-between gap-2">
              <div>
                <span className="font-medium block">Filter V60 — Gayo</span>
                <span className="text-[11px] text-white/55">Cokelat hitam, rempah hangat</span>
              </div>
              <span className="tabular-nums text-white/85">Contoh</span>
            </div>
            <div className="py-2.5 flex items-baseline justify-between gap-2">
              <div>
                <span className="font-medium block">Kopi Susu Rakit</span>
                <span className="text-[11px] text-white/55">Espresso ganda, gula aren</span>
              </div>
              <span className="tabular-nums text-white/85">Contoh</span>
            </div>
            <div className="py-2.5 flex items-baseline justify-between gap-2">
              <div>
                <span className="font-medium block">Cold Brew Jeruk</span>
                <span className="text-[11px] text-white/55">Seduh dingin, rasa segar</span>
              </div>
              <span className="tabular-nums text-white/85">Contoh</span>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-white/12 flex items-center justify-between text-[11px]">
            <span className="text-white/60">Pesan biji sangrai</span>
            <span className="bg-[#BC1823] text-white px-3 py-1.5 font-semibold">Chat Toko</span>
          </div>
        </div>
      </div>
    );
  }

  // kriya-pangan
  return (
    <div className="w-full bg-white text-[#1A1012] border border-[#1A1012]/12 overflow-hidden select-none">
      <div className="bg-[#BC1823] text-white px-4 py-2 text-[11px] flex items-center justify-between">
        <span className="font-medium">Kriya Pangan</span>
        <span>Katalog &amp; Pesan Langsung</span>
      </div>

      <div className="p-5 sm:p-7">
        <div className="flex items-end justify-between gap-3 pb-4 border-b border-[#1A1012]/12">
          <p className="font-display font-bold text-lg sm:text-xl leading-tight tracking-tight">
            Rasa rumahan, dikemas rapi untuk kirim cepat.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3.5 mt-5">
          {[
            { name: 'Sambal Roa Asap', meta: '150g · Botol kaca', bg: '#F3F1F1', accent: '#BC1823' },
            { name: 'Gula Aren Cair', meta: '300ml · Kemasan tuang', bg: '#EFEBE8', accent: '#1A1012' },
            { name: 'Bumbu Rendang', meta: '200g · Siap masak', bg: '#ECE8E6', accent: '#6E0C13' },
            { name: 'Kopi Tubruk Halus', meta: '250g · Sangrai sedang', bg: '#F3F1F1', accent: '#1A1012' },
          ].map((item) => (
            <div key={item.name} className="border border-[#1A1012]/10 bg-white p-3">
              <div
                className="aspect-[4/3] mb-2.5 flex items-end p-2.5 relative overflow-hidden"
                style={{ backgroundColor: item.bg }}
              >
                <div
                  className="w-8 h-12"
                  style={{ backgroundColor: item.accent }}
                />
                <div className="w-5 h-8 bg-white/80 -ml-2 mb-1" />
              </div>
              <p className="font-semibold text-xs leading-snug">{item.name}</p>
              <p className="text-[11px] text-[#1A1012]/55 mt-0.5">{item.meta}</p>
              <p className="text-[11px] font-semibold text-[#BC1823] mt-2">Pesan via WA</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
