// Three white houses and a store on the slope below Trewince, inland of Porthloo, St Mary's: the one with a gable to the sea (OpenStreetMap 233103008), the hipped one behind it (233103010) and the big one with a boarded gable to the south (233103036).
// From P466 (August 2015, over the church: the first two stand left of its tower, the third and the store right of it) and the laser survey, which agree to about 0.3 m. Older photographs (P133, P125, P930 of 2011) show another house here, hipped and with roof
// windows, so only P466 was used. Judged: every side P466 doesn't see, and the lower part of every wall, which trees and hedges hide.
// P: u along the first one's south side, o out; Q: the same for the second; R: the third's south gable. Heights are above mean sea level.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { telegraphPole } from '../kit/fittings.js';
import { hippedRoof } from '../kit/roofs.js';
import { boardedBarn, flatBlock, gabledBlock, gabledCross, laidFlank, laidWall, pentBlock } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const UPVC = gloss(0xf2f4f4), WHITE = of('render', 0xe8e6e0), SILL = of('concrete', 0xbdb7ab), FELT = of('concrete', 0x8b8e90), SLATE = of('slate', 0x60666f), HUES = [0x5f656e, 0x696e77, 0x575d66, 0x656b73], CREST = of('slate', 0x52565c);
const slates = (seed, long) => ({ slate: HUES, growth: [0x8a8266, 0x7d785f], wide: 0.3, gauge: 0.22, vary: 0.2, grown: lichen({ ridge: 0.1, all: 0.03, long, seed }) });
const pane = (a, b, p, q, split = [0.5], more = {}) => casement(a, b, p, q, { split }, { paint: UPVC, frame: 0.07, deep: 0.1, ledge: SILL, ...more });
const door = (a, y, more = {}) => ({ u0: a, u1: a + 0.92, y0: y, y1: y + 2.02, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, deep: 0.12, step: false, sill: false, ...more });
const ring = (f, list) => list.map(([u, o]) => { const [x, , z] = f.at(u, o, 0); return [x, z]; });

const P = new Frame(1276.5, -1261.2, 0.928, -0.373);
function seaward(m) {
  const w = (holes = []) => ({ look: WHITE, holes });
  gabledBlock(m, P, { u0: 2.1, u1: 8.3, ridge: [-3, 33.85], front: { o: -0.1, eave: [0.15, 32.25] }, back: { o: -6.2, eave: [-6.3, 32.0] }, foot: 28.2, over: [0.2, 0.15], cover: SLATE, slates: slates(3, 6), crest: CREST, spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.2 }, seed: 3, walls: {
    front: w([pane(2.9, 4.5, 30.2, 31.5), pane(5.6, 7.2, 30.2, 31.5)]), left: w([pane(-3.7, -2.1, 30.2, 31.5)]), right: w(), back: w() } });
  const flat = { y0: 28.2, look: WHITE, sunk: 0.04, roof: FELT, cope: UPVC, thick: 0.1 };
  flatBlock(m, ring(P, [[2.15, -6.0], [10.2, -6.0], [10.2, -8.9], [2.15, -8.9]]), { ...flat, top: 31.72, walls: [{ none: true }, { holes: () => [] }, { holes: () => [pane(1.4, 2.8, 30.3, 31.3), pane(5.0, 6.4, 30.3, 31.3)] }, {}] });
  flatBlock(m, ring(P, [[8.2, -0.3], [10.2, -0.3], [10.2, -6.05], [8.2, -6.05]]), { ...flat, top: 31.7, walls: [{ holes: () => [door(0.55, 29.4)] }, { holes: () => [pane(1.8, 3.2, 30.3, 31.3)] }, { none: true }, {}] });
}

