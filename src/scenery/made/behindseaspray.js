// The white house behind Seaspray, Old Grimsby, Tresco (OpenStreetMap 232612053): a long two-storey house under brown concrete tiles, white towards its garden and the church, brown granite behind, with a flat-roofed storey built on along its whole front and a flat-roofed wing at its south-east end.
// Read from P1304 (its back roof over Seaspray's, the stack, the granite corner, the wing's wall and the blue covers on it), P1205, P1204 and P106 (the garden side, from 300 m and more, 4 to 7 pixels to a metre), the four cameras solved together with the laser survey. P86 and P99 show it too, no better.
// M: u along the front from its north-west end, o out to the garden. Metres over mean sea.
// Judged, for no photograph shows it: the north-west gable; the back wall below its eave, hidden by Seaspray; what the windows in the front bay are; the panes of every window; what the blue covers on the wing are. Left out: a blue thing with a white rail and a dark block in the garden by the north-west end (P106, P1205), which could not be made out.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { rolltiles } from '../kit.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { cabbagePalm, leafMound } from '../kit/planting.js';
import { hoopedCover, roofFreckles } from '../kit/roofs.js';
import { gabledBlock, laidBox } from '../kit/walls.js';
import { lightPane } from '../kit/windows.js';
import { hedgeArch } from '../kit/yardwalls.js';
import OWN from './own.gen.js';

export const BEHIND_SEASPRAY_FRAME = [-696.764, -5508.598, 0.57574, 0.81764];
const L = 15.9, BACK = -6.74, RIDGE = -3.33, TOP = 8.95, FOOT = 2.2, LOW = 5.61, OUT = 4.43, WING = 5.84;
const WHITE = gloss(0xeaebe8), LIME = of('render', 0xe9e9e5), CREAM = of('render', 0xd6cdbb), TILE = of('slate', 0x5f5249), DARK = of('concrete', 0x241f1c), COPING = of('concrete', 0x5d554c), FELT = of('concrete', 0x75645a), GREY_FELT = of('concrete', 0x8d8b88), LEAD = of('concrete', 0xb4b6b6);
const TONES = hexes([0x6b6059, 0x625750, 0x756962, 0x685c53, 0x70655e]), SPOTTED = hexes([0x827871, 0x8b8279, 0x7c7168]), FRONT = hexes([0x5f5149, 0x584a43, 0x65574f]);
const grown = lichen({ ridge: 0.1, all: 0.07, long: L, seed: 5 });
// double-roll tiles, twelve rows to a slope; the back is paler and freckled with lichen (P1304), the front plain brown (P106)
const tiles = (m, f, { u0, u1, top, foot, seed }) => { const back = foot[0] < top[0]; rolltiles(m, f, { u0, u1, mid: top[0], ridge: top[1] + 0.01, o: foot[0], y: foot[1] + 0.02, wide: 0.27, rolls: 2, courses: 12, high: 0.036, thick: 0.026, tones: back ? (j, i) => (Math.abs(Math.sin(i * 12.9 + j * 78.2) * 43758.5) % 1 < grown(i * 0.27, (11.5 - j) * 0.34) ? SPOTTED : TONES) : FRONT, far: TILE, vary: 0.4, worn: 0.24, dark: DARK, seed }); };
// dressed blocks of brown granite flush in their pointing, as at the corner P1304 shows
const GRANITE = { worn: { tones: hexes([0x8b7360, 0x7d6857, 0x957e69, 0x84705f, 0x9a8672, 0x776455, 0x8f7862]), mortar: of('concrete', 0x857767), far: of('coursed', 0x87725f), high: [0.26, 0.42], long: [0.5, 1.3], slips: 0.3, joint: 0.012, out: 0.008, grow: 0.006, moss: 0, pale: 0.1, cell: 0.08, fit: true } };
const pane = (u0, u1, y0, y1, split = [0.5], more) => lightPane(u0, u1, y0, y1, WHITE, { style: { split }, frame: 0.075, deep: 0.09, ...more });
const some = (m, list) => (m.level > 0.5 ? list : []);

