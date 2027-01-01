import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { outside } from '../src/debug/pick.js';
import { pageHtml, statements } from '../src/explore/history-page.js';
import { LANDMARKS } from '../src/scenery/landmarks.js';
import { unpack } from '../src/scenery/buildings.js';

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const sources = read('../src/history/sources.json');
const all = (kind) => readdirSync(new URL(`../src/history/${kind}/`, import.meta.url)).map((f) => ({ file: f, ...read(`../src/history/${kind}/${f}`) }));
const places = all('places'), chapters = all('story'), told = [...chapters, ...places];

test('every statement in a history says where it comes from', () => {
  for (const p of told) {
    assert.equal(p.file, `${p.id}.json`);
    for (const part of p.sections.flatMap((s) => s.parts)) assert.ok(part.differ ? part.versions.length > 1 : part.says || part.ours, `${p.id}: ${JSON.stringify(part)}`);
    for (const s of statements(p)) {
      assert.ok(s.from?.length, `${p.id}: no source for "${s.says ?? s.ours}"`);
      for (const f of s.from) assert.ok(sources[f.source], `${p.id}: no such source, ${f.source}`);
    }
  }
  for (const [id, s] of Object.entries(sources)) for (const k of ['title', 'by', 'short', 'rights']) assert.ok(s[k], `${id} needs ${k}`);
  for (const [id, s] of Object.entries(sources)) assert.match(s.url, /^https:\/\//, id);
});

test('histories stand at their buildings, and lead to one another', () => {
  const { buildings } = read('../public/scenery/buildings.json');
  for (const p of places) {
    assert.ok([...p.at, p.up, ...p.view].every(Number.isFinite) && p.view.length === 5, p.id);
    if (p.building) { const row = buildings.find((b) => `w${b[0]}` === p.building); assert.ok(row && outside(unpack(row).outline, ...p.at) < 2, `${p.id} is not at ${p.building}`); }
    if (p.landmark) { const l = LANDMARKS.find((q) => q.name === p.landmark); assert.ok(l && Math.hypot(l.at[0] - p.at[0], l.at[1] - p.at[1]) < 5, p.id); }
  }
  for (const p of told) {
    for (const l of p.links) assert.ok(told.some((q) => q.id === l.to), `${p.id} leads to ${l.to}`);
    const html = pageHtml(p, sources, told); assert.ok(!/undefined|\[object/.test(html), p.id);
  }
  assert.equal(new Set(told.map((p) => p.id)).size, told.length);
});

test('the chapters are numbered in order and stand nowhere', () => {
  assert.deepEqual(chapters.map((c) => parseInt(c.name, 10)).sort((a, b) => a - b), chapters.map((_, i) => i + 1));
  for (const c of chapters) assert.ok(!c.at && !c.view && !c.island && c.about, c.id);
});
