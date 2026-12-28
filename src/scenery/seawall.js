// Walls of unsquared stone made stone by stone: sea walls of rounded granite, and garden walls of thin stones with a rough upright coping.
// Close to, every stone is its own cushion standing out from a dark heart; further off the wall is one flat face with the texture of one.
import { lin } from './looks.js';
import { LAYER } from './textures.js';

const HEART = { layer: LAYER.concrete, color: lin(0x5c5346) }, CEMENT = { layer: LAYER.concrete, color: lin(0xa9a69c) }, PLAIN = { layer: LAYER.rubble, color: lin(0xa89c87) }, ROAD = { layer: LAYER.concrete, color: lin(0xb5ada0) };
const GRANITE = [0xb3a58f, 0xa89b86, 0xbfb29d, 0x9d9283, 0xb09574, 0xc4b8a5, 0xa58a68].map(lin), WEEDY = lin(0x5f5b45), LICHEN = [0xa8854a, 0x9c9170, 0xad8440].map(lin);
const chance = (seed) => { let s = seed | 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) | 0; return (s >>> 0) / 4294967296; }; };

// line: [x, z, top, foot] posts; the water, or whatever side is looked at, is on its right hand going along it (`both`: seen from both sides).
// high, long: the size of a stone, least and most. coping: 'cement' a hummocked cap of render, 'stones' upright rounded ones, or none.
export function stoneWall(m, line, { wide = 0.7, high = [0.32, 0.62], long = [0.35, 1.1], coping, both = false, lean = 0.08, seed = 1, swell = 0.09, weed = 1.5, road = null }, level) {
  const next = chance(seed * 7919), run = [0];
  for (let i = 1; i < line.length; i++) run.push(run[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const way = line.map((_, i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; }); // out to the right
  const post = (u) => { let i = 1; while (i < line.length - 1 && run[i] < u) i++; const t = Math.min(1, Math.max(0, (u - run[i - 1]) / (run[i] - run[i - 1]))), mix = (p, q) => p + (q - p) * t, a = line[i - 1], b = line[i], n = way[i - 1].map((v, k) => mix(v, way[i][k])); return { x: mix(a[0], b[0]), z: mix(a[1], b[1]), top: mix(a[2], b[2]), foot: mix(a[3], b[3]), n }; };
  const at = (u, y, o, s) => { const p = post(u), d = s * (wide / 2 + (p.top - y) * lean + o); return [p.x + p.n[0] * d, y, p.z + p.n[1] * d]; };
  const put = (pts, d, look) => { // whichever way round shows it from the side d points to
    const [a, b, c] = pts, p = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], q = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    m.poly((p[1] * q[2] - p[2] * q[1]) * d[0] + (p[2] * q[0] - p[0] * q[2]) * d[1] + (p[0] * q[1] - p[1] * q[0]) * d[2] < 0 ? pts.slice().reverse() : pts, look);
  };
  const out3 = (u, s, up = 0, along = 0) => { const { n } = post(u); return [n[0] * s + n[1] * along, up, n[1] * s - n[0] * along]; }; // `along` goes with the line
  const end = run.at(-1), sides = both ? [1, -1] : [1], plain = level < 2;
  for (let i = 1; i < line.length; i++) {
    const a = run[i - 1], b = run[i], p = line[i - 1], q = line[i], uv = (r) => [a + Math.hypot(r[0] - p[0], r[2] - p[1]), r[1]];
    for (const s of [1, -1]) { const o = !plain && sides.includes(s) ? -0.05 : 0; put([at(a, p[3], o, s), at(a, p[2], o, s), at(b, q[2], o, s), at(b, q[3], o, s)], out3((a + b) / 2, s), plain || !sides.includes(s) ? { ...PLAIN, uv } : HEART); }
    put([at(a, p[2], 0, -1), at(b, q[2], 0, -1), at(b, q[2], 0, 1), at(a, p[2], 0, 1)], [0, 1, 0], CEMENT);
    if (road !== null) put([at(a, p[2] - road, -0.2, -1), at(b, q[2] - road, -0.2, -1), at(b, q[2] - road - 0.04, 1.9, -1), at(a, p[2] - road - 0.04, 1.9, -1)], [0, 1, 0], ROAD); // the road's edge, over the hollow the land has there
  }
  for (const [u, s] of [[0, -1], [end, 1]]) { const p = post(u); put([at(u, p.foot, 0, 1), at(u, p.top, 0, 1), at(u, p.top, 0, -1), at(u, p.foot, 0, -1)], out3(u, 0, 0, s), PLAIN); }
  if (plain) return;
  // A stone fills an uneven six-sided bed; its face is smaller and stands out from the heart, so that light catches its rounded edges.
  const stone = (bed, s, color) => {
    const cu = bed.reduce((t, p) => t + p[0], 0) / 6, cy = bed.reduce((t, p) => t + p[1], 0) / 6, look = { layer: LAYER.concrete, color }, o = out3(cu, s), n = bed.length;
    const ring = (k, out) => bed.map(([u, y]) => at(cu + (u - cu) * k, cy + (y - cy) * k, out, s)), A = ring(0.97, -0.05), B = ring(0.86, swell * 0.7), C = ring(0.5, swell * (1.05 + 0.4 * next()));
    for (const [p, q] of [[A, B], [B, C]]) for (let i = 0; i < n; i++) { const j = (i + 1) % n; put([p[i], p[j], q[j], q[i]], o, look); }
    const top = at(cu, cy, swell * 1.35, s); for (let i = 0; i < n; i++) put([C[i], C[(i + 1) % n], top], o, look);
  };
  const deep = Math.max(...line.map((p) => p[2] - p[3])), step = (high[0] + high[1]) / 2, rows = Math.max(1, Math.round(deep / step));
  const rough = (u, k) => { const h = (n) => { const t = Math.sin(n * 127.1 + k * 311.7 + seed * 17.3) * 43758.5453; return t - Math.floor(t); }, x = u / (long[1] * 0.55), i = Math.floor(x), t = x - i, e = t * t * (3 - 2 * t); return h(i) + (h(i + 1) - h(i)) * e - 0.5; };
  const bed = (u, k) => { const p = post(u); return p.foot + (p.top - p.foot) * Math.min(1, Math.max(0, (k + (k > 0 && k < rows ? rough(u, k) * 1.05 : 0)) / rows)); }; // the wavering line between one row and the next
  for (const s of sides) for (let k = 0; k < rows; k++) {
    const slant = () => (next() - 0.5) * step * 0.5; let u = 0, a = 0, b = 0;
    while (u < end) {
      let w = long[0] + (long[1] - long[0]) * next() ** 1.7; if (end - u - w < long[0]) w = end - u;
      const v = u + w, last = v >= end, c = last ? end : v + slant(), d = last ? end : v + slant(), m0 = (a + c) / 2, m1 = (b + d) / 2;
      const y = (bed(m0, k) + bed(m1, k + 1)) / 2, tone = GRANITE[Math.floor(next() * GRANITE.length)], shade = 0.78 + 0.36 * next(), wet = Math.min(1, Math.max(0, (weed - y) / 0.8 + next() * 0.3));
      stone([[a, bed(a, k)], [m0, bed(m0, k)], [c, bed(c, k)], [d, bed(d, k + 1)], [m1, bed(m1, k + 1)], [b, bed(b, k + 1)]], s, tone.map((t, i) => (t + (WEEDY[i] - t) * wet * 0.8) * shade));
      u = v; a = c; b = d;
    }
  }
  // the coping
  const lump = (u, w, h, o0, o1, y, color, layer = LAYER.concrete) => { // a rounded lump across the wall
    const n = 5, ring = (v, k) => Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * Math.PI, c = Math.cos(t), e = Math.sin(t); return at(v, y + h * k * e ** 0.8, (o0 + o1) / 2 + ((o1 - o0) / 2) * c * (0.75 + 0.25 * k) - wide / 2, 1); });
    const R = [ring(u - w / 2, 0.55), ring(u - w * 0.24, 1), ring(u + w * 0.24, 0.95), ring(u + w / 2, 0.55)], look = { layer, color };
    for (let a = 1; a < R.length; a++) for (let i = 0; i < n; i++) { const c = Math.cos(((i + 0.5) / n) * Math.PI); put([R[a - 1][i], R[a][i], R[a][i + 1], R[a - 1][i + 1]], out3(u, c, Math.sqrt(1 - c * c) + 0.05), look); }
    for (const [r, w2] of [[R[0], -1], [R[3], 1]]) put(r, out3(u, 0, 0, w2), look);
  };
  if (coping === 'cement') { // one long cap, hummocked over the stones under it
    const n = 8, count = Math.ceil(end / 0.32), hump = (u) => 0.1 + 0.13 * Math.abs(Math.sin(u * 1.9 + 2.2 * rough(u * 0.5, 77))) ** 0.6 + 0.05 * rough(u * 2, 78), ring = (u) => { const y = post(u).top - 0.1, h = hump(u) + 0.1; return Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * Math.PI, c = Math.cos(t); return at(u, y + h * Math.sin(t) ** 0.6, (wide / 2 + 0.13 + 0.12 * rough(u * 1.7, c > 0 ? 80 : 81)) * c - wide / 2, 1); }); };
    let was = ring(0); for (let i = 1; i <= count; i++) { const u = (i / count) * end, now = ring(u), v = u - 0.16, k = 0.92 + 0.14 * rough(u * 0.7, 79); for (let q = 0; q < n; q++) { const c = Math.cos(((q + 0.5) / n) * Math.PI); put([was[q], now[q], now[q + 1], was[q + 1]], out3(v, c, Math.sqrt(1 - c * c) + 0.05), { ...CEMENT, color: CEMENT.color.map((t) => t * k) }); } was = now; }
  }
  if (coping === 'stones') for (let u = 0.12; u < end;) {
    const w = 0.16 + 0.3 * next() ** 1.5, p = post(u + w / 2), gold = next() < 0.3, tone = 0.6 + 0.35 * next(), base = gold ? LICHEN[Math.floor(next() * 3)] : GRANITE[Math.floor(next() * 6)];
    lump(u + w / 2, w, 0.1 + 0.24 * next(), 0.02, wide - 0.02, p.top - 0.02, base.map((v) => v * tone)); u += w * 0.98;
  }
}
