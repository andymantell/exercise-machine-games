// The terrace on Garrison Hill, Hugh Town, over Porthcressa: six small houses of about 1970 looking east, each with a glazed front on a terrace and a balcony set back in the floor above. From the south: OpenStreetMap 992434073 (Great Ganilly),
// 232913824, 992434074, ..075, ..076 and ..077. The arrow of P1430 ("Haycocks") points at the third.
// Read from P1549 (the first two fronts, standing on the terrace), P44 (the roof and the backs, from the Garrison's wall), P447 (the whole front with a long lens from Buzza Hill) and P1430 (the same, smaller); four cameras solved together with the
// laser survey. P1549 is a very wide lens close to the wall, and fits only to some 6 pixels: what it shows is right, its sizes to about 0.15 m. P447 has 5 pixels to a metre.
// Judged: the ground floors of the last four and what stands on their terraces, the panes behind the balconies, the wall and planting below the terraces, the backs below the eaves of the first two houses, the sheds' doors.
// u runs along the front from the south corner northward; o out to the east; heights are above mean sea level.
import { chance, gutter } from '../kit.js';
import { plant } from '../garden.js';
import { Frame } from '../parts.js';
import OWN from './own.gen.js';
import { built, flipped, gloss, of } from '../kit/basics.js';
import { bentPipe, downpipe, nameplate, wallDish } from '../kit/fittings.js';
import { bigFlags } from '../kit/ground.js';
import { uprightBars } from '../kit/metal.js';
import { flatRoom } from '../kit/porches.js';
import { lappedTiles } from '../kit/roofs.js';
import { plainAfar } from '../kit/walls.js';
import { glassLeaf, panelFront } from '../kit/windows.js';

const T = new Frame(103.578, -491.811, -0.0711964, -0.99746232), B = T.back(0, 0);
const WHITE = gloss(0xeef0ef), CREAM = of('render', 0xc2bcb0), PALE = of('render', 0xd9d6cc), LIME = of('render', 0xe6e7e6), GABLE = of('render', 0xe0dccb), SLAB = of('concrete', 0x95907f), STEEL = gloss(0x7b8488, 'grey', 150), GREY = gloss(0x8e959a, 'grey', 140), DARKPIPE = gloss(0x4a4d50, 'grey'), SLATESILL = of('slate', 0x4b4d52), SOFFIT = of('render', 0x8f8a80), PANEL = of('concrete', 0x1b1f26), FELT = of('concrete', 0x9a9b98), PALEFELT = of('concrete', 0xb4bdc4), GREEN = gloss(0x38695f, 'green', 120), BLUE = gloss(0x243f66, 'blue', 60), CAP = of('concrete', 0x675848);
const PAVING = [0xa39b8c, 0x9c9485, 0xa9a192, 0x9f9789].map((c) => of('concrete', c));
const FLOOR = 18.81, DECK = 21.5, HEAD = 23.45, LOWHEAD = 21.2, EAVE = [0.35, 23.76], MID = [-4.25, 25.66], REAR = [-8.85, 23.72], BACK = -8.72, EDGE = 1.97, RAIL = 1.84, BED = 15.9;

