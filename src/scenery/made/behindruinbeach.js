// Three low buildings on the slope behind the Ruin Beach, Old Grimsby, Tresco: a long white one under one roof of dark slates, and two of dark brown boards above it, the lower one round three sides of a court, the upper one in an L under hipped roofs.
// Read from P87 and P1318 (from the air, from the south-east and the north-east), P1345 and P1349 (over the roofs of the houses below), solved together with the laser survey (photo-tools/house). P1315, P1343 and P1283 show only corners of them.
// M, B, C: the long white one, the one with the court, the upper one. u runs along each from its south end, o out towards the beach. Metres over mean sea. The lane, the lawn and the bushes: tools/scenery/own/behindruinbeach.json.
// Judged, not seen: everything that looks west or north, left plain; the court's windows, which lie in deep shade; the lower half of the long front past its big bush.
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { wallDish } from '../kit/fittings.js';
import { picnicTable, teakSet } from '../kit/furniture.js';
import { forkedPalm, palmMops } from '../kit/planting.js';
import { hipCorner, hippedArm } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidFlank, laidWall, proudGable } from '../kit/walls.js';
import { halfDoor, lightPane } from '../kit/windows.js';

const M_FRAME = [-746.955, -5703.143, 0.351, -0.93638], B_FRAME = [-762.678, -5718.63, 0.37701, -0.92621], C_FRAME = [-790.307, -5741.224, 0.04978, -0.99876];
const WHITE = gloss(0xeef0ef), COVER = of('slate', 0x4a4a50), DARK = of('render', 0x2b2c2b), SPOUT = gloss(0x2b2c2e, 'black'), LINE = gloss(0x3a3733, 'brown'), CONCRETE = of('concrete', 0xa9a59b);
const SLATES = { slate: [0x4c4b52, 0x45454c, 0x525158, 0x3f4046, 0x55535a], growth: [0x8a6f3c, 0x7c6a48], wide: 0.3, gauge: 0.2, vary: 0.16, grown: (u, v) => (v < 0.5 ? 0.22 : 0.03) }, CREST = of('slate', 0x5d5446);
const roof = { cover: COVER, slates: SLATES, spout: SPOUT };
const BROWN = { boards: { level: true, look: of('boards', 0x4b3b33), high: 0.16, vary: 0.2 } }, CREAM = { look: of('render', 0xb9b1a3) }, LIME = { look: of('render', 0xe9ebea) };
const light = (u0, u1, y0, y1, split = [0.5], more) => lightPane(u0, u1, y0, y1, WHITE, { style: { split }, frame: 0.07, ...more });

