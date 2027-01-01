// Three houses on the hill above Porthmellon, St Mary's, all in P457 from the far end of the beach: the big slate-roofed house (OpenStreetMap 233004430; also P1520, P1394 and P472), the white house with the blue balcony (233004407; also P1394) and the cream house with the black one (232699473). P84 has all three from the air, older and far off.
// Measured from those five together with the laser survey, within 1.5 to 3 pixels. In each, u runs along the front from the south-east, o out downhill to the north-east; heights are above mean sea level.
// The shrubs round them stand where the survey has them (tools/scenery/own/jacksonshill.json).
// Judged, as no photograph shows them: every back and south-east side, where the survey gives the roofs but not the openings; the slate house's lower openings in its white gable (P457 shows them through a hedge), and what stands behind its ridge, which is made from the survey's heights alone.
import { Frame, lin } from '../parts.js';
import { chance, shiplap } from '../kit.js';
import { lichen, slated } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { downpipe } from '../kit/fittings.js';
import { castFlight } from '../kit/metal.js';
import { bargeBoard, bargeLine, crest, eaveBoards, hippedRoof, mortaredHip, roofCowl, slatedDormer, tileSlope } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidFlank, laidWall, uprightBoards } from '../kit/walls.js';
import { leafMound } from '../kit/planting.js';
import { fitted } from '../hewn.js';

const A = new Frame(783.582, -601.652, -0.60498, -0.79624), B = new Frame(796.868, -590.317, -0.58519, -0.8109), C = new Frame(805.235, -576.726, -0.56266, -0.82669);
const WHITE = of('render', 0xe9eaea), UPVC = gloss(0xf1f2f2), BROWN = gloss(0x46352b, 'brown'), GREY = of('concrete', 0x7e7a72);
const pane = (u0, u1, y0, y1, split = [], more = {}) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)) }, make: 'casement', paint: UPVC, frame: 0.065, deep: 0.1, ajar: false, sill: false, ledge: UPVC, ...more });
const glass = (u0, u1, y0, y1, more = {}) => ({ u0, u1, y0, y1, style: 'door', leaf: 'glazed', leaves: 1, paint: UPVC, deep: 0.1, sill: false, step: false, ...more });
const solid = (m, f) => (a, b, p, q, y, z, look) => m.box(f, a, b, p, q, y, z, { ...look, whole: true }, { under: true, back: true });

// --- The slate house
const STONE = { worn: { tones: hexes([0x857e74, 0x92897c, 0x777067, 0x9a9083, 0x827970, 0x6e6860, 0x8d8070, 0x878379]), mortar: of('concrete', 0x8f8675), far: of('rubble', 0x7c7871), lay: fitted, size: [0.34, 0.2], big: 0.22, small: 0.4, joint: 0.028, pale: 0.2, cell: 0.1 } }, UNSEEN = { worn: { ...STONE.worn, size: [0.52, 0.3], cell: 0.4 } };
const DARK = { slate: [0x4b4c4f, 0x525357, 0x45464a, 0x5a5a5c], growth: [0x77735f, 0x857d62], wide: 0.3, gauge: 0.22 }, OLD = { slate: [0x6e695f, 0x777165, 0x625e57, 0x827a69], growth: [0x87795a, 0x938358, 0x7f755c, 0x928769], wide: 0.3, gauge: 0.22 };
const main = (o) => 21.58 - (8.64 + o) * 0.9; // the front slope, which runs from the ridge right down over the ground floor
const brown = { paint: BROWN, ledge: BROWN, frame: 0.08 };

