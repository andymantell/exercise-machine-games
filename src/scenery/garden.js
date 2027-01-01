// What stands and grows in a garden: flax, agapanthus, cabbage palms, tables, loungers. Each is made of leaves and boards
// in the shared mesh (mesh.js), so it runs in the worker. level 1 is a plainer one of each.
import { BIG, CLUTTER } from './clutter.js';
import { lin, LOOK } from './parts.js';
import { Mesh } from './mesh.js';
import { LAYER } from './textures.js';
import { kindNow } from './season.js';
import { clothOn } from './cloth.js';
import { sways } from './sway.js';
import { leafy } from '../app/air.js';

const flat = (hex) => { const c = lin(hex); return { layer: LAYER.render, color: c[1] > c[0] && c[1] > c[2] ? c.map((v, i) => v * leafy[i] * 1.15) : c }; }, WOOD = { layer: LAYER.boards, color: lin(0x4f3627) }, WHITE = flat(0xf4f3ee), STEM = flat(0x7c8f4a);
const GREENS = [0x5d7434, 0x6c8038, 0x4c6630, 0x7d8a45, 0x566b3a].map(flat);
const DEADFERNS = [0x7a5638, 0x8c6644, 0x684a33, 0x9a7a55, 0x5d4633].map(flat);
const BRIGHTFERNS = [0x6d9a3c, 0x7ba845, 0x5f8a34, 0x8ab350, 0x568030].map(flat);
const FERNS = [0x365722, 0x426529, 0x2e4c24, 0x4e7032, 0x28421f].map(flat);
const rand = (n) => { const s = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };
const unit = (x, y, z) => { const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; };

// A strap leaf from a point, leaning out along `a`, arching over: `long` metres, `wide` at its broadest.
function strap(m, x, y, z, a, { long, wide, lean, droop, look, tip = 1, bits = 3 }) {
  const c = Math.cos(a), s = Math.sin(a); let r = 0, h = 0, t = lean, was = null;
  for (let i = 0; i <= bits; i++) {
    const k = i / bits, w = (i === bits ? 0.012 : wide * (0.55 + 0.9 * k * (1 - k) * 1.8)) / 2, p = [x + c * r, y + h, z + s * r], q = [[p[0] - s * w, p[1], p[2] + c * w], [p[0] + s * w, p[1], p[2] - c * w]], d = (0.42 + 0.68 * k) * (i === bits ? tip : 1);
    if (was) m.blade([was.q[0], was.q[1], q[1], q[0]], unit(c * 0.55, 0.85, s * 0.55), look, [was.d, was.d, d, d]);
    was = { q, d }; r += Math.sin(t) * (long / bits); h += Math.cos(t) * (long / bits); t += droop;
  }
}

