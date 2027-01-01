// Garrison Tower on the hill of the Garrison, St Mary's, a round granite tower made a house, and the two houses before it: a slated one with two dormers, and one under a gambrel roof.
// Read from P1685 (2008, from the track to the north) with P1607 (2024), solved together with the laser survey. Heights are metres over mean sea level; angles are degrees, 0 east, 90 south.
// Seen: the tower's seven windows under its string course (four of them, evenly set: the others are where the same step puts them), its two slits, its parapet, and the mast, which stood in 2008 and does not show in 2024. Both houses' roofs, dormers, gable and flue.
// Judged: the tower's far side, where its door must be (none is drawn), and all of the houses below their eaves, which hedges hide, and their backs.
import { Maker, Frame } from '../parts.js';
import { block } from '../kit.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { RoundFrame, lichenSpots, ringWall, roundCoping, roundFace } from '../kit/round.js';
import { gabledBlock, gambrelBlock } from '../kit/walls.js';
import { slateVent, slatedDormer } from '../kit/roofs.js';
import { armMast, steelFlue } from '../kit/fittings.js';
import { lichen } from '../recipes.js';
import { plant } from '../garden.js';
import OWN from './own.gen.js';

const X = -197.49, Z = -333.66, at = { x: X, z: Z }, TONES = hexes([0x7f7d79, 0x757370, 0x8b8883, 0x6b6967, 0x7d7973, 0x918d87, 0x72706e, 0x84796f]), MORTAR = of('concrete', 0x8b8880), FAR = of('coursed', 0x85827c), FRAME = gloss(0x989c9b), SILL = of('concrete', 0x98948b), REVEAL = of('concrete', 0x6d6960);
const WINDOWS = Array.from({ length: 7 }, (_, k) => ({ a: (270 + (360 / 7) * k) % 360, half: 0.325, y0: 48.37, y1: 49.34 })), SLITS = [326, 284].map((a) => ({ a, half: 0.085, y0: 46.17, y1: 46.52 })), TOP = 49.36, FOOT = 40.5;

function tower(m) {
  const near = m.level > 1, stone = { ...at, tones: TONES, mortar: MORTAR, look: FAR, pale: 0.16, moss: 0.05, long: [0.4, 0.8], holes: [...WINDOWS, ...SLITS] }, heads = [TOP, 49.03, 48.7, 48.37], n = 25; for (let i = 1; i <= n; i++) heads.push(48.37 - ((48.37 - FOOT) * i) / n);
  const rows = heads.slice(1).map((y, i) => ({ y: [y, heads[i]] })); for (let i = 0; i < rows.length; i += 7) { const some = rows.slice(i, i + 7), y = some.at(-1).y[0]; ringWall(m, { ...stone, r: near ? 2.1 + ((TOP - y) / (TOP - FOOT)) * 0.1 : 2.14, courses: some, seed: 5 + i * 2.9 }); }
  lichenSpots(m, new RoundFrame(X, Z, 2.1, 360), { area: [0, 360, 45, TOP], many: 90 });
  // the string course, weathered back to the parapet, and three courses with a coping over it
  const grey = hexes([0x8f8c83])[0]; roundCoping(m, { ...at, line: [[2.06, TOP - 0.01], [2.2, TOP], [2.235, TOP + 0.03], [2.235, TOP + 0.2], [2.2, TOP + 0.25], [2.1, TOP + 0.39]], stones: 15, pale: 0.35, moss: 0.12, color: grey, seed: 6 });
  ringWall(m, { ...stone, holes: [], r: 2.1, courses: [{ y: [50.38, 50.68] }, { y: [50.05, 50.38] }, { y: [49.71, 50.05] }], seed: 41 }); roundCoping(m, { ...at, line: [[2.1, 50.66], [2.15, 50.68], [2.15, 50.77], [2.1, 50.81], [1.82, 50.82], [1.78, 50.79], [1.78, 50.5]], stones: 14, pale: 0.45, moss: 0.15, color: grey, seed: 9 });
  const N = near ? 32 : 12; m.mesh.poly(Array.from({ length: N }, (_, k) => { const t = (-k / N) * 2 * Math.PI; return [X + 1.8 * Math.cos(t), 50.55, Z + 1.8 * Math.sin(t)]; }), { ...of('concrete', 0x6c6d6b), whole: true });
  for (const h of WINDOWS) { const f = roundFace(X, Z, 2.1, h.a), own = { u0: -h.half, u1: h.half, y0: h.y0, y1: h.y1, style: 'one', make: 'casement', paint: FRAME, frame: 0.05, ajar: false, deep: 0.17, sill: false }; if (!near) { if (m.level > 0 || h.a > 180) m.window(f, 0.06, own); continue; } m.opening(f, -0.008, own, REVEAL); block(m, f, -0.4, 0.4, -0.12, 0.06, h.y0 - 0.1, h.y0 + 0.005, SILL, { c: 0.01 }); }
  if (near) for (const h of SLITS) { const f = roundFace(X, Z, 2.13, h.a), d = -0.2; m.opening(f, -0.008, { u0: -h.half, u1: h.half, y0: h.y0, y1: h.y1, style: null, deep: 0.2, sill: false }, REVEAL); m.flat(f, [[-h.half, d, h.y0], [h.half, d, h.y0], [h.half, d, h.y1], [-h.half, d, h.y1]], [0, 1, 0], of('concrete', 0x17181a)); }
  const c = new Frame(X, Z, -0.94, 0.342); m.box(c, 0.41, 1.13, -0.4, 0.4, 50.5, 51.05, of('concrete', 0x77776f), { back: true }); armMast(m, c, { foot: [-1.48, 50.5], head: [-1.6, 53.64], arm: [-1.95, -1.48, 53.57] });
}
export const garrisonTowerNear = built(tower);