function slateHouse(m) {
  const f = A, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, l = (v) => (some ? v : []), R0 = -10.4, top = main(R0), set = { ...DARK, grown: lichen({ ridge: 0.15, all: 0.07, seed: 3 }) };
  // the long wing under the front slope, as far as the tower
  gabledBlock(m, f, { u0: -0.1, u1: 4.3, ridge: [R0, top], front: { o: -5.55, eave: [-5.3, main(-5.3)] }, back: { o: -14.9, eave: [-15.1, top - 4.7] }, foot: 15, over: [0.12, 0], cover: of('slate', 0x4b4c4f), slates: set, crest: of('concrete', 0x5c5a56), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.17 }, seed: 5, walls: {
    front: UNSEEN, left: { ...UNSEEN, holes: l([pane(-11.2, -9.9, 19.3, 20.6, [-10.55], brown)]) }, back: UNSEEN, right: null } });
  // and on past it, a catslide in front of the tower with a white board up its open side
  const c0 = -9.15, e = -5.3, walls = { u0: 4.3, u1: 11.2, y0: 14, top: [[4.3, main(-5.55) - 0.12], [11.2, main(-5.55) - 0.12]] };
  slated(m, f, { left: () => 4.28, right: () => 11.37, top: [c0, main(c0)], foot: [e, main(e)], ...set, seed: 9 });
  m.flat(f, [[4.3, c0, main(c0) - 0.06], [11.35, c0, main(c0) - 0.06], [11.35, e, main(e) - 0.06], [4.3, e, main(e) - 0.06]], [0, -0.7, -1], of('render', 0x3a3835));
  laidWall(m, f, { ...walls, o: -5.55 }, { ...STONE, holes: l([pane(8.25, 9.9, 16.75, 18.3, [8.7], brown)]) }, 1, 11); laidFlank(m, f, 11.2, 1, { o0: -9.2, o1: -5.55, y0: 14, top: [[-9.2, main(-9.2) - 0.12], [-5.55, main(-5.55) - 0.12]] }, STONE, 13);
  eaveBoards(m, f, 4.35, 11.37, e, main(e), { deep: 0.16, inn: 0.28 }); bargeBoard(m, f, [11.38, c0 - 0.1, main(c0 - 0.1) + 0.04], [11.38, e, main(e) + 0.04], [1, 0, 0], UPVC, 0.2);
  if (fine) downpipe(m, f, 10.35, -5.55, 14.5, main(e) - 0.3, BROWN);
  if (some) m.skylight(f, { u0: 4.35, u1: 5.5, mid: R0, ridge: top, o: e, y: main(e), from: 0.39, to: 0.58, sash: of('render', 0x8c9297) });
  // the white gabled arm towards the road, its corners and its foot of stone
  const box = solid(m, f), W0 = 0.42, W1 = 3.92, arm = (u) => 21.09 - ((21.09 - 18.88) / 2.42) * Math.abs(u - 2.15), under = (u) => arm(u) - 0.16, gable = [[W0, under(W0)], [2.15, under(2.15)], [W1, under(W1)]];
  const LIGHT = pane(1.6, 2.8, 16.95, 19.15, [], { ...brown, style: { split: [], rails: [0.14] } }), LOW = [glass(1.5, 2.2, 13.5, 15.55, { paint: BROWN, frame: BROWN }), glass(2.42, 3.05, 13.5, 15.55, { paint: BROWN, frame: BROWN })];
  gabledCross(m, f, { way: 1, mid: 2.15, half: 2.2, from: -8.2, to: 0, top: 21.09, eave: [2.42, 18.88], foot: 12.6, over: 0.14, cover: of('slate', 0x4b4c4f), slates: { ...set, grown: lichen({ ridge: 0.2, all: 0.05, seed: 8 }) }, crest: of('concrete', 0x6c675c), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.19 }, seed: 15, walls: { low: UNSEEN, high: STONE, end: { look: WHITE, holes: l([...LOW, LIGHT]) } } });
  if (near) shiplap(m, f, { o: 0.006, y0: 13.0, y1: under(2.15), span: (y) => { const d = Math.max(0, (under(2.15) - y) / ((21.09 - 18.88) / 2.42)); return [Math.max(W0, 2.15 - d), Math.min(W1, 2.15 + d)]; }, holes: [...LOW, LIGHT] }, { ...WHITE, color: lin(0xeceded) }, { high: 0.15, seed: 4, vary: 0.03 });
  for (const [a, b] of [[-0.07, W0], [W1, 4.37]]) laidWall(m, f, { u0: a, u1: b, o: 0.035, y0: 12.6, top: [[a, under(a)], [b, under(b)]] }, STONE, 1, 17 + a);
  if (some) box(3.5, 3.72, 0.02, 0.14, 15.2, 15.42, of('render', 0x2c2b2a));
  const side = f.across(4.35 + 0.1, 0, 1), strip = { u0: 0.2, u1: 4.05, y0: 16.75, top: [[0.2, 18.68], [4.05, 18.68]] }, TALL = pane(1.0, 2.1, 16.8, 18.66, [1.55], { ...brown, deep: 0.05 }); // white boards down its side as well, over stone
  m.wall(side, { ...strip, look: WHITE, holes: l([TALL]) }); m.flat(side, [[0.2, 0, 16.75], [4.05, 0, 16.75], [4.05, -0.1, 16.75], [0.2, -0.1, 16.75]], [0, 0, -1], WHITE); for (const [u, s] of [[0.2, -1], [4.05, 1]]) m.flat(side, [[u, 0, 16.75], [u, -0.1, 16.75], [u, -0.1, 18.68], [u, 0, 18.68]], [s, 0, 0], WHITE);
  if (near) shiplap(m, side, { o: 0.004, y0: 16.75, y1: 18.68, span: () => [0.2, 4.05], holes: [TALL] }, WHITE, { high: 0.15, seed: 6, vary: 0.03 });
  // the slated dormer in the front slope
  slatedDormer(m, f, { mid: 8.3, half: 0.92, face: -6.4, back: -10.1, foot: 19.3, eave: 21.98, top: 23.08, win: { half: 0.82, y0: 19.77, y1: 21.72, more: { style: { split: [], rails: [] }, paint: UPVC } }, clad: WHITE, cheeks: of('slate', 0x45464a), slates: { ...DARK, growth: OLD.growth, grown: lichen({ ridge: 0.45, all: 0.1, seed: 4 }) }, board: UPVC, ridge: of('concrete', 0x8c6c52), lip: 0.2, over: 0.14, seed: 21 });
  // the tower: four stone walls under a steep hipped roof, gone yellow with lichen where it looks north-east
  const T = { u0: 4.3, u1: 13.5, o0: -9.2, o1: -17.7 }, EAVE = 22.02, P = [9.39, -13.67], TOP = 26.01, flat = (a, b) => [[a, EAVE - 0.05], [b, EAVE - 0.05]];
  laidWall(m, f, { u0: T.u0, u1: T.u1, o: T.o0, y0: 15, top: flat(T.u0, T.u1) }, { ...STONE, holes: l([pane(12.05, 12.9, 19.3, 21.5, [], { ...brown, style: { split: [], rails: [0.2] } })]) }, 1, 23);
  laidFlank(m, f, T.u1, 1, { o0: T.o1, o1: T.o0, y0: 15.5, top: EAVE - 0.05 }, { ...STONE, holes: l([pane(-13.9, -11.3, 19.5, 21.6, [-13.03, -12.17], brown)]) }, 25);
  laidFlank(m, f, T.u0, -1, { o0: T.o1, o1: T.o0, y0: 15.5, top: EAVE - 0.05 }, UNSEEN, 27);
  laidWall(m, f.back(0, T.o1), { u0: -T.u1, u1: -T.u0, y0: 17, top: flat(-T.u1, -T.u0) }, { ...UNSEEN, holes: l([pane(-11.6, -10.2, 19.9, 21.2, [-10.9], brown), pane(-7.6, -6.4, 19.9, 21.2, [-7], brown)]) }, 1, 29);
  const gold = lichen({ ridge: 0.3, all: 0.34, seed: 6 }), roof = { ...T, R: [[P[0] - 0.1, P[1]], [P[0] + 0.1, P[1]]], top: TOP, eave: EAVE, over: 0.3, fascia: UPVC, hips: of('concrete', 0x8d8575) };
  hippedRoof(m, f, { ...roof, ...OLD, grown: gold, sides: ['front', 'left'], hips: (side, end) => (side === 'front' && end ? of('concrete', 0x8d8575) : null), seed: 31 }); hippedRoof(m, f, { ...roof, slate: [0x5d5b57, 0x66635d, 0x54524f, 0x6e6a62], growth: OLD.growth, wide: 0.3, gauge: 0.22, grown: lichen({ ridge: 0.2, all: 0.07, seed: 7 }), sides: ['right', 'back'], seed: 33 });
  mortaredHip(m, f, [T.u1 + 0.3, T.o0 + 0.3, EAVE - 0.27], [P[0] + 0.1, P[1], TOP + 0.02], { wide: 0.17, seed: 3 });
  if (fine) { downpipe(m, f.across(T.u1, 0, 1), 9.45, 0, 15.5, EAVE - 0.35, gloss(0x4d565e, 'grey')); }
  // the roof between wing and tower that the survey has behind the ridge, and the walls it needs under it
  hippedRoof(m, f, { u0: 1.1, u1: 9, o0: -8.55, o1: -14.9, R: [[4.6, -12], [7.2, -12]], top: 24.5, eave: 21.45, over: 0.05, ...(fine ? DARK : OLD), growth: OLD.growth, grown: (u, v) => 0.75 * Math.min(1, Math.max(0.06, (2.3 - v) / 1.2)), sides: ['front', 'left', 'back'], hips: (side) => (side === 'ridge' ? of('concrete', 0x8d8575) : null), seed: 35 });
  laidWall(m, f.back(0, -14.9), { u0: -4.3, u1: -1.1, y0: 17, top: [[-4.3, 21.4], [-1.1, 21.4]] }, UNSEEN, 1, 37); laidFlank(m, f, 1.1, -1, { o0: -14.9, o1: -10.9, y0: 17, top: 21.4 }, UNSEEN, 39);
  // two rendered stacks: the great one with its flat cap in the tower's front slope, a small one behind the ridge