// The dark inside of a cushion plant, for a coat of `flecks`.
const cushion = (m, x, y, z, size, fine, hex, low = 0.86) => m.lathe({ x, z, sides: fine ? 14 : 6, rings: [[size * 0.4, y - 0.15], ...[0, 0.3, 0.6, 0.9, 1.2, 1.56].map((a) => [size * 0.66 * Math.cos(a), y - 0.11 + size * low * 0.84 * Math.sin(a)])], ...flat(hex) });
const headBall = (m, x, y, z, size, fine) => { const r = (fine ? 0.42 : 0.72) * size; m.lathe({ x, z, sides: fine ? 12 : 6, rings: [-1.57, -0.8, 0, 0.8, 1.57].map((t) => [r * Math.cos(t), y + 0.2 * size + r * Math.sin(t)]), ...flat(fine ? 0x3a4530 : 0x76856a) }); }; // the inside of a shrub's head up in the air, closed underneath
const LONGGRASS = [0x5f7f34, 0x6f8f3c, 0x547030, 0x94945a].map(flat);
const STRAWMARRAM = [0x9f854f, 0x8b7443, 0xb0975f, 0x7c7442].map(flat);
const MARRAM = [0x8a8a5c, 0x6f7a48, 0xa59a6c, 0x7d7f52].map(flat);
const PLANTS = {
  greenflax(m, x, y, z, size, seed, fine) { PLANTS.flax(m, x, y, z, size, seed, fine, [0x6f7440, 0x5f6b38, 0x7d7a48, 0x4f5f34]); }, // the plain green kind, old leaves going straw (P1210)
  flax(m, x, y, z, size, seed, fine, tones = [0xa58a3c, 0x8f9142, 0xa9703a, 0x707d38]) {
    const n = fine ? 54 : 14;
    for (let i = 0; i < n; i++) {
      const q = rand(seed + i), a = i * 2.4 + q, r = 0.22 * size * Math.sqrt(i / n), warm = rand(seed + i * 3) ;
      strap(m, x + Math.cos(a) * r, y - 0.05, z + Math.sin(a) * r, a, { long: size * (0.75 + 0.45 * q), wide: (fine ? 0.075 : 0.14) * size * 0.75, lean: 0.12 + 0.75 * (i / n) + 0.15 * q, droop: 0.1 + 0.28 * rand(seed + i * 7), look: flat(tones[warm < 0.3 ? 0 : warm < 0.55 ? 1 : warm < 0.7 ? 2 : 3]), tip: 1.1 });
    }
  },
  // A clump of bracken `size` high, its fronds arching out all round, each leaflet a blade that hangs a little (P1082).
  // The same gone brown at the end of summer (P268).
  goldfern(m, x, y, z, size, seed, fine) { PLANTS.fern(m, x, y, z, size, seed, fine, [0xc99a24, 0xb58a22, 0xd8ac3a, 0x8f8a34].map(flat), flat(0xa8862e)); }, // bracken on the turn (P747)
  brownfern(m, x, y, z, size, seed, fine) { PLANTS.fern(m, x, y, z, size, seed, fine, DEADFERNS, DEADFERNS[0]); },
  // Young bracken in full sun, bright yellow green (P347).
  brightfern(m, x, y, z, size, seed, fine) { PLANTS.fern(m, x, y, z, size, seed, fine, BRIGHTFERNS); },
  fern(m, x, y, z, size, seed, fine, tones = FERNS, stem = STEM) {
    const small = size < 0.55, n = fine ? (small ? 6 : 8) : 3, pairs = fine ? (small ? 9 : 14) : 0;
    for (let i = 0; i < n; i++) {
      const q = rand(seed + i * 1.7), a = i * 2.4 + q * 1.3, c = Math.cos(a), s = Math.sin(a), long = size * (0.95 + 0.4 * q), look = tones[Math.floor(rand(seed + i * 5.1) * tones.length)], reach = 0.42 + 0.4 * rand(seed + i * 3.3);
      const at = (k) => { const r = long * reach * k ** 1.5, h = long * (0.98 * k - 0.36 * k ** 2.6); return [x + c * r, y + h, z + s * r]; }, up = unit(c * 0.35, 0.9, s * 0.35);
      if (!fine) { const p = at(0.35), t = at(1), w = size * 0.3; m.blade([p, [(p[0] + t[0]) / 2 - s * w, (p[1] + t[1]) / 2 + 0.05, (p[2] + t[2]) / 2 + c * w], t, [(p[0] + t[0]) / 2 + s * w, (p[1] + t[1]) / 2 + 0.05, (p[2] + t[2]) / 2 - c * w]], up, look, [0.4, 0.85, 1.1, 0.85]); continue; }
      for (let k = 0; k < 3; k++) { const p = at(k / 3), t = at((k + 1) / 3), w = 0.006 * size; m.blade([[p[0] - s * w, p[1], p[2] + c * w], [p[0] + s * w, p[1], p[2] - c * w], [t[0] + s * w, t[1], t[2] - c * w], [t[0] - s * w, t[1], t[2] + c * w]], up, stem, [0.5, 0.5, 0.8, 0.8]); }
      for (let j = 0; j < pairs; j++) { // broadest a third of the way up, to nothing at the tip
        const k = 0.3 + 0.7 * (j + 0.5) / pairs, b = at(k), e = at(Math.min(1, k + 0.05)), t = (k - 0.3) / 0.7, w = long * 0.24 * Math.min(1, 0.55 + t * 2.4) * (1 - t) ** 0.8 + 0.015, d = [e[0] - b[0], e[1] - b[1], e[2] - b[2]], shade = 0.62 + 0.5 * k + 0.16 * (rand(seed + i * 9 + j) - 0.5), droop = 0.2 + 0.25 * q;
        for (const g of [1, -1]) { const tip = [b[0] - g * s * w + d[0] * 1.3, b[1] - w * droop + d[1], b[2] + g * c * w + d[2] * 1.3], mid = [b[0] - g * s * w * 0.12 + d[0] * 0.95, b[1] + d[1] * 0.95, b[2] + g * c * w * 0.12 + d[2] * 0.95], low = [b[0] - d[0] * 0.05, b[1] - d[1] * 0.05, b[2] - d[2] * 0.05]; m.blade([low, tip, mid], up, look, [shade * 0.7, shade * 1.15, shade]); }
      }
    }
  },
  whiteagapanthus(m, x, y, z, size, seed, fine) { PLANTS.agapanthus(m, x, y, z, size, seed, fine, true); }, // the white kind (P1494)
  agapanthus(m, x, y, z, size, seed, fine, white = rand(seed) < 0.12) {
    const n = fine ? 18 : 4;
    for (let i = 0; i < n; i++) { const q = rand(seed + i), a = i * 2.4 + q; strap(m, x + Math.cos(a) * 0.08, y - 0.03, z + Math.sin(a) * 0.08, a, { long: size * (0.6 + 0.3 * q), wide: fine ? 0.055 : 0.13, lean: 0.35 + 0.5 * rand(seed + i * 5), droop: 0.42, look: GREENS[(i + (seed | 0)) % 2 ? 0 : 1] }); }
    for (let i = 0; i < (fine ? 4 : seed % 3 < 1 ? 1 : 0); i++) { // a round head of small blue flowers on a tall stem; some white
      if (rand(seed + i * 9) < 0.25) continue;
      const a = rand(seed + i * 4) * 6.28, r = 0.3 * size, h = size * (1.0 + 0.3 * rand(seed + i * 11)), p = [x + Math.cos(a) * r, y + h, z + Math.sin(a) * r], look = flat(white ? 0xe9e8e4 : 0x8a86cc);
      if (fine) { m.blade([[x - 0.01, y, z], [x + 0.01, y, z], [p[0] + 0.008, p[1], p[2]], [p[0] - 0.008, p[1], p[2]]], [0, 1, 0], STEM); m.blade([[x, y, z - 0.01], [x, y, z + 0.01], [p[0], p[1], p[2] + 0.008], [p[0], p[1], p[2] - 0.008]], [0, 1, 0], STEM); }
      for (let k = 0; k < (fine ? 30 : 4); k++) { const u = rand(seed + k * 3 + i) * 2 - 0.9, b = k * 2.4, e = Math.sqrt(Math.max(0, 1 - u * u)), R = 0.075, d = [Math.cos(b) * e, u, Math.sin(b) * e], w = fine ? 0.02 : 0.07, o = [p[0] + d[0] * R, p[1] + d[1] * R, p[2] + d[2] * R]; m.blade([[o[0] - d[2] * w, o[1] - w, o[2] + d[0] * w], [o[0] + d[2] * w, o[1] - w, o[2] - d[0] * w], [o[0] + d[0] * w, o[1] + w * 1.2, o[2] + d[2] * w]], unit(d[0], d[1] + 0.5, d[2]), look, [0.8, 0.8, 1.15]); }
    }
  },
  // Lily turf and its like: a dense arching tuft of narrow dark leaves (P1371).
  tuft(m, x, y, z, size, seed, fine) {
    const n = fine ? 44 : 9;
    for (let i = 0; i < n; i++) { const q = rand(seed + i), a = i * 2.4 + q, r = 0.13 * size * Math.sqrt(i / n); strap(m, x + Math.cos(a) * r, y - 0.03, z + Math.sin(a) * r, a, { long: size * (0.7 + 0.45 * q), wide: fine ? 0.026 : 0.09, lean: 0.12 + 0.6 * (i / n) + 0.2 * q, droop: 0.2 + 0.32 * rand(seed + i * 7), look: flat([0x3c5230, 0x4a6138, 0x324728, 0x5d7044][i % 4]), bits: fine ? 5 : 2 }); }
  },
  // A bush: a dark lump inside a coat of leaves. leaves.js draws the green ones of gardens.gen.js leaf by leaf close to, over a small dark middle from here (`plant`).
  bush(m, x, y, z, size, seed, fine, tint = GREENS, low = 0.72, more = 1) {
    const R = size * 0.62, H = size * low, sides = fine ? 8 : 5, dark = { layer: LAYER.render, color: lin(low < 0.5 ? 0x4c5c28 : 0x3b4b25) }, dome = (i, k, s = 0.86) => { const a = (i / sides) * 6.2832 + seed, e = [1, 0.86, 0.5][k], j = 0.85 + 0.3 * rand(seed + i % sides + k * 9); return [x + Math.cos(a) * R * e * s * j, y - 0.15 + H * [0, 0.6, 0.93][k] * s, z + Math.sin(a) * R * e * s * j]; };
    if (fine || size * low >= 0.6) for (let i = 0; i < sides; i++) { for (let k = 0; k < 2; k++) m.poly([dome(i + 1, k), dome(i, k), dome(i, k + 1), dome(i + 1, k + 1)], dark); m.poly([dome(i + 1, 2), dome(i, 2), [x, y + H * 0.88, z]], dark); }
    if (!fine && size * low < 0.6) { const c = tint[(seed * 10 | 0) % tint.length].color; for (let i = 0; i < 5; i++) m.blade([dome(i + 1, 0), dome(i, 0), [x, y + H, z]], [0, 1, 0], { layer: LAYER.render, color: c }, [0.5, 0.5, 1]); return; } // from any way off, a patch of colour
    const n = Math.round((fine ? (low === 0.72 ? 60 : 210) : 20) * Math.min(5, size * size + 0.3) * more), w0 = (fine ? 0.07 : 0.2) * (0.75 + 0.25 * size);
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, a = i * 2.39996 + seed, e = Math.sqrt(1 - u * u), d = [Math.cos(a) * e, u, Math.sin(a) * e], j = 0.86 + 0.26 * rand(seed + i), p = [x + d[0] * R * j, y - 0.05 + d[1] * H * j, z + d[2] * R * j], t = rand(seed + i * 3) * 6.28, w = w0 * (0.7 + 0.7 * rand(seed + i * 5));
      const s = [Math.cos(t), 0.35 * Math.sin(t * 3), Math.sin(t)], v = unit(d[0] * 0.9 - s[2] * 0.7, 0.45 + 0.3 * Math.sin(i * 1.7), d[2] * 0.9 + s[0] * 0.7), look = tint[(i * 7 + (seed * 10 | 0)) % tint.length], k = (0.5 + 0.6 * u) * (j - 0.12);
      m.blade([[p[0] - s[0] * w * 0.5, p[1] - s[1] * w * 0.5, p[2] - s[2] * w * 0.5], [p[0] + s[0] * w * 0.5, p[1] + s[1] * w * 0.5, p[2] + s[2] * w * 0.5], [p[0] + v[0] * w * 1.5, p[1] + v[1] * w * 1.5, p[2] + v[2] * w * 1.5]], unit(d[0], d[1] + 0.35, d[2]), look, [k * 0.7, k * 0.7, k * 1.25]);
    }
  },
  // The clipped head of a small tree, `size` across, y at its middle: a ball of short dark leaves, paler where they catch the sky. Its stems are made by hand (P1398).
  clipped(m, x, y, z, size, seed, fine, shades = [0x3c4d32, 0x4b5f3b, 0x2f4026, 0x60754b, 0x7a8e64], small = 1) {
    const R = size / 2, tint = shades.map(flat), n = fine ? Math.round((1300 * size * size) / small ** 1.6) : 46, dark = { layer: LAYER.render, color: lin(small < 1 ? 0x30381a : 0x121a0e) }, U = fine ? 10 : 6, V = fine ? 5 : 3, lump = (a, b) => 1 + 0.1 * Math.sin(a * 3 + seed) * Math.cos(b * 2) + 0.07 * Math.sin(a * 5 + b * 4 + seed * 2), at = (i, j, k) => { const a = ((i % U) / U) * 6.2832, b = -1.45 + (j / V) * 2.9, r = R * k * lump(a, b); return [x + Math.cos(a) * Math.cos(b) * r, y + Math.sin(b) * r * 0.85, z + Math.sin(a) * Math.cos(b) * r]; };
    for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) m.poly([at(i + 1, j, 0.5), at(i, j, 0.5), at(i, j + 1, 0.5), at(i + 1, j + 1, 0.5)], dark);
    for (let i = 0; i < n; i++) {
      const s = 1 - (2 * (i + 0.5)) / n, a = i * 2.39996, b = Math.asin(s), q = rand(seed + i * 1.7), r = R * lump(a, b) * (0.7 + 0.34 * Math.sqrt(q)), d = [Math.cos(a) * Math.cos(b), s, Math.sin(a) * Math.cos(b)], p = [x + d[0] * r, y + d[1] * r * 0.85, z + d[2] * r], t = rand(seed + i * 3) * 6.28, w = (fine ? 0.054 * small : 0.2) * (0.8 + 0.5 * q), k = (0.62 + 0.38 * s) * (0.7 + 0.45 * q), v = unit(d[0] + Math.cos(t) * 0.8, d[1] * 0.6 + 0.3 + 0.25 * s, d[2] + Math.sin(t) * 0.8), e = [Math.cos(t + 1.57) * w * 0.45, 0, Math.sin(t + 1.57) * w * 0.45];
      m.blade([[p[0] - e[0], p[1], p[2] - e[2]], [p[0] + e[0], p[1], p[2] + e[2]], [p[0] + v[0] * w * 1.8, p[1] + v[1] * w * 1.8, p[2] + v[2] * w * 1.8]], unit(d[0], d[1] + 0.35, d[2]), tint[(i * 7) % (s > 0.2 ? 5 : 3)], [k * 0.75, k * 0.75, k * 1.2]);
    }
  },
  evergreen(m, x, y, z, size, seed, fine) { PLANTS.clipped(m, x, y, z, size, seed, fine, [0x4f7030, 0x5f8038, 0x3f5c26, 0x739548, 0x86a656]); }, // a tall shrub clipped by a door, bright leaves: several make a column (P1370)
  goldball(m, x, y, z, size, seed, fine) { PLANTS.clipped(m, x, y, z, size, seed, fine, [0x5f6b28, 0x737b2c, 0x4b5822, 0x94912f, 0xb3a63a], 0.75); }, // a shrub with gold in its new leaves, kept as a ball (P1130)
  // Small clipped conifers of close fine sprays: the gold kind and the dark (P1413).
  goldconifer(m, x, y, z, size, seed, fine) { PLANTS.clipped(m, x, y, z, size, seed, fine, [0x8d8a2c, 0x6f7a2c, 0x5c6a2a, 0xb5a836, 0xc9b840], 0.5); },
  darkconifer(m, x, y, z, size, seed, fine) { PLANTS.clipped(m, x, y, z, size, seed, fine, [0x44502c, 0x36441f, 0x2c3820, 0x5a6232, 0x6f7238], 0.5); },
  pencilcypress(m, x, y, z, size, seed, fine) { const r = size * 0.15, n = Math.round(size / (r * 1.3)); for (let i = 0; i < n; i++) { const t = i / (n - 1 || 1); PLANTS.clipped(m, x, y + r * 0.8 + t * (size - r * 1.5), z, r * 2 * (1 - 0.62 * t ** 2.2), seed + i * 0.7, fine, [0x3d4c2a, 0x33421f, 0x2a361c, 0x4f5c2e, 0x616a36], 0.7); } }, // a tall narrow cypress, `size` high (P196)
  // A Monterey cypress, `size` high, as they stand on the Garrison: dark flat boughs in layers, each rising outward, over a trunk that is hidden (P1685, P1607). bare: how much of the trunk shows; wide: its spread as a share of its height; air: how open it is.
  macrocarpa(m, x, y, z, size, seed, fine, { bare = 0.06, wide = 0.42, air = 0, tones = [0x2f4a26, 0x3a582c, 0x26401f, 0x476534, 0x56703a] } = {}) {
    const looks = tones.map(flat), core = { ...flat(0x33492a), whole: true }, bark = { ...flat(0x5b5148), whole: true }, q = (i, k) => rand(seed + i * 7.3 + k * 3.1), leafed = fine || m.middle, far = !leafed, n = fine ? 34 : far ? 6 : 22, lean = (q(1, 9) - 0.5) * 0.12 * size, trunk = (t) => [x + lean * t * t, y + size * t, z + lean * 0.6 * t * t], r0 = size * 0.03;
    for (let i = 0; i < (fine ? 9 : 1); i++) { const a = fine ? i * 0.1 : 0, b = fine ? a + 0.115 : 0.85; m.bar(trunk(a), trunk(b), r0 * (fine ? 1.1 - a : 0.95), bark, fine ? 8 : 4); }
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n, h = bare + (0.97 - bare) * t, a = i * 2.39996 + seed, reach = size * wide * (1 - 0.8 * t ** 1.7) * (0.55 + 0.5 * q(i, 1)) * (t < 0.12 ? 0.8 : 1), c = trunk(h), R = size * (0.085 + 0.06 * q(i, 2)) * (fine ? 1 : far ? 2.3 : 1.25) * (1 - 0.35 * t) * (1 - air * 0.2), tilt = 0.18 + 0.3 * q(i, 3), C = Math.cos(a), S = Math.sin(a), mid = [c[0] + C * reach * 0.75, c[1] + reach * 0.3 - size * 0.02, c[2] + S * reach * 0.75];
      if (fine || (!far && i % 2)) m.bar(trunk(Math.max(0.02, h - 0.08)), mid, r0 * 0.28, bark, fine ? 5 : 3);
      const P = (e, b, up) => { const u = Math.cos(b) * e * R * 1.75, v = Math.sin(b) * e * R * 1.15; return [mid[0] + C * u - S * v, mid[1] + u * tilt + up * R, mid[2] + S * u + C * v]; }, K = 5; // a bough: a low dome, longer outward than across
      const e0 = 0.9; if (far) for (let k = 0; k < K; k++) { const b = (k / K) * 6.2832, d = ((k + 1) / K) * 6.2832; m.poly([P(e0, d, 0), P(e0, b, 0), P(0.1, b, 0.3), P(0.1, d, 0.3)], { ...looks[i % 3], whole: true }); m.poly([P(e0, b, 0), P(e0, d, 0), P(0.05, d, -0.12), P(0.05, b, -0.12)], core); }
      if (far) continue; const many = fine ? Math.round(150 * (1 - air * 0.3)) : 11, big = fine ? 1 : 3.2;
      for (let j = 0; j < many; j++) { const e = Math.sqrt(q(j, i + 11)) * 1.04, b = q(j, i + 23) * 6.2832, up = 0.44 * Math.sqrt(Math.max(0, 1 - e * e)) - (q(j, i + 31) < 0.25 ? 0.2 : 0.02), o = P(e, b, up), w = b + a + (q(j, 5) - 0.5), l = (0.2 + 0.16 * q(j, 7)) * (0.62 + size * 0.05) * big, f = [Math.cos(w), 0.25 + 0.6 * q(j, 8), Math.sin(w)], s = [-f[2] * 0.42, (q(j, 9) - 0.5) * 0.3, f[0] * 0.42], g = (u, v) => [o[0] + f[0] * l * u + s[0] * l * v, o[1] + f[1] * l * u + s[1] * l * v - l * u * u * 0.15, o[2] + f[2] * l * u + s[2] * l * v];
        m.blade([g(-0.2, 0), g(0.35, 0.5), g(1, 0.08), g(0.4, -0.5)], unit(f[0] * 0.5, 0.85, f[2] * 0.5), looks[Math.floor(q(j, i) * 5)], [0.55, 0.9, 1.25, 0.9]); }
    }
  },
  flatcypress(m, x, y, z, size, seed, fine) { PLANTS.macrocarpa(m, x, y, z, size, seed, fine, { bare: 0.36, wide: 0.48, air: -0.7, tones: [0x36402a, 0x434b2c, 0x2b3522, 0x515634, 0x5d5a38] }); }, // an old cypress the wind has spread flat and wide over a bare trunk (P1156)
  shorepine(m, x, y, z, size, seed, fine) { PLANTS.macrocarpa(m, x, y, z, size, seed, fine, { bare: 0.4, wide: 0.36, air: 0.55, tones: [0x3a4f2c, 0x465c33, 0x2e4225, 0x566a3c, 0x63733f] }); }, // a pine with a bare leaning trunk and an open head of dark boughs (P1607)
  // Fennel in flower: the same cloud of leaves with flat yellow heads on tall stalks over it (P1685).
  goldfennel(m, x, y, z, size, seed, fine) { PLANTS.greenfennel(m, x, y, z, size * 0.85, seed, fine); const stalk = flat(0x86a04a), gold = [0xc2b83c, 0xaeab3a, 0xcfc24a].map(flat); for (let i = 0, n = fine ? 9 : 3; i < n; i++) { const q = (k) => rand(seed + i * 5.7 + k * 2.3), a = i * 2.39996 + seed, r = size * 0.36 * Math.sqrt((i + 0.4) / n), h = size * (0.72 + 0.26 * q(1)), top = [x + Math.cos(a) * r, y + h, z + Math.sin(a) * r]; m.bar([x + Math.cos(a) * r * 0.3, y, z + Math.sin(a) * r * 0.3], top, 0.006, stalk, 3);
    for (let k = 0; k < (fine ? 3 : 1); k++) { const b = a + k * 2.1, R = 0.06 + 0.035 * q(k + 4), c = k ? [top[0] + Math.cos(b) * 0.13, top[1] - 0.05 - 0.1 * q(k + 7), top[2] + Math.sin(b) * 0.13] : top; if (k) m.bar([top[0], top[1] - 0.2, top[2]], c, 0.004, stalk, 3); for (let j = 0, J = fine ? 9 : 1; j < J; j++) { const d = j * 2.39996, e = R * Math.sqrt(j / J) * 1.1, w = fine ? 0.021 : 0.07, p = [c[0] + Math.cos(d) * e, c[1] + 0.012 * (1 - j / J), c[2] + Math.sin(d) * e]; const C = Math.cos(d) * w, S = Math.sin(d) * w, up = w * 0.9; m.blade([[p[0] - C, p[1] + up * 0.6, p[2] - S], [p[0] + S, p[1], p[2] - C], [p[0] + C, p[1] - up * 0.7, p[2] + S], [p[0] - S, p[1], p[2] + C]], unit(C * 9, 0.9, S * 9), gold[(i + j) % 3]); } } } },
  creeper(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size * 1.7, seed, fine, [0x6f8a3a, 0x8a9a44, 0x5f7a34, 0xa08a48, 0x7d9a48].map(flat), 0.3); },
  gazania(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x7a8a5a, 0xf0b020, 0x6a7a48, 0xf4c040, 0xeca01c].map(flat), 0.3, 1.8); },
  // Lampranthus, the ice plant of rockeries here: a low cushion, `size` across, of thin dark leaves almost hidden under open flowers of many narrow petals, each with a pale eye (P1481).
  greengazania(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x6d8050, 0x7a8a5a, 0x5c7044, 0x84945c].map(flat), 0.34, 1.6); if (fine) { PLANTS.flecks(m, x, y, z, size, seed, fine, [0x7c8f58, 0x6a7e4a, 0x93a06a, 0x58693e], 700, 0.026, 0.4); PLANTS.flecks(m, x, y + 0.03, z, size * 0.95, seed + 2, fine, [0xf0b020, 0xf4c040], 9, 0.03, 0.4); } }, // the same, nearly all leaf, a flower here and there (Juliet's Garden, P1655, P635)
  iceplant(m, x, y, z, size, seed, fine, tint = [0xda7cd2, 0xc258ba, 0xeba9e2, 0xcb68c8], cover = 1, eye = 0xf3e2b4) {
    const R = size / 2, H = size * 0.44, U = fine ? 20 : 6, V = fine ? 5 : 3, dark = { layer: LAYER.render, color: lin(cover < 0.5 ? 0x2c3a22 : 0x232c1c) }, lump = (a, b) => 1 + 0.09 * Math.sin(a * 3 + seed) + 0.06 * Math.sin(a * 5 + b * 5 + seed * 2), P = (a, b, k = 1) => { const q = lump(a, b) * k; return [x + Math.cos(a) * Math.cos(b) ** 0.7 * R * q, y - 0.04 + Math.sin(b) * H * q, z + Math.sin(a) * Math.cos(b) ** 0.7 * R * q]; };
    for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) { const q = (u, v) => P(((u % U) / U) * 6.2832, (v / V) * 1.45 - 0.05, 0.93); m.poly([q(i + 1, j), q(i, j), q(i, j + 1), q(i + 1, j + 1)], fine ? { ...dark, color: lin(tint[(i + j) % 4]).map((v, c) => { const t = Math.min(1, cover) * (j ? 0.05 : 0.02); return v * t + dark.color[c] * (1 - t); }) } : { ...dark, color: lin(tint[(i + j) % 4]).map((v, c) => v * 0.42 * Math.min(1, cover) + dark.color[c] * (1 - 0.6 * Math.min(1, cover))) }); }
    if (!fine) return;
    const leaves = [0x46553a, 0x5a6a45, 0x36452e, 0x6b7850].map(flat), looks = tint.map(flat), n = Math.round((cover < 0.5 ? 2600 : 420) * size * size), f = Math.round(1250 * size * size * cover);
    for (let i = 0; i < n; i++) { const a = i * 2.39996 + seed, b = Math.asin((i + 0.5) / n), p = P(a, b, 0.9 + 0.1 * rand(seed + i)), d = unit(p[0] - x, (p[1] - y) * 1.6 + 0.04, p[2] - z), t = rand(seed + i * 3) * 6.28, l = 0.04 + 0.03 * rand(seed + i * 5), s = [Math.cos(t) * 0.005, 0, Math.sin(t) * 0.005]; m.blade([[p[0] - s[0], p[1], p[2] - s[2]], [p[0] + s[0], p[1], p[2] + s[2]], [p[0] + d[0] * l + s[2] * 4, p[1] + d[1] * l, p[2] + d[2] * l - s[0] * 4]], d, leaves[i % 4], [0.55, 0.55, 1.1]); }
    for (let i = 0; i < f; i++) { // the flowers lie open to the sky, thinner towards the foot
      const h = (i + 0.5) / f, a = i * 2.39996 + seed * 1.3 + rand(seed + i) * 0.5, b = Math.asin(Math.min(0.999, h ** 1.05)), p = P(a, b, 1.0 + 0.05 * rand(seed + i * 7)), N = unit((p[0] - x) * 1.1 + (rand(seed + i * 11) - 0.5) * 0.25, (p[1] - y) * 1.1 + 0.22 * R, (p[2] - z) * 1.1 + (rand(seed + i * 13) - 0.5) * 0.25), s = unit(N[1], -N[0], 0), t = [N[1] * s[2] - N[2] * s[1], N[2] * s[0] - N[0] * s[2], N[0] * s[1] - N[1] * s[0]];
      const r = 0.019 + 0.007 * rand(seed + i * 17), k = 0.7 + 0.29 * rand(seed + i * 19), at = (w, q, up) => [0, 1, 2].map((c) => p[c] + (s[c] * Math.cos(w) + t[c] * Math.sin(w)) * q + N[c] * up), look = looks[Math.floor(rand(seed + i * 23) * 4)], w0 = rand(seed + i * 29) * 6.28;
      m.blade(Array.from({ length: 10 }, (_, j) => at(w0 + (j / 10) * 6.2832, j % 2 ? r * 0.76 : r, 0.004)), N, look, Array.from({ length: 10 }, (_, j) => k * (j % 2 ? 0.72 : 1.12)), false); m.blade(Array.from({ length: 4 }, (_, j) => at((j / 4) * 6.2832, r * 0.27, 0.007)), N, flat(eye), null, false);
    }
  },
  redice(m, x, y, z, size, seed, fine) { PLANTS.iceplant(m, x, y, z, size, seed, fine, [0xb81d5e, 0xa4164f, 0xc62f74, 0xb02a86], 1.05, 0xe0a85c); }, // crimson
  purpleice(m, x, y, z, size, seed, fine) { PLANTS.iceplant(m, x, y, z, size, seed, fine, [0xa82aa0, 0x93208f, 0xb93cae, 0x9d2c9c], 0.75, 0xf0d9c0); },
  yellowcrop(m, x, y, z, size, seed, fine) { PLANTS.iceplant(m, x, y, z, size, seed, fine, [0x7c7b3e, 0x626c37, 0x8f8848, 0x6f7540], 1.2, 0xa99b50); }, // a stonecrop with yellow-green rosettes
  iceleaves(m, x, y, z, size, seed, fine) { PLANTS.iceplant(m, x, y, z, size, seed, fine, undefined, 0.12); }, // its shaded side, nearly all leaf
  paleice(m, x, y, z, size, seed, fine) { PLANTS.iceplant(m, x, y, z, size, seed, fine, [0xdcb9b6, 0xe8cfc9, 0xc99fa0, 0xd8b0ae], 0.8, 0xc58a6a); }, // going over
  mauveice(m, x, y, z, size, seed, fine) { PLANTS.iceplant(m, x, y, z, size, seed, fine, [0xc99ad0, 0xb687c2, 0xd8b2de, 0xbf90ca], 0.75, 0xeadfae); }, // pale mauve, full out (P1266)
  // Silver-leaved daisies: a loose mat of narrow grey-green leaves, large white and flushed daisies standing out of it on stalks (P1481).
  arctotis(m, x, y, z, size, seed, fine) {
    const leaf = [0x6f7d5f, 0x87927a, 0x586647, 0x9aa38c].map(flat), petal = [0xf3efec, 0xefe2df, 0xe9c7bd, 0xf5f3ee].map(flat), R = size * 0.55, n = fine ? Math.round(420 * size * size) : 12;
    for (let i = 0; i < n; i++) { const q = rand(seed + i), a = i * 2.39996, r = R * Math.sqrt((i + 0.5) / n); strap(m, x + Math.cos(a) * r, y - 0.02, z + Math.sin(a) * r, a + (q - 0.5) * 2, { long: (0.13 + 0.12 * q) * (1.25 - 0.5 * r / R), wide: fine ? 0.017 : 0.08, lean: 0.25 + 0.7 * rand(seed + i * 3), droop: 0.25, look: leaf[i % 4], bits: 2 }); }
    for (let i = 0, f = Math.round((fine ? 26 : 5) * size); i < f; i++) {
      const a = i * 2.39996 + 1, r = R * Math.sqrt(rand(seed + i * 5)), h = 0.15 + 0.13 * rand(seed + i * 9), p = [x + Math.cos(a) * r * 1.08, y + h, z + Math.sin(a) * r * 1.08], T = [(rand(seed + i * 2) - 0.5) * 0.7, 1, (rand(seed + i * 4) - 0.5) * 0.7], N = unit(...T), w = fine ? 0.034 : 0.06, look = petal[i % 4], at = (t, q, up = 0) => { const c = Math.cos(t) * q, s = Math.sin(t) * q; return [p[0] + c + N[0] * up, p[1] - c * T[0] - s * T[2] + up, p[2] + s + N[2] * up]; };
      if (fine) m.bar([x + Math.cos(a) * r, y, z + Math.sin(a) * r], p, 0.0025, leaf[2], 3); const k = fine ? 18 : 6; m.blade(Array.from({ length: k }, (_, j) => at((j / k) * 6.2832, j % 2 ? w * 0.72 : w)), N, look, Array.from({ length: k }, (_, j) => (j % 2 ? 0.75 : 1.08))); if (fine) m.blade(Array.from({ length: 7 }, (_, j) => at((j / 7) * 6.2832, w * 0.27, 0.005)), N, flat(0x5d4320));
    }
  },
  mesem(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x5f7a40, 0xd77fb6, 0xc85098, 0xdd90c0].map(flat), 0.3, 1.8); },
  // The Canary palm: a thick ringed trunk and a full round head of feathers, each a rib with narrow leaves in a V either side; old ones hang dry.
  palm(m, x, y, z, size, seed, fine, dead = 0.93, wide = 1, reach = 1) { // dead: how far down its fronds are green, of 1; wide: how thick its trunk is; reach: how long its fronds are
    const bark = { layer: LAYER.rubble, color: lin(0x77654f) }, rings = []; for (let i = 0; i <= 8; i++) rings.push([(0.34 - 0.06 * Math.min(1, i / 3)) * wide + (i === 8 ? 0.16 : 0), y - 0.2 + ((size + 0.2) * i) / 8]);
    m.lathe({ x, z, sides: fine ? 11 : 6, rings: [...rings, [0.1, y + size + 0.35]], ...bark });
    const from = m.vertices, n = fine ? 58 : 20, bits = fine ? 9 : 3, green = [0x4f6a34, 0x5f7a3a, 0x47602f].map(flat), dry = flat(0x8f7a4e);
    for (let i = 0; i < n; i++) {
      const q = rand(seed + i), k = (i + 0.5) / n, a = i * 2.39996 + q * 0.3, long = (3.3 + 0.7 * q) * reach, look = k > dead ? dry : green[i % 3], c = Math.cos(a), s = Math.sin(a); let t = 0.12 + 1.75 * k, r = 0.12, h = size + 0.25 - 0.25 * k; const line = [[r, h, t]];
      for (let j = 1; j <= bits; j++) { r += (Math.sin(t) * long) / bits; h += (Math.cos(t) * long) / bits; t += (fine ? 0.13 : 0.29) + 0.05 * q; line.push([r, h, t]); }
      const P = ([u, v], side = 0, up = 0) => [x + c * u - s * side, y + v + up, z + s * u + c * side], w = (j) => 0.62 * Math.sin(Math.PI * Math.min(0.96, 0.16 + (0.84 * j) / bits));
      for (let j = 0; j < bits; j++) {
        m.blade([P(line[j], -0.025), P(line[j], 0.025), P(line[j + 1], 0.015), P(line[j + 1], -0.015)], [0, 1, 0], look);
        for (const e of [1, -1]) {
          if (!fine) { m.blade([P(line[j]), P(line[j + 1]), P(line[j + 1], e * w(j + 1) * 0.8, 0.1), P(line[j], e * w(j) * 0.8, 0.1)], unit(-s * e * 0.4, 0.9, c * e * 0.4), look, [0.5, 0.5, 1, 1]); continue; }
          for (let g = 0; g < 4; g++) { // the leaves, leaning on towards the tip
            const f = (j + g / 4) / bits, A = line[j], B = line[j + 1], at = [A[0] + ((B[0] - A[0]) * g) / 4, A[1] + ((B[1] - A[1]) * g) / 4], on = [at[0] + ((B[0] - A[0]) * bits) / long * 0.045, at[1] + ((B[1] - A[1]) * bits) / long * 0.045], l = w(f * bits), tip = [at[0] + Math.sin(A[2]) * l * 0.75, at[1] + Math.cos(A[2]) * l * 0.75];
            m.blade([P(at), P(on), P(tip, e * l * 0.75, 0.12 - 0.3 * l * rand(seed + i * 7 + j + g))], unit(-s * e * 0.4, 0.9, c * e * 0.4), look, [0.45, 0.45, 1]);
          }
        }
      }
    }
    sways(m, from, [x, y + size + 0.25, z], 0.75, 3.6 * reach);
  },
  // A root crop: big crinkled leaves on pale stalks, standing at the heart and lying over at the outside, the oldest yellowing.
  beet(m, x, y, z, size, seed, fine) {
    const n = fine ? 18 : 5, greens = [0x3a5f2a, 0x47702f, 0x2f5226, 0x557c38].map(flat), rib = flat(0xa9bd7c);
    for (let i = 0; i < n; i++) {
      const q = rand(seed + i), k = (i + 0.5) / n, a = i * 2.39996 + seed + q * 0.5, c = Math.cos(a), s = Math.sin(a), long = size * (0.8 + 0.45 * q), wide = long * (0.19 + 0.09 * rand(seed + i * 3)) * (fine ? 1 : 1.5), look = i === n - 1 && rand(seed) < 0.35 ? flat(0xb5a53e) : greens[(i + (seed * 10 | 0)) % 4];
      let r = 0.02, h = -0.03, t = 0.15 + 0.75 * k; const step = (l, d) => { r += Math.sin(t) * l; h += Math.cos(t) * l; t += d; return [r, h]; }, P = ([u, v], side = 0, up = 0) => [x + c * u - s * side, y + Math.max(0.02, v + up), z + s * u + c * side], root = [r, h];
      const line = [step(long * 0.38, 0.3), step(long * 0.2, 0.4), step(long * 0.24, 0.45 + 0.4 * q), step(long * 0.2, 0)], w = [0.12, 0.85, 1, 0.1];
      if (fine) m.blade([P(root, -0.012), P(root, 0.012), P(line[0], 0.009), P(line[0], -0.009)], unit(c * 0.5, 0.8, s * 0.5), rib, [0.5, 0.5, 1, 1]);
      for (let j = 0; j < 3; j++) for (const e of [1, -1]) { const lift = 0.35 * wide * (0.6 + 0.6 * rand(seed + i * 7 + j + e)); m.blade([P(line[j]), P(line[j + 1]), P(line[j + 1], e * wide * w[j + 1], lift * w[j + 1]), P(line[j], e * wide * w[j], lift * w[j])], unit(c * 0.4 + s * e * 0.35, 0.85, s * 0.4 - c * e * 0.35), look, [0.55 + 0.12 * j, 0.62 + 0.12 * j, 0.95, 0.8]); }
    }
  },
  potato(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x55803a, 0x648f42, 0x4a7034, 0x76984a].map(flat), 0.75, 1.6); },
  marigold(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x5b7d3a, 0x5b7d3a, 0xf07a1c, 0x6a8a44].map(flat), 0.8, 1.2); },
  euryops(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x5b7440, 0xf2c21c, 0xe9b414, 0xf6cd36, 0x6d8448].map(flat), 0.8, fine ? 6 : 1.5); }, // a bush hidden under yellow daisies (P400, P1398)
  poker(m, x, y, z, size, seed, fine) { // red hot pokers over a tuft of straps
    PLANTS.agapanthus(m, x, y, z, size * 0.8, 0.31, false);
    for (let i = 0; i < (fine ? 4 : 2); i++) { const a = rand(seed + i) * 6.28, X = x + 0.3 * Math.cos(a), Z = z + 0.3 * Math.sin(a), h = y + size * (0.95 + 0.25 * rand(seed + i * 3)); m.bar([x, y, z], [X, h, Z], 0.012, STEM, 4); m.lathe({ x: X, z: Z, sides: fine ? 7 : 4, rings: [[0.02, h - 0.02], [0.05, h + 0.02], [0.045, h + 0.14]], ...flat(0xe8c440) }); m.lathe({ x: X, z: Z, sides: fine ? 7 : 4, rings: [[0.045, h + 0.14], [0.03, h + 0.24], [0.005, h + 0.28]], ...flat(0xe07a2c) }); }
  },
  // Fuchsia in flower: small red drops hung over a `bush` planted at the same place, `size` that bush's.
  fuchsia(m, x, y, z, size, seed, fine, tint = [0xc0182c, 0xd83a4c, 0xa01838], many = 70, wide = 0.022) {
    const n = Math.round((fine ? many : 9) * size * size), w = fine ? wide : 0.075, looks = tint.map(flat);
    for (let i = 0; i < n; i++) { const u = 0.1 + 0.88 * rand(seed + i), a = i * 2.39996 + seed, e = Math.sqrt(1 - u * u) * size * 0.8, c = Math.cos(a), s = Math.sin(a), p = [x + c * e, y - 0.12 + u * size * 0.9, z + s * e]; for (const [ax, az] of fine ? [[c, s], [-s, c]] : [[-s, c]]) m.blade([[p[0] - ax * w, p[1], p[2] - az * w], [p[0] + ax * w, p[1], p[2] + az * w], [p[0], p[1] - w * 3.2, p[2]]], unit(c, 0.6, s), looks[i % 3], [1.05, 1.05, 0.8]); }
  },
  // Hydrangea: a leafy bush under round heads of flower, pink going to violet on one plant (P1532). `size` as a bush's.
  palehydrangea(m, x, y, z, size, seed, fine) { PLANTS.hydrangea(m, x, y, z, size, seed, fine, [0xd9b3c8, 0xc79bbd, 0xe2cfd2, 0xb79ac6, 0xd4c9c0], 26); if (fine) PLANTS.flecks(m, x, y, z, size * 0.86, seed, fine, [0x4f6a30, 0x5f7a3a, 0x43592a, 0x6d8748], 420, 0.045); }, // faded pinks over a coat of leaves (P400)
  fadedhydrangea(m, x, y, z, size, seed, fine) { PLANTS.hydrangea(m, x, y, z, size, seed, fine, [0x8f3480, 0x9c7f7a, 0x7d3488, 0xa38a72, 0x93707f], 56, 40, 0.8); if (fine) PLANTS.flecks(m, x, y, z, size * 0.84, seed, fine, [0x5a6a30, 0x6e3f28, 0x6b7a3a, 0x84492c], 620, 0.045); }, // purple and mauve heads going brown among leaves turning red (P1413)
  hydrangea(m, x, y, z, size, seed, fine, tint = [0xb0628a, 0x9a5c9c, 0xc07a94, 0x8468a8, 0xa8587c], many = 34, florets = 26, big = 1) { // florets: more than 26 makes each head of smaller ones, less even, as they look going over
    PLANTS.bush(m, x, y, z, size, seed, fine, [0x4f6a30, 0x5f7a3a, 0x43592a].map(flat));
    const heads = Math.round((fine ? many : 9) * size * size), looks = tint.map(flat);
    for (let h = 0; h < heads; h++) {
      const u = 0.15 + 0.82 * ((h + 0.5) / heads), a = h * 2.39996 + seed, e = Math.sqrt(1 - u * u) * size * 0.66, c = [x + Math.cos(a) * e, y + u * size * 0.76, z + Math.sin(a) * e], R = big * (fine ? 0.075 : 0.13) * (0.8 + 0.5 * rand(seed + h)), look = looks[Math.floor(rand(seed + h * 3) * 5)];
      for (let k = 0, n = fine ? florets : 5; k < n; k++) { const v = 1 - (1.5 * (k + 0.5)) / n, b = k * 2.39996, s = Math.sqrt(1 - v * v), d = [Math.cos(b) * s, v, Math.sin(b) * s], w = R * (fine ? 0.36 * Math.sqrt(26 / florets) : 0.8), D = florets > 26 && fine ? R * (0.6 + 0.6 * rand(seed + h * 7 + k)) : R, p = c.map((q, i) => q + d[i] * D), t = [-d[2], 0, d[0]], l = Math.hypot(...t) || 1, r = t.map((q) => (q / l) * w), o = [d[1] * r[2] - d[2] * r[1], d[2] * r[0] - d[0] * r[2], d[0] * r[1] - d[1] * r[0]]; m.blade([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([g, i]) => p.map((q, j) => q + r[j] * g * 0.7 + o[j] * i * 0.7)), d, look, [0.75, 0.85, 1.1, 1]); }
    }
  },
  roses(m, x, y, z, size, seed, fine) { PLANTS.fuchsia(m, x, y, z, size, seed, fine, [0xc23a72, 0xe6b84a, 0xe9e4d8]); },
  // Small leaves or flowers of other colours over a `bush` at the same place, `size` that bush's. spindle: new leaves orange; russet: red-brown (both P1386); daisies: Cape daisies, white and mauve (P1369).
  flecks(m, x, y, z, size, seed, fine, tint, many, w, low = 0.86) { // `low`: how high it stands for its size; under 0.6 a flat carpet, as thick in the middle as at its edge
    const looks = tint.map(flat), n = Math.round((fine ? many : 10) * size * size); if (!fine) w = 0.08;
    for (let i = 0; i < n; i++) { const v0 = rand(seed + i), u = low < 0.6 ? Math.sqrt(v0) : 0.12 + 0.86 * v0, a = i * 2.39996 + seed, e = Math.sqrt(1 - u * u), d = [Math.cos(a) * e, u, Math.sin(a) * e], r = size * (0.7 + 0.12 * rand(seed + i * 3)), p = [x + d[0] * r, y - 0.1 + u * size * low, z + d[2] * r], t = rand(seed + i * 7) * 6.28, s = [Math.cos(t), 0.3 * Math.sin(t * 2), Math.sin(t)], v = [-s[2] * 0.6 + d[0] * 0.3, 0.75, s[0] * 0.6 + d[2] * 0.3], q = (g, h) => p.map((c, j) => c + s[j] * g * w + v[j] * h * w); m.blade([q(-1, 0), q(0, -1), q(1, 0), q(0, 1)], unit(d[0], d[1] + 0.4, d[2]), looks[i % looks.length]); }
  },
  spindle(m, x, y, z, size, seed, fine) { PLANTS.flecks(m, x, y, z, size, seed, fine, [0xc07a28, 0xa8562a, 0xb8902f, 0x8a6a2c], 1300, 0.026); },
  // A small dark red-purple shrub, twiggy, its leaves standing up (P1234).
  purplebush(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x321b22, 0x28161c, 0x3c2028].map(flat), 0.8, 0.5); if (fine) PLANTS.flecks(m, x, y, z, size, seed, fine, [0x4a2430, 0x582c38, 0x381c28, 0x63393f], 1700, 0.024); },
  russet(m, x, y, z, size, seed, fine) { PLANTS.flecks(m, x, y, z, size, seed, fine, [0x7a3a26, 0x8f4a30, 0x5f3a24, 0x6a5a2c], 1300, 0.026); },
  // A shrub nearly bare after the winter: red-brown stems standing up and out from its foot, small russet leaves along them (P1534).
  twiggy(m, x, y, z, size, seed, fine, tint = [0x6a4f38, 0x54402e, 0x7c6544, 0x626036]) {
    const looks = tint.map(flat), n = Math.round((fine ? 190 : 14) * size * size), w = fine ? 0.006 : 0.05;
    for (let i = 0; i < n; i++) {
      const q = rand(seed + i), a = i * 2.39996 + seed, c = Math.cos(a), s = Math.sin(a), out = size * (0.12 + 0.62 * Math.sqrt(rand(seed + i * 3))), h = size * (0.62 + 0.4 * q) * (1 - 0.35 * (out / size) ** 2), p = [x + c * out * 0.25, y - 0.05, z + s * out * 0.25], k = [x + c * out * 0.7, y + h * 0.55, z + s * out * 0.7], j0 = (rand(seed + i * 9) - 0.5) * 0.3 * size, t = [x + c * out - s * j0, y + h, z + s * out + c * j0], look = looks[i % 4];
      m.blade([[p[0] - s * w, p[1], p[2] + c * w], [p[0] + s * w, p[1], p[2] - c * w], [k[0] + s * w, k[1], k[2] - c * w], t, [k[0] - s * w, k[1], k[2] + c * w]], unit(c * 0.5, 0.8, s * 0.5), look, [0.45, 0.45, 0.85, 1.1, 0.85]);
      if (fine) for (let j = 0; j < 16; j++) { const g = 0.15 + 0.75 * rand(seed + i * 7 + j), e = [0, 1, 2].map((v) => k[v] + (t[v] - k[v]) * g), b = a + j * 2.1, l = 0.035 + 0.02 * q, X = Math.cos(b), Z = Math.sin(b); m.blade([e, [e[0] + X * l - Z * 0.008, e[1] + l * 0.7, e[2] + Z * l + X * 0.008], [e[0] + X * l + Z * 0.008, e[1] + l * 0.7, e[2] + Z * l - X * 0.008]], unit(X * 0.4, 0.8, Z * 0.4), looks[(i + j) % 4], [0.8, 1.05, 1.05]); }
    }
  },
  // Escallonia: small glossy leaves, a pink flower here and there (P1534).
  pinkescallonia(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x2c4420, 0x35502a, 0x263c1c].map(flat), 0.72, 0.4); if (fine) { PLANTS.flecks(m, x, y, z, size * 0.9, seed, fine, [0x3c5c2a, 0x4d7034, 0x2f4a22, 0x5e8040], 1100, 0.03); PLANTS.flecks(m, x, y + 0.02, z, size * 0.92, seed + 3, fine, [0xc07088, 0xd48a9c, 0xa85870], 12, 0.02); } },
  stonecrop(m, x, y, z, size, seed, fine) { PLANTS.flecks(m, x, y, z, size, seed, fine, [0x5f6a38, 0x77804a, 0x4c5a30, 0x6b5a40, 0x68743c], 900, 0.016); }, // (P1393)
  // A tall evergreen shrub of broad shining leaves (P1413).
  laurel(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x35502a, 0x3f5c2f, 0x2f4726].map(flat)); if (fine) PLANTS.flecks(m, x, y, z, size * 0.94, seed, fine, [0x385224, 0x43602a, 0x2e4520, 0x587238, 0x344d23], 480, 0.056); },
  // Alexanders, as thick along St Agnes' banks in spring: broad shining leaves in threes low down, hollow stems, and at their heads domes of yellow-green flowers, each dome of a dozen small ones (P1635). size: how high. The keepers' house has slighter ones of its own, `alexanders`.
  bankalexanders(m, x, y, z, size, seed, fine, heads = [0xc2c848, 0xb0bc3e, 0xd2d45c, 0x9fae38]) {
    const leaf = [0x5a8a2e, 0x699a38, 0x4b7828, 0x78a846].map(flat), bloom = heads.map(flat), n = fine ? 46 : 7, stems = fine ? 13 : 5;
    for (let i = 0; i < n; i++) { // a leaf: three leaflets at the end of its stalk, folded a little along the middle
      const q = rand(seed + i * 1.9), a = i * 2.39996 + seed, r = size * (0.1 + 0.46 * rand(seed + i * 4.1)), h = size * (0.14 + 0.66 * q) * (1.12 - r / size), w = size * (fine ? 0.055 : 0.2) * (0.75 + 0.6 * q), look = leaf[Math.floor(rand(seed + i * 7) * 4)], shade = 0.5 + 0.65 * (h / size);
      if (fine && i % 2) m.bar([x + Math.cos(a) * r * 0.3, y + h * 0.35, z + Math.sin(a) * r * 0.3], [x + Math.cos(a) * r, y + h, z + Math.sin(a) * r], 0.0035, leaf[1], 3);
      for (const t of fine ? [-1.2, 0, 1.2] : [0]) { const c = Math.cos(a + t), s = Math.sin(a + t), P = (u, v, d) => [x + Math.cos(a) * r + c * u - s * v, y + h + d, z + Math.sin(a) * r + s * u + c * v], dip = (0.2 + 0.5 * q) * w; for (const g of [1, -1]) m.blade([P(0, 0, 0), P(w * 0.5, g * w * 0.62, 0.15 * w - dip * 0.3), P(w * 1.2, g * w * 0.6, 0.1 * w - dip * 0.6), P(w * 1.9, 0, -dip)], unit(c * 0.3 + s * g * 0.3, 0.9, s * 0.3 - c * g * 0.3), look, [0.7, 1.1, 1.1, 0.9].map((v) => v * shade)); }
    }
    for (let i = 0; i < stems; i++) { // a head: a dome of small round heads, each of them a pinch of florets
      const q = rand(seed + i * 5.3), a = i * 2.39996 + seed * 2, r = size * (0.05 + 0.46 * Math.sqrt((i + 0.5) / stems)), h = size * (0.68 + 0.34 * q) * (1 - 0.3 * (r / size) ** 2), top = [x + Math.cos(a) * r, y + h, z + Math.sin(a) * r], R = Math.min(0.075, size * 0.07) * (0.7 + 0.5 * rand(seed + i * 8)); m.bar([x + Math.cos(a) * r * 0.3, y, z + Math.sin(a) * r * 0.3], [top[0], top[1] - R, top[2]], fine ? 0.005 : 0.012, leaf[1], 3);
      for (let k = 0, K = fine ? 11 : 3; k < K; k++) { const e = Math.sqrt((k + 0.3) / K), b = k * 2.39996, d = [Math.cos(b) * e, Math.sqrt(1 - e * e * 0.85), Math.sin(b) * e], w = fine ? R * 0.27 : R * 0.8, c = [top[0] + d[0] * R, top[1] - R + d[1] * R * 1.1, top[2] + d[2] * R];
        if (!fine) { m.blade([[c[0] - w, c[1], c[2]], [c[0], c[1] + w * 0.4, c[2] - w], [c[0] + w, c[1], c[2]], [c[0], c[1] + w * 0.4, c[2] + w]], unit(d[0] * 0.6, 0.8, d[2] * 0.6), bloom[(i * 3 + k) % 4]); continue; }
        for (let j = 0; j < 3; j++) { const t = j * 1.0472 + k, C = Math.cos(t) * w, S = Math.sin(t) * w; m.blade([[c[0] - C, c[1] - w * 0.35, c[2] - S], [c[0] + C, c[1] - w * 0.35, c[2] + S], [c[0] + C * 0.6, c[1] + w * 0.75, c[2] + S * 0.6], [c[0] - C * 0.6, c[1] + w * 0.75, c[2] - S * 0.6]], unit(d[0] * 0.5, 0.9, d[2] * 0.5), bloom[(i * 3 + k) % 4], [0.7, 0.7, 1.15, 1.15]); } }
    }
  },
  hogweed(m, x, y, z, size, seed, fine) { PLANTS.bankalexanders(m, x, y, z, size, seed, fine, [0xe9e8dc, 0xdcdccb, 0xf2f0e6, 0xcfd0b8]); }, // the same habit under white heads (P716)
  // A foxglove: a rosette of soft leaves and one tall spire, its bells all hanging to the side the light comes from, smaller towards the tip and the top still in bud (P1687). size: how tall.
  foxglove(m, x, y, z, size, seed, fine) {
    const leaf = [0x5f7c3e, 0x6f8a48, 0x516e36].map(flat), pink = [0xa23a82, 0xb85598, 0x8c2c70].map(flat), way = 0.6 + seed, lean = 0.05 * size * (rand(seed) - 0.3), at = (t) => [x + Math.cos(way) * lean * t * t, y + size * t, z + Math.sin(way) * lean * t * t];
    for (let i = 0; i < (fine ? 9 : 3); i++) strap(m, x, y - 0.02, z, i * 2.4 + seed, { long: 0.26 + 0.1 * rand(seed + i), wide: 0.085, lean: 0.7, droop: 0.35, look: leaf[i % 3], bits: fine ? 4 : 2 });
    m.bar(at(0), at(1), fine ? 0.006 : 0.014, leaf[1], fine ? 5 : 3); if (fine) for (let i = 0; i < 6; i++) { const p = at(0.1 + i * 0.05); strap(m, ...p, i * 2.4 + seed, { long: 0.14 - i * 0.012, wide: 0.045, lean: 0.8, droop: 0.4, look: leaf[i % 3], bits: 2 }); }
    for (let i = 0, n = fine ? 34 : 7; i < n; i++) {
      const t = (i + 0.5) / n, p = at(0.42 + 0.56 * t), a = way + (rand(seed + i * 3) - 0.5) * 3.4, c = Math.cos(a), s = Math.sin(a), l = (fine ? 0.052 : 0.11) * (1 - 0.72 * t), r = l * (fine ? 0.34 : 0.45), look = t > 0.9 ? leaf[1] : pink[i % 3], mouth = Array.from({ length: fine ? 6 : 3 }, (_, k, o = (k / (fine ? 6 : 3)) * 6.2832) => [p[0] + c * (l * 0.8 + r * Math.cos(o) * 0.5) - s * r * Math.sin(o), p[1] - l * 0.62 + r * 0.85 * Math.cos(o), p[2] + s * (l * 0.8 + r * Math.cos(o) * 0.5) + c * r * Math.sin(o)]);
      mouth.forEach((q, k) => { const w = mouth[(k + 1) % mouth.length]; m.blade([p, q, w, w], unit(q[0] + w[0] - 2 * p[0], q[1] + w[1] - 2 * p[1] + l * 1.4, q[2] + w[2] - 2 * p[2]), look, [0.75, 1, 1, 1]); });
    }
  },
  // Thrift: a tight cushion of needle leaves with many bare stalks over it, each under one round pink head, one in five gone to brown paper (P235). size: how far across.
  thrift(m, x, y, z, size, seed, fine, pinks = [0xe8a9c8, 0xdd96ba, 0xf0bdd6, 0xf2cbde, 0xc4a580]) {
    const leaf = [0x5c6f3a, 0x6b7c46, 0x4d6032, 0x7d8552].map(flat), heads = pinks.map(flat), n = fine ? Math.round(150 * size) + 26 : 7;
    for (let i = 0; i < n; i++) { const a = i * 2.39996 + seed, r = 0.42 * size * Math.sqrt((i + 0.5) / n); strap(m, x + Math.cos(a) * r, y - 0.02, z + Math.sin(a) * r, a, { long: fine ? 0.035 + 0.025 * rand(seed + i) : size * 0.3, wide: fine ? 0.006 : 0.05, lean: 0.2 + 0.7 * (i / n), droop: 0.25, look: leaf[i % 4], bits: 2 }); }
    for (let i = 0, k = fine ? Math.round(60 * size) + 4 : 4; i < k; i++) {
      const a = i * 2.39996 + seed * 2, r = 0.46 * size * Math.sqrt((i + 0.5) / k), h = 0.05 + 0.045 * rand(seed + i * 5), c = Math.cos(a), s = Math.sin(a), p = [x + c * r * 1.15, y + h, z + s * r * 1.15], q = fine ? 0.0105 + 0.003 * rand(seed + i) : 0.03, look = heads[i % 5];
      if (fine) m.bar([x + c * r, y, z + s * r], p, 0.0016, leaf[1], 3); m.lathe({ x: p[0], z: p[2], sides: fine ? 7 : 4, rings: [[q * 0.5, p[1] - q * 0.6], [q, p[1]], [q * 0.72, p[1] + q * 0.62], [0, p[1] + q * 0.85]], ...look });
    }
  },
  fadedthrift(m, x, y, z, size, seed, fine) { PLANTS.thrift(m, x, y, z, size, seed, fine, [0xd0a67c, 0xbf9370, 0xdcb78c, 0xb08866, 0xe0a8b8]); }, // thrift when its flowers are over, nearly all brown (P235)
  // Bird's-foot trefoil: a flat mat of tiny leaves in short turf with small bright yellow flowers, some of them orange (P235). size: how far across.
  trefoil(m, x, y, z, size, seed, fine) {
    const leaf = [0x4c6a2c, 0x5a7a34, 0x3f5a26].map(flat), gold = [0xe8c21e, 0xf0cf34, 0xdc9a1c].map(flat);
    for (let i = 0, n = fine ? Math.round(520 * size) : 6; i < n; i++) {
      const a = i * 2.39996 + seed, r = 0.5 * size * Math.sqrt((i + 0.5) / n), bloom = rand(seed + i * 1.7) < 0.13, l = (fine ? (bloom ? 0.0085 : 0.011) : 0.05) * (0.8 + 0.5 * rand(seed + i)), h = y + (bloom ? 0.045 : 0.012 + 0.025 * rand(seed + i * 3)), b = a * 3.1, c = Math.cos(b) * l, s = Math.sin(b) * l, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r, up = bloom ? l * 0.9 : l * 0.3;
      m.blade([[X - c, h, Z - s], [X + s, h + up, Z - c], [X + c, h, Z + s], [X - s, h + up * 0.4, Z + c]], [0, 1, 0], bloom ? gold[i % 3] : leaf[i % 3]);
    }
  },
  // Red valerian: grey-green leaves up slender stems, each ending in a loose head of small deep pink flowers (P980).
  valerian(m, x, y, z, size, seed, fine, pinks = [0x86204c, 0x9c3466, 0x72183e, 0xb0527e], full = 1) {
    const leaf = [0x5b7446, 0x6d8652, 0x4d643b, 0x7a9260].map(flat), pink = pinks.map(flat), n = Math.round((fine ? 52 : 7) * size); if (fine) PLANTS.bush(m, x, y, z, size * 0.6, seed, fine, leaf);
    for (let i = 0; i < n; i++) {
      const q = rand(seed + i * 3), a = i * 2.39996 + seed, k0 = Math.sqrt((i + 0.5) / n), r = 0.5 * size * k0, h = size * (0.5 + 0.34 * q) * (1.05 - 0.55 * k0 * k0), c = Math.cos(a), s = Math.sin(a), at = (t) => [x + c * r * (0.55 + 0.6 * t * t), y + h * t, z + s * r * (0.55 + 0.6 * t * t)];
      if (fine) m.bar(at(0.3), at(1), 0.003, leaf[1], 3);
      for (let k = 0; k < (fine ? 9 : 3); k++) { const t = fine ? 0.1 + 0.095 * k : 0.2 + 0.25 * k, p = at(t), b = k * 1.9 + a, l = (fine ? 0.1 : 0.2) * (1.2 - 0.5 * t) * (0.6 + 0.5 * size), w = l * 0.27, C = Math.cos(b), S = Math.sin(b), d = 0.55 + 0.5 * t; m.blade([p, [p[0] + C * l * 0.5 - S * w, p[1] + l * 0.22, p[2] + S * l * 0.5 + C * w], [p[0] + C * l, p[1] + l * 0.1, p[2] + S * l], [p[0] + C * l * 0.5 + S * w, p[1] + l * 0.22, p[2] + S * l * 0.5 - C * w]], unit(C * 0.4 + c * 0.3, 0.8, S * 0.4 + s * 0.3), leaf[(i + k) % 4], [0.6 * d, d, 1.15 * d, d]); }
      if (q > 0.2) for (let k = 0, top = at(1); k < (fine ? 13 * full : 1); k++) { const b = k * 2.39996, t = k / 13 / full, e = fine ? 0.04 * Math.sqrt(1 - t * t) : 0, w = fine ? 0.016 : 0.06, p = [top[0] + Math.cos(b) * e, top[1] - 0.01 + 0.05 * full * t, top[2] + Math.sin(b) * e]; m.blade([[p[0] - w, p[1], p[2]], [p[0], p[1] + w * 0.8, p[2] - w], [p[0] + w, p[1], p[2]], [p[0], p[1] - w * 0.5, p[2] + w]], unit(Math.cos(b) * 0.6, 0.8, Math.sin(b) * 0.6), pink[(i * 3 + k) % 4]); }
    }
  },
  redvalerian(m, x, y, z, size, seed, fine) { PLANTS.valerian(m, x, y, z, size, seed, fine, [0xa01544, 0xb8265a, 0x86103a, 0xc23a68], 1.8); }, // the crimson kind, each head a long full one (P48)
  // A grey-green evergreen with small stiff leaves, as the coast's hedges are of (P980).
  olearia(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x3c4a2c, 0x465535, 0x33412a].map(flat)); if (fine) PLANTS.flecks(m, x, y, z, size * 0.95, seed, fine, [0x5b6f42, 0x6f8355, 0x4b5f36, 0x8a9a70, 0x647a4a], 950, 0.036); },
  // Gorse in flower: a dark spiny bush, its orange-yellow flowers thickest over the top (P139).
  gorse(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size * 0.85, seed, fine, [0x35431f, 0x425226, 0x2b3718].map(flat)); if (fine) PLANTS.flecks(m, x, y, z, size, seed, fine, [0x4a5f2a, 0x5a7032, 0x38491f, 0x6a5a30], Math.round(1500 * size), 0.026); PLANTS.flecks(m, x, y + size * 0.1, z, size * 0.98, seed + 3, fine, [0xd8940f, 0xe2a41c, 0xc27f12], Math.round((fine ? 420 : 14) * size), fine ? 0.026 : 0.09, 0.9); },
  // Marram: a thin stiff clump of grey-green blades gone straw at their tips, on dunes (P139).
  marram(m, x, y, z, size, seed, fine, tones = MARRAM) { for (let i = 0, n = fine ? 240 : 14; i < n; i++) { const q = rand(seed + i), a = i * 2.39996 + q, r = 0.34 * size * Math.sqrt(i / n); strap(m, x + Math.cos(a) * r, y - 0.03, z + Math.sin(a) * r, a, { long: size * (0.5 + 0.7 * q), wide: fine ? 0.006 : 0.07, lean: 0.05 + 0.6 * rand(seed + i * 5), droop: 0.2 + 0.45 * rand(seed + i * 7), look: tones[i % 4] }); } },
  strawmarram(m, x, y, z, size, seed, fine) { PLANTS.marram(m, x, y, z, size, seed, fine, STRAWMARRAM); }, // marram in spring, last year's straw still thick in it (P151)
  longgrass(m, x, y, z, size, seed, fine) { PLANTS.marram(m, x, y, z, size, seed, fine, LONGGRASS); }, // rough grass left uncut, a little of it gone to straw (P1080)
  // Heathers and other low growth going over: olive leaves with brown ends among them (P1413).
  heathery(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size * 0.95, seed, fine, [0x4a5228, 0x39451f, 0x5a5c2c, 0x4a4426].map(flat)); if (fine) PLANTS.flecks(m, x, y, z, size * 0.95, seed, fine, [0x66702f, 0x4f5c28, 0x7d7a3a, 0x6b4f30, 0x586a2c], 620, 0.036); },
  deadheath(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size * 0.95, seed, fine, [0x5a4c3c, 0x4b3f33, 0x6a5a46].map(flat)); if (fine) PLANTS.flecks(m, x, y, z, size, seed, fine, [0x75654f, 0x86745c, 0x5e5040, 0x938268, 0x6a6a42], 1000, 0.024); }, // a cushion that has died back, grey-brown (P1517)
  leafy(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size * 0.9, seed, fine, [0x35502a, 0x3f5c2f, 0x2f4726].map(flat)); if (fine) PLANTS.flecks(m, x, y, z, size, seed, fine, [0x5f8a34, 0x6f9a3e, 0x4d7630, 0x7fa84a], 560, 0.055); }, // a small shrub under a coat of bright leaves
  bramble(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size * 0.9, seed, fine, [0x26391c, 0x2e4520, 0x1f3018].map(flat)); if (fine) PLANTS.flecks(m, x, y, z, size, seed, fine, [0x35542a, 0x42652f, 0x2b4722, 0x5a7c3c, 0x3a5a30], 620, 0.036); }, // brambles: small dark leaves, a few of them new (P1707)
  petunias(m, x, y, z, size, seed, fine) { PLANTS.flecks(m, x, y, z, size, seed, fine, [0xd02c6e, 0xe0608f, 0xb81c50, 0xe58aa8], 520, 0.05); }, // over a `bush` in a flower box (P1478)
  redpetunias(m, x, y, z, size, seed, fine) { PLANTS.flecks(m, x, y, z, size, seed, fine, [0xa8142a, 0x5f7f34, 0xc02a50, 0x8c1024, 0x4d6c2b, 0xdba9ba, 0x6f8f3c, 0xb01c38], 1900, 0.021); }, // red and a few pale ones among their leaves (P1406)
  pinkice(m, x, y, z, size, seed, fine) { PLANTS.iceplant(m, x, y, z, size, seed, fine, [0xc64fc0, 0xb93cae, 0xd468cd, 0x9c1f48], 0.85, 0xf3dcc6); }, // the brighter kind beside `purpleice`, crimson buds among it (P1374)
  whitepetunias(m, x, y, z, size, seed, fine) { PLANTS.flecks(m, x, y, z, size, seed, fine, [0xf4f3f6, 0xf1eff5, 0xe6e4ec, 0xfbfafa, 0x4d6c2b, 0xefeaf4, 0x5f7f34], 9500, 0.015, 0.8); }, // white, in the Parade's planters (P307), as is the next
  lobelia(m, x, y, z, size, seed, fine) { PLANTS.flecks(m, x, y, z, size, seed, fine, [0x5a46b0, 0x4d3a9c, 0x6f5cc4, 0x52703a, 0x7d6bd0, 0x46348c], 11000, 0.011, 0.75); }, // violet
  purplepetunias(m, x, y, z, size, seed, fine) { PLANTS.flecks(m, x, y, z, size, seed, fine, [0x8a3f9c, 0xa45ab4, 0x5f7f34, 0x74308a, 0xb77cc6, 0x4d6c2b, 0x93489f], 5200, 0.017); }, // over the sills of the cream restaurant (P307)
  goldpetunias(m, x, y, z, size, seed, fine) { PLANTS.flecks(m, x, y, z, size, seed, fine, [0xd9b23a, 0x6a3a90, 0x5f7f34, 0xe2c65c, 0x8553a6, 0x4d6c2b], 1300, 0.02); }, // yellow and violet (P1406)
  // A giant echium, `size` tall, in the spring before its flowers open: a tower of short green leaves set close, white buds between, long leaves hanging about its foot (P1406).
  greenechium(m, x, y, z, size, seed, fine) {
    const foot = size * 0.17, R = 0.07 + 0.045 * size, n = fine ? 3600 : 60, looks = [0x86883c, 0x9ca04c, 0x6c7030, 0xb0b262].map(flat), bud = flat(0xe4e6d8), wide = (k) => R * Math.min(1, k * 7 + 0.45) * (1 - k) ** 0.62 + 0.012, lean = (h) => x + 0.022 * h * Math.sin(seed);
    m.lathe({ x, z, sides: fine ? 9 : 5, rings: [[0.05, y - 0.1], [0.045, y + foot], ...[0.04, 0.3, 0.6, 0.85].map((k) => [wide(k) * 0.72, y + foot + (size - foot) * k]), [0.008, y + size]], ...flat(0x35451d) });
    for (let i = 0; i < n; i++) { const k = ((i + 0.5) / n) ** 1.12, h = foot + (size - foot) * k, r = wide(k), a = i * 2.39996 + 0.9 * rand(seed + i * 7), c = Math.cos(a), s = Math.sin(a), q = rand(seed + i), l = (fine ? 0.05 : 0.16) * (0.7 + 0.6 * q) * (1 - 0.4 * k), w = fine ? 0.014 : 0.06, X = lean(h) + c * r * 0.66, Z = z + s * r * 0.66; m.blade([[X - s * w, y + h, Z + c * w], [X + s * w, y + h, Z - c * w], [X + c * l, y + h + l * (0.25 + 0.5 * q), Z + s * l]], unit(c, 0.45, s), looks[i % 4], [0.7, 0.7, 1.15]); if (fine && i % 3 === 0 && k < 0.86) { const e = 0.008, p = [lean(h) + c * (r * 0.66 + 0.05), y + h, Z + s * 0.05]; m.blade([[p[0] - s * e, p[1], p[2] + c * e], [p[0], p[1] - e, p[2]], [p[0] + s * e, p[1], p[2] - c * e], [p[0], p[1] + e, p[2]]], unit(c, 0.3, s), bud, null, false); } }
    for (let i = 0, e = fine ? 74 : 9; i < e; i++) { const k = i / e, h = foot * 0.75 + (size * 0.52 - foot) * k ** 1.3, q = rand(seed + i * 3); strap(m, lean(h), y + h, z, i * 2.39996, { long: (0.62 - 0.3 * k) * (0.75 + 0.4 * q), wide: (fine ? 0.055 : 0.13) * (1 - 0.35 * k), lean: 1.1 + 0.25 * q, droop: 0.75 - 0.35 * k, look: flat([0x8a9250, 0x757d3e, 0x9ea566][i % 3]) }); }
  },
  // A low mound under open daisies, each with its ring of petals and a yellow eye: pale pink, white and here and there magenta (P1406).
  pinkdaisies(m, x, y, z, size, seed, fine, tint = [0xe9bcc8, 0xf0cfd6, 0xe4a9ba, 0xf1e6e4, 0xedc4cd, 0xe7b3c2], many = 420) {
    PLANTS.bush(m, x, y, z, fine ? size * 0.78 : Math.max(0.84, size), seed, fine, [0x4c6a30, 0x5a7838, 0x3f5a28].map(flat), 0.72, fine ? 0.3 : 1); if (!fine) { PLANTS.flecks(m, x, y, z, size, seed, true, tint, 30, 0.045); return; } PLANTS.flecks(m, x, y, z, size, seed, fine, [0x5f8038, 0x4d6c2e, 0x739446, 0x3f5c26], 2300, 0.018);
    const looks = tint.map(flat), eye = flat(0xc99a24), n = Math.round(many * size * size);
    for (let i = 0; i < n; i++) {
      const u = 0.2 + 0.79 * rand(seed + i), a = i * 2.39996 + seed, e = Math.sqrt(1 - u * u), r = size * (0.86 + 0.07 * rand(seed + i * 3)), p = [x + Math.cos(a) * e * r, y - 0.06 + u * size * 0.86, z + Math.sin(a) * e * r], N = unit(Math.cos(a) * e + (rand(seed + i * 5) - 0.5) * 0.5, u + 0.35, Math.sin(a) * e + (rand(seed + i * 7) - 0.5) * 0.5), s = unit(N[1], -N[0], 0), t = [N[1] * s[2] - N[2] * s[1], N[2] * s[0] - N[0] * s[2], N[0] * s[1] - N[1] * s[0]];
      const R = 0.019 + 0.008 * rand(seed + i * 11), at = (w, q, up) => [0, 1, 2].map((c) => p[c] + (s[c] * Math.cos(w) + t[c] * Math.sin(w)) * q + N[c] * up);
      m.blade(Array.from({ length: 16 }, (_, j) => at((j / 16) * 6.2832, j % 2 ? R * 0.7 : R, 0)), N, looks[(i * 7) % looks.length], Array.from({ length: 16 }, (_, j) => (j % 2 ? 0.82 : 1.05)), false); m.blade(Array.from({ length: 5 }, (_, j) => at((j / 5) * 6.2832, R * 0.34, 0.004)), N, eye, null, false);
    }
  },
  fewdaisies(m, x, y, z, size, seed, fine) { PLANTS.pinkdaisies(m, x, y, z, size, seed, fine, [0xf1ece8, 0xedd3da, 0xf3f0ea, 0xb44a9e, 0xe9bcc8], 190); }, // the same with more leaf than flower, magenta ones among them
  // A hedge of thick shining leaves, yellow-green at the tips (P1406).
  glossleaf(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, fine ? size * 0.78 : Math.max(0.84, size), seed, fine, [0x6c8228, 0x7f9632, 0x566f22].map(flat), 0.72, fine ? 0.3 : 1); if (fine) PLANTS.flecks(m, x, y, z, size, seed, fine, [0x86982c, 0x9dae3a, 0x6a7f26, 0xb0bd4c, 0x52691f, 0x778e2a], 2600, 0.02); },
  // Ox-eye daisies `size` high: thin stems leaning every way out of a low tuft of leaves, each with a white flower round a yellow eye (P702).
  oxeye(m, x, y, z, size, seed, fine) {
    const leaf = [0x5a7038, 0x6b8144, 0x4b6030].map(flat), white = flat(0xf4f4ee), eye = flat(0xd9a92a), n = fine ? 16 : 4;
    for (let i = 0; i < (fine ? 30 : 5); i++) { const q = rand(seed + i * 1.9), a = i * 2.4 + q; strap(m, x + Math.cos(a) * 0.12 * size, y - 0.02, z + Math.sin(a) * 0.12 * size, a, { long: size * (0.3 + 0.35 * q), wide: fine ? 0.022 : 0.07, lean: 0.25 + 0.6 * q, droop: 0.25, look: leaf[i % 3], parts: 2 }); }
    for (let i = 0; i < n; i++) {
      const q = rand(seed + i * 3.1), a = i * 2.4 + q * 2, r = size * (0.12 + 0.42 * rand(seed + i * 5.3)), h = size * (0.66 + 0.4 * q), c = Math.cos(a), s = Math.sin(a), T = [x + c * r, y + h, z + s * r], w = 0.005, R = (fine ? 0.027 : 0.05) * (0.85 + 0.35 * q), t = 0.35 + 0.5 * rand(seed + i * 7.7);
      if (fine) m.blade([[x + c * r * 0.25 - s * w, y, z + s * r * 0.25 + c * w], [x + c * r * 0.25 + s * w, y, z + s * r * 0.25 - c * w], [T[0] + s * w, T[1], T[2] - c * w], [T[0] - s * w, T[1], T[2] + c * w]], [c, 0.4, s], leaf[i % 3], [0.7, 0.7, 1, 1]);
      const at = (k, e, up = 0) => { const p = Math.cos(k) * e, v = Math.sin(k) * e; return [T[0] + c * p * (1 - t * 0.5) - s * v, T[1] - p * t + up, T[2] + s * p * (1 - t * 0.5) + c * v]; }; for (let k = 0; k < (fine ? 3 : 1); k++) { const b = (k * Math.PI) / 3; m.blade([at(b - 0.35, R), at(b + 0.35, R), at(b + Math.PI - 0.35, R), at(b + Math.PI + 0.35, R)], [c * t, 1, s * t], white, [1, 1, 1, 1]); }
      if (fine) m.blade([0, 1, 2, 3].map((k) => at(k * 1.57, R * 0.38, 0.004)), [c * t, 1, s * t], eye, [1, 1, 1, 1]);
    }
  },
  // Hare's-tail grass `size` high: fine leaves and many small cream heads like tails on thin stems (P702).
  harestail(m, x, y, z, size, seed, fine) {
    const leaf = [0x8a9a4e, 0x9aa75c, 0x748542].map(flat), head = [0xe6ddbd, 0xd9ccaa, 0xefe8cf].map(flat), n = fine ? 46 : 7;
    for (let i = 0; i < (fine ? 70 : 8); i++) { const q = rand(seed + i * 1.9), a = i * 2.4 + q; strap(m, x + Math.cos(a) * 0.14 * size * q, y - 0.02, z + Math.sin(a) * 0.14 * size * q, a, { long: size * (0.45 + 0.4 * q), wide: fine ? 0.009 : 0.05, lean: 0.12 + 0.45 * q, droop: 0.2, look: leaf[i % 3], parts: 2 }); }
    for (let i = 0; i < n; i++) {
      const q = rand(seed + i * 3.1), a = i * 2.4 + q * 2, r = size * (0.05 + 0.36 * rand(seed + i * 5.3)), h = size * (0.6 + 0.42 * q), c = Math.cos(a), s = Math.sin(a), T = [x + c * r, y + h, z + s * r], w = 0.003, l = fine ? 0.034 : 0.09;
      if (fine) m.blade([[x + c * r * 0.2 - s * w, y, z + s * r * 0.2 + c * w], [x + c * r * 0.2 + s * w, y, z + s * r * 0.2 - c * w], [T[0] + s * w, T[1], T[2] - c * w], [T[0] - s * w, T[1], T[2] + c * w]], [c, 0.4, s], leaf[1], [0.8, 0.8, 1, 1]);
      m.bar(T, [T[0] + c * 0.01, T[1] + l, T[2] + s * 0.01], fine ? 0.0095 : 0.02, head[i % 3], fine ? 5 : 3);
    }
  },
  // A great tussock of thin leaves, arching over all round (P1374).
  tussock(m, x, y, z, size, seed, fine, tint = [0x4f6a2e, 0x6a8038, 0x3c5424, 0x869048, 0x5a7432]) { for (let i = 0, n = fine ? 620 : 26; i < n; i++) { const q = rand(seed + i), a = i * 2.39996 + q, k = i / n, r = 0.24 * size * Math.sqrt(k); strap(m, x + Math.cos(a) * r, y - 0.03, z + Math.sin(a) * r, a, { long: size * (0.8 + 0.5 * q), wide: fine ? 0.014 : 0.08, lean: 0.1 + 0.75 * k + 0.2 * q, droop: 0.28 + 0.3 * rand(seed + i * 7), look: flat(tint[i % 5]), bits: fine ? 5 : 2 }); } },
  strawtussock(m, x, y, z, size, seed, fine) { PLANTS.tussock(m, x, y, z, size, seed, fine, [0xa39a5c, 0x8a8f48, 0xb8ab72, 0x6f7d3a, 0xc2b684]); }, // the same in winter, most of it straw (P787)
  // The seaside rose, Rosa rugosa: fresh crinkled leaves, a few magenta flowers standing at the ends of its shoots (P1374).
  rugosa(m, x, y, z, size, seed, fine) {
    PLANTS.bush(m, x, y, z, fine ? size * 0.72 : Math.max(0.84, size * 0.95), seed, fine, [0x3c5a26, 0x48682c, 0x33501f].map(flat), 0.72, fine ? 0.3 : 1); if (!fine) return; PLANTS.flecks(m, x, y, z, size * 0.95, seed, fine, [0x6a8c34, 0x7c9e40, 0x587a2c, 0x8fae4e, 0x4a6a28], 2100, 0.024);
    for (let i = 0, n = Math.round(11 * size); i < n; i++) { const u = 0.35 + 0.63 * rand(seed + i), a = i * 2.39996 + seed, e = Math.sqrt(1 - u * u), q = size * (0.72 + 0.1 * rand(seed + i * 3)), p = [x + Math.cos(a) * e * q, y - 0.05 + u * size * 0.84, z + Math.sin(a) * e * q], root = [x + Math.cos(a) * e * q * 0.6, y + u * size * 0.45, z + Math.sin(a) * e * q * 0.6]; m.bar(root, p, 0.005, flat(0x5c6b34), 3); const N = unit(Math.cos(a) * e + 0.01, u + 0.1, Math.sin(a) * e), S = unit(N[1], -N[0], 0), T = [N[1] * S[2] - N[2] * S[1], N[2] * S[0] - N[0] * S[2], N[0] * S[1] - N[1] * S[0]], on = (w, q, h) => [0, 1, 2].map((c) => p[c] + (S[c] * Math.cos(w) + T[c] * Math.sin(w)) * q + N[c] * h); for (let k = 0; k < 5; k++) { const b = k * 1.2566; m.blade([p, on(b - 0.6, 0.036, 0.012), on(b, 0.044, 0.018), on(b + 0.6, 0.036, 0.012)], N, flat([0xb01562, 0xc42a78, 0x9a0f54][k % 3]), [0.7, 1, 1.15, 1]); } m.blade([on(0, 0.01, 0.012), on(2.1, 0.01, 0.012), on(4.2, 0.01, 0.012)], N, flat(0xd8b040), null, false); }
  },
  darkpetunias(m, x, y, z, size, seed, fine) { PLANTS.flecks(m, x, y, z, size, seed, fine, [0x4a2c6e, 0x6a3f8c, 0x39245a, 0x7d5a9c], 380, 0.05); },
  daisies(m, x, y, z, size, seed, fine) { PLANTS.flecks(m, x, y, z, size, seed, fine, [0xf4f0f4, 0xe6cfe6, 0xf6f4f2, 0xd9b4d6], 130, 0.032); },
  // Daisies out in mown turf, a patch `size` in radius (P1091): each a small white disc just over the grass. Close to only.
  turfdaisies(m, x, y, z, size, seed, fine) {
    if (!fine) return; const n = Math.round(150 * size * size); for (let i = 0; i < n; i++) { const a = i * 2.39996 + seed, r = size * Math.sqrt((i + rand(seed + i)) / n), h = 0.045 + 0.035 * rand(seed + i * 3), w = 0.009 + 0.006 * rand(seed + i * 5), px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r, t = 0.012 * (rand(seed + i * 7) - 0.5); m.blade(Array.from({ length: 6 }, (_, k) => [px + w * Math.cos(k * 1.0472), y + h + t * Math.cos(k * 1.0472), pz - w * Math.sin(k * 1.0472)]), [0, 1, 0], WHITE, null, true); }
  },
  // Yellow-edged euonymus, clipped round: gold leaves over green ones (P1412).
  euonymus(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0xc9b52c, 0x7d8f34, 0xd8c640, 0x5d7430].map(flat)); if (fine) PLANTS.flecks(m, x, y, z, size * 0.84, seed, fine, [0xd2be34, 0xbba92c, 0xddcd50, 0x98982e, 0x7c8a30], 1100, 0.03); },
  // Rosemary and its like: a dark mound of thin upright shoots (P1412).
  rosemary(m, x, y, z, size, seed, fine) {
    PLANTS.bush(m, x, y, z, size, seed, fine, [0x3a4c26, 0x46592b, 0x31421f, 0x546a34].map(flat)); if (!fine) return;
    const looks = [0x4c6430, 0x3c5028, 0x5d7838, 0x465a2c].map(flat); for (let i = 0, n = Math.round(420 * size * size); i < n; i++) { const u = (i + 0.5) / n, a = i * 2.39996 + seed, e = Math.sqrt(1 - u * u * 0.9), c = Math.cos(a), s = Math.sin(a), r = e * size * 0.6; strap(m, x + c * r, y - 0.05 + u * size * 0.7, z + s * r, a, { long: size * (0.1 + 0.1 * rand(seed + i)), wide: 0.024, lean: 0.1 + 0.8 * e * rand(seed + i * 3), droop: 0, look: looks[i % looks.length], bits: 1 }); }
  },
  // A feathery evergreen with fine pale leaves, its outer shoots bending over and dead twigs showing under it (P1421). `size`: how broad it is.
  // The same in the yellow-green of new growth (P702).
  limefeather(m, x, y, z, size, seed, fine) { PLANTS.featherbush(m, x, y, z, size, seed, fine, [0x8fb344, 0x7da238, 0xa2c255, 0x6d9132, 0xb0cb66], 0x45602a); },
  olivefeather(m, x, y, z, size, seed, fine) { PLANTS.featherbush(m, x, y, z, size, seed, fine, [0x5f5626, 0x6d6430, 0x514b22, 0x77673a, 0x48451f], 0x2f2a14); }, // brown olive, a great fine-leaved bush (P171)
  featherbush(m, x, y, z, size, seed, fine, tones = [0x8a9a4a, 0x77883c, 0x9aa85a, 0x66783a, 0xa5ad62], under = 0x3f4a24) {
    if (!fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x71803c, 0x5d6d33, 0x84904a, 0x66753a].map(flat), 0.8); return; }
    const looks = tones.map(flat), dry = flat(0x6a5440), core = { layer: LAYER.render, color: lin(under) }, S = 9, R = size * 0.2, q = (i, k) => { const a = (i / S) * 6.2832 + seed, j = 0.8 + 0.4 * rand(seed + (i % S) * 3 + k); return [x + Math.cos(a) * R * [0.5, 1, 0.75][k] * j, y + size * [0.05, 0.2, 0.36][k] * j, z + Math.sin(a) * R * [0.5, 1, 0.75][k] * j]; };
    for (let i = 0; i < S; i++) { for (let k = 0; k < 2; k++) m.poly([q(i + 1, k), q(i, k), q(i, k + 1), q(i + 1, k + 1)], core); m.poly([q(i + 1, 2), q(i, 2), [x, y + size * 0.42, z]], core); }
    for (let i = 0; i < 16 * size; i++) { const a = i * 2.39996 + seed, r = size * (0.4 + 0.12 * rand(seed + i)); m.bar([x + Math.cos(a) * 0.04, y, z + Math.sin(a) * 0.04], [x + Math.cos(a) * r, y + size * (0.12 + 0.2 * rand(seed + i * 5)), z + Math.sin(a) * r], 0.005, dry, 3); }
    for (let i = 0, n = Math.round(620 * size * size); i < n; i++) { // a shoot starts on the mound, runs out and up, and is feathered to its tip
      const u = ((i + 0.5) / n) ** 0.85, a = i * 2.39996 + seed, e = Math.sqrt(1 - u * u), c = Math.cos(a), t = Math.sin(a), f = 0.45 + 0.47 * Math.sqrt(rand(seed + i)), L = size * (0.17 + 0.13 * rand(seed + i * 3)), P = [x + c * e * size * 0.5 * f, y + size * (0.16 + 0.55 * u * f), z + t * e * size * 0.5 * f], g = unit(c * e * 0.8 + 0.5 * (rand(seed + i * 7) - 0.5), 0.75, t * e * 0.8 + 0.5 * (rand(seed + i * 11) - 0.5)), look = looks[(i * 7) % 5], N = unit(c * e, 0.6 + u, t * e);
      const at = (k) => [P[0] + g[0] * L * k, P[1] + g[1] * L * k - 0.25 * L * k * k * e, P[2] + g[2] * L * k], B = 13;
      for (let j = 0; j < B; j++) { const k = (j + 0.5) / B, p = at(k), b = j * 2.39996 + i, l = 0.04 * (1.15 - 0.6 * k), h = 0.0075, d = unit(Math.cos(b) + g[0] * 0.9, g[1] * 0.9, Math.sin(b) + g[2] * 0.9), w = [-Math.sin(b) * h, 0, Math.cos(b) * h], v = (0.5 + 0.34 * u) * (0.7 + 0.55 * k) * (0.35 + 0.75 * f); m.blade([[p[0] - w[0], p[1], p[2] - w[2]], [p[0] + w[0], p[1], p[2] + w[2]], [p[0] + d[0] * l, p[1] + d[1] * l, p[2] + d[2] * l]], N, look, [v * 0.85, v * 0.85, v * 1.25]); }
    }
  },
  // A camellia grown into a small tree: bare forking stems, a broad open crown of dark glossy leaves, a few red flowers (P1421). `size`: how tall it is.
  camelliatree(m, x, y, z, size, seed, fine) {
    const R = size * 0.42, mid = y + size * 0.68, H = size * 0.3, bark = { layer: LAYER.render, color: lin(0x6b5c48) };
    if (!fine) { m.lathe({ x, z, sides: 6, rings: [[0.05, y], [0.05, mid - H], [R * 0.75, mid - H * 0.5], [R, mid + H * 0.1], [R * 0.6, mid + H * 0.75], [0.001, mid + H]], layer: LAYER.render, color: lin(0x2f4526) }); return; }
    const looks = [0x35522a, 0x2b4623, 0x446333, 0x3a5a2b, 0x5f7c3a].map(flat), tips = [], limb = (a, b, r) => m.bar(a, b, r, bark, 5), fork = [x + 0.03, y + size * 0.2, z]; limb([x, y - 0.05, z], fork, 0.045);
    for (let i = 0; i < 6; i++) { // six limbs from the fork, each parting in four: the leaves sit round their ends, so sky shows between
      const a = i * 1.0472 + 0.5 * rand(seed + i), r = R * (0.42 + 0.2 * rand(seed + i * 3)), e = [x + Math.cos(a) * r, mid - H * 0.35 + 0.1 * rand(seed + i * 5), z + Math.sin(a) * r]; const b0 = [(fork[0] + e[0]) / 2 + 0.07 * Math.cos(a + 1.6), (fork[1] + e[1]) / 2 - 0.06, (fork[2] + e[2]) / 2 + 0.07 * Math.sin(a + 1.6)]; limb(fork, b0, 0.024); limb(b0, e, 0.017);
      for (let j = 0; j < 4; j++) { const b = a + (j - 1.5) * 0.75, q = R * (0.26 + 0.24 * rand(seed + i * 7 + j)), t = [e[0] + Math.cos(b) * q, mid + H * (-0.35 + 0.95 * rand(seed + i * 11 + j * 3)), e[2] + Math.sin(b) * q]; limb(e, t, 0.01); tips.push(t); }
    }
    for (const [a, r, h] of [[0.9, 0.75, -0.55], [3.0, 0.8, -0.6], [5.2, 0.75, -0.5], [0.4, 0.1, 0.62], [2.5, 0.25, 0.55], [4.6, 0.25, 0.6], [1.5, 0.35, 0.35], [3.5, 0.1, 0.25], [5.6, 0.42, 0.3]]) { const t = [x + Math.cos(a) * R * r, mid + H * h, z + Math.sin(a) * R * r]; tips.push(t); }
    tips.forEach((t, g) => { for (let i = 0; i < 130; i++) { // each leaf two halves folded along its rib
      const u = 1 - (2 * (i + 0.5)) / 130, a = i * 2.39996 + g, e = Math.sqrt(1 - u * u), j = (0.07 + 0.2 * Math.sqrt(rand(seed + g * 9 + i))) * size / 2.2, d = [Math.cos(a) * e, u, Math.sin(a) * e], p = [t[0] + d[0] * j * 1.25, t[1] + d[1] * j * 0.85, t[2] + d[2] * j * 1.25], l = 0.09 + 0.035 * rand(i + g), w = l * 0.32, f = unit(d[0] + 0.6 * Math.cos(i), 0.35 - 1.3 * rand(i * 3 + g), d[2] + 0.6 * Math.sin(i)), s = unit(-f[2], 0.8 * Math.sin(i * 1.3), f[0]), N = unit(d[0] * 0.4, 1, d[2] * 0.4), c = Math.min(1, Math.max(0, (p[1] - mid + H) / (2 * H))), v = (0.4 + 0.62 * c) * (0.8 + 0.4 * rand(i * 5 + g)), look = looks[rand(i * 7 + g) > 0.9 ? 4 : i % 4];
      const o = (k, side, drop) => [p[0] + f[0] * l * k + s[0] * w * side, p[1] + f[1] * l * k + s[1] * w * side + drop, p[2] + f[2] * l * k + s[2] * w * side], tip = o(1, 0, -0.01); for (const h of [1, -1]) m.blade([p, o(0.5, h, 0.008), tip], unit(N[0] - s[0] * 0.35 * h, N[1], N[2] - s[2] * 0.35 * h), look, [v * 0.8, v, v * 1.1]);
    } });
    for (let i = 0; i < 7; i++) { const t = tips[(i * 5 + 2) % tips.length], a = i * 2.4, o = [t[0] + Math.cos(a) * 0.17, t[1] + 0.05, t[2] + Math.sin(a) * 0.17], look = flat([0xb51f3c, 0xc62f4c, 0x9c1a34][i % 3]); for (let k = 0; k < 7; k++) { const b = k * 0.8976, c = Math.cos(b), q = Math.sin(b); m.blade([o, [o[0] + 0.045 * Math.cos(b - 0.5), o[1] + 0.022, o[2] + 0.045 * Math.sin(b - 0.5)], [o[0] + 0.052 * c, o[1] + 0.018, o[2] + 0.052 * q], [o[0] + 0.045 * Math.cos(b + 0.5), o[1] + 0.022, o[2] + 0.045 * Math.sin(b + 0.5)]], unit(c * 0.3, 1, q * 0.3), look, [0.6, 1, 1.1, 1]); } m.blade([0, 1, 2, 3].map((k) => [o[0] + 0.014 * Math.cos(k * 1.57), o[1] + 0.026, o[2] + 0.014 * Math.sin(k * 1.57)]), [0, 1, 0], flat(0xd9b53a)); }
  },
  // One leafy end of a big old tree's bough: a loose ball of separate dark glossy leaves with sky between, `size` across its half. Put some dozens on your own stems (P1356; `bigTree` in seabreeze.js).
  bough(m, x, y, z, size, seed, fine) {
    if (!fine) { PLANTS.bush(m, x, y - size * 0.5, z, size * 1.3, seed, fine, [0x35472a, 0x2c3c23, 0x40522f].map(flat)); return; }
    const looks = [0x4a5a28, 0x3c4b20, 0x5a6b32, 0x4f612a, 0x788a40].map(flat), n = Math.round(330 * size * size + 90);
    for (let i = 0; i < n; i++) {
      const u = 1 - (2 * (i + 0.5)) / n, a = i * 2.39996 + seed, e = Math.sqrt(1 - u * u), j = size * (0.3 + 0.75 * Math.sqrt(rand(seed + i))), d = [Math.cos(a) * e, u, Math.sin(a) * e], p = [x + d[0] * j, y + d[1] * j * 0.8, z + d[2] * j], l = 0.13 + 0.07 * rand(i + seed), w = l * 0.3, f = unit(d[0] + 0.7 * Math.cos(i), 0.5 - 1.2 * rand(i * 3 + seed), d[2] + 0.7 * Math.sin(i)), q = unit(-f[2], 0.8 * Math.sin(i * 1.3), f[0]), N = unit(d[0] * 0.6, 0.9, d[2] * 0.6), v = (0.62 + 0.38 * u) * (0.75 + 0.45 * rand(i * 5 + seed)), look = looks[rand(i * 7 + seed) > 0.92 ? 4 : i % 4];
      m.blade([p, [p[0] + f[0] * l * 0.5 + q[0] * w, p[1] + f[1] * l * 0.5 + q[1] * w, p[2] + f[2] * l * 0.5 + q[2] * w], [p[0] + f[0] * l, p[1] + f[1] * l, p[2] + f[2] * l], [p[0] + f[0] * l * 0.5 - q[0] * w, p[1] + f[1] * l * 0.5 - q[1] * w, p[2] + f[2] * l * 0.5 - q[2] * w]], N, look, [v * 0.85, v, v * 1.15, v]);
    }
  },
  // From the bank before the Coastguard Cottages, St Agnes (P47, P477): a silver-leaved shrub with a few yellow daisies and dead twigs in it; the upright fleshy fingers and magenta flowers of a sour fig;
  // a stonecrop gone olive and rust; a big evergreen with glossy yellow-green leaves.
  silverbush(m, x, y, z, size, seed, fine) {
    PLANTS.bush(m, x, y, z, size, seed, fine, [0x6d7259, 0x80866c, 0x575d45, 0x93987f].map(flat), 0.8, 0.9); if (!fine) return;
    PLANTS.flecks(m, x, y, z, size * 0.92, seed, fine, [0x8d927b, 0xa4a893, 0x72785f, 0x60664c, 0xb4b7a6], 2300, 0.022); PLANTS.flecks(m, x, y, z, size * 0.95, seed + 3, fine, [0xe8c21c, 0xf0cf30], 7, 0.03);
    const twig = flat(0x8a7a68); for (let i = 0; i < 9 * size; i++) { const a = i * 2.4 + seed, r = 0.45 * size, h = size * (0.55 + 0.4 * rand(seed + i)), p = [x + Math.cos(a) * r, y + h * 0.75, z + Math.sin(a) * r], q = [p[0] + Math.cos(a + 1) * 0.12, y + h + 0.16 * size, p[2] + Math.sin(a + 1) * 0.12]; m.bar(p, q, 0.004, twig, 3); m.bar(q, [q[0] + 0.07 * Math.cos(i), q[1] + 0.09, q[2] + 0.07 * Math.sin(i)], 0.0025, twig, 3); }
  },
  sourfig(m, x, y, z, size, seed, fine) {
    const leaf = [0x4d6b2e, 0x5f7f36, 0x42602a, 0x7a7a38, 0x8a5234].map(flat), n = fine ? Math.round(900 * size * size) : 14, R = size * 0.6, H = size * 0.4; if (fine) PLANTS.bush(m, x, y, z, size * 0.8, seed, fine, [0x4d6b2e, 0x3f5a28].map(flat), 0.5, 0.3);
    for (let i = 0; i < n; i++) { const u = Math.sqrt((i + 0.5) / n), a = i * 2.39996 + seed, q = rand(seed + i), e = Math.sqrt(1 - u * u * 0.96); strap(m, x + Math.cos(a) * u * R, y - 0.04 + H * e, z + Math.sin(a) * u * R, a + q * 3, { long: (fine ? 0.085 : 0.3) * (0.7 + 0.6 * q), wide: fine ? 0.015 : 0.12, lean: 0.15 + 0.55 * u * rand(seed + i * 3), droop: 0.05, look: leaf[Math.floor(q * q * 5)], bits: 2, tip: 1.2 }); }
    for (let i = 0, f = Math.round(11 * size); i < f; i++) { const a = i * 2.39996 + 1, u = Math.sqrt(rand(seed + i * 5)), p = [x + Math.cos(a) * u * R, y + H * Math.sqrt(1 - u * u * 0.96) + 0.05, z + Math.sin(a) * u * R], T = [Math.cos(a) * u * 0.6, 1, Math.sin(a) * u * 0.6], N = unit(...T), r = fine ? 0.036 : 0.08, k = fine ? 20 : 5; m.blade(Array.from({ length: k }, (_, j) => { const w = (j / k) * 6.2832, q = j % 2 ? r * 0.7 : r, c = Math.cos(w) * q, s = Math.sin(w) * q; return [p[0] + c, p[1] - c * T[0] - s * T[2], p[2] + s]; }), N, flat([0xc937a4, 0xd850b4, 0xb42c94][i % 3]), Array.from({ length: k }, (_, j) => (j % 2 ? 0.75 : 1.1))); if (fine) m.blade([0, 1, 2, 3].map((j) => [p[0] + Math.cos(j * 1.57) * 0.009, p[1] + 0.005, p[2] + Math.sin(j * 1.57) * 0.009]), N, flat(0x6a2a6a)); }
  },
  rustcrop(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x6f6c3c, 0x6a6238, 0x5c5a34].map(flat), 0.42, 0.05); if (fine) PLANTS.flecks(m, x, y, z, size * 0.9, seed, fine, [0x5f6038, 0x6e6640, 0x50532f, 0x654c36, 0x523f2f, 0x726b44], 2700, 0.0145); },
  redcrop(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x8a5340, 0x7a4a38, 0x96664a].map(flat), 0.36, 0.06); if (fine) PLANTS.flecks(m, x, y, z, size * 0.95, seed, fine, [0x9a5240, 0xa8664a, 0x7f4436, 0x8f6f48, 0xb07a52, 0x74613c], 900, 0.027, 0.5); }, // a stonecrop gone red, as on a planted roof in June (P750)
  browncrop(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x6b5a44, 0x5c4d3a, 0x776650].map(flat), 0.5, 0.06); if (fine) PLANTS.flecks(m, x, y, z, size * 0.95, seed, fine, [0x75624a, 0x85705a, 0x604f3b, 0x7d6b45, 0x6f6244, 0x8f7658], 800, 0.03, 0.6); }, // the same in brown cushions, dry (P750)
  // Fine-leaved cushions of old sea gardens: an olive one with yellow in it that creeps over walls, and a small dense shrub gone bronze (P1226, P1232, P1327).
  olivemat(m, x, y, z, size, seed, fine) { cushion(m, x, y, z, size, fine, 0x454d26, 0.66); if (fine) PLANTS.flecks(m, x, y, z, size * 0.95, seed, fine, [0x5f6a2e, 0x737a36, 0x4d5826, 0x8c8a3c, 0x68603a, 0x566230], size < 0.6 ? 16000 : 7000, 0.014, 0.66); },
  bronzehebe(m, x, y, z, size, seed, fine) { cushion(m, x, y, z, size, fine, 0x33321d); if (fine) PLANTS.flecks(m, x, y, z, size, seed, fine, [0x54502e, 0x47492a, 0x65573a, 0x3d4324, 0x6b6038, 0x4f5a30], size < 0.6 ? 14000 : 8500, 0.015); },
  // A heath-like shrub thick with small violet flowers over dark leaves, and the same gone over, bronze green with a few flowers left on its crown (P1698).
  violetheath(m, x, y, z, size, seed, fine) { PLANTS.bronzehebe(m, x, y, z, size, seed, fine); if (fine) PLANTS.flecks(m, x, y + 0.015, z, size * 1.02, seed + 5, fine, [0x9a3fae, 0xb052c0, 0x83309a, 0xc06acb], 1500, 0.02); },
  fadedheath(m, x, y, z, size, seed, fine) { PLANTS.bronzehebe(m, x, y, z, size, seed, fine); if (fine) { const a = seed * 2.4; for (const [d, h, k] of [[0.3, 0.16, 0.62], [0.42, 0.02, 0.45]]) PLANTS.flecks(m, x + Math.cos(a + k * 5) * size * d, y + size * h, z + Math.sin(a + k * 5) * size * d, size * (0.62 + d * 0.2), seed + k * 10, fine, [0xa858b4, 0xb878c0, 0x93489f], 260, 0.018); } },
  // One head of a tall daisy tree (olearia), its leathery leaves grey-green over and nearly white under, light coming through it: several of different sizes make the tree (P1656).
  olearhead(m, x, y, z, size, seed, fine) { headBall(m, x, y, z, size, fine); PLANTS.cloud(m, x, y, z, size, seed, fine, [0x5d6b47, 0x6c7a55, 0x4c593a, 0x7d8a66, 0x56633f, 0x98a286], 1900, 0.044); },
  // Low carpets for banks and wall tops: a silver-leaved one, and a stonecrop gone gold and orange (P166).
  silvermat(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x6d7259, 0x80866c, 0x575d45].map(flat), 0.24, 0.12); if (fine) PLANTS.flecks(m, x, y, z, size * 0.95, seed, fine, [0x80836f, 0x969884, 0x676b56, 0x575c44, 0x757a5e], 1200, 0.031, 0.3); },
  goldmat(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x7a6c3a, 0x6a6238, 0x5c5a34].map(flat), 0.4, 0.08); if (fine) PLANTS.flecks(m, x, y, z, size * 0.95, seed, fine, [0x8f7648, 0x77683c, 0x9c8154, 0x67623a, 0x855e40, 0x676f42], 1900, 0.023, 0.5); },
  // Shrubs under a coat of flower, from the Sea Garden (P1558, P1559, P1303): a purple pelargonium, its pale pink kind, and white daisies so thick that few leaves show; a low heather gone bright gold.
  pelargonium(m, x, y, z, size, seed, fine, tint = [0x93307f, 0xa33f92, 0x7c2872, 0xad559f], many = 260, leaf = [0x5f7038, 0x6f7f42, 0x4e5e30]) { PLANTS.bush(m, x, y, z, size, seed, fine, leaf.map(flat), 0.7, 0.7); if (fine) { PLANTS.flecks(m, x, y, z, size * 0.9, seed + 2, fine, leaf, 420, 0.038); PLANTS.flecks(m, x, y, z, size * 0.99, seed, fine, tint, many, 0.03); } },
  brightpelargonium(m, x, y, z, size, seed, fine) { PLANTS.pelargonium(m, x, y, z, size, seed, fine, [0xb043a0, 0xc457b4, 0x9a3a8c, 0xcf74c2], 300, [0x93aa48, 0xa5ba5a, 0x7c9340]); }, // its leaves a light yellow-green, in full flower (P1247)
  limepelargonium(m, x, y, z, size, seed, fine) { PLANTS.pelargonium(m, x, y, z, size, seed, fine, [0xa83c9a, 0xbd52ae], 26, [0x93aa48, 0xa5ba5a, 0x7c9340]); }, // the same with hardly a flower out (P1308)
  pinkpelargonium(m, x, y, z, size, seed, fine) { PLANTS.pelargonium(m, x, y, z, size, seed, fine, [0xcf86c0, 0xd99acb, 0xbd6fae], 330); },
  daisybush(m, x, y, z, size, seed, fine) { PLANTS.pelargonium(m, x, y, z, size, seed, fine, [0xe9e8e2, 0xf2f1ec, 0xdcdcd4, 0xe3e1d6], 900, [0x55663a, 0x48582f, 0x63743f]); },
  redfuchsia(m, x, y, z, size, seed, fine) { PLANTS.pelargonium(m, x, y, z, size, seed, fine, [0xa3152a, 0xc02a40, 0x8a1230], 60, [0x4d6330, 0x5d7539, 0x40532a, 0x72823f]); if (fine) { PLANTS.flecks(m, x, y, z, size * 1.02, seed + 5, fine, [0x5d7539, 0x4d6330, 0x72823f], 700, 0.022); PLANTS.fuchsia(m, x, y, z, size * 1.12, seed, fine, [0xa3152a, 0xb8283c, 0x8a1230], 110, 0.0105); } }, // a hardy fuchsia grown tall: small leaves, red bells hanging (P1559)
  lanefuchsia(m, x, y, z, size, seed, fine) { PLANTS.leaved(m, x, y, z, size, seed, fine, { tones: [0x4f6a32, 0x5f7a3a, 0x40562a, 0x6c7238, 0x74683a], many: 1000, long: 0.055, wide: 0.026, bare: 0.05, tall: 1.05 }); if (fine) PLANTS.fuchsia(m, x, y, z, size * 0.76, seed, fine, [0xa3152a, 0xb8283c, 0x8a1230], 190, 0.0085); }, // a fuchsia hedge beside a lane: small olive leaves, a few turning, and small red bells (P289)
  goldheath(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x9a9a20, 0x7f8420].map(flat), 0.36, 0.1); if (fine) PLANTS.flecks(m, x, y, z, size * 0.95, seed, fine, [0xc2b91e, 0xaeac22, 0xd0c62e, 0x95981f], 2600, 0.023, 0.5); },
  oliveheath(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x5a5529, 0x4c4b26, 0x655a30].map(flat), 0.72, 0.1); if (fine) PLANTS.flecks(m, x, y, z, size * 0.95, seed, fine, [0x7a7238, 0x6a6a34, 0x8a7a44, 0x5a5c2c, 0x94804c], 2400, 0.024); }, // a heath-like cushion hanging over a wall, olive and brown (P48)
  mirrorbush(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x4c6228, 0x5c742c, 0x3e5222].map(flat), 0.8, 0.25); if (fine) PLANTS.flecks(m, x, y, z, size * 0.95, seed, fine, [0x5f7530, 0x71883c, 0x4c6028, 0x869850, 0x3f5220], 1000, 0.036); },
  // Bluebells, the Spanish kind of the gardens here: a tuft of soft straps and stems hung with violet-blue bells, one clump in four white (P1525). `size` to the top of the flowers.
  whitebells(m, x, y, z, size, seed, fine) { PLANTS.bluebells(m, x, y, z, size, seed, fine, true); }, // three-cornered leek, the white flower of the islands' banks and lane sides in spring (P36)
  bluebells(m, x, y, z, size, seed, fine, white = rand(seed) < 0.25) {
    const looks = (white ? [0xe6e8ea, 0xd5dadf] : [0x6f70c4, 0x8384d2, 0x5d5cae]).map(flat);
    for (let i = 0, n = fine ? 16 : 4; i < n; i++) { const q = rand(seed + i), a = i * 2.4 + q; strap(m, x + Math.cos(a) * 0.05, y - 0.02, z + Math.sin(a) * 0.05, a, { long: size * (0.6 + 0.3 * q), wide: fine ? 0.022 : 0.07, lean: 0.3 + 0.5 * rand(seed + i * 5), droop: 0.3, look: GREENS[i % 5] }); }
    for (let i = 0, n = fine ? 7 : 2; i < n; i++) {
      const a = i * 2.4 + rand(seed + i * 4), r = size * 0.28 * rand(seed + i * 6), c = Math.cos(a), s = Math.sin(a), h = size * (0.8 + 0.25 * rand(seed + i * 11)), p = [x + c * r, y + h, z + s * r]; if (fine) m.blade([[x - s * 0.004, y, z + c * 0.004], [x + s * 0.004, y, z - c * 0.004], [p[0] + s * 0.003, p[1], p[2] - c * 0.003], [p[0] - s * 0.003, p[1], p[2] + c * 0.003]], unit(c, 0.6, s), STEM);
      for (let k = 0, l = fine ? 9 : 2; k < l; k++) { const b = k * 2.4 + i, t = k / l, o = [p[0] + Math.cos(b) * 0.02 - c * r * t * 0.4, p[1] - t * size * 0.38, p[2] + Math.sin(b) * 0.02 - s * r * t * 0.4], w = fine ? 0.011 : 0.035, d = fine ? 0.03 : 0.06, e = [Math.cos(b), Math.sin(b)]; m.blade([[o[0] - e[1] * w * 0.5, o[1], o[2] + e[0] * w * 0.5], [o[0] + e[1] * w * 0.5, o[1], o[2] - e[0] * w * 0.5], [o[0] + e[0] * 0.012 + e[1] * w, o[1] - d, o[2] + e[1] * 0.012 - e[0] * w], [o[0] + e[0] * 0.012 - e[1] * w, o[1] - d, o[2] + e[1] * 0.012 + e[0] * w]], unit(e[0], 0.5, e[1]), looks[k % looks.length]); }
    }
  },
  // Agapanthus before or after its flowers: a thick stand of leaves, one in three with a brown seed head (P250, P477).
  agapleaves(m, x, y, z, size, seed, fine) {
    for (let i = 0, n = fine ? 26 : 5; i < n; i++) { const q = rand(seed + i), a = i * 2.4 + q; strap(m, x + Math.cos(a) * 0.1, y - 0.03, z + Math.sin(a) * 0.1, a, { long: size * (0.7 + 0.35 * q), wide: fine ? 0.064 : 0.17, lean: 0.15 + 0.85 * rand(seed + i * 5), droop: 0.4, look: GREENS[(i + (seed | 0)) % 3] }); }
    if (!fine || rand(seed) > 0.33) return; const a = rand(seed + 4) * 6.28, p = [x + Math.cos(a) * 0.25 * size, y + size * 1.15, z + Math.sin(a) * 0.25 * size], look = flat(0x8a7a48); m.bar([x, y, z], p, 0.006, STEM, 4); for (let k = 0; k < 26; k++) { const u = rand(seed + k * 3) * 2 - 0.9, b = k * 2.4, e = Math.sqrt(Math.max(0, 1 - u * u)), q = [p[0] + Math.cos(b) * e * 0.07, p[1] + u * 0.07, p[2] + Math.sin(b) * e * 0.07]; m.bar(p, q, 0.0015, STEM, 3); m.bar(q, [q[0] + Math.cos(b) * e * 0.016, q[1] + u * 0.016, q[2] + Math.sin(b) * e * 0.016], 0.005, look, 3); }
  },
  // Agapanthus before it flowers, thick and fresh: broad yellow-green straps bending over (P1516, P1534).
  freshstraps(m, x, y, z, size, seed, fine, tint = [0x86a236, 0x9ab544, 0x6e8c2e, 0xacc05c]) { const looks = tint.map(flat); for (let i = 0, n = fine ? 32 : 6; i < n; i++) { const q = rand(seed + i), a = i * 2.4 + q, r = 0.16 * size * rand(seed + i * 7); strap(m, x + Math.cos(a) * r, y - 0.03, z + Math.sin(a) * r, a, { long: size * (0.75 + 0.4 * q), wide: fine ? 0.078 : 0.2, lean: 0.1 + 0.75 * rand(seed + i * 5), droop: 0.5, look: looks[i % 4] }); } },
  darkstraps(m, x, y, z, size, seed, fine) { PLANTS.freshstraps(m, x, y, z, size, seed, fine, [0x4f7030, 0x5d8038, 0x416028, 0x6f8f48]); },
  // The berries of a cotoneaster, orange and red, laid over a bush at the same place (P1506). Lavender out of flower: grey-green spikes on a low mound.
  berries(m, x, y, z, size, seed, fine) { PLANTS.flecks(m, x, y, z, size, seed, fine, [0x96301a, 0xad4422, 0x7f2412, 0xa8532a], 1500, 0.0095); },
  lavender(m, x, y, z, size, seed, fine) {
    PLANTS.bush(m, x, y, z, size, seed, fine, [0x5b6650, 0x6a7560, 0x4a5542, 0x77826c].map(flat)); if (!fine) return;
    const looks = [0x6d7a66, 0x5c6956, 0x7f8a78, 0x6a6470].map(flat); for (let i = 0, n = Math.round(330 * size * size); i < n; i++) { const u = (i + 0.5) / n, a = i * 2.39996 + seed, e = Math.sqrt(1 - u * u * 0.9), c = Math.cos(a), s = Math.sin(a), r = e * size * 0.58; strap(m, x + c * r, y - 0.05 + u * size * 0.66, z + s * r, a, { long: size * (0.2 + 0.2 * rand(seed + i)), wide: 0.014, lean: 0.05 + 0.6 * e * rand(seed + i * 3), droop: 0, look: looks[i % 4], bits: 1 }); }
  },
  // The loose head of a small tree, seen right through: pink blossom among young leaves, and copper leaves just out (both P1490). Set several of different sizes on the ends of its boughs.
  blossom(m, x, y, z, size, seed, fine) { PLANTS.cloud(m, x, y, z, size, seed, fine, [0xd9a3a8, 0xc98a90, 0xe3bcb8, 0xa86a62, 0x7f8a4c, 0xcf9a9c]); },
  copperleaf(m, x, y, z, size, seed, fine) { PLANTS.cloud(m, x, y, z, size, seed, fine, [0x8a5a34, 0x9a6a3a, 0x74502e, 0x8f7a3e, 0x6f6a36]); },
  maroonleaf(m, x, y, z, size, seed, fine) { PLANTS.cloud(m, x, y, z, size, seed, fine, [0x5a2028, 0x6b2a30, 0x451a20, 0x7a3c36, 0x4f2a24]); }, // a shrub with dark red leaves (P1160)
  cloud(m, x, y, z, size, seed, fine, tint, many = 620, leaf = 0.045) { // leaves and flowers all through a ball `size` across its half, not only on its skin
    const looks = tint.map(flat), n = Math.round((fine ? many : 26) * size * size), w = fine ? leaf : 0.2;
    for (let i = 0; i < n; i++) { const r = size * (0.35 + 0.65 * Math.sqrt(rand(seed + i))), h = 2 * rand(seed + i * 3) - 1, a = i * 2.39996, e = Math.sqrt(1 - h * h), p = [x + Math.cos(a) * e * r, y + size * 0.35 + h * r * 0.7, z + Math.sin(a) * e * r], t = rand(seed + i * 7) * 6.28, s = [Math.cos(t), 0.3 * Math.sin(t * 2), Math.sin(t)], v = [-s[2] * 0.6, 0.7, s[0] * 0.6], q = (g, k) => p.map((c, j) => c + s[j] * g * w + v[j] * k * w); m.blade([q(-1, 0), q(0, -1), q(1, 0), q(0, 1)], unit(Math.cos(a) * e, 0.6 + h * 0.4, Math.sin(a) * e), looks[i % looks.length]); }
  },
  // Hebe or its like: a close round shrub of small grey-green leaves (P1402).
  hebe(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x5f7342, 0x50643a, 0x728552, 0x445632].map(flat)); if (fine) PLANTS.flecks(m, x, y, z, size * 0.84, seed, fine, [0x667a46, 0x55693c, 0x7a8d58, 0x475a34], 2300, 0.027); },
  // The flower heads of a cabbage palm gone over: a brown cloud of fine twigs (P1412).
  creamplume(m, x, y, z, size, seed, fine) { PLANTS.plume(m, x, y, z, size, seed, fine, [0xd9cc9c, 0xc6b783, 0xe6dcb4, 0xb0a068, 0xcfc692], 0x8a7b4e); }, // a cabbage palm's flower head, full out (P1466)
  tanplume(m, x, y, z, size, seed, fine) { PLANTS.plume(m, x, y, z, size, seed, fine, [0xa98f6a, 0x957a58, 0xb9a27c, 0x82704a, 0x9c8a5c], 0x5f4e36); }, // the same going over (P1466)
  rosyplume(m, x, y, z, size, seed, fine) { PLANTS.plume(m, x, y, z, size, seed, fine, [0xb08a76, 0x9c7765, 0xc09c88, 0x8a6756, 0xa98873], 0x5f4a3c); }, // the same gone pinkish brown (Rowesfield, P1288)
  plume(m, x, y, z, size, seed, fine, tint = [0x6a4c30, 0x7c5b38, 0x573c26, 0x5f5a32], core = 0x33251a) {
    const S = fine ? 9 : 5, r = size * 0.27; m.lathe({ x, z, sides: S, rings: [[0.001, y - r], [r * 0.75, y - r * 0.65], [r, y], [r * 0.75, y + r * 0.65], [0.001, y + r]], layer: LAYER.render, color: lin(core) });
    const looks = tint.map(flat), n = Math.round((fine ? 2600 : 60) * size), w = fine ? 0.019 : 0.07; for (let i = 0; i < n; i++) { const u = 1 - (2 * (i + 0.5)) / n, a = i * 2.39996 + seed, e = Math.sqrt(1 - u * u), r = size * 0.62 * Math.sqrt(0.2 + 0.8 * rand(seed + i)), d = [Math.cos(a) * e, u, Math.sin(a) * e], p = d.map((v, k) => [x, y, z][k] + v * r), g = rand(seed + i * 5) * 6.28, q = p.map((v, k) => v + (d[k] * 0.6 + [Math.cos(g), 0.3, Math.sin(g)][k]) * w * 4.5), t = [-d[2] * w, w * 0.4, d[0] * w]; m.blade([p.map((v, k) => v - t[k]), p.map((v, k) => v + t[k]), q], d, looks[i % 4], [0.6, 0.6, 1]); }
  },
  // Sweet alyssum, which seeds along the foot of walls: a low mat all white with flower (P1369).
  alyssum(m, x, y, z, size, seed, fine) {
    for (let i = 0, n = fine ? 150 : 3; i < n; i++) { const r = Math.sqrt(rand(seed + i)) * size, a = i * 2.39996 + seed, h = y + 0.4 * size * (1 - (r / size) ** 2) + 0.03 * rand(seed + i * 3), X = x + r * Math.cos(a), Z = z + r * Math.sin(a), w = fine ? 0.022 : 0.12, t = a * 3; m.blade([[X - w * Math.cos(t), h, Z - w * Math.sin(t)], [X + w * Math.sin(t), h, Z - w * Math.cos(t)], [X + w * Math.cos(t), h + w * 0.5, Z + w * Math.sin(t)], [X - w * Math.sin(t), h + w * 0.7, Z + w * Math.cos(t)]], [0, 1, 0], flat(i % 3 ? 0xf0f0ea : 0x6f8450)); }
  },
  // A variegated agave: thick stiff swords in a rosette, green down the middle and cream along both edges (P1498).
  agave(m, x, y, z, size, seed, fine, edge = 0xd3cc7e, green = [0x56764a, 0x648457]) {
    const n = fine ? 22 : 7; for (let i = 0; i < n; i++) { const q = rand(seed + i), a = i * 2.39996 + seed, k = i / n, long = size * (0.95 - 0.35 * k) * (0.85 + 0.3 * q), wide = (fine ? 0.15 : 0.22) * size, how = { long, lean: 1.25 - 1.05 * k, droop: 0.02 + 0.12 * q, bits: 3 }; strap(m, x, y - 0.02, z, a, { ...how, wide, look: flat(edge) }); if (fine) strap(m, x + Math.cos(a) * 0.004, y - 0.012, z + Math.sin(a) * 0.004, a, { ...how, wide: wide * 0.62, look: flat(green[i % 2]) }); }
  },
  greyagave(m, x, y, z, size, seed, fine) { PLANTS.agave(m, x, y, z, size, seed, fine, 0x8b9f94, [0x7f968d, 0x93a79d]); }, // the plain blue-grey kind (P1070)
  // A bottlebrush out of flower: long thin twigs that lean out of one foot, grey-green needles set up each (P1498). `size` is its height.
  bottlebrush(m, x, y, z, size, seed, fine) {
    const n = fine ? 84 : 7, wood = flat(0x6a5a4a), T = [0x4b5a33, 0x5c6b3e, 0x3c4a2b, 0x6f7746].map(flat); for (let i = 0; i < n; i++) {
      const q = rand(seed + i), a = i * 2.39996 + seed, lean = 0.1 + 0.34 * Math.sqrt(i / n), h = size * (0.55 + 0.45 * q), c = Math.cos(a), s = Math.sin(a), at = (t) => [x + c * (0.06 + h * lean * t * (0.7 + 0.5 * t)), y + h * t * (1 - 0.1 * t), z + s * (0.06 + h * lean * t * (0.7 + 0.5 * t))];
      if (fine) for (let j = 1; j < 4; j++) m.bar(at((j - 1) / 3), at(j / 3), 0.011 - 0.002 * j, wood, 3);
      for (let j = 0, k = fine ? 64 : 5; j < k; j++) { const t = 0.28 + (0.72 * j) / k, p = at(t), b = j * 2.4 + a, l = fine ? 0.085 : 0.3, w = fine ? 0.011 : 0.05, d = [Math.cos(b) * 0.75, 0.66, Math.sin(b) * 0.75], e = [-Math.sin(b) * w, 0, Math.cos(b) * w]; m.blade([p, [p[0] + d[0] * l * 0.5 + e[0], p[1] + d[1] * l * 0.5, p[2] + d[2] * l * 0.5 + e[2]], [p[0] + d[0] * l, p[1] + d[1] * l, p[2] + d[2] * l], [p[0] + d[0] * l * 0.5 - e[0], p[1] + d[1] * l * 0.5, p[2] + d[2] * l * 0.5 - e[2]]], unit(d[0], 0.6, d[2]), T[(i + j) % 4], [0.7, 0.9, 1.1, 0.9]); }
    }
  },
  // A young evergreen tree trained on a bare stem: thin forked boughs with broad leaves about their ends (P1498). `size` is its height.
  sapling(m, x, y, z, size, seed, fine) {
    const bark = flat(0x7d7566), T = [0x55692f, 0x6b7c38, 0x42562a, 0x86904a].map(flat), fork = [x + 0.05 * size, y + size * 0.46, z + 0.02 * size]; m.bar([x, y, z], [x + 0.01, y + size * 0.25, z - 0.01], 0.013 * size, bark, 5); m.bar([x + 0.01, y + size * 0.25, z - 0.01], fork, 0.011 * size, bark, 5);
    for (let i = 0, n = fine ? 9 : 4; i < n; i++) { const a = i * 2.39996 + seed, q = rand(seed + i), r = size * (0.05 + 0.17 * Math.sqrt((i + 0.5) / n)), h = size * (0.62 + 0.38 * q), t = [x + Math.cos(a) * r, y + h, z + Math.sin(a) * r], k = fork.map((v, j) => v + (t[j] - v) * 0.5 + (j === 1 ? 0.05 * size : 0)); if (fine) { m.bar(fork, k, 0.009 * size, bark, 4); m.bar(k, t, 0.006 * size, bark, 4); }
      for (let j = 0, N = fine ? 64 : 5; j < N; j++) { const e = rand(seed + i * 31 + j), b = j * 2.39996 + i, g = (fine ? 0.09 : 0.3) * size * (0.5 + 0.5 * e), o = k.map((v, d) => v + (t[d] - v) * (0.35 + 0.7 * rand(seed + i * 17 + j * 3))), l = (fine ? 0.05 : 0.16) * size * (0.8 + 0.5 * e), w = l * 0.3, c = Math.cos(b), s = Math.sin(b), u = 0.15 + 0.5 * e, P = (d, v) => [o[0] + c * (g * 0.5 + d) - s * v, o[1] + g * 0.25 + d * u, o[2] + s * (g * 0.5 + d) + c * v]; m.blade([P(0, 0), P(l * 0.5, w), P(l, 0), P(l * 0.5, -w)], unit(c * 0.3, 0.9, s * 0.3), T[(i * 3 + j) % 4], [0.75, 1, 1.15, 1]); } }
  },
  // Agapanthus before it flowers: a mound of broad, bright, arching leaves (P1393, P1369).
  lushstraps(m, x, y, z, size, seed, fine) { // agapanthus in leaf, broad and shining, the outer ones arching to the ground (P583, P788)
    for (let i = 0, n = fine ? 44 : 5; i < n; i++) { const q = rand(seed + i), a = i * 2.39996 + q, r = 0.17 * size * Math.sqrt(rand(seed + i * 3)), e = i / n; strap(m, x + Math.cos(a) * r, y - 0.03, z + Math.sin(a) * r, a, { long: size * (0.72 + 0.4 * q), wide: fine ? 0.046 : 0.16, lean: 0.12 + 0.75 * e, droop: 0.5 + 0.35 * e, look: flat([0x5d8a2c, 0x77a33a, 0x4b7626, 0x8bb24c][i % 4]) }); }
  },
  bronzebush(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size * 0.92, seed, fine, [0x3c3a22, 0x46402a, 0x33361f].map(flat), 0.95, 1.2); if (fine) PLANTS.flecks(m, x, y, z, size, seed, fine, [0x5a5230, 0x4c4a2a, 0x6a5a38, 0x414524], 1500, 0.028); }, // a dense small-leaved shrub, dark and brownish (P583)
  straps(m, x, y, z, size, seed, fine) {
    for (let i = 0, n = fine ? 60 : 5; i < n; i++) { const q = rand(seed + i), a = i * 2.4 + q, r = 0.16 * size * Math.sqrt(rand(seed + i * 3)); strap(m, x + Math.cos(a) * r, y - 0.03, z + Math.sin(a) * r, a, { long: size * (0.6 + 0.35 * q), wide: fine ? 0.045 : 0.16, lean: 0.2 + 0.6 * rand(seed + i * 5), droop: 0.45, look: flat([0x3f6b22, 0x2f561b, 0x527f28][i % 3]) }); }
  },
  // Camellia: a tall bush of dark shining leaves with a few full pink flowers left (P1522).
  camellia(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x3d5a26, 0x54702f, 0x2f4a1f, 0x7a8a3c].map(flat), 0.95, 3.2); PLANTS.flecks(m, x, y, z, size * 0.9, seed, fine, [0xc22a55, 0xd04a70, 0xa81f48], fine ? 16 : 3, 0.06); },
  roundbush(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size, seed, fine, [0x46622f, 0x587638, 0x3a5227].map(flat), 0.85, 1.6); if (fine) PLANTS.flecks(m, x, y, z, size * 0.98, seed, fine, [0x55753a, 0x6b8a48, 0x46642f, 0x7c9a56], 620, 0.036); }, // a dense round shrub kept in shape (P1522)
  // Wild gladiolus: a fan of narrow upright blades, and spikes of magenta trumpets leaning out of it (P1522).
  gladioli(m, x, y, z, size, seed, fine) {
    for (let i = 0, n = fine ? 22 : 5; i < n; i++) { const q = rand(seed + i), a = i * 2.4 + q, r = 0.18 * size * Math.sqrt(q); strap(m, x + Math.cos(a) * r, y - 0.03, z + Math.sin(a) * r, a, { long: size * (0.75 + 0.5 * q), wide: fine ? 0.028 : 0.1, lean: 0.06 + 0.22 * q, droop: 0.08, look: flat(q < 0.5 ? 0x5f8436 : 0x7c9a48) }); }
    if (fine) for (let i = 0; i < 6; i++) { const a = i * 2.4 + seed, c = Math.cos(a), s = Math.sin(a), r = size * 0.12, h = size * (0.95 + 0.25 * rand(seed + i * 7)); m.bar([x + c * r, y, z + s * r], [x + c * (r + 0.14), y + h, z + s * (r + 0.14)], 0.005, flat(0x5a6a34), 4); for (let k = 0; k < 7; k++) { const t = 0.72 + 0.045 * k, X = x + c * (r + 0.14 * t), Y = y + h * t, Z = z + s * (r + 0.14 * t), b = a + (k % 2 ? 0.7 : -0.7), w = 0.021 - 0.0016 * k; for (const e of [-0.6, 0.6]) m.blade([[X, Y, Z], [X + Math.cos(b + e) * w * 1.6, Y + w * 0.7, Z + Math.sin(b + e) * w * 1.6], [X + Math.cos(b) * w, Y + w * 2, Z + Math.sin(b) * w]], [0, 1, 0], flat(k % 2 ? 0x96124e : 0xa82066)); } }
  },
  // Montbretia: a tuft of narrow leaves with sprays of orange over it.
  montbretia(m, x, y, z, size, seed, fine, flowers = [0xe8671c, 0xf08a24], leaves = [0x6f8a35, 0x86963f]) {
    for (let i = 0, n = fine ? 34 : 7; i < n; i++) { const q = rand(seed + i), a = i * 2.4 + q, r = 0.2 * size * Math.sqrt(rand(seed + i * 3)); strap(m, x + Math.cos(a) * r, y - 0.03, z + Math.sin(a) * r, a, { long: size * (0.7 + 0.4 * q), wide: fine ? 0.026 : 0.09, lean: 0.15 + 0.5 * q, droop: 0.3, look: flat(leaves[q < 0.5 ? 0 : 1]) }); }
    for (let i = 0, n = fine ? 13 : 4; i < n; i++) { const a = i * 2.4 + seed, r = size * (0.15 + 0.35 * rand(seed + i * 7)), h = y + size * (0.75 + 0.35 * rand(seed + i * 5)), c = Math.cos(a), s = Math.sin(a), w = fine ? 0.02 : 0.07; for (let k = 0; k < (fine ? 7 : 1); k++) { const X = x + c * (r + k * 0.028), Z = z + s * (r + k * 0.028), Y = h - k * k * 0.0035; m.blade([[X - s * w, Y, Z + c * w], [X + s * w, Y, Z - c * w], [X + c * w * 1.6, Y + w * 1.8, Z + s * w * 1.6]], [0, 1, 0], flat(flowers[k % 2])); } }
  },
  redmontbretia(m, x, y, z, size, seed, fine) { PLANTS.montbretia(m, x, y, z, size, seed, fine, [0xc41a12, 0xdc3018], [0x5c8a2c, 0x7ba03a]); }, // the same in scarlet, over fresher leaves (P1499)
  // A tree mallow (lavatera): long loose stems leaning apart, soft leaves low down, open pink flowers up the top half of every one (P1499).
  pinklavatera(m, x, y, z, size, seed, fine) {
    const leaf = [0x6f9440, 0x86a84c, 0x5b7f34].map(flat), pink = [0xd65aa8, 0xc4489a, 0xe27cbc].map(flat), stem = flat(0x71804a), n = fine ? 15 : 5;
    for (let i = 0; i < n; i++) {
      const q = rand(seed + i), a = i * 2.39996 + seed, c = Math.cos(a), s = Math.sin(a), r = size * (0.08 + 0.34 * Math.sqrt(q)), h = size * (0.68 + 0.34 * rand(seed + i * 3)), at = (t) => [x + c * (0.05 + r * t * t), y + h * t, z + s * (0.05 + r * t * t)];
      for (let k = 0; k < 3; k++) m.bar(at(k / 3), at((k + 1) / 3), 0.009 - 0.002 * k, stem, 3);
      for (let k = 0, N = fine ? 26 : 4; k < N; k++) { const t = 0.12 + 0.8 * k / N, p = at(t), b = k * 2.4 + i, l = size * (fine ? 0.085 : 0.24) * (1.15 - 0.7 * t), C = Math.cos(b), S = Math.sin(b), P = (u, v, w) => [p[0] + C * u * l - S * v * l, p[1] + w * l, p[2] + S * u * l + C * v * l]; m.blade([P(0.1, 0, 0), P(0.7, 0.55, 0.15), P(1.5, 0, -0.15), P(0.7, -0.55, 0.15)], unit(C * 0.3, 0.9, S * 0.3), leaf[(i + k) % 3], [0.65, 1, 1.05, 1]); }
      for (let k = 0, N = fine ? 13 : 3; k < N; k++) { // each flower five petals round a darker eye, facing out and a little up
        const t = 0.5 + 0.5 * (k + rand(seed + i * 7 + k)) / N, p = at(t), b = k * 2.4 + i * 1.3, C = Math.cos(b), S = Math.sin(b), N3 = unit(C, 0.45, S), U = unit(-S, 0, C), V = [N3[1] * U[2] - N3[2] * U[1], N3[2] * U[0] - N3[0] * U[2], N3[0] * U[1] - N3[1] * U[0]], w = (fine ? 0.042 : 0.11) * (1.1 - 0.35 * t), o = [p[0] + C * 0.05, p[1], p[2] + S * 0.05], on = (g, e, d) => [0, 1, 2].map((d3) => o[d3] + (U[d3] * Math.cos(g) + V[d3] * Math.sin(g)) * e + N3[d3] * d);
        if (fine) for (let e = 0; e < 5; e++) { const g = e * 1.2566; m.blade([o, on(g - 0.55, w * 0.85, 0.012), on(g, w, 0.018), on(g + 0.55, w * 0.85, 0.012)], N3, pink[(i + k) % 3], [0.6, 1, 1.1, 1]); }
        else m.blade([on(0.8, w, 0), on(2.4, w, 0), on(3.9, w, 0), on(5.5, w, 0)], N3, pink[(i + k) % 3]);
      }
    }
  },
  // A tall echium gone over: a spire of dry brown bracts above a skirt of long hanging leaves.
  echium(m, x, y, z, size, seed, fine, tones = [0x6d6a58, 0x5a5648, 0x7d7a66, 0x5f6b45], stout = 1) {
    const n = fine ? 420 : 46, R = (0.13 + 0.012 * size) * stout, foot = size * 0.26, looks = tones.map(flat), lean = [0.05 * (rand(seed) - 0.5), 0.05 * (rand(seed + 1) - 0.5)];
    m.lathe({ x, z, sides: fine ? 7 : 5, rings: [[0.05, y - 0.1], [0.045, y + foot], [R * 0.62, y + foot + 0.25], [R * 0.45, y + size * 0.75], [0.012, y + size]], ...flat(0x4f4d40) });
    for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, h = foot + (size - foot) * k, r = R * Math.min(1, k * 9 + 0.35) * (1 - k) ** 0.42, a = i * 2.39996, c = Math.cos(a), s = Math.sin(a), l = (fine ? 0.07 : 0.2) * (0.7 + 0.6 * rand(seed + i)) * (1 - 0.5 * k), w = fine ? 0.02 : 0.07, X = x + c * r * 0.6 + lean[0] * h * k, Z = z + s * r * 0.6 + lean[1] * h * k; m.blade([[X - s * w, y + h, Z + c * w], [X + s * w, y + h, Z - c * w], [X + c * l, y + h + l * 0.45, Z + s * l]], unit(c, 0.4, s), looks[i % 4], [0.7, 0.7, 1.15]); }
    for (let i = 0; i < (fine ? 30 : 9); i++) { const q = rand(seed + i * 3); strap(m, x, y + foot * (0.3 + 0.9 * q), z, i * 2.4, { long: 0.42 + 0.3 * q, wide: fine ? 0.075 : 0.14, lean: 1.0, droop: 0.45, look: GREENS[i % 5] }); }
  },
  purpleechium(m, x, y, z, size, seed, fine) { PLANTS.echium(m, x, y, z, size, seed, fine, [0x5c4f86, 0x4d4274, 0x6f609a, 0x5f6b45]); }, // the same in flower (P1230)
  // Alexanders in spring: ribbed green stalks that part, round yellow-green heads at every end, broad leaves low down (P1637, P631).
  alexanders(m, x, y, z, size, seed, fine) {
    const leaf = [0x5d7f35, 0x6f8f3c, 0x7f9a45, 0x527230].map(flat), stalk = flat(0x7d9450), head = [0xb4b44e, 0xa3a744, 0xc4c062].map(flat), n = fine ? 7 : 3;
    for (let i = 0; i < n; i++) {
      const q = rand(seed + i), a = i * 2.4 + q, c = Math.cos(a), s = Math.sin(a), r = size * (0.1 + 0.22 * q), h = size * (0.7 + 0.35 * rand(seed + i * 3)), mid = [x + c * r * 0.55, y + h * 0.6, z + s * r * 0.55]; m.bar([x + c * 0.03, y - 0.05, z + s * 0.03], mid, 0.011, stalk, fine ? 5 : 3);
      for (let k = 0; k < (fine ? 4 : 2); k++) { const b = a + k * 1.9, l = size * (0.16 + 0.12 * rand(seed + i + k * 7)), tip = [mid[0] + Math.cos(b) * l * 0.75, y + h * (0.86 + 0.14 * rand(seed + k * 5 + i)), mid[2] + Math.sin(b) * l * 0.75]; m.bar(mid, tip, 0.006, stalk, 3);
        for (let j = 0, w = 0.016; j < (fine ? 16 : 3); j++) { const t = j * 2.4, e = (fine ? 0.055 : 0.03) * Math.sqrt((j + 0.5) / 16) * (size > 0.8 ? 1.2 : 1), X = tip[0] + Math.cos(t) * e, Z = tip[2] + Math.sin(t) * e, Y = tip[1] + 0.03 - e * e * 6, g = fine ? w : 0.06; m.blade([[X - g, Y, Z - g], [X + g, Y, Z - g], [X + g, Y, Z + g], [X - g, Y, Z + g]], [0, 1, 0], head[(i + j) % 3], [0.8, 1, 1, 0.8]); } }
      for (let k = 0; k < (fine ? 9 : 3); k++) { const b = a + k * 2.1, o = size * (0.1 + 0.3 * rand(seed + i * 5 + k)), e = y + size * (0.08 + 0.5 * rand(seed + k * 3 + i * 7)), l = size * (fine ? 0.09 : 0.2), C = Math.cos(b), S = Math.sin(b), P = (u, v, w) => [x + C * (o + u * l) - S * v * l, e + w * l, z + S * (o + u * l) + C * v * l]; m.blade([P(-0.8, 0, -0.1), P(0, 0.62, 0.12), P(1, 0, -0.2), P(0, -0.62, 0.12)], [C * 0.3, 0.9, S * 0.3], leaf[(i + k) % 4], [0.65, 1, 0.9, 1]); if (fine && k % 2) m.bar([x + C * 0.03, y + size * 0.05, z + S * 0.03], P(-0.8, 0, -0.1), 0.004, stalk, 3); }
    }
  },
  // A tree still bare, its many stems leaning from the wind and sheared level on top; the first leaves on a few twigs (the row by the keepers' house, P1086). From far off a few stems and a haze of twigs.
  wintertree(m, x, y, z, size, seed, fine) {
    const bark = [0x6b6157, 0x786d61, 0x5c5349].map(flat), bud = [0x6f7a3a, 0x838a48].map(flat), close = m.level > 2, deepest = close ? 6 : fine ? 5 : 2; let n = 0;
    const limb = (p, d, l, r, deep) => {
      const k = n++, q = p.map((v, i) => v + d[i] * l), tone = bark[k % 3];
      if (fine && r > (close ? 0.013 : 0.03)) m.bar(p, q, r, tone, r > 0.05 ? 8 : 4); // the twigs, and all of it from far off, are flat slips
      else { const w = fine ? Math.max(m.level > 2 ? 0.006 : 0.013, r) : Math.max(0.06, r * 0.8), h = Math.hypot(d[0], d[2]) || 1, a = [(-d[2] / h) * w, 0, (d[0] / h) * w], b = q.map((v, i) => v - a[i] * 0.6), c = q.map((v, i) => v + a[i] * 0.6); m.blade([p.map((v, i) => v - a[i]), p.map((v, i) => v + a[i]), c, b], [d[2] / h, 0.5, -d[0] / h], tone); if (!fine) m.blade([[p[0] - w, p[1], p[2]], [p[0] + w, p[1], p[2]], [q[0] + w * 0.6, q[1], q[2]], [q[0] - w * 0.6, q[1], q[2]]], [0.3, 0.5, 0.8], tone); }
      if (!deep) { if (fine && k % 5 === 0) { const w = 0.022; m.blade([[q[0] - w, q[1], q[2]], [q[0], q[1] + w * 1.6, q[2] + w], [q[0] + w, q[1], q[2]], [q[0], q[1] - w, q[2] - w]], [0, 1, 0], bud[k % 2]); } return; }
      for (let i = 0, c = fine && !(close && deep === deepest) ? 3 : 2; i < c; i++) { const a = 6.283 * (i / c + rand(seed + k * 1.7 + i)), t = 0.26 + 0.34 * rand(seed + k * 2.9 + i), v = [d[0] + Math.cos(a) * t + 0.05, d[1] + (q[1] - y > size * 0.9 ? -0.12 : 0.1), d[2] + Math.sin(a) * t], h = Math.hypot(...v); limb(q, v.map((e) => e / h), l * (fine ? 0.66 : 0.72) * (0.8 + 0.4 * rand(seed + k * 5.1 + i)), r * 0.62, deep - 1); }
    };
    const stems = 2 + Math.floor(rand(seed) * 1.99), r = 0.016 * size; for (let i = 0; i < stems; i++) { const a = i * 2.3 + seed, t = 0.12 + 0.2 * rand(seed + i * 3), v = [Math.cos(a) * t, 1, Math.sin(a) * t], h = Math.hypot(...v); limb([x + 0.12 * Math.cos(a), y - 0.2, z + 0.12 * Math.sin(a)], v.map((e) => e / h), size * (close ? 0.4 : fine ? 0.42 : 0.44), r, deepest); }
  },
  // An old clump of tree echiums out of flower: many leaning stems from one root, each a dark green brush to its tip (P1290).
  echiumbloom(m, x, y, z, size, seed, fine) { PLANTS.echium(m, x, y, z, size, seed, fine, [0x7a6a86, 0x6c5d78, 0x8d7f94, 0x68705a]); }, // the same in flower, mauve (P583)
  echiumseed(m, x, y, z, size, seed, fine) { PLANTS.echium(m, x, y, z, size, seed, fine, [0x7b7a3a, 0x8a8440, 0x686a34, 0x7e6a3c], 1.45); }, // and gone to seed, a rough green-brown (P1003)
  echiumclump(m, x, y, z, size, seed, fine) {
    const looks = [0x4c5d3a, 0x5c6e46, 0x3f4f31, 0x6b7a54].map(flat), n = fine ? 17 : 7;
    for (let i = 0; i < n; i++) {
      const q = rand(seed + i * 3.7), a = i * 2.39996 + q, out = size * (0.1 + 0.42 * Math.sqrt((i + 0.5) / n)), h = size * (0.62 + 0.38 * q) * (1 - 0.25 * (i / n)), at = (k) => [x + Math.cos(a) * out * (0.25 + 0.75 * k ** 0.6), y + h * k, z + Math.sin(a) * out * (0.25 + 0.75 * k ** 0.6)], b = fine ? 190 : 16;
      m.bar(at(0), at(0.5), 0.03, flat(0x4f4d40), 4); m.bar(at(0.5), at(1), 0.018, flat(0x4d5538), 4);
      for (let j = 0; j < b; j++) { const k = 0.08 + (0.94 * j) / b, p = at(k), t = j * 2.39996, c = Math.cos(t), e = Math.sin(t), l = (fine ? 0.15 : 0.24) * (1 - 0.55 * k) * (0.7 + 0.5 * rand(j + i)), w = fine ? 0.018 : 0.06; m.blade([[p[0] - e * w, p[1], p[2] + c * w], [p[0] + e * w, p[1], p[2] - c * w], [p[0] + c * l, p[1] + l * 0.7, p[2] + e * l]], unit(c, 0.5, e), looks[(j + i) % 4], [0.7, 0.7, 1.15]); }
    }
  },
  // A young tree echium in leaf: a few bare stems from one root, a great star of long grey-green leaves at the head of each (P1342).
  echiumleaves(m, x, y, z, size, seed, fine) {
    const looks = [0x7f9448, 0x6b823c, 0x93a65a, 0x5c7334].map(flat), n = fine ? 7 : 4;
    for (let i = 0; i < n; i++) {
      const q = rand(seed + i * 3.1), a = i * 2.39996 + seed, out = size * (i ? 0.16 + 0.26 * q : 0.03), t = [x + Math.cos(a) * out, y + size * (i ? 0.45 + 0.35 * rand(seed + i) : 0.85), z + Math.sin(a) * out]; m.bar([x, y - 0.1, z], t, 0.025, flat(0x6a6250), 5);
      for (let j = 0, b = fine ? 64 : 12; j < b; j++) { const k = j / b; strap(m, t[0], t[1] - 0.2 * size * k, t[2], j * 2.4, { long: size * (0.2 + 0.18 * Math.sin(Math.min(1, k * 1.6) * 1.57)), wide: fine ? 0.042 : 0.1, lean: 0.1 + 1.5 * k, droop: 0.3, look: looks[(j + i) % 4], bits: 3 }); }
    }
  },
  blueechium(m, x, y, z, size, seed, fine) { PLANTS.echiumclump(m, x, y, z, size * 0.8, seed, fine); for (let i = 0; i < (fine ? 6 : 2); i++) { const a = i * 2.39996 + seed, r = size * 0.32 * Math.sqrt((i + 0.4) / 6), q = rand(seed + i * 2.3); PLANTS.echium(m, x + Math.cos(a) * r, y, z + Math.sin(a) * r, size * (0.78 + 0.3 * q), seed + i, fine, [0x565a86, 0x464a74, 0x686b92, 0x5d6650]); } }, // pride of Madeira: a shrub of grey leaves, a blue spike on every shoot (P1317)
  // Pride of Madeira as it stands in a hedge by the sea: many shoots from one root, narrow grey-green leaves up each, and on most a slender spike of dull blue (P1232). spike: its tones.
  madeira(m, x, y, z, size, seed, fine, spike = [0x4b4d55, 0x3d4048, 0x5a5c58, 0x50507c]) {
    const n = Math.round((fine ? 30 : 8) * size), leaf = [0x5c6f45, 0x6c8052, 0x4b5d38, 0x7b8d60, 0x54663f].map(flat), blue = spike.map(flat), b = fine ? 62 : 7, c = fine ? 96 : 8; if (fine) PLANTS.cloud(m, x, y + size * 0.05, z, size * 0.5, seed, fine, [0x3c4a2c, 0x46562f, 0x34421f, 0x51603a]);
    for (let i = 0; i < n; i++) {
      const q = rand(seed + i * 3.7), a = i * 2.39996 + q, k = Math.sqrt((i + 0.5) / n), out = size * 0.58 * k, h = size * (1 - 0.42 * k * k) * (0.82 + 0.3 * q), at = (t) => [x + Math.cos(a) * out * (0.35 + 0.65 * t), y + h * t, z + Math.sin(a) * out * (0.35 + 0.65 * t)], from = 0.68 + 0.08 * rand(seed + i), bloom = rand(seed + i * 7) < 0.72;
      m.bar(at(0), at(0.95), 0.012, flat(0x5d5a42), 4);
      for (let j = 0; j < b; j++) { const t = 0.16 + ((bloom ? from : 0.98) - 0.16) * (j / b), p = at(t), w = j * 2.39996 + i, L = (fine ? 0.19 : 0.3) * (0.7 + 0.5 * rand(j + i)), C = Math.cos(w), S = Math.sin(w), v = fine ? 0.014 : 0.06; m.blade([[p[0] + S * v, p[1], p[2] - C * v], [p[0] + C * L, p[1] + L * (0.1 + 0.45 * t), p[2] + S * L], [p[0] - S * v, p[1], p[2] + C * v]], unit(C * 0.4, 0.9, S * 0.4), leaf[(j * 3 + i) % 5], [0.65, 1.15, 0.65]); }
      if (bloom) for (let j = 0; j < c; j++) { const u = j / c, p = at(from + (1.04 - from) * u), w = j * 2.39996, r = (0.034 + 0.008 * size) * Math.min(1, u * 8 + 0.5) * (1 - u) ** 0.5 + 0.004, l = fine ? 0.026 : 0.09, C = Math.cos(w), S = Math.sin(w), v = fine ? 0.013 : 0.05; m.blade([[p[0] + C * r - S * v, p[1], p[2] + S * r + C * v], [p[0] + C * r + S * v, p[1], p[2] + S * r - C * v], [p[0] + C * (r + l * 0.4), p[1] + l, p[2] + S * (r + l * 0.4)]], unit(C, 0.4, S), blue[(j + i) % 4], [0.7, 0.7, 1.2]); }
    }
  },
  greenmadeira(m, x, y, z, size, seed, fine) { PLANTS.madeira(m, x, y, z, size, seed, fine, [0x66703c, 0x59632f, 0x757f48, 0x6b6c44]); }, // the same over, its spikes green (P1266)
  // Fatsia: a round shrub of great shining leaves, each cut into fingers (P1457, yellowed by the sun).
  fatsia(m, x, y, z, size, seed, fine) {
    const looks = [0x7f922a, 0x68802a, 0x9ba636, 0x4c6424, 0x8a9a30].map(flat), n = Math.round((fine ? 150 : 26) * size * size), core = { layer: LAYER.render, color: lin(0x1c2610) }, S = 7;
    for (let i = 0; i < S; i++) { const r = (k, h) => { const a = ((i + k) / S) * 6.2832; return [x + Math.cos(a) * size * 0.2, y + h, z + Math.sin(a) * size * 0.2]; }; m.poly([r(1, -0.1), r(0, -0.1), r(0, size * 0.42), r(1, size * 0.42)], core); m.poly([r(1, size * 0.42), r(0, size * 0.42), [x, y + size * 0.6, z]], core); }
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, a = i * 2.39996 + seed, e = Math.sqrt(1 - u * u), j = 0.8 + 0.28 * rand(seed + i), p = [x + Math.cos(a) * e * size * 0.62 * j, y + 0.08 + u * size * 0.82 * j, z + Math.sin(a) * e * size * 0.62 * j], L = (fine ? 0.25 : 0.36) * (0.75 + 0.5 * rand(seed + i * 3)), out = [Math.cos(a) * (0.35 + 0.65 * e), 0.5 * u - 0.12, Math.sin(a) * (0.35 + 0.65 * e)], side = [-Math.sin(a), 0, Math.cos(a)], N = unit(out[0] * 0.5, 0.85, out[2] * 0.5), look = looks[(i * 3) % 5], d = 0.55 + 0.5 * u;
      const at = (t, r) => [0, 1, 2].map((k) => p[k] + (out[k] * Math.cos(t) + side[k] * Math.sin(t)) * L * r - (k === 1 ? 0.1 * L * r * r * 2 : 0));
      for (let q = fine ? -3 : -1; q <= (fine ? 3 : 1); q++) { const t = q * (fine ? 0.62 : 1), w = fine ? 0.33 : 0.5; m.blade([p, at(t - w, 0.55), at(t, 1), at(t + w, 0.55)], N, look, [d * 0.8, d, d * 1.1, d]); }
    }
  },
  // A shrub under a coat of whole leaves, each folded along its rib, on bare stems that show under it: `long` and `wide` the leaf's size, `round` a blunt tip, `turned` the share gone rust and yellow, `many` the leaves for each square metre of `size`, `tall` its height for its breadth, `bare` how far up its stems show.
  leaved(m, x, y, z, size, seed, fine, { tones, rust = [0xa4683a, 0xb8954a, 0x93583a], long = 0.14, wide = 0.065, round = false, turned = 0, many = 420, tall = 0.9, bare = 0.25, stem = 0x6b5a44 }) {
    if (!fine && m.middle) { many *= 0.2; long *= 1.9; wide *= 2; } else if (!fine) { PLANTS.bush(m, x, y + size * bare * 0.3, z, size, seed, false, tones.map(flat), tall); return; } // at the middle level fewer, bigger leaves
    const looks = tones.map(flat), gone = rust.map(flat), wood = flat(stem), dark = { layer: LAYER.render, color: lin(0x27331b) }, R = size * 0.6, H = size * tall, S = 9, mid = y + H * (bare + (1 - bare) * 0.45), up = H * (1 - bare) * 0.5;
    const skin = (a, k) => 0.86 + 0.16 * Math.sin(a * 3 + seed) * (1 - k) + 0.1 * Math.sin(a * 5 + k * 6 + seed * 2), q = (i, k) => { const a = (i / S) * 6.2832, b = [-0.75, -0.1, 0.62][k], e = Math.sqrt(1 - b * b) * 0.5 * skin(a, k / 2); return [x + Math.cos(a) * R * e, mid + b * up * 0.55, z + Math.sin(a) * R * e]; };
    for (let i = 0; i < S; i++) { for (let k = 0; k < 2; k++) m.poly([q(i + 1, k), q(i, k), q(i, k + 1), q(i + 1, k + 1)], dark); m.poly([q(i + 1, 2), q(i, 2), [x, mid + up * 0.5, z]], dark); }
    for (let i = 0, n = Math.round(16 * size); i < n; i++) { const a = i * 2.39996 + seed, r = 0.3 + 0.55 * rand(seed + i * 3), c = Math.cos(a), s = Math.sin(a); m.bar([x + c * 0.16 * R * r, y - 0.05, z + s * 0.16 * R * r], [x + c * R * r * 0.9, y + H * (bare + 0.25), z + s * R * r * 0.9], 0.006 + 0.005 * size, wood, 4); }
    for (let i = 0, n = Math.round(many * size * size); i < n; i++) {
      const v = 1 - 1.86 * ((i + 0.5) / n), a = i * 2.39996 + seed, e = Math.sqrt(1 - v * v), c = Math.cos(a), s = Math.sin(a), low = v < 0 ? 1 - 0.35 * v * v : 1, d = skin(a, (v + 1) / 2) * (1 - 0.42 * rand(seed + i * 1.9) ** 1.5), r = Math.max(e, v < 0 ? 0.72 : 0) * low, p = [x + c * r * R * d, mid + v * up * (v < 0 ? 1.15 : 1) * d, z + s * r * R * d], L = long * (0.65 + 0.6 * rand(seed + i * 5.7)), w = (wide / long) * L * 0.5;
      const N = unit(c * e + (rand(seed + i * 2.3) - 0.5) * 0.9, 0.35 + 0.75 * v + (rand(seed + i * 4.1) - 0.5) * 0.5, s * e + (rand(seed + i * 6.7) - 0.5) * 0.9), t = (rand(seed + i * 3.3) - 0.5) * 3.4, A = unit(-s, 0, c), B = [N[1] * A[2] - N[2] * A[1], N[2] * A[0] - N[0] * A[2], N[0] * A[1] - N[1] * A[0]], o = unit(...[0, 1, 2].map((j) => A[j] * Math.sin(t) - B[j] * Math.cos(t) * (i % 3 ? 1 : -1) + N[j] * 0.35)), across = unit(N[1] * o[2] - N[2] * o[1], N[2] * o[0] - N[0] * o[2], N[0] * o[1] - N[1] * o[0]); // it lies over its neighbours and faces outwards, its tip a little lifted
      const at = (k, g, h) => [0, 1, 2].map((j) => p[j] + o[j] * L * k + across[j] * w * g + N[j] * h * L - (j === 1 ? 0.16 * L * k * k : 0)), base = at(0, 0, 0), tip = at(1, round ? 0.35 : 0, 0), tip2 = at(1, round ? -0.35 : 0, 0), rib = at(0.55, 0, -0.06), look = rand(seed + i * 11.1) < turned ? gone[i % gone.length] : looks[(i * 7) % looks.length], g = (0.5 + 0.5 * Math.max(0, d - 0.55) / 0.45) * (0.8 + 0.28 * (v + 1) * 0.5);
      for (const [k, T] of [[1, tip], [-1, tip2]]) m.blade([base, at(0.36, k, 0.05), at(0.72, k * (round ? 0.95 : 0.62), 0.04), T, rib], unit(N[0] * 0.8 + across[0] * k * 0.3, N[1] * 0.8 + 0.45, N[2] * 0.8 + across[2] * k * 0.3), look, [g * 0.7, g * (k > 0 ? 1.06 : 0.94), g, g * 1.05, g * 0.82]);
    }
  },
  // A hydrangea at the end of summer, some of its leaves turning (P1524), and one in flower (P1502). A tall seaside shrub of blunt blue-green leaves (P1524).
  latehydrangea(m, x, y, z, size, seed, fine) { PLANTS.leaved(m, x, y, z, size, seed, fine, { tones: [0x83ad48, 0x6f9a3e, 0x9dba58, 0x5f8a38, 0x8fb450], turned: 0.07, many: 470, long: 0.19, wide: 0.105, bare: 0.1, tall: 0.8 }); },
  pinkhydrangea(m, x, y, z, size, seed, fine) { PLANTS.leaved(m, x, y, z, size, seed, fine, { tones: [0x4f8030, 0x3f6c28, 0x649440, 0x568838], many: 460, long: 0.17, wide: 0.1, bare: 0.12 }); if (fine) PLANTS.hydrangeaheads(m, x, y, z, size, seed); },
  hydrangeaheads(m, x, y, z, size, seed) {
    const tints = [0xcb7ba2, 0xbf6a93, 0xd795b3, 0xdcaec2, 0xd3cd92].map(flat);
    for (let h = 0, n = Math.round(7 * size * size) + 2; h < n; h++) { const v = 0.1 + 0.75 * rand(seed + h * 3), a = h * 2.39996 + seed * 2, e = Math.sqrt(1 - v * v), p = [x + Math.cos(a) * e * size * 0.6, y + size * (0.5 + 0.43 * v), z + Math.sin(a) * e * size * 0.6], tone = tints[h % 7 === 6 ? 4 : h % 4], r = 0.062 + 0.028 * rand(seed + h); m.lathe({ x: p[0], z: p[2], sides: 9, rings: [[0.001, p[1] - r * 0.5], [r * 0.8, p[1] - r * 0.2], [r * 0.85, p[1] + r * 0.2], [r * 0.5, p[1] + r * 0.6], [0.001, p[1] + r * 0.7]], ...tone, color: tone.color.map((v) => v * 0.6) }); for (let i = 0; i < 130; i++) { const k = 1 - 1.6 * ((i + 0.5) / 130), b = i * 2.39996 + 0.5 * rand(i + h * 3.1), g = Math.sqrt(1 - k * k), N = [Math.cos(b) * g, k, Math.sin(b) * g], q = p.map((c, j) => c + N[j] * r * (j === 1 ? 0.75 : 1)), w = 0.014, s = unit(N[2] + 0.01, 0.1, -N[0]), t = [N[1] * s[2] - N[2] * s[1], N[2] * s[0] - N[0] * s[2], N[0] * s[1] - N[1] * s[0]], d = 0.75 + 0.35 * rand(i + h * 7); m.blade([[1, 0], [0, 1], [-1, 0], [0, -1]].map(([c, e2]) => q.map((c0, j) => c0 + (s[j] * c + t[j] * e2) * w)), unit(N[0], N[1] + 0.3, N[2]), tone, [d, d, d * 1.1, d]); } }
  },
  // A climber or a low bush of many small leaves, its new shoots rust-red, as it hangs over a wall (P541).
  tangle(m, x, y, z, size, seed, fine) { PLANTS.leaved(m, x, y, z, size, seed, fine, { tones: [0x46602a, 0x557234, 0x394f22, 0x67833f, 0x4e6a2e], many: 1700, long: 0.062, wide: 0.036, bare: 0, tall: 0.95, turned: 0.07, stem: 0x6b5644 }); },
  bluntleaf(m, x, y, z, size, seed, fine) { PLANTS.leaved(m, x, y, z, size, seed, fine, { tones: [0x5d8750, 0x6d975a, 0x4f7646, 0x93b46a, 0x648e54], many: 720, long: 0.13, wide: 0.075, round: true, tall: 0.95, bare: 0.1, stem: 0x7a6a58 }); },
  // Pride of Madeira grown to a small tree: a bent bare trunk that forks low, and at the end of every shoot a rosette of narrow grey-green leaves with a grey-blue spire standing out of it (P1486). `size`: how broad its head is.
  pridetree(m, x, y, z, size, seed, fine, trunk = 0.62, tones = [0x8f90bb, 0x7f83b2, 0xa5a4c8, 0x8b94a4]) {
    const wood = { layer: LAYER.rubble, color: lin(0x5f4d3e) }, leaf = [0x5a7748, 0x4a683c, 0x6c8a56, 0x7d9a5e].map(flat), blue = tones.map(flat), n = Math.round((fine ? 24 : 7) * size * (trunk ? 1 : 0.7)), R = size * 0.5, H = size * trunk, up = size * 0.42;
    const fork = [x + 0.14 * size, y + H * 0.45, z - 0.08 * size]; if (trunk) { m.bar([x, y - 0.1, z], fork, 0.035 * size + 0.02, wood, fine ? 8 : 4); for (let i = 0; i < 4; i++) { const a = i * 1.57 + seed; m.bar(fork, [x + Math.cos(a) * R * 0.5, y + H * 1.05, z + Math.sin(a) * R * 0.5], 0.03 + 0.008 * size, wood, fine ? 7 : 3); } }
    for (let i = 0; i < n; i++) {
      const u = 1 - (i + 0.5) / n * 1.05, a = i * 2.39996 + seed, e = Math.sqrt(Math.max(0, 1 - u * u)), c = Math.cos(a), s = Math.sin(a), p = [x + c * e * R, y + H + up * Math.max(0, u) - 0.05, z + s * e * R], root = trunk ? [x + c * R * 0.35 * e, y + H * 1.02, z + s * R * 0.35 * e] : [x + c * 0.05, y, z + s * 0.05]; if (fine) m.bar(root, p, 0.014, wood, 4);
      for (let j = 0, b = fine ? 46 : 8; j < b; j++) { const k = j / b, q = rand(seed + i * 7 + j); strap(m, p[0], p[1] - 0.3 * k * size * 0.4, p[2], j * 2.39996, { long: 0.2 + 0.12 * q, wide: fine ? 0.038 : 0.12, lean: 0.25 + 1.25 * k, droop: 0.3, look: leaf[(j + i) % 4], bits: fine ? 3 : 2 }); }
      if (rand(seed + i * 5.3) < 0.14) continue; const h = (0.42 + 0.2 * rand(seed + i * 3)) * Math.min(1, 0.55 + size * 0.2), tilt = [c * e * 0.16, s * e * 0.16], w = fine ? 0.013 : 0.05;
      for (let j = 0, b = fine ? 260 : 18; j < b; j++) { const k = (j + 0.5) / b, r = 0.062 * (1 - k) ** 0.45 * Math.min(1, k * 12 + 0.5) * (0.85 + 0.3 * rand(seed + j)), t = j * 2.39996, C = Math.cos(t), S = Math.sin(t), q = [p[0] + tilt[0] * k * h + C * r, p[1] + 0.05 + h * k, p[2] + tilt[1] * k * h + S * r], look = rand(seed + i + j * 1.7) < 0.3 ? leaf[j % 4] : blue[(j * 3) % blue.length]; m.blade([[q[0] - S * w, q[1] - w * 0.5, q[2] + C * w], [q[0] + S * w, q[1] - w * 0.5, q[2] - C * w], [q[0] + S * w * 0.7 + C * w, q[1] + w * 1.5, q[2] - C * w * 0.7 + S * w], [q[0] - S * w * 0.7 + C * w, q[1] + w * 1.5, q[2] + C * w * 0.7 + S * w]], unit(C, 0.45, S), look, [0.75, 0.8, 1.15, 1.1]); }
    }
  },
  prideshrub(m, x, y, z, size, seed, fine) { PLANTS.pridetree(m, x, y + size * 0.3, z, size, seed, fine, 0, [0x5c688e, 0x6f7a9c, 0x6f7f5a, 0x7d8a5e]); }, // a young one without a trunk, its spires only half out
  // The young plants of a giant echium: one great star of long broad leaves, bright green with a pale rib (P1486).
  echiumstar(m, x, y, z, size, seed, fine) {
    const looks = [0x8fb04c, 0x7da042, 0xa3c05c, 0x6d9038].map(flat), rib = flat(0xc5d590), n = fine ? 34 : 9; if (size > 0.7) m.bar([x, y - 0.1, z], [x, y + size * 0.45, z], 0.025, flat(0x6a6250), 6);
    for (let i = 0; i < n; i++) { const k = i / n, q = rand(seed + i * 3.1), a = i * 2.39996 + seed, o = { long: size * (0.5 + 0.18 * q) * (k < 0.15 ? 0.7 : 1), lean: 0.12 + 1.25 * k, droop: 0.28, bits: fine ? 5 : 2 }, h = y + size * (size > 0.7 ? 0.45 : 0.12) * (1 - 0.35 * k); strap(m, x, h, z, a, { ...o, wide: size * (fine ? 0.095 : 0.2), look: looks[i % 4] }); if (fine) strap(m, x, h + 0.004, z, a, { ...o, wide: size * 0.012, look: rib }); }
  },
  // Yellow flag: a stand of tall sword leaves with yellow flowers level with their tips (P1486).
  yellowflag(m, x, y, z, size, seed, fine) {
    for (let i = 0, n = fine ? 34 : 7; i < n; i++) { const q = rand(seed + i), a = i * 2.4 + q, r = 0.3 * size * Math.sqrt(rand(seed + i * 3)); strap(m, x + Math.cos(a) * r, y - 0.03, z + Math.sin(a) * r, a + q * 3, { long: size * (0.75 + 0.35 * q), wide: fine ? 0.032 : 0.1, lean: 0.03 + 0.16 * rand(seed + i * 5), droop: 0.07, look: flat([0x6f9440, 0x86a852, 0x5b7e34, 0x98b560][i % 4]), bits: fine ? 4 : 2 }); }
    const gold = [0xf0d21c, 0xe6c210, 0xf6e04a].map(flat); for (let i = 0, n = fine ? 7 : 3; i < n; i++) { const a = i * 2.39996 + seed, r = 0.28 * size * Math.sqrt((i + 0.5) / n), p = [x + Math.cos(a) * r, y + size * (0.88 + 0.2 * rand(seed + i * 7)), z + Math.sin(a) * r]; if (fine) m.bar([p[0], y, p[2]], p, 0.005, flat(0x6b8a3c), 4); const w = fine ? 0.055 : 0.09; for (let k = 0; k < 6; k++) { const b = k * 1.0472 + seed, fall = k % 2, C = Math.cos(b), S = Math.sin(b), L = fall ? w : w * 0.55, d = fall ? -0.45 : 0.9; m.blade([p, [p[0] + C * L * 0.6 - S * L * 0.42, p[1] + w * 0.25 + d * L * 0.3, p[2] + S * L * 0.6 + C * L * 0.42], [p[0] + C * L * 1.15, p[1] + d * L, p[2] + S * L * 1.15], [p[0] + C * L * 0.6 + S * L * 0.42, p[1] + w * 0.25 + d * L * 0.3, p[2] + S * L * 0.6 - C * L * 0.42]], unit(C * 0.4, 0.9, S * 0.4), gold[(i + k) % 3], [0.8, 1, 1.05, 1]); } }
  },
  // Fennel before it flowers: a soft cloud of hair-fine leaves, blue-green going yellow (P1486).
  greenfennel(m, x, y, z, size, seed, fine) { PLANTS.fennel(m, x, y, z, size, seed, fine, [0x6f9f3a, 0x88b348, 0x5d8c34, 0xa3bd4a, 0x7aa83f]); }, // in full growth, bright green (P1477)
  fennel(m, x, y, z, size, seed, fine, tones = [0x7da069, 0x8fb06c, 0x6c9166, 0xa9bd5e, 0x86aa74]) {
    const looks = tones.map(flat); if (!fine) { PLANTS.flecks(m, x, y, z, size, seed, false, [tones[0], tones[1], tones[3]], 10, 0.1); return; }
    for (let i = 0, n = Math.round(2300 * size * size); i < n; i++) { const u = 0.05 + 0.95 * rand(seed + i), a = i * 2.39996 + seed, e = Math.sqrt(1 - u * u), r = size * 0.62 * (0.55 + 0.45 * rand(seed + i * 3)), t = a + (rand(seed + i * 7) - 0.5) * 3; strap(m, x + Math.cos(a) * e * r, y + u * size * 0.72 * (0.7 + 0.3 * rand(seed + i * 9)), z + Math.sin(a) * e * r, t, { long: 0.07 + 0.06 * rand(seed + i * 5), wide: 0.006, lean: 0.3 + 1.1 * rand(seed + i * 11), droop: 0.3, look: looks[i % 5], bits: 1 }); }
  },
  brightleaf(m, x, y, z, size, seed, fine) { PLANTS.leaved(m, x, y, z, size, seed, fine, { tones: [0x86ad3e, 0x9cc04c, 0x6f9734, 0x5d862e], many: 950, long: 0.1, wide: 0.05, bare: 0.05, tall: 1.05 }); }, // a tall shrub of small bright leaves, and the gold and green one beside it (P1486)
  goldleaf(m, x, y, z, size, seed, fine) { PLANTS.leaved(m, x, y, z, size, seed, fine, { tones: [0xd8cf3a, 0xc2c43c, 0x8fa83a, 0xe6dc58], many: 1100, long: 0.07, wide: 0.036, bare: 0.05, tall: 1.1 }); },
  // A bush of evergreen spindle by the sea, small glossy leaves close together, lime where they are new (P1056).
  seaspindle(m, x, y, z, size, seed, fine) { PLANTS.leaved(m, x, y, z, size, seed, fine, { tones: [0x6f9438, 0x86ab44, 0x557a2e, 0x9bbd52, 0x476a28], many: 1900, long: 0.062, wide: 0.032, bare: 0.04, tall: 1.05 }); },
  // A big shrub clipped round by a wall, glossy green with lime tips, a branch here and there gone gold (P1477). size: as wide as high.
  limeshrub(m, x, y, z, size, seed, fine) {
    const R = size / 2, H = size, S = fine ? 12 : 6, V = [0, 0.35, 0.7, 0.9, 1], dark = { layer: LAYER.render, color: lin(fine ? 0x26351a : m.middle ? 0x3c5823 : 0x4a6c2c) }, skin = (a, v, k = 1) => { const r = R * k * (1 - Math.max(0, (v - 0.35) / 0.65) ** 2.6) ** 0.5 * (v < 0.3 ? 0.82 + 0.6 * v : 1) * (1 + 0.05 * Math.sin(a * 3 + seed) + 0.03 * Math.sin(a * 7 + v * 5)); return [x + Math.cos(a) * r, y + v * H * (k + 0.02), z + Math.sin(a) * r]; };
    for (let j = 1; j < 5; j++) for (let i = 0; i < S; i++) { const a = (i / S) * 6.2832, b = ((i + 1) / S) * 6.2832, q = [skin(b, V[j - 1], 0.9), skin(a, V[j - 1], 0.9), skin(a, V[j], 0.9), skin(b, V[j], 0.9)]; m.poly(j === 4 ? q.slice(0, 3) : q, dark); }
    const GREEN = [0x4f7f2a, 0x6a9634, 0x3f6a24, 0x7fa53c, 0x5b8a2e].map(flat), LIME = [0xa5bb48, 0xb9c65a, 0x8fae3e].map(flat), GOLD = [0xe3cf4c, 0xd2c044, 0xeede72].map(flat), n = Math.round((fine ? 620 : m.middle ? 190 : 0) * size * size), leaves = fine ? 7 : 4, L0 = fine ? 0.085 : 0.14;
    for (let i = 0; i < n; i++) { // tufts of narrow leaves, each at the end of its twig; where a branch has turned, all gold
      const a = i * 2.39996 + seed, v = 0.03 + 0.97 * ((i + 0.5) / n) ** 0.8, c = skin(a, v, 0.93 + 0.09 * rand(seed + i * 3)), e = Math.max(0, (v - 0.35) / 0.65) ** 2, d = unit(Math.cos(a) * (1 - e * 0.8), 0.25 + e, Math.sin(a) * (1 - e * 0.8)), gone = Math.sin(a * 2.3 + seed) * Math.sin(v * 9 + seed * 2 + a) > 0.72, young = rand(seed + i * 7) < 0.4, s = unit(d[2], 0, -d[0]), t = [d[1] * s[2], d[2] * s[0] - d[0] * s[2], -d[1] * s[0]];
      for (let k = 0; k < leaves; k++) { const b = k * 2.39996 + i, out = k < 2 ? 0.25 : 0.95, l = L0 * (0.75 + 0.5 * rand(i * 5 + k)), p = [0, 1, 2].map((h) => d[h] * (1.15 - out * 0.8) + (s[h] * Math.cos(b) + t[h] * Math.sin(b)) * out), w = unit(d[1] * p[2] - d[2] * p[1], d[2] * p[0] - d[0] * p[2], d[0] * p[1] - d[1] * p[0]), at = (q, g) => [0, 1, 2].map((h) => c[h] + p[h] * l * q + w[h] * l * 0.17 * g), N = unit(d[0] + 0.3 * p[0], d[1] + 0.35, d[2] + 0.3 * p[2]), g = 0.72 + 0.4 * rand(i * 2 + k * 3);
        m.blade([at(0, 0), at(0.45, 1), at(1, 0), at(0.45, -1)], N, gone ? GOLD[(i + k) % 3] : young && k < 4 ? LIME[(i + k) % 3] : GREEN[(i * 3 + k) % 5], [g * 0.6, g, g * 1.08, g]); }
    }
  },
  // Mallow come up along the foot of a wall: rounded soft leaves in a low heap (P1070).
  mallow(m, x, y, z, size, seed, fine) { PLANTS.leaved(m, x, y, z, size, seed, fine, { tones: [0x557a34, 0x48692c, 0x688a3e, 0x3d5c27], many: 1500, long: 0.07, wide: 0.066, round: true, bare: 0.05, tall: 0.75 }); },
  // Griselinia, the hedge shrub of the islands: blunt glossy leaves, yellow-green where the light is on them, on bare trunks that show under it (P514).
  lightgriselinia(m, x, y, z, size, seed, fine) { PLANTS.leaved(m, x, y, z, size, seed, fine, { tones: [0x4a6b2c, 0x5c8036, 0x3a5723, 0x74984a, 0x446429, 0x8fab63], many: 380, long: 0.155, wide: 0.095, round: true, bare: 0.1, tall: 1.08, stem: 0x3f392e }); }, // the same with a third of the leaves, each larger: for one 8 m or more from any photograph's camera
  griselinia(m, x, y, z, size, seed, fine) { PLANTS.leaved(m, x, y, z, size, seed, fine, { tones: [0x4a6b2c, 0x5c8036, 0x3a5723, 0x74984a, 0x446429, 0x8fab63], many: 1150, long: 0.095, wide: 0.056, round: true, bare: 0.1, tall: 1.08, stem: 0x3f392e }); },
  // A tall glossy shrub with long leaves in whorls, as rhododendrons have (P1477).
  whorlshrub(m, x, y, z, size, seed, fine) { PLANTS.leaved(m, x, y, z, size, seed, fine, { tones: [0x4f7a2c, 0x679338, 0x3d6424, 0x7fa646, 0x345820], many: 360, long: 0.19, wide: 0.06, bare: 0, tall: 1.05 }); },
  variegated(m, x, y, z, size, seed, fine) { PLANTS.leaved(m, x, y, z, size, seed, fine, { tones: [0xaab58a, 0xc9cda8, 0x8d9f6c, 0xd8d9bc], many: 1500, long: 0.06, wide: 0.032, bare: 0, tall: 1 }); }, // the clipped head of a standard with cream-edged leaves (P1486)
  magentamound(m, x, y, z, size, seed, fine) { PLANTS.pinkdaisies(m, x, y, z, size, seed, fine, [0xb52a92, 0xc43aa0, 0x9f2482, 0xd055b0], 560); }, // osteospermums in full flower over the edge of a lawn (P1486)
  lilacmound(m, x, y, z, size, seed, fine) { PLANTS.pinkdaisies(m, x, y, z, size, seed, fine, [0xb956ab, 0xcb72bd, 0xa94a9c, 0xd68cc9], 900); }, // the same paler and thicker, hanging over a raised bed (P1283)
  // Aeoniums: bare branching stems, a flat dark purple rosette on each (P1457).
  aeonium(m, x, y, z, size, seed, fine, tones = [0x3a1c28, 0x4c2431, 0x2e1822], eye = 0x5d5a2c, many = 1, broad = 1) {
    const heads = Math.round((fine ? 22 : 7) * size * size * many) + 2, dark = tones.map(flat), heart = flat(eye), stem = flat(0x8a7a64);
    for (let h = 0; h < heads; h++) {
      const q = rand(seed + h), a = h * 2.39996 + seed, r = size * 0.55 * Math.sqrt((h + 0.5) / heads), t = [x + Math.cos(a) * r, y + size * (0.45 + 0.45 * q) * (1.1 - 0.5 * r / size), z + Math.sin(a) * r], R = (0.12 + 0.07 * rand(seed + h * 3)) * broad, tilt = [Math.cos(a) * 0.35 * (r / size), Math.sin(a) * 0.35 * (r / size)];
      if (fine) m.bar([x + Math.cos(a) * r * 0.4, y, z + Math.sin(a) * r * 0.4], t, 0.012 * broad, stem, broad > 1 ? 6 : 4);
      for (const [n, k, up, look] of fine ? [[10, 1, 0.012, 0], [6, 0.6, 0.04, 1], [3, 0.26, 0.055, 3]] : [[6, 1.1, 0.02, 0]]) for (let i = 0; i < n; i++) { const b = (i / n) * 6.2832 + k * 5, c = Math.cos(b), s = Math.sin(b), w = (3.4 / n) * 0.5, P = (d, g) => { const X = Math.cos(b + g) * R * k * d, Z = Math.sin(b + g) * R * k * d; return [t[0] + X, t[1] + up * d - X * tilt[0] - Z * tilt[1], t[2] + Z]; }; m.blade([t, P(0.75, -w), P(1.05, 0), P(0.75, w)], unit(c * 0.3, 0.95, s * 0.3), look === 3 ? heart : dark[(i + h + look) % 3], [0.6, 0.95, 1.15, 0.95]); }
    }
  },
  aeoniumbloom(m, x, y, z, size, seed, fine) { PLANTS.aeonium(m, x, y - size * 0.2, z, size, seed, fine, undefined, undefined, 2.4); for (let i = 0, n = Math.max(2, Math.round(3 * size)); i < n; i++) { const c = i * 2.39996 + seed * 1.7, r = size * 0.4 * Math.sqrt((i + 0.4) / n), h = y + size * (0.66 + 0.16 * rand(seed + i * 5)), px = x + Math.cos(c) * r, pz = z + Math.sin(c) * r; if (fine) m.bar([px, y + size * 0.3, pz], [px, h + 0.02, pz], 0.012, flat(0x7d8a45), 4); PLANTS.flecks(m, px, h, pz, 0.24, seed + i, fine, [0xe0b41c, 0xd2a314, 0xecc63a, 0xb8941c], fine ? 5200 : 180, fine ? 0.016 : 0.09); } }, // the same with its cones of yellow flowers (P1226)
  greataeonium(m, x, y, z, size, seed, fine) { PLANTS.aeonium(m, x, y, z, size, seed, fine, [0x35161f, 0x471f29, 0x28131a], 0x54402a, 0.14, 1.65); }, // a few broad rosettes on tall bare stems (P1516)
  // The green kind, crowded over old walls: fresh green rosettes gone yellow at the heart (P1363, P1364).
  greenaeonium(m, x, y, z, size, seed, fine) { PLANTS.cloud(m, x, y + size * 0.05, z, size * 0.55, seed, fine, [0x3f5524, 0x334719, 0x4d6229, 0x5a5a34]); PLANTS.aeonium(m, x, y - size * 0.25, z, size, seed, fine, [0x64802f, 0x55722a, 0x7a9239], 0xa8a647, 3.4); },
  shadeaeonium(m, x, y, z, size, seed, fine) { PLANTS.cloud(m, x, y + size * 0.05, z, size * 0.55, seed, fine, [0x2c4220, 0x223617, 0x375026]); PLANTS.aeonium(m, x, y - size * 0.25, z, size, seed, fine, [0x3c5a26, 0x304c1f, 0x4a692e], 0x64802f, 3.4); }, // the same, dark and glossy out of the sun (P1498)
  // What hangs on an old wall by its roots, leaf all round and nothing under it (P324).
  hanger(m, x, y, z, size, seed, fine) { PLANTS.cloud(m, x, y, z, size * 0.6, seed, fine, [0x4c6a2c, 0x3d5824, 0x638038, 0x7d8a3c]); PLANTS.cloud(m, x, y - size * 0.3, z, size * 0.42, seed + 2, fine, [0x4c6a2c, 0x34491f, 0x6d7436]); },
  // Ivy close over old stones, small dark leaves with a few bright ones; set it in the face of a wall (P787).
  ivy(m, x, y, z, size, seed, fine) { PLANTS.cloud(m, x, y - size * 0.35, z, size, seed, fine, [0x2c4a1c, 0x23401a, 0x38591f, 0x1d3616, 0x5a7c34], 2600, 0.03); },
  // What creeps down a wall beside it: fresh small leaves (P787).
  freshivy(m, x, y, z, size, seed, fine) { PLANTS.cloud(m, x, y - size * 0.35, z, size, seed, fine, [0x4f7a26, 0x5f8c30, 0x3f661f, 0x76a040], 2200, 0.03); },
  // And two more that hang on that wall: a small-leaved creeper gone brown for the winter, and green aeoniums crowded down its face, yellow at the edge (P787).
  russetivy(m, x, y, z, size, seed, fine) { PLANTS.cloud(m, x, y - size * 0.35, z, size, seed, fine, [0x5f4c34, 0x4d3e2b, 0x71603c, 0x56602f, 0x6a4a36], 3000, 0.022); },
  aeoniumfall(m, x, y, z, size, seed, fine) { PLANTS.cloud(m, x, y - size * 0.35, z, size, seed, fine, [0x86a136, 0x9ab545, 0x6d8a2c, 0xb2c158, 0x7c9a34], 1300, 0.055); },
  // A low mound of small fresh leaves with a few purple daisies open on it (P1364).
  capedaisies(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size * 0.95, seed, fine, [0x3f5a28, 0x4a662e, 0x365024].map(flat), 0.42, 0.3); if (!fine) return; PLANTS.flecks(m, x, y, z, size, seed, fine, [0x5a7a35, 0x4b6a2c, 0x6b8a40, 0x3f5c26], 1900, 0.025); PLANTS.flecks(m, x, y + 0.02, z, size * 1.02, seed + 3, fine, [0xa8588f, 0x91447d, 0xb870a4], 9, 0.027); },
  golddaisies(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size * 0.95, seed, fine, [0x4a6630, 0x557338, 0x3f5a28].map(flat), 0.42, 0.3); if (!fine) { PLANTS.flecks(m, x, y, z, size, seed, true, [0xe2a41c, 0xeab42c], 26, 0.09); return; } PLANTS.flecks(m, x, y, z, size, seed, fine, [0x5a7a35, 0x4b6a2c, 0x6b8a40, 0x3f5c26], 1300, 0.025); PLANTS.flecks(m, x, y + 0.02, z, size * 1.03, seed + 3, fine, [0xe2a41c, 0xeab42c, 0xd98f14, 0xf0c23a], 520, 0.034); }, // the same under gold daisies (P1295, P1352)
  magentadaisies(m, x, y, z, size, seed, fine) { PLANTS.capedaisies(m, x, y, z, size, seed, fine); if (fine) PLANTS.flecks(m, x, y + 0.03, z, size * 1.03, seed + 7, fine, [0xb0469a, 0x9a3a86, 0xc062ac, 0xa34f95], 130, 0.03); }, // the same in full flower (P1302)
  bronzeflax(m, x, y, z, size, seed, fine) { PLANTS.flax(m, x, y, z, size, seed, fine, [0x4c3328, 0x5f412e, 0x3c2a22, 0x725338]); }, // P1309
  purpleflax(m, x, y, z, size, seed, fine) { PLANTS.flax(m, x, y, z, size, seed, fine, [0x3d2b2c, 0x4f3835, 0x2f2224, 0x66504a]); }, // dark purple-brown, nearly black (P702)
  blueflax(m, x, y, z, size, seed, fine) { PLANTS.flax(m, x, y, z, size, seed, fine, [0x6f8c7a, 0x5d7a69, 0x849c88, 0x4f6b5b]); }, // blue-green swords (P1309)
  // Geraniums: round leaves under many heads of red.
  geranium(m, x, y, z, size, seed, fine) {
    const leaves = [0x4f7034, 0x5f8040, 0x41602b].map(flat), reds = [0xc3202e, 0xd63a42, 0xa81624].map(flat), n = Math.round((fine ? 190 : 22) * size), f = Math.round((fine ? 22 : 8) * size), put = (i, k, lift) => { const a = i * 2.39996 + seed, r = size * 0.5 * Math.sqrt((i + 0.5) / k); return [x + Math.cos(a) * r, y + lift * (1 - 0.6 * (r / size) ** 2) * (0.75 + 0.4 * rand(seed + i * 5)), z + Math.sin(a) * r]; };
    const disc = (p, w, look, sides, tip) => { const P = (i) => { const a = (i / sides) * 6.2832; return [p[0] + Math.cos(a) * w, p[1] + Math.sin(a) * w * tip, p[2] + Math.sin(a) * w]; }; m.blade(Array.from({ length: sides }, (_, i) => P(-i)), unit(0, 1, -tip), look); };
    for (let i = 0; i < n; i++) disc(put(i, n, size * 0.42 * (0.25 + 0.75 * rand(seed + i * 9))), fine ? 0.045 : 0.13, leaves[i % 3], fine ? 5 : 4, rand(seed + i) - 0.5);
    for (let i = 0; i < f; i++) { const p = put(i, f, size * 0.52); if (fine) m.bar([p[0], y + size * 0.2, p[2]], p, 0.004, leaves[0], 3); for (let k = 0; k < (fine ? 6 : 1); k++) { const u = k / 6, a = k * 2.4, e = Math.sqrt(1 - u * u) * 0.04; disc([p[0] + Math.cos(a) * e, p[1] + u * 0.045, p[2] + Math.sin(a) * e], fine ? 0.024 : 0.08, reds[(i + k) % 3], fine ? 5 : 4, 0.4 * Math.sin(a)); } }
  },
  // Daisies standing open all over a round shrub, each of eight petals round its eye, turned up to the light: what flowers on `silvereuryops` and `greeneuryops`. many: how many to a square metre of its dome; r: how big one is.
  dometops(m, x, y, z, size, seed, fine, { many, r, petals, eye }) {
    const n = Math.round((fine ? many : 22) * size * size), look = petals.map(flat), middle = flat(eye);
    for (let i = 0; i < n; i++) {
      const u = 1 - 0.93 * ((i + 0.5) / n), a = i * 2.39996 + seed + 0.5 * rand(seed + i * 1.7), e = Math.sqrt(1 - u * u), N = unit(Math.cos(a) * e * 0.8, 0.45 + u, Math.sin(a) * e * 0.8), out = 1.0 + 0.1 * rand(seed + i * 2.3), c = [x + Math.cos(a) * e * size * 0.52 * out, y + size * (0.1 + 0.68 * u * out), z + Math.sin(a) * e * size * 0.52 * out], A = unit(N[1], -N[0], 0.001), B = [N[1] * A[2] - N[2] * A[1], N[2] * A[0] - N[0] * A[2], N[0] * A[1] - N[1] * A[0]], R = (fine ? r : r * 2.1) * (0.8 + 0.4 * rand(seed + i * 3.9)), P = (t, d, up = 0) => [0, 1, 2].map((k) => c[k] + (A[k] * Math.cos(t) + B[k] * Math.sin(t)) * d + N[k] * up), L = look[i % look.length];
      for (let k = 0; k < (fine ? 4 : 1); k++) { const b = (k * Math.PI) / 4 + i, w = fine ? 0.26 : 0.7; m.blade([P(b - w, R), P(b + w, R), P(b + Math.PI - w, R), P(b + Math.PI + w, R)], N, L, [1, 1, 1, 1]); } if (fine) m.blade([0, 1, 2, 3].map((k) => P(k * 1.571, R * 0.3, 0.004)), N, middle, [1, 1, 1, 1]);
    }
  },
  // Euryops of two kinds, yellow daisies over fine cut leaves: the silver one, and the green one in full flower, a low wide mound (the garden on the lane, Bryher, P1661).
  silvereuryops(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size * 0.95, seed, fine, [0x66705c, 0x788270, 0x545e4c].map(flat), 0.7, 0.4); if (fine) PLANTS.flecks(m, x, y, z, size, seed, fine, [0x9aa592, 0xb0b9a8, 0x848f7c, 0x727d69, 0xc0c8b8], 2600, 0.022); PLANTS.dometops(m, x, y, z, size, seed, fine, { many: 120, r: 0.024, petals: [0xf0c81e, 0xe6ba14, 0xf5d438], eye: 0xd9a015 }); },
  greeneuryops(m, x, y, z, size, seed, fine) { PLANTS.bush(m, x, y, z, size * 0.95, seed, fine, [0x47602c, 0x557036, 0x3b5124].map(flat), 0.55, 0.3); if (fine) PLANTS.flecks(m, x, y, z, size, seed, fine, [0x6b8a42, 0x5a7838, 0x7d9a50, 0x4a662c], 2400, 0.024); PLANTS.dometops(m, x, y, z, size, seed, fine, { many: 260, r: 0.033, petals: [0xf4cb12, 0xecbe0c, 0xf8d82e], eye: 0xdb9a10 }); },
  // Great cupped rosettes, blue-green and red where the sun has caught their edges (P1661).
  cuprosettes(m, x, y, z, size, seed, fine) { PLANTS.freshaeonium(m, x, y, z, size, seed, fine, { tones: [0x64866a, 0x557861, 0x6f9070, 0x8a7656], middle: 0x86a884, broad: 1.1, many: 0.75, plump: 1.9, cup: 0.45 }); },
  // A shrub of stiff rosettes, dark and broad-leaved, many of its heads gone to brown seed.
  rosettes(m, x, y, z, size, seed, fine) {
    const heads = Math.round((fine ? 26 : 9) * size * size), dark = [0x3f5c35, 0x4d6b3c, 0x5c7a45, 0x36502f].map(flat);
    for (let h = 0; h < heads; h++) {
      const u = (h + 0.4) / heads, a = h * 2.39996 + seed, e = Math.sqrt(1 - (1 - u) ** 2) * size * 0.75, t = [x + Math.cos(a) * e, y + size * (0.32 + 0.6 * (1 - u)) * (0.85 + 0.3 * rand(seed + h)), z + Math.sin(a) * e]; if (fine) m.bar([x + Math.cos(a) * e * 0.3, y, z + Math.sin(a) * e * 0.3], t, 0.012, flat(0x5a4c38), 4);
      for (let i = 0, n = fine ? 15 : 5; i < n; i++) { const q = rand(seed + i + h * 20); strap(m, ...t, i * 2.4 + h, { long: 0.17 + 0.13 * q, wide: fine ? 0.042 : 0.11, lean: 0.45 + 1.0 * (i / n), droop: 0.22, look: dark[(i + h) % 4], bits: 2 }); }
      if (h % 3 === 0) for (let i = 0; i < (fine ? 16 : 3); i++) { const b = i * 2.4, k = i / 16, w = fine ? 0.022 : 0.06, X = t[0] + Math.cos(b) * 0.04, Z = t[2] + Math.sin(b) * 0.04, Y = t[1] + 0.02 + 0.2 * k; m.blade([[X - w, Y, Z], [X + w, Y, Z], [X + Math.cos(b) * 0.03, Y + 0.05, Z + Math.sin(b) * 0.03]], unit(Math.cos(b), 0.5, Math.sin(b)), flat(i % 2 ? 0x4a3a2c : 0x63503c)); }
    }
  },
  // A tree aloe spread into a bank: rosettes of thick arching pointed leaves, green gone bronze at the ends, crowded over each other (P1345).
  aloe(m, x, y, z, size, seed, fine) {
    const heads = Math.round((fine ? 13 : 6) * size * size) + 2, tones = [0x7d8a4a, 0x8f8a4c, 0x66763e, 0xa08a50, 0x8a6f45].map(flat);
    if (fine) PLANTS.bush(m, x, y, z, size * 0.95, seed, fine, [0x4c5530, 0x3f4828].map(flat), 0.6, 0.2);
    for (let h = 0; h < heads; h++) {
      const u = (h + 0.4) / heads, a = h * 2.39996 + seed, r = Math.sqrt(1 - (1 - u) ** 2) * size * 0.62, t = [x + Math.cos(a) * r, y + size * (0.2 + 0.5 * (1 - u)) * (0.85 + 0.3 * rand(seed + h)), z + Math.sin(a) * r];
      for (let i = 0, n = fine ? 17 : 6; i < n; i++) { const q = rand(seed + i + h * 20); strap(m, ...t, i * 2.4 + h, { long: 0.3 + 0.16 * q, wide: fine ? 0.055 : 0.13, lean: 0.2 + 1.05 * (i / n), droop: 0.3, look: tones[Math.floor(rand(seed + i * 3 + h * 7) * 5)] }); }
    }
  },
  // A young shrub of a few long upright shoots with grey-green leaves up them.
  shoots(m, x, y, z, size, seed, fine) {
    for (let k = 0, n = fine ? 9 : 5; k < n; k++) {
      const a = k * 2.4 + seed, top = size * (0.6 + 0.4 * rand(seed + k)), out = 0.28 * size * rand(seed + k * 3), at = (t) => [x + Math.cos(a) * out * t, y + top * t, z + Math.sin(a) * out * t]; m.bar(at(0), at(1), 0.01, flat(0x7a7358), 4);
      for (let i = 0, c = fine ? 34 : 7; i < c; i++) { const t = 0.15 + 0.85 * i / c; strap(m, ...at(t), i * 2.4 + k, { long: 0.09 + 0.05 * rand(seed + i), wide: fine ? 0.036 : 0.1, lean: 0.7 + 0.3 * (1 - t), droop: 0.2, look: flat(i % 3 ? 0x8d9c78 : 0xa7b392), bits: 2 }); }
    }
  },
  // A great clump of cabbage palms grown together from one root, heads from the knee to the top lying one on another, so that nothing shows but long hanging leaves down to the ground, pale where the light takes them, straw-coloured dead ones underneath (the campsite's entrance, P764, P726). `size` is how high it stands.
  palmthicket(m, x, y, z, size, seed, fine) {
    const greens = [0x7c9146, 0x93a653, 0x667c3a, 0xb4b76a, 0xc9c484, 0x869a4c].map(flat), dead = [0xa08a5c, 0x8a7048, 0xb29b6c].map(flat), heads = fine ? 92 : 24, n = fine ? 54 : 15;
    PLANTS.cloud(m, x, y + size * 0.05, z, size * 0.24, seed, false, [0x28301a, 0x1f2614, 0x333a20]); m.bar([x, y - 0.2, z], [x, y + size * 0.78, z], size * 0.15, flat(0x23261a), 8);
    for (let h = 0; h < heads; h++) {
      const k = (h + 0.5) / heads, a = h * 2.39996 + seed, up = k ** 0.9, swell = 0.85 + 0.3 * rand(seed + h * 7), out = size * 0.385 * swell * (up > 0.6 ? Math.sqrt(Math.max(0.02, 1 - ((up - 0.6) / 0.42) ** 2)) : 0.82 + 0.3 * up), c = Math.cos(a), s = Math.sin(a), low = up < 0.22, t = [x + c * out, y + 0.35 + size * 0.8 * up, z + s * out];
      const from = m.vertices; for (let i = 0; i < n; i++) {
        const f = i / n, r = rand(seed + i + h * 50), old = f > (low ? 0.78 : 0.96), b = a + (i * 2.39996 % 6.2832 - 3.1416) * 0.85; // few point back into the clump, where they are never seen
        strap(m, t[0], t[1] - 0.2 * f, t[2], b, { long: (low ? 0.65 : 0.9) + 0.3 * r, wide: fine ? 0.084 : 0.2, lean: 0.15 + 1.3 * f + 0.2 * r, droop: 0.12 + 0.24 * r, bits: fine ? 4 : 3, look: old ? dead[i % 3] : greens[(rand(seed + i * 3 + h) * 97 | 0) % 6] });
      }
      sways(m, from, t, 1.1, 1.1);
    }
  },
  // An old cabbage palm that has been cut or blown down and come again: many stems from one root, a head on each from the knee to the top, so
  // the leaves hang almost to the ground all round. `size` is how high the top head's middle stands.
  palmclump(m, x, y, z, size, seed, fine) {
    const bark = { layer: LAYER.rubble, color: lin(0x4d4538) }, greens = [0x55642f, 0x687538, 0x46552b, 0x83864a, 0x99955a].map(flat), dead = [0x9a7f52, 0x86694a].map(flat), heads = fine ? 40 : 18;
    for (let h = 0; h < heads; h++) {
      const k = (h + 0.3) / heads, a = h * 2.39996 + seed, phi = 0.1 + 1.95 * Math.sqrt(k), swell = 0.88 + 0.24 * rand(seed + h * 7), out = size * 0.34 * Math.sin(phi) * swell, up = size * Math.max(0.17, 0.42 + 0.56 * Math.cos(phi) * swell), c = Math.cos(a), s = Math.sin(a), t = [x + c * out, y + up, z + s * out], knee = [x + c * out * 0.5, y + up * 0.62, z + s * out * 0.5];
      m.bar([x + c * 0.2, y - 0.2, z + s * 0.2], knee, 0.08, bark, fine ? 6 : 4); m.bar(knee, t, 0.06, bark, fine ? 6 : 4);
      const n = fine ? 78 : 20, root = m.vertices;
      for (let i = 0; i < n; i++) {
        const f = i / n, r = rand(seed + i + h * 50), old = f > 0.93, from = 0.35 * f;
        strap(m, t[0] - c * from * 0.3, t[1] - from, t[2] - s * from * 0.3, i * 2.4 + h, { long: 0.85 + 0.45 * r, wide: fine ? 0.066 : 0.17, lean: 0.1 + 1.6 * f ** 1.2 + 0.25 * r, droop: old ? 0.45 : 0.16 + 0.26 * r, look: old ? dead[i % 2] : greens[(rand(seed + i * 3 + h) * 97 | 0) % 5] });
      }
      sways(m, root, t, 1.1, 1.1);
    }
  },
  // An old one above its garden: a taller, thinner trunk, its lower fronds dead and hanging grey, and ivy grown up into the crown (P1130, P1160).
  oldpalm(m, x, y, z, size, seed, fine) {
    PLANTS.palm(m, x, y, z, size, seed, fine, 0.74, 0.86, 0.84); const ivy = [0x3c4f22, 0x4d6229, 0x314219, 0x66742f];
    for (const [a, r, h, s] of [[0.4, 0.5, 0.1, 0.74], [2.3, 0.6, -0.1, 0.8], [4.4, 0.55, -0.2, 0.74], [3.4, 0.55, -0.75, 0.66], [5.5, 0.4, -0.8, 0.55], [3.2, 0.3, -1.3, 0.42]]) PLANTS.cloud(m, x + Math.cos(a) * r, y + size + h - s * 0.35, z + Math.sin(a) * r, s, seed + a, fine, ivy);
  },
  // A tree echium before it flowers: a bare stem, then close tiers of long narrow leaves that arch out and down, shorter to a green tip (P1370).
  freshaeonium(m, x, y, z, size, seed, fine, { tones = [0x7d9f58, 0x6b8f48, 0x8fb068, 0x5c8040], middle = 0xa6c27a, broad = 1, many: crowd = 1, plump = 1, cup = 0 } = {}) { // a hill of full green rosettes, each of many broad leaves cupped one inside another, lying edge to edge (P1524)
    const looks = tones.map(flat), heart = flat(middle), R = size * 0.55, H = size * 0.5; PLANTS.cloud(m, x, y, z, size * 0.42, seed, fine, [0x2c3f1c, 0x24351a, 0x3a5224]); const many = Math.round((fine ? 40 : 12) * size * size * crowd) + 2;
    for (let h = 0; h < many; h++) { const u = 1 - 0.95 * ((h + 0.5) / many), a = h * 2.39996 + seed, e = Math.sqrt(1 - u * u), N = unit(Math.cos(a) * e, 0.35 + u, Math.sin(a) * e), p = [x + Math.cos(a) * e * R, y + H * (0.25 + 0.75 * u), z + Math.sin(a) * e * R], A = unit(N[1], -N[0], 0.001), B = [N[1] * A[2] - N[2] * A[1], N[2] * A[0] - N[0] * A[2], N[0] * A[1] - N[1] * A[0]], r = (0.085 + 0.045 * rand(seed + h * 3)) * broad, P = (t, d, l) => [0, 1, 2].map((k) => p[k] + (A[k] * Math.cos(t) + B[k] * Math.sin(t)) * d * r + N[k] * l * r);
      for (const [n, out, lean, back] of fine ? [[11, 1, 0.12, -0.1], [10, 0.8, 0.34, 0], [8, 0.58, 0.5, 0.06], [6, 0.36, 0.55, 0.14]] : [[6, 1, 0.1, 0]]) for (let i = 0; i < n; i++) { const tilt = lean + cup * (1.1 - out), t = (i / n) * 6.2832 + out * 9 + h, w = (fine ? 0.62 * plump : 0.52) * 2.6 / n, look = out < 0.4 ? heart : looks[(h + (out * 10 | 0)) % 4]; m.blade([P(t, out * 0.15, back), P(t - w * 0.8, out * 0.62, back + tilt * 0.5), P(t - w * 0.5, out * 0.95, back + tilt), P(t, out * 1.04, back + tilt * 1.15), P(t + w * 0.5, out * 0.95, back + tilt), P(t + w * 0.8, out * 0.62, back + tilt * 0.5)], unit(N[0] + 0.25 * (P(t, 1, 0)[0] - p[0]) / r * -1, N[1] + 0.3, N[2] + 0.25 * (P(t, 1, 0)[2] - p[2]) / r * -1), look, [0.4, 0.75, 1, 1.15, 1, 0.75]); } }
  },
  treeechium(m, x, y, z, size, seed, fine) {
    const n = fine ? 250 : 26, foot = 0.2, looks = [0x3f5a30, 0x4b6838, 0x36502b, 0x587540].map(flat), young = flat(0x93a23e), bark = flat(0x6b6350);
    m.bar([x, y - 0.1, z], [x, y + size * 0.5, z], 0.034, bark, fine ? 7 : 4); m.bar([x, y + size * 0.5, z], [x, y + size * 0.97, z], 0.022, young, fine ? 6 : 3);
    for (let i = 0; i < n; i++) {
      const k = (i + 0.5) / n, h = foot + (0.98 - foot) * k, q = rand(seed + i * 1.3), long = 0.31 * size * (k < 0.15 ? 0.75 + 1.7 * k : 1) * (1 - k) ** 0.75 * (0.85 + 0.3 * q) + 0.05;
      strap(m, x, y + size * h, z, i * 2.39996 + 0.2 * q, { long, wide: (fine ? 0.036 : 0.12) * (1 - 0.45 * k), lean: 1.25 - 0.85 * k + 0.2 * q, droop: 0.42 - 0.3 * k, look: k > 0.9 ? young : looks[i % 4] });
    }
  },
  // The cabbage palm of these gardens: a bare trunk that forks, a ball of narrow leaves on each head, dead ones hanging under.
  cordyline(m, x, y, z, size, seed, fine) {
    const bark = { layer: LAYER.rubble, color: lin(0x8a7a66), whole: true }, fork = size * 0.62, heads = size > 3.4 ? 3 : size > 3.1 ? 2 : 1;
    m.bar([x, y - 0.2, z], [x, y + fork, z], 0.1, bark, 7);
    for (let h = 0; h < heads; h++) {
      const a = (h / heads) * 6.28 + seed, r = heads > 1 ? 0.45 : 0.05, t = [x + Math.cos(a) * r, y + size * (0.9 + 0.12 * rand(seed + h)), z + Math.sin(a) * r];
      m.bar([x, y + fork - 0.05, z], t, 0.07, bark, 6);
      const n = fine ? 80 : 20, from = m.vertices;
      for (let i = 0; i < n; i++) { const k = i / n, q = rand(seed + i + h * 50), dead = k > 0.88; strap(m, ...t, i * 2.4, { long: 0.75 + 0.3 * q, wide: fine ? 0.05 : 0.12, lean: 0.1 + 2.3 * k * k + 0.15 * q, droop: dead ? 0.35 : 0.16, look: dead ? flat(0x9a7f52) : GREENS[q < 0.5 ? 1 : 3] }); }
      sways(m, from, t, 1.2, 0.95);
    }
  },
};

