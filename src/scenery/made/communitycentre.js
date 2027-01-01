// Tresco's Community Centre, by the playing field above Old Grimsby: a tall hall under a steep slated roof, its front slope running on down over a long low range with a veranda let into it, smooth buff render, and at each gable of the hall a square vent stack under a broad flat slab.
// Read from P1582 (from the south-west, its camera solved to 0.6 px with the laser survey), P1584 and P106 (from the air). C: u along the front from its west end, o out to the field. Metres over mean sea. The playground beside it: communityplayground.js.
// Judged, not seen close to: the back, the east end, the low store by it (the survey alone), what lies behind the glass (something red stands at one of the lights).
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { edgedFelt, raisedLights, roofCowl, slatePitch } from '../kit/roofs.js';
import { gabledBlock, laidFlank, laidWall, wallRear } from '../kit/walls.js';
import { framedScreen } from '../kit/windows.js';
import { corrugated, ridge } from '../kit.js';
import { communityPlayground } from './communityplayground.js';

export const CENTRE_FRAME = [-659.26, -5472.27, 0.7188, 0.6953];
const FOOT = 2.55, FLOOR = 2.95, L = 29.16, BACK = -9.65, R = -4.67, TOP = 7.72, EAVE = 5.2; // the low range
const A = 7.8, B = 25.88, KINK = [-6.2, 8.41], HIGH = [-10.58, 12.58], REAR = [-15.47, 8.0]; // the hall behind it
const V0 = 9, V1 = 24.6, DEEP = -1.25; // the veranda
const BUFF = { look: of('render', 0xb7a893) }, BLUE = gloss(0x7d99a8, 'blue'), PALE_BLUE = gloss(0xa9c9dc, 'blue'), WHITE = gloss(0xeef0ef), BLACK = gloss(0x2b2d2f, 'black'), FASCIA = gloss(0x3a3a38, 'black'), LEDGE = of('slate', 0x6f7577), PATCH = of('concrete', 0xa8a092), CAP = of('concrete', 0x9a8f76), LEAD = of('render', 0xb4babb);
const SLATES = { slate: [0x848e92, 0x899397, 0x808a8e, 0x8d979a], growth: [0x979b93, 0x9fa298], wide: 0.3, gauge: 0.22, thick: 0.007, vary: 0.05, grown: () => 0.02 }, COVER = of('slate', 0x869094);

