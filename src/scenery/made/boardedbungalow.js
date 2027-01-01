// The boarded bungalow north of Fraggle Rock, Bryher (OpenStreetMap 232355116), and the two boat sheds below it (1025182635, the nearer one, and 232355118).
// From P703 (June 2017, from the water to the east, 15 pixels to a metre: its front, its south gable, the store beside it), P626 (2011, from the hill to the north-west: its north gable, its roofs, both sheds' roofs and gables), P537 (2003, from the same hill: the sheds alone, the red wall, the boats before their doors) and P269 (the sheds' roofs over Fraggle Rock), with the laser survey's roofs.
// In 2011 its boards were dark green; by 2017 they were bare and had gone silver. The newer look is made. H: its front to the sea, u from its south-east corner, o out. N, F: along the ridge of the near and the far shed from the gable to the beach, o out to the north-west. Heights are metres over mean sea.
// Judged, as nothing shows them: the bungalow's back wall, the doors in the sheds' beach gables (the boats lie before them), how their walls are boarded (P537 shows a dull red, P626 a brown), what the pale upright on the south gable is (made as a narrow window) and the pale tray by the porch (a bird table).
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, of } from '../kit/basics.js';
import { pottedStack } from '../kit/chimneys.js';
import { meterBox, wallDish } from '../kit/fittings.js';
import { postedPorch } from '../kit/porches.js';
import { laidUpBoat } from '../kit/quayside.js';
import { boardedBarn, gabledBlock } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const H = new Frame(-1970.672, -5459.953, -0.43823, -0.89886), N = new Frame(-1982, -5483.4, -0.42701, -0.90425).across(3.574, 0, 1), F = new Frame(-1987.754, -5495.305, -0.44168, -0.89717).across(3.881, 0, 1), box = edged(0.008);
const CREAM = gloss(0xe6e3d6), WHITE = gloss(0xeeeeea), BLACK = gloss(0x1d1f21, 'black'), SILVER = of('boards', 0x81766f), GREY = gloss(0x9a9994, 'grey');
const SLATE = { slate: [0x8b9299, 0x878e96, 0x8f969c, 0x8a9197], growth: [0x93948e, 0x8a8c88], wide: 0.3, gauge: 0.22, vary: 0.035, grown: lichen({ ridge: 0.12, all: 0.02, seed: 4 }) }, COVER = of('slate', 0x8b9299), CREST = of('concrete', 0x95694a);
const LONG = 11.17, RIDGE = [-3.06, 9.28], EAVE = 7.43, BACK = -6.13, FLOOR = 5.08;
const some = (m, list) => (m.level > 0.5 ? list : []);
const panes = (u0, u1, y0, y1, split = [], more = {}) => casement(u0, u1, y0, y1, { split, grid: [2, 3] }, { paint: CREAM, frame: 0.075, deep: 0.05, ...more });