function house(m) {
  const f = new Frame(...BEHIND_SEASPRAY_FRAME), near = m.level > 2, fine = m.level > 1, B = f.back(0, 0);
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [RIDGE, TOP], front: { o: 0, eave: [0.2, 6.76] }, back: { o: BACK, eave: [-6.96, 6.78] }, foot: FOOT, cover: TILE, lay: tiles, crest: of('concrete', 0xa98a4c), over: [0.07, 0.07], barge: { look: of('concrete', 0x8b8176), high: 0.1 }, fascia: WHITE, spout: WHITE, seed: 21, walls: {
    front: { look: LIME, holes: some(m, [pane(2.4, 3.35, 5.93, 6.46), pane(7.05, 8.05, 5.93, 6.46), pane(12.35, 13.25, 5.93, 6.46)]) },
    back: GRANITE, right: GRANITE, left: { look: LIME, holes: some(m, [pane(-3.9, -2.9, 5.0, 6.1)]) } } });
  roofFreckles(m, f, { u0: 0, u1: L, top: [RIDGE, TOP], foot: [-6.96, 6.78], many: 7, seed: 9 });
  // the white breast that stands on the front and goes up through the eave, and the stack at the south-east end
  laidStack(m, f, { u0: 4.8, u1: 5.7, o0: -0.7, o1: 0.03, y0: 5.6, y1: 8.9 }, { look: LIME }, { look: LIME, high: 0.06, over: 0.02 }, [], null, 31);
  const S = [15.42, 15.95, -3.8, -2.85]; laidStack(m, f, { u0: S[0], u1: S[1], o0: S[2], o1: S[3], y0: 8.1, y1: 9.72 }, { look: of('render', 0x77706a), stain: { marks: [0x5c5854, 0x8a837a, 0x69645f, 0x9c9486], much: 0.5, cell: 0.06, dash: 0.02 } }, { look: of('concrete', 0xb0a48e), high: 0.19, hip: 0.1, over: 0.14 }, [], null, 33);
  if (m.level < 1) m.box(f, S[0], S[1], S[2], S[3], 8.1, 9.85, { ...of('render', 0x77706a), whole: true }, { back: true });
  if (fine) for (const s of [0, 1]) { const o = s ? S[3] : S[2], y = TOP - 0.67 * Math.abs(o - RIDGE); m.box(f, S[0] - 0.05, S[1] + 0.03, o - 0.05, o + 0.05, y - 0.1, y + 0.16, LEAD, { back: true }); m.box(f, S[0] - 0.045, S[0] + 0.02, S[2], S[3], TOP - 0.35, TOP + 0.13, LEAD, { back: true }); }
  // the storey built on along the front under a flat brown roof, and its bay
  const plain = { look: LIME };
  laidBox(m, f, { u0: 1.73, u1: L, o0: -0.1, o1: OUT, y0: FOOT, top: LOW - 0.1, edge: WHITE, high: 0.15, lid: FELT, seed: 41, walls: { left: plain, front: { ...plain, holes: some(m, [pane(4.4, 5.6, 3.75, 4.75), pane(10.35, 10.85, 4.15, 4.7, []), pane(12.0, 12.62, 2.75, 4.78, [], { style: { split: [], grid: [1, 3] } }), pane(13.6, 15.5, 2.75, 4.8, [0.33, 0.66], { deep: 0.3, frame: 0.09 })]) } } });
  laidBox(m, f, { u0: 7.2, u1: 10.2, o0: OUT - 0.2, o1: 6.19, y0: FOOT, top: LOW - 0.11, edge: WHITE, high: 0.15, lid: FELT, seed: 43, walls: { left: plain, right: plain, front: { ...plain, holes: some(m, [pane(7.65, 8.55, 3.7, 4.8), pane(8.85, 9.75, 3.7, 4.8)]) } } });
  m.box(f, 15.34, 15.46, OUT, OUT + 0.11, FOOT, 6.0, { ...WHITE, whole: true }, { back: true });
  // the wing at the end: a dark coping round a grey roof, white to the garden and the playground, cream behind
  const E = 21.2, tall = [[-7.5, -6.5], [-6.1, -5.1], [-4.6, -3.6], [-3.1, -2.1]];
  laidBox(m, f, { u0: L - 0.05, u1: E, o0: -7.93, o1: 4.5, y0: FOOT, top: WING - 0.08, edge: COPING, high: 0.13, lid: GREY_FELT, seed: 51, walls: { left: { look: CREAM }, back: { look: CREAM }, front: { ...plain, holes: some(m, [pane(16.95, 17.6, 4.05, 4.95, []), pane(18.5, 19.1, 4.0, 4.95, [])]) }, right: { ...plain, holes: some(m, tall.map(([a, b]) => pane(a, b, 3.4, 5.55, [0.5], { frame: 0.1 }))) } } });
  m.box(f, 20.25, E + 0.06, 3.5, 4.58, WING - 0.35, 6.06, { ...LIME, whole: true }, { back: true });
  laidBox(m, f, { u0: E - 0.1, u1: 21.75, o0: 0.16, o1: 1.55, y0: FOOT, top: 4.95, edge: WHITE, high: 0.12, lid: of('concrete', 0xc9c4ba), seed: 53, walls: { front: { look: of('render', 0xd9c3b6) }, back: { look: of('render', 0xd9c3b6) }, right: { ...plain, holes: some(m, [{ u0: 0.4, u1: 1.3, y0: 2.7, y1: 4.7, style: 'door', leaf: 'boards', paint: WHITE, frame: WHITE, sill: false, step: false, straps: false, deep: 0.1 }]) } } });
  for (const o of [-6.3, -5.3]) hoopedCover(m, f, { u0: 16.0, u1: 17.05, o, y: WING, high: 0.33, wide: 0.92, look: gloss(0x2f4a6b, 'blue') });
  if (!fine) return;
  m.box(f, L, E + 0.02, -7.97, -7.9, WING - 0.42, WING - 0.14, of('render', 0xb9ae9b), { under: true, back: true }); // the darker band under the coping
  m.pipe(B, -15.6, -BACK + 0.03, FOOT, 6.6, WHITE); m.pipe(f, 0.2, 0.03, FOOT, 6.6, WHITE);
  if (near) for (const y of [3.4, 5.0]) { m.box(B, -15.68, -15.52, -BACK, -BACK + 0.11, y - 0.03, y + 0.03, WHITE, { under: true }); m.box(f, 0.12, 0.28, 0, 0.11, y - 0.03, y + 0.03, WHITE, { under: true }); }
}

