// The pale terrace on the Garrison slope above Porthcressa, Hugh Town: four houses in a row (OpenStreetMap 992434078, 232913851, 992434079, 992434080, from south to north), three floors to the town and two to the bank behind, the south one half a metre
// lower than the rest; and at its south end the mint-green flats with three dormers in a dark band, two small balconies and a low wing (232913842).
// Read from P447 (2015) and P1430, both from across the bay, and P84 (from the air, older), which shows the lowest windows of the two south houses; solved together with the laser survey, each corner within about 2 pixels.
// Judged, for no photograph shows them: everything that faces the bank (the survey gives the walls' and eaves' places, the flats' back dormer and their low back rooms, and the fences), the north gable, the flats' lowest floor but for two dark openings in P84,
// that the two dark squares in the wall and their like are dishes, and how the windows are divided.
// u runs along the fronts from south to north, o out to the east; heights are above mean sea level.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { cappedStack } from '../kit/chimneys.js';
import { pipeRun, wallDish } from '../kit/fittings.js';
import { uncutWalls } from '../kit/parapets.js';
import { flatRoom, slabBalcony } from '../kit/porches.js';
import { boxDormer, vergeBed } from '../kit/roofs.js';
import { gabledBlock, partyWall } from '../kit/walls.js';
import { boxSash, casement, sillsAt } from '../kit/windows.js';
import { concretePostFence } from '../kit/yardwalls.js';

const M = new Frame(117.783, -435.157, -0.27389, -0.96176), G = new Frame(123.001, -421.986, -0.27935, -0.96019);
const WHITE = gloss(0xf1f2f0), SILL = of('render', 0xf0ede6), PIPE = gloss(0x77726c, 'grey'), DISH = gloss(0x34373b, 'grey'), STACK = of('render', 0xbdb3a2), CAP = of('concrete', 0xa79d8c), CEMENT = of('concrete', 0xc2b6a2), TAN = of('concrete', 0xb98f66), SLAB = of('concrete', 0xa39d92);
const tiles = (seed, ridge = 0.35, all = 0.1) => ({ slate: [0x5d534c, 0x675c54, 0x544b45, 0x70645a], growth: [0x8d6a44, 0x9a7448, 0x7d6548], grown: lichen({ ridge, all, seed }), wide: 0.25, gauge: 0.19, vary: 0.2 });
const sash = (u, y0, y1, w = 1.16) => boxSash(u - w / 2, u + w / 2, y0, y1, 1, { deep: 0.07, frame: 0.07 }), light = (u0, u1, y0, y1, split = [], vent = [0], more) => casement(u0, u1, y0, y1, { split, vent }, more);
const door = (u0, u1, y0, y1, paint, leaf = 'half') => ({ u0, u1, y0, y1, style: 'door', leaf, panes: [1, 1], paint, deep: 0.1, sill: false, step: false });

// ---- the terrace: each house's ends, its ridge and eaves, its wall, the middles of its two windows
const MID = -3.34, BACK = -6.65;
const ROW = [
  { u0: 0, u1: 8.2, top: 24.45, eave: 22.2, behind: 22.32, wall: of('render', 0xe3e2e0), at: [2.28, 5.93], up: [21.0, 22.02], main: [18.45, 19.85], low: [16.62, 17.2], dishes: [[3.55, 18.9], [7.95, 18.7]], seed: 3 },
  { u0: 8.2, u1: 16.7, top: 25.04, eave: 22.74, behind: 22.66, wall: of('render', 0xe2ddd5), at: [10.65, 14.42], up: [21.48, 22.6], main: [18.95, 20.25], low: [17.12, 17.7], dishes: [[11.2, 20.85], [11.35, 19.1], [15.8, 19.02]], seed: 5 },
  { u0: 16.7, u1: 24.5, top: 25.04, eave: 22.74, behind: 22.66, wall: of('render', 0xe4ddd3), at: [18.2, 21.95], up: [21.48, 22.6], main: [18.95, 20.25], low: [17.12, 17.7], dishes: [[17.35, 18.45]], seed: 8 },
  { u0: 24.5, u1: 32.52, top: 25.04, eave: 22.74, behind: 22.66, wall: of('render', 0xe5dfd7), at: [26.65, 30.25], up: [21.48, 22.6], main: [18.95, 20.25], low: [17.12, 17.7], dishes: [], seed: 11 },
];
const STACKS = [[0.28, 25.7], [8.05, 25.75], [16.85, 26.05], [24.4, 26.05], [32.22, 25.8]]; // each on the wall at the south end of its house, and one more at the north end

