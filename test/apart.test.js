// The islands, the rowing and the exploring keep apart, so that each can have a repository of its own one day (Andy, 2026-12-30 and 31).
// docs/conventions.md, "Three parts".
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const SHARED = ['air', 'app', 'boats', 'debug', 'photo', 'scenery', 'scilly', 'sea', 'sound'], MACHINES = ['trainers', 'workout'], ROWING = ['race', 'game'], EXPLORING = ['explore'], HISTORY = ['history'];
// What each folder of src may use, besides itself. A folder that is not here fails the test: say which part it belongs to.
const MAY = Object.fromEntries([
  ...SHARED.map((f) => [f, SHARED]), ...MACHINES.map((f) => [f, MACHINES]), ...HISTORY.map((f) => [f, []]),
  ...ROWING.map((f) => [f, [...SHARED, ...MACHINES, ...ROWING]]), ...EXPLORING.map((f) => [f, [...SHARED, ...HISTORY]]), ['trial', SHARED],
]);
const files = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(d, e.name)) : /\.m?js$/.test(e.name) ? [join(d, e.name)] : []));
// What a file asks for by a path: import ... from, import(), and new URL(), which is how the workers are started.
export const asks = (text) => [...text.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*|\bnew URL\(\s*)(['"`])(\.[^'"`]+)\1/g)].map((m) => m[2]);
const partOf = (path) => relative(join(root, 'src'), path).split(/[\\/]/)[0];

test('no part of the game uses one that it must do without', () => {
  const wrong = [], seen = new Set();
  for (const f of files(join(root, 'src'))) {
    const from = partOf(f); if (from.endsWith('.js')) continue; // main.js puts the rowing together
    assert.ok(MAY[from], `src/${from}/ belongs to no part yet: add it to this test and to docs/conventions.md`); seen.add(from);
    for (const a of asks(readFileSync(f, 'utf8'))) { const to = partOf(resolve(f, '..', a)); if (to !== from && !MAY[from].includes(to)) wrong.push(`${relative(root, f)} uses ${a}`); }
  }
  assert.deepEqual(wrong, []); assert.deepEqual([...seen].sort(), Object.keys(MAY).sort());
});

test('the photo map draws the islands without the rowing', () => {
  const wrong = files(join(root, 'tools/photomap/page')).flatMap((f) => asks(readFileSync(f, 'utf8')).filter((a) => /src\/(race|game|workout|trainers|explore)\//.test(a)).map((a) => `${relative(root, f)} uses ${a}`));
  assert.deepEqual(wrong, []);
});

test('the test above sees every way of asking', () => {
  assert.deepEqual(asks("import a from './a.js'; import './b.js'; import('./c.js'); new Worker(new URL('./d.js', import.meta.url)); export { e } from \"../e.js\"; import f from 'three';"), ['./a.js', './b.js', './c.js', './d.js', '../e.js']);
});
