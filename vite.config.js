import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Multi-Page Build chuẩn ESM (không dùng __dirname) với base: './' cho GitHub Pages
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        trai: fileURLToPath(new URL('./nha-trai.html', import.meta.url)),
        gai: fileURLToPath(new URL('./nha-gai.html', import.meta.url)),
      },
      output: {
        manualChunks: {
          'vendor-three': ['three'],
          'vendor-r3f': ['@react-three/fiber', '@react-three/drei'],
          'vendor-motion': ['gsap', 'lenis'],
        },
      },
    },
  },
});