const Q = new Frame(1288.6, -1266.8, 0.990, -0.138);
function hipped(m) {
  const L = 12.3, D = -6.6, E = 33.35, wall = (g, a, b, o, holes, s, n) => laidWall(m, g, { u0: a, u1: b, o, y0: 29.3, top: [[a, E - 0.05], [b, E - 0.05]] }, { look: WHITE, holes }, s, n);
  wall(Q, 0, L, 0, [pane(1.2, 3.0, 31.6, 32.85), { u0: 4.6, u1: 6.8, y0: 30.85, y1: 32.9, style: { split: [0.5] }, make: 'casement', paint: UPVC, frame: 0.09, deep: 0.1, sill: false, ajar: false, curtains: false }, pane(8.6, 10.6, 31.6, 32.85)], 1, 1);
  wall(Q.back(0, 0), -L, 0, -D, [pane(1.0, 2.2, 31.8, 32.85)], -1, 2);
  for (const [u, way, holes] of [[0, -1, [pane(-4.6, -3.0, 31.6, 32.85)]], [L, 1, [pane(-4.2, -2.6, 31.6, 32.85)]]]) laidFlank(m, Q, u, way, { o0: D, o1: 0, y0: 29.3, top: E - 0.05 }, { look: WHITE, holes }, 5 + way);
  hippedRoof(m, Q, { u0: 0, u1: L, o0: 0, o1: D, R: [[2.7, D / 2], [L - 2.9, D / 2]], top: 35.3, eave: E, over: 0.28, slate: HUES, growth: [0x8a8266, 0x7d785f], grown: lichen({ ridge: 0.1, all: 0.03, long: L, seed: 4 }), wide: 0.3, gauge: 0.22, seed: 6, fascia: UPVC, soffit: UPVC, bed: of('slate', 0x484d54), hips: CREST });
  // the flat-roofed half behind
  flatBlock(m, ring(Q, [[4.6, D + 0.1], [L - 0.15, D + 0.1], [L - 0.15, -10.1], [4.6, -10.1]]), { y0: 29.3, top: 33.42, look: WHITE, sunk: 0.04, roof: FELT, cope: UPVC, thick: 0.1, walls: [{ none: true }, {}, { holes: () => [door(1.2, 30.85), pane(3.4, 5.0, 31.7, 32.8)] }, {}] });
}

