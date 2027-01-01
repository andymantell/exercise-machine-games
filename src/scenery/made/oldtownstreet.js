// The street by the quay at Old Town, St Mary's, where the road bends inland: two granite cottages in a row (OpenStreetMap 993655855), the older and lower pair on their end (233134933), the last of them Old Town
// Cottage; over the road the tall house with the gabled porch (993655868) and its back wing (993655864), the corner house (233166479) and the small hall, Old Town Barn (347600676).
// Read from P1683, P42 and P238 (the street), P1365 (Old Town Cottage's front), P1366 (the tall house's front), P1651 (the barn's far end and the wall with the post box) and, from far off, P1650 and P536; all solved
// together with the laser survey. Heights are metres over mean sea level. u runs along each front from left to right as seen from before it, o out of it.
// No photograph shows the backs close to: their shapes are the survey's and the map's, and their walls are left plain. Judged besides: what the rooms look like, the downstairs windows of the corner house behind its hedge.
import { block, boulder, carriageLamp, chance, gutter, pipe, ridge, timber } from '../kit.js';
import { clippedHedge } from '../garden.js';
import { lin } from '../looks.js';
import { Frame } from '../parts.js';
import { granite, lichen, slated } from '../recipes.js';
import { OLD_RUBBLE as OLD } from '../kit/walls.js';
import { chimneyPot as pot } from '../kit/chimneys.js';
import { gloss, of } from '../kit/basics.js';
import { grow } from '../kit/planting.js';
import { halfHip, hippedSlope as side } from '../kit/roofs.js';
import { lettering } from '../kit/lettering.js';
import { lineWall } from '../kit/yardwalls.js';

export const R = new Frame(1379.5, -220.93, 0.9177, -0.3973), O = new Frame(1394.76, -227.31, 0.8697, -0.4935), B = new Frame(1405.01, -225.97, 0.5497, 0.8353), C = new Frame(1405.04, -219.75, -0.8347, 0.5508), H = new Frame(1393.59, -213.15, -0.8853, 0.465);
const LAND = new Frame(0, 0, 1, 0), FOOT = 3.3; // in LAND u is the map's x and o its z

const WHITE = gloss(0xf1f2f0), GREYWHITE = gloss(0xdfe1df), BLACK = gloss(0x1b1c1e, 'black'), IRON = gloss(0x232628, 'black'), BROWNWOOD = gloss(0x6b4a30, 'brown'), VARNISH = gloss(0xb9802f, 'varnish'), FASCIA = gloss(0x8d9091, 'grey'), LEAD = of('render', 0xa5a8ab), SILL = of('concrete', 0x77705f), JAMB = of('concrete', 0x8b8172), DARKJAMB = of('concrete', 0x756d60), CREAM = of('render', 0xded3bb), PALE = of('render', 0xd6d3c8), REDPOT = of('concrete', 0x7b3a2e), CEMENT = of('concrete', 0x8b867b), TAR = of('concrete', 0x706d69), RIDGERED = of('concrete', 0x8a4a38), RIDGEGREY = of('concrete', 0x67635c);
const tones = (...l) => l.map(lin), TAN = of('concrete', 0x9a8768), GREYPOINT = of('concrete', 0x857b6a);
// the stone: brown field stones in broad tan pointing (the first cottage), closer and greyer coursed ones (the second), old pale ones (the end pair), squared brown blocks (the tall house)
const BROWN = { ...OLD, tones: tones(0x736659, 0x685d53, 0x80715f, 0x5d544d, 0x7a6a59, 0x675e56, 0x8a7a66, 0x6f6155), size: [0.3, 0.19], big: 0.03, round: 0.3, joint: 0.022, mortar: TAN, look: of('coursed', 0x8c7a62), high: [0.17, 0.34], long: [0.2, 0.6], joint: 0.013, rag: 0.045, split: 0.2, swell: 0.014 };
const GREY = { ...OLD, tones: tones(0x8d8271, 0x82786a, 0x9a8e7a, 0x7a7165, 0x958872, 0x887d6e), mortar: GREYPOINT, look: of('coursed', 0x8b806e), high: [0.19, 0.33], long: [0.26, 0.66], joint: 0.007, rag: 0.03, split: 0.16, swell: 0.008 };
const ANCIENT = { ...OLD, tones: tones(0x8b8276, 0x7e766b, 0x9a9287, 0x84766a, 0x91877a, 0x767067, 0x9d9486, 0x866f63), size: [0.34, 0.18], big: 0.06, mortar: of('concrete', 0x857b69), look: of('coursed', 0x91856f), high: [0.13, 0.34], long: [0.18, 0.7], joint: 0.008, rag: 0.045, split: 0.3, swell: 0.014, vary: 0.22 };
const SQUARED = { ...OLD, tones: tones(0x7c7770, 0x6f6a64, 0x8c867c, 0x645f5a, 0x857664, 0x776c5e, 0x928a7f), mortar: of('concrete', 0x8a8170), look: of('coursed', 0x7b7266), high: [0.2, 0.34], long: [0.24, 0.62], joint: 0.007, rag: 0.026, split: 0.14, swell: 0.012, vary: 0.3, joint: 0.01 };
const DUSK = { ...OLD, tones: tones(0x77736b, 0x6c6962, 0x848077, 0x625f59, 0x7c7468), mortar: of('concrete', 0x6d675c), look: of('coursed', 0x726d64), high: [0.18, 0.3], long: [0.22, 0.6], joint: 0.007, rag: 0.03, split: 0.18, swell: 0.008 };
const FIELD = { ...OLD, tones: tones(0x8d8372, 0x7c7365, 0x9b907d, 0x857a63, 0x736b5f, 0x8e8468), mortar: of('concrete', 0x7d735f), look: of('rubble', 0x857b69), high: [0.16, 0.34], long: [0.2, 0.56], joint: 0.012, rag: 0.05, swell: 0.02 };
const CAPS = [0x8a8270, 0x7c7564, 0x978f7c].map((c) => of('concrete', c));
// slates: new ones, thin and even; the end pair's small old ones, gone brown; the tall house's thick stone-coloured ones with pale cement between
const NEWISH = { thick: 0.014, slate: [0x6a6968, 0x73716f, 0x62615f, 0x787672], growth: [0x77705c, 0x807a66, 0x6c6858, 0x85806e], grown: lichen({ ridge: 0.15, all: 0.1 }) }, WEATHERED = { thick: 0.014, slate: [0x605f58, 0x69675e, 0x565650, 0x706d63], growth: [0x716b55, 0x7a735c, 0x68634f, 0x807860], grown: lichen({ ridge: 0.2, all: 0.18, seed: 3 }), gauge: 0.17, wide: 0.24 };
const THICK = { slate: [0x75706a, 0x827c74, 0x6a6660, 0x8b857c], growth: [0x8f8878, 0x9a9384, 0x837c6c, 0xa39c8c], grown: lichen({ ridge: 0.2, all: 0.25, seed: 5 }), gauge: 0.17, wide: 0.3, thick: 0.026 }, BLUE = { thick: 0.014, slate: [0x4f5356, 0x565a5d, 0x494d50, 0x5b5f61], growth: [0x5f625c, 0x666962, 0x595c57, 0x6c6e66], grown: lichen({ ridge: 0.05, all: 0.05 }) };

// Close to, old rubble whose stones are each their own shape, hardly standing out of broad flush pointing; from further off the same colours in courses.
const FIT = { size: [0.36, 0.19], big: 0.03, joint: 0.016, swell: 0.013, round: 0.1, grain: 0.07, vary: 0.24, stain: null, lichen: { color: lin(0xb5b2a2), much: 0.05 } };
export const rubble = (m, f, wall, how) => (m.level > 2 ? granite(m, f, wall, 'packed', { ...FIT, ...how, high: undefined }) : granite(m, f, wall, 'coursed', how));
const stoneLaid = (m, f, wall, how) => granite(m, f, wall, 'coursed', how);

const sash = (u0, u1, y0, y1, grid = [3, 2], more = {}) => ({ u0, u1, y0, y1, style: { split: [], grid }, make: 'sash', paint: WHITE, frame: 0.075, deep: 0.2, sill: false, ajar: false, ...more });
const box = (m, f, a, b, p, q, y, z, look, c = 0.008) => block(m, f, a, b, p, q, y, z, look, { back: true, c });
const sills = (m, f, holes, look = SILL, out = 0.1, o = 0) => { if (m.level > 0.5) for (const h of holes) box(m, f, h.u0 - 0.1, h.u1 + 0.1, o - 0.05, o + out, h.y0 - 0.09, h.y0, look, 0.012); };

