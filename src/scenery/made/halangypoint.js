// The house at Halangy Point, St Mary's, with its glazed gable (OpenStreetMap 241991182), the flat-roofed shed before it (1307668001), the big boarded shed beside them (1307668002), a small cement store in the gorse (1307667898) and the overgrown hedge the map has as a building (1307667907).
// P1703 (October 2016) looks down on all three from the heath to the south; its camera solved with the laser survey's roofs to about 1.4 pixels of a picture 640 wide, so things read off it are good to a hand or two.
// Judged, as no photograph shows them: the backs and the east sides of all three, the house's north end, the terrace's face below its white parapet, what stands in the dark between the sheds.
// Each has a frame along its front from the west, o out to the south: H the house (its front is the glazed gable), S the flat-roofed shed, B the boarded shed. Heights are above mean sea level.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, landTable, of } from '../kit/basics.js';
import { laidWall, plainAfar as plain, stainedRender, uprightBoards } from '../kit/walls.js';
import { bargeBoard, flushDormer, oldSheets, slatePitch } from '../kit/roofs.js';
import { timberGable } from '../kit/windows.js';
import { castTank } from '../kit/quayside.js';
import { telegraphPole } from '../kit/fittings.js';
import { deadBracken, gorseBush, grow, ivyCoat, leafMound, tallPine, thicket } from '../kit/planting.js';
import { sward } from '../thicket.js';

const WHITE = of('render', 0xe9ebec), UPVC = gloss(0xf0f1f1), DARKWOOD = gloss(0x2c2a2b, 'black'), LEAD = of('concrete', 0xa3a5a4), SHADE = of('concrete', 0x23231f), CAST = of('concrete', 0x8b877e);

