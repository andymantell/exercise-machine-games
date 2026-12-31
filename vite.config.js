import { execSync } from 'node:child_process';
import { defineConfig } from 'vite';

// Which commit this is, for the comments made in the game (docs/debug-tools.md).
let build = 'unknown';
try { build = execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim(); } catch { /* not a checkout */ }

// Relative paths, so the build runs from any folder or host (a phone, GitHub Pages, an artifact).
export default defineConfig({
  base: './',
  define: { __BUILD__: JSON.stringify(build) },
  build: { target: 'es2022', chunkSizeWarningLimit: 1200, rollupOptions: { input: { main: 'index.html', explore: 'explore.html' } } },
});
