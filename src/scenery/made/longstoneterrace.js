// Longstone Terrace, above Holy Vale way on St Mary's: four granite houses in one long symmetrical block under a hipped slate roof, the two middle ones standing 35 cm back, each with a closed porch of cast concrete,
// and their front gardens as P541 and P1069 (from the north-west) and P53 (from the south-east) have them. The three cameras and the block were solved together with the laser survey, within about 1.2 pixels and 0.02 m.
// OpenStreetMap's outlines lie about 1.1 m off that and are not used.
// Judged, as no photograph shows them: the back wall, its wings (their places and heights from the survey) and all openings there; the south-east end, made like the north-west one; the two windows in the north-west end, seen only edge on;
// the middle houses' ground windows nearest each other, hidden by bushes and made by the block's symmetry; the south-east side of the last porch.
// u runs along the front from its north-west corner, o out of it; heights are above mean sea level.
import { Frame } from '../parts.js';
import { ashlar, block } from '../kit.js';
import { lichen, slated } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { cowl, plainPot } from '../kit/chimneys.js';
import { chainBasket, wire } from '../kit/fittings.js';
import { flowerpot, gardenSofa } from '../kit/furniture.js';
import { aloe, forkedPalm, grow } from '../kit/planting.js';
import { castPorch } from '../kit/porches.js';
import { crest } from '../kit/roofs.js';
import { backBlock, gabledWing } from '../kit/walls.js';
import { boxSash, dressed, dressings } from '../kit/windows.js';
import { gravel } from '../kit/ground.js';
import { bracedGate, logStumps, paleFence, plankRail } from '../kit/yardwalls.js';
import { gutter } from '../kit.js';

export const F = new Frame(1696.409, -1139.665, 0.66436, 0.74741);
const LONG = 38.764, WALLTOP = 27.57, EAVE = [0.24, 27.91], RIDGE = [-4.218, 31.0], REAR = -8.45, BACKEAVE = [-8.68, 27.91], HIP = 4.263, FOOT = 20.5;
const WHITE = gloss(0xf3f3f0), CREAM = gloss(0xe3e2da), SOFFIT = of('render', 0xb7ab97), BLACK = gloss(0x25272a, 'black'), FRIEZE = of('concrete', 0x625e52), RENDER = of('render', 0xd6d4ca), SILL = of('concrete', 0x7d7666), RED = of('render', 0xa4573a), CABLE = of('render', 0x1d1e20);
const TONES = hexes([0x939084, 0x939084, 0x898579, 0x898579, 0x989488, 0x7e7a6e, 0x827b6c, 0x837a64, 0x716c5f]), PALE = [0x949084, 0x8e897b, 0x9a9589].map((h) => of('concrete', h)), CAST = of('concrete', 0x887e6a), CASTPALE = of('concrete', 0xc2c0b8), PALESILL = of('concrete', 0x8c836e);
const STONE = { tones: TONES, look: of('squared', 0x8c8675), mortar: of('concrete', 0x918c7f), high: [0.17, 0.34], long: [0.22, 0.92], joint: 0.0085, rag: 0.014, split: 0.22, swell: 0.006, rough: 0.006, vary: 0.18 };
const SLATES = { slate: [0x66727d, 0x707c87, 0x5d6973, 0x78838c], growth: [0xa06a2c, 0x8f6a38, 0x7c6f55, 0xb07a34] };

// The four houses: [from, to] along the front, how far the wall stands, the left edges of the upstairs windows, the ground windows, and the porch, seen from the front.
const pane = (a, b, y0, y1, grid, more) => ({ u0: a, u1: b, y0, y1, style: { split: [], grid }, make: 'casement', paint: WHITE, frame: 0.055, deep: 0.13, sill: false, ajar: false, ...more });
const HOUSES = {
  1313225566: { at: [0, 10.334], o: 0, up: [1.73, 4.514, 7.285], down: [[1.61, 2.96], [7.18, 8.53]], porch: [4.13, 6.04, 1.63], light: [4.42, 5.95], far: [3, 5] },
  1313225567: { at: [10.334, 19.382], o: -0.351, up: [11.245, 14.049, 16.86], down: [[11.15, 12.5], [16.7, 18.05]], porch: [13.65, 15.55, 1.28], light: [14.0, 15.46] },
  1313225569: { at: [19.382, 28.43], o: -0.351, up: [20.859, 23.681, 26.469], down: [[20.71, 22.06], [26.26, 27.61]], porch: [23.2, 25.1, 1.28], light: [23.29, 24.75], painted: true },
  1313225568: { at: [28.43, LONG], o: 0, up: [30.338, 33.159, 35.954], down: [[30.23, 31.58], [35.8, 37.15]], porch: [32.72, 34.63, 1.63], light: [32.81, 34.34] },
};
const IDS = ['1313225566', '1313225567', '1313225569', '1313225568']; // as they stand, from the north-west

