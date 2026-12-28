// The 1 m squares of rocky ground: that the files agree with each other and the map, and that they take the land's place cleanly.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Heights } from '../src/scilly/heights.js';
import { LandMesh } from '../src/scilly/mesh.js';
import { CloseLand } from '../src/scilly/close.js';
import { SIDE, UNIT, buildClose, ready, unpackClose } from '../src/scilly/close-build.js';

const from = (name) => readFile(new URL(`../public/scilly/${name}`, import.meta.url));
const map = await Heights.load(async (name) => new Response(await from(name)));
const list = JSON.parse(await from('close.json')), has = new Set(list.patches.map(String));
const square = async (i, j) => unpackClose(new Uint8Array(await from(`close/${i}_${j}.bin`)), list.step);
const N = SIDE + 2;
await ready;

test('every square unpacks, and squares side by side agree along their edge', async () => {
  for (const [i, j] of list.patches) {
    const h = await square(i, j);
    assert.ok(h.every((v) => v > -80 && v < 60), `${i}_${j}`);
    if (!has.has(`${i + 1},${j}`)) continue;
    const e = await square(i + 1, j);
    for (let k = 0; k < N; k++) assert.ok(Math.abs(h[k * N + N - 2] - e[k * N]) < 1e-3 && Math.abs(h[k * N + N - 1] - e[k * N + 1]) < 1e-3, `${i}_${j} row ${k}`);
  }
});

test('no wave is left standing: where the map has deep water, so have the squares', async () => {
  for (const [i, j] of list.patches.filter((_, k) => k % 12 === 0)) {
    const h = await square(i, j), x0 = map.x0 + i * SIDE, z0 = map.z0 + j * SIDE;
    await map.want(x0 + 128, z0 + 128, 10); await map.want(x0 + 128, z0 + 128, 10);
    for (let v = 4; v < SIDE - 4; v += 3) for (let u = 4; u < SIDE - 4; u += 3) {
      let top = -99;
      for (const a of [-4, -2, 0, 2, 4]) for (const b of [-4, -2, 0, 2, 4]) top = Math.max(top, map.at(x0 + u + a, z0 + v + b));
      if (top < -3) assert.ok(h[(v + 1) * N + u + 1] < -2, `${i}_${j} at ${u}, ${v}: ${h[(v + 1) * N + u + 1]}`);
    }
  }
});

test('a mesh has the same edge at every level, faces up, and gets lighter', async () => {
  const [i, j] = list.patches[Math.floor(list.patches.length / 2)], h = await square(i, j), edges = [], sizes = [];
  for (const off of [0.08, 0.2, 0.5]) {
    const { position: p, normal, index } = buildClose(h, off), edge = new Set();
    for (let k = 0; k < p.length; k += 4) if (p[k] === 0 || p[k] === SIDE / UNIT || p[k + 2] === 0 || p[k + 2] === SIDE / UNIT) edge.add(`${p[k]},${p[k + 1]},${p[k + 2]}`);
    edges.push([...edge].sort().join(' ')); sizes.push(index.length);
    for (let k = 1; k < normal.length; k += 4) assert.ok(normal[k] >= 0);
    let area = 0, folded = 0; // seen from above, the skirts aside, the triangles cover the square once, bar a few folded at a cliff's edge
    for (let t = 0; t < index.length; t += 3) {
      const [a, b, c] = [index[t] * 4, index[t + 1] * 4, index[t + 2] * 4];
      if ([a, b, c].some((q) => p[q] < 0 || p[q + 2] < 0 || p[q] > SIDE / UNIT || p[q + 2] > SIDE / UNIT)) continue;
      const up = ((p[b + 2] - p[a + 2]) * (p[c] - p[a]) - (p[b] - p[a]) * (p[c + 2] - p[a + 2])) / 2;
      area += up * UNIT * UNIT; if (up < 0) folded -= up * UNIT * UNIT;
    }
    assert.ok(Math.abs(area - SIDE * SIDE) < 1 && folded < 65, `${area}, folded ${folded}`);
  }
  assert.ok(edges[0] === edges[1] && edges[1] === edges[2]);
  assert.ok(sizes[0] > 1.4 * sizes[1] && sizes[1] > 1.4 * sizes[2], sizes.join());
});

test('squares take the place of patches near the eye, one or the other, and are let go behind it', async () => {
  const land = new LandMesh(map, null), asked = [];
  let fail = true;
  const maker = { works: true, ask: async ({ url, off }) => { asked.push(url); if (fail) { fail = false; throw new Error('test: one lost on the way'); } const [i, j] = url.match(/(\d+)_(\d+)/).slice(1).map(Number); return buildClose(await square(i, j), off); } };
  const close = new CloseLand({ list, dir: '', tall: () => 1080, group: land.group, maker });
  land.setClose(close);
  const at = async (x, z) => { for (let k = 0; k < 400; k++) { const left = land.update({ x, y: 2, z }, Infinity) + close.wanted.length; if (!left) break; await new Promise((r) => { setTimeout(r, 2); }); } };
  const shown = () => land.group.children.filter((m) => m.visible && m.name === 'close');
  close.fetch = ((was) => function (p, l) { return was.call(this, p, l).then(() => { if (p.close) p.close.after = 0; }); })(close.fetch); // no waiting before trying again
  await at(1130, 850);
  assert.ok(shown().length > 4, `${shown().length} near Peninnis`);
  assert.ok(asked.length > shown().length - 1);
  for (const c of shown()) assert.equal(land.group.children.filter((m) => m.visible && m.position.x === c.position.x && m.position.z === c.position.z).length, 1, 'drawn twice');
  await at(-9000, 9000);
  assert.equal(land.group.children.filter((m) => m.name === 'close').length, 0);
});