// A plain oblong part under a ridge that runs along it. front, back: [o, y] where each slope crosses its wall; ends: how each gable is made, or null for one that another part hides; over: how far the slates stand out.
export function part(m, f, { a, b, mid, top, front, back, foot = FOOT, how, look, holes = {}, ends = ['wall', 'wall'], slates, over = 0.2, verge = 0.06, cut, walls = [1, 1], spout = BLACK, board = FASCIA, tiles = RIDGEGREY, seed = 1, barge = null, rear = null, gutters = [1, 1] }) {
  const fine = m.level > 1, near = m.level > 2, stone = (g, wall, s) => (how ? (how.size ? rubble : stoneLaid)(m, g, wall, { ...how, seed: seed + s }) : m.wall(g, { ...wall, look })), W = f.across(a, 0, -1), E = f.across(b, 0, 1), D = f.back(0, 0), line = [[back[0], back[1] - 0.06], [mid, top - 0.04], [front[0], front[1] - 0.06]];
  if (walls[0]) stone(f, { u0: a, u1: b, o: front[0], y0: foot, top: [[a, front[1] - 0.06], [b, front[1] - 0.06]], holes: holes.front ?? [] }, 0);
  if (walls[1]) { const w = { u0: -b, u1: -a, o: -back[0], y0: foot, top: [[-b, back[1] - 0.06], [-a, back[1] - 0.06]], holes: holes.back ?? [] }; if (rear) m.wall(D, { ...w, look: rear }); else stone(D, w, 1); }
  if (ends[0]) stone(W, { u0: back[0], u1: front[0], y0: ends[0] === 'top' ? back[1] - 1.5 : foot, top: line, holes: holes.left ?? [] }, 2);
  if (ends[1]) stone(E, { u0: -front[0], u1: -back[0], y0: ends[1] === 'top' ? back[1] - 1.5 : foot, top: line.map(([o, y]) => [-o, y]).reverse(), holes: holes.right ?? [] }, 3);
  for (const [s, end, k] of [[1, front, 0], [-1, back, 1]]) {
    const fall = (top - end[1]) / Math.abs(end[0] - mid), o = end[0] + s * over, y = end[1] - fall * over, run = Math.hypot(o - mid, y - top), l = a - (ends[0] ? verge : 0), r = b + (ends[1] ? verge : 0), at = (v) => top + ((y - top) * v) / run;
    slated(m, f, { left: (v) => (cut?.left ? cut.left(at(v)) : l), right: (v) => (cut?.right ? cut.right(at(v)) : r), top: [mid, top], foot: [o, y], seed: seed + k * 7, ...slates });
    if (m.level < 1 || !gutters[k]) continue; const [p, q] = [cut?.left ? cut.left(y) : l, cut?.right ? cut.right(y) : r];
    m.box(f, p, q, Math.min(o - s * 0.05, o - s * 0.02), Math.max(o - s * 0.05, o - s * 0.02), y - 0.13, y - 0.0, board, { under: true, back: true }); m.flat(f, [[p, end[0], y - 0.16], [q, end[0], y - 0.16], [q, o - s * 0.03, y - 0.16], [p, o - s * 0.03, y - 0.16]], [0, 0, -1], board);
    if (near) { gutter(m, f, p, q, o - s * 0.02, y - 0.01, spout, s); } else if (fine) m.box(f, p, q, Math.min(o, o + s * 0.11), Math.max(o, o + s * 0.11), y - 0.08, y + 0.02, spout, { under: true, back: true });
  }
  if (barge && m.level > 0.5) for (const [g, k, i] of [[W, 1, 0], [E, -1, 1]]) if (ends[i] && barge[i]) for (const [s, end] of [[1, front], [-1, back]]) { const fall = (top - end[1]) / Math.abs(end[0] - mid), o = end[0] + s * over, y = end[1] - fall * over; m.flat(g, [[k * mid, verge, top + 0.03], [k * o, verge, y + 0.03], [k * o, verge, y - 0.16], [k * mid, verge, top - 0.17]], [0, 1, 0], barge[i]); m.flat(g, [[k * mid, 0, top - 0.17], [k * o, 0, y - 0.16], [k * o, verge, y - 0.16], [k * mid, verge, top - 0.17]], [0, 0, -1], barge[i]); }
  if (fine && tiles) ridge(m, f, cut?.left ? cut.left(top) : a - 0.05, cut?.right ? cut.right(top) : b + 0.05, mid, top + 0.07, (top - front[1]) / Math.abs(front[0] - mid), tiles, { r: 0.1 });
}
// A stack of the house's own stone: coursed on its four sides, a band standing out, a head of cement drawn in, and its pots.
function stack(m, f, u0, u1, o0, o1, y0, y1, pots, { how = ANCIENT, band = y1 - 0.45, seed = 1, high = 0.45, cowl = false } = {}) {
  if (m.level < 1) { m.box(f, u0, u1, o0, o1, y0, y1, how.look, { back: true }); return; }
  const h = { ...how, high: [0.15, 0.26], long: [0.18, 0.42] }, top = y1 - 0.14; if (m.level > 1) {
    granite(m, f, { u0, u1, o: o1, y0, top: [[u0, top], [u1, top]] }, 'coursed', { ...h, seed }); granite(m, f.back(0, 0), { u0: -u1, u1: -u0, o: -o0, y0, top: [[-u1, top], [-u0, top]] }, 'coursed', { ...h, seed: seed + 1 });
    granite(m, f.across(u0, 0, -1), { u0: o0, u1: o1, y0, top: [[o0, top], [o1, top]] }, 'coursed', { ...h, seed: seed + 2 }); granite(m, f.across(u1, 0, 1), { u0: -o1, u1: -o0, y0, top: [[-o1, top], [-o0, top]] }, 'coursed', { ...h, seed: seed + 3 });
  } else m.box(f, u0, u1, o0, o1, y0, top, how.look, { back: true });
  if (band) box(m, f, u0 - 0.06, u1 + 0.06, o0 - 0.06, o1 + 0.06, band - 0.05, band + 0.05, CAPS[1], 0.02);
  box(m, f, u0 - 0.04, u1 + 0.04, o0 - 0.04, o1 + 0.04, top - 0.04, top + 0.06, CAPS[0], 0.02); if (m.level > 1) block(m, f, u0 + 0.02, u1 - 0.02, o0 + 0.02, o1 - 0.02, top + 0.04, y1, CEMENT, { back: true, c: 0.05 }); else m.box(f, u0 + 0.05, u1 - 0.05, o0 + 0.05, o1 - 0.05, top + 0.04, y1, CEMENT);
  for (const [u, o, k = high] of pots) { pot(m, f, u, o, y1, k, REDPOT, 0.13); if (cowl && m.level > 1) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: 10, rings: [[0.13, y1 + k], [0.17, y1 + k + 0.03], [0.02, y1 + k + 0.12], [0.001, y1 + k + 0.12]], ...REDPOT }); } }
}
// A telegraph pole with the cap its wires run to.
function pole(m, f, u, o, y0, y1) {
  const wood = of('concrete', 0x6a6256), P = (h) => f.at(u, o, h); m.mesh.bar(P(y0 - 0.2), P((y0 + y1) / 2), 0.135, wood, m.level > 2 ? 14 : 6); m.mesh.bar(P((y0 + y1) / 2), P(y1), 0.115, wood, m.level > 2 ? 14 : 6); if (m.level < 2) return;
  m.mesh.bar(P(y1), P(y1 + 0.03), 0.13, IRON, 12);
  box(m, f, u - 0.11, u + 0.11, o + 0.1, o + 0.2, y1 - 0.45, y1 - 0.15, IRON); box(m, f, u - 0.05, u + 0.05, o + 0.11, o + 0.14, y0 + 1.5, y0 + 1.72, gloss(0xe8e2c0));
}
const slack = (m, a, b, drop, r = 0.012) => { if (m.level > 1) { const n = m.level > 2 ? 14 : 7, at = (t) => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t - (i === 1 ? 4 * drop * t * (1 - t) : 0)); for (let i = 0; i < n; i++) m.mesh.bar(at(i / n), at((i + 1) / n), r, IRON, 4); } };

// ---- the pavement along the row: tar from the walls to a kerb of sea-worn stones, each as it came
const KERB = [[-10.5, -1.5], [-7.8, -0.3], [-4.8, 1.15], [-2.2, 1.85], [-0.6, 1.98], [2.7, 2.1], [8.8, 2.42], [14, 2.3], [18.6, 1.75], [23, 1.05], [27.1, 0.62], [30.2, 0.42], [34, -0.4]], level = (u) => (u < 0 ? 3.83 - u * 0.03 : u < 20 ? 3.83 - 0.003 * u : 3.77 + (u - 20) * 0.004), wallLine = (u) => (u < -3.4 ? -1.35 + (u + 5) * 0.1 : u < 0 ? -0.15 : u < 15.1 ? 0 : (u - 15.06) * -0.11);
function pavement(m, a, b) {
  const kerb = (u) => { const i = Math.max(1, KERB.findIndex((p) => p[0] >= u)), [p, q] = KERB[i - 1], [s, t] = KERB[i]; return q + ((t - q) * (u - p)) / (s - p); }, n = m.level > 1 ? Math.ceil((b - a) / 1.2) : 3;
  for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n; m.flat(R, [[p, wallLine(p) - 0.1, level(p) + 0.03], [q, wallLine(q) - 0.1, level(q) + 0.03], [q, kerb(q), level(q)], [p, kerb(p), level(p)]], [0, 0, 1], TAR); if (m.level < 2) m.flat(R, [[p, kerb(p) - 0.1, level(p) + 0.03], [q, kerb(q) - 0.1, level(q) + 0.03], [q, kerb(q) + 0.16, level(q) + 0.02], [p, kerb(p) + 0.16, level(p) + 0.02]], [0, 0, 1], CAPS[0]), m.flat(R, [[p, kerb(p) + 0.16, level(p) + 0.02], [q, kerb(q) + 0.16, level(q) + 0.02], [q, kerb(q) + 0.16, level(q) - 0.3], [p, kerb(p) + 0.16, level(p) - 0.3]], [0, 1, 0], CAPS[1]); }
  if (m.level < 2) return; const T = tones(0x877c6d, 0x7c7366, 0x91836f, 0x6f685d, 0x8a7862);
  for (let u = a, i = 0; u < b - 0.1; i++) { const l = (m.level > 2 ? 0.2 : 0.5) + 0.22 * chance(i * 3.1 + a), c = u + l / 2, k = (kerb(c + 0.1) - kerb(c - 0.1)) / 0.2; boulder(m, R, c, kerb(c) + 0.05, level(c) - 0.068, [l * 1.02, 0.17 + 0.05 * chance(i * 2.9), 0.16 + 0.03 * chance(i * 5.3)], Math.atan(k), i * 1.7 + a, { tones: T, sides: [10, 6], square: 0.5, rough: 0.05, lichen: { color: lin(0x7d7f46), much: 0.1 } }); u += l + 0.015; }
}

// The strip of tar before the tall house's wall, its kerb nearly flush with the road (P238).
const FAR = [[1389.5, -217.4, 3.985], [1386.5, -215.8, 4.021], [1383, -214.1, 4.066], [1379.6, -212.6, 4.124], [1375.6, -210.7, 4.135], [1375.0, -209.9, 4.143], [1375.5, -208.7, 4.186]]; // and how high the road is there
function farKerb(m) { if (m.level < 3) return; FAR.slice(1).forEach((q, i) => { const p = FAR[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]), g = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]); for (let u = 0, j = 0; u < l - 0.05; j++) { const k = i * 13 + j * 3.1, w = Math.min(l - u, 0.28 + 0.24 * chance(k)); boulder(m, g, u + w / 2, 0, p[2] + ((q[2] - p[2]) * (u + w / 2)) / l + 0.02, [w * 1.02, 0.2, 0.13], 0, k, { tones: tones(0x7f766a, 0x746b60, 0x8a806f), sides: [9, 5], square: 0.6, rough: 0.05 }); u += w; } }); }

