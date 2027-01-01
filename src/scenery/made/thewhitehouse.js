// The White House below the Garrison, St Mary's (OpenStreetMap 233006483): white render under slate, three hipped dormers to each side, a porch wing of whitewashed rubble with a pale blue door on the garden side; and the grey stone house above it (233006489) with a wide dormer and a glazed room at its end (991175184).
// Read from P1126 (the garden side, 2010s: its size, dormers, porch, railings, garden), P1571 (both houses from the sea, small) and P111 (both from the quay, 1991); cameras solved together with the laser survey. Chimneys stand in P111 and P1571 and are gone in P1126: left off, as the newest photograph has it.
// Not in any photograph, so judged: the White House's west end and its lower windows behind the porch; of the grey house the whole garden side, the west end, its stones' colour close to, the back half of its glazed rooms.
// u runs along each house's sea front from its left (east) corner, o out to the sea; heights are metres over mean sea level.
import { block, hippedDormer } from '../kit.js';
import { lichen } from '../recipes.js';
import { Frame, lin } from '../parts.js';
import { fitted } from '../hewn.js';
import { built, gloss, landTable, of, outward } from '../kit/basics.js';
import { laidStack, pipeStem, plainPot } from '../kit/chimneys.js';
import { downpipe } from '../kit/fittings.js';
import { openAirer } from '../kit/furniture.js';
import { bigFlags } from '../kit/ground.js';
import { lettering } from '../kit/lettering.js';
import { barRail } from '../kit/metal.js';
import { grow, leafMound } from '../kit/planting.js';
import { apexHood, glazedLean } from '../kit/porches.js';
import { catslideDormer } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidWall, PAINTED_RUBBLE, quoins, roundedCorner } from '../kit/walls.js';
import { casement, panedDoor } from '../kit/windows.js';
import { sward } from '../thicket.js';

const F = new Frame(35.65, -698.93, -0.9617, -0.2742), L = 10.85, D = 8.9, B = F.back(0, 0), RIDGE = [-4.41, 21.52], FOOT = 12.3, WALL = of('render', 0xf0f1ee), WHITE = gloss(0xf3f4f2), PALE = gloss(0xe3e9ea), TEAL = gloss(0xa9c6c9), SLATE = of('slate', 0x5d5c5b), CREST = of('concrete', 0x6d6c69), LEAD = of('concrete', 0x74797c), SILL = of('render', 0xe4e6e3), LAWN = of('render', 0x55682c);
const SLATES = { slate: [0x62605d, 0x6b6966, 0x595856, 0x747069], growth: [0x8b8676, 0x7c7868, 0x989282], wide: 0.3, gauge: 0.2 }, LIMED = { worn: { ...PAINTED_RUBBLE, far: PAINTED_RUBBLE.look, lay: fitted, size: [0.34, 0.24], skin: undefined } };
const CROSS = { split: [0.5], grid: [1, 2], vent: [0.5, 0.5] }, win = (u0, u1, y0, y1, seed, more) => casement(u0, u1, y0, y1, CROSS, { ledge: SILL, seed, frame: 0.07, ...more });
const N_ = [2.8, 5.6, 8.3], S_ = [2.8, 5.55, 8.2], north = (o) => RIDGE[1] - 0.696 * Math.abs(o - RIDGE[0]), south = (o) => RIDGE[1] - 0.67 * Math.abs(-o - RIDGE[0]);