const THINGS = {
  // An old cabbage palm, forked, each head a great shock of leaves with the old ones hanging (P1532). `size` is its whole height; it forks along `turn`, the lower head that way.
  // A younger one, one great mop of leaves on a trunk that leans the way it is turned, the lowest hanging straight down (P1533). `size` to the middle of the mop.
  mophead(m, x, y, z, size, turn, fine) {
    const bark = { layer: LAYER.rubble, color: lin(0x96897a) }, greens = [0x6c8038, 0x5f7a34, 0x86954a, 0x4b6630].map(flat), old = [0xa39a4c, 0xb08f52, 0xc0a566].map(flat), n = fine ? 330 : 34, t = [x + Math.cos(turn) * size * 0.2, y + size, z + Math.sin(turn) * size * 0.2];
    m.bar([x, y - 0.2, z], t, 0.11, bark, 8); const from = m.vertices;
    for (let i = 0; i < n; i++) { const k = i / n, q = rand(i * 1.3 + x), low = k > 0.72; strap(m, t[0], t[1] - 0.3 * k, t[2], i * 2.4, { long: 0.85 + 0.4 * q, wide: fine ? 0.05 : 0.17, lean: 0.06 + 2.0 * k ** 1.1 + 0.2 * q, droop: low ? 0.3 : 0.22, look: low && q < 0.55 ? old[i % 3] : greens[i % 4], bits: fine ? 4 : 3 }); }
    sways(m, from, t, 1.2, 1.1);
  },
  // The head alone, for a trunk made by hand: a ball of narrow leaves about `size` across, the lowest hanging and some of them dead (P1494).
  darkcrown(m, x, y, z, size, turn, fine) { THINGS.crown(m, x, y, z, size, turn, fine, [0x4c5c26, 0x3c4d20, 0x667334, 0x30401c]); }, // the same, an old one (P1412)
  saltcrown(m, x, y, z, size, turn, fine) { THINGS.crown(m, x, y, z, size, turn, fine, [0x74794a, 0x646e40, 0x8c8a5c, 0x57613a], [0x94845f, 0xa8977a], 1.5); }, // one by the shore, thick, grey-green and half dead (P1255)
  shadecrown(m, x, y, z, size, turn, fine) { THINGS.crown(m, x, y, z, size, turn, fine, [0x2b3518, 0x222b14, 0x39441f, 0x1b2310], [0x4a402a, 0x5a4d30], 0.6); }, // one deep in the shade of an old palm, its dead leaves brown (P1513)
  crown(m, x, y, z, size, turn, fine, tint = [0x81953a, 0x6b8133, 0x949f48, 0x51692c], dry = [0x8f7a48, 0xa38a58], share = 1) {
    const greens = tint.map(flat), old = dry.map(flat), n = fine ? Math.round((60 + 90 * size) * share) : 16;
    for (let i = 0; i < n; i++) { const k = i / n, q = rand(i * 1.3 + x), low = k > 0.8; strap(m, x, y - 0.1 * size * k, z, i * 2.4 + turn, { long: size * (0.46 + 0.16 * q), wide: ((fine ? 0.036 : 0.13) * Math.sqrt(size)) / share, lean: 0.08 + 2.1 * k + 0.25 * q, droop: 0.16, look: low && q < 0.5 ? old[i % 2] : greens[i % 4], bits: 3 }); }
  },
  // Swords in a big head on a tall trunk, broader and stiffer than a cabbage palm's: a yucca (P1516).
  swordcrown(m, x, y, z, size, turn, fine) { THINGS.crown(m, x, y, z, size, turn, fine, [0x6f8a36, 0x5b7630, 0x85994a, 0x455f2a], [0x9b8a5a, 0xae9a68], 0.4); },
  palecrown(m, x, y, z, size, turn, fine) { THINGS.crown(m, x, y, z, size, turn, fine, [0x9aa56c, 0x7f8f52, 0xb0b684, 0x6a7a42], [0xa08a58, 0xb59c6c], 0.8); }, // a cabbage palm's, grey-green and thin, as it is in March (P1534)
  mosscrown(m, x, y, z, size, turn, fine) { THINGS.crown(m, x, y, z, size, turn, fine, [0x76843a, 0x5f7030, 0x8f9a4a, 0x4e6028], [0xa08a58, 0x8f7a4a], 1); }, // the same in May, a warm yellow-green (Rowesfield, P1288)
  // A fan palm with its trunk still short: round leaves cut into stiff fingers, each on a bare stalk, yellow-green (P1516).
  fanpalm(m, x, y, z, size, turn, fine, tint = [0x95983a, 0x7f8832, 0xaaa648, 0x667028]) {
    const greens = tint.map(flat), stalk = flat(0x7d8440), n = fine ? 16 : 7, cuts = fine ? 20 : 7;
    for (let i = 0; i < n; i++) {
      const k = (i + 0.5) / n, a = i * 2.4 + turn, c = Math.cos(a), s = Math.sin(a), lean = 0.15 + 1.35 * k, l = size * (0.34 + 0.16 * rand(i * 3 + x)), h = [x + c * Math.sin(lean) * l, y + 0.1 * size + Math.cos(lean) * l, z + s * Math.sin(lean) * l], tip = lean + 0.45, R = size * (0.3 + 0.07 * rand(i * 5 + z));
      if (fine) m.bar([x, y, z], h, 0.007 * size + 0.003, stalk, 4);
      const d = [c * Math.sin(tip), Math.cos(tip), s * Math.sin(tip)], w = [-s, 0, c], up = [-c * Math.cos(tip), Math.sin(tip), -s * Math.cos(tip)], P = (g, r, e) => h.map((v, j) => v + (d[j] * Math.cos(g) + w[j] * Math.sin(g)) * r + up[j] * e - (j === 1 ? 0.35 * (r * r) / size : 0));
      for (let j = 0; j < cuts; j++) { const g = ((j + 0.5) / cuts - 0.5) * 4.6, e = 2.3 / cuts, r = R * (1 - 0.18 * Math.abs(g) / 2.3); m.blade([h, P(g - e, r * 0.5, 0.012), P(g - e * 0.1, r, -0.02), P(g + e * 0.1, r, -0.02), P(g + e, r * 0.5, j % 2 ? 0.02 : 0)], up, greens[(i + (j % 3 === 0)) % 4], [0.7, 0.95, 1.1, 1.1, 0.8]); }
    }
  },
  cabbage(m, x, y, z, size, turn, fine) {
    const bark = { layer: LAYER.rubble, color: lin(0x96897a) }, greens = [0x6c8038, 0x566b3a, 0x7d8a45, 0x47602f].map(flat), old = [0x9a8f4a, 0xa58a4c].map(flat), fork = y + size * 0.47;
    m.bar([x, y - 0.2, z], [x + 0.03, fork, z], 0.13, bark, 8);
    for (const [way, up] of [[-0.42, 0.79], [0.6, 0.735]]) {
      const t = [x + Math.cos(turn) * way, y + size * up, z + Math.sin(turn) * way], n = fine ? 230 : 46; m.bar([x + 0.03, fork - 0.08, z], t, 0.095, bark, 7);
      for (let i = 0; i < n; i++) { const k = i / n, q = rand(i * 1.3 + way * 40), low = k > 0.8; strap(m, t[0], t[1] - 0.25 * k, t[2], i * 2.4, { long: 0.95 + 0.4 * q, wide: fine ? 0.055 : 0.15, lean: 0.06 + 2.25 * k ** 1.15 + 0.15 * q, droop: low ? 0.22 : 0.2, look: low && q < 0.6 ? old[i % 2] : greens[i % 4], bits: fine ? 4 : 3 }); }
    }
  },
  // Dead leaves of a cabbage palm blown together flat on the ground, `size` metres across, a hand to a forearm long. fall: how far the ground drops for each metre along z.
  strawheap(m, x, y, z, size, fall, fine) {
    const looks = [0x8a7253, 0x6f573c, 0xa08a68, 0x5a4531].map(flat), n = Math.round((fine ? 90 : 16) * size * size) + (fine ? 9 : 2), seed = x * 3.1 + z * 7.7;
    for (let i = 0; i < n; i++) {
      const r = size * 1.1 * Math.sqrt(rand(seed + i)), t = rand(seed + i * 3) * 6.2832, q = rand(seed + i * 5), a = 1.57 + (rand(seed + i * 7) - 0.5) * 2.6 + (i % 2) * 3.1416, long = 0.1 + 0.2 * q * q, w = (fine ? 0.0065 : 0.02) * (1 + q), c = Math.cos(a), s = Math.sin(a), px = x + Math.cos(t) * r, pz = z + Math.sin(t) * r, curl = 0.012 * rand(seed + i * 11);
      const at = (k, side) => [px + c * long * k - s * w * side, y + 0.012 + 0.008 * q + curl * k * k - fall * (pz + s * long * k + c * w * side - z), pz + s * long * k + c * w * side];
      m.blade([at(0, -0.6), at(0, 0.6), at(0.5, 1), at(0.5, -1)], [0, 1, 0], looks[i % 4], [0.8, 0.8, 1, 1]); m.blade([at(0.5, -1), at(0.5, 1), at(1, 0.15), at(1, -0.15)], [0, 1, 0], looks[i % 4], [1, 1, 0.9, 0.9]);
    }
  },
  table(m, x, y, z, size, turn, fine) {
    m.lathe({ x, z, sides: fine ? 16 : 8, rings: [[0.66, y + 0.69], [0.68, y + 0.71], [0.68, y + 0.735]], ...WOOD });
    if (fine) for (let i = 0; i < 4; i++) m.bar([x + Math.cos(i * 1.571) * 0.42, y - 0.1, z + Math.sin(i * 1.571) * 0.42], [x + Math.cos(i * 1.571) * 0.42, y + 0.7, z + Math.sin(i * 1.571) * 0.42], 0.035, WOOD, 4);
    for (let i = 0; i < 4; i++) {
      const a = turn + i * 1.571, c = Math.cos(a), s = Math.sin(a), r = 0.98, at = (o, u) => [x + c * (r + o) - s * u, z + s * (r + o) + c * u], [cx, cz] = at(0, 0);
      m.box({ x: cx, z: cz, a, l: 0.46, w: 0.48, y0: y + 0.41, y1: y + 0.45, ...WOOD });
      if (!fine) { const [bx, bz] = at(0.22, 0); m.box({ x: bx, z: bz, a, l: 0.04, w: 0.48, y0: y - 0.1, y1: y + 0.95, ...WOOD }); continue; }
      for (const o of [-0.2, 0.21]) for (const u of [-0.21, 0.21]) { const [lx, lz] = at(o, u); m.box({ x: lx, z: lz, a, l: 0.05, w: 0.05, y0: y - 0.1, y1: y + (o > 0 ? 0.95 : 0.64), ...WOOD }); }
      for (const u of [-0.23, 0.23]) { const [lx, lz] = at(0, u); m.box({ x: lx, z: lz, a, l: 0.46, w: 0.06, y0: y + 0.62, y1: y + 0.65, ...WOOD }); }
      const [bx, bz] = at(0.21, 0); m.box({ x: bx, z: bz, a, l: 0.035, w: 0.46, y0: y + 0.84, y1: y + 0.95, ...WOOD });
      for (const u of [-0.12, 0, 0.12]) { const [lx, lz] = at(0.21, u); m.box({ x: lx, z: lz, a, l: 0.025, w: 0.06, y0: y + 0.45, y1: y + 0.85, ...WOOD }); }
    }
  },
  // A long table with three teak chairs a side, round the pole of a square canvas parasol (P1391). turn: the way it runs. `teaset`: the same with armchairs of upright slats, the teak gone grey and the parasol tied up (P1457).
  teaset(m, x, y, z, size, turn, fine) { THINGS.dining(m, x, y, z, size, turn, fine, true); },
  dining(m, x, y, z, size, turn, fine, shut = false) {
    const teak = { layer: LAYER.boards, color: lin(shut ? 0xa9998c : 0xa06a3c) }, canvas = { layer: LAYER.render, color: lin(shut ? 0xe9e7e2 : 0xe6e0d0) }, c = Math.cos(turn), s = Math.sin(turn), at = (u, v) => [x + c * u - s * v, z + s * u + c * v], box = (u, v, l, w, lo, hi, look = teak) => { const [px, pz] = at(u, v); m.box({ x: px, z: pz, a: turn, l, w, y0: y + lo, y1: y + hi, ...look }); };
    const L = size, half = L / 2; box(0, 0, L, 0.9, 0.7, 0.74); if (fine) { for (const u of [-1, 1]) for (const v of [-1, 1]) box(u * (half - 0.08), v * 0.38, 0.07, 0.07, -0.05, 0.7); box(0, 0.4, L - 0.2, 0.03, 0.62, 0.7); box(0, -0.4, L - 0.2, 0.03, 0.62, 0.7); }
    const chair = (u, v, du, dv) => { // sits at u, v with its back towards du, dv
      const p = (a, b) => [u + du * a - dv * b, v + dv * a + du * b], part = (a, b, l, w, lo, hi) => { const [q, r] = p(a, b); box(q, r, du ? l : w, du ? w : l, lo, hi); };
      part(0, 0, 0.46, 0.5, 0.41, 0.45);
      for (const b of [-0.23, 0.23]) { part(-0.2, b, 0.045, 0.045, -0.05, 0.63); part(0.22, b, 0.045, 0.045, -0.05, 0.87); part(0, b, 0.46, 0.055, 0.62, 0.645); }
      if (shut) { part(0.22, 0, 0.03, 0.46, 0.84, 0.92); part(0.22, 0, 0.026, 0.42, 0.45, 0.5); for (let i = 0; i < 7; i++) part(0.22, -0.18 + i * 0.06, 0.016, 0.036, 0.5, 0.85); return; }
      for (let i = 0; i < 4; i++) part(0.22, 0, 0.022, 0.42, 0.5 + i * 0.095, 0.58 + i * 0.095);
    };
    if (fine) for (const u of [-0.52, 0.12]) for (const v of [-1, 1]) chair(u, v * 0.72, 0, v); if (fine) { chair(-half - 0.3, 0.05, -1, 0); chair(half + 0.3, -0.05, 1, 0); }
    m.bar([x, y - 0.05, z], [x, y + 2.75, z], 0.024, teak, 6); m.lathe({ x, z, sides: 10, rings: [[0.25, y - 0.05], [0.25, y + 0.05], [0.05, y + 0.07]], layer: LAYER.concrete, color: lin(0x4a4744) });
    if (shut) { // its canvas hangs in folds round the pole, tied at the waist
      const N = fine ? 16 : 6, rings = [[0.1, 0.72], [0.2, 0.85], [0.17, 1.35], [0.12, 1.75], [0.15, 1.9], [0.13, 2.4], [0.05, 2.85]], P = (i, [r, h]) => { const a = (i / N) * 6.2832, k = r * (i % 2 ? 0.74 : 1.1); return [x + Math.cos(a) * k, y + h, z + Math.sin(a) * k]; };
      for (let j = 1; j < rings.length; j++) for (let i = 0; i < N; i++) m.poly([P(i + 1, rings[j - 1]), P(i, rings[j - 1]), P(i, rings[j]), P(i + 1, rings[j])], canvas); return;
    }
    const n = 8, rim = (i, k, h) => { const a = ((i + 0.5) / n) * 6.2832, r = 1.62 * k * (i % 2 ? 1 : 1), [px, pz] = at(Math.cos(a) * r, Math.sin(a) * r); return [px, y + h, pz]; };
    for (let i = 0; i < n; i++) { for (const [p, q] of [[[1, 2.05], [0.32, 2.5]], [[0.36, 2.56], [0, 2.72]]]) { const f = q[0] ? [rim(i + 1, ...p), rim(i, ...p), rim(i, ...q), rim(i + 1, ...q)] : [rim(i + 1, ...p), rim(i, ...p), rim(i, ...q)]; m.poly(f, canvas); m.poly(f.slice().reverse(), { ...canvas, color: lin(0xb9b2a2) }); } if (fine) m.bar(rim(i, 1, 2.05), rim(i, 0.05, 2.62), 0.01, teak, 4); }
  },
  // A folding deckchair: a wooden frame and a sling of cloth. turn: the way its sitter looks.
  reddeckchair(m, x, y, z, size, turn, fine) { THINGS.deckchair(m, x, y, z, size, turn, fine, 0xb8402c, [0xe9dcc8, 0xb8402c, 0xd0694c]); }, // P1517
  whitedeckchair(m, x, y, z, size, turn, fine) { THINGS.deckchair(m, x, y, z, size, turn, fine, 0xe8e2d4); },
  deckchair(m, x, y, z, size, turn, fine, tint = 0xb59a8a, stripes = [tint]) {
    if (!fine) return; // too thin to be seen from further off
    const wood = { layer: LAYER.boards, color: lin(0xc79a62) }, c = Math.cos(turn), s = Math.sin(turn), P = (u, v, h) => [x + c * u - s * v, y + h, z + s * u + c * v];
    for (const v of [-0.28, 0.28]) { m.bar(P(0.55, v, 0.36), P(-0.62, v * 0.96, -0.02), 0.018, wood, 4); m.bar(P(-0.45, v, 0.98), P(0.5, v, -0.02), 0.02, wood, 4); m.bar(P(-0.28, v, 0.8), P(-0.55, v, 0.02), 0.013, wood, 4); }
    m.bar(P(-0.45, -0.3, 0.98), P(-0.45, 0.3, 0.98), 0.018, wood, 4); m.bar(P(0.55, -0.3, 0.36), P(0.55, 0.3, 0.36), 0.018, wood, 4); m.bar(P(0.48, -0.28, 0), P(0.48, 0.28, 0), 0.014, wood, 4);
    const line = [[-0.45, 0.98], [-0.33, 0.7], [-0.2, 0.45], [-0.04, 0.3], [0.15, 0.25], [0.36, 0.28], [0.55, 0.36]]; for (let i = 1; i < line.length; i++) { for (let k = 0, w = 0.48 / stripes.length; k < stripes.length; k++) { const [a, p] = line[i - 1], [b, q] = line[i], v = -0.24 + k * w, f = [P(a, v, p), P(a, v + w, p), P(b, v + w, q), P(b, v, q)], cloth = { layer: LAYER.render, color: lin(stripes[k]) }; m.poly(f, cloth); m.poly(f.reverse(), cloth); } }
  },
  // A picnic table: planks on two crossed ends with a bench along each side, all in one, `size` long (P1412). turn: the way it runs.
  picnic(m, x, y, z, size, turn, fine) {
    if (!fine) return;
    const wood = { layer: LAYER.boards, color: lin(0x93806a) }, c = Math.cos(turn), s = Math.sin(turn), h = size / 2, P = (u, v, e) => [x + c * u - s * v, y + e, z + s * u + c * v], box = (u, v, l, w, lo, hi) => { const [px, , pz] = P(u, v, 0); m.box({ x: px, z: pz, a: turn, l, w, y0: y + lo, y1: y + hi, ...wood }); };
    for (let i = 0; i < 5; i++) box(0, -0.29 + i * 0.145, size, 0.135, 0.735, 0.77); for (const v of [-0.68, 0.68]) for (const e of [-0.065, 0.065]) box(0, v + e, size, 0.12, 0.41, 0.445);
    for (const u of [-h + 0.22, h - 0.22]) { box(u, 0, 0.04, 1.5, 0.32, 0.41); box(u, 0, 0.04, 0.68, 0.65, 0.735); for (const v of [-1, 1]) m.bar(P(u + 0.03, v * 0.26, 0.73), P(u + 0.03, v * 0.66, 0), 0.042, wood, 4); }
    for (const e of [-1, 1]) m.bar(P(e * (h - 0.24), 0, 0.37), P(e * 0.12, 0, 0.73), 0.03, wood, 4);
  },
  // A folding armchair of dark slats with a high back that leans (P1412). turn: the way its sitter looks.
  greenchair(m, x, y, z, size, turn, fine) { THINGS.armchair(m, x, y, z, size, turn, fine, 0x1f4a3c); }, // the same in green plastic (P716)
  teakchair(m, x, y, z, size, turn, fine) { THINGS.armchair(m, x, y, z, size, turn, fine, 0x7d5234); }, // the same in teak (P43)
  armchair(m, x, y, z, size, turn, fine, tint = 0x3a2f29) {
    if (!fine) return;
    const wood = { layer: LAYER.boards, color: lin(tint) }, c = Math.cos(turn), s = Math.sin(turn), P = (u, v, e) => [x + c * u - s * v, y + e, z + s * u + c * v], bar = (a, b, w) => m.bar(P(...a), P(...b), w, wood, 4);
    for (const v of [-0.26, 0.26]) { bar([-0.42, v * 0.84, 1.03], [-0.13, v * 0.84, 0.4], 0.02); bar([-0.13, v * 0.84, 0.4], [0.27, v * 0.84, 0.43], 0.02); bar([0.33, v, 0], [-0.02, v, 0.63], 0.02); bar([-0.34, v, 0], [0.2, v, 0.63], 0.02); bar([-0.3, v, 0.635], [0.32, v, 0.65], 0.026); }
    bar([-0.42, -0.24, 1.03], [-0.42, 0.24, 1.03], 0.026); bar([-0.15, -0.22, 0.46], [-0.15, 0.22, 0.46], 0.02); bar([0.27, -0.26, 0.1], [0.27, 0.26, 0.1], 0.013); bar([-0.26, -0.26, 0.1], [-0.26, 0.26, 0.1], 0.013);
    for (let i = 0; i < 7; i++) { const v = -0.18 + i * 0.06; bar([-0.41, v, 1.01], [-0.16, v, 0.47], 0.013); } for (let i = 0; i < 6; i++) bar([-0.1 + i * 0.07, -0.21, 0.42 + i * 0.003], [-0.1 + i * 0.07, 0.21, 0.42 + i * 0.003], 0.022);
  },
  // The same newly oiled, its back in two panels of boards laid across (P1533).
  bench(m, x, y, z, size, turn, fine) { THINGS.seat(m, x, y, z, size, turn, fine, 0x7a4a2c, true); },
  teak(m, x, y, z, size, turn, fine) { THINGS.seat(m, x, y, z, size, turn, fine, 0x8c6a5c); }, // red-brown, as sold (P1475)
  // And one oiled dark red, its back of upright slats (P1393).
  redbench(m, x, y, z, size, turn, fine) { THINGS.seat(m, x, y, z, size, turn, fine, 0x6a2c1c); },
  // A garden seat of weathered teak, `size` long (P1390). turn: the way its sitter looks.
  seat(m, x, y, z, size, turn, fine, tint = 0xa39a8a, across = false) {
    if (!fine) return;
    const grey = { layer: LAYER.boards, color: lin(tint) }, c = Math.cos(turn), s = Math.sin(turn), h = size / 2, box = (u, v, l, w, lo, hi) => m.box({ x: x + c * u - s * v, z: z + s * u + c * v, a: turn, l, w, y0: y + lo, y1: y + hi, ...grey });
    for (let i = 0; i < 4; i++) box(-0.18 + i * 0.12, 0, 0.1, size, 0.4, 0.425); box(-0.27, 0, 0.035, size, 0.82, 0.9); box(-0.27, 0, 0.035, size, 0.45, 0.51);
    for (const v of [-h + 0.03, h - 0.03]) { box(-0.27, v, 0.055, 0.055, -0.05, 0.9); box(0.22, v, 0.055, 0.055, -0.05, 0.62); box(-0.01, v, 0.56, 0.065, 0.62, 0.65); box(-0.02, v, 0.46, 0.04, 0.33, 0.4); }
    if (across) { box(-0.27, 0, 0.055, 0.06, 0.45, 0.9); for (let i = 0; i < 4; i++) box(-0.27, 0, 0.02, size, 0.53 + i * 0.078, 0.593 + i * 0.078); return; }
    const n = Math.round(size / 0.1); for (let i = 1; i < n; i++) box(-0.27, -h + (size * i) / n, 0.016, 0.045, 0.51, 0.82);
  },
  lounger(m, x, y, z, size, a, fine) {
    const c = Math.cos(a), s = Math.sin(a), P = (u, v, h) => [x + c * u - s * v, y + h, z + s * u + c * v];
    for (const [u0, h0, u1, h1] of [[-0.95, 0.32, 0.25, 0.32], [0.25, 0.32, 0.85, 0.75]]) for (let i = 0, n = fine ? 6 : 1; i < n; i++) { const g = fine ? 0.82 : 1, k0 = i / n, k1 = (i + g) / n, q = (k) => [u0 + (u1 - u0) * k, h0 + (h1 - h0) * k]; const [a0, b0] = q(k0), [a1, b1] = q(k1); m.blade([P(a0, -0.3, b0), P(a0, 0.3, b0), P(a1, 0.3, b1), P(a1, -0.3, b1)], [0, 1, 0], WHITE); }
    if (fine) for (const u of [-0.8, 0.3]) for (const v of [-0.28, 0.28]) m.bar(P(u, v, -0.05), P(u, v, 0.32), 0.022, WHITE, 4);
  },
  parasol(m, x, y, z, high, r) { // of thatch, on a post
    const straw = { layer: LAYER.boards, color: lin(0x8d7c60) }, n = 14, R = (i, k) => { const a = (i / n) * 6.2832; return [x + Math.cos(a) * r * k, y + high - 0.62 * k - 0.1 * k * k + (k > 0.9 ? 0.05 * (rand(i % n + x) - 0.5) : 0), z + Math.sin(a) * r * k]; };
    m.bar([x, y - 0.1, z], [x, y + high - 0.1, z], 0.045, WOOD, 6);
    for (let i = 0; i < n; i++) { m.poly([R(i + 1, 1), R(i, 1), R(i, 0.5), R(i + 1, 0.5)], straw); m.poly([R(i + 1, 0.5), R(i, 0.5), [x, y + high + 0.08, z]], straw); m.poly([R(i, 1), R(i + 1, 1), [x, y + high - 0.25, z]], { ...straw, color: lin(0x4e4334) }); }
  },
  flagpole(m, x, y, z, high) {
    m.bar([x, y - 0.2, z], [x, y + high, z], 0.045, WHITE, 8); m.box({ x, z, l: 0.13, w: 0.13, y0: y + high, y1: y + high + 0.1, ...WHITE });
    unionFlag(m, [x + 0.05, y + high - 1, z], { level: 3 });
  },
  // A lifebuoy in its red plastic housing (P78): a square with round corners, the ring's shape moulded in its face, a white notice. turn: the way its foot runs; it faces to the right of that.
  buoy(m, x, y, z, size, turn = 0) {
    const c = Math.cos(turn), s = Math.sin(turn), R = lin(0xc42227), D = lin(0x8f171c), at = (u, h, o) => [x + c * u * size - s * o, y + (h + 0.55) * size, z + s * u * size + c * o], look = { layer: LAYER.render, color: R };
    const edge = (k, o) => Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2, f = (v) => Math.sign(v) * Math.abs(v) ** 0.45; return at(0.5 * k * f(Math.cos(a)), 0.55 * k * f(Math.sin(a)), o); }), ring = (r, o) => Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2; return at(r * Math.cos(a), 0.04 + r * Math.sin(a), o); });
    const band = (a, b, l) => a.forEach((p, i) => { const n = (i + 1) % a.length; m.poly([p, a[n], b[n], b[i]], l); });
    band(edge(1, 0), edge(1, 0.13), look); band(edge(1, 0.13), edge(0.9, 0.17), look); m.poly(edge(0.9, 0.17), look);
    band(ring(0.36, 0.172), ring(0.29, 0.215), look); band(ring(0.29, 0.215), ring(0.2, 0.215), look); band(ring(0.2, 0.215), ring(0.14, 0.174), { ...look, color: D });
    m.poly([at(-0.09, -0.02, 0.176), at(0.09, -0.02, 0.176), at(0.09, 0.1, 0.176), at(-0.09, 0.1, 0.176)], { ...look, color: lin(0xe6e4dc) });
  },
  stone(m, x, y, z, size) { m.lathe({ x, z, sides: 7, rings: [[size, y - 0.2], [size * 1.05, y + size * 0.35], [size * 0.75, y + size * 0.8], [size * 0.25, y + size * 0.95]], layer: LAYER.concrete, color: lin(0xb3a284) }); },
};