// ---- the two cottages in the row
const RL = 15.06, RM = -2.28, RR = 10.04, RF = [0, 7.95], RB = [-5, 7.58];
function door1(m, f, u0, u1, y0, y1, o, jamb, look) { if (m.level > 0.5) { for (const [a, b] of [[u0 - 0.16, u0], [u1, u1 + 0.16]]) box(m, f, a, b, -0.34, 0.012, y0 - 0.1, y1, jamb, 0.01); box(m, f, u0 - 0.24, u1 + 0.24, -0.34, 0.015, y1, y1 + 0.26, jamb, 0.015); box(m, f, u0 - 0.2, u1 + 0.2, -0.34, 0.14, y0 - 0.25, y0, look, 0.02); } }
function row(m) {
  const f = R, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, MIDWAY = 7;
  const ups = [sash(2.45, 3.4, 6.75, 7.72), sash(8.2, 9.15, 6.6, 7.72), sash(12.15, 13.1, 6.6, 7.72)], lows = [sash(2.45, 3.4, 4.4, 5.62), sash(8.2, 9.15, 4.42, 5.56), sash(12.15, 13.1, 4.42, 5.56)], d1 = { u0: 5.02, u1: 6.0, y0: 3.92, y1: 5.67, style: 'door', leaf: 'half', panes: [3, 2], paint: WHITE, frame: WHITE, deep: 0.32, sill: false, step: false }, d2 = { u0: 10.77, u1: 11.62, y0: 3.94, y1: 5.67, style: 'door', leaf: 'boards', straps: false, paint: gloss(0x5b4a3c, 'brown'), frame: gloss(0x5b4a3c, 'brown'), deep: 0.36, sill: false, step: false };
  rubble(m, f, { u0: 0, u1: MIDWAY, y0: FOOT, top: [[0, RF[1] - 0.06], [MIDWAY, RF[1] - 0.06]], holes: [ups[0], lows[0], d1] }, { ...BROWN, tones: tones(0x928679, 0x877b6f, 0xa09384, 0x7b7168, 0x998a7a, 0x8a8279, 0xa89c8b), mortar: of('concrete', 0xb3a283), size: [0.5, 0.185], big: 0.03, joint: 0.014, round: 0, seed: 11 });
  rubble(m, f, { u0: MIDWAY, u1: RL, y0: FOOT, top: [[MIDWAY, RF[1] - 0.06], [RL, RF[1] - 0.06]], holes: [ups[1], lows[1], d2, ups[2], lows[2]] }, { ...GREY, size: [0.52, 0.215], big: 0.05, round: 0, joint: 0.01, swell: 0.008, seed: 12 });
  part(m, f, { a: 0, b: RL, mid: RM, top: RR, front: RF, back: RB, how: BROWN, walls: [0, 1], rear: GREY.look, ends: ['wall', 'top'], slates: NEWISH, barge: [BROWNWOOD, null], tiles: null, gutters: [0, 1], seed: 13, over: 0.22 });
  { const y = RF[1] - 0.2, o = 0.22; for (const [a, b, g, k] of [[-0.06, 7.1, BLACK, BROWNWOOD], [7.1, RL, WHITE, WHITE]]) { if (some) m.box(f, a, b, o - 0.05, o - 0.02, y - 0.1, y, k, { under: true, back: true }), m.flat(f, [[a, 0, y - 0.15], [b, 0, y - 0.15], [b, o, y - 0.15], [a, o, y - 0.15]], [0, 0, -1], k); if (near) gutter(m, f, a, b, o - 0.02, y, g); else if (fine) m.box(f, a, b, o, o + 0.11, y - 0.07, y + 0.03, g, { under: true, back: true }); } } // black on the first house, white on the second
  if (fine) { ridge(m, f, -0.05, 7.0, RM, RR + 0.07, 0.9, RIDGERED, { r: 0.11 }); ridge(m, f, 7.0, RL, RM, RR + 0.07, 0.9, RIDGEGREY, { r: 0.11 }); }
  if (some) { door1(m, f, 5.02, 6.0, 3.92, 5.67, 0, JAMB, CAPS[2]); door1(m, f, 10.77, 11.62, 3.94, 5.67, 0, DARKJAMB, CAPS[2]); sills(m, f, [...ups, ...lows]); for (const h of [...ups, ...lows]) for (const [a, b] of [[h.u0 - 0.012, h.u0 + 0.004], [h.u1 - 0.004, h.u1 + 0.012]]) if (fine) box(m, f, a, b, -0.2, 0.004, h.y0, h.y1, JAMB, 0.002); }
  stack(m, f, 0.02, 0.64, -2.86, -1.72, 9.2, 10.72, [[0.33, -2.55, 0.42], [0.33, -2.03, 0.42]], { how: BROWN, seed: 21 }); stack(m, f, 5.75, 6.85, -2.72, -1.88, 9.2, 10.6, [[6.05, -2.3], [6.56, -2.3]], { how: GREY, seed: 25 }); stack(m, f, 14.1, 15.15, -2.72, -1.88, 9.2, 10.66, [[14.45, -2.3, 0.42]], { how: GREY, seed: 29, cowl: true });
  for (const [u0, u1, p, q] of [[0.02, 0.64, -2.86, -1.72], [5.75, 6.85, -2.72, -1.88], [14.1, 15.15, -2.72, -1.88]]) if (fine) for (const s of [1, -1]) { const o = s > 0 ? q : p, y = RR - Math.abs(o - RM) * 0.91; m.flat(f, [[u0 - 0.1, o + s * 0.02, y + 0.12], [u1 + 0.1, o + s * 0.02, y + 0.12], [u1 + 0.1, o + s * 0.17, y - 0.07], [u0 - 0.1, o + s * 0.17, y - 0.07]], [0, s, 1], LEAD); }
  // the wing behind, its eaves to the west over the lean-to, and the low slope along the rest of the back
  const g = f.across(0, -5, -1), valley = (y) => 5 + RM - (RR - Math.min(y, RR)) / 0.91 + 0.1; part(m, g, { a: -4.55, b: 2.3, mid: -2.05, top: 9.52, front: [0, 7.98], back: [-4.5, 7.55], look: CREAM, walls: [0, 1], ends: ['wall', null], slates: BLUE, tiles: RIDGERED, cut: { right: valley }, seed: 41, holes: { left: some ? [sash(-3.4, -2.4, 7.0, 8.0, [2, 2], { deep: 0.1 })] : [] } });
  m.wall(g, { u0: -4.55, u1: 0.3, y0: FOOT, top: [[-4.55, 7.9], [0.3, 7.9]], look: CREAM }); if (fine) { for (const u of [-3.3, -1.6]) m.skylight(g, { u0: u, u1: u + 0.75, mid: -2.05, ridge: 9.52, o: 0.2, y: 7.83, from: 0.3, to: 0.72 }); pipe(m, g, -0.05, 0, 6.6, 7.8, BLACK, 0.2); }
  { const D = f.back(0, 0), e = -7.7; m.wall(D, { u0: -RL + 0.5, u1: -4.5, o: -e, y0: FOOT, top: [[-RL + 0.5, 6.05], [-4.5, 6.05]], look: PALE, holes: some ? [sash(-13, -12, 4.7, 5.7, [2, 2], { deep: 0.1 }), sash(-9.2, -8.2, 4.7, 5.7, [2, 2], { deep: 0.1 })] : [] }); m.wall(f.across(RL - 0.5, 0, 1), { u0: 5, u1: 7.7, y0: FOOT, top: [[5, 6.5], [7.7, 6.05]], look: PALE }); m.flat(f, [[4.5, -5, 6.58], [RL - 0.42, -5, 6.58], [RL - 0.42, e - 0.15, 6.08], [4.5, e - 0.15, 6.08]], [0, -0.17, 1], of('slate', 0x5b5d5e)); if (some) m.box(f, 4.5, RL - 0.42, e - 0.22, e - 0.13, 5.98, 6.1, GREYWHITE, { under: true, back: true }); }
  leanTo(m);
  if (!fine) return; // what runs up the front: the wires, the pipes by the joint with the end pair, a grey box under the second window
  const wire = (u, a, b, k = IRON, r = 0.011) => m.mesh.bar(f.at(u, 0.03, a), f.at(u, 0.03, b), r, k, 5); wire(6.25, 5.95, 7.6); wire(6.62, 4.0, 7.62); wire(11.72, 5.9, 7.6, gloss(0x8a8378), 0.014); pipe(m, f, 14.72, 0, 3.85, 7.7, GREYWHITE, 0.24); wire(14.95, 3.9, 7.5, BLACK, 0.02); box(m, f, 14.3, 14.46, 0, 0.1, 6.35, 6.85, GREYWHITE); box(m, f, 8.72, 8.9, 0, 0.09, 3.75, 4.28, gloss(0x4b4740, 'black')); box(m, f, 8.9, 8.98, 0, 0.07, 3.85, 4.3, GREYWHITE);
  for (let u = 7.3; u < 14.2; u += 0.55) m.mesh.bar(f.at(u, 0.04, 7.5 + 0.03 * Math.sin(u * 5)), f.at(u + 0.55, 0.04, 7.5 + 0.03 * Math.sin(u * 5 + 2.75)), 0.008, IRON, 4);
  const G = f.across(0, 0, -1); m.mesh.bar(G.at(-0.3, 0.06, 4.1), G.at(-0.3, 0.06, 7.35), 0.05, BLACK, 10); m.mesh.bar(G.at(-0.3, 0.06, 7.33), f.at(-0.02, 0.26, 7.62), 0.042, BLACK, 8); for (const y of [4.7, 6.1, 7.2]) { m.mesh.bar(G.at(-0.3, 0.06, y), G.at(-0.3, 0.06, y + 0.07), 0.06, BLACK, 10); box(m, G, -0.38, -0.22, 0, 0.03, y, y + 0.05, BLACK); }
  const [x, , z] = f.at(12.0, 0.1, 0); m.mesh.lathe({ x, z, sides: 12, rings: [[0.055, 3.84], [0.06, 3.98], [0.05, 3.98]], ...BLACK }); m.lamp(f, 11.2, 0.0, 6.02, IRON);
}
// The ticket office's lean-to on the gable: new slates with two roof windows and a dark glass panel, a varnished board up its end, the lifebuoy and the list of trips.
function leanTo(m) {
  const g = R.across(0, 0, -1), f = R, fine = m.level > 1, near = m.level > 2, e = -1.35, far = -8.6, top = 6.86, W = 2.55, eave = 5.72, fall = (top - eave) / W;
  rubble(m, f, { u0: -W, u1: 0, o: e, y0: FOOT, top: [[-W, eave - 0.06], [0, top - 0.06]], holes: [] }, { ...BROWN, tones: tones(0x9a8c7a, 0x8d8071, 0xa79a87, 0x82766a, 0x9c8d77), size: [0.4, 0.24], seed: 51 });
  const gap = { u0: -3.1, u1: -2.2, y0: 3.9, y1: 5.5, style: 'door', leaf: 'half', panes: [2, 2], paint: gloss(0x2f5a6a, 'navy'), frame: WHITE, deep: 0.12, sill: false, step: false }; granite(m, g, { u0: far, u1: e, o: W, y0: FOOT, top: [[far, eave - 0.06], [e, eave - 0.06]], holes: m.level > 0.5 ? [gap, sash(-5.6, -4.2, 4.6, 5.45, [2, 1], { make: 'casement', split: [0.5], deep: 0.1 })] : [] }, 'coursed', { ...BROWN, seed: 52 });
  m.wall(f.back(0, 0), { u0: 0, u1: W, o: -far, y0: FOOT, top: [[0, top - 0.06], [W, eave - 0.06]], look: PALE });
  slated(m, g, { left: () => far - 0.05, right: () => e + 0.09, top: [0, top], foot: [W + 0.22, eave - fall * 0.22], seed: 53, ...BLUE, gauge: 0.2 }); if (m.level < 1) return;
  if (fine) { for (const u of [-2.9, -4.3]) m.skylight(g, { u0: u - 0.62, u1: u, mid: 0, ridge: top, o: W + 0.22, y: eave - fall * 0.22, from: 0.36, to: 0.72 }); const at = (u, o, h) => [u, o, top - fall * o + h]; m.flat(g, [at(-3.95, 1.1, 0.12), at(-3.0, 1.1, 0.12), at(-3.0, 2.5, 0.12), at(-3.95, 2.5, 0.12)], [0, fall, 1], gloss(0x28303a, 'black')); }
  // the varnished board and the soffit behind it
  const y = (u) => top + fall * u; m.flat(f, [[-W - 0.25, e + 0.1, y(-W - 0.25) + 0.02], [0, e + 0.1, top + 0.02], [0, e + 0.1, top - 0.2], [-W - 0.25, e + 0.1, y(-W - 0.25) - 0.15]], [0, 1, 0], VARNISH); m.flat(f, [[-W - 0.25, e, y(-W - 0.25) - 0.15], [0, e, top - 0.2], [0, e + 0.1, top - 0.2], [-W - 0.25, e + 0.1, y(-W - 0.25) - 0.15]], [0, 0, -1], VARNISH);
  if (near) gutter(m, g, far, e + 0.08, W + 0.2, eave - fall * 0.22, BLACK); if (!fine) return; pipe(m, g, e - 0.12, W, 3.95, eave - 0.2, BLACK, W + 0.25); m.flat(g, [[far, 0.01, top + 0.12], [e + 0.1, 0.01, top + 0.12], [e + 0.1, 0.16, top - 0.04], [far, 0.16, top - 0.04]], [0, 1, 0.7], LEAD);
  // the list of trips, with its blue heading, black middle and blue foot
  const q = (a, b, p, r, o, look) => m.flat(f, [[a, e + o, p], [b, e + o, p], [b, e + o, r], [a, e + o, r]], [0, 1, 0], look), INK = gloss(0x1e4fa3, 'blue'); box(m, f, -2.37, -1.98, e, e + 0.05, 4.86, 5.5, WHITE); q(-2.34, -2.01, 4.98, 5.3, 0.054, gloss(0x26262c, 'black')); lettering(m, f, 'calypso', { mid: -2.175, o: e + 0.055, y: 5.395, high: 0.055, wide: 0.3, look: INK }); q(-2.3, -2.05, 5.335, 5.355, 0.055, INK); q(-2.3, -2.05, 4.905, 4.925, 0.055, INK); q(-2.28, -2.07, 4.94, 4.96, 0.055, INK);
  if (near) for (let i = 0; i < 9; i++) { const v = 5.265 - i * 0.032, w = 0.2 + 0.08 * chance(i * 3); for (let u = -2.32, j = 0; u < -2.32 + w; j++) { const l = 0.02 + 0.04 * chance(i * 7 + j * 3); q(u, Math.min(u + l, -2.03), v - 0.011, v, 0.057, [gloss(0xe8d9dc), gloss(0xd9a6b6), gloss(0xe6e2cf)][i % 3]); u += l + 0.012; } }
  buoy(m, f, -1.39, e + 0.1, 5.14, 0.4);
}
// A cork lifebuoy hung on a wall: white with four red bands, a line looped round it, its boat's name over and under.
function buoy(m, f, u, o, y, r) {
  const n = m.level > 2 ? 40 : 16, k = m.level > 2 ? 10 : 5, t = r * 0.21, c = r - t, RED = gloss(0xc03a22, 'red'), P = (i, j) => { const a = ((i % n) / n) * 6.28318, b = ((j % k) / k) * 6.28318, q = c + t * Math.cos(b); return f.at(u + Math.cos(a) * q, o + t * 0.75 * Math.sin(b), y + Math.sin(a) * q); };
  for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * 360, red = (a > 58 && a < 122) || (a > 238 && a < 302); for (let j = 0; j < k; j++) m.mesh.poly([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], red ? RED : WHITE); }
  if (m.level < 3) return; const line = gloss(0xe6dcc4); for (let s = 0; s < 4; s++) for (let i = 0; i < 6; i++) { const a = 0.785 + s * 1.5708 + (i / 6) * 1.5708, b = a + 0.2618, q = (i2) => r + 0.03 * Math.sin((i2 / 6) * 3.1416) + 0.005; m.mesh.bar(f.at(u + Math.cos(a) * q(i), o, y + Math.sin(a) * q(i)), f.at(u + Math.cos(b) * q(i + 1), o, y + Math.sin(b) * q(i + 1)), 0.008, line, 5); }
}
// Before the lean-to: a rubble wall from the corner, granite posts, the white gate, the hut that sells tickets, the boulder wall on to the west with its purple mats, and the pole.
function forecourt(m) {
  const f = R, fine = m.level > 1, near = m.level > 2;
  { const how = { ...BROWN, tones: tones(0x978a79, 0x8a7e70, 0xa49783, 0x80756a, 0x9a8b76), size: [0.27, 0.17], seed: 61 }, top = [[-1.96, 4.9], [-0.9, 5.02], [0.0, 5.0]], back = f.back(0, 0); rubble(m, f, { u0: -1.96, u1: 0, o: -0.13, y0: FOOT, top }, how); m.wall(back, { u0: 0, u1: 1.96, o: 0.47, y0: FOOT, top: top.map(([u, y]) => [-u, y]).reverse(), look: BROWN.look }); for (let i = 1; i < 3; i++) m.flat(f, [[top[i - 1][0], -0.47, top[i - 1][1]], [top[i][0], -0.47, top[i][1]], [top[i][0], -0.13, top[i][1]], [top[i - 1][0], -0.13, top[i - 1][1]]], [0, 0, 1], of('concrete', 0x857a68)); }
  for (const [a, b, y] of [[-2.28, -1.96, 4.88], [-3.57, -3.4, 4.95]]) { if (m.level < 1) { m.box(f, a, b, -0.5, -0.12, FOOT, y, CAPS[0]); continue; } block(m, f, a, b, a < -3 ? -0.42 : -0.5, a < -3 ? -0.2 : -0.12, FOOT, y, CAPS[a < -3 ? 0 : 1], { back: true, c: 0.05 }); }
  if (m.level > 0.5) { const a = -3.36, b = -2.33, o = -0.3, y = 3.93; box(m, f, b - 0.09, b, o - 0.045, o + 0.045, y - 0.05, y + 1.05, WHITE); box(m, f, a, a + 0.07, o - 0.03, o + 0.03, y, y + 0.94, WHITE); for (const h of [0.14, 0.74]) box(m, f, a, b, o - 0.035, o - 0.005, y + h, y + h + 0.1, WHITE); const n = fine ? 9 : 5; for (let i = 0; i < n; i++) { const u = a + 0.1 + ((b - a - 0.26) * i) / (n - 1), w = fine ? 0.032 : 0.05; box(m, f, u - w, u + w, o - 0.005, o + 0.015, y + 0.03, y + 0.92 + 0.06 * (i / n), WHITE, 0.003); } if (near) m.mesh.bar(f.at(a + 0.1, o - 0.045, y + 0.2), f.at(b - 0.12, o - 0.045, y + 0.78), 0.03, WHITE, 4); }
  // the hut: upright stripes of blue and cream, a dark little roof, its shutter to the road
  { const [a, b, p, q, y0, y1, yr] = [-4.88, -3.66, -2.6, -1.45, 3.92, 5.66, 6.08], INKY = gloss(0x3f7fae, 'blue'), BUTTER = gloss(0xe9e2c6), mid = (a + b) / 2; if (!fine) m.box(f, a, b, p, q, y0 - 0.3, y1, { ...INKY, color: lin(0x8fb0bb) }, { back: true }); else { m.box(f, a + 0.01, b - 0.01, p + 0.01, q - 0.01, y0 - 0.3, y1, BUTTER, { back: true }); const k = (g, u0, u1, h) => { const n = 9, w = (u1 - u0) / n; for (let i = 0; i < n; i++) m.box(g, u0 + i * w, u0 + (i + 1) * w, 0, 0.014, y0 - 0.2, h((i + 0.5) * w + u0), i % 2 ? BUTTER : INKY); }; k(new Frame(...[f.at(0, q, 0)[0], f.at(0, q, 0)[2]], ...f.t), a, b, (u) => y1 + (yr - y1) * (1 - Math.abs(u - mid) / (b - mid)) - 0.03); k(f.across(a, 0, -1), p, q, () => y1); k(f.across(b, 0, 1), -q, -p, () => y1); }
    m.flat(f, [[a, q, y1], [b, q, y1], [mid, q, yr]], [0, 1, 0], BUTTER); m.flat(f, [[a, p, y1], [b, p, y1], [mid, p, yr]], [0, -1, 0], BUTTER); for (const [u, s] of [[a - 0.12, -1], [b + 0.12, 1]]) { const y = y1 - 0.08; m.flat(f, [[mid, p - 0.08, yr + 0.05], [mid, q + 0.1, yr + 0.05], [u, q + 0.1, y], [u, p - 0.08, y]], [s * 0.6, 0, 1], of('concrete', 0x45474a)); m.flat(f, [[mid, q + 0.1, yr + 0.05], [u, q + 0.1, y], [u, q + 0.1, y - 0.1], [mid, q + 0.1, yr - 0.06]], [0, 1, 0], WHITE); } }
  // the boulders
  const line = [[-3.75, -0.45], [-5.2, -1.05], [-7.5, -1.4], [-10, -2.75]]; stones(m, f, line, { foot: (t) => 3.85 + 0.02 * t, high: 1.0, wide: 0.5, seed: 71 }); pole(m, f, -6.0, -1.0, 3.9, 12.6);
}
// A wall of field stones laid dry, along [u, o] points: close to, every stone fitted to the next with the dark showing between, and a row of rounder ones along its head.
const DRY = { tones: tones(0x7f7a70, 0x736e65, 0x8c8679, 0x67635b, 0x857c6c, 0x79746a), look: of('rubble', 0x7b7467), mortar: of('concrete', 0x3c372e), size: [0.19, 0.2], big: 0.07, joint: 0.01, swell: 0.055, round: 0.35, grain: 0.05, vary: 0.34, stain: null, lichen: { color: lin(0xa9ab8d), much: 0.14 } };
function stones(m, f, line, { foot, high, wide = 0.5, seed = 1 }) {
  let gone = 0; line.slice(1).forEach((q, i) => {
    const p = line[i], P = f.at(p[0], p[1], 0), Q = f.at(q[0], q[1], 0), g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), L = Math.hypot(Q[0] - P[0], Q[2] - P[2]), h = wide / 2, a = foot(gone), b = foot(gone + L), t = high - (m.level > 2 ? 0.1 : 0);
    for (const s of [1, -1]) { const k = s > 0 ? g : g.back(L, 0), [c, d] = s > 0 ? [a, b] : [b, a]; granite(m, k, { u0: -0.01, u1: L + 0.01, o: h - 0.05, y0: Math.min(a, b) - 0.45, top: [[-0.01, c + t], [L + 0.01, d + t]] }, 'packed', { ...DRY, seed: seed + i * 2 + s }); }
    m.flat(g, [[0, -h, a + t], [L, -h, b + t], [L, h, b + t], [0, h, a + t]], [0, 0, 1], of('concrete', 0x746e60)); for (const [u, s, y] of [[0, -1, a], [L, 1, b]]) m.flat(g, [[u, -h, y - 0.45], [u, h, y - 0.45], [u, h, y + t], [u, -h, y + t]], [s, 0, 0], DRY.look);
    for (let u = 0, j = 0; m.level > 2 && u < L - 0.05; j++) { const k = seed + i * 13 + j * 2.3, l = Math.min(0.2 + 0.28 * chance(k), L - u), y = a + ((b - a) * u) / L; boulder(m, g, u + l / 2, 0.04 * (chance(k + 3) - 0.5), y + t + 0.03, [l * 1.04, wide * 0.98, 0.2 + 0.09 * chance(k + 5)], 0.1 * (chance(k + 4) - 0.5), k + 9, { tones: DRY.tones, sides: [11, 6], square: 0.55, rough: 0.07, lichen: DRY.lichen }); u += l; } gone += L;
  });
}
// The street lamp before the joint of the row: a black iron post, its glass wider above, a hood and a ball.
function lamp(m, f, u, o, y0) {
  const [x, , z] = f.at(u, o, 0), L = (rings, look = IRON, sides = m.level > 2 ? 16 : 7) => m.mesh.lathe({ x, z, sides, rings, ...look }); L([[0.1, y0 - 0.1], [0.1, y0 + 0.9], [0.075, y0 + 0.96], [0.085, y0 + 1.0], [0.05, y0 + 1.06], [0.045, y0 + 4.5], [0.08, y0 + 4.53], [0.05, y0 + 4.6], [0.04, y0 + 4.85]]);
  if (m.level < 1) { m.box(f, u - 0.15, u + 0.15, o - 0.15, o + 0.15, y0 + 4.85, y0 + 5.5, IRON); return; } m.mesh.bar(f.at(u - 0.28, o, y0 + 4.4), f.at(u + 0.28, o, y0 + 4.4), 0.016, IRON, 6);
  const sq = (r, h) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [u + a * r, o + b * r, h]), ring = (r0, h0, r1, h1, look) => { const A = sq(r0, h0), E = sq(r1, h1); A.forEach((p, i) => { const j = (i + 1) % 4; m.flat(f, [p, A[j], E[j], E[i]], [(p[0] + A[j][0]) / 2 - u, (p[1] + A[j][1]) / 2 - o, r0 > r1 ? 0.1 : 0], look); }); }, y = y0 + 4.85;
  ring(0.06, y - 0.03, 0.12, y + 0.03, IRON); ring(0.115, y + 0.03, 0.19, y + 0.47, gloss(0xc6cbca)); ring(0.24, y + 0.47, 0.13, y + 0.66, IRON); ring(0.13, y + 0.66, 0.06, y + 0.74, IRON); m.flat(f, sq(0.24, y + 0.47), [0, 0, -1], IRON); if (m.level > 1) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.mesh.bar(f.at(u + a * 0.12, o + b * 0.12, y + 0.02), f.at(u + a * 0.196, o + b * 0.196, y + 0.48), 0.012, IRON, 5); L([[0.05, y + 0.73], [0.045, y + 0.79], [0.02, y + 0.82], [0.045, y + 0.88], [0.001, y + 0.95]], IRON, 8);
}