const house = (k) => (level) => {
  const m = uncutWalls(level), H = ROW[k], { u0, u1, top, eave, behind, wall: look, at, seed } = H, first = !k, last = k === 3, some = m.level > 0.5, lap = m.level <= 1 ? 0.02 : 0, FLOOR = H.main[0] - 0.9;
  const front = [...at.map((u) => sash(u, ...H.up)), ...at.map((u) => sash(u, ...H.main)), ...at.map((u) => light(u - 0.56, u + 0.56, ...H.low, [0.5], [0, 0]))]; if (k === 1) front.push(door(15.87, 16.58, 15.55, 17.85, gloss(0x3b3a38, 'grey'), 'plain'));
  const mid = (u0 + u1) / 2, rear = [light(at[0] - 0.6, at[0] + 0.6, ...H.up, [0.5], [0, 0.72]), light(at[1] - 0.6, at[1] + 0.6, ...H.up, [0.5], [0, 0.72]), light(at[1] - 0.75, at[1] + 0.75, FLOOR + 1.0, FLOOR + 2.1, [0.5], [0.72, 0]), door(mid - 1.3, mid - 0.42, FLOOR, FLOOR + 2.0, WHITE)]; if (k === 1) rear.push(door(15.87, 16.58, 18.0, 19.95, gloss(0x3b3a38, 'grey'), 'plain')); // the passage through the row: the map's path goes in at one side and comes out at the other
  gabledBlock(m, M, {
    u0: first ? u0 : u0 - lap, u1: last ? u1 : u1 + lap, ridge: [MID, top], front: { o: 0, eave: [0.2, eave - 0.1] }, back: { o: BACK, eave: [BACK - 0.2, behind - 0.1] }, foot: first ? 14.1 : 14.7, cover: of('slate', 0x5d534b), slates: tiles(seed, k === 1 ? 0.5 : 0.3, k === 0 ? 0.16 : 0.1), crest: of('concrete', 0x6d6055), fascia: gloss(0x8f8a84, 'grey'), spout: gloss(0x4c4a48, 'grey'), seed,
    walls: { front: { look, holes: front }, back: { look, holes: rear }, left: first ? { look: of('render', 0xeee8e2), verge: of('render', 0xe8e0d8), holes: [light(-5.0, -4.05, 21.35, 22.2)] } : k === 1 ? { look, foot: 21.6, verge: TAN } : null, right: last ? { look } : null },
  });
  // from afar the party walls too, for each house is then looked at by itself
  if (m.level <= 1) for (const [u, way, on] of [[u0, -1, !first], [u1, 1, !last]]) if (on) partyWall(m, M, u, way, { foot: 15.5, ridge: [MID, top], front: [0, eave], back: [BACK, behind], look });
  sillsAt(m, M, 0, front.slice(0, 4), SILL, 0.08); if (some) { const W = M.back(0, 0); sillsAt(m, W, -BACK, rear.slice(0, 3).map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })), SILL, 0.07); }
  // stacks, the cement where the slates meet them, and the white verge where the roof steps down to the south house
  const slope = (o) => top - ((top - eave + 0.1) * (o - MID)) / (0.2 - MID); for (const [i, [u, y]] of STACKS.entries()) if (i === k || (last && i === 4)) cappedStack(m, M, { u, o: MID + 0.02, l: 0.52, w: 1.5, y0: top - 0.75, y1: y, look: STACK, cap: CAP });
  if (k === 1) vergeBed(m, M, u0 + 0.06, [[BACK - 0.2, behind - 0.1], [MID, top], [0.2, eave - 0.1]], { w: 0.16, look: TAN, side: -1 });
  if (k > 1) { const e = k === 2 ? -0.75 : -2.1; vergeBed(m, M, u0 + 0.08, [[MID + 0.7, slope(MID + 0.7)], [e, slope(e)]], { w: 0.34, look: CEMENT }); }
  if (k === 2) m.skylight(M, { u0: 17.5, u1: 18.0, mid: MID, ridge: top, o: 0.2, y: eave - 0.1, from: 0.24, to: 0.4 });
  if (some) {
    for (const u of first ? [0.42] : last ? [u0 + 0.12, 32.3] : [u0 + (k === 1 ? 0.95 : 0.1)]) pipeRun(m, M, [[u, 0.16, eave - 0.22], [u, 0.06, eave - 0.5], [u, 0.06, 15.2]], PIPE);
    if (k === 1 || k === 2) m.box(M, k === 1 ? 8.9 : u0, u1 - (k === 2 ? 1.2 : 0), 0, 0.03, 18.4, 18.48, of('render', 0xaaa298), { under: true }); // a thin course or cable along both middle houses
    for (const [u, y] of H.dishes) wallDish(m, M, u, 0, y, DISH, 0.24, -0.35);
  }
  // behind: fences between the gardens, and the paved floor the survey shows behind the third house
  if (k) concretePostFence(m, M, [0, 1, 2, 3].map((i) => { const g = [17.9, 18.4, 18.7, 19.0][i] + 0.1; return [u0 + 0.05, BACK - 0.5 - i * 2.2, g, g + 1.2]; }), { seed });
  if (k === 2) m.box(M, 17.6, 23.9, BACK - 4.6, BACK - 0.9, 17.9, 18.78, SLAB, { back: true });
};