// The house.
const H = new Frame(1040.18, -2574.48, 0.9822, -0.1881), WIDE = 7.87, MID = 4.0, TOP = 22.8, EAVE = 20.28, DEEP = -14.1, LOW = 14.6, TERRACE = 18.42, FALL = (TOP - EAVE) / (MID + 0.15), OLD = -1.55;
const pane = (u0, u1, y0, y1, style = { split: [] }, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: DARKWOOD, frame: 0.06, deep: 0.1, ajar: false, sill: false, ...more });
const DORMERS = [[-10.1, -8.8], [-5.8, -4.3]], HEAD = 21.33;
function house(m) {
  const W = H.across(0, 0, -1), E = H.across(WIDE, 0, 1), B = H.back(0, 0), wallHead = (EAVE + 0.15 * FALL) - 0.03;
  // the side to the sea: tall dark windows that run up through the eave as dormers, a small one by the gable, two little ones low down
  laidWall(m, W, { u0: DEEP, u1: -0.2, y0: LOW, top: [[DEEP, wallHead], ...DORMERS.flatMap(([a, b]) => [[a, wallHead], [a + 0.002, HEAD], [b - 0.002, HEAD], [b, wallHead]]), [-0.2, wallHead]] }, { look: WHITE, holes: [...DORMERS.map(([a, b]) => pane(a + 0.08, b - 0.08, 19.4, 21.25, { split: [0.5], vent: [0.55, 0.55] })), pane(-1.75, -0.75, 19.28, 20.15, { split: [0.5] }), pane(-9.7, -9.2, 17.0, 17.6), pane(-5.3, -4.8, 17.0, 17.6)] });
  plain(m, E, { u0: 0.2, u1: -DEEP, y0: LOW, top: [[0.2, wallHead], [-DEEP, wallHead]], look: WHITE }); m.wall(B, { u0: -WIDE, u1: 0, o: -DEEP, y0: LOW, top: [[-WIDE, wallHead], [-MID, TOP - 0.05], [0, wallHead]], look: WHITE });
  m.wall(H, { u0: 0, u1: WIDE, o: -0.2, y0: LOW, top: [[0, 18.95], [WIDE, 18.95]], look: WHITE });
  timberGable(m, H, { mid: MID, half: MID - 0.02, o: -0.2, sill: 18.95, eave: wallHead, peak: TOP - 0.05, posts: [2.02, 6.0], bars: [1.05, 3.2, 5.2, 6.85], rails: [20.62], stem: [3.93, 4.43, 18.95, 22.1], door: [2.4, 3.05, 18.95, 20.62], wood: gloss(0x482a20, 'varnish'), out: 0.3, rafter: 0.3 });
  // slates: dark and blue on the old part, a paler strip over the glazed end beyond a pale verge
  const near = m.level > 2, D = { slate: [0x3f4652, 0x485060, 0x393f4a, 0x4f5764], growth: [0x4a515a, 0x545b62], vary: 0.1, wide: 0.3, gauge: 0.22 }, P = { slate: [0x7b7f82, 0x888b8c, 0x707477, 0x92938f], growth: [0x9a998d, 0x8b8a7c], vary: 0.14 }, grown = near ? lichen({ ridge: 0.06, all: 0.04 }) : undefined, foot = (d) => [0.15 + d, EAVE - d * FALL + 0.05];
  const cuts = [DEEP - 0.12, ...DORMERS.flat(), OLD]; for (let i = 1; i < cuts.length; i++) slatePitch(m, W, { u0: cuts[i - 1], u1: cuts[i], top: [-MID, TOP + 0.05], foot: i % 2 ? foot(0) : foot(-0.2), kind: D, grown, seed: i, trough: i % 2 === 1, fascia: UPVC, spout: gloss(0x3b3d40, 'black') });
  slatePitch(m, E, { u0: -OLD, u1: -DEEP + 0.12, top: [-(WIDE - MID), TOP + 0.05], foot: foot(0), kind: D, grown, seed: 9, fascia: UPVC, spout: gloss(0x3b3d40, 'black') });
  for (const [g, a, b, mid, n] of [[W, OLD, 0.12, -MID, 21], [E, -0.12, -OLD, -(WIDE - MID), 23]]) slatePitch(m, g, { u0: a, u1: b, top: [mid, TOP - 0.02], foot: [0.18, EAVE - 0.03], kind: P, grown, seed: n, fascia: UPVC, trough: false });
  for (const s of [-1, 1]) { const e = s < 0 ? -0.17 : WIDE + 0.17, at = (o, h) => [[e, o, EAVE + h], [MID, o, TOP + h], [MID, o + 0.16, TOP + h], [e, o + 0.16, EAVE + h]]; m.flat(H, at(OLD - 0.08, 0.13), [s * FALL, 0, 1], LEAD); m.flat(H, at(-0.05, 0.1), [s * FALL, 0, 1], LEAD); m.flat(H, [[e, OLD + 0.08, EAVE - 0.05], [MID, OLD + 0.08, TOP - 0.05], [MID, OLD + 0.08, TOP + 0.13], [e, OLD + 0.08, EAVE + 0.13]], [0, 1, 0], LEAD); bargeBoard(m, H, [e, DEEP - 0.12, EAVE], [MID, DEEP - 0.12, TOP + 0.03], [0, -1, 0], UPVC, 0.2); }
  for (const [a, b] of DORMERS) flushDormer(m, W, { u0: a, u1: b, head: HEAD, slope: [[-MID, TOP], [0.15, EAVE]], rise: 0.22, over: 0.16, high: 0.09, look: of('render', 0xc9c6bd), edge: gloss(0x8f918f, 'grey'), cover: of('slate', 0x54585f) });
  if (m.level > 1) m.mesh.bar(H.at(MID, DEEP - 0.1, TOP + 0.1), H.at(MID, 0.1, TOP + 0.08), 0.1, of('concrete', 0x7d7f80), near ? 8 : 4);
}