function house(m, id) {
  const H = HOUSES[id], f = F, [a, b] = H.at, o = H.o, fine = m.level > 1, near = m.level > 2, i = IDS.indexOf(id), first = i === 0, last = i === 3, [pa, pb, out] = H.porch;
  // the front: coursed granite, dressed stones round its sashes, a smooth dark band under the eave
  const up = H.up.map((u) => boxSash(u, u + 1.057, 25.28, 26.86, 3, { deep: 0.13 })), down = H.down.map(([p, q]) => boxSash(p, q, 22.17, 23.95, 4, { deep: 0.13 })), holes = [...up, ...down].sort((p, q) => p.u0 - q.u0);
  const around = [...dressings(up, { over: 0.2, high: 0.28, tall: 0.4, seed: 3 + i * 9 }), ...dressings(down, { over: 0.26, high: 0.31, tall: 0.36, sides: [0.46, 0.2], seed: 5 + i * 9 })];
  ashlar(m, f, { u0: a, u1: b, o, y0: FOOT, top: [[a, WALLTOP], [b, WALLTOP]], holes }, { ...STONE, seed: 7 + i * 13, skip: [...around, { u0: a - 1, u1: b + 1, y0: 27.24, y1: 28 }, { u0: pa + 0.05, u1: pb - 0.05, y0: FOOT, y1: 24.5 }], rag: near ? STONE.rag : 0 });
  dressed(m, f, o, around, { tones: PALE, sill: SILL, seed: 11 + i });
  m.box(f, a, b, o - 0.05, o + 0.035, 27.24, WALLTOP, FRIEZE, { under: true });
  // where an outer house stands forward of an inner one, the side of that step
  if (first) m.wall(f.across(b, 0, 1), { u0: 0, u1: 0.36, y0: FOOT, top: [[0, WALLTOP], [0.36, WALLTOP]], look: of('squared', 0x8c8675) }); if (last) m.wall(f.across(a, 0, -1), { u0: -0.36, u1: 0, y0: FOOT, top: [[-0.36, WALLTOP], [0, WALLTOP]], look: of('squared', 0x8c8675) });
  // the boxed eave, its gutter, and the cables that run under it
  const g0 = first ? -EAVE[0] : a, g1 = last ? LONG + EAVE[0] : b; m.flat(f, [[g0, o, WALLTOP], [g1, o, WALLTOP], [g1, EAVE[0], WALLTOP], [g0, EAVE[0], WALLTOP]], [0, 0, -1], SOFFIT); m.flat(f, [[g0, EAVE[0], WALLTOP], [g1, EAVE[0], WALLTOP], [g1, EAVE[0], EAVE[1]], [g0, EAVE[0], EAVE[1]]], [0, 1, 0], CREAM);
  if (m.level > 0.5) m.box(f, g0, g1, EAVE[0], EAVE[0] + 0.02, 27.79, EAVE[1], BLACK, { under: true }); if (near) gutter(m, f, g0, g1, EAVE[0] + 0.02, EAVE[1] - 0.02, BLACK); else if (fine) m.box(f, g0, g1, EAVE[0], EAVE[0] + 0.11, EAVE[1] - 0.06, EAVE[1] + 0.03, BLACK, { under: true });
  const sag = []; for (let u = a + 0.05; u < b; u += 1.1) sag.push([u, o + 0.05, 27.2 - 0.035 * Math.abs(Math.sin(u * 2.1))]); sag.push([b - 0.02, o + 0.05, 27.2]); wire(m, f, sag, CABLE, 0.013); if (i === 2) wire(m, f, [[19.5, o + 0.04, 27.2], [19.49, o + 0.04, 24.0], [19.52, o + 0.04, 21.8]], of('render', 0x5a564c), 0.008); if (first) wire(m, f, [[6.1, 0.03, 27.2], [6.12, 0.03, 24.7]], of('render', 0xc8c4b8), 0.008);
  roof(m, i, [a, b], first, last); porch(m, H, i);
  // the back
  const B = f.back(0, REAR), back = [1.1, 4.4, 7.4].map((d) => boxSash(-(a + d) - 1.0, -(a + d), 25.3, 26.8, 2, { deep: 0.1, sill: true })); m.wall(B, { u0: -b, u1: -a, y0: FOOT, top: [[-b, WALLTOP], [-a, WALLTOP]], look: RENDER, holes: back.reverse() });
  m.flat(f, [[g0, REAR, WALLTOP], [g1, REAR, WALLTOP], [g1, BACKEAVE[0], WALLTOP], [g0, BACKEAVE[0], WALLTOP]], [0, 0, -1], SOFFIT); m.flat(f, [[g0, BACKEAVE[0], WALLTOP], [g1, BACKEAVE[0], WALLTOP], [g1, BACKEAVE[0], EAVE[1]], [g0, BACKEAVE[0], EAVE[1]]], [0, -1, 0], CREAM);
  if (first) end(m, f.across(0, 0, -1), 1); if (last) end(m, f.across(LONG, 0, 1), -1);
}

