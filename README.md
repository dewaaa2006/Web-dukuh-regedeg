# Website Padukuhan Regedeg

Situs informasi statis multi-halaman untuk Padukuhan Regedeg, Kalurahan Giripanggung, Kapanewon Tepus, Gunungkidul.

## Menjalankan di komputer

1. Pasang Node.js versi yang mendukung Vite 8.
2. Jalankan `npm install`.
3. Jalankan `npm run dev` dan buka alamat lokal yang ditampilkan Vite.
4. Untuk membuat berkas siap hosting, jalankan `npm run build`. Hasilnya ada di `dist/`.

## Struktur folder utama

- `src/index.html` — halaman Beranda
- `src/profil.html` — halaman Profil & Kegiatan Rutin
- `src/umkm.html` — halaman Katalog UMKM Warga
- `src/peta.html` — halaman Peta Padukuhan (Leaflet/OpenStreetMap)
- `src/kontak.html` — halaman Info Warga & Kontak
- `src/data.js` — **satu tempat** untuk mengedit data profil, jadwal, kontak, UMKM, dan titik peta
- `src/main.js` — logika tampilan halaman, navigasi halus, dan peta Leaflet
- `src/style.css` — gaya, tipografi, dan palet warna responsif
- `public/images/` — folder foto lokal (saat ini masih foto referensi Gunungkidul)
- `prd.md` — dokumen spesifikasi produk

## Memperbarui data

Seluruh konten berada di `src/data.js`. Isi informasi setelah dikonfirmasi warga/pengurus. Nomor telepon harus disetujui pemiliknya; koordinat harus diperiksa langsung; foto harus foto lokal Regedeg dengan izin. Jangan menerbitkan nomor, harga, statistik, jadwal, atau pin perkiraan.

Saat ini data yang belum dikonfirmasi sengaja tampil sebagai `[PLACEHOLDER]`. Slot gambar terisi foto referensi Gunungkidul yang disimpan secara lokal dan disertai kredit/lisensi; foto-foto tersebut bukan foto yang dipastikan berasal dari Regedeg. Ganti dengan foto dokumenter lokal Regedeg saat tersedia. Rincian sumber ada di `public/images/credits.md`.

## Catatan peta

Peta mengambil ubin dari OpenStreetMap saat halaman dibuka. Daftar tempat berasal dari `src/data.js`; pin peta dan tautan rute Google Maps hanya aktif untuk lokasi yang koordinatnya sudah terverifikasi. Area awal peta hanya konteks umum Giripanggung dan bukan penanda alamat tertentu.