// a, b: where its front begins and ends; p, q: the same at the back (the party walls there are marked by the paint); bay: the opening of its front; door: the one on the terrace, from, to; lights: beside it; rear: windows behind [u0, u1, style];
// sheds: what stands in the yard [u0, u1, how far back, top, roof]; white: painted white behind, or before below the terrace.
const HOUSES = [
  { id: 992434073, a: 0, b: 4.91, p: 0, q: 4.6, bay: [1.33, 4.59], door: [1.33, 2.33], lights: [[2.33, 3.47], [3.47, 4.59]], open: [0.2, 0.18], rear: [[0.9, 2.1, 2], [3.0, 4.15, 2]], sheds: [[0.35, 3.3, -13.85, 22.72, FELT]] },
  { id: 232913824, a: 4.91, b: 9.69, p: 4.6, q: 9.2, bay: [5.23, 8.53], door: [7.35, 8.53], lights: [[5.23, 6.3], [6.3, 7.35]], open: [0.17, 0], ajar: true, glazed: true, rear: [[5.1, 6.25, 2], [7.5, 8.7, 2]], sheds: [[6.65, 9.35, -15.4, 22.72, FELT]] },
  { id: 992434074, a: 9.69, b: 14.3, p: 9.2, q: 13.8, bay: [10.84, 14.03], door: [10.84, 11.8], lights: [[11.8, 12.95], [12.95, 14.03]], rear: [[10.1, 11.25, 2], [12.3, 13.42, 2]], sheds: [[9.45, 12.45, -13.85, 22.76, FELT]] },
  { id: 992434075, a: 14.3, b: 18.97, p: 13.8, q: 18.43, bay: [14.56, 17.89], door: [16.9, 17.89], lights: [[14.56, 15.75], [15.75, 16.9]], white: true, rear: [[14.37, 15.51, 2], [16.6, 18.27, [0.37]]], sheds: [[15.65, 18.33, -13.7, 22.72, FELT]] },
  { id: 992434076, a: 18.97, b: 23.68, p: 18.43, q: 22.87, bay: [20.05, 23.35], door: [20.05, 21.05], lights: [[21.05, 22.2], [22.2, 23.35]], limed: true, rear: [[18.53, 20.13, [0.62]], [21.27, 22.4, 2]], sheds: [[18.37, 21.35, -15.5, 22.8, PALEFELT]], lean: [21.4, 22.75, -13.9] },
  { id: 992434077, a: 23.68, b: 27.9, p: 22.87, q: 27.9, bay: [24.01, 27.22], door: [26.2, 27.22], lights: [[24.01, 25.1], [25.1, 26.2]], rear: [[23.36, 24.48, 2], [25.7, 26.85, 2]], sheds: [[24.9, 27.8, -13.85, 22.6, FELT]] },
];
HOUSES.forEach((h, i) => { h.n = i; });
const see = (m) => ({ some: m.level > 0.5, fine: m.level > 1, near: m.level > 2 });
const casement = (u0, u1, y0, y1, n, more) => ({ u0, u1, y0, y1, style: Array.isArray(n) ? { split: n } : { split: [0.5] }, make: 'casement', paint: WHITE, frame: 0.05, deep: 0.07, sill: false, ajar: false, ...more });

function front(m, h) {
  const { some, fine, near } = see(m), { a, b, bay: [p, q] } = h, hole = (y0, y1, deep) => ({ u0: p, u1: q, y0, y1, style: null, sill: false, deep }), look = h.n === 3 ? PALE : CREAM, D = 1.35;
  m.wall(T, { u0: a, u1: b, y0: FLOOR - 0.1, top: [[a, 23.72], [b, 23.72]], look, holes: some ? [hole(FLOOR, LOWHEAD, 0.13), hole(DECK, HEAD, h.glazed ? 0.08 : D)] : [] });
  if (!fine) for (const [u, w] of [[a, -1], [b, 1]]) m.flat(T, [[u, BACK, FLOOR], [u, 0, FLOOR], [u, 0, 23.72], [u, BACK, 23.72]], [w, 0, 0], look); // the party walls, which nobody sees between the houses: without them each alone is open from the side
  if (!some) { m.window(T, 0.02, { u0: p, u1: q, y0: DECK, y1: HEAD, style: 4, paint: h.glazed ? WHITE : GREY }); m.window(T, 0.02, { u0: p, u1: q, y0: 19.8, y1: LOWHEAD, style: 3, paint: WHITE }); return; }
  panelFront(m, T, -0.1, { u0: p, u1: q, y0: FLOOR + 0.06, y1: LOWHEAD, door: h.door, lights: h.lights, rail: 19.84, over: 20.85, kick: 19.02, open: h.open, leaf: !h.ajar, seed: 11 + h.n * 30 });
  if (h.ajar) { const [x, , z] = T.at(h.door[0] + 0.04, -0.06, 0), [v, , w] = T.at(h.door[0] - 0.1, 0.82, 0), g = new Frame(x, z, v - x, w - z); glassLeaf(m, g, 0, [0, 0.9], 19.0, 20.8, { low: 'panel', seed: 40, way: 1 }); }
  m.box(T, p - 0.02, q + 0.02, -0.08, 0.035, DECK - 0.25, DECK + 0.01, SLAB, { under: true }); // the edge of the floor above, bare concrete
  if (h.glazed) { // the balcony glassed in flush with the wall: four lights, small ones over, low ones under
    const at = [0, 0.25, 0.5, 0.75, 1].map((t) => p + (q - p) * t), rows = [[DECK, 22.34], [22.34, 23.16], [23.16, HEAD]]; if (!near) m.window(T, -0.06, { u0: p, u1: q, y0: DECK, y1: HEAD, style: { split: [0.25, 0.5, 0.75], vent: [0.84, 0.84, 0.84, 0.84] }, paint: WHITE }); else for (let i = 0; i < 4; i++) for (const [j, [y, z]] of rows.entries()) m.window(T, -0.06, { u0: at[i], u1: at[i + 1], y0: y, y1: z, style: 'one', make: 'casement', frame: 0.05, paint: WHITE, ajar: false, curtains: false, seed: 60 });
    if (fine) { m.box(T, p - 0.1, q + 0.05, 0, 0.13, DECK - 0.05, DECK + 0.01, WHITE, { under: true }); downpipe(m, T, 5.07, 0.03, FLOOR, DECK - 0.1, WHITE); }
  } else { m.window(T, -D + 0.01, { u0: p, u1: q, y0: DECK + 0.05, y1: HEAD - 0.1, style: { split: [0.3, 0.64] }, make: 'casement', paint: WHITE, frame: 0.075, ajar: false, seed: 61 + h.n }); uprightBars(m, T, [[p + 0.03, -0.06], [q - 0.03, -0.06]], DECK + 0.02, { high: 0.9, gap: 0.1, look: STEEL }); }
  if (!h.n && fine) nameplate(m, T, 1.08, 1.27, 20.43, 20.61, [['great', 20.535, 0.1], ['ganilly', 20.465, 0.125]], 0.04, 0.005); if (h.n === 1) wallDish(m, T, 9.25, 0, 21.75, gloss(0xe3e5e6), 0.33, -0.5);
  if (some) m.box(T, a, b, 0, EAVE[0] - 0.03, 23.6, 23.7, SOFFIT, { under: true }); if (near) gutter(m, T, a, b, EAVE[0] - 0.02, EAVE[1] - 0.02, GREY); else if (fine) m.box(T, a, b, EAVE[0] - 0.02, EAVE[0] + 0.08, EAVE[1] - 0.1, EAVE[1] - 0.02, GREY, { under: true }); if ([3, 5].includes(h.n)) m.pipe(T, h.n === 3 ? 14.3 : 23.9, 0, FLOOR, 23.6, WHITE);
}

