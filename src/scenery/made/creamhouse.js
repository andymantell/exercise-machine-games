// Three fronts on the Parade, Hugh Town, west of Evergreen Cottage, as they were about 2014: the cream restaurant on the corner (992434309), the granite house under the same roof (992434307), and the blue and
// white shop with a spiral on its sign (233007766), whose name can't be read for certain. From P307 and P306 along the street, P45 from its other end, P401 for the cream gable; the backs from the air in
// P24 and P1403; heights from the laser survey. The cameras were solved together with those of tideline.js, which has the next houses west.
// Judged: the shop's front in detail (seen only at a slant, 40 m off), the yards behind, rooms. Left out: bicycles leaning here and there, a green bin, people.
// Each house has its own frame: u along its front, left to right from the street, o out from the wall; heights are above mean sea level.
import { archDoor, archHoles, block, chance } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { plainPot } from '../kit/chimneys.js';
import { basketBracket, bentPipe, leafedNoticeCase, windowTrough } from '../kit/fittings.js';
import { boardedPlanter } from '../kit/furniture.js';
import { pavement } from '../kit/ground.js';
import { stoneSteps } from '../kit/metal.js';
import { set } from '../kit/planting.js';
import { crest, eaveBoards, glassLean, tileSlope } from '../kit/roofs.js';
import { backBlock, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { boxSash, sills } from '../kit/windows.js';

const B = new Frame(295.395, -534.57, 1, -0.0124), G = new Frame(305.85, -533.78, 0.9985, -0.0554), C = new Frame(313.74, -534.43, 0.9768, -0.2141), BL = 10.45, GL = 7.9, CL = 6.8, FOOT = 3.4;
const WHITE = gloss(0xf1f2ef), BLACK = gloss(0x232427, 'black'), BROWN = gloss(0x452a1c, 'brown'), SKY = gloss(0x5f9fca, 'blue'), DEEP = gloss(0x3f86b8, 'blue'), CREAM = of('render', 0xe9e3c2), PALE = of('render', 0xf1ecd2), SILL = of('slate', 0x4b4d50), STEP = of('concrete', 0x8f897c), FELT = of('concrete', 0x6f7376), LIME = of('render', 0xe3e1d8), SLATE = of('slate', 0x5e5b55), PIPE = gloss(0xdcdedd);
const STONE = { tones: hexes([0x8b8578, 0x7c7669, 0x979184, 0x726c61, 0x867d6e, 0x9e988b]), look: of('coursed', 0x8c8373), mortar: of('concrete', 0x857c6c), high: [0.2, 0.36], long: [0.28, 0.85], rag: 0.022, joint: 0.01, vary: 0.22, swell: 0.012, rough: 0.012, split: 0.16 };
const TILES = { far: 0x54483d, tones: [0x584a3e, 0x4f4338, 0x61533f, 0x54463b], wide: 0.3, gauge: 0.33 }, MOSS = of('concrete', 0x877442), COVER = of('slate', 0x54483d);
const light = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: 'pair', make: 'casement', paint: WHITE, deep: 0.1, ajar: false, sill: false, ...more }), white = (a, b, y0, y1, more) => boxSash(a, b, y0, y1, 2, { deep: 0.1, frame: 0.08, style: { net: 'half' }, ...more });

