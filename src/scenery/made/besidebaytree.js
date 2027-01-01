// The white house against Bay Tree Cottage, Old Town (OpenStreetMap 233134938): a tall house under slates with a lower one on its other end, and blocks built on behind.
// P1506 shows only the tall house's right-hand end: limewashed front, brown-grey slates, white gutter, and the gable of bare grey cement with its broad stack, all measured with Bay Tree Cottage's camera.
// Judged, as no photograph found shows the rest: every window and door. The heights, both ridges and the blocks behind are the laser survey's, the two-storey bay and the plan the map's.
// u runs along the front from the low house's far corner to the cottage, o out to the lane; heights are above mean sea level.
import { built, gloss, of } from '../kit/basics.js';
import { backBlock, evenWindows } from '../kit/walls.js';
import { pipe } from '../kit.js';
import { slatePitch } from '../kit/roofs.js';
import { Frame } from '../parts.js';

const F = new Frame(1411.6, -260.7, 0.70711, -0.70711), END = 19.59, MEET = 9.69, FOOT = 3.8, G = 4.55, BACK = -5.87; // MEET: where the tall house begins
const LIME = of('render', 0xdcdedc), CEMENT = of('concrete', 0x77797a), UPVC = gloss(0xf3f5f6), SILL = of('concrete', 0x8f9294), RIDGE = of('concrete', 0x6e6a63);
const OLD = { slate: [0x756d65, 0x7d746b, 0x6b645d, 0x827a72], growth: [0x8b8272, 0x93896f, 0x7c7566] };
const TALL = { mid: -2.74, top: 12.72, front: [0.2, 10.2], back: [-5.95, 9.58] }, LOW = { mid: -2.5, top: 10.4, front: [0.2, 8.2], back: [-5.95, 7.65] };
const win = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: UPVC, deep: 0.1, sill: false, ajar: false });
const door = (u0, u1) => ({ u0, u1, y0: G + 0.05, y1: 6.7, style: 'door', leaf: 'half', paint: UPVC, deep: 0.12, sill: false });
const BAY = [13.22, 16.76, 0.92];

