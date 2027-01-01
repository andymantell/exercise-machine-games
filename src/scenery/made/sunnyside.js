// Sunnyside Farm's house, St Mary's (P1503, w390488868): a tall granite front over a field of narcissi, two slate-hung dormers, plain sashes two panes across.
// Solved from one photograph with the laser survey: 10 m long, its eaves at 30.1 and its ridge at 33.9 m above the sea. Read off the photograph: the openings, the dark line of a ledge over the ground floor, the pale patch of newer slates, the stacks' one pot each in view.
// Judged: what the hedge hides (the lower half of the ground floor, its right-hand window), both ends, the back, and the low wing behind, whose size is the map's and height the survey's.
// u runs along the front from its left end as seen from the field, o out from it; heights are above mean sea level.
import { field } from '../flowerfield.js';
import { blunt, hewn, oldwall } from '../hewn.js';
import { block, gutter, pipe, ridge } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { boxSash as sash } from '../kit/windows.js';
import { chimneyPot as pot } from '../kit/chimneys.js';
import { gloss, of } from '../kit/basics.js';

const F = new Frame(1516.05, -1139.68, 0.9722, -0.234), L = 10.02, FOOT = 23.6, FLOOR = 24.5, R = 33.91, E = 30.13, EO = 0.11, MID = -4.94, BACK = -9.85, FALL = (R - E) / (EO - MID), slope = (o) => R - FALL * Math.abs(o - MID);
const FRAME = gloss(0x3d414f, 'grey'), WHITE = gloss(0xe2e4e2), SPOUT = gloss(0xc9cdd0), SLATEHUNG = of('slate', 0x464f63), CHEEK = of('slate', 0x3f4654), NAVY = gloss(0x3a4358, 'grey'), LEADED = of('concrete', 0x4a4a4c), SILL = of('concrete', 0x8c867d), CEMENT = of('concrete', 0x8b8780), CREST = of('concrete', 0x9a968f), CLAY = of('concrete', 0xa39d90), MORTAR = of('concrete', 0x8a8072), WALLED = of('coursed', 0x8b8274);
const TONES = [0x8c8374, 0x958a7a, 0x7e766a, 0x9d9282, 0x887d6c, 0x77706a, 0xa0957f, 0x85796a, 0x918b82, 0x8f7f69].map(lin), GREYED = TONES.map((c) => { const g = (c[0] + c[1] + c[2]) / 3; return c.map((v) => (v * 0.6 + g * 0.4) * 0.8); });
const SLATES = { slate: [0x66656b, 0x706f73, 0x5d5c62, 0x78767a], growth: [0x7c7458, 0x867c5c, 0x6e6750, 0x8d8364] }, NEWER = { slate: [0x94939a, 0x9c9ba1, 0x8c8b93, 0xa3a1a6], growth: [0x8c8878, 0x959080, 0x85816f, 0x9a9584] };
const win = (u0, u1, y0, y1) => sash(u0, u1, y0, y1, 2, { paint: FRAME, frame: 0.065, deep: 0.13 });

