import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages repository: RuzgarTugtek/portfolio
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
