# Product Requirements Document (PRD)

# Website Resmi Padukuhan Regedeg

| Atribut           | Keterangan                                                                             |
| :---------------- | :------------------------------------------------------------------------------------- |
| **Nama Produk**   | Website Informasi & Etalase Padukuhan Regedeg                                          |
| **Wilayah**       | Padukuhan Regedeg, Kalurahan Giripanggung, Kapanewon Tepus, Kabupaten Gunungkidul, DIY |
| **Versi Dokumen** | 1.0                                                                                    |
| **Tanggal**       | 15 Desember 2026                                                                       |
| **Status**        | Siap untuk Desain & Pengembangan                                                       |
| **Jenis Sistem**  | Website Statis Multi-Halaman (_Static Multi-Page Website_, Tanpa Admin/Database)       |

---

## 1. Ringkasan Eksekutif & Latar Belakang

### 1.1 Konteks Masalah

Padukuhan Regedeg membutuhkan media informasi digital yang dapat diakses dengan mudah oleh masyarakat luas maupun warga padukuhan sendiri. Namun, di tingkat padukuhan **tidak ada tim admin atau pengelola teknis khusus** yang memperbarui konten secara rutin setiap minggu. Jika website dibuat dinamis dengan fitur berita bertanggal atau panel admin database, situs berisiko cepat terlihat terbengkalai dan membutuhkan biaya/perawatan teknis.

### 1.2 Solusi yang Diusulkan

Membangun **website statis multi-halaman** yang mengadaptasi identitas visual serta konsep etalase dari proyek awal Kalurahan Giripanggung, tetapi disederhanakan khusus untuk kebutuhan **Padukuhan Regedeg**:

- **Tanpa backend/database** (menghapus ketergantungan Supabase) sehingga nol biaya server dan nol perawatan database.
- **Konten bersifat abadi (_evergreen_)**: menghapus bagian berita dan pengumuman berkala, lalu menggantinya dengan informasi profil, jadwal kegiatan rutin, direktori UMKM, peta lokasi, dan kontak warga/pengurus.
- **Transaksi & komunikasi nol-hambatan**: seluruh pemesanan UMKM dan komunikasi warga langsung diarahkan ke **WhatsApp**.
- **Fokus _Mobile-First_**: dirancang agar nyaman dibuka dari HP (terutama lewat tautan yang dibagikan di grup WhatsApp), sambil tetap rapi di layar komputer/desktop.

---

## 2. Tujuan Produk & Kriteria Keberhasilan

### 2.1 Tujuan Utama

1. **Untuk Pengunjung Luar (Etalase):** Memperkenalkan Padukuhan Regedeg, potensi wisata/alam/budaya, dan mempermudah pembelian produk UMKM lokal melalui WhatsApp.
2. **Untuk Warga Padukuhan (Informasi Praktis):** Menyediakan rujukan cepat bagi warga untuk melihat kontak Dukuh dan Ketua RT, lokasi fasilitas umum, serta jadwal kegiatan rutin padukuhan.
3. **Untuk Keberlanjutan Sistem:** Menghasilkan website yang tetap relevan sepanjang waktu tanpa perlu pengelola harian, serta mudah diperbarui sesekali oleh warga/karang taruna dengan mengedit file data lokal.

### 2.2 Kriteria Keberhasilan (Pra-Rilis & Operasional)

- **Keterbacaan & Kemudahan:** Seluruh menu, label tombol, dan isi halaman menggunakan bahasa Indonesia sederhana dan dapat dipahami pengguna awam dalam sekali baca.
- **Kesesuaian _Mobile-First_:** Semua halaman dapat diakses nyaman di layar HP (lebar 360px–390px) tanpa _horizontal scroll_, dengan ukuran tombol minimal tinggi `44px`.
- **Akurasi Data Peta & Kontak:** Semua titik di peta hanya berasal dari koordinat yang sudah diverifikasi lapangan, dan seluruh tautan WhatsApp serta Google Maps mengarah ke tujuan yang benar.
- **Nol Ketergantungan Server:** Seluruh website berjalan murni sebagai file statis hasil build dan dapat di-host gratis.

---

## 3. Target Pengguna (_User Personas_)