// ---- the end pair, and Old Town Cottage
const OA = -1.5, OL = 14.8, OM = -2.21, OR = 9.2, OF = [0, 7.62], OB = [-4.8, 7.55];
function endPair(m) {
  const f = O, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, set = (...a) => sash(...a, [2, 2], { deep: 0.07, frame: 0.1 });
  const ups = [set(-0.38, 0.55, 6.25, 7.27), set(4.82, 5.75, 6.25, 7.27), set(11.0, 11.85, 6.21, 7.27)], lows = [set(-0.38, 0.55, 4.35, 5.5), set(2.25, 3.15, 4.35, 5.5), set(4.82, 5.75, 4.35, 5.5), set(11.0, 11.85, 4.29, 5.5)], d = { u0: 9.68, u1: 10.5, y0: 3.87, y1: 5.72, style: 'door', leaf: 'twin', paint: gloss(0x34140d, 'varnish'), frame: gloss(0x3a1810, 'varnish'), deep: 0.16, sill: false, step: false };
  part(m, f, { a: OA, b: OL, mid: OM, top: OR, front: OF, back: OB, how: ANCIENT, rear: ANCIENT.look, holes: { front: [...ups, ...lows, d] }, ends: [null, 'wall'], slates: WEATHERED, over: 0.19, board: FASCIA, tiles: RIDGEGREY, seed: 81, gutters: [1, 1] });
  stack(m, f, 13.4, 14.3, -2.55, -1.95, 8.4, 10.62, [[13.9, -2.25, 0.66]], { how: { ...ANCIENT, tones: tones(0x857d6c, 0x766f61, 0x938a76, 0x6a6458) }, seed: 85, band: 10.08 }); if (fine) { for (const s of [1, -1]) { const o = s > 0 ? -1.95 : -2.55, y = OR - Math.abs(o - OM) * 0.71; m.flat(f, [[13.28, o + s * 0.02, y + 0.13], [14.45, o + s * 0.02, y + 0.13], [14.45, o + s * 0.2, y - 0.06], [13.28, o + s * 0.2, y - 0.06]], [0, s, 1], LEAD); } block(m, f, 13.46, 14.24, -2.49, -2.01, 10.56, 10.74, of('concrete', 0x97845a), { back: true, c: 0.06 }); }
  // the wing at the back
  { const g = f.across(0, -4.8, -1), v = (y) => 4.8 + OM - (OR - Math.min(y, OR)) / 0.635 + 0.15; part(m, g, { a: -8.1, b: 2.4, mid: -3.2, top: 9.0, front: [0, 7.3], back: [-6.3, 7.3], look: ANCIENT.look, walls: [1, 1], ends: ['wall', null], slates: WEATHERED, cut: { right: v }, seed: 91, holes: some ? { left: [set(-3.7, -2.7, 6.0, 7.1), set(-3.7, -2.7, 4.3, 5.5)], back: [set(3.0, 4.0, 4.4, 5.5)], front: [set(-5, -4, 4.4, 5.5)] } : {} }); }
  if (!some) return;
  // the cottage's doorway: dressed stone on three sides, a step; the long stone over its window; the slate with its name
  const DRESS = of('concrete', 0x8b8170); for (const [a, b] of [[9.55, 9.68], [10.5, 10.67]]) box(m, f, a, b, -0.3, 0.02, 3.6, 5.74, DRESS, 0.01); box(m, f, 9.55, 10.67, -0.3, 0.022, 5.72, 5.82, DRESS, 0.01); box(m, f, 9.6, 10.62, -0.3, 0.2, 3.5, 3.86, CAPS[1], 0.02); box(m, f, 9.68, 10.5, -0.17, -0.07, 3.86, 3.89, gloss(0xb79a52), 0.004);
  box(m, f, 10.86, 12.15, -0.1, 0.02, 5.56, 5.87, of('concrete', 0x9a8c78), 0.03); for (const h of [...ups, ...lows]) { box(m, f, h.u0 - 0.03, h.u1 + 0.03, -0.1, 0.03, h.y0 - 0.055, h.y0 + 0.005, WHITE, 0.006); box(m, f, h.u0 - 0.06, h.u1 + 0.06, -0.06, 0.012, h.y0 - 0.1, h.y0 - 0.055, of('concrete', 0xb0a992), 0.008); } box(m, f, 2.2, 3.2, -0.05, 0.015, 3.85, 4.28, of('concrete', 0xa79c84), 0.02);
  box(m, f, 9.1, 9.49, 0, 0.022, 5.17, 5.385, gloss(0x56616a, 'grey'), 0.003); lettering(m, f, 'old town', { mid: 9.295, o: 0.026, y: 5.3, high: 0.047, wide: 0.29, look: WHITE }); lettering(m, f, 'cottage', { mid: 9.295, o: 0.026, y: 5.215, high: 0.047, wide: 0.26, look: WHITE });
  if (!fine) return; m.mesh.bar(f.at(10.96, 0.03, 7.45), f.at(10.96, 0.03, 5.9), 0.008, IRON, 4); m.mesh.bar(f.at(10.96, 0.03, 7.45), f.at(10.9, 0.25, 7.62), 0.008, IRON, 4); m.mesh.bar(f.at(10.9, 0.1, 7.35), f.at(10.9, 0.32, 7.72), 0.012, IRON, 5); m.mesh.bar(f.at(10.56, 0.05, 3.95), f.at(10.56, 0.05, 4.5), 0.02, IRON, 6);
  const [x, , z] = f.at(9.74, -0.1, 0); m.mesh.lathe({ x, z, sides: 10, rings: [[0.001, 4.77], [0.028, 4.78], [0.033, 4.8], [0.028, 4.82], [0.001, 4.83]], ...gloss(0xc2a04c) });
}

