// The words on signs (tools/scenery/lettering.py makes their shapes from open typefaces, each picked to match its sign's photograph).
import { LOOK } from '../parts.js';
import { gloss, of } from './basics.js';
import LETTERS from '../made/letters.gen.js';

// The sign called `name`, centred on `mid` along a wall's frame, standing at o, its foot at y, its capitals `high` tall and the whole `wide` across
// (as the typeface has it if not given); lean: how far out it comes for each metre up, on a board that leans. Nothing is drawn far off, where it could not be read.
export function lettering(m, f, name, { mid, o, y, high, wide, look = LOOK.white, lean = 0 }) {
  if (m.level < 2) return;
  const [w, t] = LETTERS[name], sy = high / 1000, sx = wide ? wide / w : sy, u = mid - (w * sx) / 2;
  for (let i = 0; i < t.length; i += 6) m.flat(f, [0, 2, 4].map((k) => [u + t[i + k] * sx, o + t[i + k + 1] * sy * lean, y + t[i + k + 1] * sy]), [0, 1, -lean], look);
}

// A sign whose words are bent round the top of an oval plate, each letter standing out from its middle (Apple Tree at Middle Town, P981): the letters' feet lie on the oval `rx` by `ry` round `mid`, y, from `from` to `to`, in radians
// counted from its right end up over the top.
export function bowedLettering(m, f, name, { mid, o, y, rx, ry, high, from = 2.75, to = 0.39, look = LOOK.white }) {
  if (m.level < 2) return; const [w, t] = LETTERS[name], k = high / 1000, at = (p, q) => { const a = from + ((to - from) * p) / w, c = Math.cos(a), s = Math.sin(a), nx = c / rx, ny = s / ry, l = Math.hypot(nx, ny); return [mid + rx * c + (nx / l) * q * k, o, y + ry * s + (ny / l) * q * k]; };
  for (let i = 0; i < t.length; i += 6) m.flat(f, [0, 2, 4].map((j) => at(t[i + j], t[i + j + 1])), [0, 1, 0], look);
}

// A cut-out letter or word that stands on its own, `deep` thick (the grey I, O and S over the shop on Hugh Street, P1134): its face at o, its edges running back from it. The rest as `lettering` has it.
export function solidLettering(m, f, name, { mid, o, y, high, wide, deep = 0.06, look = LOOK.white }) {
  lettering(m, f, name, { mid, o, y, high, wide, look }); if (m.level < 3) return;
  const [w, t] = LETTERS[name], sy = high / 1000, sx = wide ? wide / w : sy, u = mid - (w * sx) / 2, edges = new Map(), dim = { ...look, color: look.color.map((v) => v * 0.8) };
  for (let i = 0; i < t.length; i += 6) { const p = [0, 2, 4].map((k) => [t[i + k], t[i + k + 1]]); if ((p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) < (p[2][0] - p[0][0]) * (p[1][1] - p[0][1])) p.reverse(); for (let k = 0; k < 3; k++) { const a = p[k], b = p[(k + 1) % 3]; if (!edges.delete(`${b}|${a}`)) edges.set(`${a}|${b}`, [a, b]); } }
  for (const [a, b] of edges.values()) { const P = ([x, z], d) => [u + x * sx, d, y + z * sy]; m.flat(f, [P(a, o), P(b, o), P(b, o - deep), P(a, o - deep)], [(b[1] - a[1]) * sy, 0, -(b[0] - a[0]) * sx], dim); }
}

