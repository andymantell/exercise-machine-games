// A field of narcissi in flower, as the islands' farms grow them: straight rows of strap leaves with heads of small flowers over them (P1503 near to, P1505 across a whole field).
// field(m, { ring, along, gap, ground, petal, cup, seed }): `ring` its corners [x, z]; `along` the way its rows run; `gap` metres between rows; `ground` a net of heights { at, step, rows };
// `from`: a place people look at it from, [x, z]: within `beside` metres of it each flower is whole, further in they are fewer and plainer.
// `bare`: where it stops short, (x, z) => 0 to 1, the share that has come up. Close to, each head is two to four flowers of six petals round a cup; at the middle level one larger flower stands for a head; from further off a row is a low bank, green under yellow.
import { sways } from './sway.js';
import { chance } from './kit.js';
import { fieldNow } from './season.js';
import { lin } from './parts.js';
import { LAYER } from './textures.js';

const tint = (hex) => ({ layer: LAYER.render, color: lin(hex) });
export const heightOn = ({ at: [x0, z0], step, rows }) => (x, z) => {
  const p = Math.min(rows[0].length - 1.001, Math.max(0, (x - x0) / step)), q = Math.min(rows.length - 1.001, Math.max(0, (z - z0) / step)), i = Math.floor(p), j = Math.floor(q), a = p - i, b = q - j;
  return (rows[j][i] * (1 - a) + rows[j][i + 1] * a) * (1 - b) + (rows[j + 1][i] * (1 - a) + rows[j + 1][i + 1] * a) * b;
};
const unit = (x, y, z) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; };
// Where a line across the field is inside its ring: pairs of distances along it.
function spans(ring, [dx, dz], off) {
  const cut = [], side = (p) => p[0] * -dz + p[1] * dx - off, far = (p) => p[0] * dx + p[1] * dz;
  ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], s = side(a), t = side(b); if (s > 0 !== t > 0) cut.push(far(a) + ((far(b) - far(a)) * s) / (s - t)); });
  return cut.sort((p, q) => p - q).reduce((l, v, i) => (i % 2 ? [...l.slice(0, -1), [l.at(-1)[0], v]] : [...l, [v]]), []);
}

// One flower: two blunt triangles make its six round petals, a plain one is its back, a small one the cup before them. (c, s) is the way it looks, `tip` how far up. `plain`: one five-sided face, for those nobody gets near.
function flower(mesh, [x, y, z], a, r, petal, cup, tip, plain = false) {
  const c = Math.cos(a), s = Math.sin(a), n = unit(c, tip, s), side = [-s, 0, c], up = [-c * n[1], Math.hypot(n[0], n[2]), -s * n[1]], at = (t, far, out) => [0, 1, 2].map((k) => [x, y, z][k] + side[k] * far * Math.cos(t) + up[k] * far * Math.sin(t) + n[k] * out), N = unit(n[0], n[1] + 0.5, n[2]);
  const blunt = (turn, out, shade) => Array.from({ length: 3 }, (_, i) => { const t = turn - (i * 2 * Math.PI) / 3; return [at(t + 0.24, r, out), at(t - 0.24, r, out)]; }).flat();
  if (plain) { mesh.blade([0, 1, 2, 3, 4].map((i) => at(0.3 - i * 1.257, r, 0)), N, petal, [1.05, 0.95, 0.9, 1, 1.05]); mesh.blade([0, 1, 2].map((i) => at(0.3 - i * 2.09, r * 0.45, 0.008)), N, cup, null, true); return; }
  mesh.blade(blunt(0.52, 0), N, petal, [0.9, 0.85, 0.85, 0.9, 0.95, 0.92], true); mesh.blade(blunt(1.57, 0.003), N, petal, [1.08, 1.05, 1, 1.05, 1.05, 1.08], true); mesh.blade(blunt(1.0, -0.002).reverse(), N, petal, [0.85, 0.85, 0.85, 0.85, 0.85, 0.85], true);
  mesh.blade([0, 1, 2, 3, 4].map((i) => at(0.3 - i * 1.257, r * 0.36, 0.01)), N, cup, null, true);
}

