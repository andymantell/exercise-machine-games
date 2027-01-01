// The west half of Hugh Town's harbour front, from the Mermaid by the quay gate to the Atlantic Hotel on its posts. Openings and heights were read off
// photographs lined up with the game's camera and flattened to elevations in metres (good to about 0.3 m up and 0.5 m along); plans come from the laser
// survey. The street sides, and whatever stands behind another building, are judged. Heights are metres above mean sea level.
import { Frame, LOOK, WALLS, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { chirgwin, nextDoor } from './chirgwin.js';
import { STREET, pentland } from './pentland.js';
import { SANDPIPER } from './sandpiper.js';
import { between as side, gloss, hexes, of } from '../kit/basics.js';
import { downpipe as drain, hungBoard } from '../kit/fittings.js';
import { evenWindows as guess, flatBlock as block, plainHouse as house, greatCourses as courses, tideStain as stain, hungSlates, laidWall } from '../kit/walls.js';
import { freeWall as wallTop } from '../kit/yardwalls.js';
import { lettering } from '../kit/lettering.js';
import { standingTender as tender } from '../kit/furniture.js';
import { stoneSteps as steps } from '../kit/metal.js';
// Moved to the kit on 2027-01-01; still to be had here for work begun before that. Take them from the kit.
export { tideStain as stain } from '../kit/walls.js';
// Moved to the kit on 2027-01-01; still to be had here for work begun before that. Take them from the kit.
export { between as side } from '../kit/basics.js';
export { flatBlock as block, plainHouse as house, evenWindows as guess } from '../kit/walls.js';
export { downpipe as drain } from '../kit/fittings.js';
export { freeWall as wallTop } from '../kit/yardwalls.js';

const STONE = { layer: LAYER.squared, color: lin(0xc4b7a3) }, REAR = { layer: LAYER.squared, color: lin(0xbcb1a2) }, COURSED = { layer: LAYER.squared, color: lin(0xccbda2) }, BLOCKS = { layer: LAYER.concrete, color: lin(0xc6b9a2) };
const RENDER = { layer: LAYER.render, color: lin(0xc0b39f) }, WHITE = WALLS.white, SLATES = { layer: LAYER.slate, color: lin(0x75797b) }, OLD = { layer: LAYER.slate, color: lin(0x6a655c) };
const FELT = { layer: LAYER.concrete, color: lin(0x8b8c88) }, FRAME = { layer: LAYER.render, color: lin(0x8f8b80) }, DOORS = { layer: LAYER.boards, color: lin(0x77766e) }, DARK = { layer: LAYER.render, color: lin(0x23262a) }, BRICK = { layer: LAYER.render, color: lin(0x96695a) }, PATH = { layer: LAYER.concrete, color: lin(0xa39a8b) }, GREEN = { layer: LAYER.boards, color: lin(0x24463c) };
const HUNG_BLUE = [[0x6f7780, 0.35], [0x626a73, 0.25], [0x7c848c, 0.2], [0x565d66, 0.12], [0x8a7a66, 0.05], [0x75604c, 0.03]].map(([c, n]) => [lin(c), n]);
const SASH = 'tall', PANES = { split: [0.5], vent: [0.5, 0.5], grid: [2, 2] }, TRIPLE = { split: [0.27, 0.73], vent: [0.8, 0, 0.8] };




export const WET = { layer: LAYER.squared, color: lin(0x9d917d) }; // the foot of a wall that spring tides reach




// The Mermaid from the road (P108, P184, P1190, solved together): its gable and the front of the wing are one flush wall of old rubble, 16.1 m long, the gable's windows each of its own size, two of them under black boards.
const RUBBLE = { worn: { tones: hexes([0x95836c, 0x877866, 0x9f8e79, 0x7b6e5f, 0xa69580, 0x8e7a64, 0x817463, 0x98866f, 0x87705a]), mortar: of('concrete', 0x94846d), far: STONE, fit: true, high: [0.2, 0.4], long: [0.4, 1.15], slips: 0.3, joint: 0.016, out: 0.012, grow: 0.008, moss: 0.05, pale: 0.14, cell: 0.09 } };
const BLACK = gloss(0x1b1c1e, 'black'), SEABLUE = gloss(0x1668b8), NAVY = gloss(0x111c44), GILT = gloss(0xc9a868), PAPER = gloss(0xeef0f2), SLATE_SILL = of('slate', 0x555b60), PLANKS = of('boards', 0x3a3532);
const bare = (u0, u1, y0, y1, split, more) => ({ u0, u1, y0, y1, style: { split }, make: 'casement', frame: 0.07, deep: 0.16, sill: false, ajar: false, ...more }), OPEN = (u0, u1, y0, y1, deep = 0.3) => ({ u0, u1, y0, y1, style: null, sill: false, deep });
const GABLE = (half) => [bare(2.63, 5.0, 12.68, 13.68, [0.72], { style: { split: [0.72], vent: [0, 0.5] } }), bare(2.68, 4.9, 9.5, 10.84, [0.64], { style: { split: [0.64], vent: [0, 0.38] } }), bare(3.1, 4.07, 6.0, 7.45, []), OPEN(3.1, 4.46, 2.6, 5.42)].map((h) => ({ ...h, u0: h.u0 - half, u1: h.u1 - half }));
// Its long side by the lane: two narrow windows near the corner (P1190); those beyond the Pier House's gable are judged.
const SIDE = (l) => [bare(2.76, 3.4, 9.08, 10.8, [], { style: { split: [], vent: [0.3] } }), bare(2.8, 3.42, 5.68, 7.34, [], { style: { split: [], vent: [0.3] } }), ...guess(l, 4.4, 1.5, [0.4, 3.4, 6.2]).filter((w) => w.u0 > 5)].map((w) => ({ ...w, u0: w.u0 - l, u1: w.u1 - l }));
// A blue board with a gold line round it and white words, [[name, foot over y0, capitals' height, width], ...].
function blueBoard(m, f, u0, u1, y0, y1, words) {
  m.box(f, u0, u1, 0.03, 0.09, y0, y1, NAVY, { under: true }); if (m.level < 2) return; m.box(f, u0 + 0.045, u1 - 0.045, 0.09, 0.102, y0 + 0.045, y1 - 0.045, GILT, { under: true }); m.box(f, u0 + 0.055, u1 - 0.055, 0.102, 0.114, y0 + 0.055, y1 - 0.055, SEABLUE, { under: true });
  for (const [name, y, high, wide] of words) lettering(m, f, name, { mid: (u0 + u1) / 2, o: 0.124, y: y0 + y, high, wide, look: PAPER });
}
// The hanging sign: a mermaid sitting over an anchor, black and gold on blue.
function mermaidSign(m, g, mid, y0, W, H) {
  const P = (pts, look, o) => m.flat(g, pts.map(([x, y]) => [mid + ((x - 577) / 1025) * W, o, y0 + (1 - (y - 330) / 1235) * H]), [0, 1, 0], look), R = (a, b, c, d, look, o) => P([[a, d], [b, d], [b, c], [a, c]], look, o);
  R(122, 1052, 372, 1518, GILT, 0); R(134, 1040, 384, 1506, SEABLUE, 0.008); lettering(m, g, 'the mermaid', { mid: mid + 0.02, o: 0.02, y: y0 + H * 0.105, high: H * 0.062, wide: W * 0.72, look: PAPER });
  for (const q of [[[330, 1030], [385, 830], [440, 800], [520, 800], [450, 945], [385, 1040]], [[450, 945], [520, 800], [700, 925], [680, 985], [600, 1012], [530, 995]], [[345, 1040], [250, 1060], [212, 1150], [222, 1275], [345, 1190]], [[350, 1040], [440, 1075], [520, 1160], [530, 1280], [365, 1220]], [[905, 870], [932, 878], [882, 1140], [858, 1140]], [[790, 1060], [830, 1040], [880, 1140], [870, 1180], [820, 1140]], [[870, 1180], [870, 1140], [930, 1090], [955, 1110], [920, 1165]]]) P(q, BLACK, 0.016);
  for (const q of [[[600, 600], [680, 600], [712, 700], [694, 925], [585, 895], [575, 760]], [[690, 760], [714, 790], [728, 975], [775, 1000], [705, 1000]], [[560, 985], [480, 970], [490, 1000], [585, 990]], [[560, 510], [610, 500], [635, 560], [600, 602], [570, 575]], [[905, 830], [925, 820], [940, 835], [934, 862], [908, 858]], [[242, 1180], [330, 1060], [336, 1068], [252, 1186]], [[372, 1062], [500, 1200], [492, 1206], [366, 1070]]]) P(q, GILT, 0.024);
  for (const q of [[[528, 520], [580, 462], [650, 468], [690, 540], [640, 560], [600, 498]], [[640, 540], [690, 540], [698, 660], [670, 700], [645, 620]], [[528, 520], [562, 505], [600, 640], [625, 800], [565, 790], [515, 740], [548, 620]]]) P(q, BLACK, 0.032);
}
function roadSide(m, { f, long }, half) {
  const fine = m.level > 1, sill = 6.78, foot = 7.11, head = 8.06, top = 8.37, lights = [[0.06, 0.92], [1.9, 2.98], [4.25, 5.35], [6.62, 7.76]], small = [bare(1.62, 2.55, 4.36, 5.5, [0.25, 0.5, 0.75]), bare(4.05, 4.8, 4.42, 5.55, [1 / 3, 2 / 3])], door = OPEN(7.2, 8.62, 2.6, 5.62);
  laidWall(m, f, { u0: 0, u1: long, y0: 1.2, top: [[0, sill], [long, sill]] }, { ...RUBBLE, holes: [...small, door] }, 1, 3);
  const gaps = [0, ...lights.flat(), long]; for (let i = 0; i < gaps.length; i += 2) if (gaps[i + 1] - gaps[i] > 0.05) laidWall(m, f, { u0: gaps[i], u1: gaps[i + 1], y0: sill, top: [[gaps[i], foot + 0.03], [gaps[i + 1], foot + 0.03]] }, RUBBLE, 1, 20 + i);
  // above the stone slates lean back a little to a black board and gutter; the four windows stand upright behind them, between white cheeks
  const lean = (y) => 0.05 - 0.085 * Math.max(0, y - foot), w = Object.assign(Object.create(Object.getPrototypeOf(f)), f, { at: (u, o, y) => f.at(u, o + lean(y), y) }), hang = { size: [0.27, 0.24], uneven: 0.15, hung: SLATES, tones: HUNG_BLUE };
  if (m.level > 0.5) { for (let i = 0; i < gaps.length; i += 2) if (gaps[i + 1] - gaps[i] > 0.05) hungSlates(m, w, { ...hang, u0: gaps[i], u1: gaps[i + 1], y0: foot, y1: head, holes: [], seed: 30 + i }); hungSlates(m, w, { ...hang, u0: 0, u1: long, y0: head, y1: top, holes: [], seed: 41 }); } else m.wall(f, { u0: 0, u1: long, o: 0.03, y0: foot, top: [[0, top], [long, top]], look: SLATES });
  for (const [a, b] of lights) {
    if (m.level <= 0.5) continue; m.window(f, -0.2, { ...bare(a, b, sill, head, []), paint: PAPER });
    for (const [u, s] of [[a, 1], [b, -1]]) m.flat(f, [[u, -0.2, sill], [u, 0.03, sill], [u, 0.06, foot], [u, lean(head) + 0.05, head], [u, -0.2, head]], [s, 0, 0], PAPER);
    m.box(f, a - 0.05, b + 0.05, -0.2, 0.09, sill - 0.06, sill, SLATE_SILL, { under: true }); m.box(f, a - 0.06, b + 0.06, -0.2, 0.17, head, head + 0.06, PAPER, { under: true });
  }
  m.box(f, -0.1, long, -0.15, 0.12, top, 8.55, BLACK, { under: true }); m.box(f, -0.1, long, -0.3, -0.02, 8.5, 8.84, BLACK, { under: true }); m.box(f, -0.14, long, 0.13, 0.25, 8.54, 8.66, BLACK, { under: true });
  if (fine) { const p = (a, b, look) => m.mesh.bar(f.at(...a), f.at(...b), 0.045, look, 8); p([-0.06, 0.18, 8.55], [-0.02, 0.1, 8.2], BLACK); p([-0.02, 0.1, 8.2], [0.0, 0.08, 7.0], BLACK); p([0, 0.08, 7.0], [0.02, 0.08, 1.8], gloss(0x8d9296, 'grey')); } // black above, grey below
  for (const h of small) m.box(f, h.u0 - 0.07, h.u1 + 0.07, -0.1, 0.07, h.y0 - 0.07, h.y0, SLATE_SILL, { under: true });
  // the Slip Inn's door and its boards
  m.box(f, door.u0, door.u1, -0.3, -0.24, 2.6, door.y1, NAVY, { back: true }); m.box(f, door.u0 - 0.12, door.u1 + 0.16, -0.02, 0.05, door.y1, door.y1 + 0.32, of('concrete', 0x9a8468), { under: true }); m.box(f, door.u0, door.u1, -0.25, 0.03, 2.6, 3.62, STONE);
  if (fine) for (const u of [door.u0 + 0.12, door.u0 + 0.78]) for (const y of [4.55, 5.0]) m.box(f, u, u + 0.52, -0.24, -0.232, y, y + 0.4, gloss(0x5d7280, 'grey'), { under: true });
  blueBoard(m, f, 7.12, 8.5, 5.98, 6.54, [['mermaid welcome to', 0.33, 0.1, 0.62], ['slip inn bar', 0.13, 0.14, 1.05]]);
  for (const [u, names] of [[6.17, [['mermaid real ales', 0.72], ['mermaid great food', 0.43], ['mermaid families', 0.2], ['mermaid welcome', 0.1]]], [8.78, [['mermaid functions', 0.72], ['mermaid dog friendly', 0.43], ['mermaid disabled', 0.2], ['mermaid access', 0.1]]]]) blueBoard(m, f, u, u + 0.84, 4.58, 5.74, [['mermaid welcome to', 1.0, 0.055, 0.3], ['mermaid the mermaid', 0.9, 0.065, 0.5], ...names.map(([n, y]) => [n, y, 0.07, undefined])]);
  // the gable, in the same plane
  const mid = f.at(long + half, 0.05, 0), G = new Frame(mid[0], mid[2], ...f.t), holes = GABLE(half), L = half * 2;
  laidWall(m, G, { u0: -half, u1: half + 0.05, y0: 2.6, top: [[-half, 12.7], [0, 15.5], [half + 0.05, 12.7]] }, { ...RUBBLE, holes }, 1, 9);
  for (const [a, b, y] of [[2.2, 5.25, 13.72], [2.15, 5.28, 10.88]]) m.box(G, a - half, b - half, 0, 0.13, y, y + 0.2, BLACK, { under: true });
  for (const h of holes.slice(0, 3)) m.box(G, h.u0 - 0.06, h.u1 + 0.06, -0.12, 0.08, h.y0 - 0.07, h.y0, SLATE_SILL, { under: true });
  m.box(G, 3.1 - half, 4.46 - half, -0.26, -0.2, 2.6, 5.42, PLANKS, { back: true }); m.box(G, 3.0 - half, 4.6 - half, 0, 0.03, 5.42, 5.72, of('concrete', 0x9a8468), { under: true }); // the cellar door
  if (fine) { for (let u = 3.22; u < 4.4; u += 0.14) m.box(G, u - half, u - half + 0.008, -0.2, -0.195, 2.7, 5.4, BLACK); m.box(G, 2.25 - half, 2.75 - half, 0, 0.14, 4.92, 5.3, BLACK, { under: true }); m.mesh.bar(G.at(6.2 - half, 0.03, 9.2), G.at(6.2 - half, 0.03, 6.5), 0.012, BLACK, 4); m.mesh.bar(G.at(6.2 - half, 0.03, 8.15), G.at(L - half, 0.03, 8.3), 0.014, BLACK, 4); }
  hungBoard(m, G, 6.95 - half, { o0: 0.2, o1: 1.15, y0: 8.26, y1: 9.42, thick: 0.07, face: NAVY, edge: NAVY, draw: (q, mid) => mermaidSign(m, q, mid, 8.26, 0.95, 1.16), arm: 9.56, iron: of('boards', 0x3a2f2a) });
  if (fine) { m.mesh.bar(G.at(6.95 - half, 0.02, 8.3), G.at(6.95 - half, 0.02, 9.9), 0.022, of('boards', 0x4a3227), 5); m.mesh.bar(G.at(6.95 - half, 0.02, 9.9), G.at(6.95 - half, 0.95, 9.58), 0.014, BLACK, 4); for (const y of [8.6, 9.1]) m.mesh.bar(G.at(6.95 - half, 0.02, y), G.at(6.95 - half, 0.22, y), 0.022, of('boards', 0x4a3227), 5); m.box(G, 6.8 - half, 7.1 - half, 0.2, 0.9, 9.66, 9.72, BLACK, { under: true }); }
}

// The Mermaid: the tall old house end on to the quay, a flat-topped wing hung with slates that looks over the beach, and a low stone room beside it.
function mermaid(m) {
  const S = [156.24, -701.28], N = [148.53, -711.37], half = 3.7, d = side(S, N), n = d.f.n, mid = (p) => [p[0] - n[0] * half, p[1] - n[1] * half];
  const { f, long } = house(m, mid(N), mid(S), half, {
    y0: 2.6, eave: 12.7, ridge: 15.5, look: STONE, verge: 0.05, back: SIDE,
    ends: [[], GABLE(half)],
  });
  const at = (a, b) => [long - b, long - a], [d0, d1] = at(2.7, 8.7), o = half - 0.75; // the long dormer of two wide windows, felted black
  m.wall(f, { u0: d0, u1: d1, o, y0: 12.8, top: [[d0, 14.35], [d1, 14.35]], look: DARK, holes: [{ u0: d1 - 2.95, u1: d1 - 0.25, y0: 13.2, y1: 14.15, style: TRIPLE, sill: false, deep: 0.06 }, { u0: d0 + 0.25, u1: d0 + 2.55, y0: 13.2, y1: 14.15, style: TRIPLE, sill: false, deep: 0.06 }] });
  for (const [w, u] of [[-1, d0], [1, d1]]) m.flat(f, [[u, o, 13.2], [u, 0.8, 14.35], [u, o, 14.35]], [w, 0, 0], DARK);
  m.box(f, d0 - 0.12, d1 + 0.12, 0.7, o + 0.15, 14.33, 14.47, DARK, { under: true });
  for (const u of [long - 0.7, long - 2.2]) m.skylight(f, { u0: u - 0.35, u1: u + 0.35, mid: 0, ridge: 15.5, o: half, y: 12.7, from: 0.55, to: 0.8 });
  m.chimney(f, { u: 0.35, o: 0, y0: 14.5, y1: 16.1, l: 1.1, w: 0.6, look: STONE });
  const b0 = long - 5.1, b1 = long - 0.2; // the board with its name, under the eaves towards the quay
  for (const [c, y0, y1] of [[0, 11.12, 11.98], [0.17, 10.95, 12.15]]) m.box(f, b0 + c, b1 - c, half, half + 0.08, y0, y1, LOOK.black, { under: true }); // its corners cut square
  lettering(m, f, 'mermaid inn', { mid: (b0 + b1) / 2, o: half + 0.09, y: 11.64, high: 0.35, wide: 3.75 }); lettering(m, f, 'mermaid bar', { mid: (b0 + b1) / 2, o: half + 0.09, y: 11.18, high: 0.24, wide: 3.55, look: { layer: LAYER.render, color: lin(0xb4b3b2) } });

  // The wing. Its stone goes up to the floor; above that it is hung with slates, under a black fascia.
  const E = [169.3, -714.6], C = [165.5, -720.3], W = [155.43, -716.68], foot = 0.4, floor = 7.1, top = 8.5, e = side(E, C), q = side(C, W);
  const big = e.far(1.68, 4.82, 6.05, 8.45, { split: [0.25, 0.5, 0.75], vent: [0.37, 0.37, 0.37, 0.37] }, { sill: false, deep: 0.1 }), low = e.far(1.66, 4.82, 4.0, 5.3, 4, { deep: 0.1 });
  const lift = (s, holes, u0 = 0, u1 = s.long, y0 = foot) => { m.wall(s.f, { u0, u1, y0, top: [[u0, floor], [u1, floor]], look: STONE, holes: holes.filter((h) => h.y0 < floor).map((h) => ({ ...h, y1: Math.min(h.y1, floor) })).filter((h) => h.y1 < floor) }); };
  lift(e, [low]); // cut round the tall window by hand, as it goes through both
  const hung = (s, holes) => { m.wall(s.f, { u0: 0, u1: s.long, o: 0.05, y0: floor, top: [[0, top], [s.long, top]], look: SLATES, holes }); m.flat(s.f, [[0, 0.05, floor], [s.long, 0.05, floor], [s.long, 0, floor], [0, 0, floor]], [0, 0, -1], LOOK.lead); m.box(s.f, -0.1, s.long + 0.1, 0, 0.2, top, 8.92, LOOK.black, { under: true }); };
  hung(e, []);
  m.box(e.f, big.u0 - 0.05, big.u1 + 0.05, 0, 0.12, big.y0 - 0.05, big.y1, LOOK.white, { under: true }); m.window(e.f, 0.13, { ...big, frame: 0.1 }); // the window stands proud of the slates
  m.box(e.f, big.u0 - 0.1, big.u1 + 0.1, 0, 0.1, 5.32, 6.0, LOOK.black, { under: true });
  m.railing(e.f, [[big.u0 - 0.1, 0.12], [big.u0 - 0.1, 0.42], [big.u1 + 0.1, 0.42], [big.u1 + 0.1, 0.12]], 5.78, { high: 1.12, gap: 0.13, board: 0.03, look: LOOK.lead });
  m.box(e.f, big.u0 - 0.1, big.u1 + 0.1, 0.1, 0.44, 5.72, 5.8, LOOK.lead, { under: true });
  lift(q, [q.far(0.5, 1.5, 3.4, 5.3, 'one', { sill: false }), q.far(4.1, 5.3, 4, 5.3, { split: [0.25, 0.5, 0.75] }), q.far(7.2, 8.4, 4, 5.3, { split: [0.25, 0.5, 0.75] })].map((h) => ({ ...h, u0: q.long - h.u1, u1: q.long - h.u0 })));
  hung(q, [0.9, 3.9, 7.4].map((u) => q.far(q.long - u - 1.0, q.long - u, 7.15, 8.2, 2)));
  drain(m, e.f, e.long - 6.55, 0.05, 2.7, 8.4); drain(m, q.f, q.long - 9.9 + 9.7, 0.05, 6.7, 8.4);
  roadSide(m, side(W, N), half);
  { const b = f.back(0, -half - 0.05); laidWall(m, b, { u0: -long - 0.05, u1: 0, y0: 2.6, top: [[-long - 0.05, 12.7], [0, 12.7]] }, { ...RUBBLE, holes: SIDE(long) }, 1, 50); drain(m, b, 1.85 - long, 0, 3.4, 12.5, BLACK); }
  const I = [162.4, -711.6], K = [161.4, -706.4], lid = new Frame(0, 0, 1, 0), y1 = side(I, E), y2 = side(K, I), y3 = side(S, K); // round its yard
  for (const [s, look] of [[y1, STONE], [y2, STONE], [y3, STONE]]) { m.wall(s.f, { u0: 0, u1: s.long, y0: 3, top: [[0, 8.6], [s.long, 8.6]], look, holes: s === y2 ? [] : guess(s.long, 5.4, 1.2, [0], 2) }); m.box(s.f, 0, s.long, 0, 0.12, 8.5, 8.8, LOOK.black, { under: true }); }
  m.box(y2.f, y2.long - 3.6, y2.long - 0.2, 0, 0.1, 6.9, 8.5, WHITE, { under: true }); // a white boarded screen
  for (const p of [[E, C, W, I], [I, W, N, S, K]]) m.flat(lid, p.map(([x, z]) => [x, z, 8.82]), [0, 0, 1], FELT);

  // The low room, flat on top, with a ramp along its foot and a green door in the gap.
  const A = [174.5, -707.4], B = [169.5, -699.6], G = [168.9, -713.9], J = [165.4, -712.0], Q = [166.0, -701.6];
  block(m, [B, A, G, J, Q], { y0: 0.3, top: 6.2, look: STONE, sunk: 0.15, thick: 0.35, walls: [
    { holes: (s) => [s.far(2.6, 3.7, 4.6, 5.45, PANES), s.far(5.5, 6.6, 4.5, 5.4, { split: [], vent: [0.7] }), s.far(7.6, 9.0, 4, 5.3, { split: [], vent: [0.75] })] },
    { holes: (s) => [s.far(0.95, 2.1, 3.85, 5.2, { split: [], vent: [0.78] }), s.far(3.4, 5.6, 3.85, 5.15, { split: [0.5], vent: [0.8, 0.8] }), s.far(6.75, 7.55, 4.3, 5.1, { split: [], vent: [0.7] })] }] });
  const g = side(A, E); m.box(g.f, g.long - 0.85, g.long + 0.02, -0.15, -0.08, 3.0, 5.0, GREEN); m.box(g.f, g.long - 0.85, g.long + 0.02, -0.15, -0.05, 5.0, 6.0, { layer: LAYER.boards, color: lin(0xb99a62) }, { under: true });
  stain(m, g.f, 0, g.long - 2.4, 2.2); { const t = side(B, A); stain(m, t.f, 0, t.long, 2.05); }
  drain(m, g.f, g.long - 1.25, 0, 3.4, 5.7); drain(m, g.f, 0.3, 0, 3.4, 5.7);
  m.box(g.f, g.long - 2.4, g.long, -0.05, 0.95, 0.6, 2.75, STONE); m.flat(e.f, [[0, 1, 0.6], [e.long, 1, 0.6], [e.long, 1, 2.05], [0, 1, 2.75]], [0, 1, 0], STONE); // the ramp
  m.flat(e.f, [[0, 0, 2.75], [0, 1, 2.75], [e.long, 1, 2.05], [e.long, 0, 2.05]], [0, 0, 1], PATH); m.flat(e.f, [[e.long, 0, 0.6], [e.long, 1, 0.6], [e.long, 1, 2.05], [e.long, 0, 2.05]], [1, 0, 0], STONE);

  // The gate pier at the head of the quay, of great squared blocks.
  const p = new Frame(163.4, -723.0, -0.84, -0.54); courses(m, p, 0, 2.5, -1.9, 0, 0.6, 7.4); m.box(p, -0.1, 2.6, -2.0, 0.1, 7.4, 7.68, BLOCKS, { under: true, back: true });
}

// The backs of three houses on Hugh Street behind one long flat-topped granite wall, with brick stacks standing on it, and their boathouse and garden walls.
function terrace(m) {
  const B = [175.2, -677.6], A = [158, -703], back = 7.9, r = side(B, A), w = (a, b, y0, y1, style = SASH) => r.far(a, b, y0, y1, style);
  const small = { split: [], vent: [0.5], grid: [3, 2] }, tall = { split: [], vent: [0.5], grid: [3, 4] };
  block(m, [B, A, STREET[0], STREET[1], [168.7, -674.1]], { y0: 1.6, top: 11.95, look: REAR, sunk: 0.55, thick: 0.35, walls: [{ holes: () => [
    w(2.1, 3.2, 8.5, 10.1), w(4.95, 6.05, 8.6, 9.45, { split: [], vent: [0.5] }), w(7.2, 8.3, 8.5, 10.1), w(11.1, 12, 8.8, 10.2), w(16.1, 17.0, 8.8, 10.1), w(21.2, 22.4, 8.8, 10.2, small), w(23.3, 23.9, 9, 9.9, { split: [], grid: [2, 3] }), w(25.1, 26.2, 7.5, 9.6, tall), w(28.0, 29.2, 8.75, 10.1, small),
    w(2.1, 3.2, 6.5, 7.5), w(3.75, 4.55, 6.2, 7.45, 'one'), w(5, 6, 6.5, 7.45), w(7.2, 8.2, 6.6, 7.5), w(11.1, 11.8, 6.3, 7.5), w(16.1, 17.0, 6.2, 7.5), w(21.2, 22.6, 6.2, 7.6, { split: [0.2, 0.8], grid: [1, 3] }), w(23.8, 24.4, 6.4, 7.1, 'one'), w(27.7, 29.2, 6.2, 7.6, { split: [0.2, 0.8], grid: [1, 3] })] },
  {}, { none: true }, { none: true }] });
  nextDoor(m, STREET[1], [168.7, -674.1]); // the third house's front, with Chirgwin's
  pentland(m); // the first two houses' front on the street
  const f = r.f, u = (x) => r.long - x;
  m.box(f, 0, r.long, 0, 0.05, 10.92, 11.05, LOOK.coping, { under: true }); // the string course where the roofs begin behind it
  for (const [x, look, high, wide] of [[3.9, BRICK, 13.3, 0.8], [8.9, BRICK, 13.3, 0.8], [17.7, STONE, 13.1, 1.2]]) { m.box(f, u(x) - wide / 2, u(x) + wide / 2, 0, 0.03, 10.9, 11.95, look); m.chimney(f, { u: u(x), o: -0.36, y0: 11.4, y1: high, l: 0.75, w: wide, look, pots: 3 }); }
  for (const x of [9.3, 18.3]) m.box(f, u(x) - 0.2, u(x) + 0.2, 0.9 - back, -0.3, 11.2, 12.1, LOOK.coping);
  if (m.level > 1) { for (const [x, a, b] of [[0.5, 5, 11], [6.35, 7.6, 11], [14.9, 4.6, 11.8], [23.1, 8.2, 12], [23.7, 4.6, 8.0], [29.7, 4.8, 11]]) drain(m, f, u(x), 0, a, b); m.mesh.bar(f.at(u(23.1), 0.07, 8.2), f.at(u(23.7), 0.07, 8.0), 0.045, LOOK.white, 6); m.mesh.bar(f.at(u(4.4), 0.07, 7.75), f.at(u(6.35), 0.07, 7.65), 0.045, LOOK.white, 6); }
  // the closet built out from the middle house: slates, a sloping top, a window of three lights
  const c0 = u(14.3), c1 = u(11.95), co = 2.5, cl = f.across(c0, 0, -1), cr = f.across(c1, 0, 1);
  m.wall(f, { u0: c0, u1: c1, o: co, y0: 3, top: [[c0, 9.2], [c1, 8.65]], look: SLATES, holes: [{ u0: c0 + 0.25, u1: c1 - 0.3, y0: 7.75, y1: 8.7 - 0.12, style: { split: [0.33, 0.67], vent: [0.55, 0.55, 0.55] } }] });
  m.flat(cl, [[0, 0, 3], [co, 0, 3], [co, 0, 9.2], [0, 0, 9.2]], [0, 1, 0], SLATES); m.flat(cr, [[0, 0, 3], [-co, 0, 3], [-co, 0, 8.65], [0, 0, 8.65]], [0, 1, 0], SLATES);
  m.flat(f, [[c0 - 0.1, 0, 9.3], [c0 - 0.1, co + 0.12, 9.3], [c1 + 0.1, co + 0.12, 8.72], [c1 + 0.1, 0, 8.72]], [0, 0, 1], LOOK.lead); m.box(f, c0 - 0.1, c1 + 0.1, co, co + 0.12, 9.05, 9.18, LOOK.white, { under: true });
  // the boathouse, gable to the beach
  const a = [174.3, -692], q = [169.4, -688.7], bh = side(q, a), wide = 2.9, g = bh.f.across(bh.long, 0, 1), high = 6.45, low = 5.0;
  m.wall(g, { u0: -wide, u1: wide, y0: 0.6, top: [[-wide, low], [0, high], [wide, low]], look: COURSED });
  for (const s of [1, -1]) { m.flat(bh.f, [[0, s * wide, 1.4], [bh.long, s * wide, 0.6], [bh.long, s * wide, low], [0, s * wide, low]], [0, s, 0], COURSED); m.flat(bh.f, [[0, 0, high + 0.08], [bh.long - 0.25, 0, high + 0.08], [bh.long - 0.25, s * (wide + 0.12), low + 0.02], [0, s * (wide + 0.12), low + 0.02]], [0, s, 2], OLD); }
  for (const s of [1, -1]) m.flat(g, [[s * (wide + 0.05), 0.06, low + 0.02], [0, 0.06, high + 0.12], [0, -0.3, high + 0.12], [s * (wide + 0.05), -0.3, low + 0.02]], [s, 0, 2], LOOK.coping);
  // wide grey doors, and an inflatable tender stood up on its stern against them, as it was in 2009 (Andy saw what it was)
  m.box(g, -0.97, 0.93, 0, 0.03, 2.65, 5.15, FRAME); m.box(g, -0.88, 0.84, 0.03, 0.05, 2.65, 5.06, DOORS); m.box(g, -0.04, 0, 0.05, 0.07, 2.65, 5.06, FRAME);
  tender(m, g, 0, 0.3, 2.6);
  steps(m, g, -0.95, 0.95, 0, 0.5, 2.55, 6);
  // walls along the top of the beach, a white door in one and a slate-roofed hut behind it
  const J = [175.7, -689.7], P = [181.7, -681.0], mid = side(P, J), dl = mid.long - 7.35 + 0.8, dr = mid.long - 6.0 + 0.8;
  for (const [s, t, y1, y2] of [[0, dl, 5.3, 5.2], [dr, mid.long, 4.75, 4.7]]) { const at = (k) => [mid.f.x + mid.f.t[0] * k, mid.f.z + mid.f.t[1] * k]; wallTop(m, at(s), at(t), 0.5, y1, 0.5, STONE, y2); }
  m.box(mid.f, dl, dr, -0.25, 0.25, 0.5, 3.1, STONE); m.box(mid.f, dl, dr, 0.05, 0.14, 3.1, 5.25, LOOK.white); m.box(mid.f, dl - 0.1, dr + 0.1, -0.3, 0.3, 5.25, 5.45, LOOK.coping, { under: true, back: true }); steps(m, mid.f, dl - 0.1, dr + 0.1, 0.25, 0.4, 3.05, 7);
  const hut = mid.f; m.roof(hut, { u0: dl - 1.1, u1: dr + 1.3, mid: -1.7, ridge: 6.3, front: [-0.3, 5.3], back: [-3.1, 5.3], cover: OLD, gutter: false }); m.box(hut, dl - 1, dr + 1.2, -3, -0.35, 2.5, 5.3, STONE, { back: true });
  for (const [s, x] of [[-1, dl - 1], [1, dr + 1.2]]) m.flat(hut, [[x, -3, 5.3], [x, -0.35, 5.3], [x, -1.7, 6.3]], [s, 0, 0], STONE);
  m.box(mid.f, -0.2, mid.long, 0.2, 0.75, 0.4, 2.15, STONE); // the older, thicker foot of it
  stain(m, mid.f, -0.2, mid.long, 1.6, 0.75); stain(m, g, -wide, wide, 1.9);
  // a black-slated lean-to against the grey block
  m.flat(new Frame(0, 0, 1, 0), [[176.4, -677.6, 6.55], [182.2, -678.6, 6.55], [181.3, -681.4, 5.35], [175.4, -680.6, 5.35]], [0, -1, 2], OLD);
  wallTop(m, [181.4, -681.2], [175.4, -680.5], 2.8, 5.2, 0.3, STONE);
  // from the boathouse on to the Mermaid's low room, open to the yard in the middle
  wallTop(m, [172.9, -694.6], [171.7, -696.4], 0.5, 4.9, 0.5, STONE, 4.6); wallTop(m, [170.9, -697.6], [169.6, -699.6], 0.5, 4.3, 0.5, STONE, 4.8);
  const gap = side([171.7, -696.4], [170.9, -697.6]); m.box(gap.f, 0, gap.long, -0.25, 0.25, 0.5, 2.9, STONE, { back: true }); steps(m, gap.f, 0, gap.long, 0.25, 0.5, 2.85, 6);
}

// Three floors of brown render with wide picture windows, the ground floor stone.
function rendered(m) {
  const S = [186.46, -671.1], C = [183.2, -677.6], W = [175.3, -675.9], T = [168.7, -674], K = [172.8, -664.65];
  const cap = { layer: LAYER.concrete, color: lin(0xa9a297) }, three = { split: [0.33, 0.67], vent: [0.75, 0.75, 0.75] }, w = (u0, u1, y0, y1, style = TRIPLE) => ({ u0, u1, y0, y1, style, sill: false }); // measured from P464 and P188 together with the house on its left
  const f1 = () => [0.45, 0.45].flatMap((u, i) => [{ u0: u, u1: u + 1.5, y0: i ? 6.6 : 9.15, y1: i ? 8.0 : 10.6, style: TRIPLE }]);
  block(m, [S, C, W, T, K], { y0: 0.4, top: 11.1, look: RENDER, sunk: 0.2, cope: cap, walls: [
    { holes: () => [w(0.79, 3.0, 8.97, 10.3), w(4.3, 6.5, 8.86, 10.3), w(1.27, 2.57, 6.47, 7.82, { split: [0.3, 0.7], grid: [1, 4] }), w(4.3, 6.5, 6.32, 7.76)] },
    { holes: f1 }, {}, { none: true }] });
  chirgwin(m, T, K); // its front on the street
  const s = side(S, C), a = 4.85, b = 6.05; for (const [y, z, c, d] of [[8.97, 10.3, 0.79, 3.0], [8.86, 10.3, 4.3, 6.5], [6.47, 7.82, 1.27, 2.57], [6.32, 7.76, 4.3, 6.5]]) if (m.level > 1) m.box(s.f, c - 0.06, d + 0.06, 0, 0.07, y - 0.09, y, LOOK.white, { under: true });
  m.box(s.f, 0, a, 0, 0.04, 0.8, 5.7, STONE); m.box(s.f, b, s.long, 0, 0.04, 0.8, 5.7, STONE); m.box(s.f, a, b, 0, 0.04, 0.8, 3.3, STONE); m.box(s.f, a, b, 0.0, 0.05, 3.3, 5.3, { layer: LAYER.boards, color: lin(0xb4c3c6) }); m.box(s.f, a - 0.1, b + 0.1, 0, 0.1, 5.3, 5.5, LOOK.tarred, { under: true });
  m.window(s.f, 0.05, { u0: 1.12, u1: 2.72, y0: 4.12, y1: 5.45, style: three }); m.window(s.f, 0.05, { u0: 4.02, u1: 4.44, y0: 4.52, y1: 5.2, style: 'one' }); // the stone facing stands in front of the wall
  const k = side(K, S); m.box(k.f, k.long - 7.0, k.long, 0, 0.05, 7.84, 11.05, { layer: LAYER.sheet, color: lin(0xa5a49f) }); m.box(k.f, 6.2, k.long - 7.0, 0, 0.03, 7.84, 11.05, { layer: LAYER.render, color: lin(0x7b756c) }); m.box(k.f, 5, k.long, 0, 0.14, 7.8, 8.05, { layer: LAYER.concrete, color: lin(0x7e8287) }); // its side over the flat roof: ribbed sheets, darker render behind (P1542, P464)
  steps(m, s.f, a - 0.1, b + 0.1, 0.04, 0.6, 3.3, 8); drain(m, s.f, s.long - 0.2, 0, 5.8, 11); drain(m, s.f, 3.75, 0, 5.8, 8.0);
  m.box(s.f, 0, s.long, 0, 0.5, 0.4, 2.1, STONE); m.box(s.f, 0, s.long, 0, 0.54, 2.1, 2.27, PATH, { under: true });
}

// The long flats with two rows of white windows, by the slip.
function flats(m) {
  const S = [194.5, -650.3], N = [191, -661], NW = [184.8, -658.1], SW = [187.3, -648.6], one = { split: [0.24, 0.74], vent: [0.78, 0, 0] }, two = { split: [0.72], vent: [0, 0.7] }, wto = { split: [0.32], vent: [0.7, 0] };
  const rows = [[1.8, 3.85, one], [4.3, 5.8, wto], [6.3, 7.8, two], [8.25, 10.55, one]];
  block(m, [S, N, NW, SW], { y0: 0.4, top: 8.3, look: STONE, sunk: 0.05, cope: LOOK.white, walls: [
    { holes: (s) => rows.flatMap(([a, b, style]) => [s.far(a, b, 6.8, 7.95, style, { sill: false }), s.far(a, b, 4.45, 5.5, style, { sill: false })]) }, {}, {},
    { holes: () => [{ u0: 3.9, u1: 6.0, y0: 6.8, y1: 8.0, style: one }, { u0: 4.2, u1: 5.9, y0: 4.3, y1: 5.5, style: one }] }] });
  const s = side(S, N); m.box(s.f, 0, s.long, 0, 0.14, 8.1, 8.42, LOOK.white, { under: true });
  for (const [a, b] of rows) for (const y of [6.8, 4.45]) m.box(s.f, s.long - b - 0.12, s.long - a + 0.12, 0, 0.13, y - 0.12, y, LOOK.white, { under: true });
  m.box(s.f, 1.0, s.long - 1.4, 0, 0.08, 4.16, 4.3, LOOK.white, { under: true }); drain(m, s.f, s.long - 1.3, 0, 2.7, 8);
  m.box(s.f, -0.5, s.long, 0, 1.3, 0.2, 2.0, STONE); m.box(s.f, -0.5, s.long, 0, 1.4, 2.0, 2.16, PATH, { under: true }); stain(m, s.f, -0.5, s.long, 1.6, 1.3); // the sea wall and its walk
  house(m, [180.3, -658.8], [182.1, -644.8], 3.6, { y0: 3.4, eave: 10.4, ridge: 12.8, look: STONE, front: (l) => guess(l, 8.9, 1.2, [0], 2), back: (l) => guess(l, 4.6, 1.5, [0.2, 3.1]).map((w) => ({ ...w, u0: w.u0 - l, u1: w.u1 - l })), ends: [[-1.8, 1].map((u) => ({ u0: u, u1: u + 0.9, y0: 7.6, y1: 9, style: SASH }))] });
}

// The Atlantic's dining room: a white box on square posts over the beach, its roof a terrace behind glass, with a dark timber stair up its side.
function atlantic(m) {
  const S = [209.6, -638.6], N = [203.3, -648.5], W = [195.6, -644.2], H = [202.9, -633.8], T = [206.2, -634.2], y = 2.95, top = 6.45, s = side(S, N), q = side(N, W);
  const wall = (p, holes = [], y0 = y) => m.wall(p.f, { u0: 0, u1: p.long, y0, top: [[0, top], [p.long, top]], look: WHITE, holes });
  wall(s, [[0.3, 2.7], [3.1, 5.6], [6.0, 8.5], [8.85, 11.3]].map(([u0, u1]) => ({ u0, u1, y0: 4.0, y1: 5.25, style: 2, deep: 0.08, sill: false })));
  if (m.level > 1) for (const [a, b] of [[0.3, 2.7], [3.1, 5.6], [6.0, 8.5], [8.85, 11.3]]) for (const [y0, y1] of [[3.93, 4.0], [5.25, 5.31]]) m.box(s.f, a - 0.05, b + 0.05, 0, 0.04, y0, y1, LOOK.black, { under: true });
  m.wall(q.f, { u0: 0, u1: 4, y0: y, top: [[0, top], [4, top]], look: WHITE, holes: [{ u0: 0.35, u1: 2.8, y0: 3.15, y1: 5.15, style: { split: [0.35, 0.7] }, deep: 0.5, sill: false }] });
  m.wall(q.f, { u0: 4, u1: q.long, y0: y, top: [[4, 5.7], [q.long, 5.7]], look: WHITE }); m.box(q.f, 4, q.long, -0.2, 0.05, 5.7, 5.82, LOOK.white, { under: true });
  m.box(q.f, 7.4, 7.75, 0, 0.02, 3.55, 3.75, BRICK); for (const u of [4.95, 7.6]) m.box(q.f, u - 0.08, u + 0.08, 0, 0.015, 4.95, 5.15, LOOK.tarred);
  for (const p of [side(T, S), side(H, T)]) wall(p, [], 2.4);
  const lid = new Frame(0, 0, 1, 0); m.flat(lid, [S, N, W, H, T].map(([x, z]) => [x, z, 5.9]), [0, 0, 1], PATH); m.flat(lid, [S, N, W, H, T].map(([x, z]) => [x, z, y]), [0, 0, -1], LOOK.tarred);
  m.flat(q.f, [[4, 0, 5.7], [4, 0, top], [4, -0.2, top], [4, -0.2, 5.7]], [1, 0, 0], WHITE);
  m.box(s.f, -0.05, s.long + 0.05, -0.2, 0.05, top, top + 0.08, LOOK.white, { back: true });
  // posts, black to where the tide comes
  const post = (f, u, o, foot = -0.4) => { m.box(f, u, u + 0.75, o - 0.75, o, 1.4, y, WHITE, { back: true }); m.box(f, u - 0.02, u + 0.77, o - 0.77, o + 0.02, foot, 1.4, LOOK.black, { back: true }); };
  for (const u of [0, 2.75, 5.5, 8.25, 10.98]) { post(s.f, u, 0); post(s.f, u, -4.2); }
  post(q.f, 3.7, 0, 0.5); post(q.f, 5.9, 0, 0.8); m.wall(s.f, { u0: 0, u1: s.long, o: -7.0, y0: -0.2, top: [[0, y], [s.long, y]], look: STONE }); m.box(q.f, 6.6, q.long, -3, -0.05, 0.6, y, STONE);
  // its name, its pipes, the glass round the terrace
  m.box(s.f, 3.2, 8.0, 0, 0.07, 5.6, 6.22, LOOK.black, { under: true }); lettering(m, s.f, 'atlantic hotel', { mid: 5.6, o: 0.08, y: 5.73, high: 0.38, wide: 4.5 });
  for (const u of [2.88, 8.55]) drain(m, s.f, u, 0, 2.9, 5.55);
  const STEEL = { layer: LAYER.render, color: lin(0xb6bfc0) }, PANE = { layer: LAYER.render, color: lin(0xa9bcbd) };
  for (const [p, a, b] of [[s, 0, s.long], [q, 0, 3.4]]) { m.box(p.f, a, b, -0.14, -0.09, 7.38, 7.44, STEEL, { under: true, back: true }); if (m.level > 1) for (let u = a; u <= b + 0.01; u += (b - a) / Math.round((b - a) / 1.35)) m.box(p.f, u - 0.025, u + 0.025, -0.14, -0.09, top, 7.4, STEEL, { back: true }); m.box(p.f, a, b, -0.12, -0.11, 6.6, 6.68, PANE, { back: true, under: true }); }
  // the stair: a landing at the dining room door, up to the terrace, and a rail along the wall
  const T0 = LOOK.tarred, o1 = 1.15; m.box(q.f, -0.1, 4.1, 0.05, o1, 2.95, 3.12, T0, { under: true });
  m.railing(q.f, [[-0.05, 0.1], [-0.05, o1 - 0.05], [1.3, o1 - 0.05]], 3.12, { high: 1.0, gap: 0.5, board: 0.09 });
  for (const o of [0.12, o1 - 0.12]) m.flat(q.f, [[1.3, o, 3.0], [1.75, o, 3.0], [4.2, o, 5.55], [4.2, o, 5.9]], [0, 1, 0], T0), m.flat(q.f, [[1.3, o, 3.0], [1.75, o, 3.0], [4.2, o, 5.55], [4.2, o, 5.9]], [0, -1, 0], T0);
  for (let i = 0; i < 12; i++) m.box(q.f, 1.4 + i * 0.235, 1.68 + i * 0.235, 0.1, o1 - 0.1, 3.2 + i * 0.225, 3.26 + i * 0.225, T0, { under: true });
  for (const o of [0.1, o1 - 0.1]) for (const lift of [0.45, 0.72, 1.0]) if (m.level > 1) m.mesh.bar(q.f.at(1.3, o, 3.1 + lift), q.f.at(4.2, o, 5.85 + lift), 0.05, T0, 4);
  const line = [[4.2, 0.05], [q.long, 0.05]]; for (const h of [0.35, 0.68, 1.0]) m.box(q.f, 4.2, q.long, 0.0, 0.06, 5.82 + h - 0.12, 5.82 + h, T0, { under: true, back: true }); if (m.level > 1) for (let u = line[0][0]; u < q.long; u += 1.6) m.box(q.f, u, u + 0.1, -0.05, 0.08, 5.8, 6.86, T0, { back: true });
}

// Windows of a building made by rule, given by where they are: [x, z, height above the sea, width, height, kind].
export function put(b, list) {
  const o = b.outline, out = [];
  for (const [x, z, y, w, h, kind] of list) {
    let best = null;
    o.forEach((p, i) => { const q = o[(i + 1) % o.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, t = ((x - p[0]) * (q[0] - p[0]) + (z - p[1]) * (q[1] - p[1])) / L, u = Math.max(0, Math.min(L, t)), far = Math.hypot(p[0] + ((q[0] - p[0]) * u) / L - x, p[1] + ((q[1] - p[1]) * u) / L - z); if (!best || far < best.far) best = { far, i, u }; });
    out.push(best.i, Math.round(best.u * 100), Math.round((y - b.base) * 100), w * 100, h * 100, kind);
  }
  return out;
}

export const WEST_FRONT = {
  ...SANDPIPER,
  232699768: (mesh, level, b, Maker) => mermaid(new Maker(mesh, level)),
  992434318: (mesh, level, b, Maker) => terrace(new Maker(mesh, level)),
  992434319: () => {}, 992434320: () => {}, // both in the terrace
  992434321: (mesh, level, b, Maker) => rendered(new Maker(mesh, level)),
  992434323: (mesh, level, b, Maker) => flats(new Maker(mesh, level)),
  2326999223: (mesh, level, b, Maker) => atlantic(new Maker(mesh, level)),
  // The hotel's stone house: black bargeboards, a white door on to the terrace.
};
