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
  instagram: {
    handle: '@kim_padukuhanregedeg',
    url: 'https://www.instagram.com/kim_padukuhanregedeg?evlk=bWt5cGZrY2p4ZXcz',
  },
  sources: {
    sejarah: 'https://desagiripanggung.gunungkidulkab.go.id/first/artikel/57',
    batas: 'https://eprints.uad.ac.id/5834/2/BAB%20I.pdf#page=2',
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
    history: 'Dalam sejarah Kalurahan Giripanggung, Regedeg tercatat sebagai salah satu padukuhan di wilayah Kalurahan Gupakan. Pada 20 Januari 1947, Kalurahan Gupakan dan Klepu digabung menjadi Kalurahan Giripanggung. Riwayat asal-usul nama Regedeg belum terdokumentasi dalam sumber yang ditemukan.',
    boundaries: 'Arsip profil KKN menyebut Karang Gebang di barat, Klepu di timur, Mranggen di utara, dan Bolang di selatan. Penyebutan wilayah dalam arsip kurang jelas, sehingga batas Padukuhan Regedeg ini masih perlu dikonfirmasi kepada pengurus.',
    livelihoods:
      'KWT Ngudi Rahayu Regedeg tercatat menanam dan memanen cabai pada 2026. Kelompok tani Regedeg juga mengikuti pengubinan padi dan jagung bersama BPP Tepus. Data ini menunjukkan kegiatan pertanian yang tercatat, bukan daftar seluruh mata pencaharian warga.',
  },
  potentials: [
    {
      title: 'Telaga Towati',
      category: 'Alam & perikanan',
      description:
        'Telaga di Regedeg yang tercatat sebagai potensi wisata. Pada 2025, pengelolanya menerima bantuan benih ikan dan pakan untuk budidaya ikan air tawar.',
      image: '/images/telaga-towati.jpg',
      alt: 'Foto Telaga Towati di Padukuhan Regedeg',
      infoSource: 'telaga',
      infoSourceLabel: 'Sumber data: Kalurahan Giripanggung, 2025',
    },
    {
      title: 'Pertanian & KWT Ngudi Rahayu',
      category: 'Pertanian',
      description:
        'KWT Ngudi Rahayu Regedeg tercatat menanam dan memanen cabai bersama BPP Tepus pada 2026. Kelompok tani Regedeg juga mengikuti pengubinan padi dan jagung.',
      image: '/images/kwt-ngudi-rahayu.jpg',
      alt: 'Kegiatan KWT Ngudi Rahayu di lahan cabai Padukuhan Regedeg',
      infoSource: 'kwt',
      infoSourceLabel: 'Sumber data: Kalurahan Giripanggung, 2026',
    },
    {
      title: 'Kenduri Rasul / Rasulan',
      category: 'Budaya',
      description:
        'Tradisi bersih dusun. Jadwal pelaksanaan menyesuaikan.',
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
      schedule: 'Setiap tanggal 5',
      location: 'Balai Padukuhan Regedeg',
      source: 'posyandu',
      sourceLabel: 'Dokumentasi kegiatan Kalurahan, 2026',
    },
    {
      title: 'Kerja bakti lingkungan',
      schedule: 'Sabtu pagi',
      location: null,
    },
    {
      title: 'Pertemuan warga / rapat RT',
      schedule: 'Malam Minggu Pon',
      location: null,
    },
    {
      title: 'Rasulan / Kenduri Rasul',
      schedule: 'Menyesuaikan',
      location: 'Balai Padukuhan Regedeg',
      source: 'rasulan',
      sourceLabel: 'Dokumentasi kegiatan Kalurahan, 2026',
    },
  ],
  dukuh: {
    name: 'Suranto',
    photo: '/images/pengurus/dukuh.jpg',
    phone: null,
    address: 'Balai Padukuhan Regedeg, Kalurahan Giripanggung, Kapanewon Tepus, Kabupaten Gunungkidul, DIY',
    serviceHours: '24 jam',
    latitude: -8.0868329,
    longitude: 110.6805279,
  },
  rt: [
    { label: 'Ketua RW 07', name: 'Bapak Triyanto', photo: '/images/pengurus/rw-07.jpg', phone: null, area: 'Padukuhan Regedeg' },
    { label: 'RT 01', name: 'Bapak Sungadi', photo: '/images/pengurus/rt-01.jpg', phone: null, area: null },
    { label: 'RT 02', name: 'Bapak Jumarno', photo: '/images/pengurus/rt-02.jpg', phone: null, area: null },
    { label: 'RT 03', name: 'Bapak Purwanto', photo: '/images/pengurus/rt-03.jpg', phone: null, area: null },
    { label: 'RT 04', name: 'Bapak Subardi', photo: '/images/pengurus/rt-04.jpg', phone: null, area: null },
    { label: 'RT 05', name: 'Bapak Jumiyo', photo: '/images/pengurus/rt-05.jpg', phone: null, area: null },
  ],
  services: [
    {
      name: 'Puspagada',
      logo: '/images/logos/puspagada.jpg',
      phone: '+62 859-4063-8952',
      whatsapp: '+62 859-4063-8952',
      note: 'Pusat Pembelajaran Keluarga · Layanan pengaduan',
    },
    {
      name: 'Pemerintah Kalurahan Giripanggung',
      logo: '/images/logos/gunungkidul.png',
      phone: null,
      email: 'giripanggungdesa@gmail.com',
      source: 'https://desagiripanggung.gunungkidulkab.go.id/first/wilayah',
    },
    { name: 'Puskesmas Tepus', logo: '/images/logos/puskesmas.svg', phone: null },
    {
      name: 'Polsek Tepus (POLRI)',
      logo: '/images/logos/polri.png',
      phone: '110',
      secondaryPhone: '0813-2704-6217',
      whatsapp: '0813-2704-6217',
      note: 'POLRI 110 · Kapolsek Tepus',
    },
    {
      name: 'Bhabinkamtibmas',
      logo: '/images/logos/polri.png',
      phone: '0821-3550-1683',
      whatsapp: '0821-3550-1683',
      note: 'Layanan Pengaduan Binmas',
    },
    {
      name: 'Kapolsek (Pengaduan)',
      logo: '/images/logos/polri.png',
      phone: '0812-2786-6446',
      whatsapp: '0812-2786-6446',
      note: 'Layanan Pengaduan Binmas',
    },
    {
      name: 'Kasatbinmas',
      logo: '/images/logos/polri.png',
      phone: '0822-4396-1899',
      whatsapp: '0822-4396-1899',
      note: 'Layanan Pengaduan Binmas',
    },
    {
      name: 'BPBD Kab. Gunungkidul',
      logo: '/images/logos/bpbd.png',
      phone: '0274-394091',
      secondaryPhone: '0851-7988-1580',
      whatsapp: '0851-7988-1580',
      note: 'Pusdalops & TRC Gunungkidul',
    },
    {
      name: 'UPT. Pemadam Kebakaran',
      logo: '/images/logos/damkar.png',
      phone: '0274-394113',
      secondaryPhone: '0811-2657-113',
      whatsapp: '0811-2657-113',
      note: 'Darurat kebakaran Gunungkidul',
    },
    {
      name: 'PSC 119 GES (Darurat Medis)',
      logo: '/images/logos/psc119.svg',
      phone: '0821-3713-7119',
      whatsapp: '0821-3713-7119',
      waOnly: true,
      note: 'Khusus WhatsApp (WA Only)',
    },
    {
      name: 'PMI Kab. Gunungkidul',
      logo: '/images/logos/pmi.svg',
      phone: '0274-394118',
      secondaryPhone: '0811-2653-118',
      whatsapp: '0811-2653-118',
      note: 'Palang Merah Indonesia',
    },
    {
      name: 'Pos Basarnas Gunungkidul',
      logo: '/images/logos/basarnas.png',
      phone: '0274-6498080',
      secondaryPhone: '0821-2997-8883',
      whatsapp: '0821-2997-8883',
      note: 'SAR & penyelamatan',
    },
    {
      name: 'PLN (Gangguan Listrik)',
      logo: '/images/logos/pln.png',
      phone: '123',
      note: 'Call Center PLN',
    },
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
    id: 'balai-regedeg',
    name: 'Balai Padukuhan Regedeg',
    category: 'pemerintahan',
    categoryLabel: 'Pemerintahan & keamanan',
    address: 'Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Pusat pertemuan, musyawarah, dan kegiatan warga Padukuhan Regedeg.',
    latitude: -8.0868329,
    longitude: 110.6805279,
    source: 'https://desagiripanggung.gunungkidulkab.go.id/first/artikel/3678',
  },
  {
    id: 'rumah-dukuh',
    name: 'Rumah Bapak Dukuh',
    category: 'pemerintahan',
    categoryLabel: 'Pemerintahan & keamanan',
    address: 'Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Kediaman Dukuh Padukuhan Regedeg (Bapak Suranto) untuk layanan administrasi warga.',
    latitude: -8.0878662,
    longitude: 110.6759825,
  },
  {
    id: 'rumah-rt-001',
    name: 'Rumah Bapak RT 001',
    category: 'pemerintahan',
    categoryLabel: 'Pemerintahan & keamanan',
    address: 'RT 001, Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Kediaman Ketua RT 001 Padukuhan Regedeg (Bapak Sungadi).',
    latitude: -8.0894024,
    longitude: 110.6773495,
  },
  {
    id: 'rumah-rt-002',
    name: 'Rumah Bapak RT 002',
    category: 'pemerintahan',
    categoryLabel: 'Pemerintahan & keamanan',
    address: 'RT 002, Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Kediaman Ketua RT 002 Padukuhan Regedeg (Bapak Jumarno).',
    latitude: -8.0883854,
    longitude: 110.6759453,
  },
  {
    id: 'rumah-rt-003',
    name: 'Rumah Bapak RT 003',
    category: 'pemerintahan',
    categoryLabel: 'Pemerintahan & keamanan',
    address: 'RT 003, Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Kediaman Ketua RT 003 Padukuhan Regedeg (Bapak Purwanto).',
    latitude: -8.0853119,
    longitude: 110.677042,
  },
  {
    id: 'rumah-rt-004',
    name: 'Rumah Bapak RT 004',
    category: 'pemerintahan',
    categoryLabel: 'Pemerintahan & keamanan',
    address: 'RT 004, Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Kediaman Ketua RT 004 Padukuhan Regedeg (Bapak Subardi).',
    latitude: -8.0846922,
    longitude: 110.6795888,
  },
  {
    id: 'rumah-rt-005',
    name: 'Rumah Bapak RT 005',
    category: 'pemerintahan',
    categoryLabel: 'Pemerintahan & keamanan',
    address: 'RT 005, Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Kediaman Ketua RT 005 Padukuhan Regedeg (Bapak Jumiyo).',
    latitude: -8.0856807,
    longitude: 110.6807887,
  },
  {
    id: 'masjid-al-hidayah',
    name: 'Masjid Al-Hidayah',
    category: 'fasilitas',
    categoryLabel: 'Fasilitas umum & ibadah',
    address: 'Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Masjid dan pusat kegiatan ibadah warga Padukuhan Regedeg.',
    latitude: -8.0882881,
    longitude: 110.6778775,
  },
  {
    id: 'gkj-sabda-adi',
    name: 'GKJ Sabda Adi Semanu',
    category: 'fasilitas',
    categoryLabel: 'Fasilitas umum & ibadah',
    address: 'Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Gereja Kristen Jawa (GKJ) Sabda Adi Semanu di wilayah Padukuhan Regedeg.',
    latitude: -8.0860545,
    longitude: 110.6808829,
  },
  {
    id: 'lapangan-voli',
    name: 'Lapangan Bola Volley',
    category: 'fasilitas',
    categoryLabel: 'Fasilitas umum & ibadah',
    address: 'Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Fasilitas olahraga bola voli warga Padukuhan Regedeg.',
    latitude: -8.0877135,
    longitude: 110.6784012,
  },
  {
    id: 'sdn-gupakan-02',
    name: 'SDN Gupakan 02',
    category: 'fasilitas',
    categoryLabel: 'Fasilitas umum & ibadah',
    address: 'Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Sekolah Dasar Negeri Gupakan 02.',
    latitude: -8.0846603,
    longitude: 110.6786316,
  },
  {
    id: 'smk-ypkk-tepus',
    name: 'SMK YPKK Tepus',
    category: 'fasilitas',
    categoryLabel: 'Fasilitas umum & ibadah',
    address: 'Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Sekolah Menengah Kejuruan YPKK Tepus.',
    latitude: -8.0850404,
    longitude: 110.6784767,
  },
  {
    id: 'telaga-towati',
    name: 'Telaga Towati',
    category: 'wisata',
    categoryLabel: 'Wisata & budaya',
    description: 'Telaga di Padukuhan Regedeg yang tercatat dalam sumber Kalurahan sebagai potensi wisata dan budidaya ikan air tawar.',
    address: 'Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    latitude: -8.087471070174377,
    longitude: 110.6791270982675,
    source: 'https://desagiripanggung.gunungkidulkab.go.id/first/artikel/2941',
  },
  {
    id: 'sanggar-karawitan',
    name: 'Sanggar Karawitan',
    category: 'wisata',
    categoryLabel: 'Wisata & budaya',
    address: 'Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Sanggar seni dan latihan karawitan tradisional di Padukuhan Regedeg.',
    latitude: -8.086081,
    longitude: 110.6800585,
  },
];

export const placeCategories = [
  { id: 'pemerintahan', label: 'Pemerintahan & keamanan' },
  { id: 'fasilitas', label: 'Fasilitas umum & ibadah' },
  { id: 'usaha', label: 'UMKM & usaha warga' },
  { id: 'wisata', label: 'Wisata & budaya' },
];

// Koordinat pusat area Padukuhan Regedeg berdasarkan titik-titik terverifikasi.
export const mapOverview = { center: [-8.0868, 110.6785], zoom: 16 };