function house(m) {
  const fine = m.level > 1;
  gabledBlock(m, F, { u0: 0, u1: L, ridge: RIDGE, front: { o: 0, eave: [0.17, 18.33] }, back: { o: -D, eave: [-9.07, 18.4] }, foot: FOOT, over: [0.05, 0.05], cover: SLATE, fascia: WHITE, spout: WHITE, crest: CREST, seed: 21, slates: { ...SLATES, grown: lichen({ ridge: 0.12, all: 0.06, seed: 3 }) },
    walls: { front: { look: WALL, holes: [...N_.map((c, i) => win(c - 0.5, c + 0.5, 16.35, 17.45, 3 + i)), win(2.35, 3.3, 13.7, 14.7, 7), win(7.9, 8.85, 13.7, 14.7, 8), { u0: 5.35, u1: 6.15, y0: 13.0, y1: 15.0, style: 'door', leaf: 'half', panes: [2, 2], paint: PALE, frame: WHITE, deep: fine ? 0.12 : 0.02, sill: false, step: false }] },
      back: { look: WALL, holes: [win(1.12, 2.25, 16.4, 17.45, 11, { ajar: true }), win(8.6, 9.8, 16.4, 17.45, 12), win(8.6, 9.85, 13.9, 14.95, 13), win(1.2, 2.2, 13.9, 14.95, 14)] }, left: { look: WALL, holes: [win(-5.0, -4.0, 16.3, 17.3, 15)] }, right: { look: WALL } } });
  const dormer = (f, o, c, roof, y, seed) => hippedDormer(m, f, o, { a0: c - 0.75, a1: c + 0.75, u0: c - 0.75, u1: c + 0.75, y0: y, step: y + 0.05, eave: y + 1.33, rise: 0.56, glass: [c - 0.52, c + 0.52, y + 0.12, y + 1.16], roof, look: WHITE, cheeks: LEAD, cover: SLATE, style: CROSS, make: 'casement', cap: CREST, lip: 0.12, seed });
  for (const [i, c] of N_.entries()) dormer(F, -0.53, c, north, 18.82, 31 + i); for (const [i, c] of S_.entries()) dormer(B, 8.24, -c, south, 18.96, 41 + i);
  apexHood(m, F, { u: 5.72, half: 1.1, out: 0.7, eave: 15.0, peak: 16.05, cover: SLATE, look: WHITE });
  if (!fine) return; for (const u of [-2.85, -8.2]) downpipe(m, B, u, D, 15.3, 18.05, WHITE); pipeStem(m, F, 5.9, -4.75, 21.3, 21.95, 0.05, LEAD); plainPot(m, F, 9.95, RIDGE[0], 21.5, { high: 0.22, look: of('concrete', 0x3a3a3b), cowl: gloss(0x2b2b2d, 'black') });
  // the name on its black board with an arched top
  const g = new Frame(B.at(0, D, 0)[0], B.at(0, D, 0)[2], ...B.t), c = -3.7, k = gloss(0x1f2123, 'black'), top = Array.from({ length: 9 }, (_, i) => { const t = (i / 8) * 2 - 1; return [c - t * 0.42, 17.84 + 0.11 * (1 - t * t)]; }); m.flat(g, [[c - 0.42, 0.03, 17.52], [c + 0.42, 0.03, 17.52], ...top.map(([u, y]) => [u, 0.03, y])], [0, 1, 0], k); m.box(g, c - 0.42, c + 0.42, 0, 0.029, 17.52, 17.84, k, { under: true });
  lettering(m, g, 'the white house', { mid: c, o: 0.033, y: 17.62, high: 0.065, wide: 0.72, look: of('render', 0xd9dad6) }); if (m.level > 2) m.mesh.lathe({ x: g.at(c, 0.035, 0)[0], z: g.at(c, 0.035, 0)[2], sides: 8, rings: [[0.03, 17.77], [0.035, 17.81], [0.001, 17.86]], ...of('render', 0xb9bab6) });
}

