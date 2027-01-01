// Sandy Lane Chalet, a low brown holiday house on its levelled plot among the pines above Middle Town, St Martin's (OpenStreetMap 233562834).
// Read from P722 (from the west, across the hedges, about 9 pixels to a metre) and P1007, with the laser survey of 2023. u runs east along its south side, o south. Metres over mean sea.
// Seen: the west gable of brown boards under grey bargeboards, the dark beam below it, the posts of orange-brown timber at its corners with pale panels between, the long south eave, the white flue just south of the ridge, and in P1007 that the roof is a dull grey-green.
// The survey has a gable at each end, so the brown slope P722 seems to show is that wall, not a hipped roof. Judged: everything below the hedge's top, the south, east and north walls.
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { gabledBlock } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const C = new Frame(2114.1, -6286.2, 0.942, -0.3357), BROWN = [0x7a655c, 0x735f56, 0x826c62, 0x6d5a52], BOARDS = of('boards', BROWN[0]), POST = gloss(0xa4683f, 'varnish', 170), DARK = gloss(0x2e2826, 'brown'), GREY = gloss(0x7b7c7c, 'grey', 160), ROOF = of('concrete', 0x73776c), PALE = gloss(0xcfc9ba), WHITE = gloss(0xe9e9e4);
const win = (u0, u1, y0, y1, split = [0.5]) => casement(u0, u1, y0, y1, { split }, { paint: PALE, frame: 0.07, deep: 0.08, sill: false }), door = (u0, u1, leaf = 'glazed') => ({ u0, u1, y0: 25.5, y1: 27.5, style: 'door', leaf, paint: PALE, frame: PALE, deep: 0.08, sill: false, step: false });
const T = 29.9, MID = -3.3, FALL = 0.57, y = (d) => T - FALL * d;
function chalet(m) {
  const fine = m.level > 1, some = (list) => (m.level > 0.5 ? list : []), wall = { boards: { level: true, tones: BROWN, look: BOARDS, wide: 0.16 }, look: BOARDS }, box = (...p) => m.box(C, ...p, { under: true, back: true });
  const west = [win(-5.75, -4.35, 26.25, 27.4), win(-4.0, -2.6, 25.55, 27.4), win(-2.25, -0.85, 26.25, 27.4)];
  gabledBlock(m, C, { u0: 0.15, u1: 9.2, ridge: [MID, T], front: { o: 0, eave: [0.45, y(3.75)] }, back: { o: -6.55, eave: [-7.0, y(3.7)] }, foot: 25.1, over: [0.32, 0.2], cover: ROOF, crest: GREY, spout: DARK, fascia: DARK, barge: { look: GREY, high: 0.17 }, seed: 3, walls: { front: { ...wall, holes: some([win(1.0, 2.2, 26.25, 27.45), door(3.2, 5.0, 'twin'), win(6.0, 7.2, 26.25, 27.45)]) }, back: { ...wall, holes: some([win(1.5, 2.3, 26.5, 27.4), win(4.4, 5.1, 26.7, 27.4, []), door(7.0, 7.9, 'half')]) }, left: { ...wall, holes: some(west) }, right: { ...wall, holes: some([win(-4.9, -3.7, 26.3, 27.4)]) } } });
  if (m.level > 0.5) { box(-0.02, 0.15, -6.55, 0, 27.5, 27.78, DARK); for (const o of [-6.55, -4.27, -2.52, -0.16]) box(-0.04, 0.15, o, o + 0.17, 25.3, 27.5, POST); } // the beam under the gable on its posts
  if (fine) for (const s of [-1, 1]) for (let d = 0.95; d < 3.6; d += 0.95) m.flat(C, [[-0.17, MID + s * d, y(d) + 0.012], [9.4, MID + s * d, y(d) + 0.012], [9.4, MID + s * (d + 0.06), y(d + 0.06) + 0.008], [-0.17, MID + s * (d + 0.06), y(d + 0.06) + 0.008]], [0, s * FALL, 1], { ...ROOF, color: ROOF.color.map((v) => v * 0.7) }); // laps of the felt
  if (m.level > 0.5) { const n = m.level > 2 ? 14 : 6, bar = (a, b, r, look) => m.mesh.bar(C.at(1.6, -2.55, a), C.at(1.6, -2.55, b), r, look, n); bar(29.2, 30.72, 0.075, WHITE); bar(29.4, 29.56, 0.16, GREY); if (fine) { bar(30.7, 30.74, 0.15, WHITE); bar(30.74, 30.8, 0.06, WHITE); } }
  box(-1.2, 9.6, 0, 1.3, 25.0, 25.47, of('concrete', 0x9a948a)); // the paved strip along the south side
}
export const SANDY_LANE_CHALET = { 233562834: built(chalet) };