// The union flag, blowing off to the south east until the wind takes it (cloth.js): long by high, in strips with a wave in them, its lower corner by the pole at [x, y, z]. turn: which way it blows, in radians from there.
export function unionFlag(m, [x, y, z], { long: L = 1.6, high: H = 0.8, turn = 0, level = 3 } = {}) {
  const nx = 32, ny = 16, RED = lin(0xb8202e), BLUE = lin(0x1c2f66), W = lin(0xf0f0ee), a = 0.607 + turn, c = Math.cos(a), s = Math.sin(a), cloth = clothOn(m), at = (i, j) => { const u = (i / nx) * L, v = y + (j / ny) * H, w = Math.sin((u * 8) / L) * 0.056 * L * (u / L + 0.3); return cloth.staff([x + u * c - w * s, v - u * 0.22, z + u * s + w * c], [x, v, z], u); };
  if (level < 3) { // from afar: its crosses in as few pieces as show them
    const P = (u, v) => at(u * nx, v * ny), quad = (q, color) => m.blade(q.map(([u, v]) => P(u, v)), [0, 1, 0], { layer: LAYER.render, color }), X = [0, 0.415, 0.45, 0.55, 0.585, 1], Y = [0, 0.33, 0.4, 0.6, 0.67, 1];
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (i % 4 || j % 4) { const r = i === 2 || j === 2; if ((i === 2 && j !== 2) || (j === 2 && i !== 2) || (i === 2 && j === 2) || !r) quad([[X[i], Y[j]], [X[i + 1], Y[j]], [X[i + 1], Y[j + 1]], [X[i], Y[j + 1]]], r ? RED : W); }
    for (const f of [0, 1]) for (const g of [0, 1]) { const t = (u, v) => [f ? 1 - u * 0.415 : u * 0.415, g ? 1 - v * 0.33 : v * 0.33]; quad([t(0, 0), t(0.25, 0), t(1, 0.75), t(1, 1), t(0.75, 1), t(0, 0.25)], W); quad([t(0.25, 0), t(1, 0), t(1, 0.75)], BLUE); quad([t(0, 0.25), t(0.75, 1), t(0, 1)], BLUE); }
    cloth.done(); return;
  }
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const u = (((i + 0.5) / nx) * 2 - 1) * 2, v = ((j + 0.5) / ny) * 2 - 1, d = Math.abs(Math.abs(u) - 2 * Math.abs(v)) / 2.236, e = Math.min(Math.abs(u), Math.abs(v));
    m.blade([at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], [0, 1, 0], { layer: LAYER.render, color: e < 0.2 ? RED : e < 0.34 ? W : d < 0.07 ? RED : d < 0.2 ? W : BLUE });
  }
  cloth.done();
}