// The long white one: 39 m under one ridge, its back eave higher where the north end is narrower. Its front stands over a dark recessed foot, as if the floor were raised.
function white(m) {
  const f = new Frame(...M_FRAME), LONG = 39.365, SPLIT = 30.3, R = [-4.0, 10.59], fine = m.level > 1, sill = { ledge: WHITE };
  const front = [light(0.3, 3.3, 7.0, 8.0, [0.25, 0.5, 0.75], sill), ...[[5.05, 6.2], [7.5, 8.7], [10.0, 11.2], [12.7, 13.8], [15.1, 16.3], [17.6, 18.6], [20.2, 21.2], [22.6, 23.8]].map(([a, b]) => light(a, b, 7.0, 7.98, [0.5], sill)), light(25.3, 27.05, 7.0, 8.0, [0.62], sill), light(27.25, 28.2, 7.0, 7.98, [0.5], sill), halfDoor(28.35, 29.15, 6.0, 7.95, gloss(0x39424a, 'grey')), light(29.8, 30.75, 7.0, 7.98, [0.5], sill), light(32.0, 33.05, 7.0, 7.98, [0.5], sill), light(34.4, 35.5, 7.0, 7.98, [0.5], sill), light(37.2, 38.3, 7.0, 7.98, [0.5], sill)];
  const eaves = { ...roof, foot: 5.95, ridge: R, crest: CREST, barge: { look: LINE, high: 0.1 } }, part = (a, b) => front.filter((h) => h.u0 >= a && h.u1 <= b);
  gabledBlock(m, f, { ...eaves, u0: 0, u1: SPLIT - 0.9, over: [0.1, 0], front: { o: 0, eave: [0.15, 8.15] }, back: { o: -8.0, eave: [-8.15, 8.15] }, seed: 5, walls: { front: { ...LIME, holes: part(0, 29.3) }, back: { ...LIME, foot: 5.6 }, left: { ...LIME, foot: 5.4, holes: [light(-4.2, -3.0, 8.5, 9.15, [0.5], sill)] } } });
  gabledBlock(m, f, { ...eaves, u0: SPLIT - 0.9, u1: LONG, over: [0, 0.1], front: { o: 0, eave: [0.15, 8.15] }, back: { o: -6.58, eave: [-6.73, 8.985] }, seed: 9, walls: { front: { ...LIME, holes: part(29.3, 40) }, back: { ...LIME, foot: 5.6 }, right: { ...LIME, foot: 5.0 } } });
  laidFlank(m, f, SPLIT - 0.9, 1, { o0: -8.0, o1: -6.58, y0: 5.6, top: [[-8.0, 8.19], [-6.58, 9.02]] }, LIME, 3);
  m.wall(f, { u0: 0, u1: LONG, o: -0.22, y0: 4.9, top: [[0, 6.0], [LONG, 6.0]], look: DARK }); m.flat(f, [[0, -0.22, 5.95], [LONG, -0.22, 5.95], [LONG, 0, 5.95], [0, 0, 5.95]], [0, 0, -1], DARK); m.box(f, LONG - 0.55, LONG, -0.3, 0, 4.6, 5.97, LIME.look);
  if (m.level < 1) return; for (const [a, b] of [[0, 28.3], [29.2, LONG]]) m.box(f, a, b, 0, 0.035, 6.12, 6.3, LIME.look, { under: true });
  m.box(f, 28.1, 29.4, 0, 0.9, 5.3, 5.93, CONCRETE, { back: true }); m.box(f, 28.1, 29.4, 0.9, 1.25, 5.3, 5.72, CONCRETE);
  if (fine) for (const u of [0.12, 19.4, 29.5, 39.2]) m.pipe(f, u, 0, 5.95, 8.05, SPOUT);
}

