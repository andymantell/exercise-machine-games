// Bare rock as what it is, separate blocks of granite with gaps between them, fitted to one square of the 1 m survey (close-build.js).
// Granite splits along joints: two sets that stand up, more or less square to each other, and one that lies with the ground. So a block here is a box with
// worn corners. Each is grown outwards from a point for as long as the survey stays on one plane, which gives a wide slab where the rock is flat and small
// blocks where it is broken, turned the way the steps in the survey run; where the ground drops away beside it, it goes down that far, in courses.
// On the low shore the stones are rounder, and loose ones lie among them. Runs in close-worker.js, and in Node for the tests.
//
// h is a square widened (widen in close-build.js).
// fitBlocks(h, x0, z0) -> { big, small, weed, beds }, or null where no rock shows. Each has { at: Int16Array, look: Uint8Array, tiles }:
//   at    x, z (cm from the square's corner), top y (cm), how far below the top its foot is hidden (cm; less than nothing: lichen has it, however low)        for each block
//   look  half length, half width, half height (3 cm), roundness | turn, lean ahead, lean across, its own number
//   tiles [first, count, x, z, side, low, high], runs of them in one part of the square, biggest first
// For weed and beds: x, z, y, reach (cm) | lean ahead, lean across (as above, along x and z), kind, its own number. Kinds from CAST are thrown up on sand; from LINE, only
// where ground.js draws a strand line, and then the first two are strand()'s: stones.js works out where. BED is for the beds of weed in the shallows: long
// fronds that lie along the top of the water once it is shallow enough. MAT is green weed, thick over stones and sand.
// beds: a byte for every 4 m of the square, row by row, 1 where the map of kinds has weed on sand (weedy) 2 where it has shingle and 3 where it has rock, or nothing.
// loose: the stones by themselves on the shore that rocks.py laid, x, z and radius (cm) each, or nothing.
import { ROUND as SPARE, SIDE, smooth, strand } from './close-build.js';
import SHORES from './shores.js';

const N = SIDE + 2 * SPARE, TAU = Math.PI * 2;
const MID = SPARE - 0.5, ROUND_CARN = SPARE - 4; // cells: a carn any wider might not be seen whole by both the squares it lies in
export const WEED = 0.55; // m above mean sea level: about where the wracks give out on a sheltered shore here
export const CAST = 200, MAT = 220, LINE = 230, BED = 250;
const LEAN = 1.2; // the steepest lean, as a rise over run, that 127 stands for

const chance = (seed) => { let a = seed | 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// What photographs have on a shore (shores.js), by the metre: 0 nothing known, 1 clean sand, 2 a mat of green weed, 3 low stones and wrack.
const within = (ring, x, z) => { let on = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [c, d] = ring[j]; if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) on = !on; } return on; };
function known(x0, z0) {
  const here = SHORES.filter((s) => s.clear.some(([x, z]) => x > x0 - 60 && x < x0 + SIDE + 60 && z > z0 - 60 && z < z0 + SIDE + 60));
  const box = here.map((s) => { const p = [...s.clear, ...s.mat, ...s.strewn], x = p.map((q) => q[0]), z = p.map((q) => q[1]); return [Math.min(...x) - x0, Math.max(...x) - x0, Math.min(...z) - z0, Math.max(...z) - z0]; });
  return { here, zone: (x, z) => { for (let i = 0; i < here.length; i++) { const s = here[i], b = box[i]; if (x < b[0] || x > b[1] || z < b[2] || z > b[3]) continue; if (within(s.mat, x + x0, z + z0)) return 2; if (within(s.strewn, x + x0, z + z0)) return 3; if (within(s.clear, x + x0, z + z0)) return 1; } return 0; } };
}

// The way the steps run, as an angle a quarter turn covers: the mean over some 25 m of the slopes' directions, the steep ones counting most.
function grain(h, stony) {
  const c = new Float32Array(N * N), s = new Float32Array(N * N), t = new Float32Array(N * N);
  for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) {
    const k = j * N + i; if (!stony[k]) continue;
    const gx = h[k + 1] - h[k - 1], gz = h[k + N] - h[k - N], a = 4 * Math.atan2(gz, gx), w = Math.min(4, gx * gx + gz * gz); c[k] = w * Math.cos(a); s[k] = w * Math.sin(a);
  }
  const blur = (a, R) => {
    for (const [step, line] of [[1, N], [N, 1]]) for (let l = 0; l < N; l++) {
      let sum = 0; for (let i = 0; i < R; i++) sum += a[l * line + i * step];
      for (let i = 0; i < N; i++) { if (i + R < N) sum += a[l * line + (i + R) * step]; if (i - R - 1 >= 0) sum -= a[l * line + (i - R - 1) * step]; t[i] = sum; }
      for (let i = 0; i < N; i++) a[l * line + i * step] = t[i];
    }
  };
  for (const a of [c, s]) { blur(a, 9); blur(a, 6); }
  return (k) => Math.atan2(s[k], c[k]) / 4;
}

// A bank of big stones tipped along a road: the survey sees a steep, rough slope and takes it for rock. Where many of the big stones laid by
// themselves lie close together, there is no rock to fit: the stones are the bank. Which cells are so, or nothing.
function heaps(loose) {
  const n = new Uint8Array(N * N); let some = false;
  for (let k = 0; k < (loose?.length ?? 0); k += 3) { if (loose[k + 2] < 40) continue; const i = Math.floor(loose[k] / 100) + SPARE, j = Math.floor(loose[k + 1] / 100) + SPARE; for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) if (i + a >= 0 && j + b >= 0 && i + a < N && j + b < N && a * a + b * b < 11) n[(j + b) * N + i + a]++; }
  const on = new Uint8Array(N * N), inside = (i) => clamp(i, SPARE + 1, N - SPARE - 2); // the stones of the squares round about are not known here: their edge goes on as this one's
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (n[inside(j) * N + inside(i)] >= 9) { on[j * N + i] = 1; some = true; }
  return some && on;
}