// The cream and the granite house under one roof, which bends where they meet: both slopes are mitred there.
const MID = -4.13, TOP = 12.7, EAVE = 9.93, DEEPEST = -8.2, LOW = 9.94, K = 0.0803, FALL = (TOP - EAVE) / -MID, BACK = (TOP - LOW) / (MID - DEEPEST);
function roof(m, f, left, right, seed) {
  for (const [o1, y1, k] of [[0.16, EAVE - 0.16 * FALL, 0], [DEEPEST - 0.16, LOW - 0.16 * BACK, 1]]) { const at = (edge) => (t) => edge(MID + (o1 - MID) * t); tileSlope(m, f, { left: at(left), right: at(right), top: [MID, TOP + 0.05], foot: [o1, y1 + 0.05], kind: TILES, seed: seed + k }); m.flat(f, [[left(MID), MID, TOP - 0.03], [right(MID), MID, TOP - 0.03], [right(o1), o1, y1 - 0.03], [left(o1), o1, y1 - 0.03]], [0, k ? 0.6 : -0.6, -1], of('boards', 0x35302b)); eaveBoards(m, f, left(o1), right(o1), o1, y1 + 0.02, { way: k ? -1 : 1, look: WHITE, spout: WHITE, deep: 0.12, inn: 0.16 }); }
  crest(m, f, [left(MID), MID, TOP + 0.08], [right(MID), MID, TOP + 0.08], MOSS, 0.11);
}
const GABLE = [[DEEPEST, LOW], [MID, TOP], [0, EAVE]], dormer = (m, f, o, u0, u1, y0, y1, peak, more) => m.dormer(f, o, { u0, u1, y0, y1, peak, sill: false, wide: 0.24, eave: 0.06, foot: 0.3, into: 1.7, lip: 0.1, over: 0.1, look: WHITE, cheeks: of('slate', 0x43464a), cover: COVER, ridge: MOSS, style: { split: [], grid: [3, 4] }, make: 'sash', frame: 0.06, ajar: false, ...more });

