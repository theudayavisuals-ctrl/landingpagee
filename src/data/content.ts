export interface ServiceBlock {
  id: 'perusahaan' | 'hospitality' | 'umkm';
  index: string;
  title: string;
  subtitle: string;
  problem: string;
  deliverables: string[];
  outcomes: string[];
  note: string;
}

export interface ConceptWork {
  id: string;
  title: string;
  category: 'Perusahaan' | 'Hospitality' | 'UMKM';
  caption: string;
  summary: string;
  focus: string[];
  yearLabel: string;
  whatsappPrompt: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { label: 'Layanan', href: '#layanan' },
  { label: 'Karya', href: '#karya' },
  { label: 'Proses', href: '#proses' },
] as const;

export const SERVICE_BLOCKS: ServiceBlock[] = [
  {
    id: 'perusahaan',
    index: '01',
    title: 'Perusahaan',
    subtitle: 'Profil bisnis, portal layanan, dan aplikasi web internal.',
    problem:
      'Calon mitra atau klien korporat sering menilai kredibilitas dalam hitungan detik. Situs yang lambat, informasi yang berantakan, atau tampilan yang terasa seperti template lama membuat tim penjualan bekerja dua kali lebih keras.',
    deliverables: [
      'Website profil perusahaan dengan struktur narasi yang jernih dan meyakinkan',
      'Halaman layanan dan studi kasus yang memudahkan proses seleksi vendor',
      'Aplikasi web khusus seperti katalog teknis, formulir penawaran, atau dashboard sederhana',
      'Optimasi kecepatan, keterbacaan di ponsel, dan struktur dasar SEO',
    ],
    outcomes: [
      'Halaman perusahaan yang selaras dengan kualitas kerja tim Anda',
      'Alur permintaan penawaran yang langsung mengarah ke WhatsApp atau email tim',
      'Fondasi teknis yang rapi dan mudah diperbarui seiring pertumbuhan bisnis',
    ],
    note: 'Cocok untuk konsultan, kontraktor, manufaktur, logistik, dan penyedia jasa B2B.',
  },
  {
    id: 'hospitality',
    index: '02',
    title: 'Hospitality',
    subtitle: 'Hotel, villa, restoran, dan kafe yang ingin tamu merasa yakin sebelum datang.',
    problem:
      'Tamu biasanya hanya melihat foto di media sosial atau halaman pemesanan pihak ketiga. Ketika ingin memastikan suasana kamar, menu terbaru, atau cara reservasi langsung, mereka kesulitan menemukan satu halaman yang tenang dan jelas.',
    deliverables: [
      'Website visual untuk hotel, villa, restoran, atau kafe dengan ritme editorial yang lapang',
      'Tampilan daftar kamar, fasilitas, dan buku menu digital yang ringan dibuka dari ponsel',
      'Alur reservasi atau pertanyaan ketersediaan yang terhubung langsung ke WhatsApp resepsionis',
      'Penataan tipografi, warna, dan bingkai foto agar selaras dengan suasana ruang asli',
    ],
    outcomes: [
      'Pengalaman pertama tamu yang mencerminkan keramahan dan karakter tempat Anda',
      'Informasi lokasi, jam operasional, dan menu yang tidak lagi tenggelam di highlight media sosial',
      'Arah pemesanan langsung yang lebih praktis tanpa membingungkan pengunjung',
    ],
    note: 'Dirancang khusus untuk properti independen, butik villa, dining room, dan kedai kopi.',
  },
  {
    id: 'umkm',
    index: '03',
    title: 'UMKM',
    subtitle: 'Katalog digital, halaman produk, dan toko sederhana yang siap menerima pesanan.',
    problem:
      'Banyak pelaku UMKM mengandalkan chat manual untuk mengirim foto produk dan daftar harga berulang kali. Tanpa etalase online yang rapi, calon pembeli mudah ragu atau berhenti di tengah percakapan.',
    deliverables: [
      'Halaman katalog produk atau landing page kampanye yang cepat dibuka di jaringan seluler',
      'Sistem pemesanan ringan dengan tombol kirim pesanan terformat langsung ke WhatsApp',
      'Penataan visual merek agar produk tampil konsisten dan mudah dikenali',
      'Panduan singkat cara mengganti teks, harga, atau menambah produk baru secara mandiri',
    ],
    outcomes: [
      'Satu tautan utama yang rapi untuk profil Instagram, Google Maps, dan kartu nama',
      'Proses tanya-jawab lebih ringkas karena detail produk sudah jelas di depan',
      'Tampilan usaha yang lebih siap bersaing tanpa biaya sistem yang berlebihan',
    ],
    note: 'Ideal untuk brand pangan lokal, kriya, fesyen, jasa rumah tangga, dan usaha berkembang.',
  },
];