// A clipped hedge along points [x, z, ground]: a dark body with square shoulders in a close coat of small leaves. high, wide: metres; coat: fewer leaves, each larger, for a big one.
export function clippedHedge(m, points, { high = 1.8, wide = 1.1, tint = [0x46602c, 0x3a5226, 0x56703a, 0x2f4520], under = 0x263518, leaf = 1, back = 1, coat = 1 }, level) { // leaf: how large each is; back: the share of them kept on the side to the right of the way the points run
  const big = leaf / Math.sqrt(coat), looks = tint.map(flat), body = { layer: LAYER.render, color: lin(under) }, h = wide / 2 - (level > 1 ? 0.07 : 0);
  for (let k = 1; k < points.length; k++) {
    const [a0, b0, p] = points[k - 1], [c0, d0, q] = points[k], l = Math.hypot(c0 - a0, d0 - b0), i0 = k > 1 ? 0.12 / l : 0, i1 = k < points.length - 1 ? 0.12 / l : 0, [a, b, c, d] = [a0 - (c0 - a0) * i0, b0 - (d0 - b0) * i0, c0 + (c0 - a0) * i1, d0 + (d0 - b0) * i1], L = Math.hypot(c - a, d - b), t = [(c - a) / L, (d - b) / L], P = (u, o, y) => [a + t[0] * u - t[1] * o, p + ((q - p) * u) / L + y, b + t[1] * u + t[0] * o], T = high - 0.07, S = T - 0.18, I = h - 0.16;
    for (const s of [1, -1]) for (const f of [[[0, h, -0.3], [L, h, -0.3], [L, h, S], [0, h, S]], [[0, h, S], [L, h, S], [L, I, T], [0, I, T]]]) { const w = f.map(([u, o, y]) => P(u, s * o, y)); m.poly(s > 0 ? w : w.reverse(), body); }
    m.poly([P(0, I, T), P(L, I, T), P(L, -I, T), P(0, -I, T)], body); if (k === 1) m.poly([P(0, -h, -0.3), P(0, h, -0.3), P(0, h, S), P(0, I, T), P(0, -I, T), P(0, -h, S)], body); if (k === points.length - 1) m.poly([P(L, h, -0.3), P(L, -h, -0.3), P(L, -h, S), P(L, -I, T), P(L, I, T), P(L, h, S)], body);
    if (level < 2) continue;
    const round = 2 * high + wide * 1.8, n = Math.round(L * round * (level > 2 ? 85 : 40) * coat);
    for (let i = 0; i < n; i++) {
      const u = L * rand(i * 1.7 + k * 91), g = round * rand(i * 3.1 + k * 7), side = g < high ? 1 : g < high + wide * 1.8 ? 0 : -1; if (side < 0 && back < 1 && rand(i * 2.7) > back) continue;
      const o = side ? side * (wide / 2 - 0.05) : ((g - high) / 1.8 - wide / 2) * 0.9, y = side ? (side > 0 ? g : round - g) * 0.97 : high - 0.05, j = 0.09 * rand(i * 5.3) - 0.03, at = P(u, o + side * j, y + (side ? 0 : j)), e = rand(i * 9.1) * 6.28, w = ((level > 2 ? 0.034 : 0.05) + 0.025 * rand(i * 2.3)) * big, N = unit(-t[1] * side, side ? 0.45 : 1, t[0] * side);
      const x = [t[0] * Math.cos(e), Math.sin(e) * (side ? 1 : 0.5), t[1] * Math.cos(e)], v = side ? [-t[0] * Math.sin(e) - t[1] * side * 0.5, Math.cos(e), -t[1] * Math.sin(e) + t[0] * side * 0.5] : [-t[1] * Math.cos(e) - t[0] * Math.sin(e), 0.85, t[0] * Math.cos(e) - t[1] * Math.sin(e)], c2 = 0.6 + 0.5 * (y / high) * (0.6 + 0.4 * rand(i * 4.7));
      m.blade([0, 1, 2].map((q) => [-1, 1, 0].map((z, r2) => at[q] + (r2 < 2 ? x[q] * z * w : v[q] * w * 2.2))).reduce((A, row) => row.map((z, r2) => [...(A[r2] ?? []), z]), []), N, looks[i % 4], [c2 * 0.7, c2 * 0.7, c2 * 1.2]);
    }
    for (let i = 0, c = Math.round(L * (level > 2 ? 60 : 28) * coat); i < c; i++) { // the shoulders, both sides
      const e = i % 2 ? 1 : -1, d = rand(i * 6.1 + k * 13), a = rand(i * 9.7) * 6.28, w = ((level > 2 ? 0.034 : 0.05) + 0.025 * rand(i * 2.3)) * big, u = L * rand(i * 1.9 + k * 37), R = (g, r) => P(u + Math.cos(g) * r, e * (h - 0.16 * d + 0.03 - Math.sin(g) * r * 0.6), S + 0.18 * d + 0.03 + Math.sin(g) * r * 0.8);
      m.blade([R(a, w), R(a + 3.14, w), R(a + 1.57, w * 2.2)], unit(-t[1] * e, 0.9, t[0] * e), looks[i % 4], [0.75, 0.75, 1.2]);
    }
    for (const e of [k === 1 ? -1 : 0, k === points.length - 1 ? 1 : 0]) if (e) for (let i = 0, c = Math.round(wide * high * (level > 2 ? 110 : 45) * coat); i < c; i++) { // the two ends
      const o = (rand(i * 2.9 + e) - 0.5) * wide, y = high * rand(i * 4.3 + 7), a = rand(i * 9.1) * 6.28, w = ((level > 2 ? 0.034 : 0.05) + 0.025 * rand(i * 2.3)) * big, c2 = 0.6 + 0.5 * (y / high) * (0.6 + 0.4 * rand(i * 4.7)), u = (e > 0 ? L : 0) + e * (0.02 + 0.06 * rand(i * 5.3)), R = (d, r) => P(u + e * r * 0.3, o + Math.cos(d) * r, y + Math.sin(d) * r);
      m.blade([R(a, w), R(a + 3.14, w), R(a + 1.57, w * 2.2)], unit(t[0] * e, 0.45, t[1] * e), looks[i % 4], [c2 * 0.7, c2 * 0.7, c2 * 1.2]);
    }
  }
}

