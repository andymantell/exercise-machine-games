// Veronica Farm, Bryher: the long granite farmhouse behind its lawn (OpenStreetMap 232451857) and the old tiled outbuilding at its corner (232451871).
// Read from P1085 (from the lawn), P94 (from the air) and P177 (from Tresco), with the roofs of the laser survey. F: the house's front, which looks south-east, u from its west end, o out over the lawn. B: the outbuilding's side to the lawn. Heights are metres over mean sea.
// Judged, for no photograph shows them: the front east of u 11.5, the backs, the gables, the lean-to behind (its roof is the survey's), the outbuilding's far side.
// Left out: the life-size garden figure at P1085's left edge, of which only a sliver shows.
import { Frame } from '../parts.js';
import { lichen, pantiles } from '../recipes.js';
import { built, edged, gloss, hexes, of, turnedAt, xz } from '../kit/basics.js';
import { shoulderedStack, taperPot } from '../kit/chimneys.js';
import { dishAt } from '../kit/fittings.js';
import { boardedPlanter, flowerpot, furledShade, ringTable, roundPot, slattedArmchair } from '../kit/furniture.js';
import { grow, leafMound } from '../kit/planting.js';
import { clearPorch } from '../kit/porches.js';
import { FAWN_RUBBLE, gabledBlock, jambStones, laidFlank, laidWall } from '../kit/walls.js';
import { boxSash, casement, sillsAt } from '../kit/windows.js';
import { heapedWall } from '../kit/yardwalls.js';

const F = new Frame(-2169.37, -4707.18, 0.8972, -0.4415), B = new Frame(-2161.9, -4698.9, -0.4412, -0.8974), L = 15.78, JOIN = 8.15, FOOT = 3.9, box = edged(0.008);
const WHITE = gloss(0xeff0ee), BLACK = gloss(0x232527, 'black'), LIME = of('render', 0xd9d6cc), STACK = of('concrete', 0x8b867a), GREEN = gloss(0x2c4634, 'green');
const PALE_STONE = { ...FAWN_RUBBLE, tones: hexes([0xb2ab9d, 0xaaa497, 0xbab3a4, 0xa39d93, 0xb6ab98, 0xafa99d, 0xbeb6a9, 0xb5a692, 0xa6a095]), mortar: of('concrete', 0xbdb6a7), far: of('rubble', 0xa7a092), size: [0.24, 0.13], big: 0.14, joint: 0.026, cell: 0.06, pale: 0.12, grow: 0.004 };
const DARK_STONE = { ...FAWN_RUBBLE, tones: hexes([0x8b877d, 0x7e7a71, 0x979287, 0x747068, 0x8f8878, 0xa19b8e]), mortar: of('concrete', 0x77736a), far: of('rubble', 0x878277), size: [0.32, 0.15], big: 0.16, joint: 0.026, cell: 0.07, pale: 0.26, grow: 0.005 };
const some = (m, list) => (m.level > 0.5 ? list : []), LINTEL = of('squared', 0xa39c8e);
const sash = (u0, u1, y0, y1) => boxSash(u0, u1, y0, y1, 2, { paint: WHITE, frame: 0.1, deep: 0.05 });
const clay = (tones, growth, all, more) => (m, f, { u0, u1, top, foot, seed }) => pantiles(m, f, { u0, u1, top, foot, clay: tones, growth, grown: lichen({ ridge: 0.15, all, seed }), under: 0x1c1b1a, seed, ...more });
const WEST = clay([0x5f5b57, 0x54514e, 0x6a6560, 0x615850], [0x7f7566, 0x8a7f6d, 0x716a5f], 0.1, { wide: 0.24, gauge: 0.3 }), EAST = clay([0x646567, 0x5b5c5f, 0x6e6e6f, 0x686663], [0x86857b, 0x7c7b72], 0.07, { wide: 0.2, gauge: 0.27 });
const LOW = [sash(6.13, 6.83, 5.03, 6.12), sash(10.62, 11.5, 4.98, 6.08), sash(13.55, 14.43, 4.98, 6.08)], UP = [sash(6.17, 6.87, 6.9, 8.0), sash(10.62, 11.5, 6.85, 7.95), sash(13.55, 14.43, 6.85, 7.95)];
const SMALL = [[2.3, 2.8], [4.18, 4.62]].map(([a, b]) => casement(a, b, 7.4, 7.96, { split: [0.5] }, { paint: WHITE, frame: 0.06, deep: 0.06 }));
const DOOR = { u0: 8.72, u1: 9.42, y0: 4.42, y1: 6.07, style: 'door', leaf: 'slit', pane: [0.3, 1.08, 1.42], paint: WHITE, frame: WHITE, sill: false, step: false, deep: 0.14 };