export function field(m, { ring, along, gap = 0.85, ground, petal = [0xeec41c, 0xf2cf30, 0xe5b714], cup = 0xea8f10, leaf = [0x37552a, 0x42622e, 0x2e4926, 0x4f6c34], high = 0.42, bare = () => 1, from = null, beside = 7, seed = 1 }) {
  const mesh = m.mesh, near = m.level > 2, fine = m.level > 1, y = heightOn(ground), l = Math.hypot(...along), d = along.map((v) => v / l), offs = ring.map((p) => p[0] * -d[1] + p[1] * d[0]), lo = Math.min(...offs), hi = Math.max(...offs), P = petal.map(tint), C = tint(cup), G = leaf.map(tint);
  const now = fieldNow(); if (m.level < 0.5 || now === 'bare') return; const open = now === 'flower'; // out of flower it is rows of leaves, and in summer bare ground
  const light = m.level < 1, every = light ? 3.4 : gap, long = light ? 9 : 4.5, first = lo + every / 2;
  for (let k = 0, off = first; off < hi; off += every, k++) for (const [a, b] of spans(ring, d, off)) {
    const at = (t, side = 0, up = 0) => { const x = d[0] * t - d[1] * (off + side), z = d[1] * t + d[0] * (off + side); return [x, y(x, z) + up, z]; };
    // from further off a row is the bank its leaves make
    const n = fine ? 0 : Math.max(1, Math.round((b - a) / long)), w = light ? every / 2 : 0.27, top = high * (light ? 0.8 : 0.85);
    for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n, mid = at((p + q) / 2); if (bare(mid[0], mid[2]) < 0.5) continue;
      if (light) { mesh.blade([at(p, -w, top), at(q, -w, top), at(q, w, top), at(p, w, top)], [0, 1, 0], { ...P[0], color: P[0].color.map((v, j) => (open ? v * 0.52 + G[0].color[j] * 0.48 : G[0].color[j])) }); continue; }
      for (const s of [-1, 1]) mesh.blade([at(p, s * w * 1.25), at(q, s * w * 1.25), at(q, s * w * 0.55, top), at(p, s * w * 0.55, top)], unit(-d[1] * s * 0.8, 0.7, d[0] * s * 0.8), G[k % 4], [0.6, 0.6, 1, 1]);
      mesh.blade([at(p, -w * 0.9, top + 0.03), at(q, -w * 0.9, top + 0.03), at(q, w * 0.9, top + 0.03), at(p, w * 0.9, top + 0.03)], [0, 1, 0], { ...P[(i + k) % 3], color: P[(i + k) % 3].color.map((v, j) => (open ? v * 0.62 + G[1].color[j] * 0.38 : G[1].color[j])) }); }
    if (!fine) continue;
    const pace = near ? 0.23 : 0.34, count = Math.floor((b - a) / pace);
    for (let i = 0; i < count; i++) {
      const s = seed * 17.3 + k * 91.7 + i * 3.13, r = (j) => chance(s + j * 1.71), c = at(a + (i + 0.2 + 0.6 * r(1)) * pace, (r(2) - 0.5) * 0.5); if (r(3) > bare(c[0], c[2])) continue;
      const tall = high * (0.85 + 0.3 * r(4)), put = (ang, out, up) => [c[0] + Math.cos(ang) * out, c[1] + up, c[2] + Math.sin(ang) * out], whole = near && (!from || Math.hypot(c[0] - from[0], c[2] - from[1]) < beside);
      const rooted = mesh.vertices;
      for (let j = 0, leaves = whole ? 18 : near ? 5 : 4; j < leaves; j++) { const g = j * 2.4 + r(5) * 6, lean = 0.05 + 0.26 * r(j * 2.3 + 6), h = tall * (0.66 + 0.4 * r(j + 11)), root = put(g + 1, 0.1 * r(j + 50), -0.03), e = put(g, lean, h), t = whole ? 0.007 : near ? 0.014 : 0.022, wx = -Math.sin(g) * t, wz = Math.cos(g) * t; mesh.blade([[root[0] - wx, root[1], root[2] - wz], [root[0] + wx, root[1], root[2] + wz], [e[0] + wx * 0.5, e[1], e[2] + wz * 0.5], [e[0] - wx * 0.5, e[1], e[2] - wz * 0.5]], unit(Math.cos(g) * 0.5, 0.9, Math.sin(g) * 0.5), G[(j + i) % 4], [0.3, 0.3, 1.15, 1.15]); }
      // heads: each on its stem, its flowers all looking much the same way, more to the sun than not
      for (let j = 0, heads = !open ? 0 : near ? (whole ? 6 : 5) + (r(20) > 0.5) : 5; j < heads; j++) {
        const g = r(21 + j) * 6.28, face = 1.2 + (r(25 + j) - 0.5) * 4.4, H = put(g, 0.04 + 0.2 * r(28 + j), tall * (0.88 + 0.28 * r(31 + j))), look = P[Math.floor(r(34 + j) * 3)];
        if (!near) { flower(mesh, H, face, 0.072, look, C, 0.35, true); continue; }
        const foot = put(g, 0.03, tall * 0.35), t = 0.004; if (whole) mesh.blade([[foot[0] - t, foot[1], foot[2] + t], [foot[0] + t, foot[1], foot[2] - t], H], unit(Math.cos(face), 0.6, Math.sin(face)), G[1], [0.7, 0.7, 1.5]);
        for (let q = 0, many = whole ? 4 + (r(37 + j) > 0.5) : 2; q < many; q++) { const v = q * (whole ? 1.5 : 3) + r(40 + j) * 6, f2 = face + Math.cos(v) * 0.6, e = whole ? 0.03 : 0.036; flower(mesh, [H[0] + Math.cos(f2) * 0.022 - Math.sin(face) * Math.cos(v) * e, H[1] + Math.sin(v) * e, H[2] + Math.sin(f2) * 0.022 + Math.cos(face) * Math.cos(v) * e], f2, whole ? 0.0215 + 0.004 * r(43 + q) : 0.044, look, C, 0.1 + 0.3 * r(47 + q), !whole); }
      }
      sways(mesh, rooted, c, 0.6, tall);
    }
  }
}
