// Camberdown, St Mary's (OpenStreetMap 233102508), a stone house on the lane behind Porthloo beach, its garden wall under climbers and its bed by the lane, with the flat-roofed garden room beyond the gateposts (233102509), as P1698 has them from the
// lane in a dry summer. Solved with the laser survey to 0.9 pixels and 3 cm.
// Judged: the wing behind (its roof is the survey's; P948, from the air in 2013, has its walls white), the back, the north gable but for its render (P133); the far shoulder of the chimney; three sides of the garden room. Left out: the cloth lying at the picture's corner.
// u runs along the front from its north end, o out to the south-west; heights are above mean sea level.
import { fitted } from '../hewn.js';
import { lin, Frame } from '../parts.js';
import { block } from '../kit.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward, turnedAt, xz } from '../kit/basics.js';
import { plainPot } from '../kit/chimneys.js';
import { downpipe, gasBottle, pipeRun } from '../kit/fittings.js';
import { bookBox } from '../kit/furniture.js';
import { gravel } from '../kit/ground.js';
import { cabbagePalm, grow } from '../kit/planting.js';
import { gabledPorch } from '../kit/porches.js';
import { gabledBlock, gabledCross, tracedWall } from '../kit/walls.js';
import { casement, strapLeaf } from '../kit/windows.js';
import { boulders, iviedWall, looseStone, palingGate, roughWall, roundBoulder, wornPost } from '../kit/yardwalls.js';

const C = new Frame(911.637, -1126.508, 0.43511, 0.90038), L = 8.94, DEEP = -6.1, FOOT = 6.2, TOP = [-2.95, 14.3];
const STONE = { tones: hexes([0xa18d77, 0x8f7e6b, 0xb19c83, 0x857667, 0x9a8a78, 0x978876, 0xb7a995, 0x7f7468, 0xa3846a, 0x8b8276]), look: of('coursed', 0x95877a), mortar: of('concrete', 0x8d7c66), high: [0.14, 0.33], long: [0.2, 0.6], split: 0.34, rag: 0.035, rough: 0.01, swell: 0.014, vary: 0.26 };
const WORN = { far: of('coursed', 0x95877a), tones: STONE.tones, mortar: STONE.mortar, lay: fitted, size: [0.46, 0.26], big: 0.25, small: 0.3, joint: 0.024, pale: 0.25, cell: 0.09, quoins: ['left', 'right'] };
const WHITE = gloss(0xe9eae6), MAROON = gloss(0x4b2526, 'brown'), CREAM = of('render', 0xd8d1be), PALE = of('render', 0xd6d2c6), SLATES = { slate: [0x4e555e, 0x575e66, 0x474d56, 0x5f656c], growth: [0x8a6a3c, 0x93744a, 0x7c6038, 0x9a7d50] }, COVER = of('slate', 0x50565f), CREST = of('concrete', 0x5c6066), SILL = of('concrete', 0x8d8476);

