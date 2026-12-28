import test from 'node:test';
import assert from 'node:assert/strict';
import { G, wavenumber, groupSpeed, windSea, swellComponents } from '../src/sea/spectrum.js';
import { coastMap, swellField, shoreField } from '../src/sea/field.js';
import { machine } from '../src/sea/index.js';
import { makeWaves, planWaves, solveSwell } from '../src/sea/waves.js';
import { solveStream, streamLookup, openTide } from '../src/sea/stream.js';
import { GROUND_AREA } from '../src/sea/areas.js';
import { streamGain } from '../src/sea/waves.js';
import { CONDITIONS } from '../src/sea/conditions.js';

test('dispersion: the wavenumber solves w^2 = g k tanh kd from ripples to swell', () => {
  for (const w of [0.4, 0.7, 2, 6]) for (const d of [0.5, 3, 20, 100]) {
    const k = wavenumber(w, d);
    assert.ok(Math.abs((G * k * Math.tanh(k * d)) / (w * w) - 1) < 1e-4, `w ${w} d ${d}`);
  }
});

test('wind sea: 10 m/s grows to the fully developed 2.1 m and no further', () => {
  assert.ok(Math.abs(windSea(10, 5e6).hs - 2.14) < 0.01);
  assert.ok(windSea(10, 5000).hs < 0.5);
});

const area = { x0: -1500, z0: -1500, size: 3000, n: 101 };
const west = [{ w: (2 * Math.PI) / 10, from: 270, amp: 1 }];
const amp = (e, i, j) => Math.hypot(e[(j * 101 + i) * 2], e[(j * 101 + i) * 2 + 1]);

test('swell keeps its height over a flat deep bed', () => {
  const { envs } = swellField({ ground: () => -100, comps: west, hs: 1, area });
  for (const i of [5, 50, 95]) assert.ok(Math.abs(amp(envs[0], i, 50) - 1) < 0.02);
});

test('swell shoals up a beach as linear theory says, then breaks', () => {
  const ground = (x) => -40 + Math.max(0, Math.min(1, (x + 1500) / 3000)) * 41;
  const { envs, broken } = swellField({ ground, comps: west, hs: 1, area });
  const i = 88, d = -ground(-1500 + i * 30), w = west[0].w, k = wavenumber(w, d); // about 3.9 m deep
  const want = Math.sqrt(G / (2 * w) / groupSpeed(w, k, d));
  assert.ok(Math.abs(amp(envs[0], i, 50) - want) < 0.05, `${amp(envs[0], i, 50)} for ${want}`);
  assert.ok(amp(envs[0], 95, 50) < 0.8);
  assert.ok(broken[50 * 101 + 95] > 0);
});

test('an island leaves a lee, and swell bends into it', () => {
  const ground = (x, z) => (Math.hypot(x + 600, z) < 300 ? 5 : -30);
  const { envs } = swellField({ ground, comps: west, hs: 1, area });
  assert.equal(amp(envs[0], 30, 50), 0); // on the island
  const near = amp(envs[0], 45, 50), far = amp(envs[0], 98, 50), open = amp(envs[0], 98, 8);
  assert.ok(near < 0.6 && open > 0.85, `near ${near} open ${open}`);
  assert.ok(far > 0.15);
});

const ground = () => -30;
const waves = (() => {
  const conditions = CONDITIONS.light, plan = planWaves(conditions);
  // Flat bed: the swell's envelopes are its amplitudes everywhere, so skip the solve.
  const n = 512, envs = plan.swell.map((c) => { const e = new Float32Array(n * n * 2); for (let i = 0; i < e.length; i += 2) e[i] = c.amp; return e; });
  return makeWaves({ conditions, plan, ground, field: { envs, broken: new Float32Array(n * n) } });
})();

test('swell stands up against a cliff in deep water, and not against a beach', () => {
  // Land from x = 600 on, 30 m deep right up to it or shelving to it over a kilometre; 14 s swell coming in from the west.
  const at = (ground) => {
    const heights = Float32Array.from({ length: 101 * 101 }, (_, o) => ground(-1500 + (o % 101) * 30)), comps = [{ w: (2 * Math.PI) / 14, from: 270, amp: 1 }];
    const run = (coast) => amp(swellField({ ground, comps, hs: 1, area, coast }).envs[0], 69, 50);
    return run(coastMap({ heights, level: 0, area })) / run(null);
  };
  const cliff = at((x) => (x >= 600 ? 20 : -30)), beach = at((x) => Math.min(20, (x - 600) / 33));
  assert.ok(cliff > 1.4 && cliff <= 1.71, `cliff ${cliff}`); assert.ok(beach < 1.05, `beach ${beach}`);
});