function porch(m) {
  const fine = m.level > 1, mid = 5.64, half = 1.92, w = 1.72, peak = 17.75, eave = 16.5, out = -15.88, door = -15.0, front = -15.55, roof = (u) => peak - ((peak - eave) / half) * Math.abs(u - mid);
  gabledCross(m, F, { way: -1, mid, half: w, from: -D + 0.02, to: door, top: peak, eave: [half, eave], over: door - out, foot: 14.4, cover: SLATE, barge: { look: PALE, high: 0.24 }, spout: PALE, seed: 51, crest: CREST, slates: { slate: [0x6a6967, 0x757371, 0x605f5d, 0x7e7b75], growth: [0xb0ab98, 0xa09b88, 0xc0bba8], grown: lichen({ ridge: 0.5, all: 0.07, seed: 6 }), wide: 0.33, gauge: 0.2 },
    walls: { low: { look: WALL }, high: { look: WALL }, end: { look: WALL } } });
  // the soffit of the gable that stands out over the door
  for (const s of [-1, 1]) m.flat(F, [[mid, door, peak - 0.14], [mid, out, peak - 0.14], [mid + s * half, out, eave - 0.14], [mid + s * half, door, eave - 0.14]], [-s * 0.6, 0, -1], WHITE);
  const g = new Frame(B.at(0, -door, 0)[0], B.at(0, -door, 0)[2], ...B.t); m.box(g, -6.58, -5.68, 0, 0.05, 15.2, 16.98, WHITE); panedDoor(m, g, 0.06, { u0: -6.52, u1: -5.74, y0: 15.27, y1: 16.93, look: TEAL, lock: 'right', seed: 53, split: 0.47 });
  // beside it the thick old wall, limewashed stone that goes round the corner in a curve
  const A = outward(F, 5.5, 1).g, S = new Frame(B.at(0, -front, 0)[0], B.at(0, -front, 0)[2], ...B.t), bend = roundedCorner(A, S, 0.26), a = outward(F, 5.5, 1).s * door, b = bend.after(-(mid - w)), y = (u) => roof(mid) - 0.16 - (u > bend.end ? ((peak - eave) / half) * Math.abs(mid - 5.5 + (u - bend.end) + 0.2) : 0.1);
  bend.draw(m, (v, f) => laidWall(v, f, { u0: a, u1: b, y0: 14.9, top: [[a, y(a)], [bend.end, y(bend.end)], [b, y(b)]] }, { stone: { ...PAINTED_RUBBLE, swell: 0.03, joint: 0.003 } }, 1, 57));
  const E = outward(F, mid - w, -1), e = [E.s * front, E.s * door].sort((p, q) => p - q), W = outward(F, mid + w, 1), q = [W.s * front, W.s * door].sort((p, r) => p - r); m.wall(E.g, { u0: e[0], u1: e[1], y0: 14.9, top: [[e[0], roof(mid - w) - 0.12], [e[1], roof(mid - w) - 0.12]], look: WALL }); m.wall(W.g, { u0: q[0], u1: q[1], y0: 14.9, top: [[q[0], roof(mid + w) - 0.12], [q[1], roof(mid + w) - 0.12]], look: WALL });
  m.wall(S, { u0: -(mid + w), u1: -(mid + w - 0.34), y0: 14.9, top: [[-(mid + w), roof(mid + w) - 0.14], [-(mid + w - 0.34), roof(mid + w - 0.34) - 0.14]], look: LIMED.worn.far }); m.flat(F, [[mid + w - 0.34, front, 14.9], [mid + w - 0.34, door, 14.9], [mid + w - 0.34, door, roof(mid + w) - 0.1], [mid + w - 0.34, front, roof(mid + w) - 0.1]], [-1, 0, 0], WALL);
  if (fine) { block(m, F, 5.55, 7.0, -15.75, -15.0, 14.9, 15.24, of('concrete', 0x6d625c), { c: 0.02, back: true }); m.box(g, -6.98, -6.9, 0, 0.09, 16.35, 16.5, gloss(0x2a2b2c, 'black'), { under: true }); for (const s of [-1, 1]) { const u = mid + s * half; m.box(F, Math.min(u, u - s * 0.28), Math.max(u, u - s * 0.28), out - 0.02, out + 0.02, eave - 0.32, eave - 0.04, PALE, { under: true, back: true }); } }
}