// ---- Old Town Barn, the small hall
const BW = 5.14, BL = 9.0, BU = 2.57, BR = 9.05, BE = 7.12;
function barn(m) {
  // f: along its length. Its front slope looks over the corner house; u 0 is the gable to the road
  const f = B.across(BW, 0, 1), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, V = { u0: -3.15, u1: -1.86, y0: 5.63, y1: 7.5 };
  // B.across(BW, 0, 1) looks along +u of B: its u is -o of B, so that the road gable is at u 0 and the far one at u BL; its o runs on from the wall at B's u BW
  const road = sash(V.u0, V.u1, V.y0, V.y1, [1, 1], { make: 'casement', style: { split: [0.35, 0.68], vent: [0.52, 0.52, 0.52], grid: [1, 1] }, deep: 0.13, frame: 0.07 }), glass = { u0: 1.84, u1: 2.68, y0: 4.9, y1: 7.12, style: 'door', leaf: 'glazed', panes: [2, 4], paint: WHITE, frame: WHITE, deep: 0.15, sill: false, step: false };
  part(m, f, { a: 0, b: BL, mid: -BU, top: BR, front: [0, BE], back: [-BW, BE], how: DUSK, slates: { ...NEWISH, slate: [0x55544f, 0x5d5b56, 0x4c4b47, 0x625f59] }, barge: [BLACK, BLACK], spout: BLACK, board: BLACK, seed: 101, over: 0.14, holes: { left: [road], right: [glass], back: some ? [sash(-6.2, -5.2, 5.6, 6.6, [2, 2], { deep: 0.15 })] : [] } });
  if (!some) return; const g = f.across(0, 0, -1); box(m, g, V.u0 - 0.2, V.u1 + 0.2, -0.12, 0.02, V.y1, V.y1 + 0.24, CAPS[1], 0.03); box(m, g, V.u0 - 0.1, V.u1 + 0.1, -0.1, 0.09, V.y0 - 0.1, V.y0, SILL, 0.015);
  const e = f.across(BL, 0, 1); box(m, e, 1.62, 2.9, -0.12, 0.02, 7.12, 7.36, CAPS[2], 0.03); if (!fine) return;
  for (const u of [-BW + 0.16, -0.16]) pipe(m, g, u, 0, 3.9, BE - 0.1, BLACK); // both corners of the road gable
  carriageLamp(m, e, 2.26, 0, 7.4); m.mesh.bar(e.at(BU, 0.03, BR - 0.1), e.at(BU, 0.03, BR + 0.5), 0.03, BLACK, 8);
  // the sign, curved at its head, over and right of the door
  const a = 3.5, b = 4.55, n = 12, arc = (u) => 6.62 + 0.14 * (1 - ((2 * (u - a)) / (b - a) - 1) ** 2); for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n; m.flat(e, [[p, 0.05, arc(p) - 0.2], [q, 0.05, arc(q) - 0.2], [q, 0.05, arc(q)], [p, 0.05, arc(p)]], [0, 1, 0], BLACK); } lettering(m, e, 'old town barn', { mid: (a + b) / 2, o: 0.056, y: 6.6, high: 0.07, wide: 0.86, look: gloss(0xe9dfae) });
}
// The bed in the fork before it, a low mortared wall round it; the long wall by the road from its far corner; over the lane the wall of capped stones with the post box in it.
const BED = [[1403.7, -224.1], [1399.6, -222], [1396.3, -219.7], [1395.9, -218.2], [1397.1, -217.1], [1399.6, -218], [1401.6, -219.6], [1404.7, -221.7], [1405.1, -223.2], [1403.7, -224.1]];
const LANE = [[1419, -240.2], [1420.55, -242.86], [1422, -245.7], [1423, -247.8], [1423.56, -249.36], [1423.63, -250.1], [1423.5, -250.75], [1423.1, -251.6], [1422.3, -252.7]];
function fork(m) {
  const f = LAND, fine = m.level > 1, near = m.level > 2; lineWall(m, f, BED, { foot: 3.6, top: [4.5, 4.5], wide: 0.34, seed: 111, how: FIELD, cap: CAPS }); const c = BED.slice(0, -1).reduce((t, p) => [t[0] + p[0] / 9, t[1] + p[1] / 9], [0, 0]); BED.slice(1).forEach((q, i) => m.flat(f, [[...BED[i], 4.36], [...q, 4.36], [...c, 4.48]], [0, 0, 1], of('concrete', 0x4a4030)));
  const [px, , pz] = B.at(0.42, 1.95, 0); pole(m, f, px, pz, 3.75, 10.8);
  lineWall(m, f, [[1412.45, -230.85], [1414.6, -232.9], [1419.2, -234.8], [1419.9, -231.9]], { foot: 3.6, top: [6.0, 6.1], wide: 0.5, seed: 121, how: FIELD, cap: CAPS }); stones(m, f, [[1420.5, -235.35], [1423.9, -238.65], [1427.4, -241.3]], { foot: () => 4.25, high: 0.92, wide: 0.5, seed: 131 });
  hedge(m, [[1420.5, -234.5, 4.3], [1424.3, -238.1, 4.35], [1427.9, -240.8, 4.4]], { high: 2.3, wide: 1.5 });
}
const EDGE = [[1420.6, -242.6], [1422.4, -244.6], [1423.3, -245.3], [1424, -246.6], [1424.55, -247.7], [1425.1, -249.1], [1425.35, -250], [1425.5, -251.5], [1425.2, -253.2]];
// The wall by the post box. It has a place of its own among the landmarks (landmarks.js), 30 m from the nearest house here.
function lane(m) {
  const f = LAND, fine = m.level > 1, near = m.level > 2;
  // the lane's wall: mortar flush between big stones, upright ones along its head with lichen on them
  const L = LANE, HOW = { ...FIELD, tones: tones(0x8b8373, 0x7f776a, 0x9a917e, 0x8a7c58, 0x777064, 0x928a78), mortar: of('concrete', 0x8a8274), high: [0.2, 0.4], long: [0.24, 0.6], joint: 0.022, rag: 0.06, swell: 0.016 }; L.slice(1).forEach((q, i) => {
    const p = L[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]), g = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]), k = g.back(l, 0), top = 5.74; granite(m, g, { u0: -0.02, u1: l + 0.02, y0: 3.7, top: [[-0.02, top], [l + 0.02, top]] }, near ? 'packed' : 'coursed', { ...(near ? { ...FIT, ...HOW, high: undefined, size: [0.3, 0.23], big: 0.14, joint: 0.035, round: 0.3, swell: 0.016, lichen: { color: lin(0x8f9460), much: 0.16 } } : HOW), seed: 141 + i }); m.wall(k, { u0: 0, u1: l, o: 0.5, y0: 3.7, top: [[0, top], [l, top]], look: FIELD.look }); m.flat(g, [[-0.03, 0, top], [l + 0.03, 0, top], [l + 0.03, -0.5, top], [-0.03, -0.5, top]], [0, 0, 1], CAPS[0]); if (i === 0 || i === L.length - 2) { const u = i ? l : 0; m.flat(g, [[u, 0, 3.7], [u, -0.5, 3.7], [u, -0.5, top], [u, 0, top]], [i ? 1 : -1, 0, 0], FIELD.look); }
    if (fine) for (let u = 0, j = 0; u < l; j++) { const r = chance(i * 17 + j * 3.3), w = near ? 0.24 + 0.34 * r : 0.6, h = 0.24 + 0.2 * chance(i * 7 + j * 5.1); boulder(m, g, Math.min(l, u + w / 2), -0.24, top + h / 2 - 0.05, [w * 1.02, 0.5, h], 0.1 * (r - 0.5), i * 9 + j * 2.7, { tones: tones(0x8d8878, 0x7c7769, 0x9a957f, 0x86806c), square: 0.6, rough: 0.06, sides: near ? [12, 7] : [7, 4], lichen: { color: lin(0xa8ad7e), much: 0.4 } }); u += w + 0.01; } else m.box(g, 0, l, -0.5, 0, top, top + 0.3, of('concrete', 0x8d8a73), { back: true });
  });
  if (near) EDGE.slice(1).forEach((q, i) => { const p = EDGE[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]), g = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]); for (let u = 0, j = 0; u < l - 0.05; j++) { const k = i * 11 + j * 2.7, w = Math.min(l - u, 0.2 + 0.16 * chance(k)); boulder(m, g, u + w / 2, 0, 4.14 + 0.022 * (i + u / l), [w * 1.02, 0.24, 0.24], 0, k, { tones: tones(0x857b68, 0x7a7161, 0x91876f), sides: [9, 5], square: 0.65, rough: 0.05, lichen: { color: lin(0x6f7a3c), much: 0.15 } }); u += w; } }); // the kerb of small squared stones
  postBox(m); grow(m, 'oldtownlane');
}
// A post box let into the wall, as the Post Office made them from the 1880s: a cast front with a hooded slot, a plate of times, a door with its lock. V and R stand either side of a crown over the slot: Queen Victoria's (P1651).
function postBox(m) {
  const p = LANE[6], q = LANE[7], g = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]), RED = gloss(0xc4161c, 'red'), DEEP = gloss(0x8d1015, 'red'), a = 0.24, b = a + 0.31, y = 4.68, t = 5.52; if (m.level < 1) { m.flat(g, [[a, 0.05, y], [b, 0.05, y], [b, 0.05, t], [a, 0.05, t]], [0, 1, 0], RED); return; }
  box(m, g, a, b, -0.1, 0.045, y, t, RED, 0.01); if (m.level < 2) return; const k = (u0, u1, y0, y1, o0, o1, look = RED, c = 0.004) => box(m, g, u0, u1, o0, o1, y0, y1, look, c); k(a, b, t - 0.035, t, 0.04, 0.07); k(a, a + 0.022, y, t, 0.04, 0.06); k(b - 0.022, b, y, t, 0.04, 0.06); k(a, b, y, y + 0.03, 0.04, 0.06); k(a + 0.03, b - 0.03, y + 0.035, 5.27, 0.044, 0.055); k(a + 0.045, b - 0.045, 5.3, 5.335, 0.03, 0.047, gloss(0x160606, 'black'), 0.001); k(a + 0.035, b - 0.035, 5.335, 5.365, 0.044, 0.085); k(a + 0.125, b - 0.125, 5.395, 5.42, 0.044, 0.052); for (const [u, h] of [[a + 0.13, 5.45], [a + 0.15, 5.465], [b - 0.13, 5.45]]) m.mesh.bar(g.at(u, 0.048, 5.41), g.at(u, 0.048, h), 0.006, RED, 5); lettering(m, g, 'v r', { mid: (a + b) / 2, o: 0.049, y: 5.4, high: 0.045, wide: 0.2, look: DEEP }); k(a + 0.095, b - 0.115, 5.03, 5.24, 0.054, 0.06, WHITE, 0.001); k(a + 0.1, b - 0.12, 5.18, 5.225, 0.06, 0.062, gloss(0x2c2c30, 'black'), 0.0005); for (let i = 0; i < 6; i++) k(a + 0.105, b - 0.125 - 0.02 * chance(i), 5.05 + i * 0.019, 5.056 + i * 0.019, 0.06, 0.0612, gloss(0x8a8a8c), 0.0003); k(b - 0.07, b - 0.045, 4.95, 5.0, 0.054, 0.064, DEEP, 0.002); k(b - 0.03, b - 0.015, 4.85, 4.93, 0.05, 0.07, DEEP); k(b - 0.03, b - 0.015, 5.15, 5.23, 0.05, 0.07, DEEP);
}
const hedge = (m, pts, more) => { if (m.level < 1) { for (let i = 1; i < pts.length; i++) { const [a, b, y] = pts[i - 1], [c, d, z] = pts[i], g = new Frame(a, b, c - a, d - b), l = Math.hypot(c - a, d - b), w = more.wide / 2; m.box(g, 0, l, -w, w, Math.min(y, z) - 0.2, Math.max(y, z) + more.high, { ...of('render', 0x33451f) }, { back: true }); } return; } clippedHedge(m.mesh, pts, { coat: 1.7, leaf: 0.95, under: 0x35452a, ...more }, m.level > 2 ? 3 : m.level); };