test('surf is white where waves reach the rocks, and not in the lee or out at sea', () => {
  const n = 81, area = { n, size: 1200, x0: 0, z0: 0 }, heights = new Float32Array(n * n).fill(-10);
  for (let j = 38; j < 43; j++) for (let i = 38; i < 43; i++) heights[j * n + i] = 5;
  const s = shoreField({ heights, level: 0, area, hs: (x) => (x < 600 ? 1.8 : 0.1) }), at = (i) => s[(40 * n + i) * 4];
  assert.ok(at(37) > 200 && at(36) > 40 && at(34) < 20, `windward ${at(37)} ${at(36)} ${at(34)}`);
  assert.ok(at(44) < 20 && at(20) === 0, `lee ${at(44)}, open ${at(20)}`);
  // Bubbles carry further than the white band does.
  assert.ok(s[(40 * n + 33) * 4 + 1] > s[(40 * n + 33) * 4], 'reach');
  // A rock that stands between the cells is found from the heights between them.
  const flat = new Float32Array(n * n).fill(-5), rock = (x, z) => (Math.hypot(x - 306, z - 306) < 4 ? 2 : -5), hs = () => 1;
  const near = 20 * n + 20;
  assert.equal(shoreField({ heights: flat, level: 0, area, hs })[near * 4], 0);
  assert.ok(shoreField({ heights: flat, level: 0, area, hs, fine: rock })[near * 4] > 100);
});

test('the water is drawn finest on a strong card and lightest on a phone', () => {
  assert.equal(machine('ANGLE (NVIDIA, NVIDIA GeForce RTX 5090 (0x00002B85) Direct3D11 vs_5_0 ps_5_0, D3D11)', false), 'high');
  assert.equal(machine('ANGLE (Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11)', false), 'mid');
  assert.equal(machine('Adreno (TM) 830', true), 'low');
  assert.equal(machine('ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device), SwiftShader driver)', false), 'low');
});

test('a stream runs unhindered over a flat deep bed, and faster through a gap', () => {
  const A = GROUND_AREA, c = A.size / (A.n - 1), heights = new Float32Array(A.n * A.n).fill(-70), hour = 3, o = openTide(5), W = (2 * Math.PI) / 12.4206;
  const east = o.u[0] * Math.cos(W * hour) + o.u[1] * Math.sin(W * hour);
  let at = streamLookup(solveStream({ heights, range: 5 }).at(hour));
  assert.ok(Math.abs(at(-1000, -1000)[0] - east) < 0.05, `${at(-1000, -1000)[0]} against ${east}`);
  // A wall north to south, 8 km long, with a gap of 300 m in it.
  for (let j = 0; j < A.n; j++) for (let i = 660; i < 672; i++) { const z = A.z0 + j * c; if (Math.abs(z + 1000) < 4000 && Math.abs(z + 1000) > 150) heights[j * A.n + i] = 5; }
  const s = solveStream({ heights, range: 5 }); at = streamLookup(s.at(hour));
  assert.ok(at(A.x0 + 666 * c, -1000)[0] / east > 2, `gap ${at(A.x0 + 666 * c, -1000)[0]}`);
  assert.equal(at(A.x0 + 666 * c, -3000)[0], 0);
});

test('waves grow against a stream and flatten with it', () => {
  assert.equal(streamGain(0), 1);
  assert.ok(streamGain(-0.1) > 1.2 && streamGain(-0.3) === 1.8 && streamGain(0.1) < 0.9);
});

test('height is what sample gives as y', () => {
  for (let i = 0; i < 50; i++) { const x = i * 71 - 900, z = 40 - i * 93, t = i * 3.3; assert.ok(Math.abs(waves.height(x, z, t) - waves.sample(x, z, t).y) < 1e-9); }
});

test('the sampled sea has the height asked for', () => {
  let s = 0, m = 0, n = 0;
  for (let t = 0; t < 1200; t += 1.7) { const y = waves.sample(100, 50, t).y; s += y * y; m += y; n++; }
  const hs = 4 * Math.sqrt(s / n - (m / n) ** 2), want = waves.hs(100, 50).all;
  assert.ok(Math.abs(hs / want - 1) < 0.15, `${hs} for ${want}`);
  assert.ok(waves.hs(100, 50).swell > 0.85 && waves.hs(100, 50).swell < 0.95);
});