function farmhouse(m) {
  const holes = [...LOW, ...UP, ...SMALL, DOOR], fine = m.level > 1;
  for (const [a, b, lay, top, eave, seed] of [[0, JOIN, WEST, 10.12, [0.17, 8.2], 3], [JOIN, L, EAST, 10.2, [0.24, 8.06], 5]]) {
    const first = a < 1, here = holes.filter((h) => h.u0 > a && h.u1 < b), list = some(m, here), stone = (hs, n) => ({ worn: PALE_STONE, holes: hs, blocks: fine && !first ? [[8.52, 9.66, 6.08, 6.25]] : [], block: LINTEL });
    gabledBlock(m, F, { u0: a, u1: b, ridge: [-2.5, top], front: { o: 0, eave }, back: { o: -5.15, eave: [-5.32, eave[1]] }, foot: FOOT, cover: of('pantile', first ? 0x5e5a56 : 0x646566), lay, over: first ? [0.07, 0] : [0, 0.07], barge: { look: of('concrete', 0x8f8a7e), high: 0.1 }, crest: of('concrete', first ? 0x67605a : 0x6d6d6d), spout: BLACK, fascia: BLACK, seed, walls: { front: stone(list), back: { worn: PALE_STONE, holes: some(m, first ? [] : [sash(11, 11.8, 6.8, 7.8)]) }, ...(first ? { left: { worn: PALE_STONE, holes: [] } } : { right: { worn: PALE_STONE, holes: [] } }) } });
  }
  sillsAt(m, F, 0, [...LOW, ...UP], WHITE, 0.07);
  for (const [u, o, l, top, pot] of [[0.47, -2.5, 0.84, 11.0, 0.24], [8.95, -2.5, 0.9, 11.12, 0.2], [L - 0.46, -2.5, 0.84, 11.05, 0.24]]) { // three square rendered stacks, each with a band round it
    shoulderedStack(m, F, { u, o, l, w: 0.72, y0: 9.5, y1: top, y2: top + 0.17, pot: 0.02, look: STACK, clay: STACK }); if (m.level > 0.5) { m.box(F, u - l / 2 - 0.06, u + l / 2 + 0.06, o - 0.42, o + 0.42, top - 0.42, top - 0.27, STACK, { back: true, under: true }); taperPot(m, F, u, o, top + 0.15, pot, 0.13, of('concrete', 0x4a4540)); }
  }
  if (!fine) return;
  m.box(F, 9.8, 10.17, 0.02, 0.05, 5.74, 5.89, of('slate', 0x35393c)); { const c = F.at(5.1, 0.42, 7.62); dishAt(m, c, [F.n[0] + F.t[0] * 0.5, 0.35, F.n[1] + F.t[1] * 0.5], gloss(0x6a6d6e, 'grey')); m.mesh.bar(F.at(5.1, 0, 7.5), c, 0.02, BLACK, 5); }
}
// The lean-to behind the west half, its flat pale roof only just sloping
function behind(m) {
  const W = F.back(0, 0), a = 0.1, b = 9.5, far = 8.4, top = [[a, 6.85], [b, 6.85]]; laidWall(m, W, { u0: -b, u1: -a, o: far, y0: FOOT, top: [[-b, 6.68], [-a, 6.68]] }, { look: LIME, holes: some(m, [sash(1.6, 2.5, 5.6, 6.5), { ...DOOR, u0: 4.2, u1: 5.05, y0: 4.75, y1: 6.5 }, sash(6.6, 7.5, 5.6, 6.5)]).map((h) => ({ ...h, u0: h.u0, u1: h.u1 })) }, -1, 21);
  for (const [u, way] of [[a, -1], [b, 1]]) laidFlank(m, F, u, way, { o0: -far, o1: -5.1, y0: FOOT, top: [[-far, 6.68], [-5.1, top[0][1] + 0.05]] }, { look: LIME, holes: [] }, 23);
  m.flat(F, [[a - 0.12, -5.1, 7.02], [b + 0.12, -5.1, 7.02], [b + 0.12, -far - 0.15, 6.82], [a - 0.12, -far - 0.15, 6.82]], [0, 0, 1], of('sheet', 0xb9bab5)); m.box(F, a - 0.12, b + 0.12, -far - 0.15, -far - 0.1, 6.66, 6.82, WHITE, { under: true, back: true }); for (const [u, s] of [[a - 0.12, -1], [b + 0.12, 1]]) m.flat(F, [[u, -5.1, 6.84], [u, -far - 0.15, 6.66], [u, -far - 0.15, 6.82], [u, -5.1, 7.02]], [s, 0, 0], WHITE);
}
function porch(m) {
  clearPorch(m, F, { u0: 3.5, u1: 5.42, out: 2.7, foot: 4.3, floor: 4.42, sill: 5.17, rail: 5.3, head: 6.38, lights: [5, 5], peak: 7.18, tip: [1.17, 6.33], over: 0.16, boards: WHITE, deep: 0.1, stone: { look: of('render', 0xa88874) }, paint: WHITE, lime: LIME, slates: { slate: [0x66625e, 0x5b5855, 0x726d68, 0x605a54], growth: [0x7e796e, 0x8a8478] }, clad: { ...of('boards', 0xe9ebea) }, seed: 7 });
  for (const [u, s] of [[3.5, -1], [5.42, 1]]) m.box(F, Math.min(u, u + s * 0.03), Math.max(u, u + s * 0.03), 0, 0.97, 5.15, 6.42, { ...of('boards', 0xe9ebea) }, { under: true, back: true }); // a white boarded panel next to the house
}

