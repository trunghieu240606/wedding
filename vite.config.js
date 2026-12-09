import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Cấu hình base: './' để build và deploy thẳng lên GitHub Pages không lỗi đường dẫn
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 750,
    rollupOptions: {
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