// ---- the corner house
const CL = 8.9, CR = 9.81, CM = -2.5, CF = [0, 8.3], CB = [-5.1, 8.1];
function corner(m) {
  const f = C, some = m.level > 0.5, fine = m.level > 1, W = (u, y0, y1) => sash(u, u + 0.92, y0, y1, [2, 2], { deep: 0.12, frame: 0.085 }), ups = [1.28, 3.61, 5.97].map((u) => W(u, 6.81, 7.9)), lows = [1.28, 3.61, 5.97].map((u) => W(u, 4.85, 5.95));
  part(m, f, { a: 0, b: CL, mid: CM, top: CR, front: CF, back: CB, how: DUSK, rear: PALE, holes: { front: [...ups, ...lows] }, slates: NEWISH, spout: WHITE, board: WHITE, seed: 151 }); sills(m, f, [...ups, ...lows]);
  { const g = f.across(CL, 0, 1), v = (y) => -(CM - (CR - Math.min(y, CR)) / 0.66) - 0.15; part(m, g, { a: 2.5, b: 11.9, mid: -1.75, top: 9.6, front: [0, 8.1], back: [-3.4, 8.1], how: m.level > 1 ? DUSK : null, look: DUSK.look, rear: PALE, walls: [0, 1], ends: [null, 'wall'], slates: NEWISH, cut: { left: v }, spout: WHITE, board: WHITE, seed: 155 }); granite(m, g, { u0: 4.9, u1: 11.9, y0: FOOT, top: [[4.9, 8.04], [11.9, 8.04]], holes: some ? [W(6.4, 6.6, 7.7), W(9.6, 6.6, 7.7), W(6.4, 4.8, 5.9), W(9.6, 4.8, 5.9)] : [] }, 'coursed', { ...DUSK, seed: 156 }); }
  part(m, f, { a: 0, b: 5.7, mid: -13.85, top: 9.6, front: [-11.85, 8.2], back: [-15.9, 8.2], look: PALE, slates: NEWISH, spout: WHITE, board: WHITE, seed: 161, holes: some ? { back: [W(-4.4, 6.7, 7.8), W(-2, 6.7, 7.8)], left: [W(-14.4, 6.7, 7.8)] } : {} });
  { const y = 6.5, look = PALE; m.flat(f, [[0, -5, y], [5.5, -5, y], [5.5, -11.9, y], [0, -11.9, y]], [0, 0, 1], of('concrete', 0x8d9294)); m.wall(f.across(0, 0, -1), { u0: -11.9, u1: -5, y0: FOOT, top: [[-11.9, y + 0.12], [-5, y + 0.12]], look, holes: some ? [W(-10.5, 4.8, 5.9), W(-7.5, 4.8, 5.9)] : [] }); }
  if (fine) pipe(m, f, 0.14, 0, 4.0, 7.9, WHITE, 0.22);
}