function house(m) {
  const f = new Frame(...CENTRE_FRAME), near = m.level > 2, fine = m.level > 1, blue = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'one', paint: BLUE, frame: 0.1, deep: 0.1, ledge: LEDGE, curtains: false });
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [R, TOP], front: { o: 0, eave: [0.14, EAVE] }, back: { o: BACK, eave: [BACK - 0.14, 5.28] }, foot: FOOT, cover: COVER, slates: SLATES, over: [0.07, 0.07], barge: { look: FASCIA, high: 0.07 }, spout: BLACK, seed: 5, walls: {
    back: { ...BUFF }, right: { ...BUFF, lines: [5.15], drip: LEAD }, left: { ...BUFF, lines: [5.15], drip: LEAD, holes: [blue(-5.85, -5.05, 4.3, 5.05), blue(-4.45, -3.65, 4.3, 5.05), { u0: -4.95, u1: -4.35, y0: 6.35, y1: 6.95, style: null }] } } });
  // the front: two flush ends, the veranda between them behind white posts
  const head = EAVE - 0.06, face = (u0, u1, holes, seed) => laidWall(m, f, { u0, u1, y0: FOOT, top: [[u0, head], [u1, head]] }, { ...BUFF, holes }, 1, seed);
  face(0, V0, [{ u0: 3.55, u1: 3.95, y0: 3.75, y1: 4.3, style: 'one', paint: BLUE, frame: 0.08, deep: 0.08, ledge: LEDGE, curtains: false }, { u0: 6.95, u1: 7.7, y0: 3.75, y1: 4.65, style: 'one', paint: WHITE, frame: 0.08, deep: 0.1, ledge: LEDGE, curtains: false }], 11); face(V1, L, [{ u0: 26.1, u1: 27.8, y0: FLOOR, y1: 4.85, style: 'door', leaf: 'boards', paint: WHITE, straps: false, sill: false, deep: 0.06 }], 13);
  laidWall(m, f, { u0: V0, u1: V1, o: DEEP, y0: FOOT, top: [[V0, head], [V1, head]] }, { ...BUFF, holes: SCREENS.map(([u0, u1, y0]) => ({ u0, u1, y0: y0 ?? FLOOR, y1: 4.92, style: null })) }, 1, 17);
  laidFlank(m, f, V0, 1, { o0: DEEP, o1: 0, y0: FOOT, top: head }, BUFF, 19); laidFlank(m, f, V1, -1, { o0: DEEP, o1: 0, y0: FOOT, top: head }, BUFF, 23);
  m.box(f, V0, V1, DEEP, 0.12, FOOT, FLOOR, of('concrete', 0xa49e92)); m.box(f, V0, V1, -0.09, 0.04, 4.93, head, FASCIA, { under: true, back: true }); m.flat(f, [[V0, DEEP, 4.97], [V1, DEEP, 4.97], [V1, 0, 4.97], [V0, 0, 4.97]], [0, 0, -1], of('boards', 0xc9c2b4));
  for (const [i, [u0, u1, y0, posts, low, doors]] of SCREENS.entries()) framedScreen(m, f, DEEP - 0.04, { u0, u1, y0: y0 ?? FLOOR, y1: 4.92, posts, low, doors, look: BLUE, panel: PALE_BLUE, seed: 3 + i * 11 });
  if (m.level >= 1) for (const u of [12.35, 16.4, 20.7]) m.mesh.bar(f.at(u, -0.04, FLOOR - 0.05), f.at(u, -0.04, 4.95), 0.065, { ...WHITE, whole: true }, near ? 14 : 6);
  hall(m, f);
  if (fine) { // the patch of smoother cement round the small window, pipes from the gutter, the louvres of the gable's vent
    for (const [a, b, c, d] of [[3.38, 3.53, 3.66, 4.72], [3.97, 4.1, 3.66, 4.72], [3.53, 3.97, 4.32, 4.72]]) m.box(f, a, b, 0, 0.012, c, d, PATCH, { under: true });
    for (const u of [8.3, 24.95, 25.45]) m.pipe(f, u, 0.03, FOOT, EAVE - 0.1, BLACK); m.pipe(f, 0.12, BACK - 0.03, FOOT, 5.2, BLACK);
    const g = f.across(0, 0, -1), s = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0]) || 1; louvres(m, g, Math.min(s * -4.95, s * -4.35), Math.max(s * -4.95, s * -4.35), 6.35, 6.95, 5);
    raisedLights(m, f, { at: [[15.35, 16.45]], top: [-5.65, 8.13], foot: [-4.45, 7.52], up: 0.15, look: of('boards', 0x8b6f5c), glass: gloss(0x3d4448, 'grey') }); roofCowl(m, f, 7.0, -5.9, 7.05, { high: 0.45, r: 0.07, look: gloss(0x8c9296, 'grey', 140) });
  } else if (m.level >= 1) m.box(f.across(0, 0, -1), 4.35, 4.95, 0, 0.02, 6.35, 6.95, BLACK);
  // the low store against the hall's east gable
  const S = { ...BUFF }; laidWall(m, f.back(0, 0), { u0: -L, u1: -B, o: 13, y0: FOOT, top: [[-L, 5.0], [-B, 5.0]] }, S, -1, 41); laidFlank(m, f, L, 1, { o0: -13, o1: BACK, y0: FOOT, top: 5.0 }, S, 43); edgedFelt(m, f, { u0: B, u1: L, o0: -13, o1: BACK, y: 5.1 });
}

// What is glazed behind the veranda: [u0, u1, its foot if not the floor, posts between its lights, the height of the flat panel under each, which of them open].
const SCREENS = [[9.7, 12.0, null, [[10.72, 10.78], [11.55, 11.68]], [0.25, 0.25, 0.25], [0, 1]], [12.95, 14.15, 3.75, [], [0]], [14.2, 16.15, null, [[15.0, 15.06], [15.72, 15.84]], [0.25, 0.25, 0.25], [0, 1]], [17.1, 20.2, null, [[17.9, 17.96], [18.55, 18.61], [19.2, 19.26], [19.86, 19.96]], [0.5, 0.5, 0.5, 0.5, 0.5], []], [21.4, 24.3, null, [[22.15, 22.21], [22.85, 22.91], [23.5, 23.56], [24.02, 24.1]], [0.5, 0.5, 0.25, 0.25, 0.25], [2, 3]]];