// The terrace before the glazed gable, over a white room: a solid white parapet on its seaward side.
function terrace(m) {
  const [a, b, out] = [0.1, 3.4, 3.9], C = of('concrete', 0x8d8b85); plain(m, H, { u0: a, u1: b, o: out, y0: LOW, top: [[a, TERRACE], [b, TERRACE]], look: WHITE, holes: [] });
  m.wall(H.across(a, 0, -1), { u0: -0.2, u1: out, y0: LOW, top: [[-0.2, TERRACE], [out, TERRACE]], look: WHITE }); { const g = H.across(b, 0, 1); m.wall(g, { u0: -out, u1: 0.2, y0: LOW, top: [[-out, TERRACE], [0.2, TERRACE]], look: WHITE }); }
  m.flat(H, [[a, -0.2, TERRACE], [b, -0.2, TERRACE], [b, out, TERRACE], [a, out, TERRACE]], [0, 0, 1], C); m.box(H, a, a + 0.1, -0.1, 1.5, TERRACE - 0.02, 19.5, WHITE, { back: true }); m.box(H, a, 1.05, -0.1, 0.0, TERRACE - 0.02, 19.5, WHITE, { back: true });
}

// The flat-roofed shed: weathered cement on a pale slab of a roof, its boarded door set deep.
const S = new Frame(1043.71, -2558.62, 0.9832, -0.1827), SL = 6.79, SD = -10.2, ROOF = 19.87, SLIP = 19.47, FAWN = of('render', 0xb3a78f), FELT = of('concrete', 0xa09488), DOOR = [2.58, 4.06, 16.5, 19.05];
function shed(m) {
  const W = S.across(0, 0, -1), E = S.across(SL, 0, 1), B = S.back(0, 0), t = SLIP, near = m.level > 2, foot = 14.8, hole = { u0: DOOR[0], u1: DOOR[1], y0: DOOR[2], y1: DOOR[3], style: null, sill: false, deep: 0.02 }, wall = { u0: 0, u1: SL, y0: foot, top: [[0, t], [SL, t]], look: FAWN, holes: [hole] };
  if (near) stainedRender(m, S, wall, { look: FAWN, marks: [0x8f8672, 0x9b9079, 0xc6bba4], much: 0.45, cell: 0.13, seed: 5 }); else m.wall(S, wall);
  m.wall(W, { u0: SD, u1: 0, y0: foot, top: [[SD, t], [0, t]], look: of('render', 0xa79c87) }); m.wall(E, { u0: 0, u1: -SD, y0: foot, top: [[0, t], [-SD, t]], look: of('render', 0xa79c87) }); m.wall(B, { u0: -SL, u1: 0, o: -SD, y0: foot, top: [[-SL, t], [0, t]], look: of('render', 0xa79c87) });
  // the door: old bare boards, gone pink and grey, half a metre in
  const [a, b, y, h] = DOOR, d = 0.5, R = of('render', 0x9a8f7a); for (const [u, s] of [[a, 1], [b, -1]]) m.flat(S, [[u, 0.01, y], [u, -d, y], [u, -d, h], [u, 0.01, h]], [s, 0, 0], R); m.flat(S, [[a, 0.01, h], [b, 0.01, h], [b, -d, h], [a, -d, h]], [0, 0, -1], R); m.flat(S, [[a, 0.01, y], [b, 0.01, y], [b, -d, y], [a, -d, y]], [0, 0, 1], CAST);
  uprightBoards(m, S, { u0: a, u1: b, o: -d, y0: y, top: [[a, h], [b, h]], tones: [0xcdb9a6, 0xc2aa98, 0xd6c6b4, 0xb7a08e, 0xcbb7a0], look: of('boards', 0xc7b29e), wide: 0.17, seed: 4 }); if (m.level > 1) { m.box(S, a + 0.72, a + 0.75, -d, -d + 0.03, y, h, SHADE); for (const k of [0.55, 1.15]) m.box(S, a + 0.5, a + 0.98, -d, -d + 0.035, y + k, y + k + 0.035, gloss(0x6b4536, 'grey')); }
  // the roof slab, a dark line under its edge, a clay pot and two short vents on it
  m.box(S, -0.12, SL + 0.12, SD - 0.12, 0.12, t, t + 0.12, of('concrete', 0x5b564d), { back: true, under: true }); m.box(S, -0.16, SL + 0.16, SD - 0.16, 0.16, t + 0.12, ROOF, FELT, { back: true, under: true }); m.flat(S, [[-0.16, SD - 0.16, ROOF + 0.004], [SL + 0.16, SD - 0.16, ROOF + 0.004], [SL + 0.16, 0.16, ROOF + 0.004], [-0.16, 0.16, ROOF + 0.004]], [0, 0, 1], of('concrete', 0xa79b8e));
  if (m.level < 2) return; const at = (u, o, r, hh, look) => { const [x, , z] = S.at(u, o, 0); m.mesh.lathe({ x, z, sides: 10, rings: [[r, ROOF], [r * 0.95, ROOF + hh], [0.01, ROOF + hh + 0.02]], ...look }); }; at(1.97, -8.0, 0.13, 0.2, of('concrete', 0xa85a36)); at(3.0, -8.6, 0.09, 0.34, DARKWOOD); at(3.72, -6.7, 0.1, 0.3, DARKWOOD);
}

