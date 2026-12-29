// The photo map's page, with the game's own islands in its 3D view.
//   npx vite --config tools/photomap/vite.config.js          to work on it
//   npx vite build --config tools/photomap/vite.config.js    to publish: everything in tools/photomap/dist/
import { cpSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { pack, squeeze } from './pack.mjs';
import base from '../../vite.config.js';

const here = import.meta.dirname, root = resolve(here, 'page'), game = resolve(here, '../../public'), outDir = resolve(here, 'dist');

export default defineConfig(({ command }) => ({
  root,
  base: './',
  define: base.define, // the commit, for the comments
  publicDir: command === 'serve' ? game : false,
  server: { fs: { allow: [resolve(here, '../..')] } },
  build: { target: 'es2022', outDir, emptyOutDir: true, chunkSizeWarningLimit: 1200 },
  worker: { format: 'es' },
  plugins: [{
    name: 'data', apply: 'build',
    async closeBundle() { // the land, what stands on it, and the boats and things modelled close to: the gigs are not in this view
      for (const f of ['map.json', 'seen.json', 'seen.png']) cpSync(resolve(root, f), resolve(outDir, f));
      for (const d of ['scenery', 'scilly', 'models/close']) cpSync(resolve(game, d), resolve(outDir, d), { recursive: true });
      pack(resolve(outDir, 'scilly')); await squeeze(resolve(outDir, 'models/close'));
    },
  }],
}));
