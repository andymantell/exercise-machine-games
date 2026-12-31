// The Hell Bay Hotel, Bryher (OpenStreetMap 232374294, and its two houses to the east, 232374342 and 232374341), with the garden before its west front.
// Read from P1462 (the front over the lawn), P497 (the same from its gate, 2013), P1461 (from the hill to the east) and P1463 (from the air), the four cameras solved together with the laser survey, which also
// gives every roof. M is the front: u from its north corner to the right, o out over the lawn. Heights are metres over mean sea. The wood of the balconies is grey as in P1462, not red as it was in 2013.
// Judged, for no photograph shows them near to: the wings round the pool side and the court (their windows and doors), the windows of the front's back beyond the few P1461 and P1463 show,
// the south-west side of the low bedroom wing, the backs of the two houses, and where the hedge hides the ground floor of the blue house.
import { PAINTS, block, boulder, chance, pipe, shiplap } from '../kit.js';
import { house as cottage } from '../kit-house.js';
import { Frame, Maker, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { clippedHedge, plant } from '../garden.js';
import { lettering } from './lettering.js';
import own from './own.gen.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) });
export const M = new Frame(-2493.767, -4793.533, 0.82397, 0.56664);
const WHITE = gloss(0xefece2), BLUE = gloss(0x6fa7c4), TRIM = gloss(0x7ba2b7), CREAM = gloss(0xf1efe6), LIME = of('render', 0xecebe5), SHADE = of('render', 0xe4e2d9), BUFF = of('render', 0xb3a38a), OAT = of('render', 0xd6cbb6), CAP = of('concrete', 0x8b8273), BLACK = gloss(0x232527, 'black'), DARK = of('render', 0x1c1f22);
const SLATE = of('slate', 0x53565e), NEWER = of('slate', 0x4c4f58), GOLD = of('concrete', 0x957f50), POT = gloss(0xa8553a), FELT = of('concrete', 0x8f9aa2), LEAD = of('concrete', 0x7f848a), OAK = of('concrete', 0x6f6354), STEEL = gloss(0x9a9c9c, 'grey'), KERB = of('concrete', 0x9a8c78), PALE = of('concrete', 0xcfc6b4);
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t)), rust = [0xb4743a, 0xa8794a, 0x9a6a3c].map(lin), lump = (x, z, k) => Math.sin(x * k + Math.sin(z * k * 0.7) * 1.7) * Math.cos(z * k * 0.9 + Math.sin(x * k * 0.6) * 1.3);
// slates that the lichen has turned orange on the side away from the sea (P1461): how much of them it takes
const lichened = (much, base = SLATE) => ({ ...base, stain: (p) => { const t = Math.max(0, Math.min(0.85, much + 0.3 * lump(p[0], p[2], 0.55) + 0.2 * lump(p[0] + 9, p[2], 1.7))); return mix(base.color, rust[Math.floor(3 * chance(p[0] * 3.1 + p[2] * 1.7))], t); } });

const FOOT = 4.7, W = 15.03, L = 24.72, P = 1.36, RW = 12.36, MW = -3.24, SW = 0.614, RB = 12.42, MB = -2.18, SB = 0.56, BACKW = -6.75, BACKB = -5.65;
const white = (o) => RW - Math.abs(o - MW) * SW, blue = (o) => RB - Math.abs(o - MB) * SB;
const two = { split: [0.5], vent: [0.52, 0.52] }, leaves = { split: [0.5] }, one = { split: [] };
const win = (u0, u1, y0, y1, paint, style = two, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint, frame: 0.065, deep: 0.05, sill: false, ajar: false, ...more });
const trim = (m, f, o, h, look, sill = true) => { // the flat boards round an opening, and a sill under a window
  const w = 0.14, p = o + 0.035, b = (a, c, y, z, q = p) => (m.level > 2 ? block(m, f, a, c, o, q, y, z, look, { c: 0.004 }) : m.flat(f, [[a, q, y], [c, q, y], [c, q, z], [a, q, z]], [0, 1, 0], look));
  if (m.level < 2) return; b(h.u0 - w, h.u0, h.y0, h.y1); b(h.u1, h.u1 + w, h.y0, h.y1); b(h.u0 - w, h.u1 + w, h.y1, h.y1 + w); if (sill) b(h.u0 - w - 0.03, h.u1 + w + 0.03, h.y0 - 0.09, h.y0, o + 0.09);
};
// A wall of painted boards laid level, each drawn close to; band: the look of the boards round its openings
function boarded(m, f, w, look, band) {
  m.wall(f, { ...w, look }); const holes = w.holes ?? [], o = w.o ?? 0, ends = (y) => { let a = w.u0, b = w.u1; for (let i = 1; i < w.top.length; i++) { const [p, q] = [w.top[i - 1], w.top[i]]; if (p[1] < y && q[1] > y) a = p[0] + ((q[0] - p[0]) * (y - p[1])) / (q[1] - p[1]); if (p[1] > y && q[1] < y) b = p[0] + ((q[0] - p[0]) * (p[1] - y)) / (p[1] - q[1]); } return [a, b]; };
  shiplap(m, f, { o, y0: w.y0 + 0.4, y1: Math.max(...w.top.map((t) => t[1])), span: ends, holes }, look, { high: 0.175, thick: 0.022, seed: w.u0 + 3, vary: 0.035 });
  if (band) for (const h of holes) trim(m, f, o + 0.02, h, band, !h.door);
}
const rounded = (m, u, o, y, r, h, look) => { const [x, , z] = M.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[r, y], [r * 0.93, y + h * 0.8], [r * 1.12, y + h * 0.86], [r * 1.1, y + h], [r * 0.75, y + h], [r * 0.7, y + h - 0.1], [0.001, y + h - 0.1]], ...look }); };
function stack(m, f, u, o, l, y0, y1, w = 0.62, look = BUFF, pot = 1) { // rendered, square, a slab for its cap, one red pot
  m.box(f, u - l / 2, u + l / 2, o - w / 2, o + w / 2, y0, y1, look, { back: true }); if (m.level < 1) return; const b = (g, a, c, k) => m.box(f, u - l / 2 - g, u + l / 2 + g, o - w / 2 - g, o + w / 2 + g, a, c, k, { under: true, back: true });
  b(0.08, y1, y1 + 0.09, CAP); if (m.level > 1) { b(0.03, y0 + 0.28, y0 + 0.34, LEAD); if (pot) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.13, y1 + 0.08], [0.12, y1 + 0.27], [0.145, y1 + 0.29], [0.14, y1 + 0.36], [0.1, y1 + 0.36], [0.095, y1 + 0.2], [0.001, y1 + 0.2]], ...POT }); } }
}
const lamp = (m, f, u, o, y) => { if (m.level > 1) m.lamp(f, u, o, y, BLACK); };