function terrace(m, h) { // flags behind a rail, each house's own, on a wall over the hill
  const { some, fine } = see(m), { a, b } = h, wall = h.white ? LIME : PALE; if (some) bigFlags(m, T, a, b, -0.05, EDGE - 0.02, FLOOR, PAVING, { size: 0.62, deep: 0.3, seed: 5 + h.n }); else m.flat(T, [[a, 0, FLOOR], [b, 0, FLOOR], [b, EDGE, FLOOR], [a, EDGE, FLOOR]], [0, 0, 1], SLAB);
  m.wall(T, { u0: a, u1: b, o: EDGE, y0: BED, top: [[a, FLOOR - 0.16], [b, FLOOR - 0.16]], look: wall }); m.box(T, a, b, EDGE - 0.2, EDGE + 0.05, FLOOR - 0.18, FLOOR + 0.04, SLAB, { under: true }); if (!h.n || h.n === 5) { const u = h.n ? b : a, w = h.n ? 1 : -1; m.flat(T, [[u, -0.1, BED], [u, EDGE, BED], [u, EDGE, FLOOR], [u, -0.1, FLOOR]], [w, 0, 0], wall); }
  uprightBars(m, T, [[a, RAIL], [b, RAIL]], FLOOR, { high: 0.96, gap: 0.1, look: STEEL }); if (h.n < 5) { uprightBars(m, T, [[b, 0.12], [b, RAIL - 0.04]], FLOOR + 0.04, { high: 0.92, gap: 0.1, look: h.n === 2 ? WHITE : STEEL }); if (some) m.box(T, b - 0.05, b + 0.05, 0.02, RAIL, FLOOR - 0.02, FLOOR + 0.05, WHITE, { under: true }); } for (const [u, k] of [[a, !h.n], [b, h.n === 5]]) if (k) uprightBars(m, T, [[u, 0.1], [u, RAIL]], FLOOR, { high: 0.96, gap: 0.1, look: STEEL });
  if (fine && !h.n) pot(m, 4.62, 1.5, 0.19, 0.24, BLUE); if (fine && h.n === 1) for (const [u, o, r, k] of [[6.1, 1.4, 0.24, 0.42], [7.5, 1.38, 0.27, 0.46], [8.3, 1.45, 0.25, 0.44]]) pot(m, u, o, r, k, GREEN);
}
const pot = (m, u, o, r, high, look) => { const [x, , z] = T.at(u, o, 0), n = m.level > 2 ? 20 : 8, y = FLOOR; m.mesh.lathe({ x, z, sides: n, rings: [[r * 0.72, y], [r * 0.95, y + high * 0.86], [r * 1.06, y + high * 0.88], [r * 1.06, y + high], [r * 0.9, y + high], [r * 0.88, y + high - 0.05], [0.01, y + high - 0.05]], ...look }); };

