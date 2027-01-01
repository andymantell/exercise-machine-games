// Two houses on the lane behind Porthloo beach, St Mary's.
// The grey bungalow (OpenStreetMap 233103581) as P1657 (May 2016, from the lane) and P125 (from across the harbour) have it: dashed grey render under low hipped slates, a small hipped room built out to the lane with its white door
// up on a concrete step, a stack with red pots behind the south hip; and the flat-roofed store across the lane (233103586). Solved together to half a pixel. The laser survey is newer: the hips have since been built up into gables and the
// room before it is gone. Judged: its north end and its back (P948, from the air in 2013, has them pale, with a white part built out).
// The long granite house (233102507) at the left of Camberdown: its front, north gable and three chimneys from P125 and P133, both from over the water, its south-east side and end chimney from P1698, its roofs from the survey. Judged: the openings
// of the lower floor, behind the hedge in every picture, the back, the lean-to and the flat-roofed range behind.
// Heights are above mean sea level. What grows along the lane: porthloolanegarden.js.
import { Frame } from '../parts.js';
import { fitted } from '../hewn.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { plainPot } from '../kit/chimneys.js';
import { hippedRoof } from '../kit/roofs.js';
import { flatBlock, gabledBlock, gabledCross, laidWall } from '../kit/walls.js';
import { casement } from '../kit/windows.js';
import { laneGarden } from './porthloolanegarden.js';

const WHITE = gloss(0xf0f2f2), GUTTER = gloss(0xcfd3d2), BLACK = gloss(0x1d1f22, 'black');