// A balcony: a deck on two posts between boxed ends, a rail on thin rods that comes back to the wall. o: the wall; u0, u1: its ends; posts: where they stand; look: its boxes' paint.
const OUT = 1.0;
function balcony(m, o, { u0, u1, posts, look, boxes = [true, true], y = 8.12, table }) {
  const f = M, q = o + OUT, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, [a, b] = posts, k = { under: true };
  m.box(f, u0, u1, o, q, y - 0.17, y, OAK, k); if (!some) return;
  for (const u of posts) m.box(f, u - 0.055, u + 0.055, q - 0.13, q - 0.02, FOOT + 0.3, y + (boxes[0] ? 0.5 : 0), OAK, { back: true });
  for (const [c, d, on, s] of [[u0, a - 0.05, boxes[0], -1], [b + 0.05, u1, boxes[1], 1]]) if (on) { // the boarded ends, with a flat cap to lean on
    m.box(f, c, d, o, q, y - 0.05, y + 0.42, look, { ...k, back: false }); m.box(f, c - (s < 0 ? 0.05 : 0), d + (s > 0 ? 0.05 : 0), o, q + 0.05, y + 0.42, y + 0.47, OAK, k);
    if (near) shiplap(m, f, { o: q, y0: y - 0.05, y1: y + 0.42, span: () => [c, d] }, look, { high: 0.157, thick: 0.018 });
  }
  const T = y + 1.0, n = Math.round((u1 - u0) / (near ? 0.105 : 0.21)), foot = (u) => (u < a && boxes[0]) || (u > b && boxes[1]) ? y + 0.47 : y;
  m.box(f, u0, u1, q - 0.06, q + 0.03, T - 0.045, T, OAK, { ...k, back: fine }); for (const u of [u0, u1]) if (Math.abs(u - W) > 0.1) m.box(f, u - 0.04, u + 0.04, o, q, T - 0.045, T, OAK, { ...k, back: true });
  if (!fine) return; const rod = near ? 0.006 : 0.008;
  for (let i = 0; i <= n; i++) { const u = u0 + 0.02 + ((u1 - u0 - 0.04) * i) / n; m.mesh.bar(f.at(u, q - 0.015, foot(u)), f.at(u, q - 0.015, T - 0.04), rod, STEEL, near ? 5 : 3); }
  for (const u of [u0 + 0.02, u1 - 0.02]) if (Math.abs(u - W) > 0.1) for (let i = 1; i < (near ? 9 : 5); i++) { const v = o + (OUT * i) / (near ? 9 : 5); m.mesh.bar(f.at(u, v, foot(u)), f.at(u, v, T - 0.04), rod, STEEL, near ? 5 : 3); }
  if (table) for (const [c, s] of [[table, 0], [table - 0.62, 1], [table + 0.62, -1]]) sit(m, f, c, o + 0.5, y, s);
}
// A small slatted table (s 0) or a folding chair looking along s
function sit(m, f, u, o, y, s) {
  const b = (...q) => m.box(f, ...q, OAK, { under: true, back: true }), leg = (p, q) => m.mesh.bar(f.at(...p), f.at(...q), 0.014, OAK, 4);
  if (!s) { for (let i = 0; i < 5; i++) b(u - 0.28 + i * 0.115, u - 0.18 + i * 0.115, o - 0.28, o + 0.28, y + 0.68, y + 0.7); for (const e of [-1, 1]) for (const d of [-1, 1]) leg([u + e * 0.24, o + d * 0.24, y], [u - e * 0.22, o + d * 0.24, y + 0.68]); return; }
  for (let i = 0; i < 4; i++) b(u - 0.19 + i * 0.1, u - 0.1 + i * 0.1, o - 0.21, o + 0.21, y + 0.42, y + 0.44); for (const d of [-0.2, 0.2]) { leg([u + s * 0.2, o + d, y], [u - s * 0.24, o + d, y + 0.88]); leg([u - s * 0.2, o + d, y], [u + s * 0.18, o + d, y + 0.43]); }
  for (const h of [0.56, 0.68, 0.8]) { const v = u - s * (h - 0.42) * 0.52 - s * 0.03; b(v - 0.01, v + 0.01, o - 0.2, o + 0.2, y + h, y + h + 0.08); }
}
// A boarded screen between two terraces, falling in a curve from the wall outwards under a wooden cap
function fin(m, u, o, look, out = 1.9, high = 7.5, low = 6.88) {
  const g = M.across(u + 0.045, 0, 1), h = M.across(u - 0.045, 0, -1), n = m.level > 1 ? 8 : 2, top = (t) => low + (high - low) * (1 - t) ** 2.0, base = 5.0;
  for (let i = 0; i < n; i++) { const a = o + (out * i) / n, b = o + (out * (i + 1)) / n, p = top(i / n), q = top((i + 1) / n);
    m.flat(g, [[-a, 0, base], [-b, 0, base], [-b, 0, q], [-a, 0, p]], [0, 1, 0], look); m.flat(h, [[a, 0, base], [b, 0, base], [b, 0, q], [a, 0, p]], [0, 1, 0], look);
    if (m.level > 0.5) { m.flat(M, [[u - 0.07, a, p + 0.04], [u + 0.07, a, p + 0.04], [u + 0.07, b, q + 0.04], [u - 0.07, b, q + 0.04]], [0, 0.2, 1], OAK); for (const s of [-1, 1]) m.flat(M, [[u + s * 0.07, a, p - 0.02], [u + s * 0.07, b, q - 0.02], [u + s * 0.07, b, q + 0.04], [u + s * 0.07, a, p + 0.04]], [s, 0, 0], OAK); } }
  if (m.level > 2) for (const [e, s] of [[g, -1], [h, 1]]) shiplap(m, e, { o: 0, y0: base, y1: high, span: (y) => { const t = y <= low ? 1 : 1 - Math.sqrt(Math.min(1, (y - low) / (high - low))), p = s * o, q = s * (o + out * t); return [Math.min(p, q), Math.max(p, q)]; } }, look, { high: 0.175, thick: 0.012, vary: 0.03 });
  m.box(M, u - 0.06, u + 0.06, o + out, o + out + 0.09, base, low + 0.04, OAK);
}
// White pales on a low wall of stone. runs: [u0, u1] at o
function pales(m, o, y, runs, high = 0.64) {
  for (const [a, b] of runs) { const g = 0.108, n = Math.floor((b - a) / g); if (m.level < 2) { m.box(M, a, b, o - 0.03, o, y, y + 0.62, CREAM, { back: true }); continue; }
    for (let i = 0; i < n; i++) { const u = a + g * i + 0.02, w = 0.084, t = y + high; m.box(M, u, u + w, o - 0.018, o, y + 0.02, t - 0.03, CREAM, { back: true }); m.flat(M, [[u, o, t - 0.03], [u + w, o, t - 0.03], [u + w / 2, o, t + 0.01]], [0, 1, 0], CREAM); m.flat(M, [[u, o - 0.018, t - 0.03], [u + w, o - 0.018, t - 0.03], [u + w / 2, o - 0.018, t + 0.01]], [0, -1, 0], CREAM); }
    for (const h of [0.14, 0.46]) m.box(M, a, b, o - 0.055, o - 0.018, y + h, y + h + 0.06, CREAM, { back: true, under: true }); }
}

