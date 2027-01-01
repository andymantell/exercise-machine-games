// The long white shed behind the red-tiled barn by the campsite, St Martin's (its roof and west side from P999, P726, P1054 and P739, its rooflights from P725, P764 and P992, size and lie from the laser survey): grey corrugated roof with pale blotches of lichen and three clear sheets let into each slope, white walls of upright
// boards, a white board under each eave. P1077, which is listed for it, shows the barn in front.
// Judged: the big doors in the north gable, where the track ends; no photograph shows either gable.
// F runs along the ridge from the south gable to the north one, o out to the west; heights are above mean sea level, the ground lies at 4.45 in the west and 4.9 in the east.
import { Frame, lin } from '../parts.js';
import { corrugated } from '../kit.js';
import { built, edged, gloss, of } from '../kit/basics.js';
import { boardedBarn } from '../kit/walls.js';

const SHEET = { ...of('concrete', 0x5d6264) }, CLEAR = gloss(0xc9d3d3, 'grey', 120), WHITE = gloss(0xe6e6e0), BOARDS = [0xd6d5d2, 0xc9c8c5, 0xdddcd9, 0xc2c1bd], LEAF = [0xdfe0da, 0xd2d3cc, 0xe3e3dd, 0xcdcec7], DARK = of('render', 0x2c2e2f);
const box = edged(0.006), L = 13.9, HALF = 3.72, OUT = 3.86, TOP = 9.85, EAVE = 8.39, FOOT = 4.2;
function shed(m) {
  const f = new Frame(2062.74, -6009.4, 0.1396 * -1, -0.9902), near = m.level > 2, fine = m.level > 1, slope = (o) => TOP - ((TOP - EAVE) * Math.abs(o)) / OUT;
  boardedBarn(m, f, { u0: 0, u1: L, ridge: [0, TOP], front: { o: HALF, eave: [OUT, EAVE] }, back: { o: -HALF, eave: [-OUT, EAVE] }, foot: FOOT, cover: { sheet: SHEET, waves: { vary: 0.14, grown: { color: lin(0xa9aba2), from: 0.9, all: 0.25 } } }, tones: BOARDS, look: of('boards', 0xdfe0da), wide: 0.2, verge: WHITE, cap: of('concrete', 0x62686c), over: 0.12, seed: 7 });
  // the clear sheets: [from, to] along the ridge and [from, to] down the slope, as shares of it
  const lights = (way, list, [a, b]) => { for (const c of list) { const u = L * (1 - c), P = (k) => way * OUT * k; if (near) corrugated(m, f, { u0: u - 0.75, u1: u + 0.75, o0: P(a), y0: slope(P(a)) + 0.03, o1: P(b), y1: slope(P(b)) + 0.03 }, CLEAR, { pitch: 0.15, deep: 0.028, seed: 3, vary: 0.04 }); else if (m.level > 0.5) m.flat(f, [[u - 0.75, P(a), slope(P(a)) + 0.05], [u + 0.75, P(a), slope(P(a)) + 0.05], [u + 0.75, P(b), slope(P(b)) + 0.05], [u - 0.75, P(b), slope(P(b)) + 0.05]], [0, way * 0.38, 1], CLEAR); } };
  lights(1, [0.22, 0.48, 0.76], [0.36, 0.62]); lights(-1, [0.2, 0.49, 0.77], [0.5, 0.88]);
  if (fine) for (const s of [1, -1]) box(m, f, 0, L, s * HALF + (s > 0 ? 0 : -0.03), s * HALF + (s > 0 ? 0.03 : 0), EAVE - 0.16, EAVE - 0.1, DARK);
  // the doors in the north gable, hung from a rail
  const g = f.across(L, 0, 1); if (m.level > 0.5) for (const [i, [a, b]] of [[-1.75, -0.01], [0.01, 1.75]].entries()) {
    const n = near ? 9 : 1; for (let k = 0; k < n; k++) m.box(g, a + ((b - a) * k) / n + (near ? 0.004 : 0), a + ((b - a) * (k + 1)) / n - (near ? 0.004 : 0), 0.03, 0.08, 4.55, 7.3, of('boards', LEAF[(k * 3 + i) % 4]), { under: true }); if (fine) { for (const y of [4.95, 6.0, 6.95]) box(m, g, a + 0.05, b - 0.05, 0.08, 0.105, y - 0.07, y + 0.07, of('boards', 0xd8d9d2)); }
  }
  if (fine) { box(m, g, -3.3, 3.3, 0.02, 0.12, 7.3, 7.42, gloss(0x8d9396, 'grey')); box(m, g, -0.1, -0.06, 0.1, 0.14, 5.7, 5.95, gloss(0x3a3d3f, 'black')); }
}

export const CAMPSITE_WHITE_SHED = { 233562838: built(shed) };
