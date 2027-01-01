// Abalone, the house over the slip at the south end of the Sea Garden, Old Grimsby, Tresco: a tall slated block end on to the drive with a balcony across its gable, a long low range beside it, a lower one at that one's end, and two terraces of tawny rubble before them, one up the steps from the other.
// Read from P1215 (from the drive), P1214 (from the other end), P973 (the back), P1018 from the air, and P1259 (the seaward end), solved together with the laser survey (photo-tools/house). u runs along the front that faces the drive, from the left, o out from it; metres over mean sea.
// Judged: the block's side towards Lobster, seen only from far off, so left without windows; the far side of the lean-to at the back.
import { boulderWall } from '../drywall.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, landTable, of } from '../kit/basics.js';
import { ridgeStack } from '../kit/chimneys.js';
import { nameSlate, roundLamp } from '../kit/fittings.js';
import { cushionBox, kettleGrill, steamer, sunshade, teakTable, tubChair } from '../kit/furniture.js';
import { herringboneRing } from '../kit/ground.js';
import { grow, growTall, leafMound } from '../kit/planting.js';
import { balcony, glassRail } from '../kit/porches.js';
import { slateVent } from '../kit/roofs.js';
import { gabledBlock, GREY_LOOSE as LOOSE, post, TAWNY_RUBBLE } from '../kit/walls.js';
import { hungSash, lightPane, oakLight } from '../kit/windows.js';
import { boulderLine, terraceWall } from '../kit/yardwalls.js';

const PLACE = [-694.41, -5928.31, 0.815, -0.5795], BLUE = gloss(0x86aec6), BLACK = gloss(0x24262a, 'black'), SILL = of('slate', 0x8c979b), LINE = of('render', 0x8f7f62), OAK = gloss(0x6a5744, 'brown');
const BUFF = { look: of('render', 0xc9ab86), drip: LINE }, OCHRE = { look: of('render', 0xb18b5d), drip: LINE };
const ROOF = { slates: { slate: [0x82888a, 0x8e9496, 0x777d80, 0x999e9f], growth: [0xa3a79a, 0xb0b2a3], wide: 0.25, gauge: 0.16, vary: 0.2, grown: lichen({ ridge: 0.08, all: 0.04 }) }, cover: of('slate', 0x868c8e), crest: of('concrete', 0xb06a4c), fascia: BLUE, barge: { look: BLUE, high: 0.19 } };
const sash = (a, b, c, d, more) => hungSash(a, b, c, d, BLUE, { frame: 0.085, deep: 0.16, ledge: SILL, ...more }), pane = (a, b, c, d, more) => lightPane(a, b, c, d, BLUE, { frame: 0.08, ledge: SILL, ...more }), oak = (a, b, c, d, split, more) => oakLight(a, b, c, d, split, { paint: OAK, frame: 0.085, ...more });
const MID = 2.48;