// The hall: two gables, a steep roof each way, a pale strip of lead where its front slope eases into the range's, the two stacks.
function hall(m, f) {
  const fine = m.level > 1, line = [[REAR[0], REAR[1] - 0.07], [HIGH[0], HIGH[1] - 0.07], [KINK[0], KINK[1] - 0.07], [R, TOP - 0.07]];
  for (const [u, way, seed] of [[A, -1, 29], [B, 1, 31]]) laidFlank(m, f, u, way, { o0: REAR[0], o1: R, y0: FOOT, top: line }, { ...BUFF, lines: way < 0 ? [7.9] : [], drip: LEAD }, seed);
  wallRear(m, f, { u0: A, u1: B, o: REAR[0], y0: FOOT, top: [[A, REAR[1] - 0.05], [B, REAR[1] - 0.05]], ...BUFF, seed: 37 });
  const slope = (top, foot, seed, more) => slatePitch(m, f, { u0: A - 0.06, u1: B + 0.06, top, foot, kind: { ...SLATES, grown: undefined }, grown: SLATES.grown, wide: SLATES.wide, gauge: SLATES.gauge, fascia: FASCIA, high: 0.1, spout: BLACK, seed, ...more });
  slope(HIGH, KINK, 7, { trough: false }); slope(KINK, [R + 0.32, TOP - 0.12], 9, { trough: false, high: -0.02, fascia: COVER }); slope(HIGH, [REAR[0] - 0.14, REAR[1] - 0.12], 13);
  if (fine) { for (const [[a, b], [c, d]] of [[[KINK[0] - 0.13, KINK[1] + 0.124], KINK], [KINK, [KINK[0] + 0.13, KINK[1] - 0.059]]]) m.flat(f, [[A, a, b + 0.045], [B, a, b + 0.045], [B, c, d + 0.05], [A, c, d + 0.05]], [0, 0.6, 1], LEAD); ridge(m, f, A + 0.8, B - 0.85, HIGH[0], HIGH[1] + 0.03, 0.95, of('concrete', 0x6e6a5f), { r: 0.12, long: 0.45 }); }
  for (const [a, b] of [[7.72, 8.6], [25.0, 25.96]]) stack(m, f, a, b);
}

// A square stack that stands out a little from the gable all the way down, open on two sides under a slab that stands far over it.
function stack(m, f, a, b) {
  const o0 = -11.15, o1 = -10.05, west = a < 10; m.box(f, a, b, o0, o1, 11.2, 13.02, BUFF.look, { back: true }); if (west) m.box(f, a, A + 0.1, o0, o1, FOOT, 11.3, BUFF.look, { back: true }); else m.box(f, B - 0.1, b, o0, o1, FOOT, 11.3, BUFF.look, { back: true });
  m.box(f, a - 0.31, b + 0.31, o0 - 0.31, o1 + 0.31, 13.02, 13.15, { ...CAP, whole: true }, { under: true, back: true }); if (m.level < 2) return;
  louvres(m, f, a + 0.14, b - 0.14, 12.5, 12.98, 4, o1); const g = f.back(0, 0); louvres(m, g, -b + 0.14, -a - 0.14, 12.5, 12.98, 4, -o0);
}

const GLOOM = of('render', 0x17181a), SLAT = gloss(0x4a4b4a, 'black');
// Dark slats across an opening.
function louvres(m, g, a, b, y0, y1, n, o = 0) { m.flat(g, [[a, o + 0.006, y0], [b, o + 0.006, y0], [b, o + 0.006, y1], [a, o + 0.006, y1]], [0, 1, 0], GLOOM); if (m.level > 2) for (let i = 0; i < n; i++) { const y = y0 + ((y1 - y0) * (i + 0.35)) / n; m.flat(g, [[a, o + 0.035, y - 0.03], [b, o + 0.035, y - 0.03], [b, o + 0.008, y + 0.045], [a, o + 0.008, y + 0.045]], [0, 0.8, 0.6], SLAT); } }

// The dark boarded shed up the slope behind, its gable at P1582's left edge. Judged: its far sides, and how wide its opening is.
const TARRED = { boards: { tones: [0x5d4942, 0x58443e, 0x614d46, 0x523f39], look: of('boards', 0x594640), wide: 0.14, vary: 0.1 }, look: of('boards', 0x594640) }, SHEET = of('concrete', 0xb3a99c), TRIM = of('boards', 0x6a4a3a);
function shed(m) {
  const f = new Frame(-638.5, -5483.29, 4.4, -4.3), W = 3.95, far = 6.15; // u from its gable, o across it
  gabledBlock(m, f, { u0: 0, u1: far, ridge: [W / 2, 7.82], front: { o: W, eave: [W + 0.2, 6.65] }, back: { o: 0, eave: [-0.2, 6.65] }, foot: 3.7, cover: SHEET, lay: (m, f, { u0, u1, top, foot, seed }) => corrugated(m, f, { u0, u1, o0: top[0], y0: top[1], o1: foot[0], y1: foot[1] }, SHEET, { pitch: 0.146, deep: 0.03, seed, vary: 0.2 }), crest: of('concrete', 0x8f7d70), over: [0.22, 0.22], barge: { look: TRIM, high: 0.16 }, spout: gloss(0xa9adae, 'grey'), seed: 51, walls: {
    left: TARRED, right: TARRED, front: TARRED, back: { ...TARRED, holes: [{ u0: 0.5, u1: 3.1, y0: 4.1, y1: 6.25, style: null }] } } });
  m.flat(f.back(0, 0), [[-3.2, -0.5, 4.0], [-0.4, -0.5, 4.0], [-0.4, -0.5, 6.35], [-3.2, -0.5, 6.35]], [0, 1, 0], GLOOM); if (m.level > 1) m.pipe(f.back(0, 0), -0.12, 0.03, 3.9, 6.5, gloss(0xa9adae, 'grey'));
}

export const COMMUNITY_CENTRE = { 232614636: built(house, communityPlayground), 232614639: built(shed) };