// ---- the grey bungalow. u runs along the lane side from its north end, o out to the west
export const G = new Frame(936.98, -1057.47, 0.3362, 0.9418);
const L = 14.97, W = -7.84, TOP = 14.14, EAVE = 11.36, FOOT = 7.4, RUN = W / 2, A = 6.25, B = 8.69, OUT = 1.74, V = 0.3;
const GREY = of('render', 0x7c7b78), PLINTH = of('concrete', 0x8b8883), LEDGE = of('concrete', 0xb4b0a8), HIP = of('concrete', 0x4b4b4f), PALE = of('render', 0xdedbd2), DASHED = { look: GREY, stain: { marks: [0x777571, 0x7d7b77, 0x8b8985], much: 0.2, cell: 0.11, dash: 0.006 } };
const TILES = { slate: [0x777678, 0x7a797a, 0x747375, 0x7c7a7b], growth: [0x9a8a5a, 0x8a7d58], wide: 0.3, gauge: 0.19 }, few = (seed) => lichen({ ridge: 0.1, all: 0.015, long: L, seed });
const three = (a, b, p, q, more) => casement(a, b, p, q, { split: [0.34, 0.66], vent: [0.32, null, 0.32] }, { paint: WHITE, ledge: LEDGE, deep: 0.12, ...more });
function bungalow(m) {
  const fine = m.level > 1, near = m.level > 2, roof = { top: TOP, eave: EAVE, over: V, fascia: GUTTER, soffit: GUTTER, bed: of('slate', 0x5c595d), hips: HIP, ...TILES }, S = outward(G, L, 1), N = outward(G, 0, -1), mid = (A + B) / 2, half = (B - A) / 2, low = EAVE + half * 0.71;
  const wall = (g, u0, u1, o, holes = [], w = DASHED, s = 1) => laidWall(m, g, { u0, u1, o, y0: FOOT, top: [[u0, EAVE - 0.06], [u1, EAVE - 0.06]] }, { ...w, holes }, s, u0 * 3 + o + 5);
  wall(G, 0, A, 0, [three(1.0, 2.9, 9.27, 10.66), three(4.15, 5.9, 9.27, 10.66)]); wall(G, B, L, 0, [three(9.25, 11.0, 9.27, 10.66), three(12.6, 14.1, 9.27, 10.66)]);
  // the room built out: one window to the lane, the door in its south side
  wall(G, A, B, OUT, [casement(mid - 0.52, mid + 0.52, 9.35, 10.56, { split: [0.5] }, { paint: WHITE, ledge: LEDGE, deep: 0.1 })]);
  const D = outward(G, B, 1), F = outward(G, A, -1), span = (h) => [Math.min(0, h.s * OUT), Math.max(0, h.s * OUT)];
  wall(D.g, ...span(D), 0, [casement(0.3, 1.14, 8.53, 10.5, { split: [0.5], vent: [0.46, 0.46] }, { paint: WHITE, frame: 0.11, deep: 0.05, sill: false, ajar: false })], DASHED, D.s); wall(F.g, ...span(F), 0, [], DASHED, F.s);
  const side = (h) => [Math.min(0, h.s * W), Math.max(0, h.s * W)];
  wall(S.g, ...side(S), 0, [{ u0: -5.35, u1: -3.66, y0: 8.72, y1: 11.0, style: { split: [0.5] }, make: 'casement', paint: BLACK, frame: 0.05, deep: 0.12, sill: false, ajar: false }], DASHED, S.s); wall(N.g, ...side(N), 0, [casement(-3.0, -1.9, 9.5, 10.6, { split: [0.5] }, { paint: WHITE, ledge: LEDGE }), casement(-6.3, -5.2, 9.5, 10.6, { split: [0.5] }, { paint: WHITE, ledge: LEDGE })], DASHED, N.s);
  // the back, and the white part built out there
  const K = G.back(0, 0), P = 6.9, Q = 11.05, E = -9.9, deep = (Q - P) / 2; wall(K, -P, 0, -W, [three(-5.8, -4.2, 9.5, 10.66), casement(-2.6, -1.5, 9.7, 10.66, { split: [0.5] }, { paint: WHITE, ledge: LEDGE })]); wall(K, -L, -Q, -W, [three(-14.0, -12.2, 9.4, 10.66)]);
  const WHITED = { look: PALE }; wall(K, -Q, -P, -E, [three(-10.3, -8.9, 9.5, 10.66), { u0: -8.4, u1: -7.5, y0: 8.7, y1: 10.75, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, step: false, sill: false }], WHITED);
  for (const [u, way] of [[P, -1], [Q, 1]]) { const h = outward(G, u, way); wall(h.g, Math.min(h.s * E, h.s * W), Math.max(h.s * E, h.s * W), 0, [], WHITED, h.s); }
  // three hipped roofs that run into one another
  hippedRoof(m, G, { ...roof, u0: 0, u1: L, o0: 0, o1: W, R: [[3.78, RUN], [L - 3.84, RUN]], grown: few(2), seed: 3, notch: [[A - V, B + V]] });
  hippedRoof(m, G, { ...roof, u0: A, u1: B, o0: OUT, o1: -1.1, R: [[mid, OUT - half], [mid, -1.28]], top: low, grown: few(3), seed: 8, sides: ['front', 'right', 'left'], hips: (name, k) => (name === 'ridge' || name === 'front' ? HIP : name === 'right' ? (k ? null : HIP) : k ? HIP : null) });
  hippedRoof(m, G, { ...roof, u0: P, u1: Q, o0: -5.6, o1: E, R: [[(P + Q) / 2, -5.55], [(P + Q) / 2, E + deep]], top: EAVE + deep * 0.71, grown: few(4), seed: 11, sides: ['right', 'back', 'left'], hips: (name) => (name === 'back' || name === 'ridge' ? HIP : null) });
  // orange lichen on the lower ends of the hips that the lane sees
  if (fine) for (const [a, b] of [[[B + V, OUT + V, EAVE - 0.14], [mid, OUT - half, low]], [[L + V, V, EAVE - 0.14], [L - 3.84, RUN, TOP]], [[A - V, OUT + V, EAVE - 0.14], [mid, OUT - half, low]]]) for (let i = 0; i < 9; i++) { const t = (k) => a.map((v, j) => v + (b[j] - v) * k + (j === 2 ? -0.05 : 0)), k = 0.01 + i * 0.045 + 0.012 * Math.sin(i * 7); m.mesh.bar(G.at(...t(k)), G.at(...t(k + 0.03 + 0.012 * (i % 3))), 0.062, of('concrete', [0xa8783f, 0xb08a4c, 0x94703f][i % 3]), 6); }
  // a low stack just behind the south hip, with its red pots
  { const u0 = L - 4.85, u1 = L - 4.05, o0 = RUN - 1.0, o1 = RUN - 0.28, y = TOP + 0.13; m.box(G, u0, u1, o0, o1, 13.4, y, of('render', 0x8c867e)); m.box(G, u0 - 0.05, u1 + 0.05, o0 - 0.05, o1 + 0.05, y, y + 0.07, of('concrete', 0xa08c5e)); const clay = (h) => of('pantile', h); if (m.level > 0.5) { plainPot(m, G, L - 4.28, RUN - 0.74, y + 0.06, { high: 0.56, look: clay(0xa8493a) }); plainPot(m, G, L - 4.6, RUN - 0.6, y + 0.06, { high: 0.46, look: clay(0xa44a3c) }); } if (fine) { const q = G.at(L - 4.4, RUN - 0.38, y + 0.06), [x, , z] = q; m.mesh.lathe({ x, z, sides: 8, rings: [[0.05, y + 0.06], [0.05, y + 0.3], [0.085, y + 0.32], [0.085, y + 0.42], [0.02, y + 0.45]], ...of('concrete', 0x8d5b50) }); } }
  // the concrete step before the door, a white post at its edge; the rain pipe, white above and black below; two bits of driftwood on the wall
  m.box(G, B - 0.02, 10.6, 0, OUT + 0.14, FOOT, 8.48, PLINTH); m.box(G, B, 10.64, 0, OUT + 0.17, 8.4, 8.5, of('concrete', 0xa5a29c));
  if (!fine) return;
  m.mesh.bar(G.at(10.52, 1.08, 8.45), G.at(10.52, 1.08, 9.52), 0.035, WHITE, near ? 8 : 5);
  m.pipe(G, 14.72, 0, 9.24, 11.2, WHITE); m.pipe(G, 14.72, 0, FOOT + 0.6, 9.24, BLACK);
  for (const [a, p, b, q, r] of [[0.24, 9.92, 0.12, 9.45, 0.03], [0.26, 9.6, 0.06, 9.5, 0.022]]) m.mesh.bar(D.g.at(D.s * a, 0.04, p), D.g.at(D.s * b, 0.04, q), r, of('boards', 0xa5713f), 5);
}