const BUNTING = { white: 0xe8e5dc, navy: 0x2a2f66, red: 0xd2434a, gold: 0xc79a3c }, FLAT = { white: 0xf4f5f4, navy: 0x14265c, red: 0xd5202f, gold: 0xd5202f };
// The flag of the lifeboats: white, a red cross edged with navy, R N L I in its quarters, a crown over an anchor at its middle (P975). P(s, t, k) says where a place of its cloth is in the world: s from the hoist, t up, k off it
// towards the one who reads it. print: as it stands small on their signs, without the crown. Both its faces are drawn if `both`.
export function lifeboatFlag(m, P, long, high, { both = true, print = false } = {}) {
  const C = print ? FLAT : BUNTING, n = print ? 1 : m.level > 2 ? 22 : m.level > 1 ? 12 : 3, looks = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, print ? gloss(v) : of('render', v)])), w = high * 0.085, e = high * 0.055, cu = long / 2, ct = high / 2;
  const face = (pts, k, look) => { for (const s of both ? [1, -1] : [1]) { const q = pts.map(([a, b]) => P(a, b, s * k)); m.mesh.poly(s > 0 ? q : q.reverse(), look); } }, rect = (a, b, p, q, look, k) => { const c = Math.max(1, Math.round(((b - a) / long) * n)); for (let i = 0; i < c; i++) { const u = a + ((b - a) * i) / c, v = a + ((b - a) * (i + 1)) / c; face([[u, p], [v, p], [v, q], [u, q]], k, look); } };
  // cloth and cross are one sheet, cut where the colours meet, so nothing shows through where it waves
  const S = [0, cu - w - e, cu - w, cu + w, cu + w + e, long], T = [0, ct - w - e, ct - w, ct + w, ct + w + e, high], d = print ? 0.01 : 0.009, rows = print || m.level < 2 ? 1 : 3; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const look = i === 2 || j === 2 ? looks.red : i % 4 && j % 4 || i === 1 || i === 3 || j === 1 || j === 3 ? looks.navy : looks.white, r = j % 4 ? 1 : rows; for (let q = 0; q < r; q++) rect(S[i], S[i + 1], T[j] + ((T[j + 1] - T[j]) * q) / r, T[j] + ((T[j + 1] - T[j]) * (q + 1)) / r, look, 0.001); }
  if (m.level < 2) return; const h = high * (print ? 0.24 : 0.27); for (const [name, s, t] of [['rnli r', 0.25, 0.79], ['rnli n', 0.77, 0.79], ['rnli l', 0.25, 0.21], ['rnli i', 0.77, 0.21]]) { const [W, T] = LETTERS[name], k = h / 1000, x = s * long - (W * k) / 2, y = t * high - h / 2; for (let i = 0; i < T.length; i += 6) { const q = [0, 2, 4].map((j) => [x + T[i + j] * k, y + T[i + j + 1] * k]); if ((q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) < (q[2][0] - q[0][0]) * (q[1][1] - q[0][1])) q.reverse(); face(q, d, looks.red); }; }
  if (print || m.level < 3) return; const R = high * 0.1, gold = (pts) => face(pts.map(([a, b]) => [cu + a * R, ct + b * R]), d, looks.gold), ring = (x, y, r, t, a0 = 0, a1 = 6.2832, c = 10) => { for (let i = 0; i < c; i++) { const a = a0 + ((a1 - a0) * i) / c, b = a0 + ((a1 - a0) * (i + 1)) / c, p = (g, q) => [x + Math.cos(g) * q, y + Math.sin(g) * q]; gold([p(a, r - t), p(a, r), p(b, r), p(b, r - t)]); } };
  gold([[-0.75, 0.55], [0.75, 0.55], [0.8, 0.85], [-0.8, 0.85]]); ring(-0.38, 0.95, 0.5, 0.16, 0.5, 3.1, 6); ring(0.38, 0.95, 0.5, 0.16, 0.04, 2.6, 6); gold([[-0.07, 0.85], [0.07, 0.85], [0.07, 1.6], [-0.07, 1.6]]); ring(0, 1.68, 0.13, 0.13, 0, 6.2832, 6); // the crown
  gold([[-0.08, -1.9], [0.08, -1.9], [0.08, -0.5], [-0.08, -0.5]]); gold([[-0.45, -0.78], [0.45, -0.78], [0.45, -0.64], [-0.45, -0.64]]); ring(0, -0.35, 0.2, 0.09); ring(0, -1.15, 0.82, 0.16, 3.5, 5.92, 8); // the anchor
}