function creamHouse(m) {
  const fine = m.level > 1, near = m.level > 2, surround = { look: PALE, w: 0.17 }, pane = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [1, 2], curtains: false }, make: 'sash', paint: BROWN, frame: 0.08, deep: 0.2, ajar: false, surround, ...more });
  const low = [pane(0.47, 1.47, 4.5, 6.02, { style: { split: [], curtains: false }, make: 'casement' }), pane(3.85, 4.86, 4.5, 6.02, { style: { split: [], curtains: false }, make: 'casement' })], door = { u0: 2.4, u1: 3.1, y0: 4.08, y1: 6.02, style: 'door', leaf: 'glazed', panes: [1, 1], paint: BROWN, frame: BROWN, deep: 0.22, step: false, lock: 'right', surround: { look: PALE, w: 0.15, sill: false } };
  wallFace(m, C, { u0: 0, u1: CL, y0: FOOT, top: [[0, EAVE], [CL, EAVE]], look: CREAM, holes: [pane(0.47, 1.4, 7.33, 8.76), pane(3.92, 4.8, 7.33, 8.76), ...low, door] });
  const attic = { paint: WHITE, surround: null, sill: false, style: { split: [] }, make: 'casement', deep: 0.12 };
  wallFlank(m, C, CL, 1, { o0: DEEPEST, o1: 0, y0: FOOT, top: GABLE, look: CREAM, holes: [pane(-2.06, -0.93, 7.33, 8.76, { surround: null, sill: true }), pane(-2.56, -1.96, 9.78, 10.74, attic), pane(-4.32, -3.76, 9.78, 10.74, attic), pane(-2.12, -1.03, 4.2, 6.05, { surround: null, sill: false, style: { split: [] }, make: 'casement' }), pane(-4.6, -3.7, 4.05, 5.98, { surround: null, sill: false, style: { split: [] }, make: 'casement' })] });
  wallRear(m, C, { u0: K * -DEEPEST, u1: CL, o: DEEPEST, y0: FOOT, top: [[K * -DEEPEST, LOW], [CL, LOW]], look: CREAM, holes: [light(3.3, 4.3, 7.9, 9.1, { style: 1 }), light(1.3, 1.8, 8.3, 9.0, { style: 1 })] });
  roof(m, C, (o) => -0.1 - 0.064 * o, () => CL + 0.07, 3); dormer(m, C, -0.72, 1.48, 2.36, 10.62, 11.72, 0.56, { look: BROWN, paint: BROWN, style: { split: [], grid: [1, 2], curtains: false }, wide: 0.1 }); dormer(m, C.back(0, 0), 7.0, -2.2, -1.5, 10.9, 11.7, 0.4, { style: { split: [] }, make: 'casement', wide: 0.2 });
  { const q = DEEPEST - 0.16; for (const [g, h] of [[-0.28, -0.1], [-0.1, 0.06]]) m.flat(C, [[-K * MID + g, MID, TOP + 0.13], [-K * MID + h, MID, TOP + 0.13], [-K * q + h, q, LOW - 0.16 * BACK + 0.14], [-K * q + g, q, LOW - 0.16 * BACK + 0.14]], [0, -0.6, 1], of('concrete', 0x6d7073)); } // lead over the joint with the granite house's roof, whose back slope leans a little another way
  // the verge, the joint where the back part begins, its pipe and the cream stack
  const g = C.across(CL, 0, 1); if (m.level > 0.5) for (const [p, q] of [[GABLE[0], GABLE[1]], [GABLE[1], GABLE[2]]]) m.flat(C, [[CL + 0.06, p[0], p[1] - 0.12], [CL + 0.06, q[0], q[1] - 0.12], [CL + 0.06, q[0], q[1] + 0.06], [CL + 0.06, p[0], p[1] + 0.06]], [1, 0, 0], PALE);
  m.box(C, CL - 0.62, CL - 0.02, -7.85, -7.0, 9.8, 12.65, CREAM, { back: true }); if (fine) { block(m, C, CL - 0.67, CL + 0.03, -7.9, -6.95, 12.6, 12.72, PALE, { back: true, c: 0.015 }); plainPot(m, C, CL - 0.32, -7.42, 12.7, { high: 0.45 }); bentPipe(m, g, [[5.55, 0.05, 11.5], [5.55, 0.05, 4.2]], PIPE); }
  // behind: a store under slates with a rooflight, and a low lean at the corner
  m.roof(C.across(1.6, 0, 1), { u0: 8.2, u1: 14.6, mid: 0, ridge: 7.9, front: [1.5, 6.9], back: [-1.5, 6.9], cover: SLATE, eaves: 0.12, gutter: false, tiles: MOSS }); wallFlank(m, C, 0.1, -1, { o0: -14.5, o1: DEEPEST, y0: FOOT, top: 6.95, look: of('coursed', 0x8c8373) }); wallFlank(m, C, 3.1, 1, { o0: -14.5, o1: DEEPEST, y0: FOOT, top: 6.95, look: LIME, holes: [light(-10.6, -9.6, 4.2, 6.1, { style: 1 })] }); wallRear(m, C, { u0: 0.1, u1: 3.1, o: -14.5, y0: FOOT, top: [[0.1, 6.95], [1.6, 7.88], [3.1, 6.95]], look: LIME });
  backBlock(m, C, 3.1, CL, -9.9, DEEPEST, 6.4, 6.7, CREAM, { roof: SLATE, foot: FOOT, holes: [light(4.2, 5.4, 4.9, 5.8)] });
  pavement(m, C, 0, CL, (u) => 3.99 + 0.006 * u, { wide: 1.5, seed: 5 });
  if (!fine) return;
  stoneSteps(m, C, 2.2, 3.3, 0, 3.6, 4.06, 1, STEP); m.box(C, door.u0, door.u1, -0.22, 0.01, 3.8, 4.08, STEP);
  for (const h of low) { windowTrough(m, C, h.u0 - 0.1, h.u1 + 0.1, 4.28, 'purplepetunias'); set(m, C, [0.2, 0.55, 0.9].map((k, i) => ['purplepetunias', h.u0 + k, 0.2, 4.42, 0.44, i])); }
  for (const u of [1.93, 3.45]) { basketBracket(m, C, u, 0.32, 5.55); set(m, C, [['bush', u, 0.32, 5.42, 0.4, 0], ['purplepetunias', u, 0.34, 5.5, 0.42, u]]); }
  leafedNoticeCase(m, C, 5.55, 6.45, 4.75, 5.3, { leaves: 1, look: gloss(0x6b4226, 'brown'), seed: 6 });
  m.pipe(C, 0.02, 0, 3.9, 9.7, PIPE); if (near) set(m, C, [['tuft', CL + 0.15, -0.4, 3.95, 0.4, 0], ['agapanthus', CL + 0.35, -1.2, 3.95, 0.75, 1]]);
}

