// Below the Coastguard Cottages, St Agnes: the big stone house with its glazed room and arched garden door (w234962223), the long stone house with a white glass room (w234962227) and the small shed between the hedges (w234963310).
// Read from P716, P629 and P1635, solved together with the laser survey. Heights are metres over mean sea level. The gables' stones are the photographs' own (agneslowertown.gen.js), the other walls are laid like them.
// Each building has its own frame: u along its south gable from the west, o out of it, so each ridge runs along o. H: the big house. S: the shed. G: the long house. K: the glass room's west gable, u from the north. A: the arched wall between H and S.
// P1635 is the oldest, from before the glass room, which the other two show and which stands here.
// Judged: every wall that faces north or east, the big house's flat-roofed back room, the windows of its west side, the window under the long house's lintel (a hedge hides it), all rooms. Left out: a bump on the map's outline east of the long house, for which the survey has no roof.
import { block, chance, glazing, gutter, pipe, ridge } from '../kit.js';
import { blunt, hewn, oldwall, stump } from '../hewn.js';
import { Frame, Maker, lin } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { LAYER } from '../textures.js';
import { ARCH, DWARF, GABLE, LONG, SHED, SHED_MORE } from './agneslowertown.gen.js';
import { gloss, grow, of } from './garrisongate.js';

const H = new Frame(-2073.193, 1940.64, 0.5408, -0.8412), G = new Frame(-2096.184, 1927.694, 0.9296, -0.3685), S = new Frame(-2063.044, 1936.278, 0.5418, -0.8405), K = new Frame(-2101.551, 1924.753, 0.3777, 0.9259);
const shift = (f, u, o) => { const [x, , z] = f.at(u, o, 0); return new Frame(x, z, ...f.t); }, A = (() => { const [a, , b] = H.at(7.75, 0.15, 0), [c, , d] = H.at(9.16, 1.2, 0); return new Frame(a, b, c - a, d - b); })();
const hues = (l) => l.map(lin), WHITE = gloss(0xeceeec), BROWN = gloss(0x33201b, 'brown'), BLACK = of('concrete', 0x2b2b2c), LEAD = of('concrete', 0x8d979f), CEMENT = of('concrete', 0x9c988b), SILL = of('concrete', 0x8f8d85), GREY = gloss(0xa9adae, 'grey'), DARK = of('concrete', 0x34332f);
const BIG = { tones: hues([0x716a60, 0x7c756a, 0x68635b, 0x857c6f, 0x6f6257, 0x8b8377]), mortar: of('concrete', 0x857f72), pale: 0.2, moss: 0.08 }, WARM = { tones: hues([0x8c8270, 0x968b78, 0x80776a, 0xa09580, 0x877a66]), mortar: of('concrete', 0x978c78), pale: 0.25, moss: 0.05 };
const box = (m, f, ...q) => (m.level > 2 ? block(m, f, ...q, { c: 0.008, back: true }) : m.box(f, ...q, { under: true, back: true })), cm = (v) => v / 100, up = (v) => 20 + v / 100;

// Stones read one by one, on a wall whose face is at o nothing of f.
function read(m, f, rows, { outlines = [], top = null, pale = 0.2, orange = 0, moss = 0.06, seed = 1, tint = null }) {
  if (m.level < 2) return; const put = (line, c, i, grown) => hewn(m, f, line, { color: lin(c) }, { seed: seed + i * 1.37, pale: pale * 2 * chance(i * 4.3 + seed), orange, moss, grow: grown, cap: top && ((u) => top(u) - 0.01), tint });
  rows.forEach(([a, b, c, d, k], i) => put(blunt(cm(a), cm(b), up(c), up(d), seed + i * 2.1), k, i, 0.006)); outlines.forEach(([k, ...p], i) => { const line = []; for (let j = 0; j < p.length; j += 2) line.push([cm(p[j]), up(p[j + 1])]); put(line, k, i + 900, 0.015); });
}
// Two slopes of slates on a house whose ridge runs along o of its own frame, from o0 (the back) to o1. west, east: [u, y] where each slope ends. dark: what its edges are made of.
function slates(m, f, { o0, o1, mid, top, west, east, slate, growth, grown, gauge, wide = 0.27, tiles, seed = 1, edge = DARK, more = {} }) {
  const r = f.across(0, 0, -1); // its u is this frame's o, its o this frame's -u
  for (const [i, [u, y]] of [west, east].entries()) { const s = i ? -1 : 1, foot = [-u, y];
    slated(m, r, { left: () => o0, right: () => o1, top: [-mid, top], foot, wide, gauge, slate, growth, grown: grown[i] ?? grown, seed: seed + i * 9, ...more });
    if (m.level > 0.5) m.flat(r, [[o0, -mid, top - 0.05], [o1, -mid, top - 0.05], [o1, foot[0], y - 0.05], [o0, foot[0], y - 0.05]], [0, -s, -1], DARK);
    m.flat(r, [[o0, foot[0], y - 0.05], [o1, foot[0], y - 0.05], [o1, foot[0], y + 0.03], [o0, foot[0], y + 0.03]], [0, s, 0], DARK);
    for (const [o, w] of [[o0, -1], [o1, 1]]) m.flat(r, [[o, -mid, top - 0.05], [o, foot[0], y - 0.05], [o, foot[0], y + 0.03], [o, -mid, top + 0.03]], [w, 0, 0], edge); }
  if (tiles) ridge(m, r, o0, o1, -mid, top + 0.075, (top - west[1]) / (mid - west[0]), tiles.look ?? tiles, { r: 0.11, long: tiles.long ?? 0.4 });
}
// A board, a strip of lead or a bed of mortar up a gable's two edges: from `under` below the slates to `over` above them, o0 to o1. ends: [[u, y], [mid, top], [u, y]].
function verge(m, f, ends, o0, o1, under, over, look) {
  for (let i = 1; i < 3; i++) { const [a, p] = ends[i - 1], [b, q] = ends[i], s = i > 1 ? 1 : -1;
    for (const [o, w] of [[o1, 1], [o0, -1]]) m.flat(f, [[a, o, p - under], [b, o, q - under], [b, o, q + over], [a, o, p + over]], [0, w, 0], look); for (const [h, w] of [[over, 1], [-under, -1]]) m.flat(f, [[a, o0, p + h], [b, o0, q + h], [b, o1, q + h], [a, o1, p + h]], [0.5 * s * w, 0, w], look); }
}
const flank = (m, f, u, way, o0, o1, y0, y1, how, holes = []) => { const g = f.across(u, 0, way), s = -way, [a, b] = [s * o0, s * o1].sort((p, q) => p - q); oldwall(m, g, { u0: a, u1: b, y0, top: [[a, y1], [b, y1]], holes: holes.map((h) => ({ ...h, u0: Math.min(s * h.o0, s * h.o1), u1: Math.max(s * h.o0, s * h.o1) })) }, how); return [g, s]; };
const spout = (m, f, u0, u1, o, y, look) => { if (m.level > 2) gutter(m, f, u0, u1, o, y, look); else if (m.level > 0.5) m.box(f, u0, u1, o, o + 0.11, y - 0.06, y + 0.01, look, { under: true }); };
const rod = (m, f, points, look = WHITE, r = 0.034) => { if (m.level > 0.5) for (let i = 1; i < points.length; i++) m.mesh.bar(f.at(...points[i - 1]), f.at(...points[i]), r, look, m.level > 2 ? 10 : 4); };

