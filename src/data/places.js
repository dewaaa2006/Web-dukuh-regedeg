// Tambahkan lokasi hanya setelah nama/alamat dan koordinat WGS84 diverifikasi.
export const places = [
  {
    id: 'telaga-towati',
    name: 'Telaga Towati',
    category: 'wisata',
    categoryLabel: 'Wisata & budaya',
    address: 'Padukuhan Regedeg, Giripanggung, Tepus, Gunungkidul',
    description: 'Lokasi disebut dalam sumber Kalurahan. Pin GPS lapangan belum tersedia.',
    latitude: null,
    longitude: null,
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

// Koordinat ini hanya area umum untuk tampilan awal, bukan pin lokasi tertentu.
export const mapOverview = { center: [-8.100175, 110.690061], zoom: 13 };