const K = [7.1, 7.78, -12.9, -11.85], lid = (d, y, z, look) => box(K[0] - d, K[1] + d, K[2] - d, K[3] + d, y, z, look); lid(0, 22.5, 26.3, GREY); lid(0.09, 26.24, 26.38, of('concrete', 0x77736b)); lid(-0.06, 26.38, 26.46, of('concrete', 0x6b675f)); roofCowl(m, f, 7.44, -12.3, 26.46, { high: 0.24, r: 0.1, look: of('concrete', 0x857d70) });
  box(3.17, 3.77, -12.2, -11.6, 22.5, 25.1, GREY); box(3.1, 3.84, -12.27, -11.53, 25.0, 25.15, of('concrete', 0x77736b)); roofCowl(m, f, 3.47, -11.9, 25.15, { high: 0.22, r: 0.08, look: of('concrete', 0x857d70) });
}

// The bright green conifers between it and Lower Ganilly (P1520), each of them a bundle of narrow heads: where its middle stands (u, o), how high its tip is above the sea.
const LIME = [0x6f8f2c, 0x5c7d28, 0x86a338, 0x4c6a24, 0x98b047].map((c) => of('render', c));
const CONIFERS = [[14.75, -8.4, 21.5, 0.8], [15.6, -9.3, 20.8, 0.95], [16.4, -8.8, 21.7, 1.0], [17.4, -9.4, 20.8, 1.0], [18.2, -8.7, 20.6, 0.95]];
function conifers(m) {
  for (const [i, [u, o, tip, wide]] of CONIFERS.entries()) { const some = m.level > 2 ? [[0, 0, 0], [0.55, 0.2, 0.8], [-0.5, 0.3, 0.6], [0.1, -0.6, 1.1]] : [[0, 0, 0]]; for (const [k, [a, b, less]] of some.entries()) { const [x, , z] = A.at(u + a * wide, o + b * wide, 0); leafMound(m, [x, z, 14.8], wide * (k ? 0.55 : m.level > 2 ? 0.75 : 1), tip - less - 14.8, { looks: LIME, afar: [of('render', 0x4d6a28), of('render', 0x56752b), of('render', 0x435e25)], inside: of('render', 0x4a6826), core: 0.93, many: 560, thick: m.level > 2 ? 1 : 0.4, size: m.level > 2 ? 0.075 : 0.1, loose: 1, seed: i * 5 + k + 1 }); } }
}

