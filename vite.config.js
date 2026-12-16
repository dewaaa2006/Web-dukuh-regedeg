import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, 'index.html'),
        profil: resolve(import.meta.dirname, 'profil.html'),
        umkm: resolve(import.meta.dirname, 'umkm.html'),
        peta: resolve(import.meta.dirname, 'peta.html'),
        kontak: resolve(import.meta.dirname, 'kontak.html'),
      },
    },
  },
});