// The store across the lane: pale boards to the south, a dark end under a flat felt roof.
const store = (m) => {
  const a = [913.68, -1058.09], t = [0.996, -0.0891], at = (u, o) => [a[0] + t[0] * u - t[1] * o, a[1] + t[1] * u + t[0] * o], s = 5.73, d = -3.59, DARK = of('boards', 0x4b4f54), SUN = of('boards', 0xc9c8c1), FELT = of('concrete', 0x9a9d9c), y = 9.7, lid = (o0, o1, u0, u1, look) => m.box(new Frame(...a, ...t), u0, u1, o0, o1, y, y + 0.1, look);
  flatBlock(m, [at(0, 0), at(s, 0), at(s, d), at(0, d)], { y0: 7.0, top: y, look: SUN, sunk: 0, roof: FELT, cope: FELT, thick: 0.05, walls: [{}, { look: DARK, holes: (w) => [{ u0: 0.7, u1: 2.5, y0: 7.7, y1: 9.5, style: null, sill: false, deep: 0.3 }] }, { look: DARK }, { look: SUN }] }); lid(d - 0.1, 0.1, -0.1, s + 0.12, FELT);
};

// ---- the long granite house. u runs along its front from the north-west end, o out to the south-west
export const H = new Frame(886.0, -1155.2, 0.655, 0.7556);
const STONE = { tones: hexes([0xa4978a, 0x998d82, 0xaea296, 0x90857b, 0xa19488, 0xa79583, 0xb4a99c, 0x8c837b]), look: of('coursed', 0xa09488), mortar: of('concrete', 0x9a8f82) };
const WORN = { worn: { far: STONE.look, tones: STONE.tones, mortar: STONE.mortar, lay: fitted, size: [0.44, 0.27], big: 0.22, small: 0.3, joint: 0.024, pale: 0.2, cell: 0.1 } };
const ROOF = of('slate', 0x6d6a6f), SLATES = { slate: [0x6c696f, 0x747076, 0x65636a, 0x7a767a], growth: [0xa08a4e, 0x8d7c50, 0xae8c42], wide: 0.3, gauge: 0.2 }, CREST = of('concrete', 0x8a7d62), STACK = of('render', 0x9d978b), BOARD = gloss(0x2f2f31, 'black'), RED = of('pantile', 0xa03c35);
const MID = 16.2, WING = 12.48, U0 = 0.05, U1 = 15.5, RO = -2.8, RY = 13.05, BACK = -5.75, LOW = 6.0;
function granite(m) {
  const fine = m.level > 1, sash = (a, b, p = 9.42, q = 10.92) => casement(a, b, p, q, { split: [], vent: [0.5] }, { paint: WHITE, frame: 0.08, deep: 0.15, ledge: of('concrete', 0xbcb5a8) });
  gabledBlock(m, H, { u0: U0, u1: U1, ridge: [RO, RY], front: { o: 0, eave: [0.16, 11.3] }, back: { o: BACK, eave: [BACK - 0.16, 11.26] }, foot: LOW, cover: ROOF, slates: { ...SLATES, grown: lichen({ ridge: 0.16, all: 0.03, long: U1, seed: 4 }), back: { grown: lichen({ ridge: 0.4, all: 0.3, long: U1, seed: 9 }) } }, crest: CREST, over: [0.1, 0], barge: { look: BOARD, high: 0.16 }, spout: WHITE, seed: 9, walls: {
    front: { ...WORN, holes: [sash(2.45, 3.58), sash(4.88, 5.95), sash(8.52, 9.66), sash(10.92, 12.16), sash(2.45, 3.58, 7.65, 8.8), { u0: 5.95, u1: 6.85, y0: 7.05, y1: 9.0, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.16, step: false, sill: false }, sash(8.52, 9.66, 7.65, 8.8), sash(10.92, 12.16, 7.65, 8.8)] },
    left: WORN, back: { ...WORN, holes: [sash(6.4, 7.4, 9.6, 10.8), sash(11.0, 12.0, 9.6, 10.8)] } } });
  gabledCross(m, H, { way: 1, mid: MID, half: 2.85, from: -8.85, to: 2.1, top: WING, eave: [3.0, 9.97], foot: LOW, cover: ROOF, slates: { ...SLATES, grown: lichen({ ridge: 0.14, all: 0.02, long: 11, seed: 6 }) }, crest: CREST, over: 0.1, barge: { look: BOARD, high: 0.14 }, spout: WHITE, seed: 15, walls: { low: WORN, high: { ...WORN, holes: [sash(-6.45, -5.3, 8.3, 9.68), sash(-2.9, -1.8, 8.3, 9.68), { u0: -4.5, u1: -3.6, y0: 6.75, y1: 8.8, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.16, step: false, sill: false }] }, end: WORN } });
  { const half = 2.85, g = H.back(0, 0), e = 10.02; laidWall(m, g, { u0: -MID - half, u1: -MID + half, o: 8.85, y0: LOW, top: [[-MID - half, e], [-MID, WING - 0.06], [-MID + half, e]] }, WORN, -1, 31); } // the wing's far gable
  // where the higher roof runs out over the wing's: a small hip in one plane with the wing's own slope
  { const a = [U1, RO, RY - 0.02], r = (o) => [MID, o, WING + 0.02], v = (o) => [U1, o, 11.86], some = { ...ROOF, whole: true }; m.flat(H, [a, r(-1.8), r(-3.8)], [0.65, 0, 0.75], some); m.flat(H, [a, v(-0.8), r(-1.8)], [0, 0.5, 0.85], some); m.flat(H, [a, r(-3.8), v(-4.8)], [0, -0.5, 0.85], some); if (fine) for (const s of [1, -1]) m.mesh.bar(H.at(...a), H.at(MID, RO + s, WING + 0.03), 0.06, CREST, 5); }
  // three stacks: one on each gable and one a third of the way along
  const shaft = (u0, u1, o0, o1, y0, y1) => { m.box(H, u0, u1, o0, o1, y0, y1, STACK); if (fine) { m.box(H, u0 - 0.02, u1 + 0.02, o0 - 0.02, o1 + 0.02, y0 + 0.02, y0 + 0.5, of('render', 0xd8d3c6)); m.box(H, u0 + 0.05, u1 - 0.05, o0 + 0.05, o1 - 0.05, y1, y1 + 0.06, of('concrete', 0x9a8f72)); } };
  shaft(U0, U0 + 0.56, RO - 0.42, RO + 0.42, 12.5, 14.05); shaft(7.05, 7.6, RO - 0.36, RO + 0.36, 12.6, 13.75); shaft(MID - 0.41, MID + 0.41, -8.83, -8.19, 11.9, 13.86);
  if (m.level > 0.5) { plainPot(m, H, U0 + 0.28, RO, 14.08, { high: 0.3, look: RED }); plainPot(m, H, 7.32, RO, 13.78, { high: 0.5, look: RED }); plainPot(m, H, MID, -8.5, 13.9, { high: 0.82, look: RED }); }
  // behind: a low slope of sheets against the back wall, and the long flat-roofed range of stone
  { const a = 0.9, b = 4.4, c = -9.4, y = (o) => 10.35 + ((o - c) / (BACK - c)) * 0.75, g = H.back(0, 0), SHEET = { ...of('concrete', 0x8d8b88), whole: true }; laidWall(m, g, { u0: -b, u1: -a, o: -c, y0: LOW + 1, top: [[-b, y(c)], [-a, y(c)]] }, { ...WORN, holes: [sash(2.1, 3.2, 8.8, 9.9)] }, -1, 41); for (const [u, way] of [[a, -1], [b, 1]]) { const h = outward(H, u, way), q = [[h.s * c, y(c)], [h.s * BACK, y(BACK)]].sort((p, k) => p[0] - k[0]); laidWall(m, h.g, { u0: q[0][0], u1: q[1][0], y0: LOW + 1, top: q }, WORN, h.s, 43 + way); }
    m.flat(H, [[a - 0.1, BACK, y(BACK) + 0.06], [b + 0.1, BACK, y(BACK) + 0.06], [b + 0.1, c - 0.15, y(c) + 0.02], [a - 0.1, c - 0.15, y(c) + 0.02]], [0, -0.2, 1], SHEET); m.box(g, -b - 0.1, -a + 0.1, -c + 0.02, -c + 0.15, y(c) - 0.13, y(c) + 0.02, WHITE, { under: true }); }
  range(m);
}
// The range behind: stone under a flat grey roof, convex in two pieces.
function range(m) {
  const at = (u, o) => { const [x, , z] = H.at(u, o, 0); return [x, z]; }, Y = 9.1, FELT = of('concrete', 0xa9a69d), set = { y0: 5.0, top: Y, look: STONE.look, sunk: 0.04, roof: FELT, cope: of('concrete', 0xb8b4a9), thick: 0.22 }, pane = (a, b) => casement(a, b, 7.3, 8.5, { split: [0.5] }, { paint: WHITE, deep: 0.1 });
  flatBlock(m, [[9.2, -5.9], [13.3, -5.9], [13.3, -9.0], [9.2, -9.0]].map((p) => at(...p)), set);
  flatBlock(m, [[9.2, -8.9], [20.2, -8.9], [20.2, -14.2], [9.2, -14.2]].map((p) => at(...p)), { ...set, walls: [{}, {}, { holes: (w) => [pane(1.5, 2.9), pane(4.6, 6.0), { u0: 7.4, u1: 8.4, y0: 6.3, y1: 8.4, style: 'door', leaf: 'plank', paint: of('boards', 0x7c3b32), step: false, sill: false }] }, { holes: () => [pane(1.6, 2.8)] }] });
}

export const PORTHLOO_LANE = { 233103581: built(bungalow, laneGarden), 233103586: built(store), 233102507: built(granite) };
