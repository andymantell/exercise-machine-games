// One square of rocky ground from the 1 m survey (tools/scilly/build_close.py) made into a mesh: flat turf and slabs in a
// few large triangles, broken rock in many. Runs in close-worker.js, and in Node for the tests.
import { MeshoptSimplifier } from 'meshoptimizer/simplifier';

export const SIDE = 256; // m, the side of a square
const SPARE = 1; // cells stored beyond each side
export const ROUND = 40; // cells of the neighbours' that widen() adds beyond each side, so that a carn on the line between two squares is one carn to both
// Heights come as a Float32Array, row by row, with `spare`: how many cells it has beyond each side of the square. Cell i has its middle at i - spare + 0.5.
const across = (h) => SIDE + 2 * h.spare;
const SKIRT = 5, SPLAY = 0.5; // m: the square's edge is hung this far down and out, to hide the crack beside a neighbour from the 2 m map

// The heights in metres, row by row, from a file unzipped or not. How they are packed: pack() in build_close.py.
export async function unpackClose(bytes, step) {
  if (bytes[0] === 0x1f && bytes[1] === 0x8b) bytes = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const N = SIDE + 2 * SPARE, n = N * N, q = new Int32Array(n), out = new Float32Array(n);
  if (bytes.length !== n * 2 + Math.ceil(n / 8)) throw new Error('close ground: the file is the wrong size');
  for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) {
    const a = i ? q[k - 1] : 0, c = j ? q[k - N] : 0, z = bytes[k] | (bytes[n + k] << 8);
    const guess = !j ? a : !i ? c : Math.max(Math.min(a, c), Math.min(Math.max(a, c), a + c - q[k - N - 1]));
    q[k] = guess + (z & 1 ? -(z + 1) / 2 : z / 2); out[k] = q[k] * step;
  }
  out.stony = new Uint8Array(n); for (let k = 0; k < n; k++) out.stony[k] = (bytes[2 * n + (k >> 3)] >> (7 - (k & 7))) & 1; // where rock shows
  out.spare = SPARE;
  return out;
}

// The same square with ROUND cells beyond each side. around(i, j) gives the unpacked neighbour i to the east and j to the south, or null where there is none.
export function widen(h, around) {
  const N = across(h), W = SIDE + 2 * ROUND, out = new Float32Array(W * W), S = out.stony = new Uint8Array(W * W), m = ROUND - SPARE; out.spare = ROUND;
  for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) { const u = i - m, v = j - m, a = Math.min(N - 1, Math.max(0, u)), b = Math.min(N - 1, Math.max(0, v)); out[j * W + i] = h[b * N + a]; if (u === a && v === b) S[j * W + i] = h.stony[b * N + a]; }
  for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
    const o = (a || b) && around(a, b); if (!o) continue;
    const i0 = Math.max(0, ROUND + a * SIDE), i1 = Math.min(W, ROUND + (a + 1) * SIDE), j0 = Math.max(0, ROUND + b * SIDE), j1 = Math.min(W, ROUND + (b + 1) * SIDE);
    for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) { const k = (j - ROUND - b * SIDE + SPARE) * N + i - ROUND - a * SIDE + SPARE; out[j * W + i] = o[k]; S[j * W + i] = o.stony[k]; }
  }
  return out;
}

// Where rock shows in the square itself, a byte a metre.
export function inner(h) { const N = across(h), out = new Uint8Array(SIDE * SIDE); for (let j = 0; j < SIDE; j++) out.set(h.stony.subarray((j + h.spare) * N + h.spare, (j + h.spare) * N + h.spare + SIDE), j * SIDE); return out; }

// The ground let down under the rock, to lie out of sight behind the blocks that stand in for it (blocks.js).
export function letDown(h) {
  const out = h.slice(), S = h.stony, N = across(h); out.down = S; out.spare = h.spare; out.sharp = h.sharp;
  for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) {
    const k = j * N + i; if (!S[k]) continue;
    let low = Infinity, top = -Infinity; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const y = h[k + b * N + a]; low = Math.min(low, y); top = Math.max(top, y); }
    out[k] = Math.max(low, Math.min(0.5 * (low + h[k]), h[k] - 0.55 - 0.12 * (top - low))) - 0.22; // a crag keeps a core, or there would be holes to see through
  }
  return out;
}

// The square with the land sunk under what is built on it (carve.js). make(heightAt) gives the carve, in the world's metres; it is kept, to be asked again
// between the cells, as a quay's wall is a sharper step than a metre.
export function lower(h, x0, z0, make) {
  const N = across(h), MID = h.spare - 0.5, was = h.slice(); was.spare = h.spare;
  const carve = make((x, z) => between(was, x - x0, z - z0)), out = h.slice(); out.spare = h.spare; out.stony = h.stony;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) out[j * N + i] = carve(x0 + i - MID, z0 + j - MID, h[j * N + i], 1);
  out.sharp = (x, z, y) => { const a = between(was, x, z), b = carve(x0 + x, z0 + z, a, 1); return b < a ? Math.min(y, b) : y; };
  return out;
}
// A height between the cells.
function between(h, x, z) {
  const N = across(h), MID = h.spare - 0.5, u = Math.min(N - 1, Math.max(0, x + MID)), v = Math.min(N - 1, Math.max(0, z + MID)), i = Math.min(N - 2, Math.floor(u)), j = Math.min(N - 2, Math.floor(v)), s = u - i, t = v - j, k = j * N + i;
  return (h[k] * (1 - s) + h[k + 1] * s) * (1 - t) + (h[k + N] * (1 - s) + h[k + N + 1] * s) * t;
}