function bungalow(m) {
  const fine = m.level > 1, W = (holes) => ({ look: SILVER, boards: { level: true, look: SILVER, high: 0.2, vary: 0.2, thick: 0.024 }, holes: some(m, holes) });
  gabledBlock(m, H, { u0: 0, u1: LONG, ridge: RIDGE, front: { o: 0, eave: [0.32, EAVE] }, back: { o: BACK, eave: [BACK - 0.31, EAVE] }, foot: 4.4, cover: COVER, slates: SLATE, crest: CREST, over: [0.36, 0.34], barge: { look: WHITE, high: 0.15 }, fascia: WHITE, spout: BLACK, seed: 3, walls: {
    front: W([panes(1.09, 2.87, 6.15, 7.11, [0.5]), panes(3.98, 4.74, 5.68, 7.12), panes(5.52, 6.37, 5.92, 7.06, [], { style: { split: [], grid: [2, 3], curtains: false } }), panes(8.29, 10.04, 5.9, 7.08, [0.5])]),
    left: W([panes(-3.2, -2.55, 6.2, 7.14, [], { paint: GREY })]), right: W([panes(-5.2, -4.02, 6.11, 7.21, [], { paint: GREY })]),
    back: W([panes(1.3, 2.5, 6.1, 7.1, [0.5]), panes(4.6, 5.3, 6.4, 7.1), { u0: 6.3, u1: 7.15, y0: FLOOR, y1: 7.1, style: 'door', leaf: 'half', paint: CREAM, frame: CREAM, sill: false, deep: 0.05 }, panes(8.5, 9.9, 6.1, 7.1, [0.5])]) } });
  postedPorch(m, H, { u: 5.16, half: 1.6, out: 1.15, back: 1.52, peak: 8.42, tip: [1.88, 7.3], beam: [7.04, 7.2], floor: FLOOR, foot: 4.4, boards: SILVER, barge: WHITE, cover: COVER, slates: SLATE, crest: of('concrete', 0x716e66), seed: 9 });
  // the white chimney stands on the back slope, its breast a little proud of the gable all the way down
  pottedStack(m, H, { u0: -0.17, u1: 0.25, o0: -4.85, o1: -4.2, foot: 4.4, top: 9.82, look: of('render', 0xeceae3), pots: 1, high: 0.34, wide: 0.27, clay: gloss(0x85564a), lip: of('render', 0xe2dfd6) });
  if (some(m, [1]).length) m.box(H, 3.98, 4.74, 0, 0.03, FLOOR, 5.69, CREAM, { under: true }); // the door's foot, a closed panel under its panes
  if (!fine) return;
  m.box(H, 5.6, 6.29, -0.046, -0.04, 6.68, 6.99, of('render', 0xd9d7cf)); // a blind half down
  for (const u of [0.07, LONG - 0.07]) m.pipe(H, u, 0.02, 4.9, EAVE - 0.1, BLACK); box(m, H, 5.0, 5.15, 0.02, 0.12, 6.27, 6.45, BLACK);
  const g = H.across(0, 0, -1), s = Math.sign(g.t[0] * H.n[0] + g.t[1] * H.n[1]), [a, b] = [s * -1.25, s * -0.85].sort((p, q) => p - q); meterBox(m, g, a + 0.05, b - 0.05, 5.78, 6.3); wallDish(m, g, s * -6.1, 0, 7.9, gloss(0x4a4e52, 'grey'), 0.3, 0.5);
}
// The boarded store beside its north end, a bird table before the porch, two dinghies turned over on the grass behind
function about(m) {
  const K = H.across(12.27, 0, 1), LID = of('render', 0x6d6864); boardedBarn(m, K, { u0: 0.6, u1: 2.1, ridge: [0, 6.88], front: { o: 0.54, eave: [0.64, 6.57] }, back: { o: -0.5, eave: [-0.6, 6.59] }, foot: 4.6, cover: { sheet: LID, waves: { pitch: 0.3, deep: 0.004 } }, tones: [0x8d837c, 0x827871, 0x978d86], look: SILVER, verge: SILVER, cap: LID, over: 0.06, seed: 5 });
  if (m.level > 1) { box(m, H, 3.23, 3.29, 1.62, 1.68, 4.7, 6.02, SILVER); box(m, H, 3.0, 3.52, 1.42, 1.88, 6.02, 6.07, of('boards', 0xb9b2a8)); }
  if (m.level > 0.5) for (const [u, o, turn, long, n] of [[4.6, -9.5, 0.25, 2.6, 1], [-2.2, -9.1, -0.5, 2.2, 2]]) laidUpBoat(m, H, u, o, 5.12, { long, beam: 1.2, deep: 0.42, turn, over: true, look: of('render', 0xe9e8e2), seed: n });
}

const RED = [0x6b3e37, 0x673b34, 0x70423b, 0x643a34], RUST = of('boards', 0x6c3e37);
function shed(m, f, { ym, front, back, long, foot, sheet, edge, tones, win, seed }) {
  const fall = 0.1845, side = (o) => ({ o: o - Math.sign(o) * 0.24, eave: [o, ym - fall * Math.abs(o)] }), door = { u0: -1.35, u1: 1.35, y0: 5.1, y1: 7.35, style: 'door', leaf: 'boards', leaves: 2, paint: gloss(0x59473f), frame: RUST, sill: false, step: false, deep: 0.05 };
  boardedBarn(m, f, { u0: 0.08, u1: long, ridge: [0, ym], front: side(front), back: side(back), foot, cover: { sheet, lengths: [0.55], waves: { pitch: 0.146, deep: 0.036, vary: 0.1, hollow: 0.25 } }, tones, look: RUST, wide: 0.16, verge: edge, cap: sheet, fascia: edge, over: 0.12, seed, walls: { left: { holes: some(m, [door]) }, right: { holes: some(m, [casement(...win, { split: [0.5] }, { paint: GREY, frame: 0.08, deep: 0.05 })]) } } });
}
const near = (m) => shed(m, N, { ym: 8.45, front: 4.15, back: -3.9, long: 6.3, foot: 4.4, sheet: of('sheet', 0x969d99), edge: of('boards', 0x6a4740), tones: RED, win: [0.1, 1.1, 6.55, 7.3], seed: 21 });
const far = (m) => shed(m, F, { ym: 8.93, front: 4.05, back: -4.25, long: 6.38, foot: 4.5, sheet: of('sheet', 0x667089), edge: of('boards', 0xa39a8b), tones: RED, win: [-0.4, 0.7, 6.8, 7.5], seed: 31 });
// The two boats before the sheds' doors, blue below and pale within
const boat = (f, u, o, y, turn, n) => (m) => { if (m.level > 0.5) laidUpBoat(m, f, u, o, y, { long: 3.8, beam: 1.6, deep: 0.62, turn, look: gloss(0x2b3f63, 'blue'), rail: gloss(0xd9dcda), inside: of('render', 0xb9c4c8), seed: n }); };

export const BOARDED_BUNGALOW = { 232355116: built(bungalow, about), 1025182635: built(near, boat(N, -2.3, 2.4, 5.1, 0.42, 3)), 232355118: built(far, boat(F, -2.3, 0.35, 5.2, -0.22, 5)) };