// ---- The big stone house
const HM = 4.302, HT = 27.476, HF = 0.608, HO = 0.123, HB = -8.987, hRoof = (u) => HT - Math.abs(u - HM) * HF, FOOT = 21.9, HW = [0.137, 8.467];
const light = (o0, o1, y0, y1, more) => ({ o0, o1, y0, y1, style: { split: [0.5] }, make: 'casement', paint: BROWN, frame: 0.07, deep: 0.2, sill: false, ajar: false, ...more });
function big(m) {
  const f = shift(H, 0, HO), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, top = (u) => hRoof(u) - 0.05, line = [[HW[0], top(HW[0])], [HM, top(HM)], [HW[1], top(HW[1])]];
  const win = { u0: 4.97, u1: 6.75, y0: 23.66, y1: 24.64, style: { split: [0.31, 0.64] }, make: 'casement', paint: BROWN, frame: 0.07, deep: 0.22, sill: false, ajar: false };
  m.wall(f, { u0: HW[0], u1: HW[1], y0: FOOT, top: line, holes: [win], look: fine ? BIG.mortar : { layer: LAYER.rubble, color: BIG.tones[0] } });
  read(m, f, GABLE, { top, seed: 3, moss: 0.05, tint: (u, y) => ({ orange: 0.5 * Math.max(0, 1 - Math.hypot(u - 4.15, (y - 27.15) * 1.3) / 0.9), pale: 0.12 * Math.max(0, 1 - (hRoof(u) - y) / 0.5) }) });
  if (some) { box(m, f, 4.9, 6.98, -0.2, 0.05, 23.5, 23.63, SILL); m.flat(f, [[6.748, 0.004, 23.63], [6.748, -0.21, 23.63], [6.748, -0.21, 24.64], [6.748, 0.004, 24.64]], [-1, 0, 0], of('render', 0x9b958b)); }
  flank(m, H, HW[0], -1, HB, HO, FOOT + 0.2, hRoof(HW[0]) - 0.03, { ...WARM, seed: 11 }, [light(-7.3, -5.6, 23.75, 24.68), light(-3.4, -1.6, 23.75, 24.68)]); flank(m, H, HW[1], 1, HB, HO, FOOT, hRoof(HW[1]) - 0.03, { ...BIG, seed: 12 });
  const back = H.back(0, HB); oldwall(m, back, { u0: -HW[1], u1: -HW[0], y0: FOOT + 0.4, top: line.map(([u, y]) => [-u, y]).reverse() }, { ...BIG, seed: 13 });
  const eaves = [[HW[0] - 0.17, hRoof(HW[0] - 0.17)], [HW[1] + 0.17, hRoof(HW[1] + 0.17)]];
  slates(m, H, { o0: HB - 0.06, o1: HO + 0.06, mid: HM, top: HT, west: eaves[0], east: eaves[1], slate: [0x666b76, 0x6e737e, 0x5e636e, 0x757a84, 0x696c74], growth: [0x77786f, 0x857b62], grown: lichen({ ridge: 0.1, all: 0.07, seed: 4 }), gauge: 0.255, tiles: { look: of('concrete', 0x41444d), long: 0.46 }, seed: 21 });
  verge(m, H, [eaves[0], [HM, HT], eaves[1]], HO, HO + 0.075, 0.11, 0.055, LEAD); verge(m, H, [eaves[0], [HM, HT], eaves[1]], HB - 0.075, HB, 0.1, 0.06, of('concrete', 0x6f8c82));
  if (near) for (let i = 0; i < 26; i++) { const o = HO - 2.6 * chance(i * 3.3) ** 1.2, s = chance(i * 7.1) < 0.6 ? -1 : 1, d = 0.02 + 0.09 * chance(i * 5.9), e = 0.03 + 0.05 * chance(i * 2.3), y = HT + 0.092 - d * 0.62; m.flat(H, Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * 6.283, q = d + Math.cos(a) * e * 0.5; return [HM + s * Math.max(0, q), o + Math.sin(a) * e * (0.8 + 0.5 * chance(i + k)), y - (q - d) * 0.62]; }), [s * 0.5, 0, 1], of('concrete', [0xb07a35, 0xa06a2c, 0xbb8f4a][i % 3])); }
  // the stack, a worn lump of rubble on the ridge, its foot dressed in lead, one clay pot
  stump(m, H, { u0: HM - 0.34, u1: HM + 0.34, o0: -2.85, o1: -2.17, y0: 27.0, y1: 27.98 }, { courses: [0.2, 0.36, 0.53, 0.7, 0.84], tones: hues([0x8d7a5c, 0x7d7263, 0x9a8460, 0x857663]), moss: 0.1, pale: 0.3, ragged: 0.045, seed: 5 });
  if (some) { for (const s of [-1, 1]) m.flat(H, [[HM, -2.05, HT + 0.045], [HM, -2.97, HT + 0.045], [HM + s * 0.5, -2.97, HT + 0.045 - 0.5 * HF], [HM + s * 0.5, -2.05, HT + 0.045 - 0.5 * HF]], [s, 0, 2], LEAD); const [x, , z] = H.at(HM, -2.51, 0); m.mesh.lathe({ x, z, sides: near ? 18 : 8, rings: [[0.13, 27.94], [0.12, 28.0], [0.105, 28.16], [0.125, 28.18], [0.12, 28.21], [0.09, 28.2], [0.085, 28.0]], ...of('concrete', 0x7d5140) }); rod(m, H, [[HM, HO + 0.03, HT], [HM, HO + 0.03, HT + 0.42]], of('concrete', 0x5b5e60), 0.009); }
  for (const [g, a, b, o, look] of [[H.across(0, 0, -1), HB, HO, -eaves[0][0], GREY], [H.across(0, 0, 1), -HO, 3.2, eaves[1][0], GREY]]) spout(m, g, a, b, o - 0.02, eaves[0][1] - 0.02, look);
  // the low porch wing on its east side, its ridge across the house's; the flat-roofed room behind, which the survey alone shows
  const PE = 9.6, pr = (o) => 25.75 - Math.abs(o + 4.85) * 0.42, end = H.across(PE, 0, 1); for (const [o, g, s] of [[-3.4, H, 1], [-6.3, H.back(0, 0), -1]]) { const q = [s * 8.4, s * PE].sort((a, b) => a - b); oldwall(m, shift(g, 0, s * o), { u0: q[0], u1: q[1], y0: FOOT, top: q.map((u) => [u, pr(o) - 0.04]) }, { ...BIG, seed: 15 + s }); }
  oldwall(m, end, { u0: 3.4, u1: 6.3, y0: FOOT, top: [[3.4, pr(-3.4) - 0.04], [4.85, 25.7], [6.3, pr(-6.3) - 0.04]] }, { ...BIG, seed: 17 });
  for (const [o, s] of [[-3.24, 1], [-6.46, -1]]) { slated(m, H, { left: () => 7.1, right: () => PE + 0.05, top: [-4.85, 25.75], foot: [o, pr(o)], gauge: 0.22, slate: [0x62666e, 0x6b6f77, 0x5a5e66], growth: [0x77786f], grown: lichen({ ridge: 0.1, all: 0.1 }), seed: 31 + s }); m.flat(H, [[7.1, -4.85, 25.7], [PE + 0.05, -4.85, 25.7], [PE + 0.05, o, pr(o) - 0.05], [7.1, o, pr(o) - 0.05]], [0, -s, -1], DARK); m.flat(H, [[8.4, o, pr(o) - 0.05], [PE + 0.05, o, pr(o) - 0.05], [PE + 0.05, o, pr(o) + 0.03], [8.4, o, pr(o) + 0.03]], [0, s, 0], DARK); }
  verge(m, end, [[3.24, pr(-3.24)], [4.85, 25.75], [6.46, pr(-6.46)]], 0, 0.07, 0.07, 0.045, CEMENT); ridge(m, H, 7.4, PE + 0.05, -4.85, 25.825, 0.42, of('concrete', 0x50535b), { r: 0.1, long: 0.4 }); spout(m, H, 8.5, PE + 0.05, -3.26, pr(-3.24) - 0.01, GREY);
  const R = [2.3, 6.8, -13.4], low = fine ? 24.95 : 25.02; flank(m, H, R[0], -1, R[2], HB + 0.05, FOOT + 0.6, low, { ...WARM, seed: 18 }, [light(-12.2, -10.9, 23.7, 24.55)]); flank(m, H, R[1], 1, R[2], HB + 0.05, FOOT + 0.6, low, { ...BIG, seed: 19 }); oldwall(m, H.back(0, R[2]), { u0: -R[1], u1: -R[0], y0: FOOT + 0.6, top: [[-R[1], low], [-R[0], low]] }, { ...BIG, seed: 20 });
  box(m, H, R[0] - 0.06, R[1] + 0.06, R[2] - 0.06, HB + 0.02, low - 0.02, low + (fine ? 0.08 : 0.02), of('concrete', 0x6d6e6b));
}
// Its glazed room on the south gable: dark red frames on a low stone wall under a felt roof gone ochre with lichen.
function sun(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, a = 0.75, b = 4.43, O = 1.4, y = 23.05, head = m.level > 1 ? 24.36 : 24.43, ledge = m.level > 1 ? 22.92 : 23.04, roof = (o) => 24.78 - ((o - HO) * 0.4) / (1.5 - HO), f = shift(H, 0, O), STONE = { ...WARM, seed: 23 };
  m.wall(f, { u0: a, u1: b, y0: FOOT, top: [[a, ledge], [b, ledge]], look: fine ? WARM.mortar : { layer: LAYER.rubble, color: WARM.tones[0] } }); read(m, f, DWARF, { top: () => 22.93, seed: 7, pale: 0.25 });
  glazing(m, H, O, { u0: a, u1: b, y0: y, top: [[a, head], [b, head]], at: [1.5, 2.25, 3.0, 3.73], look: BROWN, w: 0.07, seed: 92 });
  for (const [u, way] of [[a, -1], [b, 1]]) { const s = -way, g = H.across(u, 0, way), [p, q] = [s * HO, s * O].sort((c, d) => c - d); oldwall(m, g, { u0: p, u1: q, y0: FOOT, top: [[p, ledge], [q, ledge]] }, STONE); glazing(m, g, 0, { u0: p, u1: q, y0: y, top: [[p, roof(s * p) - (fine ? 0.07 : 0)], [q, roof(s * q) - (fine ? 0.07 : 0)]], at: [(p + q) / 2], look: BROWN, w: 0.07, seed: 94 }); }
  box(m, H, a - 0.05, b + 0.05, HO, O + 0.07, 22.92, 23.03, SILL); box(m, H, a - 0.02, b + 0.02, O - 0.05, O + 0.05, head - 0.02, 24.42, BROWN);
  // the roof: a boarded edge, felt in three strips, each patch of lichen its own shade
  const o1 = 1.5, n = near ? 46 : fine ? 12 : 1, k = near ? 18 : fine ? 5 : 1, U = [a - 0.07, b + 0.07], tone = (u, o) => { const w = 0.5 + 0.26 * Math.sin(u * 3.1 + o * 2.2) + 0.24 * Math.sin(u * 7.7 - o * 5.1 + 2), c = [0x94794c, 0x9d8456, 0x857457, 0x807a70, 0xa58a58].map(lin), i = Math.floor(Math.min(0.999, Math.max(0, w * 0.75 + 0.35 * (chance(u * 31.7 + o * 17.3) - 0.3))) * 5); return c[i]; };
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const u0 = U[0] + ((U[1] - U[0]) * i) / n, u1 = U[0] + ((U[1] - U[0]) * (i + 1)) / n, p = HO + ((o1 - HO) * j) / k, q = HO + ((o1 - HO) * (j + 1)) / k; m.flat(H, [[u0, p, roof(p)], [u1, p, roof(p)], [u1, q, roof(q)], [u0, q, roof(q)]], [0, 0.3, 1], { layer: LAYER.concrete, color: near ? tone((u0 + u1) / 2, (p + q) / 2) : lin(0x857a62) }); }
  for (const [u, w] of [[U[0], -1], [U[1], 1]]) m.flat(H, [[u, HO, roof(HO) - 0.09], [u, o1, roof(o1) - 0.09], [u, o1, roof(o1)], [u, HO, roof(HO)]], [w, 0, 0], of('concrete', 0x6b655c)); m.flat(H, [[U[0], o1, roof(o1) - 0.07], [U[1], o1, roof(o1) - 0.07], [U[1], o1, roof(o1)], [U[0], o1, roof(o1)]], [0, 1, 0], of('concrete', 0x77705f)); m.flat(H, [[U[0], HO, roof(HO) - 0.09], [U[1], HO, roof(HO) - 0.09], [U[1], o1, roof(o1) - 0.09], [U[0], o1, roof(o1) - 0.09]], [0, 0, -1], DARK);
  if (fine) { for (const u of [1.98, 3.2]) box(m, H, u - 0.02, u + 0.02, HO, o1, roof(HO) - 0.5, roof(HO) - 0.49, DARK); m.flat(H, [[U[0], HO + 0.008, 24.76], [U[1], HO + 0.008, 24.76], [U[1], HO + 0.008, 24.86], [U[0], HO + 0.008, 24.86]], [0, 1, 0], LEAD); box(m, H, U[0], U[1], HO - 0.01, HO + 0.03, 24.855, 24.885, CEMENT); }
  spout(m, H, U[0] - 0.02, U[1] + 0.03, o1, roof(o1) - 0.04, GREY); rod(m, H, [[b + 0.02, O + 0.13, 24.32], [b + 0.02, O + 0.08, 24.2], [b + 0.02, O + 0.08, 23.06], [b + 0.3, O + 0.04, 22.9]]);
}
// The wall from its corner to the shed, with a white door under an arch, and a cable over it.
function arch(m) {
  const L = 1.757, D = 0.38, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, a = 0.33, b = 1.28, c = (a + b) / 2, r = (b - a) / 2, n = near ? 14 : 4, curve = (u) => 24.05 + 0.2 * Math.sqrt(Math.max(0, 1 - ((u - c) / r) ** 2)), P = [[-0.05, 24.42], [0.5, 24.5], [0.9, 24.66], [1.3, 24.68], [1.55, 24.5], [L, 24.15]], top = (u) => { for (let i = 1; i < P.length; i++) if (u <= P[i][0]) { const [p, q] = P[i - 1], [s, t] = P[i]; return q + ((t - q) * (u - p)) / (s - p); } return P.at(-1)[1]; };
  const look = fine ? WARM.mortar : { layer: LAYER.rubble, color: WARM.tones[0] }, us = [0, ...Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n), 1.55, L], foot = (u) => (u >= a - 1e-6 && u <= b + 1e-6 ? curve(u) : FOOT);
  for (let i = 1; i < us.length; i++) { const [u, v] = [us[i - 1], us[i]], mid = (u + v) / 2, [p, q] = mid > a && mid < b ? [foot(u), foot(v)] : [FOOT, FOOT]; for (const [o, w] of [[0, 1], [-D, -1]]) m.flat(A, [[u, o, p], [v, o, q], [v, o, top(v)], [u, o, top(u)]], [0, w, 0], o ? { layer: LAYER.rubble, color: WARM.tones[2] } : look); m.flat(A, [[u, 0, top(u)], [v, 0, top(v)], [v, -D, top(v)], [u, -D, top(u)]], [0, 0, 1], of('concrete', 0x7f7a66)); if (mid > a && mid < b) m.flat(A, [[u, 0, p], [v, 0, q], [v, -D, q], [u, -D, p]], [0, 0, -1], CEMENT); }
  for (const [u, s] of [[a, 1], [b, -1]]) m.flat(A, [[u, 0, FOOT], [u, -D, FOOT], [u, -D, 24.05], [u, 0, 24.05]], [s, 0, 0], of('concrete', 0x716b60));
  read(m, A, ARCH, { top, seed: 9, pale: 0.3, moss: 0.12 });
  // the door, set back, planked, its top cut to the arch
  const O = -0.24, leaf = Array.from({ length: n + 1 }, (_, i) => { const u = a + ((b - a) * i) / n; return [u, O, curve(u)]; }); m.flat(A, [[a, O, 22.0], [b, O, 22.0], ...leaf.reverse()], [0, 1, 0], WHITE); m.flat(A, [[a, O - 0.04, 22.0], [b, O - 0.04, 22.0], ...leaf.map(([u, , y]) => [u, O - 0.04, y])], [0, -1, 0], WHITE); if (!fine) return;
  for (const u of [0.455, 0.6, 0.745, 0.89, 1.035, 1.18]) box(m, A, u - 0.004, u + 0.004, O - 0.01, O + 0.0025, 22.3, curve(u) - 0.01, of('concrete', u < 0.5 ? 0x8c8f8d : 0xc9cbc8)); box(m, A, 1.17, 1.23, O, O + 0.035, 23.3, 23.36, BLACK); box(m, A, a, b, -D, 0.03, 22.0, 22.27, SILL);
  for (let i = 0; i < (near ? 22 : 8); i++) { const k = near ? 22 : 8, t = (j) => Math.PI * (1 - j / k), at = (j, e) => [c + Math.cos(t(j)) * (r + e), 24.05 + Math.sin(t(j)) * (0.2 + e)], [p, q, s, v] = [at(i, 0), at(i + 1, 0), at(i + 1, 0.085), at(i, 0.085)]; m.flat(A, [p, q, s, v].map(([u, y]) => [u, 0.02, y]), [0, 1, 0], of('concrete', [0xa39c8b, 0xaaa392][i % 2])); m.flat(A, [[...v.slice(0, 1), 0.02, v[1]], [s[0], 0.02, s[1]], [s[0], 0, s[1]], [v[0], 0, v[1]]], [0, 0, 1], CEMENT); m.flat(A, [[p[0], 0.02, p[1]], [q[0], 0.02, q[1]], [q[0], -0.02, q[1]], [p[0], -0.02, p[1]]], [0, 0, -1], CEMENT); }
  rod(m, A, [[0.45, 0.02, 24.87], [0.8, 0.0, 24.76], [1.2, 0.0, 24.72], [1.5, 0.05, 24.6], [L + 0.2, 0.1, 24.02]], WHITE, 0.009);
}

