// Three small sheds on the slope between The Town and the shore, Bryher: the long boarded one dug into the bank (OpenStreetMap 232371574), the low flat-roofed one before its end (232451860) and the little stone house with an arched opening above them (232373367).
// From P147 (from the water to the east, 17 to 20 pixels to a metre: the long shed's gable with its green edge, the flat one's end, the stone gable and its roof) and P145 (over the beach from the south-west: the long shed's silver boards and its roof with the clear sheets), both about 2009, with the laser survey's roofs.
// L: the long shed's south wall, u from its west end, o out to the south. G: the stone house's ridge from its west end, o out to the south. T: the flat shed's east end, u from its south corner. Heights are metres over mean sea.
// Judged, as nothing shows them: the long shed's north wall and west end and where its door is (none is made), a clear sheet or more behind the pine in P145; the stone house's west end and long sides, and whether its arch, dark in the photograph, has a door; the flat shed's other walls. P147 puts the stone house about a metre further south than the survey does; it stands nearer to the survey's place.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, hexes, of } from '../kit/basics.js';
import { milkyStrip } from '../kit/roofs.js';
import { boardedBarn, gabledBlock, laidWall } from '../kit/walls.js';
import { archedBoards, roundArch } from '../kit/windows.js';

const turned = (x, z, a) => new Frame(x, z, Math.cos(a), Math.sin(a)), box = edged(0.008);
const L = turned(-2000.4, -5038.5, -0.2669), G = turned(-2022, -5044.75, 0.345), T = new Frame(-1974.7, -5041.9, 0.0588, -0.9983);

// The long shed: silver boards on end, a dark roof of old corrugated sheets, three clear sheets in its south slope three metres apart, green boards up its gable
const SILVER = of('boards', 0x8b8582), GREEN = gloss(0x3f5f50, 'green'), DARK = of('boards', 0x3a3935), SHEET = of('sheet', 0x4a5153), CLEAR = gloss(0x9aa5a8, 'grey', 130), FALL = 0.268, RIDGE = [-3.29, 12.3];
function long(m) {
  const fine = m.level > 1, side = (way) => ({ o: RIDGE[0] + way * 3.1, eave: [RIDGE[0] + way * 3.32, RIDGE[1] - FALL * 3.32] }), down = (d) => [RIDGE[0] + d, RIDGE[1] - FALL * d];
  boardedBarn(m, L, { u0: 0, u1: 12.5, ridge: RIDGE, front: side(1), back: side(-1), foot: 7.5, cover: { sheet: SHEET, lengths: [0.52], waves: { pitch: 0.146, deep: 0.032, vary: 0.14, hollow: 0.25 } }, tones: [0x8d8784, 0x7d7774, 0x9b9592, 0x86807a, 0x948e8c], look: SILVER, wide: 0.17, verge: GREEN, cap: SHEET, fascia: DARK, over: 0.14, seed: 41 });
  if (m.level > 0.5) for (const u of [0.5, 3.45, 6.4]) milkyStrip(m, L, { u0: u, u1: u + 1.08, top: down(0.22), foot: down(1.7), look: CLEAR, lift: fine ? 0.05 : 0.1 });
  if (fine) for (const [o, y] of [[-6.33, 11.3], [RIDGE[0], 12.0], [-0.25, 11.3]]) box(m, L, 12.5, 12.58, o - 0.06, o + 0.06, 7.6, y, SILVER); // the gable's posts
}

