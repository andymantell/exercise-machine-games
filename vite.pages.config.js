// The GitHub Pages build: vite.config.js plus every page at the top of the repo
// (index.html, trainers.html, check.html, and any page added later), so each
// one is published without editing the main config.
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, mergeConfig } from 'vite';
import base from './vite.config.js';

const pages = Object.fromEntries(
  readdirSync(import.meta.dirname)
    .filter((f) => f.endsWith('.html'))
    .map((f) => [f.replace(/\.html$/, ''), resolve(import.meta.dirname, f)]),
);

export default mergeConfig(base, defineConfig({ build: { rollupOptions: { input: pages } } }), false);
