import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, 'src/index.html'),
        profil: resolve(import.meta.dirname, 'src/profil.html'),
        umkm: resolve(import.meta.dirname, 'src/umkm.html'),
        peta: resolve(import.meta.dirname, 'src/peta.html'),
        kontak: resolve(import.meta.dirname, 'src/kontak.html'),
      },
    },
  },
});