// An end wall of pale render with the corner's big stones let into it, long and short by turns; s: 1 the north-west end, whose u runs as the front's o does, -1 the south-east one, turned.
function end(m, g, s) {
  const fine = m.level > 1, at = (p, q) => [s * p, s * q].sort((v, w) => v - w), [u0, u1] = at(REAR, 0), [e0, e1] = at(BACKEAVE[0], EAVE[0]), win = (p, q, y0, y1) => { const [c, d] = at(p, q); return boxSash(c, d, y0, y1, 2, { deep: 0.1, sill: true }); };
  m.wall(g, { u0, u1, y0: FOOT, top: [[u0, WALLTOP], [u1, WALLTOP]], look: RENDER, holes: [win(-8.0, -7.15, 25.7, 27.0), win(-8.0, -7.15, 22.4, 23.75)] });
  const q = EAVE[0]; m.flat(g, [[e0, 0, WALLTOP], [e1, 0, WALLTOP], [e1, q, WALLTOP], [e0, q, WALLTOP]], [0, 0, -1], SOFFIT); m.flat(g, [[e0, q, WALLTOP], [e1, q, WALLTOP], [e1, q, EAVE[1]], [e0, q, EAVE[1]]], [0, 1, 0], CREAM);
  if (fine) { m.box(g, e0, e1, q, q + 0.02, 27.79, EAVE[1], BLACK, { under: true }); if (m.level > 2) gutter(m, g, e0, e1, q + 0.02, EAVE[1] - 0.02, BLACK); else m.box(g, e0, e1, q, q + 0.11, EAVE[1] - 0.06, EAVE[1] + 0.03, BLACK, { under: true }); }
  if (m.level > 0.5) for (let k = 0; k < 13; k++) { const y = 27.22 - k * 0.485, [c, d] = at(k % 2 ? -0.17 : -0.72 + 0.1 * Math.sin(k * 2.3), 0.012); m.box(g, c, d, -0.04, 0.018, Math.max(FOOT, y - 0.475), y, of('concrete', [0x77746a, 0x858276, 0x6d6a60][k % 3]), { under: true }); }
  const d = s * -2.3; if (fine) { m.pipe(g, d, 0, 21.3, 27.35, BLACK); wire(m, g, [[d, 0.08, 27.35], [d, q + 0.05, 27.8]], BLACK, 0.035); }
  // the chimney that stands on this end wall
  const [p0, p1] = at(-5.85, -3.87), look = of('render', 0xd8d6cb); m.box(g, p0, p1, -0.72, 0.03, 27.3, 29.55, look, { back: true }); m.box(g, p0 - 0.06, p1 + 0.06, -0.78, 0.09, 29.55, 29.82, look, { back: true, under: true });
  plainPot(m, g, s * -4.35, -0.34, 29.8, { high: 0.42, look: RED }); cowl(m, g, s * -4.35, -0.34, 30.22);
}