export const CONCEPT_WORKS: ConceptWork[] = [
  {
    id: 'arka-konstanta',
    title: 'Arka Konstanta',
    category: 'Perusahaan',
    caption: 'Konsep desain · Perusahaan',
    summary:
      'Struktur profil perusahaan arsitektur dan konstruksi dengan penekanan pada keterbacaan daftar layanan, direktori proyek, dan akses cepat ke permintaan survei.',
    focus: [
      'Tata letak grid tegas dengan hierarki tipografi yang mudah dipindai pengambil keputusan',
      'Ringkasan kapabilitas dan cakupan pekerjaan tanpa bahasa bertele-tele',
      'Tombol permintaan penawaran yang selalu berada pada jangkauan alami',
    ],
    yearLabel: 'Konsep desain',
    whatsappPrompt:
      'Halo UdayaVisuals, saya tertarik dengan konsep website perusahaan seperti Arka Konstanta.',
  },
  {
    id: 'sagara-ubud',
    title: 'Sagara Ubud',
    category: 'Hospitality',
    caption: 'Konsep desain · Hospitality',
    summary:
      'Tampilan halaman muka butik villa dan ruang makan yang tenang, dirancang agar calon tamu dapat melihat tipe hunian, fasilitas utama, dan langsung menanyakan ketersediaan kamar.',
    focus: [
      'Porsi ruang kosong lega agar karakter visual properti menjadi perhatian utama',
      'Ringkasan tipe suite dan pilihan tanggal menginap yang terhubung ke WhatsApp',
      'Navigasi sederhana agar tetap nyaman dibuka dari ponsel saat bepergian',
    ],
    yearLabel: 'Konsep desain',
    whatsappPrompt:
      'Halo UdayaVisuals, saya tertarik dengan konsep website villa/hotel seperti Sagara Ubud.',
  },
  {
    id: 'kopi-rakit',
    title: 'Kopi Rakit',
    category: 'Hospitality',
    caption: 'Konsep desain · Kafe & Roastery',
    summary:
      'Eksplorasi antarmuka kedai kopi spesialti yang memadukan jadwal seduh, daftar biji kopi, dan peta lokasi dalam satu layar gelap yang hangat dan kontras.',
    focus: [
      'Daftar menu ringkas dengan struktur harga sejajar dan mudah dibaca di layar kecil',
      'Sorotan karakter rasa untuk membantu pelanggan baru memilih minuman dengan cepat',
      'Arah langsung ke lokasi dan pemesanan biji kopi skala kecil maupun grosir',
    ],
    yearLabel: 'Konsep desain',
    whatsappPrompt:
      'Halo UdayaVisuals, saya tertarik dengan konsep website kafe seperti Kopi Rakit.',
  },
  {
    id: 'kriya-pangan',
    title: 'Kriya Pangan',
    category: 'UMKM',
    caption: 'Konsep desain · UMKM',
    summary:
      'Katalog produk pangan lokal siap pakai yang menggantikan pengiriman foto manual lewat chat, dengan detail kemasan, varian, dan tombol pesan langsung lewat WhatsApp.',
    focus: [
      'Katalog bersih dengan informasi berat, varian, dan status ketersediaan yang jelas',
      'Alur pilih produk langsung menuju pesan WhatsApp yang sudah terisi',
      'Komponen yang ringan sehingga tetap cepat di perangkat ponsel kelas menengah',
    ],
    yearLabel: 'Konsep desain',
    whatsappPrompt:
      'Halo UdayaVisuals, saya tertarik dengan konsep katalog UMKM seperti Kriya Pangan.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Ngobrol',
    summary: 'Memahami bisnis, audiens, dan tujuan utama dari halaman atau aplikasi yang dibutuhkan.',
    detail:
      'Cukup lewat WhatsApp atau panggilan singkat. Kita bahas masalah yang ingin diselesaikan, referensi yang Anda sukai, serta target waktu peluncuran.',
  },
  {
    index: '02',
    title: 'Rancang',
    summary: 'Menyusun alur halaman, susunan tulisan, dan arah visual sebelum masuk ke tahap kode.',
    detail:
      'Anda dapat melihat dan menilai struktur tampilan terlebih dahulu sehingga arah desain sudah tepat sasaran sebelum proses pengerjaan teknis dimulai.',
  },
  {
    index: '03',
    title: 'Bangun',
    summary: 'Mengembangkan website atau aplikasi web yang responsif, ringan, dan nyaman di semua ukuran layar.',
    detail:
      'Setiap interaksi, tata letak ponsel, kontras teks, dan kecepatan muat diuji secara bertahap agar siap digunakan pengunjung sungguhan.',
  },
  {
    index: '04',
    title: 'Luncurkan',
    summary: 'Menayangkan proyek ke domain Anda sekaligus menyerahkan panduan singkat pemakaian.',
    detail:
      'Sebelum tayang penuh, kita periksa ulang tautan WhatsApp, formulir, serta tampilan pada perangkat desktop dan ponsel bersama-sama.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'biaya',
    question: 'Berapa biaya pembuatan website atau aplikasi web?',
    answer:
      '[Placeholder biaya: sesuaikan dengan kebutuhan dan cakupan proyek, misalnya halaman profil, jumlah bagian, atau fitur aplikasi web khusus. Silakan kirim kebutuhan singkat lewat WhatsApp agar kami susun estimasi tertulis yang jelas.]',
  },
  {
    id: 'lama-pengerjaan',
    question: 'Berapa lama proses pengerjaan hingga tayang?',
    answer:
      '[Placeholder durasi: isi perkiraan waktu pengerjaan sesuai jenis proyek Anda, misalnya dari tahap Ngobrol hingga Luncurkan. Durasi akhir bergantung pada kelengkapan materi teks/foto dan kecepatan umpan balik.]',
  },
  {
    id: 'revisi',
    question: 'Bagaimana ketentuan revisi selama proyek berjalan?',
    answer:
      '[Placeholder revisi: cantumkan jumlah putaran revisi dan ruang lingkup revisi pada tahap Rancang maupun Bangun sesuai kesepakatan awal di proposal proyek.]',
  },
  {
    id: 'perawatan',
    question: 'Apakah tersedia layanan perawatan setelah website tayang?',
    answer:
      '[Placeholder perawatan: jelaskan apakah ada dukungan penyesuaian teks/gambar, pembaruan teknis, atau paket perawatan berkala setelah serah terima, beserta syarat dan ketentuannya.]',
  },
];