function block(m, f) {
  const P = f.at(MID, 0, 0), g = new Frame(P[0], P[2], ...f.n), O = (u) => MID - u, turn = (l) => l.map((h) => ({ ...h, u0: O(h.u1), u1: O(h.u0) }));
  gabledBlock(m, g, { u0: -8.5, u1: 0.1, ridge: [0, 15.31], front: { o: 2.83, eave: [2.97, 13.22] }, back: { o: -2.72, eave: [-2.97, 13.22] }, foot: 7.0, over: [0.12, 0.14], ...ROOF, seed: 3, walls: {
    front: BUFF, back: BUFF,
    right: { ...BUFF, holes: turn([sash(0.75, 1.6, 12.2, 13.4), sash(3.3, 4.15, 12.2, 13.4), oak(1.83, 3.1, 11.55, 13.4, [0.5], { style: { split: [0.5], grid: [1, 3] } }), sash(0.55, 1.4, 9.35, 10.65), sash(3.35, 4.25, 9.3, 10.65), oak(1.75, 3.0, 8.72, 10.65, [0.5])]) },
    left: { ...BUFF, holes: turn([sash(0.7, 1.5, 12.2, 13.3), sash(3.5, 4.3, 12.2, 13.3), sash(3.5, 4.35, 9.2, 10.6)]) } } });
  ridgeStack(m, g, { o: 0, y: 15.0 }, -5.3, -4.5, of('render', 0xc9ae80));
  // the balcony: a beam on two posts that carries it clear of the wall
  const h = f.at(0, 0.1, 0), F = new Frame(h[0], h[2], ...f.t); balcony(m, F, { b0: 0.5, b1: 4.6, deep: 1.5, deck: 11.5, rail: 12.55, stands: [1.85, 3.1], rests: [], foot: 8.6, seats: [[3.35, -0.5], [4.1, -0.9]] });
  const WOOD = of('boards', 0x8d8272); m.box(f, -0.25, 5.25, 1.24, 1.42, 11.1, 11.36, WOOD, { back: true, under: true }); for (const u of [0.05, 5.0]) post(m, f, u - 0.08, u + 0.08, 1.25, 1.41, 8.6, 11.2, 0x8d8272);
  if (m.level < 2) return; roundLamp(m, F, MID - 0.05, 13.62); roundLamp(m, F, 2.38, 10.85); const b = f.at(0, -8.5, 0), B = new Frame(b[0], b[2], -f.t[0], -f.t[1]); for (const u of [2.0, 2.3]) roundLamp(m, B, -u, 14.3); const e = f.at(5.2, 0, 0), E = new Frame(e[0], e[2], -f.n[0], -f.n[1]); m.pipe(E, 0.35, 0, 7.6, 13.0, BLACK);
}

// The long range: its doors give on the upper terrace.
function range(m, f) {
  const slit = { u0: -1.72, u1: -0.84, y0: 8.72, y1: 10.65, style: 'door', leaf: 'slit', boarded: true, pane: [0.13, 1.1, 1.62], paint: BLUE, frame: BLUE, sill: false, deep: 0.13 };
  gabledBlock(m, f, { u0: -12.4, u1: 0.62, ridge: [-4.68, 14.05], front: { o: -1.05, eave: [-0.91, 12.31] }, back: { o: -8.5, eave: [-8.67, 12.3] }, foot: 7.3, over: [0.14, 0], ...ROOF, seed: 13, walls: {
    front: { ...OCHRE, holes: [sash(-10.7, -9.9, 10.9, 11.85), sash(-7.8, -7.25, 10.75, 11.85), oak(-5.5, -3.3, 9.74, 11.8, [0.34, 0.67]), pane(-1.7, -1.08, 11.05, 11.6), slit] }, left: OCHRE,
    back: { ...OCHRE, holes: [sash(-10.95, -10.1, 10.95, 12.0), sash(-3.3, -2.7, 11.2, 12.0)] } } });
  // the lean-to along its back
  gabledBlock(m, f, { u0: -8, u1: -3.5, ridge: [-8.35, 11.62], front: { o: -8.3, eave: [-8.3, 11.6] }, back: { o: -9.5, eave: [-9.66, 11.06] }, foot: 7.6, over: [0.08, 0.08], ...ROOF, crest: undefined, barge: { look: BLUE, high: 0.16 }, seed: 17, walls: { back: { ...OCHRE, holes: [sash(-5.8, -4.8, 10.0, 10.95)] }, left: OCHRE, right: OCHRE } });
  // the lower range at its end, with a glazed door in its gable
  gabledBlock(m, f, { u0: -17.93, u1: -12.4, ridge: [-5.68, 13.08], front: { o: -3.5, eave: [-3.36, 11.96] }, back: { o: -7.76, eave: [-7.9, 11.94] }, foot: 8.6, over: [0.14, 0], ...ROOF, seed: 23, walls: { front: { ...OCHRE, holes: [pane(-13.5, -13.15, 10.5, 11.5)] }, back: OCHRE, left: { ...OCHRE, holes: [{ ...lightPane(-6.42, -5.0, 9.86, 11.75, BLUE, { style: { split: [0.52], grid: [1, 2] }, frame: 0.09 }), sill: false }] } } });
  if (m.level < 2) return; const p = f.at(0, -1.05, 0), F = new Frame(p[0], p[2], ...f.t); m.pipe(F, -8.3, 0, 8.2, 12.2, BLACK); roundLamp(m, F, -1.3, 10.85); const q = f.at(-17.93, 0, 0), L = new Frame(q[0], q[2], ...f.n); roundLamp(m, L, -5.65, 12.0); m.box(f, -18.75, -17.9, -6.6, -5.0, 9.66, 9.8, of('concrete', 0xa99f8e), { back: true }); boulderLine(m, f, [[-18.7, -6.7, 9.66], [-18.7, -4.9, 9.66]], 8.9, 9.66, { side: 1, seed: 4, size: 0.5 });
  const s = f.at(0, -3.5, 0), S = new Frame(s[0], s[2], ...f.t); m.pipe(S, -17.5, 0, 9.3, 11.85, BLACK); m.box(S, -16.4, -15.6, 0, 0.03, 10.7, 11.35, of('slate', 0x59544c)); slateVent(m, f, -9.5, -2.9, 13.2, 0.46);
}