// The one round a court. The gables of its two wings are boarded on the court's side; the other half stands out before them in plain render, with the hearth's stack at its edge.
function court(m) {
  const f = new Frame(...B_FRAME), FOOT = 7.4, TOP = 12.05, EAVE = 10.35, H = 3.19, W = 3.02, S = 3.226, N = 16.523, O = -7.02, BACK = O - H, fine = m.level > 1, k = (TOP - EAVE) / H;
  const board = { ...roof, foot: FOOT, top: TOP, eave: [H, EAVE], half: W, way: 1, from: O, to: -0.5, over: 0.64, crest: CREST, barge: { look: LINE, high: 0.16 } };
  gabledCross(m, f, { ...board, mid: S, seed: 5, walls: { low: CREAM, high: BROWN, end: BROWN } }); gabledCross(m, f, { ...board, mid: N, seed: 9, walls: { low: BROWN, high: CREAM, end: BROWN } });
  hippedArm(m, f, { ...roof, u0: S, u1: N, ridge: [O, TOP], front: [O + H, EAVE], back: [BACK, EAVE], spout: null, under: 0.2, seed: 13 }); if (fine) m.box(f, S, N, O - 0.1, O + 0.1, TOP - 0.02, TOP + 0.07, CREST);
  const c = { slates: SLATES, cover: COVER, spout: SPOUT }, T = { y: TOP };
  hipCorner(m, f, { ...c, at: [S, O], side: { ...T, eave: [S - H, EAVE] }, behind: { ...T, eave: [BACK, EAVE] }, seed: 15 }); hipCorner(m, f.across(0, 0, -1), { ...c, at: [O, -N], side: { ...T, eave: [BACK, EAVE] }, behind: { ...T, eave: [-N - H, EAVE] }, seed: 17 });
  const B = f.back(0, 0), head = EAVE - 0.05 + (H - W) * k; laidWall(m, B, { u0: -N - W, u1: -S + W, o: -(O - W), y0: FOOT, top: [[-N - W, head], [-S + W, head]] }, BROWN, -1, 19);
  for (const [u, way, w] of [[S - W, -1, CREAM], [N + W, 1, CREAM]]) laidFlank(m, f, u, way, { o0: O - W, o1: O, y0: FOOT, top: head }, w, 21 + way);
  const o = -4.35; laidWall(m, f, { u0: S + W, u1: N - W, o, y0: FOOT, top: [[S + W, 10.55], [N - W, 10.55]] }, { ...BROWN, holes: [light(6.6, 7.4, 8.7, 9.8, []), halfDoor(9.5, 10.35, 7.95, 10.0, WHITE), light(10.75, 11.3, 8.5, 9.7, []), light(12.0, 12.9, 8.8, 9.8)] }, 1, 23);
  m.flat(f, [[S + W, o, 10.28], [N - W, o, 10.28], [N - W, O + H, 10.28], [S + W, O + H, 10.28]], [0, 0, -1], LINE); m.box(f, S + W, N - W, O + H - 0.04, O + H, 10.18, 10.34, LINE, { under: true, back: true });
  for (const [r, way] of [[S, -1], [N, 1]]) { // the rendered halves, each with its stack
    const a = Math.min(r - way * 0.3, r + way * W), b = Math.max(r - way * 0.3, r + way * W); proudGable(m, f, { ...roof, u0: a, u1: b, o0: -0.5, o1: 0.45, foot: FOOT - 0.6, ridge: [r + way * 0.33, TOP - k * 0.33], eave: [r + way * H, EAVE], from: 0.14, over: 0.14, w: CREAM, barge: { look: LINE, high: 0.12 }, seed: 25 + way });
    laidStack(m, f, { u0: r - 0.33, u1: r + 0.32, o0: -0.18, o1: 0.47, y0: 11.3, y1: 12.95 }, CREAM, { look: CONCRETE, high: 0.07, over: 0.05 }, [], CONCRETE, 27 + way); if (fine) m.box(f, r - 0.16, r + 0.16, -0.02, 0.3, 13.02, 13.2, DARK, { back: true });
  }
  if (fine) { wallDish(m, f, 17.2, 0.45, 10.7, of('render', 0xd9dad6), 0.3, -0.3); m.box(f, 17.14, 17.3, 0.45, 0.55, 8.25, 8.45, WHITE, { under: true }); }
}

