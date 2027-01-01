// The pair of houses under one long brown roof beside the hospital, St Mary's (OpenStreetMap 992580454, the half towards the road, and 232913845): P33 (2010) shows the gable on the road, the roof and its chimney over the hospital; the rest is from the laser survey.
// Built as P33 has it. The survey, some years later, shows flat-roofed dormers on both slopes, which P33 does not.
// u runs along the south-east side from the far end to the road, o out to the hospital. Heights are above mean sea level.
// Judged: every wall but the gable on the road above its hedge, so all windows and doors of the two long sides and the far gable.
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { downpipe } from '../kit/fittings.js';
import { squareStack } from '../kit/chimneys.js';
import { tileSlope } from '../kit/roofs.js';
import { gabledBlock } from '../kit/walls.js';

const T = [0.8543, -0.5198], APEX = [719.954, -365.2], L = 16.7, F = new Frame(APEX[0] - T[0] * L, APEX[1] - T[1] * L, ...T), MID = 8.1, FOOT = 26.9, TOP = 33.56, HALF = 3.98, EAVE = [4.28, 30.08];
const WHITE = of('render', 0xe9e8e2), UPVC = gloss(0xf1f2f0), BROWN = gloss(0x3a2c24, 'brown'), POT = of('pantile', 0xa4523a);
const ROOF = { far: 0x62523f, tones: [0x64533e, 0x5f4f3c, 0x685740, 0x5b4c3a], wide: 0.3, gauge: 0.34, high: 0.022, growth: { tones: [0x6f6b3a, 0x7d7541, 0x5f6136], grown: (u) => (u > L - 0.45 ? 0.75 : 0.02) } };
const pane = (u0, u1, y0, y1, split = [], vent = [], more = {}) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)), vent }, make: 'casement', paint: UPVC, frame: 0.065, deep: 0.1, ajar: false, sill: false, ledge: UPVC, ...more });
const door = (u0, leaf = 'half') => ({ u0, u1: u0 + 0.92, y0: 27.75, y1: 29.8, style: 'door', leaf, paint: UPVC, frame: UPVC, deep: 0.12, sill: false });
const half = (m, u0, u1, more) => gabledBlock(m, F, { u0, u1, ridge: [0, TOP], front: { o: HALF, eave: EAVE }, back: { o: -HALF, eave: [-EAVE[0], EAVE[1]] }, foot: FOOT, cover: of('slate', ROOF.far), lay: (k, f, { u0: a, u1: b, top, foot, seed }) => tileSlope(k, f, { left: () => a, right: () => b, top, foot, kind: ROOF, seed }), crest: of('concrete', 0x5f5140), spout: UPVC, fascia: UPVC, barge: { look: BROWN, high: 0.16 }, seed: 3, ...more });

function road(m) {
  const some = m.level > 0.5, l = (v) => (some ? v : []);
  half(m, MID, L, { over: [0, 0.16], walls: { ...(m.level > 1 ? {} : { left: { look: WHITE } }), front: { look: WHITE, holes: l([pane(9.3, 11.1, 28.6, 29.75, [10.2]), door(12.1), pane(13.8, 15.6, 28.6, 29.75, [14.7])]) }, back: { look: WHITE, holes: l([pane(9.4, 10.6, 28.7, 29.75, [10]), door(11.8), pane(13.9, 15.5, 28.6, 29.75, [14.7])]) },
    right: { look: WHITE, holes: l([pane(-0.85, 0.93, 31.12, 32.2, [0.53], [0, 0.72]), pane(-2.6, -0.8, 28.5, 29.7, [-1.7]), pane(1.0, 2.8, 28.5, 29.7, [1.9])]) } } });
  // the white chimney with its red pot, on the slope towards the hospital
  m.box(F, L - 8.95, L - 7.95, 0.35, 1.0, 32.2, 33.55, WHITE, { back: true }); if (some) m.box(F, L - 9.0, L - 7.9, 0.3, 1.05, 33.5, 33.6, WHITE, { under: true, back: true }); if (m.level > 1) { const [x, , z] = F.at(L - 8.45, 0.67, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.13, 33.58], [0.11, 33.92], [0.14, 33.94], [0.13, 34.0], [0.09, 34.0], [0.001, 33.8]], ...POT }); downpipe(m, F.back(0, 0), -L + 0.12, HALF, 27.3, 29.95, UPVC); downpipe(m, F, L - 0.14, HALF, 27.3, 29.95, UPVC); }
}
function town(m) {
  const some = m.level > 0.5, l = (v) => (some ? v : []);
  half(m, 0, MID, { over: [0.16, 0], seed: 8, walls: { ...(m.level > 1 ? {} : { right: { look: WHITE } }), front: { look: WHITE, holes: l([pane(1.2, 3.0, 28.6, 29.75, [2.1]), door(4.1), pane(5.5, 7.3, 28.6, 29.75, [6.4])]) }, back: { look: WHITE, holes: l([pane(1.3, 2.9, 28.6, 29.75, [2.1]), door(4.3), pane(6.0, 7.2, 28.7, 29.75, [6.6])]) },
    left: { look: WHITE, holes: l([pane(-0.9, 0.9, 31.1, 32.2, [0]), pane(-2.7, -0.9, 28.5, 29.7, [-1.8]), pane(0.9, 2.7, 28.5, 29.7, [1.8])]) } } });
  if (some) squareStack(m, F, 1.2, 0, 0.62, 33.0, 34.1, 0.62, WHITE, 1);
}
export const BY_HOSPITAL = { 992580454: built(road), 232913845: built(town) };