function house(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, B = F.back(0, 0);
  const up = [win(2.0, 3.1, 27.97, 29.7), win(4.68, 5.68, 27.97, 29.7), win(7.38, 8.4, 27.97, 29.7)], low = [win(2.0, 3.15, 25.5, 27.26), win(7.35, 8.5, 25.5, 27.26)];
  const door = { u0: 4.75, u1: 5.7, y0: FLOOR, y1: 26.88, style: 'door', leaf: 'half', panes: [1, 1], paint: WHITE, frame: WHITE, deep: 0.13, step: false, sill: false }, fan = { u0: 4.75, u1: 5.7, y0: 26.98, y1: 27.26, style: 'one', paint: FRAME, frame: 0.035, deep: 0.13, ajar: false, sill: false }, holes = [...up, ...low, door, fan];
  const stones = (f, wall, cell, seed, more = {}) => oldwall(m, f, wall, { tones: near ? TONES : GREYED, mortar: MORTAR, fit: true, pale: 0.12, seed, cell: near ? cell : undefined, high: near ? [0.17, 0.3] : [0.25, 0.4], long: near ? [1.1, 2.5] : [1.5, 2.9], slips: near ? 0.25 : 0, joint: 0.012, ...more });
  const caps = [...up, ...low, fan].map((w, i) => ({ u0: w.u0 - 0.22 - 0.06 * (i % 2), u1: w.u1 + 0.22 + 0.05 * (i % 3), y0: w.y1, y1: w.y1 + 0.27 })), top = slope(0) - 0.05;
  stones(F, { u0: 0, u1: L, y0: near ? 24.0 : FOOT, top: [[0, top], [L, top]], holes }, 0.08, 3, { skip: caps });
  if (fine) caps.forEach((q, i) => hewn(m, F, blunt(q.u0, q.u1, q.y0, q.y1, i + 2), { color: lin([0x9a9388, 0xa09889, 0x938c82][i % 3]) }, { seed: 5 + i * 3.1, pale: 0.15, cell: 0.08 }));
  if (some) for (const w of [...up, ...low]) m.box(F, w.u0 - 0.12, w.u1 + 0.12, -0.12, 0.07, w.y0 - 0.11, w.y0, SILL, { under: true });
  if (fine) { block(m, F, 4.72, 5.73, -0.14, -0.06, 26.88, 26.98, WHITE, { c: 0.006 }); block(m, F, 0.7, 8.95, -0.02, 0.05, 27.76, 27.8, LEADED, { c: 0.008 }); block(m, F, 4.5, 5.95, -0.1, 0.45, 24.0, FLOOR - 0.02, SILL, { c: 0.02, back: true }); }
  // the ends and the back
  const gable = [[BACK, slope(BACK)], [MID, R], [0, slope(0)]].map(([o, y]) => [o, y - 0.05]), attic = (u) => win(u - 0.35, u + 0.35, 31.0, 32.1);
  stones(F.across(0, 0, -1), { u0: BACK, u1: 0, y0: near ? 24.0 : FOOT, top: gable, holes: [attic(-3.4)] }, 0.15, 11); stones(F.across(L, 0, 1), { u0: 0, u1: -BACK, y0: near ? 24.0 : FOOT, top: gable.map(([o, y]) => [-o, y]).reverse(), holes: [attic(3.4)] }, 0.15, 17);
  m.wall(B, { u0: -L, u1: 0, o: -BACK, y0: FOOT, top: [[-L, slope(BACK) - 0.05], [0, slope(BACK) - 0.05]], look: WALLED, holes: [win(-8.6, -7.7, 28.2, 29.6), win(-2.3, -1.4, 28.2, 29.6), win(-5.4, -4.7, 28.6, 29.8), win(-9.3, -8.5, 25.6, 26.9), win(-2.2, -1.2, 25.6, 26.9)] });
  // the roof: old slates, browner to the right, with a patch of newer ones by the left dormer
  const grown = lichen({ ridge: 0.3, all: 0.13, right: 0.5, long: L, seed: 5 }), flat = { left: () => -0.08, right: () => L + 0.08, ...SLATES, gauge: near ? 0.19 : 0.24, wide: 0.3, grown };
  slated(m, F, { ...flat, top: [MID, R], foot: [EO, E], seed: 3 }); slated(m, F, { ...flat, top: [MID, R], foot: [BACK - 0.11, slope(BACK - 0.11)], gauge: 0.26, wide: 0.4, seed: 7 });
  if (fine) slated(m, F, { ...flat, ...NEWER, left: () => 0.5, right: (v) => 1.78 - 0.16 * v, top: [-2.85, slope(-2.85)], foot: [-1.22, slope(-1.22)], thick: 0.042, grown: () => 0.1, seed: 9 }); ridge(m, F, 0.2, L - 0.2, MID, R + 0.1, FALL, CREST, { long: 0.32 });
  if (near) gutter(m, F, -0.05, L + 0.05, 0.06, E - 0.01, SPOUT); else if (some) m.box(F, -0.05, L + 0.05, 0.03, 0.17, E - 0.1, E + 0.01, SPOUT, { under: true });
  if (near) { m.box(F, -0.02, L + 0.02, -0.02, 0.05, E - 0.16, E - 0.03, LEADED, { under: true }); gutter(m, B, -L, 0, -BACK + 0.06, slope(BACK) - 0.1, SPOUT); pipe(m, B, -L + 0.3, -BACK + 0.02, FLOOR, slope(BACK) - 0.2, SPOUT, 0.1); }
  // dormers: slate-hung faces and cheeks, dark boards up a steep gable, a little point on its top
  for (const [a, b] of [[2.2, 3.14], [6.87, 7.82]]) {
    m.dormer(F, -0.55, { ...sash(a, b, 30.7, 32.03, 2, { paint: NAVY, frame: 0.06, deep: 0.04 }), peak: 0.66, into: 3.0, wide: 0.17, foot: 0.2, look: SLATEHUNG, cheeks: CHEEK, cover: of('slate', 0x50545d), trim: NAVY, lip: 0.17, over: 0.12, eave: 0.14, ridge: NAVY });
    if (fine) { m.box(F, a - 0.19, b + 0.19, -0.6, -0.48, 30.6, 30.67, NAVY, { under: true }); m.box(F, a - 0.3, b + 0.3, -0.5, -0.28, 30.42, 30.475, of('concrete', 0x8d8f95), { back: true }); m.mesh.bar(F.at((a + b) / 2, -0.45, 32.8), F.at((a + b) / 2, -0.45, 33.02), 0.025, NAVY, near ? 6 : 3); }
  }
  // the stacks at either end, deeper than they are wide, rendered, with two pots one behind the other
  for (const [u0, u1, topmost, moss] of [[-0.06, 0.46, 34.6, 0], [L - 0.5, L + 0.04, 34.52, 1]]) {
    const o0 = MID - 0.72, o1 = MID + 0.72, c = (u0 + u1) / 2, b = (g, y0, y1, look, k) => block(m, F, u0 - g, u1 + g, o0 - g, o1 + g, y0, y1, look, { c: k, back: true }), CAP = moss ? of('concrete', 0x8a8258) : CEMENT;
    if (!fine) m.box(F, u0, u1, o0, o1, R - 1, topmost, CEMENT, { back: true }); else { b(0, R - 1, topmost - 0.5, CEMENT, 0.02); b(0.06, topmost - 0.5, topmost - 0.22, moss ? of('concrete', 0x807868) : CEMENT, 0.02); b(-0.03, topmost - 0.22, topmost - 0.08, CAP, 0.06); b(-0.1, topmost - 0.09, topmost + 0.02, CAP, 0.05); }
    for (const o of [MID - 0.36, MID + 0.36]) pot(m, F, c, o, topmost, 0.66, CLAY, 0.135);
  }
  // the low wing behind, its ridge running out from the back wall
  const [a, b, far, peak, low2] = [3.2, 7.5, -16, 28.15, 26.9], mid = (a + b) / 2, G = F.across(mid, 0, 1), half = (b - a) / 2;
  m.wall(B, { u0: -b, u1: -a, o: -far, y0: FOOT, top: [[-b, low2], [-mid, peak - 0.05], [-a, low2]], look: WALLED, holes: [win(-mid - 0.5, -mid + 0.5, 25.5, 26.6)] });
  m.wall(F.across(a, 0, -1), { u0: far, u1: BACK, y0: FOOT, top: [[far, low2], [BACK, low2]], look: WALLED, holes: [win(-14.6, -13.7, 25.5, 26.5), { u0: -12.3, u1: -11.4, y0: 24.75, y1: 26.7, style: 'door', leaf: 'boards', paint: NAVY, frame: NAVY, deep: 0.1, sill: false, step: false }] }); m.wall(F.across(b, 0, 1), { u0: -BACK, u1: -far, y0: FOOT, top: [[-BACK, low2], [-far, low2]], look: WALLED, holes: [win(11.4, 12.3, 25.5, 26.5), win(13.8, 14.7, 25.5, 26.5)] });
  m.roof(G, { u0: -BACK, u1: -far + 0.1, ridge: peak, front: [half, low2], back: [-half, low2], cover: of('slate', 0x66656b), eaves: 0.12, gutter: true, tiles: CREST, spout: SPOUT });
}