// ---- The small shed
const SM = 2.053, ST = 25.217, SF = 0.633, SO = -0.054, SB = -4.985, sRoof = (u) => ST - Math.abs(u - SM) * SF;
function shed(m) {
  const f = shift(S, 0, SO), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, W = [0.0, 4.13], top = (u) => sRoof(u) + (fine ? -0.05 : 0.045), line = [[W[0], top(W[0])], [SM, top(SM)], [W[1], top(W[1])]], DIM = { tones: hues([0x6d6960, 0x77736a, 0x625f57, 0x7f7a6f, 0x6a6a62]), mortar: of('concrete', 0x49463f), pale: 0.22, moss: 0.3 }, F = 21.6;
  m.wall(f, { u0: W[0], u1: W[1], y0: F, top: line, look: fine ? DIM.mortar : { layer: LAYER.rubble, color: DIM.tones[0] } }); read(m, f, SHED_MORE, { outlines: SHED, top, seed: 13, pale: 0.22, moss: 0.18, tint: (u, y) => ({ pale: 0.25 * Math.max(0, 1 - (sRoof(u) - y) / 0.45), moss: 0.3 * Math.max(0, (23.2 - y) / 1.3) }) });
  const slit = { o0: -2.4, o1: -1.5, y0: 22.98, y1: 23.72, style: 'one', make: 'casement', paint: WHITE, frame: 0.05, deep: 0.14, sill: false, ajar: false }, [g] = flank(m, S, W[0], -1, SB, SO, F, top(W[0]), { tones: hues([0x8d8677, 0x979081, 0x827b6d, 0xa19a8a]), mortar: of('concrete', 0x8a8273), pale: 0.3, moss: 0.05, seed: 33 }, [slit]);
  if (fine) { for (const q of [[-2.4, -2.34, 22.98, 23.72], [-1.56, -1.5, 22.98, 23.72], [-2.4, -1.5, 23.66, 23.72]]) box(m, g, q[0], q[1], -0.14, -0.05, q[2], q[3], BROWN); box(m, g, -2.46, -1.44, -0.14, 0.05, 22.88, 22.975, of('concrete', 0x5b5d60)); }
  flank(m, S, W[1], 1, SB, SO, F, top(W[1]), { ...DIM, seed: 34 }); oldwall(m, S.back(0, SB), { u0: -W[1], u1: -W[0], y0: F, top: line.map(([u, y]) => [-u, y]).reverse() }, { ...DIM, seed: 35 });
  const eaves = [[W[0] - 0.13, sRoof(W[0] - 0.13)], [W[1] + 0.13, sRoof(W[1] + 0.13)]], BED = of('concrete', 0xa19e95);
  slates(m, S, { o0: SB - 0.04, o1: SO + 0.05, mid: SM, top: ST, west: eaves[0], east: eaves[1], slate: [0x64646c, 0x6b6b72, 0x5d5d66, 0x716f74], growth: [0x7a786c], grown: lichen({ ridge: 0.15, all: 0.06 }), gauge: 0.225, wide: 0.3, seed: 41, edge: BED });
  // mortar up the verges and along the ridge in place of tiles, trowelled by hand
  const bed = (o0, o1) => { for (const s of [-1, 1]) { const e = s < 0 ? eaves[0][0] : eaves[1][0], k = near ? 14 : 1, w = (i) => (near ? 0.025 * (chance(i * 3.7 + o0 + s) - 0.5) : 0), h = 0.05; for (let i = 0; i < k; i++) { const [p, q] = [i, i + 1].map((j) => SM + ((e - SM) * j) / k), Y = (u) => sRoof(u) + h, [a0, a1] = o0 < -3 ? [[o0, o0], [o1 + w(i), o1 + w(i + 1)]] : [[o0 + w(i), o0 + w(i + 1)], [o1, o1]], c = of('concrete', [0xa5a299, 0x9b988f, 0xaba89f][Math.floor(3 * chance(i + o0))]); m.flat(S, [[p, a0[0], Y(p)], [q, a0[1], Y(q)], [q, a1[1], Y(q)], [p, a1[0], Y(p)]], [s * 0.6, 0, 1], c); for (const [a, t] of [[a0, -1], [a1, 1]]) m.flat(S, [[p, a[0], Y(p) - 0.1], [q, a[1], Y(q) - 0.1], [q, a[1], Y(q)], [p, a[0], Y(p)]], [0, t, 0], c); } } };
  bed(SO - 0.19, SO + 0.07); bed(SB - 0.05, SB + 0.2); if (fine) ridge(m, S.across(0, 0, -1), SB - 0.05, SO + 0.07, -SM, ST + 0.085, SF, BED, { r: 0.12, long: 1.2 }); else m.box(S, SM - 0.12, SM + 0.12, SB, SO, ST - 0.06, ST + 0.06, BED);
  spout(m, S.across(0, 0, -1), SB, SO + 0.05, -eaves[0][0] - 0.02, eaves[0][1] - 0.01, WHITE); spout(m, S.across(0, 0, 1), -SO - 0.05, -SB, eaves[1][0] - 0.02, eaves[1][1] - 0.01, WHITE);
  const o = SO + 0.06; rod(m, S, [[-0.16, SO - 0.02, 23.88], [-0.13, o, 23.76], [1.7, o, 22.93]], WHITE, 0.03); rod(m, S, [[4.3, SO - 0.02, 23.86], [4.27, o + 0.02, 23.8], [1.78, o + 0.02, 22.98]], WHITE, 0.034); rod(m, S, [[1.75, o + 0.03, 23.2], [1.72, o + 0.03, 21.9]], WHITE, 0.046);
}