// R: u along the south gable from its west corner, o out to the south
const R = new Frame(1309.6, -1268.9, 1, 0.012);
function boarded(m) {
  const W = 8.2, MID = 4.55, TOP = 37.0, END = -8.9, e = 34.55, DARK = of('boards', 0x41454f), BOARDS = { look: DARK, boards: { tones: [0x41454f, 0x484c56, 0x3a3e48, 0x454953], look: DARK, wide: 0.17 }, holes: [pane(3.95, 4.95, 34.75, 35.75)] }, w = (holes = []) => ({ look: WHITE, holes });
  // the ridge runs from the boarded gable to a hip at the north end
  gabledCross(m, R, { way: 1, mid: MID, half: W - MID, from: END, to: 0, top: TOP, eave: [W - MID + 0.25, e], foot: 30.4, cover: SLATE, slates: slates(8, 9), crest: CREST, over: 0.35, barge: { look: UPVC, high: 0.24 }, spout: UPVC, fascia: UPVC, seed: 41, walls: {
    low: w([pane(-3.2, -1.6, 32.4, 33.6)]), high: w([pane(-3.4, -1.8, 32.4, 33.6), pane(-7.6, -6.0, 32.4, 33.6)]), end: null } });
  const line = (u) => TOP - ((TOP - e) / (W - MID + 0.25)) * Math.abs(u - MID) - 0.06, S = 34.1;
  laidWall(m, R, { u0: 0.9, u1: W, y0: S, top: [[0.9, line(0.9)], [MID, line(MID)], [W, line(W)]] }, BOARDS, 1, 43);
  laidWall(m, R, { u0: 0.9, u1: W, y0: 30.4, top: [[0.9, S], [W, S]] }, w([{ u0: 3.5, u1: 6.8, y0: 31.45, y1: 33.95, style: { split: [0.34, 0.67] }, make: 'casement', paint: gloss(0x3a3e44), frame: 0.08, deep: 0.12, sill: false, ajar: false, curtains: false }]), 1, 45);
  // its deep white boards up the gable, under the roof's edge, which stands 35 cm before the wall
  const F = W - MID + 0.25, white = { ...UPVC, whole: true };
  for (const s of [-1, 1]) { const q = (o0, o1, d0, d1) => [[MID, o0, TOP + d0], [MID + s * F, o0, e + d0], [MID + s * F, o1, e + d1], [MID, o1, TOP + d1]]; m.flat(R, q(0.37, 0.37, 0.03, -0.3), [0, 1, 0], white); m.flat(R, q(0.33, 0.33, -0.3, 0.03), [0, -1, 0], white); m.flat(R, q(0.0, 0.37, -0.1, -0.1), [0, 0, -1], white); }
  const c = END, n = -12.1, g = [[W + 0.25, c], [W + 0.25, n - 0.25], [0.65, n - 0.25], [0.65, c]];
  // the hip: three faces, then the walls under it
  const some = { ...SLATE, whole: true }, ey = e, apex = [MID, c, TOP];
  m.flat(R, [[g[0][0], c, ey], [g[1][0], g[1][1], ey], apex], [0.6, 0, 0.8], some); m.flat(R, [[g[2][0], g[2][1], ey], [g[3][0], c, ey], apex], [-0.6, 0, 0.8], some); m.flat(R, [[g[1][0], g[1][1], ey], [g[2][0], g[2][1], ey], apex], [0, -0.6, 0.8], some);
  laidWall(m, R.back(0, 0), { u0: -W, u1: -0.9, o: -n, y0: 30.4, top: [[-W, e - 0.05], [-0.9, e - 0.05]] }, w([pane(2.2, 3.8, 32.6, 33.8), pane(5.4, 7.0, 32.6, 33.8)]), -1, 47);
  for (const [u, way] of [[0.9, -1], [W, 1]]) laidFlank(m, R, u, way, { o0: n, o1: c, y0: 30.4, top: e - 0.05 }, w(), 49 + way);
  m.box(R, 0.65, W + 0.25, n - 0.25, n - 0.2, e - 0.18, e + 0.02, UPVC, { back: true }); for (const u of [0.65, W + 0.2]) m.box(R, u, u + 0.05, n - 0.25, c, e - 0.18, e + 0.02, UPVC);
  // the low part to the west, its roof rising a little to the house
  pentBlock(m, R.across(0.95, 0, -1), { u0: -10.9, u1: -6.0, high: [0, 34.45], low: [5.4, 33.55], foot: 30.4, over: [0.12, 0.12, 0, 0.15], cover: FELT, verge: UPVC, deep: 0.18, seed: 51, walls: { front: w([pane(-9.4, -7.6, 32.0, 33.1)]), left: w(), right: w() } });
}

// The pale store east of it, under the trees: a low roof of pale sheets (35.1 m, as P466 and the survey both have it), a dark door near its east end. u along its south side from the west.
const S = new Frame(1322.8, -1280.8, 0.852, 0.523);
function store(m) {
  const PALE = of('boards', 0xc9c6c0), SHEET = of('sheet', 0xa4b0bb);
  boardedBarn(m, S, { u0: 0, u1: 9.2, ridge: [-2.1, 35.1], front: { o: 0, eave: [0.15, 34.5] }, back: { o: -4.2, eave: [-4.35, 34.45] }, foot: 31.3, cover: { sheet: SHEET, waves: { vary: 0.1 } }, tones: [0xcbc8c2, 0xc3c0ba, 0xd1cec8, 0xbebbb4], look: PALE, wide: 0.17, verge: PALE, over: 0.12, seed: 61, walls: {
    front: { holes: [{ u0: 6.7, u1: 7.6, y0: 32.0, y1: 34.1, style: 'door', leaf: 'boards', paint: of('boards', 0x4a4d52), frame: PALE, deep: 0.06, step: false, sill: false }, pane(2.6, 4.0, 33.1, 34.1)] } } });
}

// The pale pole north of the hipped house, which stands over its roof in P466: the rays of P466 and P125 cross here and give its top the same height.
const pole = (m) => telegraphPole(m, [1297.1, -1289.1], 31.5, 39.3, { look: of('boards', 0xb3aca2), turn: 0.9 });

export const TREWINCE_LOWER = { 233103008: built(seaward), 233103010: built((m) => { hipped(m); pole(m); }), 233103036: built(boarded), 233103038: built(store) };