const [DA, DB, DC, DD, DE] = [[1.64, 2.86], [8.24, 9.28], [13.24, 14.36], [16.24, 17.22], [21.37, 22.61]];
function front(m) {
  const f = M, some = m.level > 0.5, fine = m.level > 1, FLOOR = 5.32, UP = 8.16, bar = { split: [0.5], vent: [0.36, 0.36] }, glass = (d, y0, y1, k) => win(...d, y0, y1, k, leaves, { door: 1, frame: 0.09 });
  // the white house of three, then the blue one of two that stands 1.4 m forward of it
  const A = [glass(DA, UP, 9.98, TRIM), glass(DB, UP, 9.98, TRIM), glass(DC, UP, 9.98, TRIM), win(4.01, 4.76, 8.56, 9.76, TRIM), win(6.46, 7.18, 8.56, 9.76, TRIM), win(11.47, 12.46, 8.56, 9.76, TRIM),
    glass([1.2, 2.3], FLOOR, 7.36, TRIM), win(4.01, 4.72, 6.0, 7.36, TRIM, one), win(6.46, 7.18, FLOOR, 7.36, TRIM, one, { door: 1, frame: 0.09 }), glass([8.2, 9.32], FLOOR, 7.36, TRIM), win(11.47, 12.46, 6.05, 7.36, TRIM), win(13.38, 14.26, FLOOR, 7.36, TRIM, one, { door: 1, frame: 0.09 })];
  boarded(m, f, { u0: 0, u1: W, o: 0, y0: FOOT, top: [[0, white(0)], [W, white(0)]], holes: some ? A : [] }, WHITE, TRIM);
  const B = [glass(DD, UP + 0.06, 10.04, CREAM), glass(DE, UP + 0.06, 10.04, CREAM), win(18.32, 19.02, 9.02, 10.04, CREAM, bar), glass([16.22, 17.22], FLOOR, 7.5, CREAM), win(18.32, 18.98, FLOOR, 7.5, CREAM, one, { door: 1, frame: 0.09 }), win(20.68, 21.34, FLOOR, 7.5, CREAM, one, { door: 1, frame: 0.09 }), glass([22.78, 23.44], FLOOR, 7.5, CREAM)];
  boarded(m, f, { u0: W, u1: L, o: P, y0: FOOT, top: [[W, blue(P)], [L, blue(P)]], holes: some ? B : [] }, BLUE, CREAM);
  // its ends: the step between the two, the gable over the court, the north gable behind the garden room
  const end = (u, way, a, b, line, look, holes = [], band) => { const g = f.across(u, 0, way), s = -way, top = line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]); boarded(m, g, { u0: Math.min(s * a, s * b), u1: Math.max(s * a, s * b), y0: FOOT, top, holes: some ? holes.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })) : [] }, look, band); return g; };
  end(L, 1, BACKB, P, [[BACKB, blue(BACKB)], [MB, RB], [P, blue(P)]], BLUE, [win(-0.05, 0.6, 9.0, 9.95, CREAM, bar)], CREAM); end(W, -1, BACKB, P, [[BACKB, blue(BACKB)], [MB, RB], [P, blue(P)]], BLUE);
  end(0, -1, BACKW, 0, [[BACKW, white(BACKW)], [MW, RW], [0, white(0)]], WHITE); if (some) end(W, 1, BACKW, BACKB, [[BACKW, white(BACKW)], [BACKB, white(BACKB)]], WHITE);
  // the back, over the court: small windows under the eaves, white boards and blue panels between
  const g = f.back(0, 0), back = (u0, u1, o, y, look, holes, band) => boarded(m, g, { u0: -u1, u1: -u0, o: -o, y0: FOOT, top: [[-u1, y], [-u0, y]], holes: some ? holes.map(([a, b, ...r]) => win(-b, -a, ...r)) : [] }, look, band), small = [9.15, 9.72];
  back(W, L, BACKB, blue(BACKB), BLUE, [[22.35, 22.9, ...small, CREAM, one], [18.9, 19.6, 8.75, 9.95, CREAM], [17.2, 17.9, 8.75, 9.95, CREAM], [16.6, 17.05, ...small, CREAM, one], [20.4, 21.3, FLOOR, 7.4, CREAM, leaves], [16.6, 17.5, FLOOR, 7.4, CREAM, leaves]], CREAM);
  back(0, W, BACKW, white(BACKW), WHITE, [[13.0, 13.55, ...small, TRIM, one], [11.0, 11.55, ...small, TRIM, one], [7.3, 7.85, ...small, TRIM, one], [4.4, 5.3, 8.6, 9.72, TRIM], [2.2, 3.1, 8.6, 9.72, TRIM], [11.0, 11.6, 6.3, 7.1, TRIM, one], [12.7, 13.6, FLOOR, 7.35, TRIM, leaves], [6.6, 7.5, FLOOR, 7.35, TRIM, leaves], [2.4, 3.3, FLOOR, 7.35, TRIM, leaves]], TRIM);
  // the roofs: slates to the sea, the same slates under orange lichen to the court
  for (const [u0, u1, mid, top, a, b, at] of [[-0.27, W - 0.02, MW, RW, 0, BACKW, white], [W - 0.27, L + 0.27, MB, RB, P, BACKB, blue]]) {
    const r = { u0, u1, mid, ridge: top, eaves: 0.25, spout: BLACK }; m.roof(f, { ...r, front: [a, at(a)], cover: SLATE, tiles: null }); m.roof(f, { ...r, back: [b, at(b)], cover: lichened(0.42), tiles: GOLD });
    if (some) for (const [u, way] of [[u0, -1], [u1, 1]]) if (u !== W - 0.02) for (const [o, s] of [[a + 0.25, 1], [b - 0.25, -1]]) { const y = at(o), look = u0 > 0 ? CREAM : WHITE; m.flat(f, [[u + way * 0.01, mid, top + 0.03], [u + way * 0.01, o, y + 0.03], [u + way * 0.01, o, y - 0.17], [u + way * 0.01, mid, top - 0.17]], [way, 0, 0], look); m.flat(f, [[u, mid, top - 0.17], [u, o, y - 0.17], [u - way * 0.25, o, y - 0.17], [u - way * 0.25, mid, top - 0.17]], [0, 0, -1], look); }
  }
  for (const [u, o, l, y] of [[0.52, MW, 0.92, 12.97], [9.89, MW, 0.88, 12.98], [15.41, MB, 0.8, 13.05], [24.24, MB, 0.66, 13.07]]) stack(m, f, u, o, l, 11.95, y);
  balcony(m, 0, { u0: 0.72, u1: 3.75, posts: [1.1, 3.34], look: WHITE, table: 2.25 }); balcony(m, 0, { u0: 7.8, u1: 9.9, posts: [8.27, 9.44], look: WHITE, table: 8.85 }); balcony(m, 0, { u0: 12.7, u1: W - 0.01, posts: [12.86, 14.85], look: WHITE, boxes: [false, false], table: 13.9 });
  balcony(m, P, { u0: 15.65, u1: 17.9, posts: [16.1, 17.42], look: BLUE, y: 8.18, table: 16.75 }); balcony(m, P, { u0: 20.88, u1: 23.2, posts: [21.3, 22.76], look: BLUE, y: 8.18, table: 22.0 });
  if (some) { fin(m, 5.6, 0, WHITE); fin(m, 10.35, 0, WHITE); fin(m, 14.82, 0, BLUE); fin(m, 19.75, P, BLUE); fin(m, 24.1, P, BLUE); }
  for (const [u, o, y] of [[7.87, 0, 9.86], [3.62, 0, 7.45], [7.76, 0, 7.45], [12.95, 0, 7.45], [17.6, P, 10.02], [21.03, P, 10.02], [17.78, P, 7.6]]) lamp(m, f, u, o, y);
  if (fine) { pipe(m, f, 24.42, P + 0.02, 5.2, blue(P + 0.2), BLACK, P + 0.3); pipe(m, f, 0.12, 0.02, 5.2, white(0.2), BLACK, 0.3); }
  // the terrace's edge: a low wall of stone, its pales with two ways through, and a step down to the lawn at each
  const S = of('rubble', 0xa8977c); for (const [a, b, o] of [[-0.2, 7.4, 3], [8.35, 12.25, 3], [13.05, 16.2, 3], [16.2, 21.5, 4.25], [22.4, 24.3, 4.25]]) { m.box(f, a, b, o - 0.12, o + 0.22, 4.3, 5.4, S, { back: true }); if (some) m.box(f, a, b, o - 0.15, o + 0.26, 5.4, 5.46, KERB, { under: true, back: true }); }
  pales(m, 3.05, 5.46, [[1.2, 7.4], [8.35, 12.25], [13.05, 16.1]]); pales(m, 4.3, 5.46, [[16.5, 21.5], [22.4, 24.2]], 0.74);
  if (some) for (const [a, b, o] of [[7.4, 8.35, 3], [12.25, 13.05, 3], [21.5, 22.4, 4.25]]) { m.box(f, a, b, o - 0.1, o + 0.32, 4.4, 5.16, KERB); m.box(f, a, b, o + 0.32, o + 0.7, 4.3, 4.94, KERB); }
  if (fine) { for (const [u, o, s] of [[7.85, 1.9, 1], [11.3, 1.4, -1], [2.7, 1.7, -1], [18.0, 3.2, 1]]) wicker(m, f, u, o, 5.2, s); for (const u of [12.0, 21.9]) sit(m, f, u, 1.7 + (u > W ? P : 0), 5.2, 0); }
}
function wicker(m, f, u, o, y, s) { // an armchair of tan basketwork
  const T = of('concrete', 0x9a7550), b = (...q) => m.box(f, ...q, T, { under: true, back: true }); b(u - 0.3, u + 0.3, o - 0.28, o + 0.3, y + 0.05, y + 0.4); b(u - 0.32, u + 0.32, o - 0.34, o - 0.25, y + 0.05, y + 0.85); for (const e of [-1, 1]) b(u + e * 0.3 - 0.05, u + e * 0.3 + 0.05, o - 0.28, o + 0.32, y + 0.05, y + 0.62);
  m.box(f, u - 0.24, u + 0.24, o - 0.24, o + 0.27, y + 0.4, y + 0.48, of('render', 0xe8e0cf));
}