// The low roof of old sheets that fills the gap to the boarded shed, open and dark in front, and what stands before it: a blue-painted boarding, old concrete tanks.
function between(m) {
  const W = S.across(0, 0, -1), [a, b, back, front] = [SL - 0.02, 10.3, -10.3, -2.4], y = (u) => 19.78 - 0.11 * (u - a); oldSheets(m, W, { u0: back, u1: front, rows: [[-b, y(b)], [-(a + 1.6), y(a + 1.6)], [-a, y(a)]].reverse(), wide: 0.9, tones: [0x9a9388, 0x8c857a, 0xa8a094], seed: 7 }, { pitch: 0.146, deep: 0.05 });
  m.wall(S, { u0: a, u1: b, o: -4.4, y0: 16.8, top: [[a, y(a) - 0.08], [b, y(b) - 0.08]], look: SHADE }); m.wall(S.back(0, 0), { u0: -b, u1: -a, o: -back - 0.1, y0: 16.8, top: [[-b, y(b) - 0.08], [-a, y(a) - 0.08]], look: of('boards', 0x8e887c) });
  const beam = [[a, -2.3, y(a) - 0.02], [b, -2.3, y(b) - 0.16]]; m.flat(S, [[...beam[0].slice(0, 2), beam[0][2] - 0.16], [...beam[1].slice(0, 2), beam[1][2] - 0.16], beam[1], beam[0]], [0, 1, 0], { ...of('boards', 0xc9c2b4), whole: true }); if (m.level > 0.5) for (const u of [a + 0.9, a + 2.4]) m.box(S, u, u + 0.1, -2.45, -2.35, 17.0, y(u) - 0.15, of('boards', 0x6f675b), { back: true });
  const Q = new Frame(1050.3, -2560.45, 2.05, -0.75), blues = [0x3f86a6, 0x4f92ae, 0x3a7d9b, 0x5e9db4, 0x478ba6]; if (m.level > 0.5) { const n = m.level > 1 ? 8 : 1; for (let i = 0; i < n; i++) m.box(Q, 0, 2.15, -0.03 + 0.008 * (i % 3), 0.02 + 0.008 * (i % 2), 17.2 + (1.3 * i) / n, 17.2 + (1.3 * (i + 1)) / n - (n > 1 ? 0.012 : 0), of('boards', blues[(i * 3) % 5]), { back: true, under: true }); for (const u of [0.05, 2.0]) m.box(Q, u, u + 0.1, -0.13, -0.03, 17.1, 18.6, of('boards', 0x8a8172), { back: true }); }
  const T = new Frame(1052.15, -2558.3, 0.93, -0.36); castTank(m, T, 0, 0.85, -1.4, 0.2, 17.3, 18.68, { seed: 1 }); castTank(m, T, 0.95, 2.15, -1.3, 0.55, 17.3, 18.72, { seed: 2, tones: [0x9c9587, 0xaaa394, 0x8a847a] }); castTank(m, T, 3.1, 4.3, -1.15, -0.05, 17.5, 18.85, { seed: 3, tones: [0xb0a898, 0xa39b8c, 0xbab2a2] });
}