export function fitBlocks(h, x0, z0, beds = null, loose = null) {
  let stony = h.stony; const kindAt = (x, z) => (beds && x >= 0 && z >= 0 && x < SIDE && z < SIDE ? beds[(z >> 2) * (SIDE >> 2) + (x >> 2)] : 0), inBed = (x, z) => (kindAt(x, z) & 1) === 1; // where the survey has no rock to go by in rock that is dark from space, it is weedy stones too if (!stony.some((v) => v) && !beds?.some((v) => v === 1 || v === 2) && !loose?.length) return null;
  const heaped = heaps(loose); if (heaped) h = Object.assign(new Float32Array(h), { stony: stony.map((v, k) => (heaped[k] ? 0 : v)) }), stony = h.stony;
  const rnd = chance(Math.imul(x0, 7919) ^ Math.imul(z0, 104729)), way = grain(h, stony);
  const S = 2, M = SIDE * S, taken = new Uint8Array(M * M); // half-metre cells already under a block
  const at = (x, z) => { const u = clamp(x + MID, 0, N - 1.001), v = clamp(z + MID, 0, N - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * N + i; return (h[k] * (1 - a) + h[k + 1] * a) * (1 - b) + (h[k + N] * (1 - a) + h[k + N + 1] * a) * b; };
  const cell = (x, z) => clamp(Math.floor(z + SPARE), 0, N - 1) * N + clamp(Math.floor(x + SPARE), 0, N - 1);
  const rock = (x, z) => stony[cell(x, z)];
  const isTaken = (x, z) => (x < 0 || z < 0 || x >= SIDE || z >= SIDE ? 1 : taken[((z * S) | 0) * M + ((x * S) | 0)]);
  const out = [], weed = [], fronds = [], { here, zone } = known(x0, z0);
  const emit = (cx, cz, y1, a, b, foot, turn, gx, gz, round, least) => { // a block, and more under it down to its foot, none much taller than it is wide
    const wide = Math.min(a, b); let top = y1, left = Math.max(0, y1 - foot) + 0.35, k = 0;
    while (left > 0 && k < 5) {
      const tall = k === 4 ? Math.min(left, 6) : clamp(left > Math.max(wide * 2.2, least) ? Math.max(least, wide * (0.75 + 0.9 * rnd())) : left, 0.35, 6), hh = Math.max(0.5, Math.min(tall, left + 0.2)) / 2, j = k ? 0.16 * wide : 0, more = 1 + (k ? (rnd() - 0.35) * 0.22 : 0);
      out.push({ x: cx + (rnd() - 0.5) * 2 * j, z: cz + (rnd() - 0.5) * 2 * j, y: top, a: a * more, b: b * more, h: hh, turn: turn + (k ? (rnd() - 0.5) * 0.2 : 0), gx: gx + (rnd() - 0.5) * 0.1, gz: gz + (rnd() - 0.5) * 0.1, round, foot: Math.max(0, top - foot), id: (rnd() * 256) | 0 });
      top -= hh * 2 - 0.05; left -= hh * 2; k++;
    }
  };
  // Crags and carns: where the rock stands up steeply the survey's metres are too coarse to follow, so big blocks are stacked, the highest first, each set at
  // the height the rock has under most of it (a bank of earth behind a stone does not make a crag of it). What sticks out over a lower neighbour makes the ledges and overhangs.
  const crag = new Uint8Array(N * N), tops = [];
  for (let j = 2; j < N - 2; j++) for (let i = 2; i < N - 2; i++) { const k = j * N + i; if (!stony[k] || h[k] <= 0.8) continue; let lo = Infinity, hi = -Infinity; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const n = k + b * N + a, y = h[n]; if (y < lo) lo = y; if (y > hi && stony[n]) hi = y; } if (hi - lo > 1.9) { crag[k] = 1; tops.push(k); } }
  tops.sort((p, q) => h[q] - h[p]);
  // Great single boulders on the shore: a knob that drops away on every side and is no longer one way than twice the other is one stone, not courses.
  for (const k of tops) {
    const i = k % N, j = (k / N) | 0, y = h[k]; if (i < 8 || j < 8 || i >= N - 8 || j >= N - 8 || y > 11) continue;
    let peak = true; for (let b = -3; b <= 3 && peak; b++) for (let a = -3; a <= 3; a++) { const n = k + b * N + a; if (h[n] > y || (h[n] === y && n < k)) { peak = false; break; } }
    if (!peak) continue;
    const ring = []; for (let q = 0; q < 24; q++) ring.push(h[Math.round(j + 5.5 * Math.sin((q / 24) * TAU)) * N + Math.round(i + 5.5 * Math.cos((q / 24) * TAU))]); ring.sort((p, q) => p - q);
    const base = ring[12], tall = y - base; if (tall < 2 || tall > 7 || base > 6 || ring[21] > base + 0.55 * tall) continue;
    const cells = [k], seen = new Set(cells); let far = false, mx = 0, mz = 0, xx = 0, zz = 0, xz = 0;
    for (let q = 0; q < cells.length; q++) for (const d of [1, -1, N, -N]) { const n = cells[q] + d; if (seen.has(n) || h[n] < base + 0.42 * tall) continue; seen.add(n); if (Math.hypot((n % N) - i, ((n / N) | 0) - j) > 5) { far = true; continue; } cells.push(n); }
    const n = cells.length; if (far || n < 5) continue;
    for (const c of cells) { mx += (c % N) / n; mz += ((c / N) | 0) / n; } for (const c of cells) { const p = (c % N) - mx, q = ((c / N) | 0) - mz; xx += (p * p) / n; zz += (q * q) / n; xz += (p * q) / n; }
    const turn = 0.5 * Math.atan2(2 * xz, xx - zz), half = Math.hypot((xx - zz) / 2, xz), a = 2 * Math.sqrt((xx + zz) / 2 + half + 0.08), b = 2 * Math.sqrt(Math.max(0, (xx + zz) / 2 - half) + 0.08); if (a > 2.1 * b || tall > 3.2 * b) continue;
    const x = mx - MID, z = mz - MID, rnd = chance(Math.imul(x0 + i, 7919) ^ Math.imul(z0 + j, 104729)), foot = tall + 0.6;
    if (i >= SPARE && i < N - SPARE && j >= SPARE && j < N - SPARE) out.push({ x, z, y: y + 0.1, a: a + 0.15, b: b + 0.15, h: foot / 2, turn, gx: (rnd() - 0.5) * 0.16, gz: (rnd() - 0.5) * 0.16, round: 1, foot, id: (rnd() * 256) | 0, whole: true });
    for (let q = -b; q <= b; q += 0.4) for (let p = -a; p <= a; p += 0.4) { if ((p / a) ** 2 + (q / b) ** 2 > 1) continue; const c = Math.cos(turn), s = Math.sin(turn), u = x + c * p - s * q, v = z + s * p + c * q; if (u >= 0 && v >= 0 && u < SIDE && v < SIDE) taken[((v * S) | 0) * M + ((u * S) | 0)] = 1; }
  }
  // How much of the ground round about is rock: a carn standing by itself in turf is a few great rounded masses, a cliff is split up small.
  const alone = (i, j) => { let on = 0, n = 0; for (let b = -8; b <= 8; b += 2) for (let a = -8; a <= 8; a += 2) if (a * a + b * b < 70) { n++; on += stony[clamp(j + b, 0, N - 1) * N + clamp(i + a, 0, N - 1)]; } return clamp((0.62 - on / n) / 0.25, 0, 1); };
  // A carn that stands by itself is one mass split into courses, each course into a few great pillows: whatever the survey has above a course's middle is in it.
  const been = new Uint8Array(N * N);
  for (const first of tops) {
    if (been[first] || alone(first % N, (first / N) | 0) * clamp((h[first] - 3) / 3, 0, 1) < 0.35) continue;
    const cells = [first]; been[first] = 1; let k = first, base = h[first], i0 = N, i1 = 0, j0 = N, j1 = 0;
    for (let q = 0; q < cells.length; q++) for (const d of [1, -1, N, -N, N + 1, N - 1, 1 - N, -1 - N]) { const n = cells[q] + d, i = n % N; if (n < 0 || n >= N * N || i < 1 || i > N - 2) continue; if (!stony[n]) base = Math.min(base, h[n]); if (been[n] || !stony[n]) continue; been[n] = 1; cells.push(n); i0 = Math.min(i0, i); i1 = Math.max(i1, i); j0 = Math.min(j0, (n / N) | 0); j1 = Math.max(j1, (n / N) | 0); base = Math.min(base, h[n]); if (h[n] > h[k] || (h[n] === h[k] && n < k)) k = n; }
    if (cells.length < 9 || cells.length > 900 || i1 - i0 > ROUND_CARN || j1 - j0 > ROUND_CARN) continue;
    const own = k % N >= SPARE && k % N < N - SPARE && k >= N * SPARE && k < N * (N - SPARE), rnd = chance(Math.imul(x0 + (k % N), 7919) ^ Math.imul(z0 + ((k / N) | 0), 104729)); // the square that has its top, k, builds all of it
    const turn = way(k) + (rnd() - 0.5) * 0.3, c = Math.cos(turn), s = Math.sin(turn), mx = (k % N) - MID, mz = ((k / N) | 0) - MID, spots = [];
    for (const n of cells) for (const [p, q] of [[0, 0], [0.5, 0], [0, 0.5], [0.5, 0.5]]) { const x = (n % N) - MID - 0.25 + p, z = ((n / N) | 0) - MID - 0.25 + q, dx = x - mx, dz = z - mz; spots.push([c * dx + s * dz, c * dz - s * dx, at(x, z)]); }
    const wide = Math.sqrt(cells.length), su = clamp(wide * 0.7, 2, 6), sv = clamp(wide * 0.5, 1.6, 4); let top = h[k] + 0.1;
    const tilt = [(rnd() - 0.5) * 0.2, (rnd() - 0.5) * 0.2];
    for (let deep = 0; own && top > base - 0.5 && deep < 16; deep++) {
      const thick = Math.min(top - base + 0.9, 0.6 + (deep ? 2.4 * rnd() * rnd() : 1.6) * clamp(wide / 8, 0.5, 1.3)), ou = rnd() * su, ov = rnd() * sv, parts = new Map(), seeds = new Map();
      // Joints run any way: each bit of the course goes to the nearest of some scattered points, and each such patch is one stone, turned as the patch lies.
      const seed = (i, j) => { const key = i * 1000 + j; let q = seeds.get(key); if (!q) { const r = chance(Math.imul(key + 7, 65537) ^ (k + deep * 911)); seeds.set(key, q = [(i + 0.5 + (r() - 0.5) * 0.95) * su, (j + 0.5 + (r() - 0.5) * 0.95) * sv]); } return q; };
      for (const [u, v, y] of spots) {
        if (y < top - thick * 0.6) continue; const U = u + ou, V = v + ov, i = Math.floor(U / su), j = Math.floor(V / sv); let near = Infinity, key = 0;
        for (let b = j - 1; b <= j + 1; b++) for (let a = i - 1; a <= i + 1; a++) { const [p, q] = seed(a, b), d = (U - p) ** 2 + (V - q) ** 2; if (d < near) { near = d; key = a * 1000 + b; } }
        let p = parts.get(key); if (!p) parts.set(key, p = { at: [], buried: 0, y: 0, hi: -99 }); p.at.push([u, v]); p.y += Math.min(top, y); p.hi = Math.max(p.hi, Math.min(top, y)); if (y > top + 1.2) p.buried++;
      }
      for (const p of parts.values()) {
        const n = p.at.length; if (n < 5 || p.buried === n) continue; // the core shows where there is too little for a block
        let mu = 0, mv = 0, uu = 0, vv = 0, uv = 0; for (const [u, v] of p.at) { mu += u / n; mv += v / n; } for (const [u, v] of p.at) { uu += (u - mu) ** 2; vv += (v - mv) ** 2; uv += (u - mu) * (v - mv); }
        const own = 0.5 * Math.atan2(2 * uv, uu - vv), e = Math.cos(own), f = Math.sin(own); let a0 = 0, a1 = 0, b0 = 0, b1 = 0; for (const [u, v] of p.at) { const s = e * (u - mu) + f * (v - mv), t = e * (v - mv) - f * (u - mu); a0 = Math.min(a0, s); a1 = Math.max(a1, s); b0 = Math.min(b0, t); b1 = Math.max(b1, t); }
        let a = (a1 - a0) / 2 + 0.4, b = (b1 - b0) / 2 + 0.4, u = mu + e * (a0 + a1) / 2 - f * (b0 + b1) / 2, v = mv + f * (a0 + a1) / 2 + e * (b0 + b1) / 2, x = mx + c * u - s * v, z = mz + s * u + c * v;
        for (let i = 0; here.length && i < 9; i++) { // a stone as long as a bent line of rock would lie out over ground that photographs show clear: it draws in on the rock it stands for
          const A = Math.cos(turn + own), B = Math.sin(turn + own); let over = zone(x, z) === 1; for (let q = 0; q < 12 && !over; q++) { const g = a * 0.85 * Math.cos(q / 12 * TAU), w = b * 0.85 * Math.sin(q / 12 * TAU); over = zone(x + A * g - B * w, z + B * g + A * w) === 1; }
          if (!over) break; a = Math.max(0.5, a * 0.75); b = Math.max(0.5, b * 0.75); u += (mu - u) * 0.4; v += (mv - v) * 0.4; x = mx + c * u - s * v; z = mz + s * u + c * v;
        }
        const y = Math.max(p.y / n + 0.1, top - thick * 0.45, p.hi - 0.15) + (rnd() - 0.5) * 0.3;
        out.push({ x, z, y, a, b, h: Math.max(0.35, (thick + 0.35 - (top - y)) / 2), turn: turn + own, gx: tilt[0] + (rnd() - 0.5) * 0.3, gz: tilt[1] + (rnd() - 0.5) * 0.3, round: 0.5 + 0.49 * rnd(), foot: Math.max(0, y - base), id: (rnd() * 256) | 0, whole: true });
      }
      top -= thick;
    }
    for (const n of cells) { const i = (n % N) - SPARE, j = ((n / N) | 0) - SPARE; if (i < 0 || j < 0 || i >= SIDE || j >= SIDE) continue; for (let q = 0; q < S * S; q++) taken[(j * S + ((q / S) | 0)) * M + i * S + (q % S)] = 1; }
  }
  // Whether the ground runs on, gently, past the edges of a block laid there: the mean height of what is under it against that of the ring round it, which a slope does not change.
  const level = (x, z, a, b, c, s) => {
    let on = 0, n = 0, by = 0, lo = Infinity, hi = -Infinity; const y = (p, q) => at(x + c * p - s * q, z + s * p + c * q);
    for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { on += y((i / 3.5) * a, (j / 3.5) * b); n++; }
    for (let i = 0; i < 16; i++) { const w = (i / 16) * TAU, v = y(Math.cos(w) * (a * 1.15 + 0.8), Math.sin(w) * (b * 1.15 + 0.8)); by += v; lo = Math.min(lo, v); hi = Math.max(hi, v); }
    return on / n - by / 16 < 0.25 && hi - lo < 0.5 * 2 * (a + 1);
  };
  for (const k of tops) {
    const x = (k % N) - SPARE + rnd(), z = ((k / N) | 0) - SPARE + rnd(), r1 = rnd(), r2 = rnd(), sea = clamp((6 - h[k]) / 4, 0, 1), carn = alone(k % N, (k / N) | 0) * (1 - sea); if (x < 0 || z < 0 || x >= SIDE || z >= SIDE || isTaken(x, z)) continue;
    let gx = (at(x + 2.5, z) - at(x - 2.5, z)) / 5, gz = (at(x, z + 2.5) - at(x, z - 2.5)) / 5; const g = Math.hypot(gx, gz), m = Math.min(g, r2 < 0.4 ? 0.12 : 0.2 + 0.35 * r2) / Math.max(g, 1e-6) * (1 - 0.6 * carn); gx *= m; gz *= m;
    const turn = way(k) + (rnd() - 0.5) * 0.75 + 0.5 * Math.sin(x * 0.11 + z * 0.07) * Math.sin(z * 0.13 - x * 0.05), c = Math.cos(turn), s = Math.sin(turn), y0 = at(x, z);
    for (const size of [1, 0.62, 0.4]) {
      const a = (1.4 + 4.4 * r1 * r1 * r1 + 1.6 * carn * (0.5 + r1)) * size, b = a * (0.45 + 0.45 * r2 + 0.1 * carn);
      // slid towards the higher rock, so that it does not hang out over its lower edge by more than a little
      let best = null; for (const [p, q] of [[0, 0], [0.6, 0], [-0.6, 0], [0, 0.6], [0, -0.6], [0.55, 0.55], [-0.55, 0.55], [0.55, -0.55], [-0.55, -0.55]]) {
        const cx = x + c * a * p - s * b * q, cz = z + s * a * p + c * b * q; let on = 0, free = 0, kept = 0; const ys = [];
        for (let u = -2; u <= 2; u++) for (let v = -2; v <= 2; v++) { const px = cx + (c * a * u - s * b * v) * 0.42, pz = cz + (s * a * u + c * b * v) * 0.42, y = at(px, pz) - gx * (px - cx) - gz * (pz - cz); if (rock(px, pz)) on++; if (!isTaken(px, pz)) free++; if (here.length && zone(px, pz) === 1) kept++; ys.push(y); }
        ys.sort((e, f) => f - e); const top = ys[7], over = ys.filter((y) => top - y > 1.1).length; const good = free + on * 0.5 - over * 1.3 - Math.max(0, ys[0] - top - 0.5) * 6 - kept * 4; // kept: ground that photographs show clear
        if (!best || good > best.good) best = { good, cx, cz, top, over, free, on };
      }
      if (best.good < 13 || best.free < (size > 0.5 ? 9 : 11)) { if (size > 0.5) continue; break; } // they may run into each other, as one rock with joints in it; what is left shows the core
      const { cx, cz, top } = best; let foot = Infinity;
      if (top < 4.5 && a > 1.3 && level(cx, cz, a, b, c, s)) continue; // a bed of stones by a boulder: too big for one of them
      for (let i = 0; i < 12; i++) { const w = (i / 12) * TAU, e = Math.cos(w) * (a + 0.7), f = Math.sin(w) * (b + 0.7); foot = Math.min(foot, at(cx + c * e - s * f, cz + s * e + c * f)); }
      const up = (1 - sea) * Math.min(1, b); emit(cx, cz, top + (rnd() - 0.45) * 0.7 * up, a, b, Math.max(foot, top - 7), turn, gx + (rnd() - 0.5) * 0.35 * up, gz + (rnd() - 0.5) * 0.35 * up, (sea > 0.3 ? 0.12 : 0.2) + 0.25 * rnd() + carn * (0.25 + 0.2 * rnd()), 1.2 + 2.4 * rnd() * rnd() + 0.5 * carn);
      for (let p = -a * 0.93; p < a * 0.93; p += 0.4) for (let q = -b * 0.93; q < b * 0.93; q += 0.4) { const px = cx + c * p - s * q, pz = cz + s * p + c * q; if (px >= 0 && pz >= 0 && px < SIDE && pz < SIDE && at(px, pz) > top - 1.5) taken[((pz * S) | 0) * M + ((px * S) | 0)] = 1; }
      break;
    }
  }
  const PASSES = [[3.1, 5.2, 0.5, 0.16], [1.6, 2.3, 0.4, 0.17], [0.8, 1.1, 0.25, 0.3], [0.55, 0.55, 0.2, 9]]; // m between seeds, most half length, a step, how far off the plane

  for (const [gap, most, step, off] of PASSES) for (let v = 0; v < SIDE; v += gap) for (let u = 0; u < SIDE; u += gap) {
    const x = u + rnd() * gap, z = v + rnd() * gap, r1 = rnd(), r2 = rnd();
    if (x >= SIDE || z >= SIDE || !rock(x, z) || isTaken(x, z)) continue;
    const y = at(x, z); if (y < -1.95 || (gap < 3 && crag[cell(x, z)] && rnd() < 0.75)) continue;
    const low = clamp((3.2 - y) / 2.5, 0, 1); // 1 on the shore that tides cover
    let gx = (at(x + 1.2, z) - at(x - 1.2, z)) / 2.4, gz = (at(x, z + 1.2) - at(x, z - 1.2)) / 2.4; const g = Math.hypot(gx, gz);
    const face = clamp((g - 1.0) / 0.7, 0, 1), k = (Math.min(g, 0.9) / Math.max(g, 1e-6)) * (1 - 0.75 * face); gx *= k; gz *= k; // a steep slope is steps, not one leaning slab
    const turn = way(cell(x, z)) + (rnd() - 0.5) * (0.8 + 0.9 * low), c = Math.cos(turn), s = Math.sin(turn);
    const biggest = most * (0.45 + 0.55 * r2) * (1 - 0.55 * low * clamp(1.4 - 3 * g, 0, 1)), tol = off + 0.12 * face, half = Math.min(step, 0.3);
    const e = [half, half, half, half], grow = [true, true, true, true]; // ahead, behind, right, left
    const fits = (q) => { // one more step on side q
      const far = e[q] + step, along = q < 2, a0 = along ? -e[3] : -e[1], a1 = along ? e[2] : e[0], n = Math.max(1, Math.ceil((a1 - a0) / 0.6)); let bad = 0;
      for (let i = 0; i <= n; i++) {
        const w = a0 + ((a1 - a0) * i) / n, o = q % 2 ? -far : far, a = along ? o : w, b = along ? w : o, px = x + c * a - s * b, pz = z + s * a + c * b;
        if (!rock(px, pz) || isTaken(px, pz)) { bad++; continue; }
        if (Math.abs(at(px, pz) - y - gx * (px - x) - gz * (pz - z)) > tol) return false;
      }
      return bad <= n * 0.25;
    };
    for (let any = true; any;) { any = false; for (let q = 0; q < 4; q++) {
      if (!grow[q]) continue;
      const long = e[q ^ 1] + e[q] + step, across = q < 2 ? e[2] + e[3] : e[0] + e[1];
      if (long > biggest * 2 || !fits(q)) { grow[q] = false; continue; }
      if (long > across * 2.4) continue; // wait for the other side
      e[q] += step; any = true;
    } }
    const a = (e[0] + e[1]) / 2, b = (e[2] + e[3]) / 2, ma = (e[0] - e[1]) / 2, mb = (e[2] - e[3]) / 2, cx = x + c * ma - s * mb, cz = z + s * ma + c * mb;
    // Low down, a wide even slope is more often a bed of stones in sand than one rock: the survey is smooth over real slabs, and they stand out of what is round them.
    if (low > 0.4 && g < 0.5 && Math.max(a, b) > 1.2) {
      let sum = 0, n = 0, flush = 0, m = 0; const off = (p, q) => { const px = cx + c * p - s * q, pz = cz + s * p + c * q; return at(px, pz) - y - gx * (px - x) - gz * (pz - z); }, all = [];
      for (let p = -a + 0.5; p <= a - 0.4; p += 1) for (let q = -b + 0.5; q <= b - 0.4; q += 1) { const d = off(p, q); all.push(d); sum += d; n++; }
      const mean = sum / n, rough = Math.sqrt(all.reduce((t, d) => t + (d - mean) ** 2, 0) / n);
      for (let i = 0; i < 16; i++) { const w = (i / 16) * TAU, t = 1 / Math.max(Math.abs(Math.cos(w)), Math.abs(Math.sin(w))); m++; if (off(Math.cos(w) * t * (a + 1), Math.sin(w) * t * (b + 1)) - mean > -0.12) flush++; }
      if (rough > 0.06 || flush > m * 0.7) continue;
    }
    let sum = 0, n = 0, foot = Infinity;
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
      const p = (i / 2) * a, q = (j / 2) * b, px = cx + c * p - s * q, pz = cz + s * p + c * q;
      if (Math.abs(i) < 2 && Math.abs(j) < 2) { sum += at(px, pz) - gx * (px - cx) - gz * (pz - cz); n++; }
      if (Math.abs(i) === 2 || Math.abs(j) === 2) { const m = 0.65 / Math.hypot(p, q) + 1; foot = Math.min(foot, at(cx + (px - cx) * m, cz + (pz - cz) * m)); }
    }
    for (let p = -a + 0.2; p < a; p += 0.4) for (let q = -b + 0.2; q < b; q += 0.4) { const px = cx + c * p - s * q, pz = cz + s * p + c * q; if (px >= 0 && pz >= 0 && px < SIDE && pz < SIDE) taken[((pz * S) | 0) * M + ((px * S) | 0)] = 1; }
    const wide = Math.min(a, b), y1 = sum / n + 0.03 + (r1 - 0.5) * 0.24 * Math.min(1, wide);
    const round = clamp(low > 0.4 && g < 0.7 ? 0.6 + 0.45 * rnd() - 0.1 * Math.min(2, wide) : face > 0.3 ? 0.15 + 0.25 * rnd() : 0.25 + 0.4 * rnd(), 0.05, 0.99);
    emit(cx, cz, y1, a, b, foot, turn, gx, gz, round, 0.6);
  }
  // Loose stones on the shore, in the hollows and over the edge of the rock.
  const flat = (x, z) => Math.hypot(at(x + 1, z) - at(x - 1, z), at(x, z + 1) - at(x, z - 1)) / 2;
  for (let v = 0; v < SIDE; v += 1.25) for (let u = 0; u < SIDE; u += 1.25) {
    const x = Math.min(SIDE - 0.01, u + rnd() * 1.25), z = Math.min(SIDE - 0.01, v + rnd() * 1.25), p = rnd(), q = rnd(), t = rnd();
    let near = rock(x, z) ? 1 : 0; if (!near && (rock(x + 2, z) || rock(x - 2, z) || rock(x, z + 2) || rock(x, z - 2))) near = 0.4; if (!near && (rock(x + 5, z) || rock(x - 5, z) || rock(x, z + 5) || rock(x, z - 5))) near = 0.08;
    // A bed grows on cobbles in the sand, more where the survey finds the ground uneven.
    const cobble = near < 0.4 && inBed(x, z); if (cobble) { const k = cell(x, z); let sum = 0; for (const d of [1, -1, N, -N]) sum += Math.abs(h[k + d] + h[k - d] - 2 * h[k]); near = Math.max(near, clamp(sum * 1.6 + 0.35 * Math.sin(x * 0.19 + 1.7 * Math.sin(z * 0.13)) * Math.sin(z * 0.16 + 1.1 * Math.sin(x * 0.09)), kindAt(x, z) === 3 ? 0.3 : 0.03, 0.6)); }
    if (p > near || (here.length && zone(x, z))) continue;
    const y = at(x, z); if (y < -1.9 || y > 3.4 || flat(x, z) > 0.5) continue;
    const r = cobble ? 0.09 + 0.24 * q * q + 0.06 * t : 0.13 + 0.42 * q * q * q + 0.1 * t, flatter = 0.5 + 0.35 * rnd();
    out.push({ x, z, y: y + r * flatter * (near === 1 ? 1.1 : 0.9), a: r * (1 + 0.6 * rnd()), b: r, h: r * flatter, turn: rnd() * TAU, gx: (rnd() - 0.5) * 0.5, gz: (rnd() - 0.5) * 0.5, round: 0.65 + 0.34 * rnd(), foot: r, id: (rnd() * 256) | 0 });
  }
  for (let k = 0; k < (loose?.length ?? 0); k += 3) {
    const x = loose[k] / 100, z = loose[k + 1] / 100, r = loose[k + 2] / 100, tip = heaped && heaped[cell(x, z)] && flat(x, z) > 0.3, flatter = tip ? 0.6 + 0.35 * rnd() : 0.55 + 0.25 * rnd(); if (rock(x, z) || isTaken(x, z) || zone(x, z)) continue;
    const lie = tip ? 1.1 : 0.4; // tipped: broken stones, any way up, and not worn round
    out.push({ x, z, y: at(x, z) + r * flatter * (tip ? 1.35 * rnd() + 0.5 : 1.2), a: r * (1 + (tip ? 0.55 : 0.35) * rnd()), b: r * (0.8 + 0.2 * rnd()), h: r * flatter, turn: rnd() * TAU, gx: (rnd() - 0.5) * lie, gz: (rnd() - 0.5) * lie, round: tip ? 0.05 + 0.27 * rnd() : 0.55 + 0.4 * rnd(), foot: r, id: (rnd() * 256) | 0 });
  }
  // Shingle: cobbles side by side, a hand to a couple of feet long, bigger in some places than in others.
  if (beds?.some((v) => v === 2)) for (let v = 0; v < SIDE; v += 0.5) for (let u = 0; u < SIDE; u += 0.5) {
    const x = Math.min(SIDE - 0.01, u + rnd() * 0.5), z = Math.min(SIDE - 0.01, v + rnd() * 0.5), q = rnd(), t = rnd(), edge = 3 * (Math.sin(x * 0.7 + 2 * Math.sin(z * 0.31)) + Math.sin(z * 0.9 + 2 * Math.sin(x * 0.23)));
    if (kindAt(clamp(x + edge * 0.5, 0, SIDE - 0.1), clamp(z - edge * 0.5, 0, SIDE - 0.1)) !== 2 || rock(x, z) || isTaken(x, z) || zone(x, z)) continue; const y = at(x, z); if (y < -1.9 || y > 6 || (flat(x, z) > 0.7 && !heaped?.[cell(x, z)])) continue;
    const coarse = 0.5 + 0.5 * Math.sin(x * 0.11 + 1.9 * Math.sin(z * 0.07 + x0)) * Math.sin(z * 0.09 + 1.6 * Math.sin(x * 0.05 + z0)), r = (0.1 + 0.07 * t + 0.2 * q ** 4) * (0.75 + 0.9 * coarse), flatter = 0.45 + 0.35 * rnd();
    out.push({ x, z, y: y + r * flatter * 1.15, a: r * (1.1 + 0.6 * rnd()), b: r, h: r * flatter, turn: rnd() * TAU, gx: (rnd() - 0.5) * 0.6, gz: (rnd() - 0.5) * 0.6, round: 0.7 + 0.29 * rnd(), foot: r, id: (rnd() * 256) | 0 });
  }
  // What photographs have there.
  const lay = (x, z, y, r, kind) => weed.push({ x, z, y, r, gx: clamp(at(x + 0.5, z) - at(x - 0.5, z), -0.4, 0.4), gz: clamp(at(x, z + 0.5) - at(x, z - 0.5), -0.4, 0.4), kind, id: (rnd() * 256) | 0 });
  for (const s of here) {
    for (const [x, z, a, b, half, turn, grown, round = 0.6] of s.stones) {
      // Set in the ground as it is round the stone (the survey has the stone's own hump), and deeper on a slope, or its lower side would hang in the air.
      let y = 0, low = Infinity; for (let i = 0; i < 8; i++) { const g = at(x - x0 + (a + 0.7) * Math.cos(i * TAU / 8), z - z0 + (a + 0.7) * Math.sin(i * TAU / 8)); y += g / 8; low = Math.min(low, g); }
      y = Math.min(y, at(x - x0, z - z0)); y -= Math.min(half * 0.6, 0.4 * Math.max(0, y - low));
      const w = rnd(), v = rnd(); out.push({ x: x - x0, z: z - z0, y: y + half * 1.3, a, b, h: half, turn, gx: (w - 0.5) * 0.3, gz: (v - 0.5) * 0.3, round, foot: half * 1.3 * (grown ? -1 : 1), id: (rnd() * 256) | 0 });
    }
    for (const [x1, z1, x2, z2, wide] of s.lines) { const l = Math.hypot(x2 - x1, z2 - z1), n = Math.ceil(l * (14 + 50 * wide)), wave = rnd() * TAU; for (let i = 0; i < n; i++) { const t = rnd(), o = (rnd() + rnd() - 1) * wide * (0.5 + 0.5 * Math.sin(t * l * 3.1 + wave)) * Math.sin(Math.PI * (0.08 + 0.84 * t)) + 0.22 * Math.sin(t * l * 1.3 + wave), x = x1 - x0 + (x2 - x1) * t - ((z2 - z1) / l) * o, z = z1 - z0 + (z2 - z1) * t + ((x2 - x1) / l) * o; lay(x, z, at(x, z) - 0.01, 0.12 + 0.16 * rnd(), 150 + ((rnd() * 45) | 0)); } }
    for (const [ring, kind, every] of [[s.mat, 2, 0.5], [s.strewn, 3, 0.45]]) {
      const xs = ring.map((p) => p[0] - x0), zs = ring.map((p) => p[1] - z0);
      for (let v = Math.min(...zs); v < Math.max(...zs); v += every) for (let u = Math.min(...xs); u < Math.max(...xs); u += every) {
        const x = u + rnd() * every, z = v + rnd() * every, q = rnd(), p = rnd(), t = rnd(); if (zone(x, z) !== kind || p > (kind === 2 ? 0.3 : 0.24 + 0.3 * Math.sin(x * 0.9 + 2 * Math.sin(z * 0.7)) * Math.sin(z * 1.1 + x * 0.3))) continue;
        const r = 0.07 + (kind === 2 ? 0.26 : 0.17) * q * q + 0.05 * t, flatter = 0.3 + 0.3 * rnd(), y = at(x, z);
        out.push({ x, z, y: y + r * flatter * 1.1, a: r * (1.1 + 0.7 * rnd()), b: r, h: r * flatter, turn: rnd() * TAU, gx: (rnd() - 0.5) * 0.5, gz: (rnd() - 0.5) * 0.5, round: 0.5 + 0.4 * rnd(), foot: r, id: (rnd() * 256) | 0, green: kind === 2 });
        if (kind === 3) for (let i = 0; i < 5; i++) lay(x + (rnd() - 0.5) * 1.1, z + (rnd() - 0.5) * 1.1, y - 0.005, 0.14 + 0.16 * rnd(), 150 + ((rnd() * 45) | 0));
      }
      if (kind === 2) for (let v = Math.min(...zs); v < Math.max(...zs); v += 0.2) for (let u = Math.min(...xs); u < Math.max(...xs); u += 0.2) { const x = u + rnd() * 0.2, z = v + rnd() * 0.2, r = rnd(); if (zone(x, z) === 2) lay(x, z, at(x, z) + 0.015, 0.2 + 0.18 * r, MAT + ((rnd() * 10) | 0)); }
    }
  }
  // Wrack over whatever stands below the tide's upper reach: on the tops, hanging over the edges, less of it higher up.
  for (const b of out) {
    if (b.green) { for (let i = 0, n = Math.ceil(110 * b.a * b.b + 3); i < n; i++) { const w = rnd() * TAU, d = Math.sqrt(rnd()) * 0.95, p = Math.cos(w) * d * b.a, q = Math.sin(w) * d * b.b, c = Math.cos(b.turn), s = Math.sin(b.turn); lay(b.x + c * p - s * q, b.z + s * p + c * q, b.y - b.h * d ** 4 * 0.9, 0.14 + 0.14 * rnd(), MAT + ((rnd() * 10) | 0)); } continue; }
    const much = clamp((WEED + 0.45 * (rnd() - 0.5) - b.y) / 0.5, 0, 1); if (!much || b.y < -1.9) continue;
    const area = Math.max(0.25, 4 * b.a * b.b), n = Math.min(60, Math.ceil(area * 4 * much * (0.4 + rnd()))), c = Math.cos(b.turn), s = Math.sin(b.turn), kind = b.y > WEED - 0.35 ? 155 + ((rnd() * 40) | 0) : (rnd() * 90) | 0;
    for (let i = 0; i < n; i++) {
      const p = (rnd() * 2 - 1) * b.a * 0.95, q = (rnd() * 2 - 1) * b.b * 0.95, ex = Math.max(Math.abs(p) / b.a, Math.abs(q) / b.b), px = c * p - s * q, pz = s * p + c * q;
      const y = b.y + b.gx * px + b.gz * pz - 0.35 * b.round * Math.min(b.a, b.b, b.h) * ex ** 3; if (y > WEED + 0.6) continue;
      weed.push({ x: b.x + px, z: b.z + pz, y, r: 0.2 + 0.25 * rnd(), gx: b.gx - px / b.a * ex ** 4 * 0.7, gz: b.gz - pz / b.b * ex ** 4 * 0.7, kind, id: (rnd() * 256) | 0 });
    }
  }
  // The beds of weed: stones.js leaves out what stands where ground.js draws bare sand.
  if (beds) for (let v = 0; v < SIDE; v += 0.65) for (let u = 0; u < SIDE; u += 0.65) {
    const x = Math.min(SIDE - 0.01, u + rnd() * 0.65), z = Math.min(SIDE - 0.01, v + rnd() * 0.65), r = rnd(); let near = false; for (const d of [-5, 0, 5]) near ||= inBed(clamp(x + d, 0, SIDE - 0.1), z) || inBed(x, clamp(z + d, 0, SIDE - 0.1));
    const y = at(x, z); if (!near || rock(x, z) || zone(x, z) || y < -1.9 || y > WEED + 0.25 * (r - 0.5)) continue;
    fronds.push({ x, z, y: y + 0.01, r: 0.28 + 0.3 * rnd(), gx: clamp(at(x + 0.5, z) - at(x - 0.5, z), -0.4, 0.4), gz: clamp(at(x, z + 0.5) - at(x, z - 0.5), -0.4, 0.4), kind: BED + ((rnd() * 5) | 0), id: (rnd() * 256) | 0 });
  }
  // Wrack the sea has thrown up: along the strand lines, and in heaps and scraps over the wet sand below them.
  const beach = smooth(h), HIGH = [1.32, 1.75, 2.2];
  const cast = (x, z, r, kind, line) => { const e = clamp(at(x + 0.5, z) - at(x - 0.5, z), -0.4, 0.4), f = clamp(at(x, z + 0.5) - at(x, z - 0.5), -0.4, 0.4); weed.push({ x, z, y: at(x, z) - 0.01, r, gx: e, gz: f, line, kind, id: (rnd() * 256) | 0 }); };
  for (let v = 0; v < SIDE; v += 0.5) for (let u = 0; u < SIDE; u += 0.5) {
    const k = cell(u, v), y = beach[k]; if (y < 0.3 || y > 2.9 || stony[k] || zone(u, v) > 1) continue;
    const [high, rise] = strand(beach, u, v), up = Math.max(0.02, rise / 1020); if (up > 0.24 || rise < 14) continue; // steeper is no beach, and flatter a field
    if (HIGH.some((l) => Math.abs(y - l) < 2.6 * up)) cast(u + rnd() * 0.5, v + rnd() * 0.5, 0.12 + 0.2 * rnd(), LINE + ((rnd() * 20) | 0), [high, rise]);
    if (y < 1.5 && rnd() < 0.034 * (0.12 + 2 * clamp(0.5 + Math.sin(u * 0.13 + 1.3 * Math.sin(v * 0.09 + x0)) * Math.sin(v * 0.11 + 1.7 * Math.sin(u * 0.07 + z0)), 0, 1))) { // a heap: some straps laid along the beach
      const n = 2 + ((rnd() ** 2 * 16) | 0), way = rnd() * TAU, kind = CAST + ((rnd() * 20) | 0);
      for (let i = 0; i < n; i++) { const w = rnd() * TAU, d = Math.sqrt(rnd()) * 0.11 * Math.sqrt(n) * 2; const x = u + d * (Math.cos(w) * Math.cos(way) * 1.6 - Math.sin(w) * Math.sin(way) * 0.6), z = v + d * (Math.cos(w) * Math.sin(way) * 1.6 + Math.sin(w) * Math.cos(way) * 0.6); if (x >= 0 && z >= 0 && x < SIDE && z < SIDE) cast(x, z, 0.12 + 0.16 * rnd(), kind); }
    }
  }
  const inside = (b) => b.whole || b.x >= 0 && b.z >= 0 && b.x < SIDE && b.z < SIDE, lean = (v) => clamp(Math.round((v / LEAN) * 127), -127, 127) + 128;
  const pack = (list, side, put) => {
    list = list.filter(inside);
    const w = SIDE / side, key = (b) => clamp((b.z / side) | 0, 0, w - 1) * w + clamp((b.x / side) | 0, 0, w - 1); for (const b of list) b.key = key(b);
    list.sort((p, q) => p.key - q.key || (p.a ? q.a * q.b - p.a * p.b : 0));
    const at = new Int16Array(list.length * 4), look = new Uint8Array(list.length * 8), tiles = [];
    list.forEach((b, i) => {
      put(b, at, i * 4, look, i * 8); const last = tiles.at(-1), y = b.y;
      if (last && last.key === b.key) { last[1]++; last[5] = Math.min(last[5], y - 3); last[6] = Math.max(last[6], y + 1); } else tiles.push(Object.assign([i, 1, (b.key % w) * side, ((b.key / w) | 0) * side, side, y - 3, y + 1], { key: b.key }));
    });
    return { at, look, tiles: tiles.map((t) => [...t]) };
  };
  const cm = (v) => clamp(Math.round(v * 100), -32767, 32767);
  const block = (b, A, i, L, j) => {
    A[i] = cm(b.x) ; A[i + 1] = cm(b.z); A[i + 2] = cm(b.y); A[i + 3] = cm(b.foot);
    L[j] = clamp(Math.round(b.a / 0.03), 2, 255); L[j + 1] = clamp(Math.round(b.b / 0.03), 2, 255); L[j + 2] = clamp(Math.round(b.h / 0.03), 2, 255); L[j + 3] = Math.round(b.round * 255);
    const c = Math.cos(b.turn), s = Math.sin(b.turn); L[j + 4] = Math.round(((((b.turn / TAU) % 1) + 1) % 1) * 255); L[j + 5] = lean(c * b.gx + s * b.gz); L[j + 6] = lean(c * b.gz - s * b.gx); L[j + 7] = b.id;
  };
  const tuft = (b, A, i, L, j) => { A[i] = cm(b.x); A[i + 1] = cm(b.z); A[i + 2] = cm(b.y); A[i + 3] = cm(b.r); L[j] = b.line ? b.line[0] : lean(b.gx); L[j + 1] = b.line ? b.line[1] : lean(b.gz); L[j + 2] = b.kind; L[j + 3] = b.id; L[j + 4] = (b.id * 37) & 255; };
  return { big: pack(out.filter((b) => Math.max(b.a, b.b) > 0.8), 64, block), small: pack(out.filter((b) => Math.max(b.a, b.b) <= 0.8), 32, block), weed: pack(weed, 16, tuft), beds: pack(fronds, 16, tuft) };
}