// The garden behind: the light well before the lower windows with its wall and steel rail, the lawn up to it, flags to the door.
function garden(m) {
  const V = new Frame(F.at(0, 2.5, 0)[0], F.at(0, 2.5, 0)[2], ...F.t), rough = { stone: { tones: [0x8c8577, 0x7e776a, 0x989082, 0x6f695e].map(lin), look: of('coursed', 0x857e70), mortar: of('concrete', 0x6b655a), high: [0.18, 0.36], long: [0.24, 0.7], rag: 0.05, split: 0.4, joint: 0.008, vary: 0.2, swell: 0 } };
  for (const [a, b] of [[-0.6, 5.1], [6.35, 11.6]]) { laidWall(m, V, { u0: a, u1: b, y0: 11.0, top: [[a, 13.3], [b, 13.3]] }, rough, 1, 91 + a); m.box(V, a - 0.03, b + 0.03, -0.42, 0.04, 13.26, 13.36, of('concrete', 0x8f8979), { under: true, back: true }); m.flat(F, [[a, 2.1, 13.24], [b, 2.1, 13.24], [b, 0, 13.28], [a, 0, 13.28]], [0, 0, 1], LAWN); } m.flat(F, [[5.1, 2.1, 13.05], [6.35, 2.1, 13.05], [6.35, 0, 13.05], [5.1, 0, 13.05]], [0, 0, 1], of('concrete', 0x8a8478)); for (let i = 0; i < 7; i++) m.box(F, 5.1, 6.35, 2.1 + i * 0.29, 2.39 + i * 0.29, 11.0, 12.9 - i * 0.2, of('concrete', 0x8f897c), { back: true });
  const fine = m.level > 1, near = m.level > 2, top = (u) => 14.72 + 0.03 * u, o = -10.15;
  for (const [a, b] of [[-0.6, 3.9], [7.38, 12.4]]) { m.wall(new Frame(F.at(0, o, 0)[0], F.at(0, o, 0)[2], ...F.t), { u0: a, u1: b, y0: 12.3, top: [[a, top(a)], [b, top(b)]], look: of('rubble', 0x9a917f) }); m.box(F, a, b, o - 0.28, o + 0.02, Math.min(top(a), top(b)) - 0.1, Math.max(top(a), top(b)), of('concrete', 0xa8a294), { back: true });
    const y = (v) => top(6) + ((15.3 - top(6)) * Math.min(1, (o - 0.25 - v) / 3.6)) + 0.02; m.flat(F, [[a, o - 0.25, y(o - 0.25)], [b, o - 0.25, y(o - 0.25)], [b, -14.2, y(-14.2)], [a, -14.2, y(-14.2)]], [0, 0.2, 1], LAWN); if (near) sward(m, F, { ring: [[a, o - 0.28], [b, o - 0.28], [b, -14], [a, -14]], floor: (u, v) => y(v), many: 300, high: [0.04, 0.1], seed: 5 }); }
  barRail(m, F, [[7.5, o - 0.14, top(7.5)], [9.6, o - 0.14, top(9.6)], [11.8, o - 0.14, top(11.8)]], { high: 0.95 }); barRail(m, F, [[11.8, o - 0.14, top(11.8)], [11.9, -11.9, 15.15]], { high: 0.95 });
  laidWall(m, F, { u0: 11.9, u1: 14.6, o: -8.6, y0: 12.6, top: [[11.9, 15.7], [14.6, 16.1]] }, { stone: { tones: [0xa39a86, 0x958c78, 0xb0a792].map(lin), look: of('coursed', 0x9d9480), mortar: of('concrete', 0x8f8672), high: [0.14, 0.3], long: [0.2, 0.6], rag: 0.05, split: 0.4, joint: 0.006, vary: 0.2, swell: 0 } }, 1, 61); laidWall(m, B, { u0: -14.6, u1: -11.9, o: 9.0, y0: 12.6, top: [[-14.6, 16.1], [-11.9, 15.7]] }, { look: of('coursed', 0x9d9480) }); m.flat(F, [[11.9, -8.6, 15.7], [14.6, -8.6, 16.1], [14.6, -9.0, 16.1], [11.9, -9.0, 15.7]], [0, 0, 1], of('rubble', 0xa39a86));
  if (!fine) return; const land = landTable([2, 4, 5, 6, 7, 8, 9, 10, 11, 12], [-20, -19, -18, -17, -16, -15], [[16.06, 15.96, 16.0, 16.03, 16.03, 16.13, 16.23, 16.3, 16.36, 16.56], [15.84, 15.85, 15.88, 15.92, 15.95, 16.05, 16.16, 16.2, 16.25, 16.43], [15.68, 15.72, 15.7, 15.71, 15.8, 15.93, 16.03, 16.08, 16.13, 16.29], [15.57, 15.57, 15.47, 15.45, 15.67, 15.79, 15.84, 15.89, 15.99, 16.15], [15.46, 15.42, 15.27, 15.27, 15.53, 15.65, 15.66, 15.7, 15.8, 15.94], [15.41, 15.26, 15.24, 15.27, 15.38, 15.5, 15.54, 15.57, 15.62, 15.71]]), y0 = (u, v) => land(u, v) + 0.06; bigFlags(m, F, 5.45, 6.85, -17.0, -15.75, y0, [0x6e5f58, 0x7a6a61, 0x655850].map((h) => of('concrete', h)), { size: 0.5, seed: 3, square: true });
  if (near) for (const [u, v, w, d, t] of [[6.2, -17.2, 0.62, 0.5, 0.1], [6.25, -17.75, 0.58, 0.5, -0.1], [6.55, -18.35, 0.64, 0.52, 0.2], [6.95, -18.95, 0.68, 0.5, 0.15], [7.3, -19.55, 0.7, 0.52, 0.25], [9.27, -16.7, 0.42, 0.3, 0.7], [8.8, -17.25, 0.5, 0.34, 0.6], [8.6, -17.85, 0.5, 0.34, 0.5], [8.4, -18.5, 0.5, 0.34, 0.5], [8.1, -19.1, 0.55, 0.36, 0.5]]) { const y = y0(u, v) + 0.01, c = Math.cos(t), s = Math.sin(t), q = [[-w, -d], [w * 0.9, -d * 1.05], [w, d * 0.9], [-w * 0.85, d]].map(([p, r]) => [u + (p * c - r * s) / 2, v + (p * s + r * c) / 2]); m.flat(F, q.map(([p, r]) => [p, r, y]), [0, 0, 1], of('concrete', 0x77726a)); }
  // the evergreen hedge east of the porch, thick to the ground, and the stone wall that holds the ground before the sea front, steps in the middle
  for (const [i, [u, v, r, h]] of [[0.2, -12.6, 1.4, 2.5], [-1.5, -13.3, 1.5, 2.7], [-3.2, -13.0, 1.5, 2.8], [-1.2, -11.3, 1.4, 2.6], [-3.9, -15.0, 1.5, 2.6], [-4.3, -17.2, 1.5, 2.4], [1.4, -11.4, 1.1, 2.1]].entries()) { const [x, , z] = F.at(u, v, 0); leafMound(m, [x, z, 15.0], r, h, { looks: [0x45602c, 0x54702f, 0x38521f, 0x667f3c, 0x6e6a38].map((c) => of('render', c)), many: 1000, core: 0.9, seed: 11 + i }); }
  openAirer(m, F, 9.67, -18.5, 16.0, 17.43, 1.51, { pegs: 64, turn: 0.475, rise: 0.25, lines: [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.99] });
  const pot = (u, v, r, h, hex) => { const [x, , z] = F.at(u, v, 0), y = land(u, v); m.mesh.lathe({ x, z, sides: near ? 16 : 7, rings: [[r * 0.74, y - 0.05], [r, y + h], [r * 0.9, y + h], [r * 0.86, y + h - 0.05], [0.001, y + h - 0.05]], ...of('concrete', hex) }); return [x, z, y + h - 0.06]; };
  const green = [0x4f6b34, 0x5d7a3c, 0x42592c].map((h) => of('render', h)), pink = [0xc9808a, 0xd8a0a4, 0x9a3f45].map((h) => of('render', h)); leafMound(m, pot(5.15, -16.15, 0.24, 0.4, 0x4b4c4e), 0.3, 0.55, { looks: green, flowers: 0.06, flower: pink, seed: 3 }); leafMound(m, pot(4.65, -16.3, 0.27, 0.36, 0x6d6a6a), 0.26, 0.4, { looks: green, flowers: 0.05, flower: pink, seed: 4 }); pot(4.6, -16.75, 0.17, 0.24, 0x8a8886);
  if (near) { const [x, , z] = F.at(5.05, -16.75, 0), y = land(5, -16.7), can = gloss(0x1f7a4c, 'black'); m.mesh.lathe({ x, z, sides: 12, rings: [[0.1, y], [0.1, y + 0.22], [0.07, y + 0.25], [0.001, y + 0.25]], ...can }); m.mesh.bar(F.at(5.14, -16.75, y + 0.06), F.at(5.34, -16.8, y + 0.26), 0.013, can, 6); m.mesh.bar(F.at(5.0, -16.75, y + 0.24), F.at(4.93, -16.75, y + 0.34), 0.01, can, 5); m.mesh.bar(F.at(4.93, -16.75, y + 0.34), F.at(5.12, -16.75, y + 0.27), 0.01, can, 5); } // a green watering can
}
export const THE_WHITE_HOUSE = { 233006483: built(house, porch, garden, (m) => grow(m, 'thewhitehouse')) };