// ---- The long house, and the glass room on its west side
const GW = 4.425, GM = 2.2125, GT = 27.512, GF = 0.648, GO = 0.295, GS = -9.826, GN = -12.804, NT = 27.288, gRoof = (u) => GT - Math.abs(u - GM) * GF;
function long(m) {
  const f = shift(G, 0, GO), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, top = (u) => gRoof(u) - 0.05, line = [[0, top(0)], [GM, top(GM)], [GW, top(GW)]], F = 23.0, TAN = { tones: hues([0x7f786b, 0x8a8273, 0x746e63, 0x958b79, 0x887a63, 0x6e6b64]), mortar: of('concrete', 0x8a8170), pale: 0.25, moss: 0.06 };
  const win = { u0: 1.3, u1: 3.26, y0: 24.72, y1: 25.78, style: { split: [0.5], grid: [2, 2] }, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.16, sill: false, ajar: false };
  m.wall(f, { u0: 0, u1: GW, y0: F, top: line, holes: [win], look: fine ? TAN.mortar : { layer: LAYER.rubble, color: TAN.tones[0] } }); read(m, f, LONG, { top, seed: 17, pale: 0.25, orange: 0.1, moss: 0.05 });
  if (some) { box(m, f, 1.2, 3.36, -0.16, 0.02, 25.78, 26.0, of('concrete', 0xa9a497)); box(m, f, 1.22, 3.34, -0.16, 0.05, 24.64, 24.72, SILL); box(m, f, 2.04, 2.3, -0.1, 0.3, 26.46, 26.68, of('ashlar', 0x8d8677)); }
  const door = { o0: -9.72, o1: -8.92, y0: 23.72, y1: 25.68, style: 'door', leaf: 'half', panes: [1, 1], paint: WHITE, frame: WHITE, deep: 0.12, sill: false, step: false }, eave = top(0);
  const [w] = flank(m, G, 0, -1, GS, GO, F, eave, { ...TAN, seed: 51 }, [door]), [e] = flank(m, G, GW, 1, GS, GO, F, eave, { ...TAN, seed: 52 }); const ne = NT - GM * GF - 0.05, back = G.back(0, GN);
  flank(m, G, 0, -1, GN, GS, F, ne, { ...TAN, seed: 53 }); flank(m, G, GW, 1, GN, GS, F, ne, { ...TAN, seed: 54 }); oldwall(m, back, { u0: -GW, u1: 0, y0: F, top: [[-GW, ne], [-GM, NT - 0.05], [0, ne]] }, { ...TAN, seed: 55 }); oldwall(m, G.back(0, GS), { u0: -GW, u1: 0, y0: ne, top: line.map(([u, y]) => [-u, y]).reverse() }, { ...TAN, seed: 56 });
  if (fine) for (const [g, s] of [[w, 1], [e, -1]]) for (const [a, b, y] of [[GS, GO, eave], [GN, GS, ne]]) box(m, g, Math.min(s * a, s * b), Math.max(s * a, s * b), -0.01, 0.02, y - 0.16, y, of('concrete', 0x45464a)); // a dark board under the eaves
  const SL = { slate: [0x4b4f58, 0x52565f, 0x454952, 0x585b62], growth: [0x8a7440, 0x7a6d4c, 0x96804a], gauge: 0.2, wide: 0.26 }, rust = (p, q, much) => (u, v) => 0.05 + much * Math.exp(-(((u - p) / q) ** 2)) * (0.45 + 0.35 * Math.sin(u * 2.3 + v * 1.9)), e1 = [[-0.14, gRoof(-0.14)], [GW + 0.14, gRoof(GW + 0.14)]];
  slates(m, G, { o0: GS - 0.05, o1: GO + 0.06, mid: GM, top: GT, west: e1[0], east: e1[1], grown: [rust(1.9, 1.5, 0.75), rust(1.9, 1.5, 0.75)], tiles: { look: of('concrete', 0x565960), long: 0.45 }, seed: 61, ...SL });
  slates(m, G, { o0: GN - 0.06, o1: GS, mid: GM, top: NT, west: [-0.14, e1[0][1] - 0.224], east: [GW + 0.14, e1[1][1] - 0.224], grown: [lichen({ ridge: 0.6, all: 0.1, seed: 2 }), lichen({ ridge: 0.6, all: 0.1, seed: 5 })], tiles: { look: of('concrete', 0x857a58), long: 0.45 }, seed: 71, ...SL });
  for (const [o0, o1, y] of [[GO, GO + 0.075, 0], [GS - 0.07, GS, 0], [GN - 0.075, GN, -0.224]]) verge(m, G, [[-0.15, gRoof(-0.15) + y], [GM, GT + y], [GW + 0.15, gRoof(GW + 0.15) + y]], o0, o1, 0.15, 0.045, BLACK);
  if (fine) for (const [o, u, d] of [[-0.25, 3.4, 0.24], [-0.55, 3.75, 0.24], [-0.4, 3.07, 0.24]]) m.flat(G, [[u, o - 0.13, gRoof(u) + 0.045], [u, o + 0.13, gRoof(u) + 0.045], [u + d * 0.8, o + 0.13, gRoof(u + d * 0.8) + 0.05], [u + d * 0.8, o - 0.13, gRoof(u + d * 0.8) + 0.05]], [0.6, 0, 1], of('concrete', 0x9fa3a8)); // three newer slates
  if (some) for (const [g, u0, u1] of [[G.across(0, 0, 1), 9.85, 10.4], [G.across(0, 0, -1), -11.5, -10.95]]) { const s = g.n[0] * G.t[0] > 0 ? 1 : -1; m.skylight(g, { u0, u1, mid: s * GM, ridge: NT, o: s > 0 ? GW : 0, y: NT - GM * GF, from: 0.34, to: 0.66 }); }
  spout(m, w, GN, GO, 0.12, e1[0][1] - 0.03, WHITE); if (some) { const q = [-GO, -GN]; box(m, e, q[0], q[1], 0.02, 0.135, eave - 0.1, eave + 0.02, WHITE); }
}
const KW = 4.294, KM = 2.147, KT = 27.173, KF = 0.6055, KG = 3.6, kRoof = (u) => KT - Math.abs(u - KM) * KF;
function glassroom(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, y = 24.1, F = 23.0, W = of('render', 0xe3e3de), tie = 25.82, posts = [0.72, 1.36, 2.147, 2.934, 3.574], depth = 3.75;
  for (const [g, u0, u1] of [[K, 0, KW], [K.across(KW, 0, 1), 0, depth], [K.across(0, 0, -1), -depth, 0]]) { const gable = g === K, h = gable ? tie : 25.8; m.wall(g, { u0, u1, y0: F, top: [[u0, y], [u1, y]], look: W });
    glazing(m, g, 0, { u0, u1, y0: y, top: [[u0, h], [u1, h]], at: gable ? posts : [0.72, 1.36, 2.0, 2.64, 3.25].map((p) => (u1 > 0 ? p : -p)).sort((a, b) => a - b), look: WHITE, w: 0.13, seed: 97 }); if (some) box(m, g, u0, u1, -0.05, 0.05, h - 0.02, h + 0.12, WHITE); }
  glazing(m, K, 0, { u0: 0.12, u1: KW - 0.12, y0: tie + 0.13, top: [[0.12, kRoof(0.12) - 0.04], [KM, KT - 0.05], [KW - 0.12, kRoof(0.12) - 0.04]], at: [0.72, 1.36, KM, 2.934, 3.574], look: WHITE, w: 0.07, seed: 97 }); if (fine) { box(m, K, 1.42, 2.1, -0.02, 0.035, y - 0.9, y + 0.04, WHITE); box(m, K, 1.48, 1.52, 0.035, 0.07, 24.7, 24.86, GREY); } // the door's lower panel
  // glass, its bars, then slates that run up into the long house's roof
  for (const s of [-1, 1]) { const g = K.across(0, 0, 1), e = KM + s * (KM + 0.14), P = (d, x, h = 0) => [d, x, kRoof(x) + h], sky = { layer: LAYER.glasshouse, color: lin(0x9fb9c6) }, r = (x) => Math.max(KG, 3.858 + (KT - Math.abs(x - KM) * KF - 26.08) / GF + 0.12), v = (w) => KM + (s * w) / Math.hypot(1, KF);
    for (let i = 0, d = [-0.08, 0.65, 1.25, 1.87, 2.48, 3.1, KG]; i < 6; i++) { if (near || fine) m.flat(g, [P(d[i], KM, 0.01), P(d[i + 1], KM, 0.01), P(d[i + 1], e, 0.01), P(d[i], e, 0.01)], [0, s * 0.5, 1], sky); }
    if (!fine) m.flat(g, [P(-0.08, KM), P(KG, KM), P(KG, e), P(-0.08, e)], [0, s * 0.5, 1], sky); m.flat(g, [P(-0.08, KM, -0.06), P(KG, KM, -0.06), P(KG, e, -0.06), P(-0.08, e, -0.06)], [0, -s * 0.5, -1], W);
    if (some) for (const d of [-0.05, 0.65, 1.25, 1.87, 2.48, 3.1, KG - 0.03]) { const h = 0.035; for (const [a, w] of [[d - 0.03, -1], [d + 0.03, 1]]) m.flat(g, [P(a, KM, -0.05), P(a, e, -0.05), P(a, e, h), P(a, KM, h)], [w, 0, 0], WHITE); m.flat(g, [P(d - 0.03, KM, h), P(d + 0.03, KM, h), P(d + 0.03, e, h), P(d - 0.03, e, h)], [0, s * 0.5, 1], WHITE); }
    slated(m, g, { left: () => KG, right: (w) => r(v(w)), top: [KM, KT], foot: [e, kRoof(e)], gauge: 0.2, wide: 0.26, slate: [0x4b4f58, 0x52565f, 0x454952], growth: [0x7a6d4c], grown: lichen({ ridge: 0, all: 0.04 }), seed: 81 + s });
    const q = K.across(e, 0, s), [a, b] = s > 0 ? [-0.08, depth] : [-depth, 0.08]; if (some) box(m, q, a, b, -0.06, 0.02, kRoof(e) - 0.14, kRoof(e) + 0.03, WHITE); spout(m, q, a, b, 0.02, kRoof(e) - 0.02, WHITE); }
  verge(m, K, [[-0.14, kRoof(-0.14)], [KM, KT], [KW + 0.14, kRoof(KW + 0.14)]], 0, 0.08, 0.13, 0.04, WHITE); if (some) { const g = K.across(0, 0, 1); for (const s of [-1, 1]) m.flat(g, [[-0.08, KM, KT + 0.07], [5.5, KM, KT + 0.07], [5.5, KM + s * 0.13, KT + 0.01], [-0.08, KM + s * 0.13, KT + 0.01]], [0, s * 0.4, 1], WHITE); }
}