// The upper one: a bar and a wing at its north end, hipped at all its free ends.
function upper(m) {
  const f = new Frame(...C_FRAME), FOOT = 10.1, TOP = 14.34, EAVE = 12.95, O = -2.58, U = 17.29, H = 2.84, BACK = O - 2.88, S = 0.3, E = 10.148, fine = m.level > 1, T = { y: TOP }, c = { slates: SLATES, cover: COVER, spout: SPOUT }, head = EAVE + 0.09;
  hippedArm(m, f, { ...roof, u0: S, u1: U, ridge: [O, TOP], front: [0.3, EAVE], back: [BACK, EAVE], hip: { left: 2.88 }, under: 0.32, seed: 31 });
  const g = f.across(U, 0, -1); hippedArm(m, g, { ...roof, u0: O, u1: E, ridge: [0, TOP], front: [H, EAVE], back: [-H, EAVE], hip: { right: 2.655 }, under: 0.32, seed: 35 });
  hipCorner(m, f.across(0, 0, -1), { ...c, at: [O, -U], side: { ...T, eave: [BACK, EAVE] }, behind: { ...T, eave: [-U - H, EAVE] }, seed: 37 });
  if (fine) { m.box(f, S + 2.9, U, O - 0.09, O + 0.09, TOP - 0.02, TOP + 0.06, CREST); m.box(f, U - 0.09, U + 0.09, O, E - 2.67, TOP - 0.02, TOP + 0.06, CREST); }
  const s = U - H + 0.28, n = U + H - 0.3, e = E - 0.3, back = BACK + 0.3, B = f.back(0, 0), flat = (a, b) => [[a, head], [b, head]];
  laidWall(m, f, { u0: S + 0.3, u1: s, o: 0, y0: FOOT, top: flat(S + 0.3, s) }, { ...BROWN, holes: [light(3.8, 4.5, 11.5, 12.6, []), halfDoor(5.4, 6.35, 10.42, 12.65, WHITE), light(7.4, 8.4, 11.3, 12.6), light(11.9, 12.7, 11.5, 12.6, [])] }, 1, 41);
  laidWall(m, B, { u0: -n, u1: -S - 0.3, o: -back, y0: FOOT, top: flat(-n, -S - 0.3) }, BROWN, -1, 43); laidFlank(m, f, S + 0.3, -1, { o0: back, o1: 0, y0: FOOT, top: head }, BROWN, 45); laidFlank(m, f, n, 1, { o0: back, o1: e, y0: FOOT, top: head }, BROWN, 47);
  laidFlank(m, f, s, -1, { o0: 0, o1: e, y0: FOOT, top: head }, { ...BROWN, holes: [light(1.6, 2.45, 11.1, 12.45, []), light(3.55, 4.4, 11.5, 12.6, []), halfDoor(5.25, 6.1, 10.42, 12.4, WHITE)] }, 49);
  laidWall(m, f, { u0: s, u1: n, o: e, y0: FOOT, top: flat(s, n) }, { ...BROWN, holes: [light(16.3, 17.15, 11.2, 12.65, []), light(17.75, 18.6, 11.2, 12.65, [])] }, 1, 51);
  if (!fine) return; wallDish(m, f.across(s, 0, 1), -(e - 0.3), 0, 12.35, of('render', 0xd9dad6), 0.34, 0.5); for (const [u, o] of [[S + 0.4, 0], [s - 0.1, 0]]) m.pipe(f, u, o, FOOT + 0.3, EAVE, SPOUT); m.pipe(f, n - 0.1, e, FOOT + 0.3, EAVE, SPOUT);
}

function whiteGarden(m) { const f = new Frame(...M_FRAME); if (m.level > 1) picnicTable(m, f, 19.3, 4.9, 5.5); }
// Before the court: the big cabbage palms at its south side, and the low pale walls that hold the terrace up.
function courtGarden(m) {
  const f = new Frame(...B_FRAME), HEADS = [[-0.9, 0.1, 1.0, 1.6], [0.9, 0.35, 0.6, 1.6], [0.1, -0.7, 0, 1.5], [0.15, 0.9, 0.5, 1.5], [-0.5, 0.7, 1.9, 1.5], [0.7, 0.9, 2.1, 1.5], [-0.7, -0.6, 1.7, 1.4]];
  const palm = (u, o, y, h, s) => {
    const heads = HEADS.map(([a, b, d, r]) => [u + a, o + b, h - d, r * s]); if (m.level > 0.5 && m.level < 2) palmMops(m, heads.map(([a, b, c, r]) => { const [x, , z] = f.at(a, b, 0); return [x, z, c, r * 1.3]; }), 40);
    forkedPalm(m, f, { at: [u, o], foot: y - 0.2, fork: [u + 0.1, o, y + (h - y) * 0.45], r: 0.14, heads, plumes: [[u + 0.2, o + 0.3, h - 0.9], [u - 0.3, o, h - 0.6]], afar: 0x5d6138 });
  };
  palm(3.4, 1.9, 7.2, 12.4, 1.1); palm(5.4, 1.5, 7.3, 11.7, 1); palm(6.6, 2.4, 7.0, 11.0, 0.95);
  if (m.level < 1) return; m.box(f, 7.0, 14.9, 1.55, 1.8, 6.6, 7.55, CREAM.look, { back: true }); m.box(f, 13.55, 14.65, 0.55, 1.3, 7.5, 8.45, CREAM.look, { back: true });
}
// The upper one's terrace: a table and chairs on the pale slabs by its door.
function upperGarden(m) {
  if (m.level > 1) teakSet(m, new Frame(...C_FRAME), 2.6, 4.2, 2.6, 3.6, 10.36);
}
export const BEHINDRUINBEACH = { 232619553: built(white, whiteGarden), 232619554: built(court, courtGarden), 232660644: built(upper, upperGarden) };