// A garden from where a hand's breadth is less than a pixel (squares.js LIGHT): one lump for the low things in each 2 m of it and one for each tall thing. Each is as big, as
// high and of the colour that those things come to when they are made plainly and measured, so a new kind of plant needs nothing said about it here.
const PATCH = 2, TALL = 1.6; // m
function lumps(mesh, rows) {
  const patches = new Map();
  rows.forEach((row, k) => {
    if (row[0] === 'olearhead') { headBall(mesh, row[1], row[3] + (row[6] ?? 0), row[2], row[4], false); return; } // a head up in the air is a ball already, and a lump made of it comes out too small to hide what is behind
    const one = new Mesh(0.1); plant(one, [row], 1); // poles and stems are too thin to count
    const p = one.position, t = [], ground = row[3]; let high = 0;
    for (let i = 0; i < one.index.length; i += 3) {
      const [a, b, c] = [0, 1, 2].map((j) => one.index[i + j] * 3), u = [0, 1, 2].map((j) => p[b + j] - p[a + j]), v = [0, 1, 2].map((j) => p[c + j] - p[a + j]);
      t.push([Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]), ...[0, 1, 2].map((j) => (p[a + j] + p[b + j] + p[c + j]) / 3), ...[0, 1, 2].map((j) => (one.color[a + j] + one.color[b + j] + one.color[c + j]) / 3)]);
      high = Math.max(high, p[a + 1] - ground);
    }
    const key = high > TALL ? k : `${Math.floor(row[1] / PATCH)},${Math.floor(row[2] / PATCH)}`, q = patches.get(key) ?? { t: [], ground, tall: high > TALL, stem: high > TALL && !!PLANTS[row[0]] };
    q.t.push(...t); q.ground = Math.min(q.ground, ground); patches.set(key, q);
  });
  for (const { t, ground, tall, stem } of patches.values()) {
    const all = t.reduce((s, r) => s + r[0], 0); if (!all) continue;
    const mean = (j) => t.reduce((s, r) => s + r[0] * r[j], 0) / all, [x, y, z] = [1, 2, 3].map(mean), [W, h, D] = [[1, x], [2, y], [3, z]].map(([j, c]) => 1.3 * Math.sqrt(t.reduce((s, r) => s + r[0] * (r[j] - c) ** 2, 0) / all));
    const full = Math.min(1, Math.max(0.5, Math.sqrt(all / (8 * W * D)))), w = W * full, d = D * full; // a thin scatter of leaves or a few boards hide less than all the ground they stand on
    if (Math.max(w, d) < 0.2 || w + d + h < 0.6) continue; // too small to see
    const look = { layer: LAYER.render, color: [4, 5, 6].map(mean) }, low = tall ? y - h : ground - 0.1, C = [[-1, -1], [-1, 1], [1, 1], [1, -1]], at = (i, k, e) => [x + C[i % 4][0] * w * k, e, z + C[i % 4][1] * d * k];
    for (let i = 0; i < 4; i++) { const [a, b] = [C[i], C[(i + 1) % 4]]; mesh.blade([at(i, 1, low), at(i + 1, 1, low), at(i + 1, 0.6, y + h), at(i, 0.6, y + h)], unit(a[0] + b[0], 2.2, a[1] + b[1]), look, [0.75, 0.75, 1, 1], true); }
    mesh.blade([0, 1, 2, 3].map((i) => at(i, 0.6, y + h)), [0, 1, 0], look, null, true);
    if (stem && low - ground > 0.4) mesh.bar([x, ground, z], [x, low + 0.1, z], 0.08, WOOD, 3);
  }
}