// Before the big house: a fence of wide boards at its back corner, a clothes airer, a green table, a rusty post (P716). `floor`: how high the lawn is there.
function yard(m) {
  const fine = m.level > 1, near = m.level > 2, B = [0x6c6a64, 0x77746c, 0x5f5d58, 0x716d66, 0x66635d]; if (m.level < 1) return;
  const f = new Frame(-2083.2, 1936.0, 1.4, -1.9), y = 22.68, L = 2.36; for (let i = 0; i < 5; i++) { const h = y + 0.08 + i * 0.29; box(m, f, 0, L, -0.02, 0.005 + 0.006 * chance(i), h, h + 0.275, of('boards', B[i])); } for (const u of [0.04, 1.2, L - 0.04]) box(m, f, u - 0.045, u + 0.045, -0.1, -0.02, y - 0.1, y + 1.56, of('boards', 0x5a564f)); box(m, f, 0.02, 0.1, 0, 0.05, y - 0.1, y + 1.58, of('boards', 0x5f5b54)); if (!fine) return;
  const metal = of('render', 0x9a9fa1), A = H.at(6.9, 3.1, 22.2), T = 24.0; m.mesh.bar(A, [A[0], T, A[2]], 0.022, metal, 6);
  for (let i = 0; i < 4; i++) { const a = 0.5 + (i * Math.PI) / 2, b = a + Math.PI / 2, e = (t, k) => [A[0] + 1.2 * k * Math.cos(t), T - 0.35 + 0.65 * k, A[2] + 1.2 * k * Math.sin(t)]; m.mesh.bar([A[0], T - 0.35, A[2]], e(a, 1), 0.012, metal, 4); if (near) for (const k of [0.5, 0.75, 0.98]) m.mesh.bar(e(a, k), e(b, k), 0.0035, metal, 3); }
  const g = new Frame(-2060.6, 1941.7, 0.8, -0.6), t = 21.05, GREEN = gloss(0x24503f, 'green'); box(m, g, -0.45, 0.45, -0.35, 0.35, t + 0.66, t + 0.7, GREEN); for (const [u, o] of [[-0.38, -0.28], [0.38, -0.28], [-0.38, 0.28], [0.38, 0.28]]) box(m, g, u - 0.025, u + 0.025, o - 0.025, o + 0.025, t - 0.05, t + 0.66, GREEN);
  const p = [-2058.3, 21.2, 1936.7]; m.mesh.bar(p, [p[0], 21.95, p[2]], 0.035, of('concrete', 0x6a3f2a), 7);
}

const make = (...parts) => (mesh, level, b, Kit = Maker) => { const m = new Kit(mesh, level); for (const p of parts) p(m); };
export const AGNES_LOWER_TOWN = { 234962223: make(big, sun, arch, yard, (m) => grow(m, 'agneslowertown')), 234963310: make(shed), 234962227: make(long, glassroom, (m) => { if (m.level > 1) grow(m, 'agneslonghouse'); }) };