function back(m, h) {
  const { some, fine, near } = see(m), { p, q } = h, look = h.limed ? LIME : CREAM, holes = flipped(-1, h.rear.map(([a, b, n], i) => casement(a, b, 22.88, 23.6, Array.isArray(n) ? n.map((t) => 1 - t) : n, { ...(!Array.isArray(n) && { style: { split: [0.5], vent: i ? [0.55, 0] : [0, 0.55] } }), seed: 20 + i + h.n * 5 }))); plainAfar(m, B, { u0: -q, u1: -p, o: -BACK, y0: 19.5, top: [[-q, 23.74], [-p, 23.74]], look, holes });
  if (some) for (const w of holes) m.box(B, w.u0 - 0.08, w.u1 + 0.08, -BACK - 0.06, -BACK + 0.07, w.y0 - 0.1, w.y0, SLATESILL, { under: true }); if (some) m.box(B, -q, -p, -BACK, -REAR[0] + 0.02, 23.62, 23.7, WHITE, { under: true }); if (near) gutter(m, B, -q, -p, -REAR[0] + 0.02, REAR[1] - 0.02, GREY); else if (fine) m.box(B, -q, -p, -REAR[0], 0.1 - REAR[0], REAR[1] - 0.1, REAR[1] - 0.02, GREY, { under: true });
  const P = { 2: [13.65, GREY, 1], 4: [20.55, GREY, 0], 5: [23.15, GREY, 1], 0: [4.4, GREY, 1] }[h.n]; if (P && fine) { const [u, l, tall] = P; bentPipe(m, T, [[u, REAR[0] - 0.05, tall ? 23.95 : 23.66], [u, REAR[0] - 0.05, 23.62], [u - 0.18, BACK - 0.06, 23.45], [u - 0.18, BACK - 0.06, 20.1]], l, 0.045); if (tall) m.box(T, u - 0.07, u + 0.07, REAR[0] - 0.12, REAR[0] + 0.02, 23.66, 23.9, GREY, { under: true, back: true }); }
  for (const [a, b, o, top, felt] of h.sheds) { flatRoom(m, T, a, b, -BACK, -o, 19.6, top - 0.06, look, [], []); m.flat(T, [[a + 0.02, o + 0.02, top + 0.03], [b - 0.02, o + 0.02, top + 0.03], [b - 0.02, BACK, top + 0.03], [a + 0.02, BACK, top + 0.03]], [0, 0, 1], felt); if (some) m.box(T, a, b, BACK - 0.14, BACK, top, top + 0.1, SLATESILL, { back: true }); }
  if (h.lean) leanTo(m, h.lean);
}

function leanTo(m, [a, b, o]) { // a roof of ribbed clear sheet on thin rafters, leaning on the shed beside it
  const { some, near } = see(m), y0 = 22.25, y1 = 21.95, s = BACK - 1.6; m.flat(T, [[a, s, y0], [b, s, y0], [b, o, y1], [a, o, y1]], [0, -0.1, 1], gloss(0x5f7391, 'grey', 90)); if (!some) return; for (const u of [a + 0.05, (a + b) / 2, b - 0.05]) m.mesh.bar(T.at(u, s, y0 + 0.03), T.at(u, o, y1 + 0.03), 0.03, of('boards', 0x8a6a55), 4); if (near) for (let u = a + 0.08; u < b; u += 0.08) m.mesh.bar(T.at(u, s, y0 + 0.004), T.at(u, o, y1 + 0.004), 0.012, gloss(0x70839e, 'grey', 90), 3);
  for (const k of [0.25, 0.6]) m.mesh.bar(T.at(a, s + (o - s) * k, y0 + (y1 - y0) * k + 0.03), T.at(b, s + (o - s) * k, y0 + (y1 - y0) * k + 0.03), 0.025, of('boards', 0x8a6a55), 4); m.box(T, b - 0.06, b, o, s, y1 - 0.1, y1 + 0.02, WHITE, { under: true, back: true }); for (const q of [s, o + 0.05]) m.box(T, b - 0.08, b, q - 0.04, q + 0.04, 19.9, y1, WHITE, { back: true });
}

