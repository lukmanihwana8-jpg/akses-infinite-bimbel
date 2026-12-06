/**
 * KONFIGURASI UTAMA AKSES INFINITE BIMBEL
 * -------------------------------------------------------------------------
 * Ubah data usaha Anda (nomor WhatsApp, alamat, jam buka, daftar produk,
 * harga, dan promo) di file ini. Perubahan akan otomatis tampil di website.
 */
window.AIB_CONFIG = {
  brandName: "Akses Infinite Bimbel",
  tagline: "Bimbingan Belajar Private & Study Camp Premium di Depok",

  // Ganti dengan nomor WhatsApp admin resmi Anda (format internasional tanpa +, awali 62)
  whatsappNumber: "6281234567890",
  whatsappDisplay: "0812-3456-7890",

  email: "halo@aksesinfinitebimbel.id",
  instagram: "@aksesinfinite.bimbel",

  // Alamat & Jam Operasional (Area Depok)
  address: {
    street: "Jl. Margonda Raya No. 288B, Kemiri Muka, Kec. Beji",
    city: "Kota Depok, Jawa Barat 16423",
    landmark: "Seberang Margo City / ±5 menit dari Stasiun Pondok Cina & UI",
    mapsUrl: "https://maps.google.com/?q=Jalan+Margonda+Raya+Depok",
    // Koordinat untuk peta lokasi (Margonda, Depok)
    lat: -6.3728,
    lng: 106.8325
  },

  hours: [
    { day: "Senin – Jumat", time: "09.00 – 21.00 WIB" },
    { day: "Sabtu", time: "09.00 – 19.00 WIB" },
    { day: "Minggu & Hari Libur", time: "10.00 – 17.00 WIB (Study Camp & Konsultasi)" }
  ],

  // Daftar Produk & Harga (Contoh realistis untuk area Depok — mudah disesuaikan)
  products: [
    {
      id: "private-sd",
      category: "sd",
      badge: "SD (Kelas 1–6)",
      title: "Private Calistung & Mapel SD",
      subtitle: "Pendampingan sabar & menyenangkan di rumah siswa atau Center Depok",
      price: "Rp 145.000",
      unit: "/ sesi (90 menit)",
      monthlyNote: "Mulai Rp 1.080.000 / bulan (8 sesi)",
      popular: false,
      features: [
        "1-on-1 Tutor ramah & berpengalaman menghadapi anak",
        "Matematika, IPA, Bahasa Indonesia, Bahasa Inggris & PR sekolah",
        "Laporan perkembangan mingguan langsung ke WhatsApp Orang Tua",
        "Bebas pilih belajar di rumah (Depok) atau di Ruang Private Center"
      ]
    },
    {
      id: "private-smp",
      category: "smp",
      badge: "SMP (Kelas 7–9)",
      title: "Private Kurikulum Merdeka & TKA SMP",
      subtitle: "Bangun fondasi logika kuat untuk nilai rapor & masuk SMA favorit",
      price: "Rp 165.000",
      unit: "/ sesi (90 menit)",
      monthlyNote: "Mulai Rp 1.240.000 / bulan (8 sesi)",
      popular: false,
      features: [
        "Fokus Matematika, IPA (Fisika/Biologi), Bahasa Inggris & IPS",
        "Strategi cepat mengerjakan soal HOTS & persiapan ujian sekolah",
        "Konsultasi PR mendadak via chat bersama mentor",
        "Modul ringkas & bank soal eksklusif Akses Infinite"
      ]
    },
    {
      id: "private-sma",
      category: "sma",
      badge: "SMA (Kelas 10–12)",
      title: "Private Intensif SMA & Persiapan SNBT",
      subtitle: "Mentor alumni PTN top (UI, ITB, UGM) untuk nilai rapor & UTBK",
      price: "Rp 190.000",
      unit: "/ sesi (90 menit)",
      monthlyNote: "Mulai Rp 1.440.000 / bulan (8 sesi)",
      popular: true,
      features: [
        "Matematika Wajib/Peminatan, Fisika, Kimia, Biologi, Ekonomi & TPS",
        "Pemetaan jurusan PTN (SNBP & SNBT) berdasarkan minat & nilai",
        "Try Out rutin berbasis CBT + bedah soal personal",
        "Fleksibel atur ulang jadwal (reschedule) hingga H-1"
      ]
    },
    {
      id: "private-gapyear",
      category: "gap-year",
      badge: "Gap Year",
      title: "Private Khusus Alumni / Gap Year PTN",
      subtitle: "Program terarah kejar target PTN impian tanpa distraksi",
      price: "Rp 205.000",
      unit: "/ sesi (120 menit)",
      monthlyNote: "Mulai Rp 1.560.000 / bulan (8 sesi)",
      popular: false,
      features: [
        "Kurikulum kejar materi dari nol hingga mahir TPS & Literasi",
        "Pendampingan psikologis, target skor harian, & evaluasi progres",
        "Simulasi UTBK-SNBT & Ujian Mandiri (SIMAK UI, UTUL UGM, dll.)",
        "Gratis konsultasi pemilihan prodi & strategi passing grade"
      ]
    },
    {
      id: "study-camp-sma",
      category: "study-camp",
      badge: "Study Camp",
      title: "Study Camp Semi-Private (Maks. 5 Siswa)",
      subtitle: "Suasana belajar hangat, fokus tinggi & estetik di Center Margonda",
      price: "Rp 1.650.000",
      unit: "/ bulan (12 sesi)",
      monthlyNote: "Atau Rp 160.000 / kunjungan harian",
      popular: true,
      features: [
        "Ruang ber-AC nyaman, meja ergonomis, Wi-Fi cepat & pojok teh/kopi",
        "Didampingi Tutor Standby untuk tanya soal & diskusi langsung",
        "Jadwal terstruktur + target belajar harian biar anti-mager",
        "Akses Try Out berkala dan sesi sharing alumni UI/PTN"
      ]
    },
    {
      id: "study-camp-gapyear",
      category: "study-camp",
      badge: "Gap Year & Study Camp",
      title: "Supercamp Gap Year Full Fokus SNBT",
      subtitle: "Program unggulan harian Senin–Jumat di Depok hingga tembus PTN",
      price: "Rp 2.850.000",
      unit: "/ bulan (20 hari intensif)",
      monthlyNote: "Tersedia pilihan 3 bulan & 6 bulan lebih hemat",
      popular: false,
      features: [
        "Belajar intensif 4 jam/hari bersama kelompok kecil max. 6 siswa",
        "Full akses Study Lounge, modul cetak SNBT & bank soal digital",
        "12x Try Out UTBK terstandar + analisis peluang lolos real-time",
        "Mentoring mingguan & laporan progres ke orang tua setiap 2 minggu"
      ]
    }
  ],

  // Daftar Paket & Promo
  promos: [
    {
      id: "promo-trial",
      tag: "GRATIS 100%",
      title: "Free Trial Class + Asesmen Gaya Belajar",
      desc: "Coba dulu 1 sesi Private (60 menit) atau 1 hari Study Camp di Depok sebelum berkomitmen. Termasuk pemetaan kekuatan & kelemahan materi siswa.",
      validUntil: "Kuota 15 siswa baru per minggu",
      ctaText: "Klaim Trial Gratis",
      highlight: true
    },
    {
      id: "promo-bundling-12",
      tag: "HEMAT 15%",
      title: "Paket Bundling 12 Sesi Private (Semua Jenjang)",
      desc: "Lebih hemat hingga Rp 340.000 untuk pengambilan 12 sesi dalam 1 bulan. Cocok untuk persiapan UTS/UAS, TKA, dan SNBT.",
      validUntil: "Berlaku untuk SD, SMP, SMA & Gap Year",
      ctaText: "Ambil Paket 12 Sesi",
      highlight: false
    },
    {
      id: "promo-duo",
      tag: "DISKON 25% / SISWA",
      title: "Paket Duo / Sahabat (2–3 Siswa Belajar Bareng)",
      desc: "Ajak saudara atau teman sekolahmu! Dapatkan tutor private eksklusif dengan biaya per anak jauh lebih ringan namun tetap fokus.",
      validUntil: "Berlaku untuk rumah area Depok & Center",
      ctaText: "Daftar Paket Duo",
      highlight: false
    },
    {
      id: "promo-gapyear-early",
      tag: "POTONGAN Rp 500.000",
      title: "Early Bird Supercamp Gap Year 3 Bulan",
      desc: "Daftar paket intensif 3 bulan Study Camp Gap Year langsung dapat potongan Rp 500.000 + gratis buku modul lengkap & 12x Try Out SNBT.",
      validUntil: "Promo terbatas bulan ini",
      ctaText: "Amankan Kuota Supercamp",
      highlight: true
    }
  ]
};