function graniteHouse(m) {
  const fine = m.level > 1, arch = { u0: 2.68, u1: 3.56, spring: 5.95, foot: 4.1, y0: 4.35, y1: 5.95 }, right = (o) => GL + K * o;
  const sash = [white(0.28, 1.4, 7.3, 8.93), white(2.69, 3.78, 7.3, 8.93), white(5.05, 6.13, 7.3, 8.93), white(0.29, 1.41, 4.66, 6.3), white(5.07, 6.12, 4.66, 6.3)];
  wallFace(m, G, { u0: 0, u1: GL, y0: FOOT, top: [[0, EAVE], [GL, EAVE]], holes: [...sash, ...archHoles(arch)], stone: STONE, seed: 5 }); sills(m, G, sash, SILL, 0.08); archDoor(m, G, 0, { ...arch, look: PALE, paint: gloss(0xa59c86, 'grey'), deep: 0.35, band: 0.14, sill: STEP, lock: 'right' });
  wallFlank(m, G, 0, -1, { o0: DEEPEST, o1: 0, y0: FOOT, top: GABLE, stone: STONE, seed: 7 }); m.wall(G.across(GL, 0, 1), { u0: -0.02, u1: 0.5, y0: FOOT, top: [[-0.02, EAVE], [0, EAVE], [0.5, EAVE + 0.3]], look: STONE.look }); // it stands a hand before the cream front
  const rear = [white(1.3, 2.2, 8.0, 9.3), white(5.0, 5.9, 8.0, 9.3)], brown = { u0: 3.2, u1: 4.1, y0: 7.35, y1: 9.25, style: 'door', leaf: 'boards', paint: BROWN, deep: 0.2, step: false, sill: false };
  wallRear(m, G, { u0: 0, u1: right(DEEPEST), o: DEEPEST, y0: FOOT, top: [[0, LOW], [right(DEEPEST), LOW]], holes: [...rear, brown], stone: STONE, seed: 9 }); roof(m, G, () => -0.06, (o) => GL + 0.13 + 0.064 * o, 7);
  dormer(m, G, -0.45, 1.5, 2.5, 10.42, 11.24, 0.62); dormer(m, G, -0.45, 4.97, 5.97, 10.42, 11.24, 0.62); { const g = G.back(0, 0); for (const u of [1.7, 5.3]) dormer(m, g, 7.7, -u - 0.9, -u, 10.4, 11.2, 0.5, { style: { split: [], grid: [2, 2] } }); }
  wallFace(m, G, { u0: 0, u1: 0.62, o: -3.55, y0: 11.8, top: [[0, 13.55], [0.62, 13.55]], stone: STONE, seed: 11 }); m.box(G, 0.002, 0.62, -4.75, -3.56, 11.8, 13.55, STONE.look, { back: true }); if (fine) { block(m, G, -0.05, 0.67, -4.8, -3.5, 13.5, 13.62, STEP, { back: true, c: 0.03 }); for (const o of [-3.85, -4.42]) plainPot(m, G, 0.31, o, 13.6, { high: 0.5, look: of('concrete', 0x7a3d30) }); }
  // behind: a flat roof to walk out on at the door upstairs, and a slated wing beside it (the cream house's store is the next)
  backBlock(m, G, -0.5, 4.6, -13, DEEPEST, 7.15, 7.2, LIME, { roof: FELT, foot: FOOT, holes: [light(0.8, 2.0, 4.8, 5.9), light(2.9, 3.9, 3.95, 5.95, { style: 'door', leaf: 'half' })] });
  pavement(m, G, 0, GL, () => 3.985, { wide: 1.3, seed: 8 });
  if (!fine) return;
  stoneSteps(m, G, 2.35, 3.9, 0, 3.6, 4.32, 2, STEP); bentPipe(m, G, [[7.72, 0.07, 9.7], [7.72, 0.07, 7.85], [7.4, 0.06, 7.65], [7.4, 0.06, 3.9]], PIPE);
  for (const u of [2.25, 4.05]) { basketBracket(m, G, u, 0.32, 5.5); set(m, G, [['bush', u, 0.32, 5.38, 0.34, 0], ['purplepetunias', u, 0.34, 5.45, 0.36, u]]); }
}