| Segmen Pengguna                                 | Karakteristik                                                                                              | Kebutuhan Utama di Website                                                                                                  |
| :---------------------------------------------- | :--------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------- |
| **Warga Padukuhan Regedeg**                     | Menggunakan HP Android, mengakses tautan dari grup WhatsApp keluarga/RT, beragam rentang usia.             | Mencari nomor WA Dukuh/Ketua RT, melihat jadwal kegiatan rutin (Posyandu, kerja bakti), dan mengecek lokasi fasilitas umum. |
| **Pembeli / Pelanggan UMKM**                    | Warga sekitar Gunungkidul atau pendatang/wisatawan yang mencari produk pangan atau kerajinan khas.         | Melihat daftar produk UMKM, kisaran harga, lokasi RT/padukuhan, dan langsung memesan lewat tombol WhatsApp penjual.         |
| **Wisatawan / Pengunjung Luar**                 | Mencari informasi gardu pandang bukit karst, tradisi Rasulan, atau rute menuju lokasi tertentu di Regedeg. | Membaca profil singkat padukuhan, melihat peta interaktif, dan membuka rute langsung ke Google Maps.                        |
| **Perangkat / Karang Taruna (Editor Sesekali)** | Memperbarui data 1–2 kali dalam setahun (misal ada UMKM baru atau pergantian Ketua RT).                    | Mengubah data terpusat di satu file konfigurasi/data lokal (JS/JSON) tanpa harus membongkar tata letak HTML.                |

---

## 4. Arsitektur Informasi & Daftar Menu Navigasi

Website terdiri dari **5 halaman terpisah** yang terhubung melalui menu navigasi utama yang konsisten di bagian atas (_sticky header_) dan tautan cepat di _footer_.

| No  | Nama Menu               | File / Rute   | Sasaran Pengguna   | Fungsi Utama                                                                                                                                         |
| :-: | :---------------------- | :------------ | :----------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------- |
|  1  | **Beranda**             | `index.html`  | Semua pengguna     | Halaman pintu masuk yang merangkum identitas Padukuhan Regedeg, statistik singkat, cuplikan UMKM & potensi unggulan, serta pintasan ke halaman lain. |
|  2  | **Profil & Kegiatan**   | `profil.html` | Warga & Pengunjung | Menyajikan profil wilayah, potensi alam/pertanian/budaya, dan jadwal kegiatan rutin padukuhan (_evergreen_).                                         |
|  3  | **UMKM Warga**          | `umkm.html`   | Pembeli & Warga    | Menampilkan katalog lengkap produk/jasa warga dengan filter kategori dan tombol **Pesan via WhatsApp** langsung ke penjual.                          |
|  4  | **Peta Padukuhan**      | `peta.html`   | Warga & Pengunjung | Menampilkan peta interaktif statis berbasis Leaflet dengan pencarian, filter kategori titik lokasi, dan rute Google Maps.                            |
|  5  | **Info Warga & Kontak** | `kontak.html` | Warga & Tamu       | Menyediakan daftar kontak Dukuh, Ketua RT, nomor layanan penting/darurat, jam layanan, dan lokasi Balai Padukuhan/Rumah Dukuh.                       |

### Perilaku Navigasi

- **Tampilan Mobile:** Header tetap (_sticky_) menampilkan logo/nama _"Padukuhan Regedeg"_ dan tombol menu (_hamburger_) yang membuka _drawer_ navigasi ke 5 halaman di atas. Halaman yang sedang aktif ditandai secara visual.
- **Tampilan Desktop:** Header tetap menampilkan logo di kiri dan 5 tautan menu secara horizontal di kanan.
- **Tombol Bantuan Cepat:** Tombol WhatsApp mengambang (_floating button_) menuju kontak Dukuh/layanan informasi padukuhan tersedia konsisten di pojok kanan bawah.

---

## 5. Spesifikasi Fitur & Fungsi Per Halaman

### 5.1 Halaman Beranda (`index.html`)

1. **Hero Section (Sambutan Utama)**
   - **Fungsi:** Mengenalkan Padukuhan Regedeg dalam 3 detik pertama saat halaman dibuka.
   - **Isi:** Foto pemandangan Padukuhan Regedeg, judul _"Selamat Datang di Padukuhan Regedeg"_, ringkasan singkat (lokasi di Kalurahan Giripanggung, Tepus, Gunungkidul), dan 2 tombol aksi utama: **Lihat Peta Padukuhan** (`peta.html`) dan **Lihat UMKM Warga** (`umkm.html`).