const GROUND = {at:[1496,-1134],step:4,rows:[[23.18,23.5,23.72,23.66,23.82,23.74,23.92,23.82,23.82,23.3,22.52],[23.38,23.58,23.54,23.28,23.3,23.34,23.28,23.38,23.48,23.06,22.42],[23.44,23.74,23.2,23,22.96,22.94,22.96,22.9,23.06,22.72,22.24],[23.16,22.96,22.84,22.9,22.62,22.64,22.66,22.68,22.6,22.2,21.8],[22.62,22.54,22.44,22.64,22.48,22.4,22.32,22.44,22.4,22.02,21.56],[22.2,22.18,22.1,22.12,22.44,22.16,22.08,22.12,22.16,21.94,21.44],[22.02,21.7,21.76,21.78,21.88,21.88,21.84,21.82,21.84,21.76,21.36],[21.32,21.26,21.36,21.44,21.44,21.62,21.5,21.44,21.48,21.46,21.04],[20.9,20.88,20.92,21.06,21.1,21.12,21.12,21.14,21.08,21.16,20.88],[20.54,20.5,20.54,20.64,20.74,20.76,20.82,20.9,20.78,20.74,20.6],[20.24,20.12,20.18,20.22,20.36,20.44,20.44,20.64,20.42,20.34,20.28]]};
// Its far edge runs along the garden hedge, its west side along the lane's; the mown way goes round its east side. How far it goes south of where the photographer stood is not known: it ends there.
const FIELD = { ring: [[1503, -1128.6], [1528.2, -1129.6], [1530.9, -1120], [1532.6, -1106.5], [1532.3, -1101.2], [1530.4, -1099.9], [1517.5, -1099.5], [1511.8, -1115.5], [1508.2, -1121.5]], along: [0.545, 0.839], gap: 0.9, ground: GROUND, high: 0.5, seed: 9, from: [1531.7, -1099.5], beside: 7 };

export const SUNNYSIDE = { 390488868: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); field(m, FIELD); } };