// The roof, slate by slate, falling to both ends, its ridge and hips of red clay, orange with lichen by the north-west corner.
function roof(m, i, [a, b], first, last) {
  const f = F, run = Math.hypot(EAVE[0] - RIDGE[0], RIDGE[1] - EAVE[1]), l = (v) => (first ? HIP - ((HIP + EAVE[0]) * v) / run : a), r = (v) => (last ? LONG - HIP + ((HIP + EAVE[0]) * v) / run : b), grown = lichen({ ridge: 0.16, all: 0.05, left: first ? 0.75 : 0, seed: 3 + i }), how = { ...SLATES, grown, wide: 0.3, gauge: 0.2, vary: 0.2, backed: true };
  slated(m, f, { left: l, right: r, top: RIDGE, foot: EAVE, ...how, seed: 2 + i }); slated(m, f, { left: l, right: r, top: RIDGE, foot: BACKEAVE, ...how, seed: 12 + i });
  for (const [on, g, s] of [[first, f.across(0, 0, -1), 1], [last, f.across(LONG, 0, 1), -1]]) if (on) { const k = (x) => (v) => s * (RIDGE[0] + ((x - RIDGE[0]) * v) / run), [p, q] = s > 0 ? [BACKEAVE[0], EAVE[0]] : [EAVE[0], BACKEAVE[0]]; slated(m, g, { left: k(p), right: k(q), top: [-HIP, RIDGE[1]], foot: [EAVE[0], EAVE[1]], ...how, grown: lichen({ all: 0.16, right: s > 0 ? 0.8 : 0, long: 8.9, seed: 8 }), seed: 30 + i }); }
  if (m.level < 1) return; const c = of('render', 0x96583c), ends = [first ? HIP : a, last ? LONG - HIP : b], y = RIDGE[1] + 0.02; crest(m, f, [ends[0], RIDGE[0], y], [ends[1], RIDGE[0], y], c, 0.085);
  for (const [on, u, v] of [[first, HIP, -EAVE[0]], [last, LONG - HIP, LONG + EAVE[0]]]) if (on) for (const o of [EAVE[0], BACKEAVE[0]]) crest(m, f, [u, RIDGE[0], y], [v, o, EAVE[1] + 0.02], c, 0.07);
  // the chimneys on the ridge over the walls between the houses
  const at = [9.42, 19.08, 28.35][i]; if (at !== undefined) stack(m, at);
}
function stack(m, u) {
  const f = F, look = of('render', 0xbfb7a0), cap = of('render', 0xa89d7c), w = 0.95; m.box(f, u, u + w, -5.35, -4.08, 30.2, 31.3, look, { back: true }); m.box(f, u - 0.06, u + w + 0.06, -5.41, -4.02, 31.3, 31.5, cap, { back: true, under: true });
  if (m.level > 2) for (let k = 0; k < 26; k++) { const a = u + w * ((k * 0.377) % 1), y = 30.75 + 0.7 * ((k * 0.613) % 1), r = 0.025 + 0.05 * ((k * 0.291) % 1), p = y > 31.28 ? 0.062 : 0.002; m.flat(f, [0, 1, 2, 3, 4, 5].map((n) => [Math.min(u + w, Math.max(u, a + r * Math.cos(n * 1.047 + k))), -4.08 + p, Math.min(31.48, y + r * Math.sin(n * 1.047 + k))]), [0, 1, 0], of('concrete', k % 3 ? 0xb08a3e : 0x8f8a74)); }
  for (const d of [0.28, 0.67]) { plainPot(m, f, u + d, -4.5, 31.48, { high: 0.3, look: RED }); cowl(m, f, u + d, -4.5, 31.78); }
}

function porch(m, H, i) {
  const f = F, [a, b, out] = H.porch, o = H.o, [p, q] = H.light, fine = m.level > 1, door = [out - 0.24, out - 1.05], side = [pane(door[1], door[0], 21.55, 23.67, [3, 5], { frame: 0.09 }), pane(door[1] - 0.34, door[1] - 0.06, 21.55, 23.67, [1, 5], { frame: 0.05 }), { u0: door[1] - 0.34, u1: door[0], y0: 23.68, y1: 23.93, style: null, sill: false, deep: 0.03 }];
  castPorch(m, f, { a, b, back: o, out, y0: 20.6, plinth: 21.5, top: 24.23, roof: [24.64, 24.42, 0.12], look: CAST, painted: H.painted ? CASTPALE : CAST, ledges: PALESILL, board: gloss(0xd9d8d0), spout: WHITE, cover: of('concrete', 0x8b8a84),
    front: [pane(p, q, 22.2, 23.95, [4, 4])], left: [pane(out - 1.38, out - 0.23, 22.2, 23.9, [3, 4])], right: side.sort((v, w) => v.u0 - w.u0) });
  const R = f.across(b, 0, 1); if (m.level > 0.5) m.flat(R, [[-door[0], -0.03, 23.68], [0.34 - door[1], -0.03, 23.68], [0.34 - door[1], -0.03, 23.93], [-door[0], -0.03, 23.93]], [0, 1, 0], WHITE);
  if (!fine) return;
  for (const [u0, u1] of [[p, q]]) m.box(f, u0 + 0.06, u1 - 0.06, out - 0.02, out + 0.006, 21.62, 22.02, of('concrete', 0xa69b80)); // the sunk panel under the window reads as a paler one
  const u = i < 2 ? a + 0.13 : a + 0.05; m.pipe(f, u, out, 21.2, 24.12, WHITE); wire(m, f, [[u, out + 0.07, 24.12], [u - 0.04, out + 0.14, 24.33]], WHITE, 0.035);
  // the steps before the door
  for (let k = 0; k < 3; k++) m.box(f, b, b + 0.3 * (k + 1) + 0.25, door[1] - 0.35, out - 0.1, 20.8, 21.5 - k * 0.14, of('concrete', [0x8c867a, 0x827c70, 0x938d80][k]), { back: true });
}