const WROUGHT = gloss(0x1b1c1e, 'black');
// A sign of words cut from iron and held between bowed bars on a wall (the football hut on the Garrison, P1607). bows: each bar as three places [u, y] it goes through, from the top down; rows: [{ on: the bow its letters stand on, high, words: [[word, u0, u1], ...] }],
// every letter upright on its bow; discs: round plates [u, y, radius] of `white` at the bars' ends; o: how far off the wall it hangs, on short pins. The letters are single ones, "iron A" and so on, in tools/scenery/lettering.py.
export function bowedIronSign(m, f, { bows, rows, discs = [], o = 0.05, bar = 0.011, look = WROUGHT, white = gloss(0xe9e9e4) }) {
  if (m.level < 1) return; const bow = ([[a, p], [b, q], [c, r]]) => (u) => (p * (u - b) * (u - c)) / ((a - b) * (a - c)) + (q * (u - a) * (u - c)) / ((b - a) * (b - c)) + (r * (u - a) * (u - b)) / ((c - a) * (c - b)), lines = bows.map(bow), n = m.level > 2 ? 24 : m.level > 1 ? 8 : 4, r = m.level > 1 ? bar : 0.02;
  bows.forEach((b, i) => { const at = (k) => { const u = b[0][0] + ((b[2][0] - b[0][0]) * k) / n; return f.at(u, o, lines[i](u)); }; for (let k = 0; k < n; k++) m.mesh.bar(at(k), at(k + 1), r, look, m.level > 2 ? 6 : 3); if (m.level > 2) for (const u of [b[0][0] + 0.25, b[1][0], b[2][0] - 0.25]) m.mesh.bar(f.at(u, 0, lines[i](u)), f.at(u, o, lines[i](u)), 0.006, look, 5); });
  for (const [u, y, rad] of discs) { const N = m.level > 2 ? 24 : 8, ring = (k, e, d) => [u + e * Math.cos((k / N) * 6.2832), o + d, y + e * Math.sin((k / N) * 6.2832)]; m.flat(f, Array.from({ length: N }, (_, k) => ring(k, rad, 0.02)), [0, 1, 0], white); if (m.level > 2) for (let k = 0; k < N; k++) m.mesh.bar(f.at(...ring(k, rad, 0.016)), f.at(...ring(k + 1, rad, 0.016)), 0.008, look, 5); }
  if (m.level > 1) for (const { on, high, words } of rows) for (const [word, u0, u1] of words) {
    if (m.level < 3 && high < 0.15) continue; const wide = [...word].map((c) => LETTERS[`iron ${c}`][0] / 1000), gap = 0.12, full = wide.reduce((a, b) => a + b, gap * (word.length - 1)), s = (u1 - u0) / full; let u = u0;
    [...word].forEach((c, i) => { const w = wide[i] * s, mid = u + w / 2, y = lines[on](mid), lean = (lines[on](mid + 0.05) - lines[on](mid - 0.05)) / 0.1, t = LETTERS[`iron ${c}`][1], P = (k, d) => { const x = (t[k] / 1000 - wide[i] / 2) * s, h = (t[k + 1] / 1000) * high; return [mid + x, o + d, y + bar * 0.6 + h + lean * x]; }; for (let k = 0; k < t.length; k += 6) m.flat(f, [P(k, 0.005), P(k + 2, 0.005), P(k + 4, 0.005)], [0, 1, 0], look); u += w + gap * s; });
  }
}

// An enamelled plate screwed flat to a wall, its face in a rim of another colour (the war graves' plate at St Nicholas, Tresco, P1110): words [name in lettering.py, left end or null for the middle, foot, capitals' height, how wide], in the frame's own u and heights.
export function enamelPlate(m, f, { u0, u1, y0, y1, o = 0.03, rim = 0.012, face = gloss(0x0f5a4a), edge = gloss(0xe9edea), ink = gloss(0xf2f4f1), words = [] }) {
  if (m.level < 1) return; m.box(f, u0, u1, o - 0.03, o, y0, y1, edge, { under: true }); m.flat(f, [[u0 + rim, o + 0.003, y0 + rim], [u1 - rim, o + 0.003, y0 + rim], [u1 - rim, o + 0.003, y1 - rim], [u0 + rim, o + 0.003, y1 - rim]], [0, 1, 0], face); if (m.level < 3) return;
  for (const [name, left, y, high, wide] of words) lettering(m, f, name, { mid: left === null ? (u0 + u1) / 2 : left + wide / 2, o: o + 0.006, y, high, wide, look: ink });
}