2. **Bar Statistik Singkat Padukuhan**
   - **Fungsi:** Memberi gambaran skala wilayah secara cepat melalui 4 kartu angka ringkas.
   - **Isi:** Jumlah Penduduk/Jiwa, Jumlah Kepala Keluarga (KK), Jumlah RT, dan Jumlah UMKM Terdata.
3. **Cuplikan Potensi & Budaya**
   - **Fungsi:** Menampilkan maksimal 2–3 kartu sorotan (misal: Bukit Karst/Gardu Pandang dan Tradisi Rasulan) dengan tautan _"Lihat Profil & Kegiatan"_ menuju `profil.html`.
4. **Cuplikan UMKM Unggulan**
   - **Fungsi:** Menampilkan 2–4 produk UMKM pilihan secara ringkas lengkap dengan tombol **Pesan via WhatsApp** serta tautan _"Lihat Semua UMKM"_ menuju `umkm.html`.
5. **Kartu Pintasan Info Warga**
   - **Fungsi:** Memudahkan warga yang langsung mencari kontak Dukuh/RT atau jadwal rutin dengan satu klik menuju `kontak.html` atau `profil.html`.

---

### 5.2 Halaman Profil & Kegiatan (`profil.html`)

1. **Gambaran Umum & Sejarah Singkat Padukuhan**
   - **Fungsi:** Menjelaskan letak geografis (kawasan perbukitan karst Kapanewon Tepus), batas wilayah padukuhan, kondisi sosial warga, dan mata pencaharian utama (pertanian tadah hujan, peternakan, kerajinan, UMKM).
2. **Potensi Wilayah & Wisata**
   - **Fungsi:** Mengelompokkan keunggulan Padukuhan Regedeg menjadi kartu informatif:
     - **Wisata Alam:** Bukit karst & gardu pandang matahari terbit.
     - **Pertanian & Pangan:** Padi gogo, singkong, palawija, dan hasil bumi kelompok tani.
     - **Tradisi & Budaya:** Upacara adat bersih desa (_Rasulan_), kirab, atau kesenian lokal.
3. **Jadwal Kegiatan Rutin (_Evergreen_)**
   - **Fungsi:** Menggantikan fitur berita/pengumuman agar informasi tetap akurat sepanjang tahun tanpa perlu diedit setiap bulan.
   - **Format:** Daftar jadwal berulang yang sifatnya tetap, misalnya:
     - **Posyandu Balita & Lansia** (contoh: _Setiap tanggal/minggu ke-... di Balai Padukuhan_).
     - **Kerja Bakti / Bersih Lingkungan** (contoh: _Setiap Minggu pagi di masing-masing RT_).
     - **Pertemuan Warga / Rapat RT** (contoh: _Rutin bulanan malam ..._).
     - **Rasulan / Bersih Padukuhan** (contoh: _Agenda tahunan_).

---

### 5.3 Halaman UMKM Warga (`umkm.html`)

1. **Filter Kategori UMKM**
   - **Fungsi:** Membantu pengunjung menyaring produk/jasa berdasarkan jenis usaha (_Semua_, _Kuliner & Olahan Pangan_, _Kerajinan Tangan_, _Jasa & Warung_).
2. **Kartu Katalog Produk/Jasa UMKM**
   - **Fungsi:** Menampilkan informasi lengkap tiap usaha warga secara seragam:
     - Foto produk asli.
     - Nama produk/usaha & nama pemilik.
     - Kategori & wilayah RT (misal: _RT 02_).
     - Kisaran harga (misal: _Rp 45.000 / buah_).
     - Deskripsi singkat produk & keterangan pemesanan (ready stock / pre-order).
3. **Tombol Pesan via WhatsApp (Per UMKM)**
   - **Fungsi:** Membuka aplikasi WhatsApp langsung ke nomor pemilik UMKM terkait dengan format tautan `https://wa.me/628xxxxxxxxxx?text=...` yang sudah terisi pesan otomatis (contoh: _"Halo, saya ingin memesan [Nama Produk] dari website Padukuhan Regedeg"_).