// The boarded shed: silver boards under one slope of sheets that rises to the east.
const B = new Frame(1054.33, -2559.78, 0.9894, -0.1451), BL = 9.68, BD = -14.35, BW = 20.57, BE = 22.39, GROUND = 17.3, SILVER = [0xb9b5ae, 0xaaa6a0, 0xc8c5be, 0x9b9893, 0xd3d0c9, 0xb1aca3, 0xa39f99], PLANKS = of('boards', 0xb7b3ac);
const slope = (u) => BW + ((BE - BW) * u) / BL;
function boarded(m) {
  const W = B.across(0, 0, -1), E = B.across(BL, 0, 1), N = B.back(0, 0), how = { tones: SILVER, from: 2, look: of('render', 0xa5a29c), joint: of('boards', 0x77736d), wide: 0.24, uneven: 0.02, vary: 0.2 }, y = (u) => slope(u) - 0.1;
  uprightBoards(m, B, { u0: 0, u1: BL, y0: GROUND, top: [[0, y(0)], [BL, y(BL)]], ...how, seed: 3 }); uprightBoards(m, W, { u0: BD, u1: 0, y0: GROUND, top: [[BD, y(0)], [0, y(0)]], ...how, seed: 5 }); uprightBoards(m, E, { u0: 0, u1: -BD, y0: GROUND, top: [[0, y(BL)], [-BD, y(BL)]], ...how, seed: 7 }); uprightBoards(m, N, { u0: -BL, u1: 0, o: -BD, y0: GROUND, top: [[-BL, y(BL)], [0, y(0)]], ...how, seed: 9 });
  // the sheets, every third one with a clear panel let in, and a board hung under their high edge
  const rows = [BL + 0.42, 7.4, 5.0, 2.6, -0.12].map((u) => [-u, slope(u)]); oldSheets(m, W, { u0: BD - 0.15, u1: 0.15, rows, wide: 1.06, tones: [0xa39a92, 0x9a9189, 0xaba39b, 0x938b84], seed: 11, slips: Object.fromEntries([1, 3, 7, 9, 11].map((k) => [`2,${k}`, [0, 0, 0xcfcdc8]])) }, { pitch: 0.146, deep: 0.05 });
  m.flat(W, [[BD - 0.1, 0.1, BW - 0.1], [0.1, 0.1, BW - 0.1], [0.1, -BL - 0.4, slope(BL + 0.4) - 0.1], [BD - 0.1, -BL - 0.4, slope(BL + 0.4) - 0.1]], [0, 0, -1], SHADE); m.box(B, BL + 0.33, BL + 0.38, BD - 0.1, 0.05, 21.35, slope(BL + 0.35) - 0.06, PLANKS, { back: true, under: true }); m.box(B, BL, BL + 0.35, 0.0, 0.05, 21.35, slope(BL) - 0.06, PLANKS, { under: true, back: true });
  // ivy over its near corner and along the roof's edge, one stem of it up the boards
  ivyCoat(m, B, { u0: -0.25, u1: 1.3, y0: 18.1, y1: 20.95, o: 0, deep: 0.45, spread: (u, v) => 1.6 - Math.max(0, u - 0.55) * 2.4 + (v > 20.3 ? 0.5 : 0), seed: 3 }); ivyCoat(m, W, { u0: -0.9, u1: 0.25, y0: 18.1, y1: 20.85, o: 0, deep: 0.4, spread: (u) => 1.4 + Math.min(0, u + 0.3) * 1.8, seed: 5 }); ivyCoat(m, B, { u0: 1.4, u1: 1.75, y0: 18.3, y1: 20.9, o: 0, deep: 0.1, spread: (u, v) => 0.5 + 0.5 * Math.sin(v * 5), seed: 8 });
  const Q = (u, o, h) => { const [x, , z] = B.at(u, o, 0); return [x, z, h]; }; for (const [i, [u, o, h, r, k]] of [[-0.1, 0.1, 20.3, 0.5, 0.5], [0.6, 0.0, 20.5, 0.45, 0.42], [1.3, -0.05, 20.68, 0.34, 0.28], [2.0, -0.05, 20.85, 0.28, 0.16]].entries()) leafMound(m, Q(u, o, h), r, k, { looks: [0x5d6f2c, 0x6f7f35, 0x84893f, 0x4d6230].map((c) => of('render', c)), many: 1600, size: 0.07, inside: of('render', 0x28331a), seed: 7 + i });
}