const PAVERS = [0xb29a78, 0xa58c6c, 0xbca582, 0x997f60, 0xae9470].map((h) => of('concrete', h)), UPPER = [[-7.45, -1.05, 8.1], [-7.42, 1.9, 8.1], [-2.85, 1.9, 7.75], [-2.8, -1.05, 7.75]], LOWER = [[-0.58, -0.6, 7.7], [-0.6, 2.05, 7.65], [1.2, 4.0, 7.5], [3.9, 4.3, 7.4], [5.35, 2.3, 7.4], [5.3, -0.1, 7.4]];
const inset = (line, d, mid) => line.map(([u, o]) => { const l = Math.hypot(u - mid[0], o - mid[1]); return [u - ((u - mid[0]) * d) / l, o - ((o - mid[1]) * d) / l]; });
function terraces(m, f) {
  const fine = m.level > 1, WORN = { ...TAWNY_RUBBLE, size: [0.3, 0.2] };
  terraceWall(m, f, UPPER, 9.86, { worn: WORN, vents: [[1, 3.25, 8.75]], seed: 5 }); terraceWall(m, f, LOWER, 8.66, { worn: WORN, vents: [[2, 1.0, 8.1], [3, 1.3, 8.15]], seed: 31 });
  herringboneRing(m, f, UPPER.map(([u, o]) => [u, o]), 9.8, { tones: PAVERS, size: [0.22, 0.11] }); herringboneRing(m, f, [[-2.8, -1.05], [-0.3, -1.05], [-0.3, 0.3], [-2.8, 0.3]], 8.66, { tones: PAVERS, size: [0.22, 0.11], turn: 0 }); herringboneRing(m, f, [[-0.6, 0.05], ...LOWER.slice(1, 5).map(([u, o]) => [u, o]), [5.3, 0.05]], 8.6, { tones: PAVERS, size: [0.22, 0.11] });
  const u = inset(UPPER, 0.14, [-5.1, 0]), w = inset(LOWER, 0.14, [2.4, 1.5]); u[0] = [-7.3, -1.0]; u[3] = [-2.95, -1.0]; w[0] = [-0.46, 0.45]; w[5] = [5.16, 0.15]; glassRail(m, f, u, 9.86, { bays: ['bbb', 'bgggg', 'ggg'] }); glassRail(m, f, w, 8.66, { bays: ['g', 'bb', 'gg', 'gg', 'gg'] });
  // the steps from the drive up to the lower landing, each tread of wide tawny slabs
  for (let i = 0; i < 6; i++) { const y = 7.84 + i * 0.165, o = 2.6 - i * 0.39; m.box(f, -2.83, -0.6, o - 0.5, o - 0.03, y - 0.9, y - 0.05, PAVERS[3], { back: false }); if (fine) { for (let k = 0; k < 4; k++) m.box(f, -2.83 + k * 0.5575 + 0.004, -2.83 + (k + 1) * 0.5575 - 0.004, o - 0.45, o, y - 0.055, y, PAVERS[(i * 3 + k * 2) % 5], { under: true }); } else m.box(f, -2.83, -0.6, o - 0.5, o, y - 0.06, y, PAVERS[2]); }
  m.box(f, -2.83, -0.6, 0.05, 0.3, 7.6, 8.655, PAVERS[3]); if (!fine) return;
  const q = f.at(0, 1.9, 0); nameSlate(m, new Frame(q[0], q[2], ...f.t), 'abalone', -3.25, 0.02, 9.25, 0.34);
  sunshade(m, f, -4.63, 0.47, 9.8, { top: 2.63, r: 1.45, canvas: of('render', 0xe6d3a0) }); teakTable(m, f, -4.63, 0.47, 1.9, 1.0, 9.8); for (const [x, y, t] of [[-5.1, 1.3, Math.PI], [-4.1, 1.3, Math.PI], [-5.1, -0.4, 0], [-4.1, -0.4, 0]]) tubChair(m, f, x, y, 9.8, t); kettleGrill(m, f, -6.75, 1.1, 9.8);
  const CLOTH = of('render', 0xe9e5db), CANE = [0xa39579, 0xb3a68b].map((h) => of('boards', h)); steamer(m, f, 1.35, 1.1, 8.6, 0.12, false, CLOTH); steamer(m, f, 2.85, 1.15, 8.6, -0.1, false, CLOTH); cushionBox(m, f, 3.75, 4.95, 1.6, 2.3, 8.6, { look: CANE[0], lid: CANE[1] });
}