// The outbuilding: rough grey stone under clay tiles pale with lichen
function outbuilding(m) {
  const wide = 6.02, window = casement(3.6, 4.12, 6.18, 6.8, { split: [] }, { paint: WHITE, frame: 0.07, deep: 0.05 }), door = { u0: 4.5, u1: 5.32, y0: 4.35, y1: 5.9, style: 'door', leaf: 'boards', paint: GREEN, frame: GREEN, sill: false, step: false, straps: false, deep: 0.16 }, low = casement(2.8, 3.4, 5.12, 5.62, { split: [] }, { paint: gloss(0x4b5550, 'grey'), frame: 0.07, deep: 0.1 }), stone = (hs) => ({ worn: DARK_STONE, holes: hs, blocks: m.level > 1 && hs.length ? [[4.28, 5.6, 5.9, 6.12], ...jambStones([door], { over: 0.16, high: 0.3 })] : [], block: of('squared', 0x8f897d) });
  gabledBlock(m, B, { u0: 0, u1: wide, ridge: [-2.3, 8.48], front: { o: 0, eave: [0.16, 6.88] }, back: { o: -4.75, eave: [-4.9, 6.8] }, foot: FOOT, cover: of('pantile', 0xa67f67), lay: clay([0x916453, 0x825949, 0xa0725f, 0x996a57], [0xc4b29d, 0xb3a28b, 0xcfc0ae, 0x9c865f], 0.66, { wide: 0.23, gauge: 0.24 }), over: [0.05, 0.05], barge: { look: of('concrete', 0x8b7f72), high: 0.08 }, crest: of('pantile', 0xa77a64), spout: of('concrete', 0x77736a), seed: 9, walls: { front: stone(some(m, [window, door, low])), back: { worn: DARK_STONE, holes: [] }, left: { worn: DARK_STONE, holes: [] }, right: { worn: DARK_STONE, holes: [] } } });
  if (m.level > 1) for (const [a, b] of [[0, 3.56], [4.16, wide]]) m.box(B, a, b, 0.0, 0.03, 6.5, 6.8, of('render', 0x8e8a81), { under: true });
}