test('the slope is the surface\'s own, and the vertical speed its change of height', () => {
  const e = 0.02, a = waves.sample(10, 20, 5), b = waves.sample(10 + e, 20, 5), c = waves.sample(10 - e, 20, 5);
  assert.ok(Math.abs(-a.nx / a.ny - (b.y - c.y) / (2 * e)) < 0.03);
  assert.ok(Math.hypot(a.nx, a.ny, a.nz) - 1 < 1e-9);
});

// Hulls. The gig is about Dolphin's class of size; ferry and ship are round numbers near Scilly's own.
import * as THREE from 'three';
import { createHull } from '../src/sea/hull.js';
const GIG = { length: 9.75, beam: 1.47, draught: 0.33, freeboard: 0.4, mass: 930 };
const FERRY = { length: 14, beam: 4.4, draught: 1.2, freeboard: 1.2, mass: 22000 };
const SHIP = { length: 68, beam: 12, draught: 2.9, freeboard: 4, mass: 1.35e6 };
const flat = { ...waves, level: 0, plan: waves.plan, at(x, z, R, I) { R.fill(0); I.fill(0); return 30; } };
const calm = { waves: flat, ground }, sea = { waves, ground };
const run = (dims, water, seconds, { push = 0, speed = 0, turn = 0, each } = {}) => {
  const h = createHull(dims), F = new THREE.Vector3(), P = new THREE.Vector3();
  h.place(0, 0, 0.4, speed);
  for (let i = 0; i < seconds * 120; i++) {
    const s = Math.sin(h.heading), c = Math.cos(h.heading);
    if (push) h.addForce(F.set(s * push, 0, c * push), h.position);
    if (turn) h.addForce(F.set(c * turn, 0, -s * turn), P.set(h.position.x - s * dims.length / 2, h.position.y, h.position.z - c * dims.length / 2));
    h.step(1 / 120, water, i / 120);
    each?.(h, i / 120);
  }
  return h;
};

test('boats and the drawn sea take the solved water where there is some, and the short waves on top', () => {
  const near = { w: 1, y: 1.5, rise: 0, sx: 0.1, sz: 0, vx: 2, vz: 0 }, c = { ...CONDITIONS.light, wind: { speed: 3, from: 225, hs: 0.2 } }, plan = planWaves(c), deep = () => -20;
  const w = makeWaves({ conditions: c, plan, field: solveSwell(deep, plan, 0), ground: deep });
  const free = w.sample(0, 0, 9).y; w.near = { at: () => near };
  const s = w.sample(0, 0, 9); assert.ok(Math.abs(s.y - w.level - 1.5) < 0.25, `${s.y}`); assert.ok(Math.abs(s.vx - 2) < 0.6 && Math.abs(-s.nx / s.ny - 0.1) < 0.12);
  near.w = 0; assert.ok(Math.abs(w.sample(0, 0, 9).y - free) < 1e-9);
  near.w = 1; near.sx = 0; near.vx = 0;
  const h = run(GIG, { waves: w, ground: () => -20 }, 10); assert.ok(Math.abs(h.position.y - w.level - 1.5) < 0.25, `she floats at ${h.position.y}`);
});

test('hulls float level at their marks', () => {
  for (const d of [GIG, FERRY, SHIP]) {
    const h = run(d, calm, 30);
    assert.ok(Math.abs(h.position.y) < d.draught * 0.05, `${d.length} m: ${h.position.y}`);
    assert.ok(Math.abs(h.pitch) < 0.01 && Math.abs(h.roll) < 0.01);
  }
});

test('a gig makes about 7 knots for 320 N and 6.2 knots for 200 W a rower', () => {
  const v = Math.abs(run(GIG, calm, 60, { push: 320 }).speed) * 1.944;
  assert.ok(v > 6.7 && v < 7.3, `${v} knots`);
  const h = createHull(GIG), u = 6.2 / 1.944, watts = (h.resistance(u) * u) / 0.7 / 6;
  assert.ok(watts > 170 && watts < 230, `${watts} W`);
});