const RENDER = of('render', 0xdcd9d0), WHITE = gloss(0xf0f1ee), BLACK = gloss(0x25272a, 'black'), SLATES = { slate: [0x5f646b, 0x565b62, 0x696e74, 0x51565c], growth: [0x8a7d52, 0x7b7560], wide: 0.27, gauge: 0.2, vary: 0.2, grown: lichen({ ridge: 0.15, all: 0.05 }) }, RIDGE = of('slate', 0x3b3e42), HUNG = of('slate', 0x4a4e54), win = (u0, u1, y0, y1, style = 2, more) => ({ u0, u1, y0, y1, style, paint: WHITE, deep: 0.12, ajar: false, ...more }), door = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'door', leaf: 'plank', paint: gloss(0x49606a), frame: WHITE, sill: false, deep: 0.12, step: false });
// The slated house: u along its front from the east, o out to the north.
const H = new Frame(-169.351, -318.862, -0.973, -0.2306), LONG = 10.49;
function slatedHouse(m) {
  gabledBlock(m, H, { u0: 0, u1: LONG, ridge: [-3.62, 47.28], front: { o: 0, eave: [0.37, 43.77] }, back: { o: -6.75, eave: [-7.1, 44.2] }, foot: 40.7, over: [0.12, 0.12], slates: SLATES, crest: RIDGE, spout: BLACK, barge: { look: BLACK, high: 0.12 }, fascia: BLACK, seed: 3,
    walls: { front: { look: RENDER, holes: [win(1.6, 2.95, 42.2, 43.35), door(4.75, 5.65, 41.3, 43.35), win(7.55, 8.9, 42.2, 43.35)] }, back: { look: RENDER, holes: [win(2, 3.2, 42.3, 43.4), win(7, 8.2, 42.3, 43.4)] }, left: { look: RENDER }, right: { look: RENDER } } });
  for (const mid of [2.27, 8.22]) slatedDormer(m, H, { mid, half: 0.65, face: -0.68, back: -2.72, foot: 44.6, eave: 45.93, top: 46.46, win: { half: 0.42, y0: 44.78, y1: 45.72, style: 2 }, clad: HUNG, slates: SLATES, board: WHITE, ridge: RIDGE, lip: 0.1, seed: 9 + mid });
  slateVent(m, H, 6.3, -3.3, 47.06, 0.88);
}
export const GARRISON_TOWER = { 233008125: garrisonTowerNear };

// The house under a gambrel roof: u along its gable from the east, o out to the north; R runs out along its ridge.
const G = new Frame(-179.21, -332.823, -0.9427, -0.3336), R = G.across(4.22, 0, -1), S = Math.sign((R.at(0, 1, 0)[0] - R.at(0, 0, 0)[0]) * G.t[0] + (R.at(0, 1, 0)[2] - R.at(0, 0, 0)[2]) * G.t[1]), across = (a, b, ...more) => win(Math.min(S * (a - 4.22), S * (b - 4.22)), Math.max(S * (a - 4.22), S * (b - 4.22)), ...more);
const PALE = of('render', 0xd6d6d0), TRIM = gloss(0xdfe1de);
function gambrelHouse(m) {
  gambrelBlock(m, R, { u0: -9.6, u1: 0, top: 47.06, knee: [2.14, 46.14], eave: [4.55, 43.55], half: 4.25, foot: 40.5, over: [0.08, 0.14], slates: { ...SLATES, slate: [0x4f5359, 0x474b51, 0x585c62, 0x43474c] }, barge: { look: TRIM, high: 0.13 }, crest: RIDGE, spout: BLACK, seed: 8,
    walls: { right: { look: PALE, holes: [across(3.35, 5.05, 44.35, 45.45, 3), across(1.2, 3.0, 41.9, 43.0, 3), across(5.4, 7.2, 41.9, 43.0, 3)] }, left: { look: PALE, holes: [across(3.5, 4.9, 44.4, 45.4, 2), across(1.4, 2.8, 41.9, 43.0, 2), { ...door(-0, 0.9, 41.0, 43.0) }] }, front: { look: PALE }, back: { look: PALE } } });
  if (m.level > 1) block(m, G, -0.03, 8.47, 0, 0.05, 43.22, 43.3, TRIM, { c: 0.006 });
  for (const [u0, u1, o0, o1, top, hole] of [[-1.43, 0.2, -7.36, -2.15, 43.25], [8.3, 12.6, -4.67, 0, 43.2, win(9.8, 11.3, 42.0, 42.9)]]) { m.wall(G, { u0, u1, o: o1, y0: 40.5, top: [[u0, top - 0.1], [u1, top - 0.1]], look: PALE, holes: hole ? [hole] : [] }); m.box(G, u0, u1, o0, o1 - 0.2, 40.5, top - 0.1, PALE, { back: true }); m.box(G, u0 - 0.1, u1 + 0.1, o0 - 0.1, o1 + 0.1, top - 0.16, top, TRIM, { under: true, back: true }); if (m.level > 0.5) m.flat(G, [[u0, o0, top + 0.005], [u1, o0, top + 0.005], [u1, o1, top + 0.005], [u0, o1, top + 0.005]], [0, 0, 1], of('concrete', 0x66686a)); }
  steelFlue(m, G, 5.45, -2, 46.6, 47.38, 0.07);
}
const garden = (m) => { const all = OWN.gardens.garrisontower ?? []; plant(m.mesh, m.level > 1 ? all : all.filter((g) => g[4] > 4.6), m.level > 2 ? 3 : m.level > 0.9 ? 1.5 : 0); }; // only the trees from further off
export const GARRISON_TOWER_HOUSES = { 233007986: built(slatedHouse), 233008128: built(gambrelHouse, garden) };