// The gardens. The lawn falls from the wall to the track.
const DRIVE = [[110,97,83,72,61,51],[104,91,80,68,57,47],[102,88,78,65,52,42],[97,87,80,68,52,39],[92,83,77,63,49,38],[92,85,72,57,45,37],[95,81,69,54,42,33],[93,80,69,52,38,28],[92,80,68,50,35,22],[92,79,68,49,33,24]]; // cm over 20 m, every 2 m from u = -4 and o = 6, where the drive lies
const ground = (u, o) => { const p = Math.min(8.999, Math.max(0, (u + 4) / 2)), q = Math.min(4.999, Math.max(0, (o - 6) / 2)), i = Math.floor(p), j = Math.floor(q), s = p - i, t = q - j; return 20.03 + ((DRIVE[i][j] * (1 - s) + DRIVE[i + 1][j] * s) * (1 - t) + (DRIVE[i][j + 1] * (1 - s) + DRIVE[i + 1][j + 1] * s) * t) / 100; };
const land = (u, o) => 21.45 - 0.09 * Math.max(0, o - 0.3), GREYWOOD = [0x9a927f, 0x8d8573, 0xa69e8b].map((h) => of('boards', h)), leaves = (...h) => h.map((c) => of('render', c));
function gardenOne(m) {
  const f = F, fine = m.level > 1;
  // the low rendered wall out from the corner, the pale pier at its end, and what climbs over both
  m.box(f, 0.02, 0.28, 0.05, 5.35, 20.4, 21.72, of('render', 0xa79c84), { back: true }); m.box(f, 0.08, 0.32, 5.36, 5.66, 20.3, 21.9, of('render', 0xc4c0b2), { back: true });
  // three grey rails and the gate to the drive
  plankRail(m, f, [[0.55, 5.9], [1.29, 6.55], [3.25, 6.54], [4.98, 6.52], [4.84, 7.26]], 20.72, { rows: [[0.2, 0.29], [0.57, 0.66], [0.94, 1.04]], high: 1.15, look: (k, n) => GREYWOOD[Math.abs(Math.round(k * 7 + n)) % 3], gap: 2.2 });
  bracedGate(m, f, [4.88, 7.5], [4.96, 10.9], [20.78, 20.65], { high: 1.05 });
  if (!fine) return;
  const rows = [[[1.2, 7.3], [3.2, 7.35], [4.95, 7.5], [7, 7.5], [9, 7.45], [11, 7.4], [13, 7.3]], [[0.2, 9.3], [2.6, 9.5], [4.9, 9.6], [7, 9.3], [9, 9.1], [11, 9.0], [13, 8.9]], [[-0.8, 11.6], [2.2, 12.0], [4.8, 12.2], [7, 11.2], [9, 10.5], [11, 10.1], [13, 9.9]]];
  for (const k of [1, 2]) gravel(m, f, rows[k - 1], rows[k], ground, { look: of('concrete', 0x9b958a), stones: [0xc9c5bb, 0xa8a398, 0xdcd8ce, 0x8a857b, 0xbdb7ab], many: 210, big: 1.5, seed: 9 * k });
  aloe(m, f, 3.75, 2.3, land(3.7, 2.3), 0.75, { seed: 3 }); aloe(m, f, 3.1, 1.3, land(3.1, 1.3), 0.5, { seed: 8 }); chainBasket(m, f, 6.95, 1.0, 23.05, 24.2); chainBasket(m, f, 3.98, 1.2, 23.05, 24.2);
  for (const [u, o, k] of [[6.1, 3.5, 0.7], [6.5, 3.95, 0.6], [6.75, 4.5, 0.9], [7.2, 3.9, 0.7], [7.0, 4.9, 0.8]]) flowerpot(m, f, u, o, land(u, o), k);
  // a bench with a red top, black underneath
  const [x, y] = [9.3, land(9.3, 6.2)]; m.box(f, x, x + 1.5, 6.0, 6.35, y + 0.4, y + 0.46, gloss(0xc4442c), { under: true, back: true }); for (const u of [x + 0.2, x + 1.2]) { m.box(f, u, u + 0.08, 6.03, 6.32, y - 0.05, y + 0.4, BLACK, { back: true }); } m.box(f, x + 0.2, x + 1.28, 6.14, 6.21, y + 0.18, y + 0.26, BLACK, { back: true, under: true });
  gardenSofa(m, f, [[7.7, 1.2], [10.7, 1.2], [10.8, 2.6]] , land(9, 1.5), { n: [4, 2] }); grow(m, 'longstone1');
}
const gardenTwo = (m) => {
  grow(m, 'longstone2');
  logStumps(m, F, [9.9, 11.3, 12.6, 14.6, 16.8, 19.0, 21.5].map((u, i) => [u, 7.0 + 0.15 * Math.sin(i * 2), land(u, 7.0), 0.24 + 0.05 * (i % 3)]));
};
const gardenThree = (m) => {
  const f = F, [, b, out] = HOUSES[1313225569].porch; grow(m, 'longstone3');
  plankRail(m, f, [[25.5, out + 0.1], [28.9, out + 0.1]], land(27, out), { rows: [[0.42, 0.5], [0.72, 0.79]], high: 0.95, look: () => of('boards', 0x6d5c48), gap: 1.1 }); logStumps(m, f, [[24.5, 6.95], [27.3, 6.9], [30.2, 6.84], [31.5, 6.66], [32.5, 6.15], [34.4, 5.9]].map(([u, o], i) => [u, o, land(u, o), 0.2 + 0.05 * (i % 3)]));
  if (m.level > 1) for (const [u, o, k] of [[26.15, 0.9, 0.7], [26.5, 0.6, 0.6], [25.9, 0.5, 0.55]]) flowerpot(m, f, u, o, 21.2, k);
};
const gardenFour = (m) => {
  grow(m, 'longstone4'); paleFence(m, F, [35.0, 1.9], [39.2, 1.0], land(37, 1.5) - 0.1, 0.72, 30, 5);
  forkedPalm(m, F, { at: [34.0, 2.25], foot: 21.1, fork: 23.0, r: 0.1, heads: [[32.85, 2.3, 25.5, 2.3], [34.35, 2.1, 25.35, 2.1]], kind: 'darkcrown' }); forkedPalm(m, F, { at: [34.65, 2.2], foot: 21.1, fork: 23.5, r: 0.09, heads: [[35.1, 2.2, 25.4, 2.2], [33.7, 2.5, 24.9, 1.9]], kind: 'darkcrown' });
};
// Behind, known from the survey alone: a gabled wing and lean-tos.
const behind = (m, i) => {
  const f = F, lean = (u0, u1, o0, y0, y1) => backBlock(m, f, u0, u1, o0, REAR, y0, y1, RENDER, { roof: of('slate', 0x565b5f), foot: 20.9, holes: [boxSash(u0 + 0.4, u0 + 1.2, 22.7, 23.7, 2)] });
  if (i === 0) lean(0.2, 2.2, -11, 24.2, 24.9); if (i === 1) { lean(10.5, 12.2, -11, 24.2, 24.9); lean(17.6, 19.3, -11, 24.2, 24.9); } if (i === 2) { lean(19.5, 21.2, -11, 24.2, 24.9); lean(24.2, 26, -11, 24.2, 24.9); }
  if (i === 3) gabledWing(m, f, { a: 31.2, w: [2.6, 3.2], R: 25.9, E: 24.4, d0: 8.5, d1: 15, from: 8.45, foot: 20.9, walls: [RENDER, RENDER], holes: [boxSash(30.6, 31.6, 22.8, 24.0, 2)], cover: of('slate', 0x565b5f), tiles: of('render', 0xa85b3c), spout: BLACK });
};

export const LONGSTONE_TERRACE = Object.fromEntries(IDS.map((id, i) => [id, built((m) => house(m, id), [gardenOne, gardenTwo, gardenThree, gardenFour][i], (m) => behind(m, i))]));