4. **Ajakan Pencantuman UMKM (CTA Bawah)**
   - **Fungsi:** Kartu sederhana berisi ajakan bagi warga yang usahanya belum masuk katalog: _"Usaha Anda di Padukuhan Regedeg belum terdaftar? Hubungi Dukuh melalui WhatsApp untuk ditambahkan gratis."_ Tombol mengarah ke WhatsApp Dukuh.

---

### 5.4 Halaman Peta Padukuhan (`peta.html`)

1. **Peta Interaktif Statis (Leaflet + OpenStreetMap)**
   - **Fungsi:** Menampilkan peta wilayah Padukuhan Regedeg dengan titik-titik penanda (_marker_) yang dimuat dari file data lokal (tanpa database Supabase).
   - **Titik Pusat Awal:** Berpusat pada koordinat wilayah Regedeg/Giripanggung dengan kontrol zoom dan atribusi OpenStreetMap yang jelas.
2. **Filter Kategori & Pencarian Lokasi**
   - **Fungsi:** Pengguna dapat mencari nama tempat/alamat lewat kolom ketik **atau** menekan tombol filter untuk **4 kategori lokasi**:
     1. **Pemerintahan & Keamanan:** Rumah Dukuh / Balai Padukuhan, Poskamling.
     2. **Fasilitas Umum & Ibadah:** Masjid/Mushola, Posyandu, PAUD/Sekolah, Lapangan/Sumber Air/Embung.
     3. **UMKM & Usaha Warga:** Rumah produksi/toko pengrajin dan pelaku usaha lokal.
     4. **Wisata & Budaya:** Gardu pandang bukit karst, titik pelaksanaan kegiatan budaya.
3. **Daftar Lokasi Tersinkronisasi dengan Peta**
   - **Fungsi:** Di samping/bawah peta tampil daftar lokasi sesuai hasil filter.
   - **Interaksi:**
     - Klik **nama lokasi** di daftar -> peta otomatis menggeser & memperbesar tampilan (_zoom_) ke titik tersebut lalu membuka _popup_ informasi.
     - Di dalam _popup_ dan kartu daftar tersedia tombol **"Buka Rute di Google Maps"** (`https://www.google.com/maps/dir/?api=1&destination=LAT,LNG`) untuk navigasi berkendara/jalan kaki.

---

### 5.5 Halaman Info Warga & Kontak (`kontak.html`)

1. **Kontak Utama Padukuhan (Dukuh & Layanan Warga)**
   - **Fungsi:** Menampilkan nama Dukuh Padukuhan Regedeg, jam pelayanan warga, alamat Rumah Dukuh / Balai Padukuhan, serta tombol langsung **Telepon** (`tel:...`) dan **WhatsApp** (`wa.me/...`).
2. **Direktori Ketua RT & Pengurus**
   - **Fungsi:** Daftar ringkas per RT (misal RT 01 s.d. RT terakhir) berisi wilayah cakupan, nama Ketua RT, dan tombol hubungi via WhatsApp/Telepon.
3. **Daftar Nomor Penting & Layanan Terkait**
   - **Fungsi:** Memudahkan warga saat kondisi mendesak atau butuh urusan administrasi desa:
     - Kantor Pemerintah Kalurahan Giripanggung.
     - Puskesmas Tepus / Bidan Desa.
     - Polsek / Babinsa / Bhabinkamtibmas (bila tersedia dan diizinkan dipublikasikan).
4. **Panduan Lokasi Balai Padukuhan**
   - **Fungsi:** Menampilkan alamat lengkap beserta tombol **"Buka Lokasi di Google Maps"** agar tamu/kurir mudah menemukan titik kumpul padukuhan.

---

## 6. Batasan Ruang Lingkup (_Out of Scope_)

Hal-hal berikut **sengaja tidak dibuat** agar website tetap statis, aman, ringan, dan tanpa beban pengelolaan:

1. **Tidak ada Backend & Database:** Tidak menggunakan Supabase, MySQL, atau API server.
2. **Tidak ada Halaman Login / Dashboard Admin:** Seluruh pembaruan data dilakukan langsung pada file data lokal di repositori kode.
3. **Tidak ada Berita Berkala & Pengumuman Bertanggal:** Menghindari konten yang terlihat usang/kedaluwarsa jika lama tidak dibuka oleh pemilik situs.
4. **Tidak ada Form Pendaftaran Online / Upload File:** Warga tidak mengisi form di website; pengajuan UMKM baru atau koreksi data cukup melalui WhatsApp Dukuh.
5. **Tidak ada Sistem Keranjang Belanja & Pembayaran Online:** Pemesanan produk UMKM sepenuhnya diselesaikan melalui obrolan WhatsApp antara pembeli dan penjual.

---

## 7. Kebutuhan Desain, Aksesibilitas & Non-Fungsional

### 7.1 Desain & Pengalaman Pengguna (UX)

- **Pendekatan _Mobile-First_:** Desain diutamakan untuk pengguna HP (satu kolom rapi, tombol lebar mudah ditekan ibu jari, teks mudah dibaca tanpa _zoom_), lalu beradaptasi menjadi tata letak 2–3 kolom pada layar tablet dan desktop.
- **Satu Struktur HTML Responsif:** Berbeda dengan prototipe sebelumnya yang memisahkan blok mobile (`block lg:hidden`) dan desktop (`hidden lg:block`), setiap halaman harus menggunakan **satu markup HTML responsif** agar tidak terjadi duplikasi konten dan mudah dirawat.
- **Identitas Visual Konsisten:** Melanjutkan token desain yang sudah ada pada proyek ini:
  - **Warna Utama:** Hijau alam (`#2F6B3A`) untuk aksen utama dan tombol; Terakota (`#C8693A` / `#9A4619`) untuk label/sorotan hangat; Latar belakang krem hangat (`#FAF8F3`) agar nyaman di mata.
  - **Tipografi:** _Poppins_ untuk judul dan _Inter_ untuk teks isi, dengan ukuran teks isi minimal `16px` (`body-md`) agar nyaman dibaca warga berusia lanjut.
- **Bahasa:** Bahasa Indonesia yang sederhana, sopan, dan lugas; menghindari istilah teknis/asing di antarmuka pengguna.

### 7.2 Performa, Keamanan & Keandalan

- **Kecepatan Akses:** Gambar foto lokal wajib dikompresi (format `.webp` atau `.jpg` di bawah `200 KB` per foto) dengan atribut `loading="lazy"` untuk gambar di bawah layar.
- **Ketahanan Aset Gambar:** Foto produk, wisata, dan profil harus disimpan langsung di folder proyek (tidak bergantung pada tautan eksternal Wikimedia yang bisa berubah).
- **Keamanan Statis:** Tidak ada kunci API privat di kode klien; seluruh tautan eksternal (`wa.me`, Google Maps, OpenStreetMap) memakai `target="_blank" rel="noopener noreferrer"`.

---

## 8. Arsitektur Teknis & Rencana Struktur Folder

### 8.1 Stack Teknologi

- **Build Tool:** Vite (dikonfigurasi sebagai _Multi-Page App_ dengan 5 entry HTML).
- **Styling:** Tailwind CSS (disarankan dikompilasi saat build agar lebih ringan daripada CDN, atau mempertahankan konfigurasi token warna/font yang ada).
- **Interaktivitas:** Vanilla JavaScript (ES Modules) tanpa framework UI (tanpa React/Vue).
- **Peta:** Leaflet + OpenStreetMap tile layer.
- **Data Statis Terpusat:** File JavaScript/JSON lokal untuk data UMKM, titik peta, jadwal rutin, dan kontak RT/Dukuh.

### 8.2 Usulan Struktur Folder