// How far a plant's tips bend in a full gale, in radians (sways in sway.js): by eye, from how long and soft its leaves are. Any other is a shrub. Palms with their own trunk have seen to
// their heads by now, and what lies flat, grows on a wall or is thick and stiff does not stir.
const GIVE = new Map([[0.9, 'flax greenflax bronzeflax purpleflax blueflax straps freshstraps darkstraps lushstraps tuft marram strawmarram longgrass harestail tussock strawtussock'], [1.2, 'crown darkcrown saltcrown shadecrown palecrown mosscrown'],
  [0.65, 'agapanthus whiteagapanthus agapleaves fern goldfern brownfern brightfern poker montbretia redmontbretia gladioli yellowflag fennel goldfennel greenfennel limefeather olivefeather featherbush swordcrown fanpalm whitebells bluebells oxeye foxglove alexanders bankalexanders hogweed thrift fadedthrift lavender valerian redvalerian seaspindle'],
  [0.4, 'echium purpleechium echiumbloom echiumseed echiumclump blueechium greenechium treeechium sapling bottlebrush wintertree bramble plume tanplume creamplume rosyplume shoots bough'],
  [0.07, 'clipped cloud macrocarpa flatcypress shorepine pencilcypress goldconifer darkconifer evergreen'],
  [0, 'palm oldpalm palmclump palmthicket cordyline mophead gazania greengazania iceplant redice purpleice yellowcrop iceleaves paleice mauveice pinkice mesem creeper sourfig rustcrop redcrop browncrop olivemat silvermat goldmat stonecrop hanger ivy freshivy russetivy agave greyagave aloe aeonium aeoniumbloom greataeonium greenaeonium shadeaeonium freshaeonium aeoniumfall cuprosettes rosettes cabbage strawheap turfdaisies']]
  .flatMap(([give, names]) => names.split(' ').map((name) => [name, give])));