// The drive of buff blocks in a herringbone, past both terraces to the board gate over the slip, and its branch up to the end door (P1214).
export const LAND = landTable([-34, -31, -28, -25, -22, -19, -16, -13, -10, -7, -4, -1, 2, 5, 8], [-6, -4, -2, 0, 2, 4, 6, 8], [[11.01, 11.0, 10.68, 9.81, 9.74, 9.53, 9.4, 9.26, 9.03, 8.91, 8.66, 8.28, 8.04, 7.7, 7.59], [10.32, 10.12, 9.93, 9.78, 9.64, 9.33, 9.19, 8.99, 8.76, 8.65, 8.41, 8.07, 7.83, 7.54, 7.5], [9.89, 9.77, 9.61, 9.55, 9.35, 9.22, 8.97, 8.74, 8.49, 8.36, 8.16, 7.86, 7.62, 7.46, 7.46], [9.82, 9.74, 9.53, 9.32, 9.12, 8.93, 8.74, 8.47, 8.33, 8.15, 7.9, 7.66, 7.51, 7.42, 7.42], [9.74, 9.56, 9.31, 9.09, 8.87, 8.79, 8.63, 8.43, 8.24, 8.01, 7.72, 7.57, 7.47, 7.4, 7.41], [9.75, 9.28, 9.1, 8.95, 8.8, 8.72, 8.55, 8.36, 8.17, 7.97, 7.7, 7.51, 7.42, 7.35, 7.51], [9.49, 9.1, 8.95, 8.85, 8.72, 8.62, 8.48, 8.3, 8.1, 7.9, 7.7, 7.49, 7.32, 7.3, 7.32], [9.07, 8.9, 8.8, 8.7, 8.6, 8.5, 8.4, 8.2, 8.0, 7.8, 7.61, 7.52, 7.32, 7.28, 7.14]]);
const DRIVE = [[[-30, -2.6], [-30, 0.35]], [[-26.7, -3], [-26, 0.5]], [[-23.1, -2.3], [-22.5, 0.95]], [[-19, -1.4], [-20, 1.4]], [[-15.5, -0.3], [-16.5, 2.3]], [[-12, 0.6], [-12.4, 3.35]], [[-9.5, 0.8], [-9.3, 4.1]], [[-7.45, 1.8], [-6.2, 4.75]], [[-2.9, 1.9], [-2.9, 5.7]], [[-0.6, 2.3], [-0.9, 6.3]], [[1.2, 3.95], [1, 7.7]], [[2.5, 4.1], [1.9, 9]], [[3.9, 4.25], [3.4, 10]], [[5.3, 2.3], [5.1, 10.9]], [[6.9, 2.3], [7, 8.6]]];
const SIDEWAY = [[[-26.7, -3.02], [-23.1, -2.32]], [[-24.8, -3.65], [-21.8, -2.95]], [[-22, -4.65], [-20.3, -4.2]], [[-19.5, -6.3], [-19.1, -5.0]], [[-18.7, -6.8], [-18.7, -5.0]]], ALONGSIDE = [[[5.35, -7], [6.9, -7]], [[5.35, 2.3], [6.9, 2.3]]];
function drive(m, f) {
  if (m.level < 2) return; const up = (u, o) => LAND(u, o) + 0.13; let seed = 1; for (const way of [DRIVE, SIDEWAY, ALONGSIDE]) for (let i = 1; i < way.length; i++) { const [a, d] = way[i - 1], [b, c] = way[i]; herringboneRing(m, f, [a, b, c, d], up, { from: [0, 0], turn: 0.62, tones: [0xa08c6e, 0x957f62, 0xa99577, 0x8b765b, 0x9d886b].map((h) => of('concrete', h)), seed: seed++ }); }
  // the kerbs of rough stones along the beds, and the gate at the end
  const stones = (line, high, how) => boulderWall(m, f, line.map(([u, o, up2 = 0]) => [u, o, LAND(u, o) - 0.15, LAND(u, o) + high + up2]), { looks: LOOSE, side: 1, wide: 0.2, size: 0.17, ...how });
  stones([[-20.3, -3.9], [-21.8, -2.75], [-23.1, -2.15, 0.15], [-22, -1.9, 0.1], [-19, -1.2], [-15.5, -0.1], [-12, 0.75], [-9.5, 0.95], [-7.8, 1.3]], 0.13, { side: -1, seed: 61 }); stones([[3.4, 10.2], [2, 9.15], [1, 7.85], [-0.9, 6.45], [-6.2, 4.95], [-12.4, 3.5], [-20, 1.55], [-24.4, 0.85]], 0.14, { side: -1, seed: 81 }); stones([[-32.4, -1.3], [-30.8, -3.1], [-27.5, -3.25], [-26.7, -3.25], [-24.8, -3.85], [-22, -4.9], [-20, -6.3], [-19.2, -7]], 0.62, { side: -1, seed: 71, size: 0.36, wide: 0.45 });
  const G = [[7.05, 5.5], [7.3, 6.9]], y = 7.42, A = f.at(...G[0], 0), B = f.at(...G[1], 0), L = Math.hypot(B[0] - A[0], B[2] - A[2]), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), W = of('boards', 0x8f8678); for (const u of [-0.16, L + 0.16]) m.box(g, u - 0.16, u + 0.16, -0.16, 0.16, y - 0.4, y + 1.05, of('rubble', 0x9a9184), { back: true }); for (let k = 0, n = 11; k < n; k++) m.box(g, (k * L) / n + 0.006, ((k + 1) * L) / n - 0.006, -0.02, 0.02, y + 0.06, y + 0.95 + 0.03 * Math.sin(k * 4.1), W, { back: true }); m.box(g, 0, L, 0.02, 0.06, y + 0.25, y + 0.35, W, { back: true }); m.box(g, 0, L, 0.02, 0.06, y + 0.72, y + 0.82, W, { back: true });
}

const HOLLY = [0x343f20, 0x414c26, 0x2b351b, 0x4f592f, 0x3c4727].map((h) => of('render', h));
function garden(m) {
  const f = new Frame(...PLACE); drive(m, f); (m.level > 1 ? grow : growTall)(m, 'abalone'); if (m.level < 2) return; const at = (u, o, y) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; }; // two dark clipped bushes by the end door, and the round lamp on the bank
  for (const [u, o, y, r, h, s] of [[-19, -4.15, 9.3, 1.25, 1.9, 3], [-18.9, -4.3, 10.1, 1.05, 1.75, 4], [-19.3, -3.5, 9.4, 0.85, 1.5, 6], [-13.5, -2.7, 9.0, 0.85, 1.7, 5], [-13.4, -2.8, 9.8, 0.7, 1.6, 7]]) leafMound(m, at(u, o, y), r, h, { looks: HOLLY, thick: 2, core: 0.93, seed: s }); roundLamp(m, new Frame(at(-24.6, -3.55, 0)[0], at(-24.6, -3.55, 0)[1], ...f.t), 0, 10.12);
}
const house = (m) => { const f = new Frame(...PLACE); block(m, f); range(m, f); terraces(m, f); };
export const ABALONE = { 232660598: built(house, garden) };
