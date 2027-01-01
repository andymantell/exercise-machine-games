// Sandy Lane, the low granite house joined to Just Home's left end at the head of Old Grimsby's beach, Tresco: a long range under blue slates, and a room of glass before it, under a roof that runs down from Just Home's wall.
// Read from P1293, P1279 and P1274, solved together with the laser survey (photo-tools/house). In Just Home's frame: u runs along its front (Sandy Lane lies at u below -4.3), o out to the beach. Metres over mean sea.
// The plants that stand on the land, the lane of sand and the ground: tools/scenery/own/sandylane.json.
// Judged, not seen: the back and the far left end (the survey gives their roof), the rooms. Left out: a pram and toys on the path, which were passing through.
import { ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { poleParasol, steamer, teakSet } from '../kit/furniture.js';
import { flags } from '../kit/ground.js';
import { growTall, palmTree, set } from '../kit/planting.js';
import { slatePitch } from '../kit/roofs.js';
import { gabledBlock, tracedWall, wallFlank } from '../kit/walls.js';
import { halfDoor, hungSash, lightPane, pairDoors } from '../kit/windows.js';
import { lineWall } from '../kit/yardwalls.js';

const AT = [-656.305, -5583.905, 0.6373, -0.7706], FOOT = 3.6, L = -17.85, R = -7.98, O = -4.27;
const WHITE = gloss(0xf1f0ec), BLACK = gloss(0x24262a, 'black'), BOARD = gloss(0x25282c, 'black'), SILL = of('slate', 0x6c7378), THICK = of('concrete', 0x9a8b76);
const MORTAR = of('concrete', 0xab9d88), STONE = { tones: hexes([0xb09f88, 0xa2937e, 0xbcad97, 0x978a78, 0xb5a28a, 0xc4b7a3, 0x9e958a]), far: of('coursed', 0xa89a85), mortar: MORTAR, high: [0.22, 0.44], long: [1.1, 2.3], slips: 0.35, joint: 0.02, out: 0.008, grow: 0.004, pale: 0.28, moss: 0.03, cell: 0.1, fit: true };
const COVER = of('slate', 0x35404b), SLATE = { slate: [0x2f3a46, 0x35404c, 0x2b3540, 0x3b4651], growth: [0x6f6a50, 0x7a7048, 0x666452, 0x847642], wide: 0.3, gauge: 0.21, vary: 0.12 }, CREST = of('concrete', 0x6f6a60), TILE = of('concrete', 0x8d7a66), LIME = of('slate', 0x6c7882);
const FLAGS = [0x9c8c7c, 0x8f8071, 0xa79887, 0x94877a].map((h) => of('concrete', h)), PINK = hexes([0xc4ad96, 0xb7a28c, 0xd0bda6, 0xab9a88, 0xd6c6b2, 0xbda894]);
const COPE = [0xa1937f, 0x948774, 0xac9e8a].map((h) => of('concrete', h));
const frame = () => new Frame(...AT), leafOf = (a, b) => lightPane(a, b, 4.47, 6.14, WHITE, { deep: 0.03, frame: 0.075 });
const EAVE = [3.03, 6.27], TOP = [0.36, 7.83]; // the glass room's roof, where it ends and where it meets Just Home's wall

function house(m) {
  const f = frame(), near = m.level > 2, fine = m.level > 1, low = (o) => TOP[1] - ((o - TOP[0]) * (TOP[1] - EAVE[1])) / (EAVE[0] - TOP[0]);
  gabledBlock(m, f, { u0: L, u1: R, ridge: [O, 8.17], front: { o: -1.44, eave: [-1.28, 6.2] }, back: { o: -6.98, eave: [-7.13, 6.22] }, foot: FOOT, cover: COVER, slates: { ...SLATE, grown: lichen({ ridge: 0.25, all: 0.04, long: 9.9, seed: 5 }) }, crest: CREST, over: [0.08, 0], barge: { look: of('concrete', 0x8f887c), high: 0.1 }, fascia: BOARD, seed: 11, walls: {
    front: { worn: STONE, holes: [pairDoors(-16.1, -14.7, 4.3, 6.04, WHITE, { ledge: THICK, deep: 0.1 }), hungSash(-12.97, -12.13, 5.05, 6.05, WHITE, { ledge: SILL, deep: 0.1 })] },
    back: { worn: STONE, holes: [hungSash(-16.2, -15.3, 5.0, 6.0, WHITE, { ledge: SILL }), hungSash(-13.0, -12.1, 5.0, 6.0, WHITE, { ledge: SILL }), halfDoor(-10.4, -9.5, 4.25, 6.05, WHITE)] }, left: { worn: STONE, holes: [hungSash(-4.75, -3.85, 5.0, 6.0, WHITE, { ledge: SILL })] }, right: { worn: STONE } } });
  // the glass room: its roof, a stub of ridge where Just Home's wall stops short of its end, and the slope behind that
  slatePitch(m, f, { u0: -9.06, u1: -4.28, top: TOP, foot: EAVE, kind: SLATE, grown: lichen({ ridge: 0.1, all: 0.04, long: 4.8, seed: 3 }), seed: 23, fascia: BOARD, high: 0.17, spout: BLACK }); slatePitch(m, f, { u0: -9.06, u1: -8.0, top: TOP, foot: [-1.95, 6.5], kind: SLATE, grown: () => 0.03, seed: 29, trough: false, high: 0.02 });
  if (near) ridge(m, f, -9.06, -8.0, TOP[0], TOP[1] + 0.04, 0.58, TILE, { r: 0.11, long: 0.45 }); else if (fine) m.box(f, -9.06, -8.0, TOP[0] - 0.11, TOP[0] + 0.11, TOP[1] - 0.02, TOP[1] + 0.07, TILE);
  wallFlank(m, f, -8.98, -1, { o0: -1.9, o1: 2.83, y0: FOOT, top: [[-1.9, 6.42], [TOP[0], TOP[1] - 0.1], [2.83, low(2.83) - 0.08]], worn: STONE, seed: 31 });
  // its pier of great worn stones, then white frames from there to Just Home's wing
  tracedWall(m, pier(f), { u0: -8.98, u1: -8.2, y0: FOOT, top: [[-8.98, 6.3], [-8.2, 6.3]] }, PIER, { tones: hexes([0xb5a793, 0xaa9b87, 0xbfb19d]), mortar: MORTAR, seed: 7, size: [0.3, 0.2] });
  const H = (a, b) => [lightPane(a + 0.01, b - 0.01, 4.5, 5.66, WHITE, { deep: 0.03, frame: 0.05 }), lightPane(a + 0.01, b - 0.01, 5.69, 6.14, WHITE, { deep: 0.015, frame: 0.05 })];
  m.wall(f, { u0: -8.2, u1: -4.3, o: 2.8, y0: FOOT, top: [[-8.2, 6.3], [-4.3, 6.3]], look: WHITE, holes: [...H(-8.2, -7.5), leafOf(-7.49, -6.86), leafOf(-6.85, -6.22), leafOf(-6.21, -5.58), lightPane(-5.56, -4.95, 4.47, 6.14, WHITE, { deep: 0.03, frame: 0.045 }), ...H(-4.94, -4.32)] });
  m.box(f, -9.0, -4.3, 2.84, 2.97, 6.1, 6.24, BOARD, { under: true }); if (!fine) return;
  // lime washed down the slates from the corner of the wall above, and from its foot
  const g = (u, o, h = 0.035) => [u, o, low(o) + h]; for (const [u, o, v, e, w] of [[-7.95, 0.5, -8.5, 2.7, 0.13], [-7.7, 0.45, -8.1, 2.0, 0.1], [-6.9, 0.45, -7.1, 1.3, 0.07], [-6.3, 0.42, -6.6, 1.6, 0.06], [-5.7, 0.42, -6.05, 1.5, 0.08], [-5.1, 0.42, -5.3, 1.2, 0.06]]) m.flat(f, [g(u - w * 0.6, o), g(u + w * 0.6, o), g(v + w, e), g(v - w, e)], [0, 0.5, 1], LIME);
  m.pipe(f, -9.02, -1.38, FOOT + 0.6, 6.1, BLACK);
}
const pier = (f) => { const c = f.at(0, 2.83, 0); return new Frame(c[0], c[2], ...f.t); };
const PIER = [[-8.97, -8.5, 5.8, 6.16, 0xb6a692], [-8.46, -8.21, 5.98, 6.18, 0xa9967e], [-8.44, -8.24, 5.84, 5.96, 0xb0a18c], [-8.74, -8.22, 5.42, 5.81, 0xa8927a], [-8.97, -8.78, 5.42, 5.74, 0xa88d6c], [-8.4, -8.24, 5.18, 5.36, 0x9a8f80], [-8.38, -8.24, 4.88, 5.16, 0xb5a794], [-8.56, -8.22, 4.5, 4.84, 0xa69682], [-8.97, -8.6, 4.5, 4.78, 0xb3a088]];

const LEVEL = 4.45, EDGE = 6.0;
function terrace(m) {
  const f = frame(), fine = m.level > 1;
  lineWall(m, f, [[-8.0, 2.9], [-8.0, EDGE - 0.2], [-3.9, EDGE - 0.2]], { foot: 2.95, top: [LEVEL + 0.03, LEVEL + 0.03], wide: 0.4, seed: 5, cap: COPE, capLong: [0.7, 1.3], lip: 0.05, how: { tones: PINK, look: of('coursed', 0xbba68f), mortar: of('concrete', 0xa39682), high: [0.14, 0.34], long: [0.2, 0.62], split: 0.4, rag: 0.04, joint: 0.008, swell: 0.02, rough: 0.014, vary: 0.22 } });
  m.flat(f, [[-8.1, 2.8, LEVEL - 0.03], [-4.0, 2.8, LEVEL - 0.03], [-4.0, EDGE - 0.3, LEVEL - 0.03], [-8.1, EDGE - 0.3, LEVEL - 0.03]], [0, 0, 1], FLAGS[1]);
  palmTree(m, f, { low: [-11.7, 4.3, 3.9], fork: [-12.5, 3.7, 6.6], r: fine ? 0.15 : 0.24, limb: fine ? 0.42 : 0.7, knee: 0.5, kind: 'crown', bark: of('rubble', 0x8c7d6c), heads: [[-14.4, 3.4, 9.1, 1.5], [-13.5, 4.1, 9.55, 1.55], [-12.9, 3.0, 9.4, 1.5], [-12.0, 3.7, 9.5, 1.55], [-11.3, 4.2, 8.8, 1.5], [-10.9, 3.2, 8.2, 1.4], [-12.5, 4.3, 8.2, 1.4], [-13.7, 2.8, 8.5, 1.3], [-12.1, 2.9, 8.8, 1.4]] });
  for (const [u, o, y, top] of [[-20, 4, 3.3, 9.0], [-18.2, 4.4, 3.5, 8.5], [-22, 3.8, 2.9, 9.4], [-16.9, 4.6, 3.9, 7.5], [-24.4, 3.5, 2.8, 9.7]]) if (fine) palmTree(m, f, { low: [u, o, y - 0.2], fork: [u + 0.15, o, y + (top - y) * 0.55], r: 0.085, kind: 'crown', bark: of('rubble', 0x8c7d6c), heads: [[u + 0.1, o + 0.1, top, 1.25], [u + 0.75, o - 0.3, top - 1.0, 1.1]] }); // the thicket of them beyond its end
  growTall(m, 'sandylane', true); if (!fine) return;
  poleParasol(m, f, -6.6, 4.3, LEVEL, { r: 1.55, top: 2.5, drop: 0.58, lip: 0.05, pole: of('boards', 0x5a3a2a), look: of('render', 0xe4dcc8) });
  flags(m, f, [[-7.85, 2.86], [-4.0, 2.86], [-4.0, EDGE - 0.4], [-7.85, EDGE - 0.4]], LEVEL, 4, FLAGS);
  teakSet(m, f, -7.3, -5.75, 3.95, 4.9, LEVEL, { side: 2, hex: 0x9a9182 });
  steamer(m, f, -4.7, 7.85, 3.17, -1.89); steamer(m, f, -3.95, 8.75, 3.17, -1.85); // on the sand between the wall and the clipped hedge (P1293; P1274 has chairs there)
  // hanging over the wall's face
  set(m, f, [['freshivy', -5.5, 6.05, 4.35, 0.5, 1], ['freshivy', -4.9, 6.08, 4.2, 0.65, 2], ['freshivy', -4.3, 6.08, 4.2, 0.7, 3], ['freshivy', -6.4, 6.02, 4.42, 0.3, 4], ['freshivy', -7.1, 6.02, 4.43, 0.25, 5], ['freshaeonium', -4.75, 5.3, LEVEL, 0.9, 1], ['freshaeonium', -4.35, 4.8, LEVEL, 1.0, 2], ['montbretia', -4.35, 5.3, LEVEL, 1.0, 3], ['greenaeonium', -4.9, 4.9, LEVEL, 0.7, 4]]);
}

export const SANDY_LANE = { 493959659: built(house, terrace) };