// --- The white house with the blue balcony
const BLUE = gloss(0x86b6d6), NAVY = { slate: [0x4a4f58, 0x515660, 0x444952, 0x585c65], growth: [0x6f7068, 0x7a7a6c], wide: 0.3, gauge: 0.24 }, PALE = of('render', 0xe8ecef);
function blueHouse(m) {
  const f = B, some = m.level > 0.5, fine = m.level > 1, l = (v) => (some ? v : []), box = solid(m, f), D = -7.6, MID = -3.7, TOP = 19.83, EAVE = 18.24, L = 11.8;
  gabledBlock(m, f, { u0: -0.1, u1: L, ridge: [MID, TOP], front: { o: 0, eave: [0.25, EAVE] }, back: { o: D, eave: [D - 0.25, EAVE] }, foot: 12, over: [0.22, 0.22], cover: of('slate', 0x4b5059), slates: { ...NAVY, grown: lichen({ ridge: 0.2, all: 0.05, seed: 5 }) }, crest: of('concrete', 0x565a62), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.19 }, seed: 41, walls: {
    front: { look: PALE, holes: l([pane(0.9, 3.05, 16.8, 18.0, [1.45]), pane(4.95, 6.6, 16.95, 17.95, [5.45, 6.1]), glass(8.8, 9.45, 15.98, 17.95), pane(9.65, 10.5, 16.9, 17.95, [10.1]), pane(0.95, 1.85, 14.9, 15.4, [], { ...brown, ledge: UPVC }), pane(4.95, 5.25, 14.4, 15.35, [], brown), glass(5.45, 6.05, 13.4, 15.35, { paint: BROWN, frame: BROWN })]) },
    right: { look: PALE, holes: l([pane(-1.75, -0.8, 17.0, 17.95, [-1.28], brown), pane(-1.75, -0.8, 14.5, 15.4, [-1.28], brown)]) }, left: { look: PALE, holes: l([pane(-4.5, -3.2, 16.9, 17.9, [-3.85])]) }, back: { look: PALE, holes: l([glass(3.0, 3.85, 15.9, 17.9), pane(5.2, 6.6, 16.9, 17.9, [5.9]), pane(8.4, 9.8, 16.9, 17.9, [9.1])]) } } });
  // the room that stands forward under the balcony, blue down its corners, and the balcony's front: a plain panel, then level boards
  const a = 6.7, b = 11.05, P = 1.1, room = { look: PALE }; laidWall(m, f, { u0: a, u1: b, o: P, y0: 11.5, top: [[a, 15.7], [b, 15.7]] }, { ...room, holes: l([pane(7.9, 9.7, 14.55, 15.4, [8.5, 9.1], { ...brown, ledge: UPVC })]) }, 1, 43);
  for (const [u, w] of [[a, -1], [b, 1]]) laidFlank(m, f, u, w, { o0: 0, o1: P, y0: 11.5, top: 15.7 }, room, 45); box(a - 0.1, b + 0.1, 0, P + 0.1, 15.68, 15.8, UPVC); box(7.1, 12.0, 0, P, 15.8, 15.95, UPVC);
  if (some) for (const [u, w] of [[a - 0.012, 0.26], [b - 0.25, 0.262]]) for (let y = 12.2, i = 0; y < 15.5; y += 0.3, i++) { const k = i % 2 ? w : w * 0.62, s = u < 8 ? u : b + 0.012 - k; m.box(f, s, s + k, P, P + 0.012, y, y + 0.3, BLUE, { under: true }); } // painted like quoins, long and short
  box(7.1, 9.5, P - 0.05, P, 15.95, 16.9, BLUE); const n = 6; if (some) for (let i = 0; i < n; i++) box(9.5, 12.0, P - 0.04, P, 15.97 + i * 0.158, 15.97 + i * 0.158 + 0.135, BLUE); else box(9.5, 12.0, P - 0.05, P, 15.95, 16.9, BLUE);
  box(7.1, 7.15, 0, P, 15.95, 16.9, BLUE); box(11.95, 12.0, 0, P, 15.95, 16.9, BLUE); for (const u of [7.1, 9.45, 11.92]) box(u, u + 0.08, P - 0.13, P - 0.05, 15.9, 16.95, UPVC); box(7.05, 12.05, P - 0.08, P + 0.03, 16.9, 16.96, UPVC);
  if (m.level > 0) castFlight(m, f.across(0, 0, -1), [1.4, 2.5], [-5.0, 12.5], [-7.4, 13.4], { n: 5, look: of('concrete', 0x7fa3ba), board: UPVC });
  box(9.6, 10.3, MID - 0.35, MID + 0.25, 19.4, 20.05, WHITE); roofCowl(m, f, 10.1, MID - 0.05, 20.05, { high: 0.85, r: 0.07 }); // a low white stub and a black flue on the ridge
  if (fine) { downpipe(m, f, 11.65, 0, 15.95, 17.95, UPVC); downpipe(m, f, 0.05, 0, 13.5, 17.95, UPVC); }
}