// A wing under one roof: its ridge runs from a to b; h: half its width from ridge to wall; R: the ridge, s: the slope. sides: [towards n, away from it], holes on each: [u0, u1, y0, y1, style]; ends: [at a, at b].
function wing(m, { a, b, h, R, s, look = LIME, cover = NEWER, paint = TRIM, sides = [[], []], ends = [[], []], foot = FOOT, lap = 0.2, verge = BLUE, tiles = GOLD, gutter = true }) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), f = new Frame(...a, b[0] - a[0], b[1] - a[1]), [p, q] = Array.isArray(h) ? h : [h, h], some = m.level > 0.5, cut = (list) => (some && list ? list.map(([u0, u1, y0, y1, style = two, more]) => win(u0, u1, y0, y1, paint, style, { deep: 0.12, ...more })) : []);
  if (sides[0]) m.wall(f, { u0: 0, u1: l, o: p, y0: foot, top: [[0, R - p * s], [l, R - p * s]], look, holes: cut(sides[0]) }); if (sides[1]) m.wall(f.back(l, 0), { u0: 0, u1: l, o: q, y0: foot, top: [[0, R - q * s], [l, R - q * s]], look, holes: cut(sides[1]) });
  for (const [u, way, list] of [[0, -1, ends[0]], [l, 1, ends[1]]]) if (list) { const g = f.across(u, 0, way), [x, y] = way > 0 ? [q, p] : [p, q]; void x; void y; const lo = way > 0 ? -p : -q, hi = way > 0 ? q : p; m.wall(g, { u0: lo, u1: hi, y0: foot, top: [[lo, R + lo * s], [0, R], [hi, R - hi * s]], look, holes: cut(list) });
    if (some && verge) for (const e of [-1, 1]) { const o = (e > 0 ? hi : -lo) + 0.2; m.flat(g, [[0, lap + 0.01, R + 0.03], [e * o, lap + 0.01, R - o * s + 0.03], [e * o, lap + 0.01, R - o * s - 0.17], [0, lap + 0.01, R - 0.17]], [0, 1, 0], verge); m.flat(g, [[0, 0, R - 0.17], [e * o, 0, R - o * s - 0.17], [e * o, lap, R - o * s - 0.17], [0, lap, R - 0.17]], [0, 0, -1], verge); } }
  m.roof(f, { u0: ends[0] ? -lap : 0, u1: l + (ends[1] ? lap : 0), mid: 0, ridge: R, front: [p, R - p * s], back: [-q, R - q * s], cover, eaves: 0.2, tiles, spout: BLACK, gutter }); return f;
}
const at = (u, o) => { const [x, , z] = M.at(u, o, 0); return [x, z]; };
const lid = (m, pts, y, look = FELT) => { m.flat(M, pts.map(([u, o]) => [u, o, y]), [0, 0, 1], look); };
const rim = (m, pts, y, look = LIME) => { for (let i = 1; i < pts.length; i++) { const [a, b] = [at(...pts[i - 1]), at(...pts[i])], f = new Frame(...a, b[0] - a[0], b[1] - a[1]); m.wall(f, { u0: 0, u1: Math.hypot(b[0] - a[0], b[1] - a[1]), y0: FOOT, top: [[0, y + 0.12], [Math.hypot(b[0] - a[0], b[1] - a[1]), y + 0.12]], look, holes: m.level > 0.5 && pts[i][2] ? pts[i][2].map((q) => win(...q, TRIM, leaves)) : [] }); } };