function house(m) {
  const fine = m.level > 1, near = m.level > 2, win = (a, b, p, q, more) => casement(a, b, p, q, { split: [0.5], vent: [0.5, 0.5] }, { paint: WHITE, frame: 0.065, deep: 0.13, ledge: SILL, ...more });
  strapLeaf(m, C, 0.36, -0.07, 0.98, 7.5, 9.64, { tones: [0x4b2728, 0x452324, 0x522b2b], straps: [], wide: 0.12 }); m.box(C, 0, L, 0.01, 0.06, 11.66, 11.8, MAROON, { under: true });
  gabledBlock(m, C, { u0: 0, u1: L, ridge: TOP, front: { o: 0, eave: [0.19, 11.94] }, back: { o: DEEP, eave: [DEEP - 0.19, 11.79] }, foot: FOOT, cover: COVER, slates: { ...SLATES, grown: lichen({ ridge: 0.12, all: 0.07, long: L, seed: 4 }) }, crest: CREST, over: [0.1, 0.06], barge: { look: of('concrete', 0x8f887c), high: 0.06 }, fascia: MAROON, spout: WHITE, seed: 9, walls: {
    front: { worn: WORN, holes: [win(1.58, 2.4, 10.7, 11.66), win(3.93, 4.77, 10.7, 11.66), casement(6.62, 7.5, 10.65, 11.66, { split: [], vent: [0.5], grid: [2, 1] }, { paint: WHITE, frame: 0.065, deep: 0.13, ledge: SILL, ajar: 0 }), win(6.3, 7.05, 8.45, 9.5), win(7.2, 7.95, 8.45, 9.5), { u0: 0.35, u1: 1.35, y0: 7.5, y1: 9.66, style: null, sill: false, deep: 0.14 }], blocks: [[0.2, 1.5, 9.68, 9.9]], block: of('concrete', 0x8f8271) },
    left: { look: PALE }, right: { look: CREAM, holes: [casement(-0.95, -0.35, 8.7, 9.6, { split: [] }, { paint: WHITE, frame: 0.05, ledge: SILL })] }, back: { look: PALE, holes: [win(0.8, 1.6, 10.3, 11.3), win(0.8, 1.6, 8.0, 9.1)] },
  } });
  // the wing behind
  gabledCross(m, C, { way: -1, mid: 5.35, half: 2.85, from: -3.0, to: -10.3, top: 14.02, eave: [3.0, 11.66], foot: FOOT, cover: COVER, slates: { ...SLATES, grown: lichen({ ridge: 0.12, all: 0.07, long: 7, seed: 6 }) }, crest: CREST, over: 0.08, fascia: MAROON, spout: WHITE, seed: 15, walls: { low: { look: PALE, holes: [win(-9.4, -8.5, 10.1, 11.2), win(-8.0, -7.1, 7.9, 9.0)] }, high: { look: PALE, holes: [win(-9.4, -8.5, 10.1, 11.2), win(-9.4, -8.5, 7.9, 9.0)] }, end: { look: PALE, holes: [win(4.0, 4.9, 10.2, 11.3), win(5.8, 6.7, 10.2, 11.3), win(4.6, 6.1, 7.9, 9.0)] } } });
  // the chimney that climbs the outside of the south gable, drawing in at its shoulders; its red pot, cowl and aerial
  const { g, s } = outward(C, L, 1), mid = -2.35; m.breast(g, 0, { u: s * mid, w: 2.1, neck: 0.74, deep: 0.385, into: 0.06, y0: FOOT, y1: 11.95, y2: 12.55, y3: 14.62, look: CREAM, cope: of('render', 0xcfc8b6), slab: 0.1, slates: CREAM, pot: 'none' });
  const px = L + 0.17; if (m.level > 0.5) { plainPot(m, C, px, mid, 14.72, { high: 0.42, look: of('pantile', 0x9c3f2c) }); } if (fine) { const [x, , z] = C.at(px, mid, 0), K = gloss(0x202124, 'black'); m.mesh.lathe({ x, z, sides: near ? 16 : 8, rings: [[0.1, 15.1], [0.19, 15.13], [0.2, 15.17], [0.08, 15.22], [0.02, 15.25]], ...K }); m.mesh.bar([x, 15.2, z], [x, 15.95, z], 0.014, K, 5); for (const [h, w] of [[15.55, 0.1], [15.75, 0.16]]) m.mesh.bar(C.at(px - w, mid, h), C.at(px + w, mid, h), 0.01, K, 4); }
  // the rain pipe, a stub of rusty pipe, a dark lamp on the gable
  m.pipe(C, 8.66, 0, 7.4, 11.8, WHITE); if (fine) { pipeRun(m, C, [[6.05, 0.06, 9.5], [6.05, 0.06, 10.15], [5.95, 0.06, 10.2]], of('boards', 0x5f3423), 0.028); m.box(g, s * -0.7 - 0.07, s * -0.7 + 0.07, 0, 0.14, 9.84, 10.02, gloss(0x24262a, 'black'), { under: true }); }
  // the porch: stone, slates, maroon boards, a tablet in its gable
  const glass = win(3.72, 4.78, 8.45, 9.5, { style: { split: [0.5] } }); gabledPorch(m, C, { u: 4.25, half: 1.36, out: 1.57, peak: 10.5, eave: 9.5, look: STONE.look, stone: true, bare: true, cover: COVER, tiles: CREST, front: [glass], side: [], other: [{ o0: 0.3, o1: 1.15, y0: 7.5, y1: 9.3, style: 'door', leaf: 'plank', paint: MAROON, step: false, sill: false, deep: 0.12 }], foot: FOOT, board: MAROON });
  if (fine) { block(m, C, 3.9, 4.6, 1.5, 1.6, 9.66, 9.8, of('concrete', 0xa09584), { c: 0.02 }); for (const q of [1, -1]) m.mesh.bar(C.at(4.25 + q * 1.4, 0.05, 9.48), C.at(4.25 + q * 1.4, 1.75, 9.48), 0.045, WHITE, near ? 8 : 5); }
}

