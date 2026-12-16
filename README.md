# Website Padukuhan Regedeg

Situs informasi statis multi-halaman untuk Padukuhan Regedeg, Kalurahan Giripanggung, Kapanewon Tepus, Gunungkidul.

## Menjalankan di komputer

1. Pasang Node.js versi yang mendukung Vite 8.
2. Jalankan `npm install`.
3. Jalankan `npm run dev` dan buka alamat lokal yang ditampilkan Vite.
4. Untuk membuat berkas siap hosting, jalankan `npm run build`. Hasilnya ada di `dist/`.

## Halaman

- `index.html` — beranda
- `profil.html` — profil, potensi, dan kegiatan rutin
- `umkm.html` — katalog dan pemesanan UMKM
- `peta.html` — peta Leaflet/OpenStreetMap
- `kontak.html` — info pengurus dan layanan warga

## Memperbarui data

Konten berada di `src/data/padukuhan.js`, `src/data/umkm.js`, dan `src/data/places.js`. Isi informasi setelah dikonfirmasi warga/pengurus. Nomor telepon harus disetujui pemiliknya; koordinat harus diperiksa langsung; foto harus foto lokal Regedeg dengan izin. Jangan menerbitkan nomor, harga, statistik, jadwal, atau pin perkiraan.

Saat ini data yang belum dikonfirmasi sengaja tampil sebagai `[PLACEHOLDER]`. Slot gambar kini terisi foto referensi Gunungkidul yang disimpan secara lokal dan disertai kredit/lisensi; foto-foto tersebut bukan foto yang dipastikan berasal dari Regedeg. Ganti dengan foto dokumenter lokal Regedeg saat tersedia. Rincian sumber ada di `public/images/credits.md`.

## Catatan peta

Peta mengambil ubin dari OpenStreetMap saat halaman dibuka. Daftar tempat berasal dari `src/data/places.js`; daftar tersebut masih kosong sampai koordinatnya diverifikasi. Area awal peta hanya konteks umum Giripanggung dan bukan penanda alamat tertentu. Tautan rute Google Maps dibuat hanya untuk tempat yang memiliki koordinat.
