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
        berita: resolve(import.meta.dirname, 'src/berita.html'),
        pengurus: resolve(import.meta.dirname, 'src/pengurus.html'),
      },
    },
  },
  server: {
    proxy: {
      '/_tiles/osm': {
        target: 'https://tile.openstreetmap.org',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/_tiles\/osm/, ''),
        headers: {
          'User-Agent': 'PadukuhanRegedegWeb/1.0',
        },
      },
      '/_tiles/carto': {
        target: 'https://a.basemaps.cartocdn.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/_tiles\/carto/, ''),
      },
      '/_tiles/satelit': {
        target: 'https://server.arcgisonline.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/_tiles\/satelit/, ''),
      },
    },
  },
});