const IVY = [0x38552a, 0x466530, 0x2e4720, 0x567536, 0x68843c, 0x405d2b].map((h) => of('render', h)), WALL = { tones: hexes([0x94877a, 0x857a6c, 0xa3978a, 0x796e61, 0x8f806e]), look: of('rubble', 0x8d8071), mortar: of('concrete', 0x665b4d) };
const at = (line) => line.map(([u, o, y, h]) => [...xz(C, u, o), y, h]);
function garden(m) {
  const fine = m.level > 1, near = m.level > 2, ivy = { stones: WALL, ivy: IVY, shade: of('render', 0x2c3d1a), far: of('render', 0x4c662c), leaves: 2900, size: 0.4 };
  iviedWall(m, at([[3.75, 2.2, 7.5, 1.68], [6.3, 2.3, 7.5, 1.8]]).reverse(), { ...ivy, bare: 0.1, seed: 3 }); iviedWall(m, at([[6.3, 2.3, 7.5, 1.8], [9.0, 2.4, 7.5, 1.85]]).reverse(), { ...ivy, bare: 1.0, seed: 4 }); iviedWall(m, at([[9.0, 2.4, 7.5, 1.85], [11.0, 2.55, 7.55, 1.75], [13.5, 2.8, 7.6, 1.7]]).reverse(), { ...ivy, bare: 0.15, seed: 5 });
  { const [x, z] = xz(C, 7.35, 2.66), g = new Frame(x, z, ...C.t), w = { u0: 0, u1: 1.9, y0: 7.3, top: [[0, 8.85], [0.7, 9.0], [1.9, 9.0]] }; // great old blocks laid bare in it
    if (near) tracedWall(m, g, w, [[0.1, 1.2, 8.0, 8.55, 0x9a9184], [0.25, 0.85, 8.58, 8.8, 0x8c8376], [0.95, 1.25, 8.6, 8.85, 0xa39a8c], [1.28, 1.72, 8.45, 8.9, 0x94806c], [0.15, 0.75, 7.6, 7.96, 0x8f6f58], [0.8, 1.4, 7.55, 7.97, 0x8d8478]], { tones: WALL.tones, mortar: WALL.mortar, size: [0.3, 0.2], seed: 4 }); else m.wall(g, { ...w, look: WALL.look }); }
  cabbagePalm(m, C, 7.8, 1.2, 7.5, 9.5, [[7.85, 1.2, 10.15, 1.9]], 0.14);
  // the white gate standing open, a pier each side of the way in, and the wall with the tall stone at its end
  if (m.level > 0.5) palingGate(m, C, [2.55, 2.55], [3.4, 1.7], 7.52, 1.1, { paint: WHITE, pales: 9, arch: 0.04, post: 0.07 });
  roughWall(m, C, [[-1.4, 1.66, 7.2, 8.72], [0.4, 1.72, 7.2, 8.68], [1.55, 1.75, 7.2, 8.52]], { thick: 0.5, how: { ...WALL, high: [0.16, 0.42], long: [0.25, 0.8], split: 0.3 }, seed: 8 }); roughWall(m, C, [[1.5, 1.25, 7.2, 8.74], [2.1, 1.2, 7.2, 8.8]], { thick: 0.55, how: WALL, seed: 9 });
  wornPost(m, C, -1.66, 1.7, 7.1, 9.34, { wide: 0.6, deep: 0.55, hex: 0x8d8a82, seed: 4 }); if (fine) roundBoulder(m, C, -1.54, 1.7, 9.36, [0.66, 0.6, 0.52], 0.3, 7, lin(0x827e75));
  const far = { ...ivy, ivy: [0x3f5f2a, 0x4f6f30, 0x6a5a2c, 0x365324, 0x5b7f3a].map((h) => of('render', h)) }; roughWall(m, C, [[-5.9, 2.5, 7.1, 8.78], [-4.55, 2.5, 7.1, 8.66]], { thick: 0.6, how: WALL, seed: 11 }); iviedWall(m, at([[-12.8, 2.5, 7.2, 2.3], [-8.1, 2.5, 7.3, 2.25], [-6.4, 2.5, 7.4, 2.05], [-5.3, 2.5, 7.45, 1.55]]).reverse(), { ...far, bare: 0.3, seed: 12 });
  if (!fine) return; { const g = turnedAt(C, -6.0, 3.0, 0.4); looseStone(m, g, 7.4, { l: 0.62, w: 0.28, h: 0.42 }, of('slate', 0x6d7f93), 5); }
  // the bed by the lane: boulders along its front, and the books for sale before it
  [[6.5, 3.95, 0.55, 0.4, 0.34], [7.1, 4.1, 0.5, 0.4, 0.3], [7.55, 4.6, 0.62, 0.42, 0.34], [5.9, 4.0, 0.4, 0.3, 0.26], [8.1, 4.95, 0.5, 0.36, 0.3], [5.3, 3.4, 0.35, 0.28, 0.22], [6.9, 4.75, 0.4, 0.34, 0.24]].forEach(([u, o, l, w, h], i) => { const [x, z] = xz(C, u, o); boulders(m, [[x, z, (l + w) * 0.27, 7.7 + h * 0.9]], { under: 0.3 }); });
  gravel(m, C, [[4.2, 3.0], [5.0, 4.0], [5.9, 5.2], [6.7, 6.4]], [[3.7, 3.3], [4.2, 4.6], [4.9, 6.0], [5.4, 7.2]], () => 7.765, { look: of('concrete', 0x77736c), stones: [0x8a867e, 0x6d6a64, 0x9c978d, 0x5c5954], big: 1.3, many: 260, seed: 4 });
  bookBox(m, C, 6.75, 5.9, 7.74, { turn: 0.5, seed: 3 }); grow(m, 'camberdown');
}