// The garden: cabbage palms before the front, low shrubs along it, the white arch through the hedge. The hedge itself and its big shrubs are in tools/scenery/own/behindseaspray.json, read off the survey and P106.
const shades = (list) => list.map((h) => of('render', h)), SHRUB = shades([0x56692f, 0x667a3b, 0x485a28, 0x788a48]), DULL = shades([0x6c7143, 0x7b7f4e, 0x5b6138, 0x8a8a57]);
function garden(m) {
  const f = new Frame(...BEHIND_SEASPRAY_FRAME), g = 2.6;
  cabbagePalm(m, f, 12.2, 5.3, g, 5.0, [[12.0, 5.1, 6.75, 1.5], [12.7, 5.5, 6.35, 1.3], [11.6, 5.6, 6.3, 1.2]], 0.13, 'darkcrown'); cabbagePalm(m, f, 16.3, 5.6, g, 4.1, [[16.2, 5.6, 5.3, 1.3], [16.7, 5.8, 4.95, 1.1]], 0.11, 'darkcrown'); cabbagePalm(m, f, 18.1, 5.7, g, 3.7, [[18.1, 5.7, 4.7, 1.3]], 0.11, 'darkcrown');
  for (const [i, [, x, z, y, r, h]] of OWN.gardens['behindseaspray mounds'].entries()) leafMound(m, [x, z, y - 0.1], r, h, { looks: i % 3 ? SHRUB : DULL, many: 700, size: 0.075, loose: 1.4, crown: 0.7, seed: i + 1 });
  hedgeArch(m, f, { u0: 12.0, u1: 13.3, o0: 19.0, o1: 19.7, y: OWN.gardens['behindseaspray arch'][0][3] });
}

export const BEHIND_SEASPRAY = { 232612053: built(house, garden) };