// The spiral on the shop's sign, white on blue, and a line of lettering too small to read.
function spiral(m, g, u, y, R) { const n = m.level > 2 ? 44 : 20, at = (t) => { const a = t * 4.1 * Math.PI, r = R * (0.1 + 0.9 * t ** 0.9), w = R * 0.16 * (1 - t) + R * 0.05; return [[u + Math.cos(a) * (r - w), y + Math.sin(a) * (r - w)], [u + Math.cos(a) * r, y + Math.sin(a) * r]]; }; for (let i = 0; i < n; i++) { const [a, b] = at(i / n), [c, d] = at((i + 1) / n); m.flat(g, [a, b, d, c].map(([p, q]) => [p, 0.006, q]), [0, 1, 0], WHITE); } }
function blueShop(m) {
  const fine = m.level > 1, pale = of('render', 0xe4ebf0), up = { u0: 2.2, u1: 3.1, y0: 6.95, y1: 8.3, style: { split: [], grid: [2, 2] }, make: 'sash', paint: SKY, frame: 0.08, deep: 0.08, ajar: false, sill: false }, door = { u0: 1.4, u1: 2.4, y0: 4.02, y1: 6.0, style: 'door', leaf: 'glazed', panes: [2, 3], paint: DEEP, frame: DEEP, deep: 0.12, step: false, sill: false, lock: 'left' };
  wallFace(m, B, { u0: 0, u1: BL, y0: FOOT, top: [[0, 8.55], [BL, 8.55]], holes: [up, door], look: pale });
  m.roof(B, { u0: 0, u1: BL, mid: -2.85, ridge: 10.65, front: [0, 8.55], back: [-5.2, 9.35], cover: of('slate', 0x75694e), eaves: 0.14, tiles: MOSS, spout: BLACK }); backBlock(m, B, 0.4, 9.6, -10, -5.2, 9.25, 9.35, LIME, { roof: of('concrete', 0x76868f), foot: FOOT, holes: [light(8.3, 9.1, 7.6, 8.5)] });
  for (const [u, way] of [[0, -1], [BL, 1]]) wallFlank(m, B, u, way, { o0: -5.2, o1: 0, y0: FOOT, top: [[-5.2, 9.35], [-2.85, 10.65], [0, 8.55]], look: pale });
  // upstairs a blue box of a window hung on the front, below it the shop's window in blue frames under its board
  const bay = [5.8, 9.3, 6.4, 8.3], out = 0.42; m.box(B, bay[0], bay[1], 0, out, bay[2], bay[3], SKY, { under: true }); m.window(B, out + 0.005, { u0: bay[0] + 0.1, u1: bay[1] - 0.1, y0: 6.95, y1: 8.15, style: 4, paint: SKY, make: 'casement', frame: 0.07, ajar: false }); for (const [u, way] of [[bay[0], -1], [bay[1], 1]]) m.window(B.across(u, 0, way), 0.005, { u0: way > 0 ? -out + 0.05 : 0.05, u1: way > 0 ? -0.05 : out - 0.05, y0: 6.95, y1: 8.15, style: 1, paint: SKY, frame: 0.05, ajar: false });
  m.flat(B, [[bay[0] - 0.06, out + 0.08, 8.3], [bay[1] + 0.06, out + 0.08, 8.3], [bay[1] + 0.06, 0, 8.45], [bay[0] - 0.06, 0, 8.45]], [0, 0.3, 1], of('render', 0x7f8588));
  m.box(B, 3.5, 9.9, 0, 0.3, FOOT, 4.35, DEEP); m.box(B, 3.5, 9.9, 0, 0.34, 5.85, 6.3, DEEP, { under: true }); m.box(B, 3.5, 9.9, 0, 0.12, 4.35, 5.85, DEEP); m.window(B, 0.2, { u0: 3.55, u1: 9.85, y0: 4.35, y1: 5.85, style: { split: [0.17, 0.34, 0.5, 0.67, 0.84], vent: Array(6).fill(0.78) }, paint: SKY, make: 'casement', frame: 0.07, ajar: false }); m.flat(B, [[3.45, 0.38, 6.3], [9.95, 0.38, 6.3], [9.95, 0, 6.4], [3.45, 0, 6.4]], [0, 0.3, 1], of('render', 0x7f8588));
  // behind: a glasshouse that leans from the flat roof, white frames, on a lower room
  backBlock(m, B, 1.2, 8.5, -16.2, -10, 6.65, 6.8, LIME, { roof: of('concrete', 0x66727a), foot: FOOT, holes: [light(2.5, 3.8, 4.7, 5.7), light(6, 7.3, 4.7, 5.7)] });
  const a = 4.0, b = 8.1; glassLean(m, B, { u0: a, u1: b, top: [-10, 9.3], foot: [-12.7, 8.2], pane: 0.58, look: WHITE }); m.window(B.back(0, 0), 12.7, { u0: -b, u1: -a, y0: 6.8, y1: 8.2, style: 7, make: 'casement', frame: 0.06, ajar: false }); m.wall(B.back(0, 0), { u0: -b, u1: -a, o: 12.68, y0: 6.6, top: [[-b, 8.2], [-a, 8.2]], look: WHITE }); for (const [u, way] of [[a, -1], [b, 1]]) wallFlank(m, B, u, way, { o0: -12.7, o1: -10, y0: 6.6, top: [[-12.7, 8.2], [-10, 9.3]], look: LIME });
  pavement(m, B, 0, BL, (u) => 3.91 + 0.007 * u, { wide: 2.1, seed: 11 });
  const S = 0.42, [lo, hi] = [5.85, 6.85]; m.box(B, S - 0.02, S + 0.02, 0.12, 1.0, lo, hi, gloss(0x2a7fc0, 'blue'), { under: true, back: true }); if (!fine) return;
  for (const way of [-1, 1]) { const g = B.across(S + way * 0.02, 0, way), c = way > 0 ? -0.56 : 0.56; spiral(m, g, c, 6.43, 0.3); m.flat(g, [[c - 0.3, 0.006, 5.96], [c + 0.3, 0.006, 5.96], [c + 0.3, 0.006, 5.985], [c - 0.3, 0.006, 5.985]], [0, 1, 0], WHITE); } for (const y of [lo + 0.05, hi - 0.05]) m.mesh.bar(B.at(S, 0, y), B.at(S, 0.14, y), 0.014, BLACK, 5);
  stoneSteps(m, B, 1.3, 2.5, 0, 3.6, 4.0, 1, STEP); m.pipe(B, 3.3, 0, 3.9, 8.3, WHITE);
}

// Four planters on the Parade before the cream house: one by itself (P307) and three in a row along the white line (P306, P307). White petunias, violet lobelia. u along each row, on the road.
const P1 = new Frame(333.33, -526.49, -0.163, -0.987), P2 = new Frame(333.55, -524.93, 0.873, 0.488);
function planters(m) {
  if (m.level < 1) return; for (const [f, from, o, seed] of [[P1, 0, 0.21, 3], [P2, 0, -0.21, 8], [P2, 1.62, -0.21, 14], [P2, 3.24, -0.21, 21]]) { const y = 4.02; boardedPlanter(m, f, from + 0.75, -o, y, { plate: f === P1, seed }); if (m.level > 1) set(m, f, [0.2, 0.42, 0.64, 0.86, 1.08, 1.3].map((u, i) => [(i + (seed > 5)) % 4 === 2 ? 'lobelia' : 'whitepetunias', from + u, -o + 0.06 * (chance(seed + i) - 0.5), y + 0.6, 0.2 + 0.05 * chance(seed + i * 2), i])); }
}

export const CREAM_HOUSE = { 233007766: built(blueShop), 992434307: built(graniteHouse), 992434309: built(creamHouse, planters) };
