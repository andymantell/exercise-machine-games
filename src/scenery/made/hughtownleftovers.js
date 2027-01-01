// Four small buildings on St Mary's that stood plain beside finished ones. What each photograph shows of them is little, and nothing is made up beyond what a wall needs.
// Y: the yard house behind the Strand (OpenStreetMap 233004432). P207 shows its grey roof and the dull pale gable towards the west, half behind a white chimney; its other walls and every opening are judged.
// T: the flat-roofed white house cut into the slope behind a taller white one (992434094). P109 shows the edge of its roof, its north wall and the one big dark window there; shrubs hide the rest of that wall, and its other sides are judged.
// K: the dark shed behind the green one on Porthmellon estate (992580414). P84 shows the slope towards the bay and its right-hand end; its doors are judged. The roof in P84 reaches about 4 m further north-west than the survey and the map have it, and ends 2 m sooner at the other end: an older shed, or one since altered; this is the later one.
// W: the little slated store at the end of Buzza Street's yards (941040851). P1152 shows its white west gable with white boards, the slates and the red ridge; a hedge hides its foot, and its door is judged.
// Roofs and where they stand are the laser survey's, less the 0.1 to 0.2 m it reads too high. Heights are above mean sea level; u runs along each front from the left, o out of it.
import { corrugated } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { boardedBarn, flatBlock, gabledBlock, pentBlock, railDoor } from '../kit/walls.js';
import { casement, halfDoor } from '../kit/windows.js';

const WHITE = gloss(0xeceeec), BLACK = gloss(0x26282a, 'black'), sheet = (hex) => of('sheet', hex);
const slated = (slate, growth, seed) => ({ cover: { ...of('slate', slate[0]), whole: true }, slates: { slate, growth, grown: lichen({ ridge: 0.3, all: 0.08, seed }), wide: 0.28, gauge: 0.2 }, seed });

// ---- Y: its ridge runs east to west; the front looks north
const Y = new Frame(735.45, -427.15, -0.998, 0.0627), DULL = of('render', 0xc2bab0);
function yardHouse(m) {
  const wall = { look: DULL, holes: [] }, pane = (u, w, y0, y1) => casement(u - w / 2, u + w / 2, y0, y1, { split: [0.5] });
  gabledBlock(m, Y, { u0: 0.1, u1: 6.1, ridge: [-3.95, 23.0], front: { o: -1.45, eave: [-1.27, 21.17] }, back: { o: -6.45, eave: [-6.63, 21.17] }, foot: 16.9, over: [0.1, 0.1], crest: of('concrete', 0x6d6962), spout: BLACK, ...slated([0x66686a, 0x707274, 0x5e6062, 0x787a7a], [0x6f6f6b, 0x696a68, 0x757470, 0x64655f], 5),
    walls: { front: { ...wall, holes: [halfDoor(3.9, 4.8, 18.0, 20.0, WHITE), pane(1.9, 1.1, 19.0, 20.1)] }, back: { ...wall, holes: [pane(3.1, 1.1, 19.0, 20.1)] }, left: wall, right: wall } });
}

// ---- T: corners in order, each wall's left end first as one looks at it; the first wall looks north
const LIME = of('render', 0xe3e4e1), FELTED = of('concrete', 0x8f9290);
function terraceRoom(m) {
  const common = { y0: 11.6, top: 16.78, look: LIME, sunk: 0.05, thick: 0.18, roof: FELTED, cope: WHITE }, pane = (u0, u1, y0, y1, split = [0.5]) => casement(u0, u1, y0, y1, { split });
  flatBlock(m, [[143.0, -619.3], [134.0, -620.7], [133.2, -615.4], [142.2, -614.0]], { ...common, walls: [{ holes: () => [pane(0.45, 2.1, 15.1, 16.35)] }, { holes: () => [pane(2.1, 3.3, 15.1, 16.1)] }, { holes: () => [] }, { holes: () => [] }] });
  flatBlock(m, [[137.0, -614.9], [136.4, -609.6], [140.4, -609.0], [141.2, -614.3]], { ...common, top: 16.8, walls: [{ holes: () => [] }, { holes: () => [] }, { holes: () => [] }, { none: true }] });
  flatBlock(m, [[140.9, -612.0], [141.8, -611.8], [142.2, -614.1], [141.2, -614.3]], { ...common, top: 16.76, walls: [{ holes: () => [] }, { holes: () => [] }, { none: true }, { none: true }] });
}

// ---- K: the front looks south-west, to the bay
const K = new Frame(878.3, -649.5, 0.6374, 0.7705), UMBER = sheet(0x5f5a58), COAL = sheet(0x45444a), BIG = { pitch: 0.2, deep: 0.035, hollow: 0.18 };
const clad = { look: COAL, sheets: { pitch: 0.2, deep: 0.035, streaks: 0.12 } }, lay = (look, seed) => (m, f, { u0, u1, rows: [a, b] }) => corrugated(m, f, { u0, u1, o0: a[0], y0: a[1], o1: b[0], y1: b[1] }, look, { ...BIG, seed });
function darkShed(m) {
  boardedBarn(m, K, { u0: 4.1, u1: 14.25, ridge: [-5.1, 9.0], front: { o: -0.5, eave: [-0.28, 7.95] }, back: { o: -9.75, eave: [-9.97, 7.92] }, foot: 1.6, cover: { sheet: UMBER, waves: BIG }, verge: COAL, cap: UMBER, over: 0.2, seed: 21, walls: { front: clad, back: clad, left: clad, right: clad } });
  railDoor(m, K, { u0: 7.4, u1: 11.2, y0: 2.45, y1: 5.9, o: -0.5, look: sheet(0x504f56), way: 0, seed: 4 });
  const low = { look: COAL }; pentBlock(m, K.across(4.1, 0, -1), { u0: -3.3, u1: -0.1, high: [0, 5.95], low: [2.9, 5.3], foot: 1.6, walls: { front: low, left: low, right: low }, over: [0.1, 0.1, 0, 0.12], lay: lay(UMBER, 6), cover: UMBER, verge: COAL, seed: 8 });
}

// ---- W: u from its west gable, the front looks south
const W = new Frame(461.9, -452.5, 1, 0), CHALK = of('render', 0xe6e5df);
function slatedStore(m) {
  const wall = { look: CHALK, holes: [] };
  gabledBlock(m, W, { u0: 0.05, u1: 5.35, ridge: [-1.75, 7.85], front: { o: -0.05, eave: [0.1, 6.55] }, back: { o: -3.45, eave: [-3.6, 6.55] }, foot: 4.0, over: [0.12, 0.05], barge: { look: WHITE, high: 0.17 }, crest: of('concrete', 0x7a503e), spout: BLACK, ...slated([0x5a626c, 0x636b75, 0x525a64, 0x6b737c], [0x74735f, 0x6c6c5c, 0x7d7a64, 0x66675a], 9),
    walls: { front: { look: CHALK, holes: [{ u0: 3.6, u1: 4.45, y0: 4.9, y1: 6.4, style: 'door', leaf: 'plank', paint: gloss(0xd8dad6), frame: WHITE, sill: false, step: false, deep: 0.08 }] }, back: wall, left: wall, right: wall } });
}

export const HUGH_TOWN_LEFTOVERS = { 233004432: built(yardHouse), 992434094: built(terraceRoom), 992580414: built(darkShed), 941040851: built(slatedStore) };
