import { defineConfig } from 'vite';

// Relative paths, so the build runs from any folder or host (a phone, GitHub Pages, an artifact).
export default defineConfig({
  base: './',
  build: { target: 'es2022', chunkSizeWarningLimit: 1200, rollupOptions: { input: { main: 'index.html' } } },
});
