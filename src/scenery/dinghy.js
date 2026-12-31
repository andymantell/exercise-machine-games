// A small inflatable with no engine on it: a U of round tube with cones at its stern, a thwart, a floor and a board across the stern; lying flat or stood on its side.
// Read from the two by the old lifeboat station at Periglis, St Agnes (P485). One with an outboard is the model `inflatable` (close.js).
import { PAINTS } from './kit.js';
import { lin } from './parts.js';

const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// at: the ground under its stern, in the middle when it lies flat, at the edge it stands on otherwise. turn: which way its bow points, from x towards z. roll: over to its left (positive) or right.
export function dinghy(mesh, level, { at, turn, roll = 0, long = 2.6, wide = 1.45, tube = 0.2, skin = 0xaeb2b8, dark = 0x55585c, stripe = null, wheels = false }) {
  const near = level > 2, half = wide / 2, edge = roll ? (roll > 0 ? -half : half) : 0, c = Math.cos(turn), s = Math.sin(turn), a = Math.cos(roll), b = Math.sin(roll);
  const aim = ([x, y, z]) => { const v = y * a - z * b, h = y * b + z * a; return [x * c - v * s, h, x * s + v * c]; }, to = ([x, y, z]) => aim([x, y - edge, z]).map((v, i) => v + at[i]);
  const paint = (hex, k = 1) => lin(hex).map((v) => v * k), face = (pts, look) => { mesh.poly(pts.map(to), look); mesh.poly([...pts].reverse().map(to), look); }, L = PAINTS.white.layer;
  // down the middle of the tube, from the left cone's tip round the bow to the right one's: place and radius
  const y0 = half - tube, bend = long - half - 0.05, n = near ? 14 : 5, side = [[-0.3, 0.02], [-0.22, 0.55], [-0.08, 0.86], [0.08, 1], [bend * 0.5, 1], [bend, 1]].map(([x, r]) => [x, y0, r]);
  const lift = (x) => 0.1 * Math.max(0, x / long - 0.45) ** 1.5 * 4, path = [...side, ...Array.from({ length: n - 1 }, (_, i) => { const t = ((i + 1) / n) * Math.PI; return [bend + (half - tube + 0.05) * Math.sin(t) ** 0.85, y0 * Math.cos(t), 1]; }), ...side.map(([x, y, r]) => [x, -y, r]).reverse()].map(([x, y, r]) => ({ p: [x, y, tube + lift(x)], r: r * tube }));
  const m = near ? 16 : 7, pts = [], nor = [], col = [], uv = [], tri = [];
  path.forEach(({ p, r }, i) => {
    const q = path[Math.max(0, i - 1)].p, e = path[Math.min(path.length - 1, i + 1)].p, d = unit(e.map((v, k) => v - q[k])), out = unit(cross(d, [0, 0, 1])).map((v) => -v), up = cross(out, d).map((v) => Math.abs(v) < 1e-9 ? 0 : v), k = up[2] < 0 ? -1 : 1;
    for (let j = 0; j <= m; j++) { const t = (j / m) * Math.PI * 2, w = [0, 1, 2].map((h) => out[h] * Math.cos(t) + up[h] * k * Math.sin(t)), band = stripe !== null && t > 0.3 && t < 0.8; pts.push(to(p.map((v, h) => v + w[h] * r))); nor.push(aim(w)); col.push(band ? paint(stripe) : paint(skin, 0.94 + 0.06 * Math.sin(t))); uv.push([i * 0.2, t * tube]); }
  });
  const flip = (() => { const w = m + 1, [p, q, e] = [pts[3 * w], pts[4 * w], pts[3 * w + 1]], g = cross(q.map((v, i) => v - p[i]), e.map((v, i) => v - p[i])); return g[0] * nor[3 * w][0] + g[1] * nor[3 * w][1] + g[2] * nor[3 * w][2] < 0; })();
  for (let i = 0; i < path.length - 1; i++) for (let j = 0; j < m; j++) { const p = i * (m + 1) + j, q = p + m + 1; tri.push(...(flip ? [p, p + 1, q, p + 1, q + 1, q] : [p, q, p + 1, p + 1, q, q + 1])); }
  mesh.patch(pts, nor, col, uv, tri, L);
  const deck = { layer: L, color: paint(dark) }, board = { layer: L, color: paint(skin, 0.8) }, floor = tube * 0.55;
  face([[0.05, -y0, floor], [bend, -y0, floor + lift(bend)], [long - tube * 1.4, -y0 * 0.35, floor + lift(long)], [long - tube * 1.4, y0 * 0.35, floor + lift(long)], [bend, y0, floor + lift(bend)], [0.05, y0, floor]], deck);
  for (const x of [0.05, 0.09]) face([[x, -y0, floor * 0.6], [x, y0, floor * 0.6], [x, y0, tube * 1.9], [x, -y0, tube * 1.9]], board); face([[0.05, -y0, tube * 1.9], [0.05, y0, tube * 1.9], [0.09, y0, tube * 1.9], [0.09, -y0, tube * 1.9]], board);
  if (level < 2) return;
  const bar = (p, q, r, look, sides) => mesh.bar(to(p), to(q), r, look, sides), GEAR = { layer: L, color: paint(0x2b2d30) };
  bar([bend * 0.55, -y0, tube * 1.35], [bend * 0.55, y0, tube * 1.35], tube * 0.62, { layer: L, color: paint(skin, 0.86) }, near ? 14 : 7); // the thwart, a tube too
  if (wheels) for (const y of [-y0 * 0.55, y0 * 0.55]) { bar([0.03, y - 0.05, tube * 1.5], [-0.07, y - 0.05, -0.02], 0.014, board, 5); bar([0.03, y + 0.05, tube * 1.5], [-0.07, y + 0.05, -0.02], 0.014, board, 5); bar([-0.07, y - 0.035, 0], [-0.07, y + 0.035, 0], 0.085, GEAR, near ? 14 : 8); face(Array.from({ length: 10 }, (_, i) => [-0.07 + 0.085 * Math.cos(i * 0.6283), y - 0.036, 0.085 * Math.sin(i * 0.6283)]), GEAR); face(Array.from({ length: 10 }, (_, i) => [-0.07 + 0.085 * Math.cos(i * 0.6283), y + 0.036, 0.085 * Math.sin(i * 0.6283)]), GEAR); }
  if (near) for (const q of [-1, 1]) { // the line along its sides, held by patches
    const o = half + 0.012; let was = null; for (let i = 0; i <= 12; i++) { const x = 0.25 + ((bend - 0.3) * i) / 12, p = [x, q * o, tube * 1.05 + lift(x) - 0.03 * Math.sin((i % 4) * 0.785)]; if (was) bar(was, p, 0.006, { layer: L, color: paint(0xc9c6ba) }, 4); was = p; if (!(i % 4)) bar([x - 0.05, q * (half - 0.004), tube * 1.05 + lift(x)], [x + 0.05, q * (half - 0.004), tube * 1.05 + lift(x)], 0.02, GEAR, 6); }
  }
}