function wings(m) {
  const some = m.level > 0.5, fine = m.level > 1, wide = { split: [0.245, 0.52, 0.775] }, D = 5.45, pane = (u, w = 1.2, y0 = 6.1, y1 = 7.3) => [u - w / 2, u + w / 2, y0, y1], french = (u, w = 1.4, y1 = 7.35) => [u - w / 2, u + w / 2, 5.3, y1, leaves];
  // the garden room at the front's north end, wide glazed doors in its gable over the deck (P1462)
  const G = new Frame(-2499.991, -4793.179, 0.86942, 0.49408), g = (u, o) => { const [x, , z] = G.at(u, o, 0); return [x, z]; };
  wing(m, { a: g(2.72, 0), b: g(2.95, -11), h: 2.85, R: 10.13, s: 0.8, sides: [[pane(5.5, 1.6)], []], ends: [[[-1.8, 1.9, D, 7.52, wide, { deep: 0.08, frame: 0.12 }]], null] });
  if (fine) for (const u of [0.32, 4.88]) { const [x, , z] = G.at(u, 0.09, 0); m.box(G, u - 0.08, u + 0.08, 0, 0.1, 7.3, 7.42, STEEL, { under: true }); m.mesh.lathe({ x, z, sides: 10, rings: [[0.13, 7.36], [0.12, 7.44], [0.05, 7.5], [0.001, 7.51]], ...STEEL }); }
  wing(m, { a: at(-2.95, -7.2), b: at(-3.4, -13.1), h: 2.5, R: 10.96, s: 0.73, sides: [[], []], ends: [[], [pane(0, 1.0, 8.6, 9.6)]] });
  // the taller range behind, and the three gables that look over the pool
  wing(m, { a: at(-7.9, -7.2), b: at(-9.7, -25), h: 2.65, R: 10.93, s: 0.7, sides: [[pane(9, 1.0), pane(13.5, 1.0)], [french(2.3), pane(9.4, 1.5), pane(12.2, 1.5)]], ends: [[pane(0, 1.2, 8.1, 9.3)], []] });
  wing(m, { look: OAT, a: at(-18.1, -8.2), b: at(-9, -9.1), h: 2.85, R: 10.41, s: 0.7, sides: [[pane(3, 1.5), pane(6.3, 1.5)], [pane(3.2, 1.5)]], ends: [[[-1.8, 1.8, 5.3, 7.5, wide]], null] });
  wing(m, { a: at(-17.7, -21.5), b: at(-9.9, -21.5), h: 2.2, R: 10.76, s: 0.77, sides: [[pane(2, 1.2)], [pane(2, 1.2)]], ends: [[[-1.4, 1.4, 5.3, 7.5, wide]], null] });
  // the long low room by the pool: a shallow slope up from its wall to a flat roof
  { const e = new Frame(-2480, -4833.4, -11.6, 12), l = 16.6, K = [2.2, 5.6, 7.9, 10.2, 12.5]; m.wall(e, { u0: 4.6, u1: l, o: -0.2, y0: FOOT, top: [[4.6, 7.72], [l, 7.72]], look: LIME, holes: some ? K.slice(1).map((u) => win(u - 0.8 + 0.6, u + 0.8 + 0.6, 5.3, 7.4, TRIM, { split: [0.5] }, { deep: 0.12 })) : [] });
    m.flat(e, [[4, 0.05, 7.68], [l, 0.05, 7.68], [l, -6.3, 9.38], [4, -6.3, 9.38]], [0, 0.3, 1], { ...NEWER, whole: true }); m.flat(e, [[4, -6.3, 9.38], [l, -6.3, 9.38], [l, -7.6, 8.95], [4, -7.6, 8.95]], [0, -0.3, 1], { ...NEWER, whole: true }); m.flat(e, [[4, -7.6, 8.95], [l, -7.6, 8.95], [l, -12.2, 8.95], [4, -12.2, 8.95]], [0, 0, 1], FELT);
    m.flat(e, [[4, 0.05, 7.58], [l, 0.05, 7.58], [l, 0.05, 7.68], [4, 0.05, 7.68]], [0, 1, 0], BLACK); const c = e.across(l, 0, 1), s = c.t[0] * -e.n[0] + c.t[1] * -e.n[1] > 0 ? 1 : -1; m.flat(c, [[0.2 * s, 0, FOOT], [12.2 * s, 0, FOOT], [12.2 * s, 0, 8.95], [7.6 * s, 0, 8.95], [6.3 * s, 0, 9.36], [0.2 * s, 0, 7.72]], [0, 1, 0], LIME);
    const i = e.back(0, -12.2); m.wall(i, { u0: -l, u1: -4, y0: 7.6, top: [[-l, 8.95], [-4, 8.95]], look: LIME }); if (some) for (const u of [7, 10, 13]) { m.box(e, u - 0.6, u + 0.6, -10.6, -9.4, 8.95, 9.12, CREAM); m.flat(e, [[u - 0.52, -10.52, 9.13], [u + 0.52, -10.52, 9.13], [u + 0.52, -9.48, 9.13], [u - 0.52, -9.48, 9.13]], [0, 0, 1], gloss(0x7f97a6, 'grey')); } }
  // the white house at its corner, two storeys, a door up on a balcony (P1461)
  { const f = wing(m, { a: at(-11.4, -38.2), b: at(0.45, -36.8), h: 2.5, R: 11.69, s: 0.82, sides: [[], [[4.1, 4.95, 7.45, 9.3, leaves], [6.6, 7.4, 7.6, 9.3, leaves], french(2.2), pane(8.6)]], ends: [[pane(0, 1.4, 5.6, 7.3), pane(0, 1.4, 8.2, 9.5)], []] }).back(11.93, 0), T = 8.3;
    if (some) { m.box(f, 3.9, 6.4, 2.5, 3.6, 7.25, 7.42, TRIM, { under: true }); m.box(f, 3.9, 6.4, 3.54, 3.6, T, T + 0.07, TRIM, { under: true, back: true }); for (const u of [3.93, 6.37]) { m.box(f, u - 0.03, u + 0.03, 3.54, 3.6, FOOT, T, TRIM, { back: true }); m.box(f, u - 0.03, u + 0.03, 2.5, 3.6, T, T + 0.07, TRIM, { under: true, back: true }); } if (fine) for (let u = 4.05; u < 6.3; u += 0.12) m.box(f, u - 0.02, u + 0.02, 3.55, 3.59, 7.42, T, TRIM, { back: true }); } }
  // the long entrance range, and the porch across it whose arch is trimmed in blue
  wing(m, { a: at(-0.4, -35.6), b: at(27.25, -35.75), h: 3.65, R: 9.68, s: 0.563, sides: [[pane(19.2), pane(22.4), pane(25.3)], [pane(1.8), french(4.4), pane(6.8), pane(18.8), pane(20.4), pane(22)]], ends: [null, [pane(-1.3, 0.8), pane(1.3, 0.8)]] });
  { const a = at(13.25, -42), f = wing(m, { a, b: at(13.41, -30.1), h: 2.75, R: 9.62, s: 0.84, sides: [[], []], ends: [null, [french(0, 1.6)]], tiles: LEAD }), g = f.across(0, 0, -1), n = fine ? 12 : 4, r = 1.55, spring = 6.55, arc = Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * (1 - i / n); return [Math.cos(t) * r, spring + Math.sin(t) * 1.25]; }), low = 9.62 - 2.75 * 0.84, roof = (u) => 9.62 - Math.abs(u) * 0.84;
    for (const s of [-1, 1]) m.flat(g, [[s * 2.75, 0, FOOT], [s * r, 0, FOOT], [s * r, 0, roof(r)], [s * 2.75, 0, low]], [0, 1, 0], LIME); for (let i = 0; i < n; i++) { const [p, q] = [arc[i], arc[i + 1]]; m.flat(g, [[p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], 0, roof(q[0])], [p[0], 0, roof(p[0])]], [0, 1, 0], LIME); m.flat(g, [[p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], -1.6, q[1]], [p[0], -1.6, p[1]]], [0, 0, -1], SHADE); }
    m.wall(g, { u0: -2.7, u1: 2.7, o: -1.6, y0: FOOT, top: [[-2.7, 7.9], [2.7, 7.9]], look: DARK, holes: some ? [win(-0.9, 0.9, 5.3, 7.5, TRIM, leaves)] : [] }); for (const s of [-1, 1]) m.flat(g, [[s * r, 0, FOOT], [s * r, -1.6, FOOT], [s * r, -1.6, spring], [s * r, 0, spring]], [-s, 0, 0], SHADE);
    if (some) for (const e of [-1, 1]) { const o = 2.95; m.flat(g, [[0, 0.03, 9.66], [e * o, 0.03, roof(o) + 0.04], [e * o, 0.03, roof(o) - 0.2], [0, 0.03, 9.42]], [0, 1, 0], TRIM); } }
  // the flat roofs between them, over the kitchens
  const low = [[-6.6, -13], [-1.2, -12.6], [-2.2, -15.1], [2.1, -15.6], [1.7, -19.1], [-2.1, -18.7], [-2.7, -23.2], [-2.2, -26.2], [2.8, -25.4], [3.6, -32.2], [-2, -33]]; lid(m, low, 7.82); rim(m, [...low.slice(1, -1)].reverse().map((p, i) => (i === 4 ? [...p, [[1.4, 2.6, 5.3, 7.3]]] : p)), 7.7, LIME); m.flat(M, [[-9.5, -13, 7.82], [-6.6, -13, 7.82], [-2, -33, 7.82], [-9.5, -25, 7.82]], [0, 0, 1], FELT);
  // the bedroom wing south of the court, white, its doors to a strip of terrace (P1463)
  wing(m, { a: at(24.19, -24.6), b: at(24.36, -0.9), h: 3.9, R: 9.67, s: 0.571, look: SHADE, cover: SLATE, sides: [[french(3.6), pane(6.2, 1), french(10.6), pane(13.2, 1), french(17), pane(19.4, 1)], [[2.4, 3.6, 5.3, 7.3, leaves], pane(5.4, 1.0), [7.2, 8.5, 5.3, 7.3, leaves], [10.4, 11.8, 5.3, 7.3, leaves], [13.0, 14.2, 5.3, 7.3, leaves], [14.7, 15.3, 5.3, 7.3, one], [16.3, 17.4, 6.0, 7.3], [18.6, 19.8, 5.3, 7.3, leaves], pane(21.6, 1.0)]], ends: [[pane(0, 1.2)], []] });
  // the flagstaff, over the roofs
  if (some) { m.mesh.bar(M.at(-0.88, -9.98, 7), M.at(-0.88, -9.98, 14.45), 0.04, CREAM, fine ? 8 : 4); const N = gloss(0x1f3568, 'blue'); for (const s of [1, -1]) m.flat(M, [[-0.86, -9.98, 14.3], [-1.75, -9.7, 13.75], [-1.7, -9.62, 13.0], [-0.86, -9.96, 13.25]], [s * 0.6, s, 0], N); }
  deck(m, G);
}
// The deck before the garden room: white panels between pale blue posts, two rails, loungers, and steps down to the path
function deck(m, G) {
  const y = 5.5, o = 2.3, a = 0.7, b = 7.3, some = m.level > 0.5, fine = m.level > 1, box = (...q) => m.box(G, ...q, { under: true, back: true });
  m.box(G, a, b, 0.02, o, y - 0.1, y, OAK, { under: true }); m.box(G, a, b, o - 0.06, o - 0.02, 4.1, y - 0.02, CREAM, { back: false }); m.flat(G.across(a, 0, -1), [[0.02, 0, 4.1], [o, 0, 4.1], [o, 0, y], [0.02, 0, y]].map(([u, , v]) => [u * (Math.sign((G.across(a, 0, -1).t[0] * G.n[0] + G.across(a, 0, -1).t[1] * G.n[1])) || 1), 0, v]), [0, 1, 0], CREAM); if (!some) return;
  for (const u of [a + 0.06, 1.72, 2.82, 4.5, 6.1, b - 0.06]) box(u - 0.06, u + 0.06, o - 0.04, o + 0.06, 3.9, y + 0.62, TRIM); for (const h of [0.14, 0.36, 0.56]) box(a, b, o - 0.02, o + 0.03, y + h - 0.045, y + h + 0.045, TRIM);
  for (let i = 0; i < 5; i++) box(a - 0.32 * (i + 1), a - 0.32 * i, o - 1.6, o - 0.1, y - 0.24 - i * 0.24, y - 0.18 - i * 0.24, TRIM); for (const e of [o - 1.65, o - 0.05]) for (const h of [0, 0.62]) m.mesh.bar(G.at(a, e, y + h - 0.05), G.at(a - 1.7, e, y + h - 1.33), 0.05, TRIM, 4); for (const e of [o - 1.65, o - 0.05]) box(a - 1.74, a - 1.64, e - 0.05, e + 0.05, 3.8, y - 0.62, TRIM);
  if (fine) for (const u of [1.4, 2.35, 5.6]) { const c = of('render', 0x8c8272); box(u - 0.3, u + 0.3, 0.55, 1.75, y + 0.28, y + 0.34, c); const p = (v, h) => [u - 0.3 + 0.6 * v, 0.55 - h * 0.5, y + 0.33 + h * 0.62]; m.flat(G, [p(0, 0), p(1, 0), p(1, 1), p(0, 1)], [0, 1, 1], c); m.flat(G, [p(0, 0), p(1, 0), p(1, 1), p(0, 1)], [0, -1, -1], c); for (const v of [-0.27, 0.27]) for (const w of [0.65, 1.65]) box(u + v - 0.02, u + v + 0.02, w - 0.02, w + 0.02, y, y + 0.28, c); }
}

