// The photo map's page, with the game's own islands in its 3D view.
//   npx vite --config tools/photomap/vite.config.js          to work on it
//   npx vite build --config tools/photomap/vite.config.js    to publish: everything in tools/photomap/dist/
import { cpSync, existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { pack, squeeze } from './pack.mjs';
import base from '../../vite.config.js';
import { MADE } from '../../src/scenery/made/index.js';

const here = import.meta.dirname, root = resolve(here, 'page'), game = resolve(here, '../../public'), outDir = resolve(here, 'dist');

// Which of the models' pictures are in the page's own store of assets (pictures.mjs). Without it they stay in the models, and the page is too large to publish.
const STORED = process.env.STORED ?? '/mnt/project-files/scenery-work/photo-tools/stored.json';

export default defineConfig(({ command }) => ({
  root,
  base: './',
  define: { ...base.define, __MADE__: JSON.stringify(Object.keys(MADE).map((id) => `w${id}`)) }, // the commit, for the comments; and the buildings made by hand, for their grades
  publicDir: command === 'serve' ? game : false,
  server: { fs: { allow: [resolve(here, '../..')] } },
  build: { target: 'es2022', outDir, emptyOutDir: true, chunkSizeWarningLimit: 1200 },
  worker: { format: 'es' },
  plugins: [{
    name: 'data', apply: 'build',
    async closeBundle() { // the land, what stands on it, and the boats and things modelled close to: the gigs are not in this view
      for (const f of ['map.json', 'seen.json', 'seen.png']) cpSync(resolve(root, f), resolve(outDir, f));
      for (const d of ['scenery', 'scilly', 'models/close']) cpSync(resolve(game, d), resolve(outDir, d), { recursive: true });
      pack(resolve(outDir, 'scilly')); await squeeze(resolve(outDir, 'models/close'), existsSync(STORED) ? JSON.parse(readFileSync(STORED)) : {});
    },
  }],
}));