const G = new Frame(13.35, -698.57, -0.9539, -0.3001), GL = 11.14, GD = 8.4, GR = [-4.2, 23.94], GE = [0.17, 19.49], GB = G.back(0, 0), gk = (GR[1] - GE[1]) / (GE[0] - GR[0]), above = (o) => GR[1] - gk * Math.abs(o - GR[0]);
const STONE = { stone: { tones: [0x8a8478, 0x7c766b, 0x979085, 0x726c61, 0x857b6c, 0x9c968b].map(lin), look: of('coursed', 0x857f73), mortar: of('concrete', 0x79736a), high: [0.16, 0.3], long: [0.22, 0.7], rag: 0.03, joint: 0.006, split: 0.4, vary: 0.2, swell: 0 } };
function grey(m) {
  const fine = m.level > 1, big = (u0, u1, y0, y1, split, seed) => /* one sheet of glass each */ casement(u0, u1, y0, y1, { split, grid: null }, { frame: 0.08, ledge: SILL, seed }), gs = { slate: [0x54565a, 0x5e6063, 0x4b4d51, 0x66676a], growth: [0x7d7a6c, 0x8a8674], grown: lichen({ ridge: 0.15, all: 0.05, seed: 9 }), wide: 0.3, gauge: 0.2 };
  gabledBlock(m, G, { u0: 0, u1: GL, ridge: GR, front: { o: 0, eave: GE }, back: { o: -GD, eave: [-GD - 0.17, GE[1]] }, foot: 15.2, over: [0.15, 0.15], cover: of('slate', 0x56585b), fascia: WHITE, spout: WHITE, crest: CREST, barge: { look: WHITE, high: 0.2 }, seed: 71, slates: gs,
    walls: { front: { ...STONE, holes: [big(1.35, 3.2, 17.2, 18.9, [], 73), big(5.1, 6.85, 17.2, 18.9, [], 74), big(8.65, 11.0 - 0.15, 17.2, 18.9, [], 75)] }, left: { look: of('render', 0xd6d1c2), holes: [win(-4.7, -3.7, 20.2, 21.5, 76), { u0: -2.3, u1: -1.4, y0: 17.0, y1: 19.0, style: 'door', leaf: 'half', paint: WHITE, deep: fine ? 0.1 : 0.02, sill: false, step: false }] }, right: { look: of('render', 0xd6d1c2) }, back: { ...STONE, holes: [win(2.0, 3.2, 17.9, 19.0, 77), win(7.6, 8.8, 17.9, 19.0, 78), { u0: 5.0, u1: 5.9, y0: 16.95, y1: 19.0, style: 'door', leaf: 'half', paint: WHITE, deep: fine ? 0.1 : 0.02, sill: false, step: false }] } } });
  const light = (a, b, seed) => casement(a, b, above(-0.62) + 0.14, 21.38, { split: [0.33, 0.67], grid: null }, { seed, frame: 0.07 }); catslideDormer(m, G, { u0: 3.1, u1: 8.15, o: -0.62, roof: above, eave: 21.55, head: [-3.95, 23.6], holes: [light(3.38, 5.35, 81), light(5.85, 7.9, 82)], look: WHITE, cheeks: of('slate', 0x5f6163), cover: of('slate', 0x5a5b5d), slates: gs, seed: 83 });
  laidStack(m, G, { u0: GL - 0.55, u1: GL - 0.1, o0: GR[0] - 0.4, o1: GR[0] + 0.4, y0: 23.0, y1: 25.0 }, STONE, { look: of('concrete', 0x8f897d) }, [], undefined, 85); if (fine) quoins(m, G, 0, GL, { tones: [0xb8b2a2, 0xa9a393].map(lin) }, { tones: [0xb8b2a2, 0xa9a393].map(lin) }, { y0: 15.6, y1: 19.2 });
  // a glazed lean-to on the east end, falling away from the house
  const E = outward(G, 0, -1), r = [E.s * -9.0, E.s * -3.7].sort((a, b) => a - b); glazedLean(m, E.g, { u0: r[0], u1: r[1], out: 2.0, y0: 16.9, dwarf: 0.6, top: 19.55, low: 18.75, wall: of('render', 0xd6d1c2), look: WHITE, bays: 5, foot: 15.8 });
}
export const GREY_ABOVE = { 233006489: built(grey), 991175184: built((m) => { // the glazed rooms on its west end: two slopes of glass that meet half way back
  const at = (f, o) => new Frame(f.at(0, o, 0)[0], f.at(0, o, 0)[2], ...f.t), how = { y0: 16.9, dwarf: 0.55, top: 20.05, low: 19.0, wall: of('render', 0xe2e0d8), look: WHITE, bays: 5, foot: 15.6 }; glazedLean(m, at(G, -4.3), { u0: 11.2, u1: 16.0, out: 3.95, ...how }); glazedLean(m, at(GB, 4.3), { u0: -16.0, u1: -11.2, out: 4.3, ...how }); m.box(G, 11.15, 16.05, -4.36, -4.24, 20.02, 20.12, WHITE, { under: true, back: true }); }) };