// The flat shed: boards laid level, a felted roof that falls a little to the south with a pale edge, its north half open over a half-high sheet of blue-grey metal
const LEVEL = { look: of('boards', 0x6a655d), boards: { level: true, look: of('boards', 0x6a655d), high: 0.19, vary: 0.2, thick: 0.022 } }, FELT = of('concrete', 0x5c5b57), PALE = of('boards', 0xa8a296), BLUE = of('sheet', 0x66788a), BLACK = of('render', 0x191817);
function flat(m) {
  const W = 5.1, D = 10.35, FOOT = 7.1, y = (u) => 9.86 + 0.07 * u, top = (a, b) => [[a, y(a) - 0.12], [b, y(b) - 0.12]], mouth = { u0: 3.1, u1: 4.95, y0: 7.55, y1: 9.85, style: null, sill: false, deep: 0.05 }, open = m.level > 0.5;
  laidWall(m, T, { u0: 0, u1: W, y0: FOOT, top: top(0, W) }, { ...LEVEL, holes: open ? [mouth] : [] }, 1, 3);
  laidWall(m, T.back(0, 0), { u0: -W, u1: 0, o: D, y0: FOOT, top: [[-W, y(W) - 0.12], [0, y(0) - 0.12]] }, LEVEL, -1, 5);
  for (const [u, way, n] of [[0, -1, 7], [W, 1, 9]]) { const g = T.across(u, 0, way), s = Math.sign(g.t[0] * T.n[0] + g.t[1] * T.n[1]); laidWall(m, g, { u0: Math.min(0, s * -D), u1: Math.max(0, s * -D), y0: FOOT, top: [[Math.min(0, s * -D), y(u) - 0.12], [Math.max(0, s * -D), y(u) - 0.12]] }, LEVEL, 1, n); }
  const [a, b, p, q] = [-0.14, W + 0.14, -D - 0.14, 0.18], R = [[a, q], [b, q], [b, p], [a, p]]; m.flat(T, R.map(([u, o]) => [u, o, y(u)]), [0, 0, 1], FELT); m.flat(T, R.map(([u, o]) => [u, o, y(u) - 0.13]), [0, 0, -1], DARK);
  R.forEach(([u, o], i) => { const [v, w] = R[(i + 1) % 4]; m.flat(T, [[u, o, y(u) - 0.13], [v, w, y(v) - 0.13], [v, w, y(v) + 0.01], [u, o, y(u) + 0.01]], [[0, 1, 0], [1, 0, 0], [0, -1, 0], [-1, 0, 0]][i], i ? DARK : PALE); });
  if (!open) return;
  m.box(T, mouth.u0 - 0.1, mouth.u1 + 0.1, -2.6, -2.5, FOOT, 10, BLACK); for (const u of [mouth.u0 - 0.1, mouth.u1 + 0.1]) m.box(T, u - 0.03, u + 0.03, -2.5, -0.06, FOOT, 9.95, BLACK); m.box(T, mouth.u0, mouth.u1, -2.5, -0.04, FOOT, 7.56, BLACK, { under: false });
  m.box(T, mouth.u0 + 0.03, mouth.u1 - 0.03, -0.12, -0.06, 7.58, 8.95, BLUE, { under: true, back: true }); if (m.level > 1) { for (const u of [mouth.u0 + 0.06, 4.02, mouth.u1 - 0.06]) m.box(T, u - 0.03, u + 0.03, -0.06, -0.02, 7.58, 8.95, DARK); for (const u of [mouth.u0, mouth.u1]) box(m, T, u - 0.06, u + 0.06, -0.06, 0.05, 7.4, 9.9, SILVER); }
}

// The stone house: pale grey rubble, old brown-grey slates, a ridge gone orange with lichen, thin dark boards up its gables and a low arch in the east one
const STONE = { worn: { tones: hexes([0x9b958b, 0x8c877f, 0xaaa499, 0x7f7a72, 0xa39a8a, 0xb0aaa0, 0x938b7c]), mortar: of('concrete', 0x6d665a), far: of('rubble', 0x97928a), high: [0.13, 0.28], long: [1.0, 2.2], slips: 0.6, joint: 0.022, out: 0.03, moss: 0.05, pale: 0.25, cell: 0.1 }, block: of('concrete', 0x9c968b) }, UNSEEN = { ...STONE, worn: { ...STONE.worn, cell: 0.3, high: [0.22, 0.38] } };
const COVER = of('slate', 0x514d49), SLATES = { slate: [0x55504d, 0x4d4948, 0x5d5753, 0x504c49], growth: [0x7d6a4a, 0x6f6a5c, 0x86724c], wide: 0.28, gauge: 0.2, vary: 0.05, grown: lichen({ ridge: 0.45, all: 0.1, seed: 6 }) }, CREST = of('concrete', 0x86654a), EDGE = of('boards', 0x45413b);
function stone(m) {
  const arch = roundArch({ c: 0, r: 0.98, foot: 11.75, spring: 13.0, rise: 0.62, steps: m.level > 2 ? 20 : 4 }), eave = (o) => [o, 15.5 - 0.77 * Math.abs(o)], open = m.level > 0.5, g = G.across(2.5, 0, 1);
  gabledBlock(m, G, { u0: -2.5, u1: 2.5, ridge: [0, 15.5], front: { o: 1.8, eave: eave(1.95) }, back: { o: -1.8, eave: eave(-1.95) }, foot: 11.4, cover: COVER, slates: SLATES, crest: CREST, over: [0.08, 0.1], barge: { look: EDGE, high: 0.09 }, spout: null, seed: 15, walls: { front: UNSEEN, back: UNSEEN, left: UNSEEN, right: { ...STONE, holes: open ? arch.holes : [] } } });
  if (m.level > 1) { const c = arch.arc(6), P = [[0.98, arch.foot], ...c, [-0.98, arch.foot]]; for (let i = 1; i < P.length; i++) { const [[a, y], [b, z]] = [P[i - 1], P[i]], r = Math.hypot(b - a, z - y); m.flat(g, [[a, 0, y], [a, -0.36, y], [b, -0.36, z], [b, 0, z]], [(y - z) / r, 0, (b - a) / r], STONE.worn.far); } m.flat(g, [[-0.98, 0, arch.foot], [0.98, 0, arch.foot], [0.98, -0.36, arch.foot], [-0.98, -0.36, arch.foot]], [0, 0, 1], STONE.worn.far); } // the wall's thickness round the arch
  if (open) archedBoards(m, g, arch, m.level > 1 ? -0.34 : 0.02, { n: 7, wood: [0x1f1c19, 0x24211d, 0x1b1917], seed: 3 });
}

export const BELOW_THE_TOWN = { 232371574: built(long), 232451860: built(flat), 232373367: built(stone) };
