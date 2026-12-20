// ============================================================================
// PUSAT DATA STATIS WEBSITE PADUKUHAN REGEDEG
// Edit file ini untuk memperbarui statistik, jadwal, kontak, UMKM, dan peta.
// Data yang belum terkonfirmasi ditandai null agar tampil sebagai [PLACEHOLDER].
// ============================================================================

// 1. PROFIL, KEGIATAN RUTIN & KONTAK PADUKUHAN
export const padukuhan = {
  name: 'Padukuhan Regedeg',
  kalurahan: 'Giripanggung',
  kapanewon: 'Tepus',
  kabupaten: 'Gunungkidul',
  province: 'Daerah Istimewa Yogyakarta',
  sources: {
    wilayah: 'https://desagiripanggung.gunungkidulkab.go.id/first/wilayah',
    dukuh: 'https://desagiripanggung.gunungkidulkab.go.id/assets/files/dokumen/Data%20Pamong.pdf',
    posyandu: 'https://desagiripanggung.gunungkidulkab.go.id/first/artikel/3508-Posyandu-Mawar-Merah-Padukuhan-Regedeg-Laksanakan-ILP--Penimbangan-Balita--dan-Kunjungan-Rumah',
    rasulan: 'https://desagiripanggung.gunungkidulkab.go.id/first/artikel/3678',
    telaga: 'https://desagiripanggung.gunungkidulkab.go.id/first/artikel/2941',
    kwt: 'https://desagiripanggung.gunungkidulkab.go.id/first/artikel/3846',
    agriculture: 'https://desagiripanggung.gunungkidulkab.go.id/first/artikel/3472-Pemkal-Giripanggung-Bersama-BPP-Kapanewon-Tepus-Laksanakan-Pengubinan-Jagung-dan-Padi-',
    cave: 'https://desagiripanggung.gunungkidulkab.go.id/first/artikel/411-Sungai-Bawah-Tanah-di-Giripanggung',
  },
  stats: [
    { label: 'Penduduk', value: 628, unit: 'jiwa' },
    { label: 'Kepala keluarga', value: 181, unit: 'KK' },
    { label: 'Rukun tetangga', value: 5, unit: 'RT' },
    { label: 'UMKM terdata', value: null, unit: 'usaha' },
  ],
  profile: {
    overview:
      'Regedeg merupakan padukuhan di Kalurahan Giripanggung, Kapanewon Tepus, Kabupaten Gunungkidul. Data wilayah Kalurahan mencatat 628 penduduk dalam 181 KK dan 5 RT. Kegiatan pertanian setempat yang terdokumentasi mencakup cabai, padi, dan jagung.',
    history: null,
    boundaries: null,
    livelihoods:
      'KWT Ngudi Rahayu Regedeg tercatat menanam dan memanen cabai pada 2026. Kelompok tani Regedeg juga mengikuti pengubinan padi dan jagung bersama BPP Tepus. Data ini menunjukkan kegiatan pertanian yang tercatat, bukan daftar seluruh mata pencaharian warga.',
  },
  potentials: [
    {
      title: 'Telaga Towati',
      category: 'Alam & perikanan',
      description:
        'Telaga di Regedeg yang tercatat sebagai potensi wisata. Pada 2025, pengelolanya menerima bantuan benih ikan dan pakan untuk budidaya ikan air tawar.',
      image: '/images/gunungkidul-landscape.jpg',
      credit: 'PaPa PaPaRoony · CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:A_view_of_Gunungkidul_landscape_in_nearby_village.jpg',
      infoSource: 'telaga',
      infoSourceLabel: 'Sumber data: Kalurahan Giripanggung, 2025',
    },
    {
      title: 'Pertanian & KWT Ngudi Rahayu',
      category: 'Pertanian',
      description:
        'KWT Ngudi Rahayu Regedeg tercatat menanam dan memanen cabai bersama BPP Tepus pada 2026. Kelompok tani Regedeg juga mengikuti pengubinan padi dan jagung.',
      image: '/images/gunungkidul-fields.jpg',
      credit: 'Rovitavare · CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Corn_fields_in_a_rocky_valley.jpg',
      infoSource: 'kwt',
      infoSourceLabel: 'Sumber data: Kalurahan Giripanggung, 2026',
    },
    {
      title: 'Kenduri Rasul / Rasulan',
      category: 'Budaya',
      description:
        'Tradisi bersih dusun tahunan. Catatan Kalurahan menyebut pelaksanaan pada Rabu Legi; tanggal Masehi berubah setiap tahun.',
      image: '/images/gunungkidul-rasulan.jpg',
      credit: 'Moentatoz · CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Rasulan_2.jpg',
      infoSource: 'rasulan',
      infoSourceLabel: 'Sumber data: Kalurahan Giripanggung, 2026',
    },
    {
      title: 'Goa Kedokan',
      category: 'Alam',
      description:
        'Goa di Regedeg yang dikenal memiliki aliran sungai bawah tanah. Kondisi jalur dan kesiapan kunjungan terkini belum tercatat; pastikan informasi akses sebelum berangkat.',
      image: '/images/gunungkidul-landscape.jpg',
      credit: 'PaPa PaPaRoony · CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:A_view_of_Gunungkidul_landscape_in_nearby_village.jpg',
      infoSource: 'cave',
      infoSourceLabel: 'Sumber data: Kalurahan Giripanggung',
    },
  ],
  routines: [
    {
      title: 'Posyandu balita, remaja, dan lansia',
      schedule: 'Kegiatan terdokumentasi 7 Maret 2026; jadwal berikutnya mengikuti pengumuman kader.',
      location: 'Balai Padukuhan Regedeg',
      source: 'posyandu',
      sourceLabel: 'Catatan kegiatan Kalurahan, 2026',
    },
    {
      title: 'Kerja bakti lingkungan',
      schedule: null,
      location: null,
    },
    {
      title: 'Pertemuan warga / rapat RT',
      schedule: null,
      location: null,
    },
    {
      title: 'Rasulan / Kenduri Rasul',
      schedule: 'Agenda tahunan pada Rabu Legi; tanggal Masehi berubah setiap tahun.',
      location: 'Balai Padukuhan Regedeg',
      source: 'rasulan',
      sourceLabel: 'Catatan kegiatan Kalurahan, 2026',
    },
  ],
  dukuh: {
    name: 'Suranto',
    phone: null,
    address: 'Balai Padukuhan Regedeg, Kalurahan Giripanggung, Kapanewon Tepus, Kabupaten Gunungkidul, DIY',
    serviceHours: null,
    latitude: null,
    longitude: null,
  },
  rt: [1, 2, 3, 4, 5].map((number) => ({
    label: `RT ${String(number).padStart(2, '0')}`,
    name: null,
    phone: null,
    area: null,
  })),
  services: [
    {
      name: 'Pemerintah Kalurahan Giripanggung',
      phone: null,
      email: 'giripanggungdesa@gmail.com',
      source: 'https://desagiripanggung.gunungkidulkab.go.id/first/wilayah',
    },
    { name: 'Puskesmas Tepus', phone: null },
    { name: 'Bidan desa', phone: null },
    { name: 'Polsek setempat', phone: null },
  ],
};

