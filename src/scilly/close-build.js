// One square of rocky ground from the 1 m survey (tools/scilly/build_close.py) made into a mesh: flat turf and slabs in a
// few large triangles, broken rock in many. Runs in close-worker.js, and in Node for the tests.
import { MeshoptSimplifier } from 'meshoptimizer/simplifier';

export const SIDE = 256; // m, the side of a square
const N = SIDE + 2; // cells stored a side, one spare all round
const SKIRT = 5, SPLAY = 0.5; // m: the square's edge is hung this far down and out, to hide the crack beside a neighbour from the 2 m map

// The heights in metres, row by row, from a file unzipped or not. How they are packed: pack() in build_close.py.
export async function unpackClose(bytes, step) {
  if (bytes[0] === 0x1f && bytes[1] === 0x8b) bytes = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const n = N * N, q = new Int32Array(n), out = new Float32Array(n);
  if (bytes.length !== n * 2) throw new Error('close ground: the file is the wrong size');
  for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) {
    const a = i ? q[k - 1] : 0, c = j ? q[k - N] : 0, z = bytes[k] | (bytes[n + k] << 8);
    const guess = !j ? a : !i ? c : Math.max(Math.min(a, c), Math.min(Math.max(a, c), a + c - q[k - N - 1]));
    q[k] = guess + (z & 1 ? -(z + 1) / 2 : z / 2); out[k] = q[k] * step;
  }
  return out;
}

export const ready = MeshoptSimplifier.ready;
export const UNIT = 0.01; // m, one unit of the positions given back

// off: how far, in metres, the mesh may stand from the survey. -> { position, normal, index, lo, hi, unit }, from the square's corner.
export function buildClose(h, off) {
  // A point at each cell's middle, and a row along each edge halfway to the neighbour's cells, so that neighbours meet.
  const w = SIDE + 2, along = (i) => (i === 0 ? 0 : i === w - 1 ? SIDE : i - 0.5);
  const at = (x, z) => {
    const u = Math.min(N - 1, Math.max(0, x + 0.5)), v = Math.min(N - 1, Math.max(0, z + 0.5)), i = Math.min(N - 2, Math.floor(u)), j = Math.min(N - 2, Math.floor(v)), s = u - i, t = v - j, k = j * N + i;
    return (h[k] * (1 - s) + h[k + 1] * s) * (1 - t) + (h[k + N] * (1 - s) + h[k + N + 1] * s) * t;
  };
  const p = new Float32Array(w * w * 3), idx = new Uint32Array((w - 1) ** 2 * 6);
  for (let j = 0, o = 0; j < w; j++) for (let i = 0; i < w; i++, o += 3) { p[o] = along(i); p[o + 2] = along(j); p[o + 1] = at(p[o], p[o + 2]); }
  for (let j = 0, k = 0; j < w - 1; j++) for (let i = 0; i < w - 1; i++, k += 6) {
    const a = j * w + i, b = a + 1, c = a + w, d = c + 1; // cut the way that follows the ground best
    idx.set(Math.abs(p[a * 3 + 1] - p[d * 3 + 1]) < Math.abs(p[b * 3 + 1] - p[c * 3 + 1]) ? [a, c, d, a, d, b] : [a, c, b, b, c, d], k);
  }
  const [kept] = MeshoptSimplifier.simplify(idx, p, 3, 0, off, ['ErrorAbsolute', 'LockBorder']); // whole edges, so that neighbours meet at any two levels

  const pos = [], nor = [], index = [], top = new Map(), low = new Map();
  let lo = Infinity, hi = -Infinity;
  const point = (i, map, down) => {
    let v = map.get(i);
    if (v !== undefined) return v;
    map.set(i, v = pos.length / 4);
    const out = (v) => (down ? (v === SIDE) - (v === 0) : 0) * SPLAY, x = p[i * 3], y = p[i * 3 + 1] - down, z = p[i * 3 + 2];
    const gx = at(x + 0.5, z) - at(x - 0.5, z), gz = at(x, z + 0.5) - at(x, z - 0.5), l = 127 / Math.hypot(gx, 1, gz);
    pos.push(Math.round((x + out(x)) / UNIT), Math.round(y / UNIT), Math.round((z + out(z)) / UNIT), 0); nor.push(Math.round(-gx * l), Math.round(l), Math.round(-gz * l), 0);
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
  return { position: new Int16Array(pos), normal: new Int8Array(nor), index: many ? new Uint32Array(index) : new Uint16Array(index), lo, hi, unit: UNIT };
}