// ---- the garden room beyond the gateposts: dark stone, a flat roof with a pale edge, a broad white window towards the lane
const P = [[913.4, -1145.1], [914.5, -1146.1], [910.9, -1149.9], [907.2, -1146.5], [908.5, -1145.1], [907.5, -1144.2], [909.8, -1141.7], [910.2, -1142.2], [911.4, -1140.9], [914.6, -1143.8]];
function gardenRoom(m) {
  const H = 8.62, fine = m.level > 1, DIM = { ...STONE, tones: hexes([0x7f7366, 0x8c7f70, 0x72685c, 0x978a7a]), look: of('coursed', 0x80745f) }, EDGE = gloss(0xe6e4da), n = P.length; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], w = Math.hypot(b[0] - a[0], b[1] - a[1]), f = new Frame(a[0], a[1], b[0] - a[0], b[1] - a[1]), south = i === 5, lane = f.n[1] > 0.3; const wall = { u0: 0, u1: w, y0: 5.3, top: [[0, H], [w, H]], holes: south ? [casement(0.3, 1.95, 7.02, 8.5, { split: [0.333, 0.667], grid: [2, 4] }, { paint: EDGE, frame: 0.07, deep: 0.09, ledge: SILL })] : [] }; m.wall(f, { ...wall, look: DIM.look }); m.box(f, -0.08, w + 0.08, -0.05, 0.12, H - 0.04, H + 0.17, EDGE, { under: true }); if (south && fine) { downpipe(m, f, 2.55, 0, 6.4, 8.55, WHITE); gasBottle(m, f, 2.35, 0.3, 6.42, {}); } if (lane && !south && w > 3) { const hole = casement(1.2, 2.4, 7.1, 8.3, { split: [0.5] }, { paint: EDGE, deep: 0.02 }); m.window(f, 0.02, { ...hole, style: { split: [0.5] } }); } }
  const roof = of('render', 0xc4c1b6), top = (ids) => m.mesh.poly(ids.map((i) => [P[i][0], H + 0.17, P[i][1]]), roof); top([0, 1, 2, 3, 4].reverse().reverse()); top([0, 4, 7, 9]); top([4, 5, 6, 7]); top([7, 8, 9]);
}

export const CAMBERDOWN = { 233102508: built(house, garden), 233102509: built(gardenRoom) };