// 2. KATALOG UMKM WARGA
// Tambahkan data setelah produk, harga, foto, dan nomor WA dikonfirmasi pemiliknya.
// Contoh item:
// {
//   name: 'Nama Produk / Usaha',
//   owner: 'Nama Pemilik',
//   rt: 'RT 01',
//   category: 'kerajinan', // 'kuliner' | 'kerajinan' | 'jasa'
//   categoryLabel: 'Kerajinan tangan',
//   price: 'Rp 45.000 / buah',
//   availability: 'Pre-order',
//   description: 'Deskripsi singkat produk.',
//   phone: '081234567890',
//   image: '/images/nama-foto.jpg',
// }
export const umkm = [];

export const umkmHighlights = [
  {
    title: 'KWT Ngudi Rahayu Regedeg',
    description:
      'Kelompok ini tercatat menanam dan memanen cabai bersama BPP Tepus pada 2026. Harga, stok, kontak pemesanan, dan status penjualan tidak dicantumkan karena tidak tersedia dalam sumber publik.',
    source: 'https://desagiripanggung.gunungkidulkab.go.id/first/artikel/3846',
    sourceLabel: 'Sumber: Kalurahan Giripanggung, 12 Oktober 2026',
  },
];

export const umkmCategories = [
  { id: 'all', label: 'Semua' },
  { id: 'kuliner', label: 'Kuliner & olahan pangan' },
  { id: 'kerajinan', label: 'Kerajinan tangan' },
  { id: 'jasa', label: 'Jasa & warung' },
];

// 3. DATA TITIK LOKASI PETA
// Isi latitude & longitude (WGS84) hanya setelah dicek langsung di lapangan.
export const places = [
  {
    id: 'telaga-towati',
    name: 'Telaga Towati',
    category: 'wisata',
    categoryLabel: 'Wisata & budaya',
    address: 'Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Telaga di Padukuhan Regedeg yang tercatat dalam sumber Kalurahan sebagai potensi wisata dan budidaya ikan air tawar.',
    latitude: -8.087471070174377,
    longitude: 110.6791270982675,
    source: 'https://desagiripanggung.gunungkidulkab.go.id/first/artikel/2941',
  },
  {
    id: 'balai-regedeg',
    name: 'Balai Padukuhan Regedeg',
    category: 'pemerintahan',
    categoryLabel: 'Pemerintahan & keamanan',
    address: 'Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Lokasi kegiatan warga menurut arsip Kalurahan. Pin GPS lapangan belum tersedia.',
    latitude: null,
    longitude: null,
    source: 'https://desagiripanggung.gunungkidulkab.go.id/first/artikel/3678',
  },
];

export const placeCategories = [
  { id: 'pemerintahan', label: 'Pemerintahan & keamanan' },
  { id: 'fasilitas', label: 'Fasilitas umum & ibadah' },
  { id: 'usaha', label: 'UMKM & usaha warga' },
  { id: 'wisata', label: 'Wisata & budaya' },
];

// Koordinat awal hanya konteks area Giripanggung, bukan pin lokasi tertentu.
export const mapOverview = { center: [-8.100175, 110.690061], zoom: 13 };