// ---- the tall house with the porch
const HL = 11.18, HM = -2.49, HR = 11.52, HF = [0, 9.57], HB = [-6.35, 8.8], HJ = 10.17, HI = 1.29;
function tall(m) {
  const f = H, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, up = [[1.86, 2.8], [4.97, 5.9], [7.92, 8.86]].map(([a, b]) => sash(a, b, 7.6, 9.05, [3, 4], { deep: 0.06, frame: 0.095 })), low = [sash(1.66, 3.08, 4.9, 6.55, [5, 4], { deep: 0.06, frame: 0.09 }), sash(7.92, 8.96, 5.22, 6.62, [3, 4], { deep: 0.06, frame: 0.09 })];
  const fs = (HR - HF[1]) / -HM, bs = (HR - HB[1]) / (HM - HB[0]), kf = HM + (HR - HJ) / fs, kb = HM - (HR - HJ) / bs, over = 0.2;
  granite(m, f, { u0: 0, u1: HL, y0: FOOT, top: [[0, HF[1] - 0.06], [HL, HF[1] - 0.06]], holes: [...up, ...low] }, 'coursed', { ...SQUARED, seed: 171 }); m.wall(f.back(0, 0), { u0: -HL, u1: 0, o: -HB[0], y0: FOOT, top: [[-HL, HB[1] - 0.06], [0, HB[1] - 0.06]], look: PALE, holes: some ? [sash(-4.2, -3.3, 7.2, 8.3, [2, 2], { deep: 0.1 }), sash(-4.2, -3.2, 4.9, 6.1, [2, 2], { deep: 0.1 })] : [] });
  for (const [g, k, s] of [[f.across(0, 0, -1), 1, 173], [f.across(HL, 0, 1), -1, 174]]) { const top = [[HB[0], HB[1] - 0.06], [kb, HJ - 0.05], [kf, HJ - 0.05], [0, HF[1] - 0.06]].map(([o, y]) => [k * o, y]).sort((a, b) => a[0] - b[0]); granite(m, g, { u0: top[0][0], u1: top[3][0], y0: FOOT, top }, 'coursed', { ...SQUARED, seed: s }); halfHip(m, g, [k * kb, k * kf].sort((a, b) => a - b), k * HM, HJ, HI, HR, { ...THICK, seed: s }); }
  const hips = { left: [HJ, HI], right: [HJ, HI] }; for (const [s, end, fall] of [[1, HF, fs], [-1, HB, bs]]) { const o = end[0] + s * over, y = end[1] - over * fall; side(m, f, -0.06, HL + 0.06, [HM, HR], [o, y], { hips, ...THICK, seed: 175 + s }); if (!some) continue; m.box(f, -0.06, HL + 0.06, Math.min(o - s * 0.05, o - s * 0.02), Math.max(o - s * 0.05, o - s * 0.02), y - 0.06, y, WHITE, { under: true, back: true }); m.flat(f, [[0, end[0], y - 0.06], [HL, end[0], y - 0.06], [HL, o, y - 0.06], [0, o, y - 0.06]], [0, 0, -1], WHITE); if (near) gutter(m, f, -0.06, HL + 0.06, o - s * 0.02, y - 0.01, WHITE, s); else if (fine) m.box(f, -0.06, HL + 0.06, Math.min(o, o + s * 0.11), Math.max(o, o + s * 0.11), y - 0.08, y + 0.02, WHITE, { under: true, back: true }); }
  if (fine) { ridge(m, f, HI - 0.1, HL - HI + 0.1, HM, HR + 0.08, fs, of('concrete', 0x8a8478), { r: 0.1 }); for (const [u, k] of [[0, 1], [HL, -1]]) for (const o of [kf, kb]) m.mesh.bar(f.at(u - k * 0.02, o, HJ + 0.06), f.at(u + k * HI, HM, HR + 0.07), 0.06, of('concrete', 0x8a8478), 7); }
  stack(m, f, 10.55, 11.35, -3.5, -2.6, 9.9, 12.35, [[10.95, -3.05, 0.5]], { how: SQUARED, seed: 177, band: 11.95 });
  sills(m, f, [...up, ...low]); if (some) for (const h of low) box(m, f, h.u0 - 0.2, h.u1 + 0.2, -0.1, 0.014, h.y1, h.y1 + 0.24, of('concrete', 0x7d7468), 0.03);
  if (fine) { m.mesh.bar(f.at(3.5, 0.03, 9.2), f.at(3.5, 0.03, 6.9), 0.012, IRON, 5); m.mesh.bar(f.at(3.5, 0.03, 6.9), f.at(3.47, 0.03, 5.0), 0.012, IRON, 5); m.mesh.bar(f.at(HL - 0.14, 0.07, 4.45), f.at(HL - 0.14, 0.07, 9.1), 0.045, WHITE, 10); box(m, f, HL - 0.26, HL - 0.02, 0, 0.2, 9.08, 9.32, WHITE); }
  porch(m); westWing(m);
}
function porch(m) {
  const f = H, fine = m.level > 1, [a, b, o, mid, apex, eave] = [3.84, 7.0, 1.88, 5.42, 7.5, 6.27], g = new Frame(f.at(0, o, 0)[0], f.at(0, o, 0)[2], ...f.t), d = { u0: 4.97, u1: 5.93, y0: 4.5, y1: 6.46, style: 'door', leaf: 'half', panes: [2, 2], paint: gloss(0x95643a, 'varnish'), frame: gloss(0x8d5d34, 'varnish'), deep: 0.18, sill: false, step: false, metal: IRON };
  granite(m, g, { u0: a, u1: b, y0: FOOT, top: [[a, eave], [mid, apex], [b, eave]], holes: [d] }, 'coursed', { ...SQUARED, seed: 181 }); granite(m, f.across(a, 0, -1), { u0: 0, u1: o, y0: FOOT, top: [[0, eave], [o, eave]] }, 'coursed', { ...SQUARED, seed: 182 }); granite(m, f.across(b, 0, 1), { u0: -o, u1: 0, y0: FOOT, top: [[-o, eave], [0, eave]] }, 'coursed', { ...SQUARED, seed: 183 });
  const q = f.across(mid, 0, -1); for (const s of [1, -1]) slated(m, q, { left: () => 0, right: () => o - 0.1, top: [0, apex - 0.05], foot: [-s * (s > 0 ? b - mid : mid - a) * 1.07, eave - 0.13], seed: 185 + s, ...THICK }); if (m.level < 1) return;
  // stones along its gable, set flat, a little proud; the dark stone over the door, a round white lamp, a lantern, the plank of driftwood
  for (const [s, e] of [[-1, a], [1, b]]) { const L = Math.hypot(e - mid, apex - eave), n = fine ? 5 : 1, c = Math.abs(e - mid) / L, k = (apex - eave) / L; for (let i = 0; i < n; i++) block(m, g, (L * i) / n + 0.01, (L * (i + 1)) / n - 0.01, -0.24, 0.05, 0, 0.11, of('concrete', [0x857b6c, 0x8f8576, 0x7b7264][i % 3]), { back: true, c: 0.02, way: ([u, p, y]) => [mid + s * (u * c * 1.06 + y * k * 0.3), p, apex - u * k * 1.06 + y * 0.95] }); } box(m, g, 4.75, 6.1, -0.2, 0.016, 6.46, 6.72, of('concrete', 0x5f5850), 0.03); box(m, g, 4.85, 4.97, -0.2, 0.012, 4.3, 6.46, of('concrete', 0x5f5850), 0.02); box(m, g, 5.93, 6.05, -0.2, 0.012, 4.3, 6.46, of('concrete', 0x5f5850), 0.02); box(m, g, 4.8, 6.1, -0.2, 0.4, 4.2, 4.46, CAPS[1], 0.03);
  if (!fine) return; const [x, , z] = g.at(5.42, 0.05, 0), ball = gloss(0xe9e7df); m.mesh.lathe({ x, z, sides: 14, rings: [[0.001, 6.92], [0.07, 6.95], [0.1, 7.02], [0.07, 7.09], [0.001, 7.12]], ...ball }); box(m, g, 5.18, 5.66, 0, 0.03, 6.76, 6.87, of('concrete', 0x4a4238), 0.01); carriageLamp(m, g, 4.6, 0, 6.5); const P = [[6.15, 5.98], [6.25, 6.13], [6.55, 6.16], [6.84, 6.1], [6.92, 5.98], [6.8, 5.86], [6.5, 5.83], [6.24, 5.86]]; m.flat(g, P.map(([u, y]) => [u, 0.05, y]), [0, 1, 0], of('concrete', 0x9c7a52)); P.forEach((p, i) => { const r = P[(i + 1) % P.length]; m.flat(g, [[...[p[0], 0, p[1]]], [r[0], 0, r[1]], [r[0], 0.05, r[1]], [p[0], 0.05, p[1]]], [(p[0] + r[0]) / 2 - 6.5, 0, (p[1] + r[1]) / 2 - 6], of('concrete', 0x7d5f3e)); });
}
function westWing(m) { // set back from the front, lower, of smaller stone; its white windows in the gable
  const f = H, some = m.level > 0.5, fine = m.level > 1; part(m, f, { a: HL, b: 14, mid: -3.8, top: 10.4, front: [-0.95, 8.3], back: [-6.3, 8.4], how: { ...SQUARED, high: [0.13, 0.22], long: [0.16, 0.36] }, rear: PALE, ends: [null, 'wall'], slates: THICK, spout: WHITE, board: WHITE, seed: 191, holes: { front: [sash(12.1, 12.95, 7.1, 8.1, [2, 2], { deep: 0.1 })], right: [sash(3.1, 4.5, 7.3, 8.6, [6, 4], { deep: 0.08 }), ...(some ? [sash(2.5, 3.2, 5.1, 6.2, [2, 3], { deep: 0.1 }), sash(4.6, 5.3, 5.1, 6.2, [2, 3], { deep: 0.1 })] : [])] } });
  if (fine) { m.mesh.bar(f.at(13.86, -0.88, 4.45), f.at(13.86, -0.88, 8.0), 0.045, WHITE, 10); pipe(m, f.across(14, 0, 1), 5.9, 0, 4.5, 8.2, WHITE); }
}
// Its wing at the back, which joins it to the terrace, with low rooms on either side (993655864).
function backWing(m) {
  const g = H.across(11.2, 0, 1), some = m.level > 0.5; // u runs back from the front
  part(m, g, { a: 5.0, b: 11.6, mid: -2.1, top: 10.85, front: [0, 9.1], back: [-4.6, 8.8], look: PALE, ends: [null, null], slates: THICK, spout: WHITE, board: WHITE, seed: 201, cut: { left: (y) => 2.49 + (HR - Math.min(y, HR)) / 0.705 - 0.15 }, holes: some ? { front: [sash(7.6, 8.5, 7.5, 8.6, [2, 2], { deep: 0.1 })], back: [sash(-9.6, -8.6, 7.4, 8.5, [2, 2], { deep: 0.1 })] } : {} });
  // west: a white garden room under glass; east: a flat-roofed room
  { const [o, y0, y1] = [2.8, 6.6, 7.35]; m.wall(g, { u0: 6.4, u1: 10.9, o, y0: FOOT, top: [[6.4, y0], [10.9, y0]], look: of('render', 0xe9e8e2), holes: some ? [{ u0: 6.7, u1: 10.6, y0: 5.0, y1: 6.4, style: 5, paint: WHITE, deep: 0.05, sill: false }] : [] }); for (const [u, s] of [[6.4, -1], [10.9, 1]]) m.flat(g, [[u, 0, FOOT], [u, o, FOOT], [u, o, y0], [u, 0, y1]], [s, 0, 0], of('render', 0xe9e8e2)); m.flat(g, [[6.35, o + 0.1, y0], [10.95, o + 0.1, y0], [10.95, 0, y1], [6.35, 0, y1]], [0, 0.25, 1], gloss(0x9db0b6, 'grey')); if (m.level > 1) for (let u = 6.4; u < 11; u += 0.75) m.mesh.bar(g.at(u, o + 0.1, y0 + 0.03), g.at(u, 0, y1 + 0.03), 0.025, WHITE, 5); }
  { const o = -6.5, y = 7.3; m.wall(g.back(0, 0), { u0: -11.2, u1: -6.3, o: -o, y0: FOOT, top: [[-11.2, y], [-6.3, y]], look: PALE, holes: some ? [sash(-9.4, -8.2, 5.0, 6.2, [2, 2], { deep: 0.1 })] : [] }); m.flat(g, [[6.3, o, y], [11.2, o, y], [11.2, -4.6, y], [6.3, -4.6, y]], [0, 0, 1], of('concrete', 0x8d9294)); m.flat(g, [[6.3, o, FOOT], [6.3, -4.6, FOOT], [6.3, -4.6, y], [6.3, o, y]], [-1, 0, 0], PALE); }
}
// Before the tall house: its wall of round stones with a gate of sawn boards in it, and the clipped hedge behind the wall on both sides.
function yard(m) {
  const f = H, fine = m.level > 1, near = m.level > 2, G0 = 4.52, G1 = 5.82, o = 3.3; stones(m, f, [[-0.75, 0.25], [-0.75, 3.15], [G0 - 0.02, o]], { foot: (t) => 4.0 + 0.005 * t, high: 0.84, wide: 0.45, seed: 211 }); stones(m, f, [[G1 + 0.02, o], [9, 3.65], [13, 3.75], [17.7, 3.6], [18.1, 0.5], [17.6, -3]], { foot: () => 4.03, high: 0.88, wide: 0.45, seed: 215 });
  if (m.level > 0.5) { const PINE = [0xa98f66, 0x9c8158, 0xb49a71].map((c, i) => timber(f, c, 'y', i * 3.1)), y = 4.2; for (const [a, b] of [[G0, G0 + 0.1], [G1 - 0.1, G1]]) box(m, f, a, b, o - 0.05, o + 0.05, y - 0.3, y + 1.06, PINE[1]); const a = G0 + 0.12, b = G1 - 0.12, n = 9, w = (b - a) / n; for (let i = 0; i < n; i++) box(m, f, a + i * w + 0.011, a + (i + 1) * w - 0.011, o + 0.0, o + 0.022, y, y + 1.0, PINE[i % 3], 0.004); for (const h of [0.12, 0.83]) box(m, f, a, b, o - 0.03, o, y + h, y + h + 0.1, PINE[2]); if (fine) for (const s of [-1, 1]) { const c = (a + b) / 2, L = Math.hypot((b - a) / 2, 0.6), e = [s * ((b - a) / 2 / L), 0.6 / L]; block(m, f, 0, L, o + 0.022, o + 0.046, -0.045, 0.045, PINE[0], { back: true, c: 0.003, way: ([p, q, r]) => [c + s * 0.02 + e[0] * p - e[1] * s * r, q, y + 0.9 - e[1] * p - Math.abs(e[0]) * r] }); } if (fine) box(m, f, G1 - 0.2, G1 - 0.08, o + 0.05, o + 0.06, y + 0.86, y + 0.9, IRON, 0.002); }
  const at = (u, p) => [f.at(u, p, 0)[0], f.at(u, p, 0)[2], 4.3]; hedge(m, [at(9.3, 2.8), at(13, 2.85), at(17.2, 2.8)], { high: 2.15, wide: 1.25 }); hedge(m, [at(16.6, 2.3), at(16.7, -2.4)], { high: 2.15, wide: 1.25 });
  if (!fine) return; // driftwood on the wall by the gate
  const DRIFT = of('concrete', 0xa69e92), P = [[6.0, 5.0], [6.25, 5.12], [6.5, 5.06], [6.85, 5.2]]; for (let i = 1; i < P.length; i++) m.mesh.bar(f.at(P[i - 1][0], o, P[i - 1][1]), f.at(P[i][0], o + 0.03, P[i][1]), 0.1 - i * 0.02, DRIFT, 9); m.mesh.bar(f.at(6.25, o, 5.1), f.at(6.08, o + 0.05, 5.42), 0.05, DRIFT, 7); m.mesh.bar(f.at(6.5, o, 5.06), f.at(6.45, o - 0.05, 4.78), 0.045, DRIFT, 7);
}

const made = (...does) => (mesh, lod, b, Maker) => { const m = new Maker(mesh, lod); for (const d of does) d(m); };
export const postBoxLane = made(lane);
export const OLD_TOWN_STREET = {
  993655855: made(row, forecourt, (m) => { pavement(m, -10.5, 15.06); lamp(m, R, 14.55, 0.4, 3.8); grow(m, 'oldtownrow'); const top = R.at(-6, -1, 12.5); slack(m, top, B.at(0.42, 1.95, 10.7), 0.9); slack(m, top, R.at(0.3, -2, 10.3), 0.15); slack(m, top, R.at(6.2, 0.1, 7.7), 0.3); }),
  233134933: made(endPair, (m) => pavement(m, 15.06, 31)), 347600676: made(barn, fork, (m) => grow(m, 'oldtownbarn')), 233166479: made(corner), 993655868: made(tall, yard, farKerb, (m) => grow(m, 'oldtownporch')), 993655864: made(backWing),
};