// The lawn: a table with its shade tied up, a cover of old boards, seats between the two buildings, pots by the porch and a bed banked up with stones.
function lawn(m) {
  const near = m.level > 2; if (m.level < 2) return;
  ringTable(m, F, 4.05, 5.6, 4.32, { r: 0.72, benches: 1.12 }); furledShade(m, F, 4.05, 5.6, 4.4, 2.62, of('render', 0xe3d6bf), { low: 0.42, full: 1.15 });
  const C = turnedAt(F, 5.45, 7.3, -0.22); for (let i = 0; i < 5; i++) m.box(C, -0.6, 0.6, -0.5 + i * 0.2, -0.305 + i * 0.2, 4.1, 4.3, of('boards', [0x8a8780, 0x7d7a73, 0x95928a][i % 3]), { back: true }); for (const u of [-0.5, 0.35]) m.box(C, u, u + 0.09, -0.52, 0.52, 4.3, 4.35, of('boards', 0x6f6b63), { back: true });
  for (const [u, o, turn] of [[0.55, 2.95, -0.7], [1.35, 2.25, -0.6]]) { slattedArmchair(m, F, u, o, 4.5, turn); box(m, turnedAt(F, u, o, turn), -0.2, 0.2, -0.16, -0.06, 4.95, 5.35, of('render', u < 1 ? 0x3d4a86 : 0x8f9aa8)); }
  const slab = (ring, look) => m.flat(F, ring, [0, 0, 1], look), PATH = of('concrete', 0x9b9488); slab([[8.82, 0, 4.62], [9.45, 0, 4.62], [9.4, 3.0, 4.5], [8.72, 3.1, 4.5]], PATH); slab([[-1.4, 0.3, 4.66], [3.2, 0.3, 4.6], [2.2, 2.4, 4.55], [1.3, 3.5, 4.52], [-1.4, 3.3, 4.6]], PATH); m.flat(F, [[6.05, 4.05, 4.43], [6.5, 4.15, 4.43], [6.55, 4.5, 4.43], [6.15, 4.4, 4.43]], [0, 0, 1], of('squared', 0xaaa496));
  roundPot(m, F, 5.68, 2.5, 4.42, { r: 0.15, high: 0.72, foot: 0.86, tones: [0xb5967a, 0xab8b70] }); boardedPlanter(m, F, 5.1, 2.95, 4.44, { l: 0.7, w: 0.28, h: 0.26, tones: [0x2e2f2d, 0x373835] }); for (const [u, o, k] of [[4.55, 2.98, 0.75], [4.2, 3.05, 0.7], [3.75, 3.0, 0.85]]) flowerpot(m, F, u, o, 4.45, k);
  const how = { tones: hexes([0xa49c8e, 0x928a7d, 0xb3ab9c, 0x857e73]), side: 1, shape: { square: 0.35, rough: 0.12, cut: 5, sides: near ? [12, 7] : undefined } };
  heapedWall(m, F, [[5.75, 1.9, 4.4, 4.8], [6.8, 2.25, 4.38, 4.85], [8.05, 3.0, 4.35, 4.8], [8.6, 2.3, 4.4, 4.72], [8.68, 0.5, 4.5, 4.75]], { ...how, wide: 0.36, size: 0.24, seed: 5 }); heapedWall(m, F, [[9.7, 1.1, 4.45, 4.66], [11.2, 1.25, 4.45, 4.66], [13.6, 1.3, 4.45, 4.68]], { ...how, wide: 0.26, size: 0.3, seed: 8 });
}

// The round shrubs of one leaf: the bright green one by the door, the one gone red at its tips between the two buildings.
function shrubs(m) {
  const green = [0x86b22e, 0x9cc63c, 0x6f9a26, 0xaed24e].map((c) => of('render', c)); leafMound(m, [...xz(F, 10.3, 0.78), 4.4], 0.62, 0.82, { looks: green, many: 1500, size: 0.045, inside: of('render', 0x3f5f1c), afar: [of('render', 0x7fa82e)], seed: 4 });
  const leaf = [0x3d5c2a, 0x4b6c32, 0x5a7a3a].map((c) => of('render', c)), red = [0xa23a3c, 0xb54a48, 0x8a2e34].map((c) => of('render', c)); leafMound(m, [...xz(F, -1.0, 1.3), 5.4], 1.25, 1.4, { looks: leaf, flowers: 0.42, flower: red, petal: 0.06, many: 420, size: 0.1, seed: 9 });
}

export const BRYHER_VERONICA = { 232451857: built(farmhouse, behind, porch, lawn, shrubs, (m) => grow(m, 'bryherveronica')), 232451871: built(outbuilding) };