function roof(m, h) { // flat concrete tiles in courses, the ridge gone orange
  const { some, fine, near } = see(m), A = h.p - (h.n ? 0 : 0.08), E = h.q + (h.n === 5 ? 0.08 : 0);
  for (const [[o1, y1], s, hex] of [[EAVE, 1, 0x5f544c], [REAR, -1, 0x62574e]]) { const k = (MID[1] - y1) / Math.abs(MID[0] - o1), end = o1 + s * 0.04, P = (u, t, d) => { const o = MID[0] + (end - MID[0]) * t; return [u, o, MID[1] - Math.abs(o - MID[0]) * k + d + 0.02]; }; lappedTiles(m, T, P, { out: [0, s * k, 1], down: [0, s, 0], u0: A, u1: E, courses: near ? 15 : 8, hex, edge: 0x2f2a27, side: 0, crown: 0.1, grow: h.n === 3 || h.n === 4 ? 0.75 : 0.35 }); m.flat(T, [[A, o1, y1 - 0.06], [E, o1, y1 - 0.06], [E, s > 0 ? 0 : BACK, y1 - 0.06], [A, s > 0 ? 0 : BACK, y1 - 0.06]], [0, 0, -1], SOFFIT); if (some) m.flat(T, [[A, end, y1 - 0.07], [E, end, y1 - 0.07], [E, end, y1 + 0.04], [A, end, y1 + 0.04]], [0, s, 0], WHITE); }
  if (fine) for (let i = 0, n = near ? Math.round((E - A) / 0.42) : 1; i < n; i++) { const u = A + ((E - A) * i) / n, v = A + ((E - A) * (i + 1)) / n, look = near && chance(i * 3.7 + h.n * 5) < 0.5 ? of('concrete', [0x93703f, 0x8a6c43, 0x9c7a46][i % 3]) : CAP; for (const s of [1, -1]) m.flat(T, [[u + 0.004, MID[0], MID[1] + 0.115], [v - 0.004, MID[0], MID[1] + 0.115], [v - 0.004, MID[0] + s * 0.15, MID[1] + 0.02], [u + 0.004, MID[0] + s * 0.15, MID[1] + 0.02]], [0, s, 1], look); }
  if (!h.n || h.n === 5) { const u = h.n ? h.q : h.p, w = h.n ? 1 : -1, f = T.across(u, 0, w), x = (o) => -w * o, top = [[x(0), 23.72], [x(MID[0]), MID[1] - 0.02], [x(BACK), 23.72]].sort((a, b) => a[0] - b[0]); m.wall(f, { u0: top[0][0], u1: top[2][0], y0: 18, top, look: GABLE }); if (some) for (const end of [EAVE, REAR]) { const e = u + w * 0.085; m.flat(T, [[e, ...end], [e, ...MID], [e, MID[0], MID[1] - 0.14], [e, end[0], end[1] - 0.14]], [w, 0, 0], WHITE); m.flat(T, [[e, end[0], end[1] - 0.14], [e, MID[0], MID[1] - 0.14], [u, MID[0], MID[1] - 0.14], [u, end[0], end[1] - 0.14]], [0, 0, -1], WHITE); } }
  if (h.n === 4) { const k = (MID[1] - EAVE[1]) / (EAVE[0] - MID[0]), at = (o) => MID[1] - (o - MID[0]) * k; for (const [a, b] of [[20.4, 21.35], [21.4, 22.35]]) { m.flat(T, [[a, -4.0, at(-4.0) + 0.13], [b, -4.0, at(-4.0) + 0.13], [b, -2.75, at(-2.75) + 0.13], [a, -2.75, at(-2.75) + 0.13]], [0, k, 1], PANEL); if (some) m.flat(T, [[a, -2.75, at(-2.75) + 0.03], [b, -2.75, at(-2.75) + 0.03], [b, -2.75, at(-2.75) + 0.13], [a, -2.75, at(-2.75) + 0.13]], [0, 1, 0], GREY); } } // two dark panels near the ridge (P447)
  if (h.n === 4 && fine) { const [x, , z] = T.at(18.75, -4.3, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: [[0.17, 25.6], [0.15, 25.72], [0.085, 25.76], [0.085, 25.98], [0.16, 26.0], [0.16, 26.03], [0.02, 26.06]], ...DARKPIPE }); }
}

export const HAYCOCKS = Object.fromEntries(HOUSES.map((h) => [h.id, built((m) => { front(m, h); terrace(m, h); back(m, h); roof(m, h); const rows = OWN.gardens[`haycocks${h.n}`]; if (rows && m.level > 0.5) plant(m.mesh, m.level > 1 ? rows : rows.filter((r) => r[3] > 1), m.level); })]));