test('in a light sea every hull stays upright and the big ones move less', () => {
  const heave = (d) => { let s = 0, n = 0, m = 0, r = 0; run(d, sea, 60, { each: (h, t) => { if (t > 10) { s += h.position.y ** 2; m += h.position.y; n++; r = Math.max(r, Math.abs(h.roll), Math.abs(h.pitch)); } } }); return [Math.sqrt(s / n - (m / n) ** 2), r]; };
  const g = heave(GIG), f = heave(FERRY), s = heave(SHIP);
  assert.ok(g[0] > 0.12 && g[0] < 0.5 && g[1] < 0.45, `gig ${g}`);
  assert.ok(f[1] < 0.4 && s[1] < 0.12 && s[0] < g[0], `ferry ${f} ship ${s}`);
});

test('a push at the stern turns her, and she stops turning when it stops', () => {
  const h = run(GIG, calm, 12, { push: 250, turn: -120, speed: 3 });
  assert.ok(h.heading - 0.4 > 0.2 || h.heading - 0.4 < -0.2);
  const w = h.yawRate; for (let i = 0; i < 1200; i++) h.step(1 / 120, calm, 0);
  assert.ok(Math.abs(h.yawRate) < Math.abs(w) * 0.3, `${w} ${h.yawRate}`);
});

test('she grounds on a beach instead of sinking through it', () => {
  const beach = { waves: flat, ground: (x, z) => -1 + z * 0.02 };
  const h = createHull(GIG); h.place(0, 0, 0, 3);
  for (let i = 0; i < 120 * 40; i++) h.step(1 / 120, beach, 0);
  assert.ok(h.aground && h.position.z < 60 && Math.hypot(h.velocity.x, h.velocity.z) < 0.2, `${h.position.z}`);
});

test('a wake keeps inside Kelvin\'s wedge and runs a wavelength at a time', async () => {
  const { kelvinMaps, WAKE } = await import('../src/sea/kelvin.js');
  const m = kelvinMaps(), { w, h, length, ahead, half } = WAKE, q = 4, at = (x, y) => m[(q * h + Math.floor((y / half) * h)) * w + Math.floor(((x + ahead) / (length + ahead)) * w)];
  let inside = 0, outside = 0;
  for (let x = 1; x < 5; x += 0.05) for (let y = 0; y < half; y += 0.05) { const e = at(x, y) ** 2; if (y < x * Math.tan((21.5 * Math.PI) / 180) + 0.1) inside += e; else outside += e; }
  assert.ok(outside < inside * 0.03, `${outside} of ${inside}`);
  assert.ok(m.every((v) => Number.isFinite(v)));
  // Along the keel line the waves that follow her straight are one lambda long: the same phase one lambda on.
  let same = 0, half_ = 0;
  for (let x = 2.5; x < 4.5; x += 0.02) { same += at(x, 0.01) * at(x + 1, 0.01); half_ += at(x, 0.01) * at(x + 0.5, 0.01); }
  assert.ok(same > 0 && half_ < 0, `${same} ${half_}`);
});

test('a wake follows anything that moves like a boat, a ship on rails too', async () => {
  const { waveMaking } = await import('../src/sea/hull.js'), h = createHull(GIG);
  assert.equal(h.waveMaking(3), waveMaking(h, 3));
  const f = waveMaking({ length: 68, beam: 12, draught: 3 }, 6);
  assert.ok(f > 100 && f < 1e6, `${f}`);
});

test('the stream among the real islands stays a stream at every height of tide', async () => {
  const { readFileSync } = await import('node:fs'), { Heights } = await import('../src/scilly/heights.js');
  const land = await Heights.load(async (f) => new Response(readFileSync(new URL(`../public/scilly/${f}`, import.meta.url))));
  const A = GROUND_AREA, c = A.size / (A.n - 1), heights = new Float32Array(A.n * A.n);
  for (let j = 0, o = 0; j < A.n; j++) for (let i = 0; i < A.n; i++) heights[o++] = land.at(A.x0 + i * c, A.z0 + j * c);
  for (const level of [-3, -2.25, -1, 0, 0.75, 2.5]) {
    const s = solveStream({ heights, level, range: 5 });
    for (const hour of [0, 3]) { const { u, v } = s.at(hour); let top = 0; for (let i = 0; i < u.length; i++) { const k = Math.hypot(u[i], v[i]); if (!(k <= top)) top = k; } assert.ok(top < 2.3, `${level} m, hour ${hour}: ${top} m/s`); }
  }
});