// The land before the front, from the survey: every 2 m along u from 12 and out along o from 2
const LAND = [[5.2, 4.8, 4.7, 4.3, 3.9, 3.8, 3.8, 3.8, 3.7, 3.7, 3.7, 3.7], [5.1, 4.9, 4.7, 4.5, 4.0, 3.8, 3.8, 3.8, 3.8, 3.8, 3.8, 3.7], [5.2, 5.2, 4.8, 4.4, 4.3, 4.0, 3.8, 3.8, 3.8, 3.8, 3.7, 3.7], [5.1, 5.1, 4.6, 4.5, 4.5, 4.5, 4.2, 3.9, 3.8, 3.8, 3.8, 3.8], [5.0, 5.0, 4.7, 4.6, 4.6, 4.7, 4.8, 4.3, 4.0, 3.8, 3.8, 3.8], [5.1, 5.1, 4.7, 4.6, 4.5, 4.7, 4.8, 4.6, 4.5, 4.1, 3.9, 3.8], [5.0, 5.0, 4.7, 4.7, 4.6, 4.6, 4.4, 4.3, 4.3, 4.2, 4.1, 4.0], [4.9, 4.9, 4.8, 4.7, 4.7, 4.6, 4.5, 4.4, 4.4, 4.5, 4.2, 4.0], [5.0, 4.8, 4.8, 4.8, 4.7, 4.6, 4.5, 4.3, 4.2, 4.2, 4.0, 4.0], [4.8, 4.8, 4.8, 4.7, 4.7, 4.6, 4.4, 4.3, 4.2, 4.1, 4.1, 4.1]];
const land = (u, o) => { const a = Math.max(0, Math.min(8.999, (u - 12) / 2)), b = Math.max(0, Math.min(10.999, (o - 2) / 2)), i = Math.floor(a), j = Math.floor(b), p = a - i, q = b - j; return (LAND[i][j] * (1 - p) + LAND[i + 1][j] * p) * (1 - q) + (LAND[i][j + 1] * (1 - p) + LAND[i + 1][j + 1] * p) * q; };
// Low growth all over a bed: a dark cushion with leaves standing out of it. ring: its edge as [u, o]; tones: its leaves; bloom: flowers over them, and how many
function carpet(m, ring, { high, tones, under, thick = 1, long = 0.16, bloom = null, much = 0, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, inside = (u, o) => { let on = false, d = 1e9; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [c, e] = ring[j]; if (b > o !== e > o && u < ((c - a) * (o - b)) / (e - b) + a) on = !on; const t = Math.max(0, Math.min(1, ((u - a) * (c - a) + (o - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2))); d = Math.min(d, Math.hypot(u - a - t * (c - a), o - b - t * (e - b))); } return on ? d : -d; };
  const edge = (u, o) => { let best = [u, o], d = 1e9; ring.forEach(([a, b], i) => { const [c, e] = ring[(i + 1) % ring.length], t = Math.max(0, Math.min(1, ((u - a) * (c - a) + (o - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2))), p = [a + t * (c - a), b + t * (e - b)], k = Math.hypot(u - p[0], o - p[1]); if (k < d) { d = k; best = p; } }); return best; }; // the nearest place on the bed's edge
  const us = ring.map((r) => r[0]), os = ring.map((r) => r[1]), [a, b, c, d] = [Math.min(...us), Math.max(...us), Math.min(...os), Math.max(...os)], step = fine ? 0.5 : m.level > 0.5 ? 1.2 : 2, top = (u, o) => land(u, o) - 0.12 + (high + 0.12) * Math.min(1, Math.max(0, inside(u, o) + 0.1) / 0.55) ** 0.5 * (0.86 + 0.2 * lump(u, o, 1.3)), body = of('render', under);
  for (let u = a - step; u < b + step; u += step) for (let o = c - step; o < d + step; o += step) if (inside(u + step / 2, o + step / 2) > -step * 0.35) for (const t of [[[u, o], [u + step, o], [u + step, o + step]], [[u, o], [u + step, o + step], [u, o + step]]]) m.flat(M, t.map(([p, q]) => { const [v, w] = inside(p, q) > 0 ? [p, q] : edge(p, q); return [v, w, top(v, w)]; }), [0, 0, 1], body);
  if (!fine) return; const n = Math.round((b - a) * (d - c) * (near ? 430 : 260) * thick), looks = tones.map((h) => of('render', h)), heads = (bloom ?? []).map((h) => of('render', h)), k = near ? 1 : 1.25;
  for (let i = 0; i < n; i++) { const u = a + (b - a) * chance(i * 1.31 + seed), o = c + (d - c) * chance(i * 2.17 + seed + 5); if (inside(u, o) < 0.02) continue; const y = top(u, o) - 0.03, t = chance(i * 3.3 + seed) * 6.283, flower = heads.length && chance(i * 7.9) < much, w = (flower ? 0.032 : 0.013) * k * (0.8 + 0.6 * chance(i * 5.1)), l = (flower ? 0.05 : long) * (0.7 + 0.6 * chance(i * 4.3)) * (fine ? 1 : 1.3), lean = 0.35 + 0.8 * chance(i * 6.7), look = flower ? heads[i % heads.length] : looks[i % looks.length];
    const p = M.at(u, o, y + (flower ? 0.08 + 0.05 * chance(i * 8.1) : 0)), dx = Math.cos(t), dz = Math.sin(t), v = [p[0] + dx * l * lean, p[1] + l * (flower ? 0.25 : 1), p[2] + dz * l * lean]; m.mesh.blade([[p[0] - dz * w, p[1], p[2] + dx * w], [p[0] + dz * w, p[1], p[2] - dx * w], v], [dx * 0.3, 0.9, dz * 0.3], look, flower ? [1, 1, 1] : [0.5, 0.5, 1.1]); }
}
const YELLOW = [[22.8, 19.8], [22.7, 18.1], [23.1, 15.1], [23.8, 11.4], [24.2, 9.6], [28.0, 10.2], [28.3, 15], [27.6, 20.4], [26, 21.4], [24.7, 21.8], [23.6, 21.0]], PINK = [[16.5, 11.6], [18.0, 15.1], [19.2, 16.6], [20.4, 17.2], [22.0, 17.0], [22.5, 12.6], [22.3, 9], [20.5, 7.6], [18.2, 8.6]];
// The palms: [u, o, foot, height of the head, size, how the stem leans]
const PALMS = [[25.3, 19.8, 4.35, 7.0, 1.95, 0], [6.4, 5.2, 4.7, 10.8, 1.2, -0.1], [6.45, 5.2, 4.7, 9.8, 1.6, -0.85], [6.4, 5.3, 4.7, 9.95, 1.65, 1.0], [6.5, 5.1, 4.7, 9.5, 1.5, 0.3], [6.35, 5.4, 4.7, 7.5, 1.35, 0], [19.6, 5.4, 4.8, 9.9, 1.6, 0.75], [19.5, 5.4, 4.8, 9.6, 1.6, -0.6], [19.55, 5.5, 4.8, 9.3, 1.3, 0.2], [19.5, 5.4, 4.8, 7.3, 1.9, 0.1], [20.8, 5.6, 4.8, 6.3, 1.4, 0], [-2.6, 7.6, 4.4, 8.0, 1.75, 0]];
// The field gate that the hotel's sign hangs on (P497): five bars and a long brace, grey with weather, between two square posts
function gate(m) {
  const W = of('concrete', 0x8b7f68), a = 21.4, b = 24.5, o = 27.1, y = 3.8, box = (...q) => m.box(M, ...q, W, { under: true, back: true }); for (const [u, h] of [[a - 0.1, 1.62], [b + 0.12, 1.45]]) box(u - 0.09, u + 0.09, o - 0.09, o + 0.09, y - 0.3, y + h);
  for (const u of [a + 0.06, b - 0.06]) box(u - 0.045, u + 0.045, o - 0.04, o + 0.04, y + 0.16, y + 1.34); for (const h of [0.22, 0.43, 0.65, 0.9, 1.2]) box(a + 0.03, b - 0.03, o - 0.018, o + 0.018, y + h, y + h + 0.085);
  for (const s of [1, -1]) m.flat(M, [[a + 0.05, o + 0.05, y + 1.34], [b - 0.05, o + 0.05, y + 0.27], [b - 0.05, o + 0.05, y + 0.17], [a + 0.05, o + 0.05, y + 1.23]], [0, s, 0], W);
  if (m.level > 1) { const w = 22.3, v = y + 1.02, N = gloss(0x17233f, 'blue'); m.box(M, w, w + 0.36, o + 0.055, o + 0.07, v, v + 0.24, N, { under: true, back: true }); m.box(M, w, w + 0.075, o + 0.065, o + 0.074, v, v + 0.24, CREAM, { under: true });
    lettering(m, M, 'hotel entrance', { mid: w + 0.21, o: o + 0.073, y: v + 0.125, high: 0.024, wide: 0.17, look: CREAM }); m.flat(M, [[w + 0.15, o + 0.073, v + 0.058], [w + 0.25, o + 0.073, v + 0.058], [w + 0.25, o + 0.073, v + 0.066], [w + 0.15, o + 0.073, v + 0.066]], [0, 1, 0], CREAM); m.flat(M, [[w + 0.245, o + 0.073, v + 0.045], [w + 0.275, o + 0.073, v + 0.062], [w + 0.245, o + 0.073, v + 0.079]], [0, 1, 0], CREAM); }
}
function garden(m) {
  const fine = m.level > 1, BARK = of('concrete', 0x7d6f5e), heads = [];
  carpet(m, YELLOW, { high: 0.5, tones: [0xa9a23a, 0xbcb04a, 0x8f9430, 0xc9bf62, 0x7c8428], under: 0x5c5c20, long: 0.17, thick: 1.7, seed: 3 });
  carpet(m, PINK, { high: 0.42, tones: [0x5f6d38, 0x4e5d30, 0x707a42], under: 0x39402a, long: 0.12, bloom: [0xd68fd6, 0xc47bc9, 0xe6b4e2], much: 0.7, seed: 9 });
  if (m.level > 0) for (const [u, o, y0, y1, s, lean] of PALMS) { const n = fine ? 5 : m.level > 0.5 ? 2 : 1; for (let i = 0; i < n; i++) { const c = (t) => [u + lean * t ** 5, o, y0 - 0.2 + (y1 - y0 + 0.2) * t]; m.mesh.bar(M.at(...c(i / n)), M.at(...c((i + 1) / n + 0.02)), (s > 1.9 && u > 25 ? 0.115 : 0.085) - 0.02 * (i / n), BARK, fine ? 8 : 4); } heads.push([s, ...at(u + lean, o), y1]); }
  for (const [s, x, z, y] of heads) if (fine) plant(m.mesh, [[s > 1.92 ? 'darkcrown' : 'saltcrown', x, z, y, s, x * 3, 0]], m.level, true), s > 1.92 && plant(m.mesh, [['crown', x, z, y + 0.08, s * 0.95, x * 5, 0]], m.level, true); else m.mesh.lathe({ x, z, sides: 5, rings: [[0.1, y - s * 0.6], [s * 0.7, y - s * 0.1], [s * 0.55, y + s * 0.35], [0.01, y + s * 0.6]], ...of('render', 0x5f6c3a) });
  const hedge = (line) => clippedHedge(m.mesh, line.map(([u, o, y]) => [...at(u, o), y]), { high: 2.05, wide: 1.9, tint: [0x33502a, 0x2a4523, 0x42622f, 0x263d20], under: 0x16240f, leaf: 0.85, coat: fine ? 1.35 : 0.7 }, m.level); hedge([[24.1, 13.4, 4.55], [30.2, 14.4, 4.45]]); hedge([[30.2, 14.4, 4.45], [29.6, 23.4, 4.1]]);
  if (m.level > 0.5) { gate(m); const top = [4.55, 4.5, 4.5, 4.55, 4.62, 4.7], line = [[-5.5, 8.1], [-3.3, 7.95], [-1, 7.75], [0.8, 7.55], [1.9, 7.35], [2.5, 7.1]]; for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], [p, q] = [top[i - 1] + 0.06, top[i] + 0.06], w = 0.4; m.flat(M, [[a[0], a[1] - w, p], [b[0], b[1] - w, q], [b[0], b[1] + w, q], [a[0], a[1] + w, p]], [0, 0, 1], PALE); m.flat(M, [[a[0], a[1] + w, p - 0.25], [b[0], b[1] + w, q - 0.25], [b[0], b[1] + w, q], [a[0], a[1] + w, p]], [0, 1, 0], PALE); } }
  if (m.level > 2) { const tones = [0xa8916f, 0x94805f, 0xb8a585].map(lin); [[2.2, 7.6, 4.62, 0.7], [2.9, 7.45, 4.6, 0.55], [3.5, 7.5, 4.55, 0.45], [7.6, 5.9, 4.75, 0.4]].forEach(([u, o, y, l], i) => boulder(m, M, u, o, y, [l, l * 0.7, l * 0.45], i * 1.3, i + 2, { tones }));
    for (let i = 0; i < 34; i++) { const right = i < 24, l = 0.2 + 0.32 * chance(i * 3.7), row = i % 2; boulder(m, M, right ? 25.15 + (i >> 1) * 0.27 + row * 0.13 : 20.6 - ((i - 24) >> 1) * 0.3, (right ? 27.35 : 27.6) - row * 0.12 + 0.15 * chance(i), 3.78 + row * 0.24, [l, l * 0.75, l * 0.6], i * 1.9, i + 40, { tones }); } }
  const rows = own.gardens.hellbay ?? []; if (fine) plant(m.mesh, rows, m.level); else if (m.level > 0) plant(m.mesh, rows.filter(([k, , , , t]) => t >= 1.3 && k !== 'cordyline').map(([, x, z, y, t, a, ...q]) => ['bush', x, z, y, Math.max(t, 1.1), a, ...q]), 0.5);
}