const STANDS = new Set(['table', 'teaset', 'dining', 'reddeckchair', 'whitedeckchair', 'deckchair', 'picnic', 'greenchair', 'teakchair', 'armchair', 'bench', 'teak', 'redbench', 'seat', 'lounger', 'parasol', 'flagpole', 'buoy', 'stone']);

const CROPS = new Set(['beet', 'potato', 'marigold']); // a field of them: from afar every third plant, larger
export function plant(mesh, rows, level, bare = false) { // bare: these rows are not in gardens.gen.js, so nothing else puts leaves on them
  if (level > 0 && level < 1) { lumps(mesh, rows); return; }
  const fine = level > 1.5; let n = 0, straps = 0; mesh.middle = level === 1.5; // 1.5: from a garden's length away, for plants that have a shape of their own for it (`leaved`)
  for (const [drawn, x, z, y, big, turn, up] of rows) {
    const kind = kindNow(drawn); if (!kind) continue; // what it is at this time of year
    const thin = !fine && CROPS.has(kind), size = thin ? Math.min(big * 1.4, 0.78) : big;
    if (thin && n++ % 3) continue;
    if (!fine && kind === 'agapanthus' && straps++ % 2) continue; // from afar every other clump
    const from = mesh.vertices; if (CLUTTER[kind]) { if (fine || BIG.has(kind)) CLUTTER[kind](mesh, x, y + (up ?? 0), z, size, turn, fine); }
    else if (THINGS[kind]) THINGS[kind](mesh, x, y + (up ?? 0), z, size, turn, fine);
    else if (kind === 'bush' && fine && !bare) PLANTS.bush(mesh, x, y + (up ?? 0) + size * 0.06, z, size * 0.55, rand(x * 3.1 + z * 7.7) * 50, true);
    else PLANTS[kind](mesh, x, y + (up ?? 0), z, size, rand(x * 3.1 + z * 7.7) * 50, fine);
    if (!CLUTTER[kind] && !STANDS.has(kind)) sways(mesh, from, [x, y + (up ?? 0), z], GIVE.get(kind) ?? 0.2, THINGS[kind] ? size * 0.6 : size);
  }
}