// The dark red shrub under its windows (P457).
const REDS = [0x6b3138, 0x7d3a40, 0x56282f, 0x8a4a4c].map((c) => of('render', c)), redShrub = (m) => { for (const [i, [u, o, r, h]] of [[2.9, 1.7, 0.85, 1.9], [3.9, 1.9, 0.7, 1.5]].entries()) { const [x, , z] = B.at(u, o, 0); leafMound(m, [x, z, 13.0], r, h, { looks: REDS, afar: REDS, many: 700, size: 0.07, seed: 61 + i }); } };

// --- The cream house with the black balcony
const CREAM = of('render', 0xe6dcc0), TILE = { far: 0x5c4f4a, tones: [0x5d504b, 0x574a46, 0x655751, 0x60524a], wide: 0.3, gauge: 0.34, growth: { tones: [0x7d7566, 0x8a7f68], grown: lichen({ ridge: 0.12, all: 0.02, seed: 12 }) } }, BLACK = gloss(0x2b2624, 'black'), BLOCK = of('concrete', 0x8b8880);
function creamHouse(m) {
  const f = C, some = m.level > 0.5, fine = m.level > 1, l = (v) => (some ? v : []), box = solid(m, f), U0 = 0.1, U1 = 9.95, MID = (U0 + U1) / 2, H = (U1 - U0) / 2, D = -13.65, TOP = 22.64, EV = 20.53, DECK = 18.15;
  gabledCross(m, f, { way: 1, mid: MID, half: H, from: D, to: 0, top: TOP, eave: [5.2, EV], foot: 13.8, over: 0.4, cover: of('slate', TILE.far), lay: (k, g, { u0, u1, top, foot, seed }) => tileSlope(k, g, { left: () => u0, right: () => u1, top, foot, kind: TILE, seed }), crest: of('concrete', 0x5a4a44), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.2 }, seed: 51, walls: {
    high: { look: CREAM, holes: l([pane(-3.1, -1.65, 19.0, 20.2, [-2.62, -2.13]), pane(-6.4, -5.3, 19.25, 20.15, [-5.85]), pane(-11.2, -10, 19.25, 20.15, [-10.6])]) }, low: { look: CREAM, holes: l([pane(-4, -2.5, 19.0, 20.2, [-3.25]), glass(-8.3, -7.4, 17.3, 19.6)]) },
    end: { look: CREAM, foot: 17.95, holes: l([pane(1.2, 2.4, 19.0, 20.3, [1.8]), glass(4.5, 5.35, DECK + 0.05, 20.25), pane(6.8, 8.8, 19.1, 20.3, [7.3, 7.8, 8.3])]) } } });
  laidWall(m, f.back(0, D), { u0: -U1, u1: -U0, o: 0, y0: 17, top: [[-U1, EV], [-MID, TOP - 0.13], [-U0, EV]] }, { look: CREAM, holes: l([pane(-7.6, -6.2, 19.3, 20.4, [-6.9]), glass(-4.6, -3.7, 18.3, 20.4)]) }, 1, 53);
  bargeLine(m, f.back(0, D), [[-MID - 5.2, EV], [-MID, TOP], [-MID + 5.2, EV]], 0.03, 0.2, UPVC);
  const gable = { u0: U0, u1: U1, o: 0.02, y0: 20.45, top: [[U0, EV + 0.02], [MID, TOP - 0.15], [U1, EV + 0.02]] }; if (fine) uprightBoards(m, f, { ...gable, tones: [0x3a2f2a, 0x342a26, 0x41352f, 0x38302c], seed: 55 }); else m.wall(f, { ...gable, look: of('boards', 0x392f2a) });
  // below the balcony: brown walls with the garage door, and grey blockwork round the side
  const low = { look: of('render', 0x6b5d52) }; laidWall(m, f, { u0: U0, u1: U1, o: 0.03, y0: 13.8, top: [[U0, 18.0], [U1, 18.0]] }, { ...low, holes: l([{ u0: 6.75, u1: 9.15, y0: 15.2, y1: 17.4, style: 'door', leaf: 'garage', straps: false, paint: UPVC, frame: UPVC, deep: 0.1, sill: false, step: false }, glass(4.45, 5.35, 15.2, 17.3, { leaf: 'half', paint: BROWN, frame: BROWN }), pane(0.6, 2.7, 16.4, 17.4, [1.3, 2.0])]) }, 1, 57);
  laidFlank(m, f, U1 + 0.02, 1, { o0: D, o1: 0, y0: 13.8, top: 18.0 }, { look: BLOCK }, 59); m.flat(f, [[U1, D, 18], [U1 + 0.02, D, 18], [U1 + 0.02, 0, 18], [U1, 0, 18]], [0, 0, 1], BLOCK);
  // the balcony, run on past the corner to the south-east
  const S = -1.2, E = 9.75, Q = 1.3; box(S, E, 0, Q, DECK - 0.22, DECK, BLACK); for (const y of [18.66, 19.1]) { box(S, E, Q - 0.06, Q, y, y + 0.11, BLACK); box(E - 0.06, E, 0, Q, y, y + 0.11, BLACK); box(S, S + 0.06, 0, Q, y, y + 0.11, BLACK); }
  const posts = some ? 7 : 4; for (let i = 0; i <= posts; i++) { const u = S + 0.05 + ((E - S - 0.1) * i) / posts; box(u - 0.045, u + 0.045, Q - 0.14, Q - 0.05, DECK, 19.25, BLACK); } for (const u of [S + 0.06, 3.3, 6.2, E - 0.06]) box(u - 0.05, u + 0.05, Q - 0.12, Q - 0.02, 14.2, DECK - 0.2, BLACK);
  roofCowl(m, f, U1 - 0.15, -7.56, 20.7, { high: 1.05, r: 0.085, look: WHITE });
  if (fine) { const g = f.across(U1, 0, 1); downpipe(m, g, 0.12, 0.02, 15, 20.3, UPVC); downpipe(m, g, 13.4, 0.02, 17.5, 20.3, UPVC); }
}
export const JACKSONS_HILL = { 233004430: built(slateHouse, conifers), 233004407: built(blueHouse, redShrub), 232699473: built(creamHouse) };