// The lie of the beach without its hummocks, over some 20 m.
export function smooth(h) {
  const N = across(h), a = h.slice(), t = new Float32Array(N * N), R = 7; a.spare = h.spare;
  for (let q = 0; q < 2; q++) for (const [step, line] of [[1, N], [N, 1]]) {
    for (let l = 0; l < N; l++) { let sum = 0, n = 0; for (let i = 0; i < R; i++) { sum += a[l * line + i * step]; n++; } for (let i = 0; i < N; i++) { if (i + R < N) { sum += a[l * line + (i + R) * step]; n++; } if (i - R - 1 >= 0) { sum -= a[l * line + (i - R - 1) * step]; n--; } t[l * line + i * step] = sum / n; } }
    a.set(t);
  }
  return a;
}
export function strand(a, x, z) { // ground.js undoes this: height from 0.5 to 3.05 m, rise over run up to 0.25
  const N = across(a), MID = a.spare - 0.5, i = Math.min(N - 2, Math.max(1, Math.round(x + MID))), j = Math.min(N - 2, Math.max(1, Math.round(z + MID))), k = j * N + i, cap = (v) => Math.min(255, Math.max(0, Math.round(v)));
  return [cap((a[k] - 0.5) * 100), cap(Math.hypot(a[k + 1] - a[k - 1], a[k + N] - a[k - N]) * 0.5 * 1020)];
}

export const ready = MeshoptSimplifier.ready;
export const UNIT = 0.01; // m, one unit of the positions given back

// parts: points to a cell each way, more than one where a quay stands. off: how far, in metres, the mesh may stand from the survey. -> { position, normal, index, lo, hi, unit }, from the square's corner.
export function buildClose(h, off, parts = 1) {
  // A point at each cell's middle, and a row along each edge halfway to the neighbour's cells, so that neighbours meet.
  const N = across(h), MID = h.spare - 0.5, w = SIDE * parts + 2, along = (i) => (i === 0 ? 0 : i === w - 1 ? SIDE : (i - 0.5) / parts);
  const at = (x, z) => { const y = between(h, x, z); return h.sharp && x > 0 && z > 0 && x < SIDE && z < SIDE ? h.sharp(x, z, y) : y; };
  const p = new Float32Array(w * w * 3), idx = new Uint32Array((w - 1) ** 2 * 6);
  for (let j = 0, o = 0; j < w; j++) for (let i = 0; i < w; i++, o += 3) { p[o] = along(i); p[o + 2] = along(j); p[o + 1] = at(p[o], p[o + 2]); }
  for (let j = 0, k = 0; j < w - 1; j++) for (let i = 0; i < w - 1; i++, k += 6) {
    const a = j * w + i, b = a + 1, c = a + w, d = c + 1; // cut the way that follows the ground best
    idx.set(Math.abs(p[a * 3 + 1] - p[d * 3 + 1]) < Math.abs(p[b * 3 + 1] - p[c * 3 + 1]) ? [a, c, d, a, d, b] : [a, c, b, b, c, d], k);
  }
  const [kept] = MeshoptSimplifier.simplify(idx, p, 3, 0, off, ['ErrorAbsolute', 'LockBorder']); // whole edges, so that neighbours meet at any two levels

  const pos = [], nor = [], under = h.down ? [] : null, broad = under && smooth(h), index = [], top = new Map(), low = new Map();
  let lo = Infinity, hi = -Infinity;
  const point = (i, map, down) => {
    let v = map.get(i);
    if (v !== undefined) return v;
    map.set(i, v = pos.length / 4);
    const out = (v) => (down ? (v === SIDE) - (v === 0) : 0) * SPLAY, x = p[i * 3], y = p[i * 3 + 1] - down, z = p[i * 3 + 2];
    const gx = at(x + 0.5, z) - at(x - 0.5, z), gz = at(x, z + 0.5) - at(x, z - 0.5), l = 127 / Math.hypot(gx, 1, gz);
    pos.push(Math.round((x + out(x)) / UNIT), Math.round(y / UNIT), Math.round((z + out(z)) / UNIT), 0); nor.push(Math.round(-gx * l), Math.round(l), Math.round(-gz * l), 0);
    under?.push(h.down[Math.min(N - 1, Math.round(z + MID)) * N + Math.min(N - 1, Math.round(x + MID))] ? 255 : 0, 255, ...strand(broad, x, z)); // under rock or not; that the survey knows; then the beach's height and slope for the strand line
    lo = Math.min(lo, y); hi = Math.max(hi, y);
    return v;
  };
  for (const i of kept) index.push(point(i, top, 0));
  const edge = (a, b) => [0, 2].some((c) => p[a * 3 + c] === p[b * 3 + c] && (p[a * 3 + c] === 0 || p[a * 3 + c] === SIDE));
  for (let t = 0; t < kept.length; t += 3) for (let e = 0; e < 3; e++) {
    const i = kept[t + e], j = kept[t + (e + 1) % 3];
    if (!edge(i, j)) continue;
    const a = top.get(i), b = top.get(j), c = point(i, low, SKIRT), d = point(j, low, SKIRT);
    index.push(a, c, b, b, c, d, a, b, c, b, d, c); // both sides, as the land's other skirts
  }
  const many = pos.length / 4 > 65535;
  return { position: new Int16Array(pos), normal: new Int8Array(nor), under: under && new Uint8Array(under), index: many ? new Uint32Array(index) : new Uint16Array(index), lo, hi, unit: UNIT };
}