```text
Web-dukuh-regedeg/
├── index.html               # Halaman Beranda
├── profil.html              # Halaman Profil, Potensi & Jadwal Rutin
├── umkm.html                # Halaman Katalog UMKM & Tombol WhatsApp
├── peta.html                # Halaman Peta Interaktif Padukuhan
├── kontak.html              # Halaman Info Warga, Kontak Dukuh & RT
├── package.json             # Dependensi (vite, leaflet, tailwindcss)
├── vite.config.js           # Konfigurasi multi-page input untuk 5 HTML
├── public/
│   └── images/              # Foto asli Padukuhan Regedeg (terkompresi)
└── src/
    ├── styles/
    │   └── main.css         # Konfigurasi Tailwind & token desain
    ├── data/
    │   ├── padukuhan.js     # Data profil, statistik, jadwal rutin, kontak Dukuh/RT
    │   ├── umkm.js          # Data daftar UMKM & nomor WhatsApp masing-masing
    │   └── places.js        # Data koordinat titik peta terverifikasi & kategorinya
    └── scripts/
        ├── layout.js        # Logika navigasi mobile/desktop & komponen bersama
        ├── umkm.js          # Render & filter katalog UMKM
        └── map.js           # Inisialisasi Leaflet, filter kategori & pencarian peta
```

_(Catatan: Folder `supabase/`, `src/supabase.js`, dan `.env.example` dari proyek awal dihapus pada tahap implementasi agar repositori bersih dari konfigurasi backend.)_

### 8.3 Rencana Hosting

Hasil perintah `npm run build` (folder `dist/`) di-deploy ke layanan hosting statis gratis seperti **Cloudflare Pages**, **Vercel**, atau **GitHub Pages**.

---

## 9. Checklist Kebutuhan Data & Aset (_Placeholder_ Sebelum Rilis)

Karena data nyata Padukuhan Regedeg perlu dikonfirmasi dengan pengurus setempat, seluruh konten sementara pada tahap pengembangan ditandai sebagai **`[PLACEHOLDER]`** dan **wajib dilengkapi** sebelum website dipublikasikan ke warga.

### 9.1 Data Profil, Statistik & Jadwal (`src/data/padukuhan.js`)

- [ ] Nama lengkap & kontak WhatsApp Dukuh Regedeg _(pengganti nomor dummy `0812-3456-7890`)_.
- [ ] Alamat lengkap & jam layanan Balai Padukuhan / Rumah Dukuh.
- [ ] Data statistik terbaru: jumlah penduduk, jumlah KK, dan jumlah RT di Padukuhan Regedeg.
- [ ] Narasi sejarah singkat / gambaran khas Padukuhan Regedeg.
- [ ] Daftar jadwal kegiatan rutin yang valid (Posyandu, kerja bakti, rapat RT, Rasulan).
- [ ] Daftar nama Ketua RT dan nomor kontak yang sudah disetujui untuk dipublikasikan.
- [ ] Daftar nomor penting/darurat setempat (Kalurahan Giripanggung, Puskesmas Tepus, dll.).

### 9.2 Data Katalog UMKM (`src/data/umkm.js`)

- [ ] Daftar usaha/produk warga Regedeg yang aktif dan bersedia tampil.
- [ ] Nama usaha, nama pemilik, wilayah RT, deskripsi singkat, dan harga resmi.
- [ ] Nomor WhatsApp aktif masing-masing pemilik UMKM _(sudah dikonfirmasi pemiliknya)_.

### 9.3 Data Titik Lokasi Peta (`src/data/places.js`)

- [ ] Titik koordinat pusat Padukuhan Regedeg (latitude & longitude WGS84).
- [ ] Daftar lokasi terverifikasi lapangan untuk 4 kategori:
- [ ] Pemerintahan & Keamanan (Rumah Dukuh/Balai Padukuhan, Poskamling).
- [ ] Fasilitas Umum & Ibadah (Masjid/Mushola, Posyandu, Lapangan/Sekolah/Embung).
- [ ] UMKM & Usaha Warga.
- [ ] Wisata & Budaya (Gardu Pandang/Bukit Karst, titik Rasulan).
- [ ] Verifikasi langsung di Google Maps / GPS HP di lokasi agar pin tidak meleset.

### 9.4 Aset Foto Asli (`public/images/`)

- [ ] Foto utama pemandangan Padukuhan Regedeg (untuk Hero Beranda).
- [ ] Foto Balai Padukuhan / kegiatan warga asli (untuk Profil & Kontak).
- [ ] Foto potensi wisata/alam/budaya asli di Regedeg.
- [ ] Foto asli produk masing-masing UMKM _(menggantikan seluruh foto referensi Wikimedia Commons pada template awal)_.
      hahahaha