// ---- the mint-green flats: three floors, a fourth in the roof, and the wing
const MINT = of('render', 0xb3d2c1), PALE = of('render', 0xd5ddd4), CREAM = of('render', 0xf0eee4), DARK = of('slate', 0x34353c), LEAD = of('concrete', 0x8e918e), TRIM = gloss(0xa9adaa, 'grey');
const L = 10.37, RIDGE = [-4.8, 24.44], EAVE = [0.2, 21.5], REAR = [-9.0, 21.0];
function flats(level) {
  const m = uncutWalls(level), some = m.level > 0.5, W = G.back(0, 0);
  const front = [light(0.82, 2.1, 19.02, 21.2, [0.5], [0, 0]), light(2.16, 3.5, 20.25, 21.2, [0.5], [0, 0.72]), light(3.95, 5.1, 19.02, 21.2, [0.5], [0, 0]), light(5.6, 6.05, 20.25, 21.1), light(7.62, 9.88, 20.25, 21.2, [0.42, 0.72], [0, 0.72, 0]),
    light(1.3, 4.2, 17.5, 18.65, [0.25, 0.5, 0.75], [0, 0.72, 0, 0]), light(6.55, 9.9, 17.5, 18.65, [0.25, 0.5, 0.75], [0, 0, 0.72, 0]), light(1.5, 2.75, 14.95, 16.1, [0.5], [0, 0.72]), door(4.35, 5.25, 14.4, 16.45, WHITE), light(7.1, 8.4, 14.95, 16.1, [0.5], [0, 0.72])];
  const south = [light(-2.85, -1.3, 20.35, 21.2, [0.5], [0, 0.72]), light(-2.8, -1.25, 17.6, 18.6, [0.5], [0, 0.72])], rear = [light(7.5, 8.9, 19.95, 20.75, [0.5], [0, 0.72]), light(1.7, 3.1, 19.95, 20.75, [0.5], [0, 0.72])];
  gabledBlock(m, G, { u0: 0, u1: L, ridge: RIDGE, front: { o: 0, eave: EAVE }, back: { o: -8.85, eave: REAR }, foot: 13.3, cover: of('slate', 0x65635b), slates: { ...tiles(21, 0.3, 0.14), slate: [0x67655d, 0x716f66, 0x5d5b54, 0x7a776c] }, crest: of('concrete', 0x77736a), fascia: TRIM, spout: gloss(0x8d8f8c, 'grey'), seed: 21, walls: { front: { look: MINT, holes: front }, back: { look: MINT, holes: rear }, left: { look: CREAM, verge: CREAM, holes: south }, right: { look: MINT } } });
  sillsAt(m, G, 0, front.filter((h) => h.style !== 'door' && h.y0 !== 19.02), SILL, 0.07); if (some) sillsAt(m, G.across(0, 0, -1), 0, south, SILL, 0.07);
  // the dark band in the roof with its three windows, and the same behind
  const three = (a, b, y = 22.5) => light(a, b, y, y + 1.08, [0.33, 0.67], [0, 0.72, 0]), bed = { lid: 24.16, edge: WHITE, look: DARK, cheeks: DARK, cover: LEAD, over: 0.12 };
  boxDormer(m, G, { ...bed, u0: 1.75, u1: 9.1, o: -0.8, foot: 21.95, slope: [RIDGE, EAVE], holes: [three(2.0, 3.5), three(4.8, 6.32), three(7.38, 8.95)] });
  boxDormer(m, W, { ...bed, u0: -9.1, u1: -1.55, o: 8.05, foot: 21.6, slope: [[-RIDGE[0], RIDGE[1]], [-REAR[0], REAR[1]]], holes: [three(-8.6, -6.9, 22.4), three(-3.9, -2.2, 22.4)] });
  if (some) { const g = G.across(1.75, 0, -1), at = (o) => Math.sign(g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * o, a = [at(-3.2), at(-0.86)].sort((p, q) => p - q); m.box(g, a[0], a[1], 0, 0.03, 23.52, 23.8, WHITE, { under: true }); m.box(G, 9.02, 9.13, -0.84, -0.74, 22.0, 24.16, WHITE); } // a white board along its sunny end, and one up its far corner
  cappedStack(m, G, { u: 10.05, o: RIDGE[0], l: 0.55, w: 0.95, y0: 23.7, y1: 25.2, look: STACK, cap: CAP });
  for (const [a, b, high] of [[0.7, 2.3, 0.88], [3.75, 5.4, 1.15]]) slabBalcony(m, G, { u0: a, u1: b, out: 0.9, y: 18.96, high, deep: 0.16, infill: 'boards', slab: PALE, steel: WHITE, sheet: PALE, side: PALE });
  if (some) for (const u of [0.16, 10.2]) pipeRun(m, G, [[u, 0.16, 21.36], [u, 0.06, 21.1], [u, 0.06, 14.4]], gloss(0xa8c4b5));
  // the low rooms behind, and the wing at the south end with its white verge
  flatRoom(m, G, 0.3, 10.2, 8.85, 12.2, 15.6, 19.2, MINT, [light(-9.3, -7.7, 17.6, 18.6, [0.5], [0, 0.72]), door(-6.6, -5.7, 16.5, 18.6, WHITE), light(-3.9, -2.3, 17.6, 18.6, [0.5], [0, 0.72])]);
  const wing = { front: [light(-2.0, -1.55, 19.45, 20.35), light(-2.62, -2.2, 17.75, 18.5)], back: [light(-2.5, -1.2, 19.2, 20.1, [0.5], [0, 0.72])], left: [light(-7.3, -5.9, 19.3, 20.4, [0.5], [0, 0.72])] };
  gabledBlock(m, G, { u0: -3.5, u1: 0, ridge: [-6.6, 22.4], front: { o: -3.4, eave: [-3.2, 20.68] }, back: { o: -10, eave: [-10.2, 20.5] }, foot: 14.4, over: [0.1, 0], barge: { look: WHITE, high: 0.17 }, cover: of('slate', 0x7d7c74), slates: { ...tiles(27, 0.1, 0.08), slate: [0x7f7e76, 0x8a8980, 0x74736c, 0x93918a] }, crest: of('concrete', 0x85837b), fascia: TRIM, spout: gloss(0x8d8f8c, 'grey'), seed: 27, walls: { front: { look: PALE, holes: wing.front }, back: { look: MINT, holes: wing.back }, left: { look: MINT, holes: wing.left }, right: { look: MINT } } });
  sillsAt(m, G, -3.4, wing.front, SILL, 0.06);
}

export const GARRISON_TERRACE = { 992434078: built(house(0)), 232913851: built(house(1)), 992434079: built(house(2)), 992434080: built(house(3)), 232913842: built(flats) };