function roofs(m) {
  for (const [R, u0, u1, seed] of [[LOW, -0.1, MEET, 3], [TALL, MEET - 0.06, END, 7]]) {
    slatePitch(m, F, { u0, u1, top: [R.mid, R.top], foot: R.front, kind: OLD, fascia: UPVC, spout: UPVC, seed }); slatePitch(m, F, { u0, u1, top: [R.mid, R.top], foot: R.back, kind: OLD, fascia: UPVC, spout: UPVC, seed: seed + 1, gauge: 0.25, wide: 0.32 });
    if (m.level > 1) m.mesh.bar(F.at(u0, R.mid, R.top + 0.03), F.at(u1, R.mid, R.top + 0.03), 0.09, RIDGE, 7);
  }
}
function walls(m) {
  const some = m.level > 0.5, list = (l) => (some ? l : []), rear = F.back(0, 0), sills = (f, o, l) => { if (some) for (const w of l) if (w.style !== 'door') m.box(f, w.u0 - 0.06, w.u1 + 0.06, o - 0.06, o + 0.05, w.y0 - 0.07, w.y0, SILL, { under: true }); };
  const low = [win(1.3, 2.2, 5.4, 6.6), door(4.2, 5.1), win(7.1, 8.0, 5.4, 6.6), win(1.3, 2.2, 7.0, 8.0), win(4.2, 5.1, 7.0, 8.0), win(7.1, 8.0, 7.0, 8.0)], tall = [door(10.9, 11.85), win(10.9, 11.85, 8.0, 9.45), win(17.6, 18.55, 5.4, 6.95), win(17.6, 18.55, 8.0, 9.45)];
  m.wall(F, { u0: 0, u1: MEET, y0: FOOT, top: [[0, 8.34], [MEET, 8.34]], look: LIME, holes: list(low) }); m.wall(F, { u0: MEET, u1: END, y0: FOOT, top: [[MEET, 10.35], [END, 10.35]], look: LIME, holes: list(tall) }); sills(F, 0, low); sills(F, 0, tall);
  m.wall(rear, { u0: -MEET, u1: 0, o: -BACK, y0: FOOT, top: [[-MEET, 7.65], [0, 7.65]], look: LIME }); const back = evenWindows(END - MEET, FOOT, 1.2, [1.7, 4.3]).map((w) => win(w.u0 - END, w.u1 - END, w.y0, w.y1)); m.wall(rear, { u0: -END, u1: -MEET, o: -BACK, y0: FOOT, top: [[-END, 9.6], [-MEET, 9.6]], look: LIME, holes: list(back) }); sills(rear, -BACK, back);
  // the ends: the low one's far gable, the tall one's over the low roof, and the cement gable over the cottage
  const S = (u) => F.across(u, 0, -1), T = F.across(END, 0, 1), line = (R) => [[BACK, R.back[1] + 0.06], [R.mid, R.top + 0.01], [0, R.front[1] + 0.17]];
  m.wall(S(0), { u0: BACK, u1: 0, y0: FOOT, top: line(LOW), look: LIME }); m.wall(S(MEET), { u0: BACK, u1: 0, y0: 7.4, top: line(TALL), look: LIME }); m.wall(T, { u0: 0, u1: -BACK, y0: FOOT, top: line(TALL).map(([o, y]) => [-o, y]).reverse(), look: CEMENT });
  // the bay, up to the eaves
  const [a, b, d] = BAY, plan = [[a, 0], [a + d, d], [b - d, d], [b, 0]], at = (p) => { const [x, , z] = F.at(...p, 0); return [x, z]; };
  for (let k = 1; k < 4; k++) { const [x, z] = at(plan[k - 1]), [p, q] = at(plan[k]), g = new Frame(x, z, p - x, q - z), L = Math.hypot(p - x, q - z), w = k === 2 ? 1.3 : 0.8, holes = [win(L / 2 - w / 2, L / 2 + w / 2, 5.4, 6.95), win(L / 2 - w / 2, L / 2 + w / 2, 8.0, 9.45)]; m.wall(g, { u0: 0, u1: L, y0: FOOT, top: [[0, 10.08], [L, 10.08]], look: LIME, holes: list(holes) }); sills(g, 0, holes); if (some) m.box(g, -0.05, L + 0.05, 0, 0.07, 10.0, 10.14, UPVC, { under: true }); }
  m.flat(F, plan.map(([u, o]) => [u, o, 10.14]), [0, 0, 1], of('concrete', 0x66707c));
}
function behind(m) {
  const some = m.level > 0.5, list = (l) => (some ? l : []);
  backBlock(m, F, 4.42, MEET, -10.96, BACK, 9.2, 9.35, LIME, { foot: FOOT, holes: list([win(5.2, 6.2, 5.4, 6.6), win(7.6, 8.6, 5.4, 6.6), win(5.2, 6.2, 7.7, 8.8), win(7.6, 8.6, 7.7, 8.8)]) });
  backBlock(m, F, 0.35, 4.42, -9.97, BACK, 6.65, 6.75, LIME, { foot: FOOT, holes: list([win(1.8, 2.8, 5.1, 6.1)]) });
  // the broad stack on the cement gable, and the one the survey finds on the block behind
  m.box(F, END - 0.62, END + 0.014, -2.87, -1.19, 11.0, 13.45, CEMENT, { back: true }); if (some) m.box(F, END - 0.68, END + 0.08, -2.93, -1.13, 13.45, 13.57, CEMENT, { back: true, under: true }); m.chimney(F, { u: 4.85, o: -9.6, y0: 9.1, y1: 10.5, l: 0.6, w: 0.6, look: LIME, pots: 1 });
  if (m.level > 1) pipe(m, F, 9.5, 0, G, 8.1, UPVC, 0.15);
}
export const BESIDE_BAY_TREE = { 233134938: built(walls, roofs, behind) };