// The two houses by the lane, east of the hotel (P1461, P1463; the front of the first over the hedge in P1462 and P497).
function buff(m) {
  const f = new Frame(-2449.38, -4804.481, 0.83017, 0.55752), l = 11.89, [x, , z] = f.at(l / 2, -3.2, 0), base = 6.0, y = (v) => v - base, sash = (u, v, w, h, more) => ({ u, y: y(v), w, h, style: { split: [], vent: [0.5] }, make: 'sash', paint: CREAM, deep: 0.1, sill: false, ajar: false, ...more });
  cottage(m, { at: [x, z], along: f.t, l, w: 6.3, base, foot: 4.9, eave: y(11.42), ridge: y(13.62), wall: OAT, cover: lichened(0.05), verge: 'white', eaves: 0.16, tiles: GOLD, spout: BLACK, pipes: [],
    front: [sash(2.0, 10.0, 0.95, 1.25), sash(5.2, 10.0, 0.95, 1.25), sash(8.4, 10.0, 0.95, 1.25), sash(10.57, 10.0, 0.95, 1.25), sash(2.0, 6.9, 1.05, 1.35), sash(8.4, 6.9, 1.05, 1.35), sash(10.57, 6.9, 1.05, 1.35), { u: 5.2, y: 0.05, w: 0.95, h: 2.05, door: 'half', paint: TRIM, sill: false }],
    back: [sash(5.25, 10.35, 0.5, 0.5, { style: one }), sash(6.9, 10.35, 0.5, 0.5, { style: one }), sash(1.6, 7.0, 0.9, 1.1)], right: [sash(1.62, 10.2, 0.6, 0.75)], left: [sash(3.2, 7.2, 0.9, 1.1)], chimneys: [],
    more: (k, g) => { stack(k, g, 0.02, 0, 0.75, 12.9, 14.22, 0.62, of('render', 0xb39b6c)); stack(k, g, l - 0.3, 0, 0.9, 12.9, 14.35, 0.62, OAT); k.box(g, 0, l, 3.15, 3.19, 11.1, 11.3, TRIM, { under: true });
      if (k.level > 0) { const b = g.back(l, 0), p = 4.3, q = 10.8, o = 5.6; k.wall(b, { u0: p, u1: q, o, y0: 4.9, top: [[p, 8.3], [q, 8.3]], look: OAT, holes: k.level > 0.5 ? [win(5.1, 6.0, 6.8, 7.9, CREAM), win(8.6, 9.5, 5.9, 7.95, CREAM, one)] : [] }); for (const [u, way] of [[p, -1], [q, 1]]) { const e = b.across(u, 0, way), s = Math.sign(e.t[0] * b.n[0] + e.t[1] * b.n[1]); k.flat(e, [[s * 3.1, 0, 4.9], [s * o, 0, 4.9], [s * o, 0, 8.3], [s * 3.1, 0, 9.95]], [0, 1, 0], OAT); }
        k.flat(b, [[p - 0.1, 3.1, 10.05], [q + 0.1, 3.1, 10.05], [q + 0.1, o + 0.2, 8.32], [p - 0.1, o + 0.2, 8.32]], [0, 0.6, 1], { ...SLATE, whole: true }); k.flat(b, [[p - 0.1, o + 0.2, 8.2], [q + 0.1, o + 0.2, 8.2], [q + 0.1, o + 0.2, 8.32], [p - 0.1, o + 0.2, 8.32]], [0, 1, 0], BLACK); } } });
}
function gablets(m) {
  const f = new Frame(-2430.566, -4785.814, -0.36667, -0.93035), l = 13.55, half = 2.95, [x, , z] = f.at(l / 2, -half, 0), base = 6.8, y = (v) => v - base, w = (u, v, a, h, more) => ({ u, y: y(v), w: a, h, style: two, make: 'casement', paint: CREAM, deep: 0.1, sill: false, ajar: false, ...more });
  cottage(m, { at: [x, z], along: f.t, l, w: half * 2, base, foot: 5.7, eave: y(12.05), ridge: y(14.05), wall: LIME, cover: SLATE, verge: 'white', eaves: 0.18, tiles: GOLD, spout: BLACK, pipes: [0.42, 6.7, 13.38],
    front: [w(5.1, 11.15, 0.85, 0.85), w(8.65, 11.15, 0.85, 0.85), w(12.35, 10.4, 0.48, 0.9, { style: one }), w(5.1, 8.05, 0.95, 1.15), w(2.0, 8.05, 0.95, 1.15), { u: 11.2, y: 0.55, w: 0.85, h: 2.05, door: 'stable', paint: gloss(0x7fa9bd), sill: false }], back: [w(3, 9.9, 0.9, 1.1), w(7, 9.9, 0.9, 1.1), w(10.6, 9.9, 0.9, 1.1), w(3, 7.4, 1, 1.2), w(10.6, 7.4, 1, 1.2)], left: [w(half, 7.9, 0.9, 1.1)], right: [], chimneys: [],
    more: (k, g) => { stack(k, g, 0.5, 0, 0.95, 13.3, 14.55, 0.6, OAT); stack(k, g, l - 0.45, 0, 0.85, 13.3, 14.65, 0.6, OAT); if (k.level > 0) for (const c of [5.15, 8.7]) { const h = 1.0, a = half + 0.02, top = 13.3, foot = 12.0, into = (top - 12.05) / (2 / half) + 0.3; k.flat(g, [[c - h, a, foot], [c + h, a, foot], [c, a, top]], [0, 1, 0], LIME);
      for (const s of [-1, 1]) { const e = c + s * (h + 0.12), v = foot - 0.14; k.flat(g, [[c, a + 0.12, top + 0.1], [c, a - into, top + 0.1], [e, a - 0.1, v + 0.1], [e, a + 0.12, v + 0.1]], [s * 1.2, 0, 1], SLATE); k.flat(g, [[c, a + 0.12, top + 0.1], [e, a + 0.12, v + 0.1], [e, a + 0.12, v - 0.06], [c, a + 0.12, top - 0.06]], [0, 1, 0], CREAM); } } } });
}

const by = (build) => (mesh, level) => build(new Maker(mesh, level));
export const HELL_BAY = { 232374294: by((m) => { front(m); wings(m); garden(m); }), 232374342: by(buff), 232374341: by(gablets) };