// The small store of grey cement in the gorse to the south (1307667898), its roof a slab: P1703 shows its top before the boarded shed.
function store(m) {
  const plan = [[1055.9, -2544.9], [1059.5, -2541.1], [1063.1, -2544.7], [1059.5, -2548.4]], GREY = of('concrete', 0x8f8a80), y = ([x]) => 19.86 + (x - 1055.9) * 0.06; for (let i = 0; i < 4; i++) { const [p, q] = [plan[i], plan[(i + 1) % 4]], f = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]), l = Math.hypot(q[0] - p[0], q[1] - p[1]); m.wall(f, { u0: 0, u1: l, y0: 17, top: [[0, y(p)], [l, y(q)]], look: GREY }); for (const [o, n] of [[0.08, 1], [-0.02, -1]]) m.flat(f, [[-0.06, o, y(p) - 0.02], [l + 0.06, o, y(q) - 0.02], [l + 0.06, o, y(q) + 0.1], [-0.06, o, y(p) + 0.1]], [0, n, 0], { ...of('concrete', 0x66625a), whole: true }); }
  m.flat(new Frame(0, 0, 1, 0), plan.map((p) => [p[0], p[1], y(p) + 0.1]), [0, 0, 1], of('concrete', 0x807b72));
}

// What the map has as a long building here (1307667907) is a great overgrown hedge in P1703, clipped and golden towards the shed's door: its heights from the laser survey, in centimetres over 15 m, a metre to a square.
const OVERGROWN = [[0, 0, 0, 0, 0, 0, 187, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 147, 177, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 320, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 159, 0, 0, 0, 261, 266, 256, 0, 0, 0, 0, 0, 0, 0, 334, 382, 311, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 297, 312, 324, 309, 312, 280, 0, 0, 0, 0, 361, 394, 282, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 253, 342, 355, 345, 351, 290, 0, 0, 0, 373, 392, 275, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 192, 196, 357, 372, 382, 288, 0, 238, 385, 385, 255, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 218, 361, 381, 392, 383, 309, 395, 363, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 146, 240, 0, 0, 0, 0, 0, 0, 0, 0, 0, 303, 384, 397, 394, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 299, 195, 331, 243, 0, 0, 0, 0, 0, 0, 0, 323, 380, 372, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 230, 238, 279, 330, 365, 267, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 108, 0, 0, 0, 0, 230, 236, 269, 306, 363, 406, 373, 354, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [128, 131, 107, 0, 0, 0, 0, 237, 265, 274, 318, 357, 364, 403, 410, 316, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [128, 144, 135, 167, 157, 0, 0, 247, 274, 222, 259, 295, 326, 385, 452, 485, 454, 494, 273, 0, 0, 0, 0, 0, 0, 0, 0, 0], [80, 153, 153, 207, 214, 176, 176, 244, 207, 0, 276, 267, 310, 378, 395, 405, 493, 542, 473, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 68, 91, 144, 191, 233, 238, 224, 217, 0, 230, 271, 294, 315, 369, 448, 505, 536, 528, 291, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 132, 161, 254, 265, 251, 239, 243, 235, 263, 298, 354, 342, 447, 493, 526, 501, 442, 319, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 100, 207, 230, 273, 291, 294, 276, 287, 309, 398, 430, 477, 499, 506, 457, 438, 443, 306, 336, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 105, 204, 252, 283, 319, 316, 313, 330, 443, 0, 466, 484, 454, 437, 426, 432, 438, 461, 283, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 163, 271, 327, 344, 334, 339, 464, 479, 467, 474, 442, 424, 424, 425, 433, 446, 487, 484, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 166, 308, 327, 360, 383, 427, 449, 409, 451, 439, 417, 417, 425, 424, 442, 471, 486, 424, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 177, 0, 292, 331, 369, 389, 379, 427, 417, 396, 412, 415, 425, 449, 466, 478, 482, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 281, 346, 363, 357, 363, 367, 398, 405, 401, 411, 444, 458, 471, 281, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 305, 302, 329, 365, 390, 412, 412, 437, 461, 264, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 266, 326, 345, 359, 401, 424, 441, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 283, 299, 309, 337, 391, 319, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 261, 278, 293, 266, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 260, 275, 269, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]];
const DARKHEDGE = [0x34491f, 0x40582a, 0x2a3c1a, 0x4b6330, 0x566b34].map((c) => of('render', c)), CLIPPED = [0x62702c, 0x516328, 0x737c34, 0x44582a].map((c) => of('render', c));
const PINEHEAD = [0x2f4424, 0x3a5029, 0x26381e, 0x475a30].map((c) => of('render', c));
function hedge(m) {
  const wild = (x, z) => (x > 1034 ? 0.34 : -0.3) + 0.3 * Math.sin(x * 0.7 + z * 0.5); thicket(m, { at: [1018.5, -2563.5], cell: 1, base: 15, heights: OVERGROWN, foot: 13.6, deep: 3.4, bush: DARKHEDGE, brier: [...CLIPPED, CLIPPED[1], CLIPPED[2], CLIPPED[0]], wild, inside: of('render', 0x1b2512), leaves: 900, few: (x) => (x > 1034 ? 0.24 : 0.12) });
  if (m.level < 0.5) for (const [a, b, c, d, w, y] of [[1019, -2549, 1030, -2545.5, 7, 17.4], [1029, -2547.5, 1037, -2545, 11, 19.2], [1036, -2544, 1042.5, -2543, 6, 19.3], [1026, -2561.5, 1037.5, -2556, 3, 18.3]]) { const f = new Frame(a, b, c - a, d - b); m.box(f, 0, Math.hypot(c - a, d - b), -w / 2, w / 2, 13.6, y, of('render', 0x3d5228), { back: true }); }
}

// The heath side: the clipped hedge before the shed, a low golden one by the lane, the ivied pole.
function outside(m) {
  const MAP = new Frame(0, 0, 1, 0), O = -2625; telegraphPole(m, [1078.75, -2580.1], 17.8, 27.9); if (m.level > 1) leafMound(m, [1078.75, -2580.1, 18.2], 0.34, 5.2, { looks: DARKHEDGE, many: 700, size: 0.08, seed: 3 });
  // the pine the wind has bent over, its seaward side dead
  tallPine(m, MAP, { trunk: [[1074.6, O, 18.4, 0.26], [1074.2, O, 22, 0.21], [1074.6, O, 25.6, 0.17], [1076.2, O, 28.2, 0.1]], boughs: [[1076.4, O - 0.6, 29.5, 1.7], [1078.6, O + 0.5, 30.0, 1.9], [1080.8, O - 0.3, 29.6, 1.8], [1082.4, O + 0.4, 28.8, 1.2], [1079.4, O + 0.3, 28.3, 1.3], [1074.6, O - 0.4, 28.9, 1.1], [1072.3, O + 0.4, 29.6, 0.6], [1070.6, O, 28.5, 0.7], [1071.9, O - 0.5, 27.4, 0.5], [1077.2, O, 26.3, 0.8]], from: 0.5, many: 130, needle: 0.26, seed: 6 });
  if (m.level > 0.5) [[1077, O, 29.1, 1.5, 0.9], [1079.5, O + 0.3, 29.2, 1.7, 1.2], [1081.8, O, 28.6, 1.3, 1.1]].forEach(([x, z, y, r, h], i) => leafMound(m, [x, z, y], r, h, { looks: PINEHEAD, afar: PINEHEAD, many: 420, loose: 2, seed: i + 4 })); // its head, pressed flat
  grow(m, 'halangypoint');
}

// The heath P1703 looks down from, 90 m south of the houses, a row of landmarks.js: bracken gone over and sunk to the knee with low gorse through it, so that one sees over it to the big hedge. Heights from the survey.
export const HALANGY_HEATH = [1040, -2491];
const HEATH_LAND = landTable([1030, 1033, 1036, 1039, 1042, 1045, 1048, 1051], [-2504, -2501, -2498, -2495, -2492, -2489, -2486, -2483, -2480], [[16.85, 17.8, 18.44, 19.29, 19.76, 20.14, 20.7, 21.36], [17.35, 18.38, 19.24, 19.59, 20.21, 20.62, 21.2, 21.73], [17.92, 18.99, 19.57, 20.01, 20.5, 21.17, 21.64, 22.02], [18.27, 19.08, 19.79, 20.55, 21.06, 21.5, 21.89, 22.18], [18.59, 19.57, 20.32, 21.01, 21.41, 21.74, 21.93, 22.38], [18.99, 19.84, 20.63, 21.2, 21.48, 21.61, 22.26, 22.88], [19.41, 20.15, 20.91, 21.23, 21.41, 22.3, 22.86, 23.1], [19.78, 20.39, 20.82, 21.27, 21.81, 22.63, 23.09, 23.37], [20.38, 20.62, 21.02, 21.92, 22.35, 22.89, 23.53, 23.73]]), MAP = new Frame(0, 0, 1, 0);
export function halangyHeath(mesh, level, b, Make) {
  const m = new Make(mesh, level), near = level > 2, looks = [0x7c4a26, 0x8a562c, 0x68401f, 0x95622f, 0x5f6b30, 0x4f6a2c, 0x6f5a2e].map((h) => of('render', h));
  deadBracken(m, MAP, [[1035.2, -2483.6], [1042.6, -2483.6], [1048.2, -2500.5], [1033.2, -2500.5]], HEATH_LAND, { high: [0.35, 0.72], lie: 0.5, many: near ? 4.2 : 4, looks, seed: 5 });
  if (level > 1) sward(m, MAP, { ring: [[1035.2, -2483.6], [1042.6, -2483.6], [1046, -2494], [1034, -2494]], floor: HEATH_LAND, many: near ? 130 : 25, high: [0.15, 0.42], wide: near ? 0.006 : 0.02, thin: 0.3, fine: true, looks: [0x8a6a42, 0x6f5a34, 0x76753a, 0x5b6a30, 0xa08455].map((h) => of('render', h)), seed: 7 }); // old grass between its stems
  for (const [x, z, r, high, seed] of [[1040.5, -2487.6, 0.7, 0.62, 8], [1042.4, -2492, 1.0, 0.7, 10], [1037.2, -2486.6, 0.5, 0.45, 11], [1041.9, -2487.2, 0.8, 0.85, 1], [1043.6, -2489.6, 0.9, 0.8, 2], [1036.6, -2489.4, 0.6, 0.5, 3], [1038.9, -2493.6, 0.75, 0.5, 4], [1042.2, -2495.2, 0.8, 0.55, 5], [1035.4, -2496.6, 0.8, 0.6, 6], [1045.4, -2496.4, 0.9, 0.7, 7]]) { const y = HEATH_LAND(x, z); if (level < 1) m.box(MAP, x - r * 0.6, x + r * 0.6, z - r * 0.6, z + r * 0.6, y - 0.2, y + high * 0.7, of('render', 0x3b5226), { back: true }); else gorseBush(m, MAP, [x, z, y], r, high, { shoots: near ? (z > -2490 ? 520 : 260) : 90, seed }); }
}

export const HALANGY_POINT = { 241991182: built(house, terrace), 1307668001: built(shed, between, outside), 1307668002: built(boarded), 1307667898: built(store), 1307667907: built(hedge) };
