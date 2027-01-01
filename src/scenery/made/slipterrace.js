// The rendered houses of the Flying Boat slip at New Grimsby, Tresco: the two terraces north of it (Flora and Sophie, cream; Gem and Sunbeam, yellow), Endeavour at the south end, and the
// long timber clubhouse behind Colossus. All stand in flyingboat.js's frame F, on places solved with slipcottages.js's: photos and laser survey together.
// Read from P1210 (from the air, the terraces' backs and the clubhouse's roof), P1563 (from the air, the fronts of all), P1331 (Endeavour's back). Heights are metres over mean sea.
// The four fronts of the terraces and all before them are in slipfronts.js.
// Judged: the terraces' ends but for one window, Endeavour's south side but for the little roof there, all rooms.
import { plant } from '../garden.js';
import { Frame } from '../parts.js';
import { frameOf } from './slipcottages.js';
import { yardBehind } from './slipground.js';
import { SLIP_GARDENS, slipFront } from './slipfronts.js';
import { built as by, gloss, of } from '../kit/basics.js';
import { stainedStack } from '../kit/chimneys.js';
import { gabledWing as wing, tonedBoards as boarded } from '../kit/walls.js';
import { lichenSlate as slates, leanRoof as lean, roofVents as vents } from '../kit/roofs.js';
import { thinRails as rails } from '../kit/metal.js';
import { flagpole, stayedFlue } from '../kit/fittings.js';
// Moved to the kit on 2027-01-01; still to be had here for work begun before that. Take them from the kit.
export { gabledWing as wing } from '../kit/walls.js';
export { thinRails as rails } from '../kit/metal.js';

const BLUE = gloss(0xa6c9da), DEEP = gloss(0x2f78b8), NAVY = gloss(0x1f2b44), BLACK = gloss(0x232427), LEAD = of('render', 0x8f969c), TERRACOTTA = of('render', 0xb05f3c), DARK = of('concrete', 0x2b2420), GREYED = of('boards', 0x8f8674), OAK = of('boards', 0xb29c7c);
const BROWN = gloss(0x5a3a26), WEATHERED = 0x68594d;
const OLD = slates(0x6d7778, 0x77744f, 0.2), CLEAN = slates(0x666a6e, 0x77715c, 0.4);
const casement = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [0.5], grid: [1, 2] }, make: 'casement', paint: BLUE, deep: 0.1, sill: false, ajar: false, ...more }), single = (u0, u1, y0, y1, more) => casement(u0, u1, y0, y1, { style: { split: [], grid: [1, 2] }, ...more });
const french = (u0, u1, y0, y1, leaves = 2, more) => ({ u0, u1, y0, y1, style: 'door', leaf: 'glazed', leaves, paint: BLUE, frame: BLUE, sill: false, deep: 0.1, step: false, ...more });
export const turn = (h, more) => ({ ...h, u0: -h.u1, u1: -h.u0, ...more }); // a hole read from left to right in front, on a face seen from behind

const post = (m, f, s, d, y0, y1, look = BLUE) => m.box(f, s - 0.055, s + 0.055, -d - 0.055, -d + 0.055, y0, y1, look, { back: true });

// The two terraces. s runs along the front from its north corner, d back from it. Each is drawn as two houses, the join at `mid`.
const YELLOW = of('render', 0xd9b679), SHADED = of('render', 0xcdab7c), CREAM = of('render', 0xdccfbd), BUTTER = of('render', 0xdcb980), PINK = of('render', 0xcdb8a2), LICHEN = of('render', 0xa8965a);
// ends: where the two end walls stand; fronts: where each house's own measures begin along s, up: how much higher than the yellow ones they stand (slipfronts.js); stacks: the chimneys' middles.
const B = { at: [-35.867, -17.282], th: -0.244, L: 13.2, D: 8.2, R: 13.58, E: 10.61, mid: 6.62, look: CREAM, back: PINK, ends: [-0.15, 13.43], fronts: [-0.1, 6.64], up: 0.07, stacks: [0.28, 12.96] };
const A = { at: [-23.473, -23.682], th: -0.256, L: 13.6, D: 8.7, R: 13.46, E: 10.55, mid: 6.5, look: YELLOW, back: YELLOW, ends: [-0.3, 13.26], fronts: [-0.242, 6.458], up: 0, stacks: [0.1, 12.74] };

function terrace(m, T, i) {
  const { D, R, E, mid, look } = T, f = frameOf(T), [s0, s1] = i ? [mid, T.ends[1]] : [T.ends[0], mid], c = D / 2, k = (R - E) / (c - 0.2), fine = m.level > 1, FOOT = 4.7, W0 = 0.2, W1 = D - 0.2, Z = f.back(0, -W1);
  slipFront(m, f, T.fronts[i], { s0, s1, foot: FOOT, eave: E, cream: T === B, pipe: [6.5, 6.43][i], up: T.up, lamp: T === B ? [] : i ? [[6.22, 7.86]] : [[6.36, 7.6]] }); if (m.level > 0) SLIP_GARDENS[T === B ? (i ? 'sophie' : 'flora') : i ? 'sunbeam' : 'gem'](m, f);
  { const G = i ? f.across(s1, 0, 1) : f.across(s0, 0, -1), p = i ? (d) => d : (d) => -d, line = [[p(W0), E], [p(c), R - 0.05], [p(W1), E]].sort((a, b) => a[0] - b[0]); m.wall(G, { u0: line[0][0], u1: line[2][0], y0: FOOT, top: line, look: i ? look : T.back, holes: i || T !== B ? [] : [turn(single(5.62, 6.2, 8.55, 9.85))] }); }
  // the back, with its windows; the wings hide the rest of it
  const rear = T === B ? (i ? [casement(11.35, 12.25, 8.95, 10.1)] : []) : (i ? [single(7.9, 8.5, 8.7, 10.0), single(9.3, 9.95, 8.95, 10.0)] : [casement(1.1, 2.0, 8.6, 10.0)]); m.wall(Z, { u0: -s1, u1: -s0, y0: FOOT, top: [[-s1, E], [-s0, E]], look: T.back, holes: rear.map((h) => turn(h)) });
  m.roof(f, { u0: s0 - (i ? 0 : 0.06), u1: s1 + (i ? 0.06 : 0), mid: -c, ridge: R, front: [-W0, E], back: [-W1, E], cover: OLD, eaves: 0.16, tiles: TERRACOTTA, spout: BLACK });
  stainedStack(m, f, { u: T.stacks[i], o: -c, w: 0.87, l: 1.0, y0: R - 0.6, y1: R + 0.68, look: of('render', T === B ? 0xbfae8c : 0xa99065), cap: of('concrete', 0xa09a88), marks: [0xa37a35, 0xb48635, 0x8a8068], much: 0.6, pot: 0.2, clay: of('render', 0x4a2622), seed: i + 2 });
  const meets = (y) => c + (R - y) / k; // how far back the big roof is down to y
  if (T === B) {
    const w = i ? { a: 8.42, w: [1.72, 1.72], hole: [7.92, 8.75], side: { right: [single(10.6, 11.25, 8.8, 9.95)] } } : { a: 5.06, w: [1.81, 1.64], hole: [4.55, 5.4], side: { left: [single(10.6, 11.25, 8.9, 10.0), single(10.55, 11.2, 5.95, 7.3)] } }, end = 12.35;
    wing(m, f, { a: w.a, w: w.w, R: 11.6, E: 10.4, d0: meets(11.65), d1: end, from: W1, walls: [BUTTER, i ? BUTTER : PINK], holes: [casement(...w.hole, 9.05, 10.05)], ...w.side });
    const [a, b] = i ? [mid, 10.12] : [3.4, mid], H = f.back(0, -14.7), wall = i ? BUTTER : PINK; m.wall(H, { u0: -b, u1: -a, y0: FOOT, top: [[-b, 7.42], [-a, 7.42]], look: PINK, holes: i ? [turn(casement(8.95, 9.8, 5.95, 7.05))] : [] }); // the low room behind both, under one slope
    const e = i ? f.across(b, 0, 1) : f.across(a, 0, -1); m.wall(e, i ? { u0: end, u1: 14.7, y0: FOOT, top: [[end, 8.7], [14.7, 7.42]], look: wall } : { u0: -14.7, u1: -end, y0: FOOT, top: [[-14.7, 7.42], [-end, 8.7]], look: wall }); lean(m, f, a - (i ? 0 : 0.1), b + (i ? 0.1 : 0), [end, 8.75], [14.86, 7.36], OLD, BLACK);
    if (fine) { m.box(f, ...(i ? [mid, mid + 0.17] : [mid - 0.17, mid]), -end - 0.1, -meets(10.6), 10.3, 10.56, LEAD, { back: true }); if (!i) { m.box(f, mid - 0.16, mid + 0.16, -end - 0.16, -end, 10.24, 10.42, BLACK, { under: true }); m.pipe(f.back(0, -end), -mid, 0, 8.6, 10.3, BLACK); } }
    if (!i) { lean(m, f, 1.62, 3.25, [W1, 9.1], [10.95, 7.92], OLD, BLUE); post(m, f, 1.75, 10.85, 5.2, 7.92); const N = f.across(3.25, 0, -1); m.box(N, -9.75, -8.8, 0, 0.03, 5.72, 7.72, BROWN); if (fine) { m.box(N, -9.82, -9.75, 0, 0.06, 5.72, 7.8, BLUE); m.box(N, -8.8, -8.73, 0, 0.06, 5.72, 7.8, BLUE); m.box(N, -9.82, -8.73, 0, 0.06, 7.72, 7.8, BLUE); m.box(f, 1.62, 3.25, -W1 - 0.05, -W1, 9.02, 9.18, LEAD); } }
    if (i && m.level > 0) { for (const d of [8.15, 9.1, 10.1]) m.box(f, 10.14, 13.35, -d - 0.05, -d + 0.05, 8.1, 8.26, BLUE, { under: true, back: true }); if (fine) for (let s = 10.4; s < 13.4; s += 0.42) m.box(f, s - 0.03, s + 0.03, -10.3, -7.95, 8.26, 8.36, BLUE, { under: true, back: true }); } // the blue beams over the way through to the yellow house
  } else {
    const w = i ? { a: 12.0, w: [1.74, 1.74], R: 11.27, E: 9.9, holes: [casement(11.45, 12.3, 8.7, 9.72)], left: [single(11.22, 11.88, 8.62, 9.72), single(11.3, 11.95, 5.85, 7.02)] } : { a: 5.22, w: [1.82, 1.82], R: 11.36, E: 9.97, left: [single(11.23, 11.88, 8.75, 9.88), single(9.42, 10.1, 8.78, 9.76)] };
    wing(m, f, { ...w, d0: meets(w.R + 0.05), d1: 12.8, from: W1, walls: [YELLOW, i ? SHADED : YELLOW] });
    if (i) { // a low room with a gable of its own
      wing(m, f, { a: 12.45, w: [1.75, 1.75], R: 8.05, E: 7.0, d0: 12.8, d1: 15.3, from: 12.8, walls: [YELLOW, SHADED], left: [single(14.12, 14.75, 5.8, 6.88)] });
      lean(m, f, 7.04, 8.9, [W1, 8.95], [11.0, 7.75], OLD, BLUE); post(m, f, 8.75, 10.9, 5.2, 7.8); if (m.level > 0) m.box(f.across(10.26, 0, -1), -9.9, -8.95, 0, 0.03, 5.72, 7.72, BROWN);
    } else {
      const [a, b] = [3.4, 7.04], e = 15.45, H = f.back(0, -e); m.wall(H, { u0: -b, u1: -a, y0: FOOT, top: [[-b, 7.22], [-a, 7.22]], look: YELLOW }); m.wall(f.across(a, 0, -1), { u0: -e, u1: -12.8, y0: FOOT, top: [[-e, 7.22], [-12.8, 8.9]], look: YELLOW }); m.wall(f.across(b, 0, 1), { u0: 12.8, u1: e, y0: FOOT, top: [[12.8, 8.9], [e, 7.22]], look: SHADED }); lean(m, f, a - 0.08, b + 0.08, [12.8, 8.97], [e + 0.15, 7.18], CLEAN, BLACK);
      lean(m, f, 1.6, 3.4, [W1, 8.95], [11.1, 7.75], OLD, BLUE); post(m, f, 1.75, 11.0, 5.2, 7.8); if (m.level > 0) m.box(f.across(3.4, 0, -1), -10.05, -9.1, 0, 0.03, 5.72, 7.72, BROWN);
    }
  }
  if (!fine) return;
  if (T === B) { if (!i) m.pipe(Z, -0.55, 0, 5.3, E - 0.1, BLACK); else m.pipe(f.back(0, -14.7), -9.95, 0, 5.3, 7.3, BLACK); } else if (i) m.pipe(f.across(10.26, 0, -1), -12.6, 0, 5.3, 9.8, BLACK); else m.pipe(Z, -0.45, 0, 5.3, E - 0.1, BLACK);
  if (T === A && !i) m.pipe(f.across(3.4, 0, -1), -12.6, 0, 5.3, 9.8, BLACK); if (T === B && !i) m.pipe(f.across(3.25, 0, -1), -11.6, 0, 5.3, 10.2, BLACK);
  vents(m, f, (i ? [7.6, 9.4, 10.9] : [1.9, 3.6, 5.1]).flatMap((s) => [[s, c + 1.15]]), { mid: c, R, k });
}

// Endeavour: a tall gabled range from sea to land with a wing to the north. In front the wing has a balcony, behind it a door under a small porch.
const E_ = { at: [46.05, -5.2], th: 0.062 }, SAND = of('render', 0xd8c6a4), GREY = of('render', 0xc6b7a6);
function endeavour(m) {
  const f = frameOf(E_), fine = m.level > 1, near = m.level > 2, W = 2.28, R = 12.93, D = 11.0, k = (R - 10.85) / 2.5, y = (s) => R - k * s, FOOT = 4.7, three = (a, b, p, q) => casement(a, b, p, q, { style: 3, paint: DEEP, make: 'casement' }), two = (a, b, p, q) => casement(a, b, p, q, { style: 2, paint: DEEP }), slim = (a, b, p, q) => casement(a, b, p, q, { style: 'one', paint: DEEP });
  const r = 12.86, c = 6.46, e = 10.55, n0 = 3.2, n1 = 10.2, end = -6.62;
  const front = new Frame(f.at(0, -0.2, 0)[0], f.at(0, -0.2, 0)[2], ...f.t), rear = f.back(0, -10.8), N = f.across(-W, 0, -1), S = f.across(W, 0, 1), top = [[-W, y(W)], [0, R], [W, y(W)]];
  m.wall(front, { u0: -W, u1: W, y0: FOOT, top, look: SAND, holes: [three(-1.0, 1.0, 9.1, 10.55), { ...french(-1.35, 1.35, 5.75, 7.75, 4), paint: DEEP, frame: DEEP }] });
  m.wall(rear, { u0: -W, u1: W, y0: FOOT, top, look: GREY, holes: [turn(two(-0.56, 0.48, 9.55, 10.68)), turn(two(0.44, 1.46, 7.0, 8.12)), { u0: 0.3, u1: 1.1, y0: 5.6, y1: 7.66, style: 'door', leaf: 'boards', straps: false, paint: gloss(0x6b3a18), frame: DEEP, sill: false, deep: 0.1, lock: 'right' }] });
  m.wall(N, { u0: -10.8, u1: -0.2, y0: FOOT, top: [[-10.8, y(W)], [-0.2, y(W)]], look: SAND }); m.wall(S, { u0: 0.2, u1: 10.8, y0: FOOT, top: [[0.2, y(W)], [10.8, y(W)]], look: SAND, holes: [two(2.0, 2.95, 9.2, 10.3), two(7.6, 8.55, 9.2, 10.3), { u0: 5.1, u1: 5.95, y0: 5.6, y1: 7.65, style: 'door', leaf: 'half', paint: DEEP, frame: DEEP, sill: false, deep: 0.1 }] });
  const G = f.across(end, 0, -1), kk = (r - e) / (c - n0), wf = new Frame(f.at(0, -n0, 0)[0], f.at(0, -n0, 0)[2], ...f.t), wr = f.back(0, -n1), eb = 10.5;
  m.wall(wf, { u0: end, u1: -W, y0: FOOT, top: [[end, e], [-W, e]], look: SAND, holes: [two(-6.1, -5.0, 9.0, 10.12), { ...french(-4.15, -3.35, 8.4, 10.3, 1), paint: DEEP, frame: DEEP }, three(-5.9, -4.0, 6.2, 7.6)] });
  m.wall(wr, { u0: W, u1: -end, y0: FOOT, top: [[W, eb], [-end, eb]], look: GREY, holes: [turn(slim(-2.93, -2.53, 9.55, 10.36)), turn(two(-5.12, -4.13, 9.2, 10.36)), turn(three(-5.14, -3.38, 6.72, 8.05))] });
  m.wall(G, { u0: -n1, u1: -n0, y0: FOOT, top: [[-n1, eb], [-c, r], [-n0, e]], look: SAND });
  m.roof(f, { u0: end - 0.12, u1: -0.3, mid: -c, ridge: r, front: [-n0, e], back: [-n1, eb], cover: CLEAN, eaves: 0.22, tiles: TERRACOTTA, spout: BLACK }); m.roof(f.across(0, 0, 1), { u0: 0, u1: D, ridge: R, front: [W, y(W)], back: [-W, y(W)], cover: CLEAN, eaves: 0.22, tiles: TERRACOTTA, gutter: false });
  m.chimney(f, { u: -6.03, o: -c, y0: r - 0.55, y1: r + 0.95, w: 0.9, l: 0.62, look: of('render', 0x9c9480), pots: 1, pot: 'short', clay: gloss(0x8a3a28), plain: true, drip: false }); if (fine) m.box(f, -6.58, -5.48, -c - 0.42, -c + 0.42, r + 0.86, r + 0.97, LICHEN, { under: true, back: true });
  if (m.level < 1) return;
  // blue boards up both gables and along the eaves of the wing
  for (const [g, o] of [[f, 0], [f.back(0, -D), 0]]) for (const s of [1, -1]) { const w = 2.5; m.flat(g, [[0, o + 0.02, R + 0.03], [s * w, o + 0.02, y(w) + 0.03], [s * w, o + 0.02, y(w) - 0.2], [0, o + 0.02, R - 0.2]], [0, 1, 0], DEEP); m.flat(g, [[0, o + 0.02, R - 0.2], [s * w, o + 0.02, y(w) - 0.2], [s * w, o - 0.2, y(w) - 0.2], [0, o - 0.2, R - 0.2]], [-s, 0, -1], DEEP); }
  m.box(f, end - 0.12, -2.5, -n1 - 0.24, -n1 - 0.2, eb - 0.3, eb - 0.12, DEEP, { under: true, back: true }); m.box(f, end - 0.12, -2.5, -n0 + 0.2, -n0 + 0.24, e - 0.3, e - 0.12, DEEP, { under: true, back: true });
  // the porch behind: a gable of blue on posts, over the door
  const pd = 12.15, pc = -0.74, pw = 1.06, pr = 9.0, pe = 8.12, P = f.across(pc, 0, 1), pk = (pr - pe) / pw; m.roof(P, { u0: 10.8, u1: pd, ridge: pr, front: [pw - 0.1, pe + 0.1 * pk], back: [-pw + 0.1, pe + 0.1 * pk], cover: CLEAN, eaves: 0.1, tiles: TERRACOTTA, gutter: false });
  for (const s of [pc - 0.86, pc + 0.86]) m.box(f, s - 0.07, s + 0.07, -pd + 0.02, -pd + 0.16, 5.3, 8.12, DEEP, { back: true }); m.box(f, pc - 1.0, pc + 1.0, -pd + 0.01, -pd + 0.15, 7.98, 8.14, DEEP, { under: true, back: true });
  { const g = f.back(0, -pd); for (const s of [1, -1]) m.flat(g, [[-pc, 0.02, pr + 0.03], [-pc + s * pw, 0.02, pe + 0.03], [-pc + s * pw, 0.02, pe - 0.13], [-pc, 0.02, pr - 0.17]], [0, 1, 0], DEEP); }
  // the balcony before the wing, and the little roof over the side door
  m.box(f, -6.95, -W, -n0, -0.35, 8.18, 8.32, GREYED, { under: true }); for (const s of [-6.88, -4.75, -2.62]) m.box(f, s - 0.07, s + 0.07, -0.5, -0.35, 5.0, 9.4, OAK, { back: true }); m.box(f, -6.95, -W, -0.52, -0.33, 9.36, 9.43, OAK, { under: true, back: true }); m.box(f, -6.95, -W, -0.52, -0.33, 8.0, 8.2, OAK, { under: true, back: true });
  { const q = (d, o, h) => [d, o, h]; m.flat(S, [q(4.7, 0, 8.3), q(6.3, 0, 8.3), q(6.3, 1.1, 7.85), q(4.7, 1.1, 7.85)], [0, 0.4, 1], CLEAN); m.flat(S, [q(4.7, 0, 8.2), q(6.3, 0, 8.2), q(6.3, 1.1, 7.75), q(4.7, 1.1, 7.75)], [0, -0.4, -1], DEEP); m.flat(S, [q(4.7, 1.1, 7.75), q(6.3, 1.1, 7.75), q(6.3, 1.1, 7.85), q(4.7, 1.1, 7.85)], [0, 1, 0], DEEP); for (const d of [4.8, 6.2]) { m.box(S, d - 0.03, d + 0.03, 0, 0.05, 7.3, 8.15, DEEP); m.mesh.bar(S.at(d, 0.03, 7.35), S.at(d, 0.95, 7.8), 0.03, DEEP, 4); } }
  if (!fine) return;
  rails(m, f, [[-6.88, -n0], [-6.88, -0.42], [-2.62, -0.42]], 8.4, 9.38, OAK, 0.12); m.pipe(wr, 6.42, 0, 5.3, 10.0, BLACK); m.pipe(S, 0.4, 0, 5.3, 10.8, BLACK); m.box(rear, 1.35, 1.72, 0, 0.025, 7.22, 7.36, BLACK, { under: true }); // the name plate
  for (const [g, a, b, y0] of [[rear, -0.48, 0.56, 9.55], [rear, -1.46, -0.44, 7.0], [wr, 2.53, 2.93, 9.55], [wr, 4.13, 5.12, 9.2], [wr, 3.38, 5.14, 6.72], [front, -1.0, 1.0, 9.1], [wf, -6.1, -5.0, 9.0]]) m.box(g, a - 0.03, b + 0.03, -0.05, 0.05, y0 - 0.07, y0, NAVY, { under: true });
  m.flat(rear, [[-W, 0.003, 8.33], [W, 0.003, 8.33], [W, 0.003, 8.345], [-W, 0.003, 8.345]], [0, 1, 0], DARK); m.flat(wr, [[W, 0.003, 8.33], [-end, 0.003, 8.33], [-end, 0.003, 8.345], [W, 0.003, 8.345]], [0, 1, 0], DARK); vents(m, f, [[-4.6, c + 0.5]], { mid: c, R: r, k: kk });
  if (near) { const at = (s, d) => { const [x, , z] = f.at(s, -d, 0); return [x, z]; }; plant(m.mesh, [['armchair', ...at(-6.1, 1.6), 8.32, 0.95, 0.4]], m.level, true); }
}

// The clubhouse: one long roof of slate from the slip's yard towards the road, then a second, lower roof behind it. Two windows in the north slope, and a steel flue by its eave.
// Measured again on 2027-01-01 (P1310, P1260 and P1210 with the survey): the high roof runs from -0.35 to 13.8 back, its north eave draws away from the ridge as it goes (4.75 m out at the front, 5.65 behind), and the flue stands by that eave.
// P1310 shows the north side: cedar boards under a broad soffit, gutter, pipes, the flue and its stays. P1260 shows the south: upright boards gone grey-brown, three tall blue openings and a white flagpole. In P1310 the near end of the north eave shows some 0.4 m lower than the survey has it: the survey, which P1260 bears out, was followed. Judged: the front but for its boards, what the dark slot in the north wall is, the lower part's walls.
const C_ = { at: [-4.447, -23.245], th: -0.005 }, SEABLUE = gloss(0x1f5f9e, 'blue'), SOFFIT = of('boards', 0x8d7058), FRESH = 0x775d4b, FADED = 0x5f554f, VERGE = of('render', 0x756d6e), PANEL = of('render', 0xa28c7c);
function clubhouse(m) {
  const f = frameOf(C_), fine = m.level > 1, FOOT = 4.7, R = 13.05, k = 0.69, M = -0.1, D0 = -0.35, D1 = 13.8, FR = 0.25, BR = 13.55, y = (v) => R - k * Math.abs(v - M), R2 = 11.62, k2 = 0.7, M2 = -0.28, end = 23.1, y2 = (v) => R2 - k2 * Math.abs(v - M2);
  const E0 = -4.75, E1 = -5.65, S0 = 5.12, n0 = -4.09, n1 = -4.76, s0 = 4.84, s1 = 4.58, edge = (d) => E0 + ((E1 - E0) * (d - D0)) / (D1 - D0), G = f.across(0, 0, 1);
  const between = (a, b) => { const A = f.at(...a, 0), B = f.at(...b, 0); return [new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), Math.hypot(B[0] - A[0], B[2] - A[2])]; }; // a wall from one [u, o] to another, seen from its right
  const [N, nl] = between([n1, -BR], [n0, -FR]), [S, sl] = between([s0, -FR], [s1, -BR]), front = new Frame(f.at(0, -FR, 0)[0], f.at(0, -FR, 0)[2], ...f.t), back = f.back(0, -BR), last = f.back(0, -end), nd = (d) => BR - d, sd = (d) => d - FR;
  const bay = (d0, d1, y0, lights, more) => [{ u0: sd(d0), u1: sd(d1), y0, y1: 7.98, style: 'door', leaf: 'glazed', leaves: lights, paint: SEABLUE, frame: SEABLUE, sill: false, deep: 0.08, step: false, ...more }, { u0: sd(d0), u1: sd(d1), y0: 8.0, y1: 9.08, style: { split: lights > 1 ? [0.5] : [], curtains: false }, make: 'casement', paint: SEABLUE, frame: 0.09, deep: 0.08, sill: false, ajar: false }]; // a tall opening: glazed doors, and lights of the same width over them
  boarded(m, front, { u0: n0, u1: s0, y0: FOOT, top: [[n0, y(n0) - 0.12], [M, R - 0.12], [s0, y(s0) - 0.12]], hex: FRESH, seed: 61, holes: [{ u0: -1.6, u1: 1.6, y0: 5.4, y1: 7.6, style: 'door', leaf: 'glazed', leaves: 4, paint: SEABLUE, frame: SEABLUE, sill: false, deep: 0.05, step: false }] });
  m.box(f, n0 - 0.03, -2.95, -FR, -FR + 0.03, FOOT, 9.5, PANEL, { under: true }); m.flat(front, [[n0 - 0.03, 0.03, 9.5], [-2.95, 0.03, 9.5], [-2.95, 0.03, y(-2.95) - 0.14], [n0 - 0.03, 0.03, y(n0) - 0.14]], [0, 1, 0], PANEL); // the smooth panel at its north corner
  boarded(m, N, { u0: 0, u1: nl, y0: FOOT, top: [[0, y(n1) - 0.13], [nl, y(n0) - 0.13]], hex: FRESH, seed: 63, wide: 0.19, vary: 0.34, holes: [{ u0: nd(5.4), u1: nd(4.6), y0: 6.0, y1: 9.1, style: { split: [], curtains: false }, make: 'casement', paint: gloss(0x3a3029, 'brown'), frame: 0.08, deep: 0.18, sill: false, ajar: false }] });
  boarded(m, S, { u0: 0, u1: sl, y0: FOOT, top: [[0, y(s0) - 0.13], [sl, y(s1) - 0.13]], hex: FADED, seed: 65, holes: [...bay(1.65, 3.45, 5.75, 2), ...bay(5.98, 7.3, 5.75, 1), ...bay(9.68, 11.45, 5.75, 2)] });
  boarded(m, back, { u0: -s1, u1: -n1, y0: 7.2, top: [[-s1, y(s1) - 0.12], [-M, R - 0.12], [-n1, y(n1) - 0.12]], hex: FADED, seed: 67 });
  // the high roof: its south slope, and the north one drawn in squares to its slanting eave
  m.roof(G, { u0: D0, u1: D1, mid: M, ridge: R, front: [S0 - 0.24, y(S0 - 0.24)], cover: OLD, eaves: 0.24, tiles: TERRACOTTA, spout: BLACK });
  { const T = m.level > 2 ? 0.05 : 0.09, a = fine ? 20 : 1, b = fine ? 11 : 1, P = (i, j) => { const d = D0 + ((D1 - D0) * i) / a, u = M + ((edge(d) - M) * j) / b; return [u, -d, y(u) + T]; }, look = fine ? { ...OLD, color: OLD.stain } : { ...OLD, whole: true }; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) m.flat(f, [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], [-k, 0, 1], look); }
  const under = (u) => y(u) - 0.16, [V, vl] = between([E1, -D1], [E0, -D0]); m.flat(f, [[E0, -D0, under(E0)], [E1, -D1, under(E1)], [n1, -D1, under(n1)], [n0, -D0, under(n0)]], [0, 0, -1], SOFFIT); m.flat(V, [[0, 0, y(E1) - 0.2], [vl, 0, y(E0) - 0.2], [vl, 0, y(E0) + 0.06], [0, 0, y(E1) + 0.06]], [0, 1, 0], SOFFIT); m.flat(f, [[s0, -D0, under(s0)], [s1, -D1, under(s1)], [S0, -D1, under(S0)], [S0, -D0, under(S0)]], [0, 0, -1], SOFFIT);
  if (fine) { const P = (t, o, h) => V.at(vl * t, o, y(E1 + (E0 - E1) * t) + h), line = (o, h, r, look, n) => m.mesh.bar(P(0, o, h), P(1, o, h), r, look, n); line(0.06, -0.05, 0.06, BLACK, m.level > 2 ? 8 : 5); if (m.level > 2) for (let i = 1; i < 16; i++) { const t = i / 16; m.mesh.bar(P(t, 0.06, -0.05).map((v, n) => v - (n === 1 ? 0 : 0.045 * [V.t[0], 0, V.t[1]][n])), P(t, 0.06, -0.05).map((v, n) => v + (n === 1 ? 0 : 0.045 * [V.t[0], 0, V.t[1]][n])), 0.07, BLACK, 8); } }
  // the lower part behind
  const n2 = -5.05, s2 = 4.45; boarded(m, last, { u0: -s2, u1: -n2, y0: FOOT, top: [[-s2, y2(s2) - 0.1], [-M2, R2 - 0.1], [-n2, y2(n2) - 0.1]], hex: FADED, seed: 69, holes: [] }); boarded(m, f.across(n2, 0, -1), { u0: -end, u1: -BR, y0: FOOT, top: y2(n2) - 0.1, hex: FADED, seed: 71 }); boarded(m, f.across(s2, 0, 1), { u0: BR, u1: end, y0: FOOT, top: y2(s2) - 0.1, hex: FADED, seed: 73 });
  m.roof(G, { u0: D1 - 0.25, u1: end + 0.25, mid: M2, ridge: R2, front: [s2, y2(s2)], back: [n2, y2(n2)], cover: OLD, eaves: 0.4, tiles: TERRACOTTA, spout: BLACK }); const low = n2 - 0.4; m.flat(f, [[low, -D1 + 0.24, y2(low) + 0.07], [E1, -D1 + 0.24, y2(E1) + 0.07], [n2, -D1 + 0.24, y2(n2) + 0.07], [n2, -D1 + 0.24, y2(n2) - 0.3], [low, -D1 + 0.24, y2(low) - 0.3]], [0, 1, 0], GREYED);
  if (m.level > 0) for (const [g, r, mid, a, b, kk] of [[f.at(0, -D0, 0), R, M, E0, S0, k], [f.at(0, -D1, 0), R, -M, -S0, -E1, k], [f.at(0, -end - 0.25, 0), R2, -M2, -s2 - 0.4, -n2 + 0.4, k2]].map(([p, ...q], i) => [i ? new Frame(p[0], p[2], -f.t[0], -f.t[1]) : new Frame(p[0], p[2], ...f.t), ...q])) for (const w of [a, b]) { const h = (v) => r - kk * Math.abs(v - mid) + 0.04, q = Math.sign(w - mid); m.flat(g, [[mid, 0.03, h(mid)], [w, 0.03, h(w)], [w, 0.03, h(w) - 0.32], [mid, 0.03, h(mid) - 0.32]], [0, 1, 0], VERGE); m.flat(g, [[mid, 0, h(mid) - 0.2], [w, 0, h(w) - 0.2], [w, -0.62, h(w) - 0.2], [mid, -0.62, h(mid) - 0.2]], [-q, 0, -1], SOFFIT); }
  const top = y(-4.5); stayedFlue(m, f, -4.5, -7.7, top, 13.33, { rings: [11.05, 11.4, 12.15], stays: [[-5.58, -6.95, y(edge(6.95)) - 0.22], [-5.62, -8.45, y(edge(8.45)) - 0.22]], back: 0.95 });
  flagpole(m, f, 6.3, -1.9, 5.2, 13.2, { r: 0.07 });
  if (!fine) return;
  for (const d of [10.9, 6.95]) m.skylight(G, { u0: d - 0.43, u1: d + 0.43, mid: M, ridge: R, o: edge(d), y: y(edge(d)), from: 0.13, to: 0.33 });
  vents(m, G, [[9.0, 0.95], [4.2, 0.95]], { mid: M, R, k });
  // the pipes from the north gutter's two ends back under the soffit to the wall
  for (const [d, g, foot] of [[0.05, 1.05, 5.4], [13.4, 12.9, 7.9]]) { const w = (v, o) => { const p = N.at(nd(v), o, 0); return [p[0], 0, p[2]]; }, e = f.at(edge(d) - 0.05, -d, 0), h = y(edge(d)) - 0.1, c = w(g, 0.07), P = (q, v) => [q[0], v, q[2]]; m.mesh.bar(P(e, h), P(e, h - 0.16), 0.04, BLACK, 7); m.mesh.bar(P(e, h - 0.15), P(c, h - 0.42), 0.04, BLACK, 7); m.mesh.bar(P(c, h - 0.41), P(c, foot), 0.04, BLACK, 7); }
}

export const SLIP_TERRACE = { 494113254: by((m) => { terrace(m, B, 0); yardBehind(m, B, 'slipcream', [[-36.2, -24.6], [-22.8, -28.2], [-24.5, -33.2], [-28.4, -34.9], [-31.2, -34.0], [-36.4, -30.4], [-39.9, -29.4], [-42.8, -26.2], [-41.4, -24.4]], [[0, 13.2, 0, 8], [3.3, 10.1, 8, 14.6]]); }), 494113256: by((m) => terrace(m, B, 1)), 494113258: by((m) => terrace(m, A, 0)), 494113260: by((m) => { terrace(m, A, 1); yardBehind(m, A, 'slipyellow', [[-22.8, -28.2], [-12.4, -31.8], [-13.4, -36.0], [-17.8, -42.4], [-20.8, -42.0], [-27.2, -39.6], [-28.4, -34.9], [-24.5, -33.2]], [[0, 13.6, 0, 8.5], [3.4, 7.0, 8.5, 15.4], [10.3, 13.8, 8.5, 15.3]]); }), 232633139: by(endeavour), 232632902: by(clubhouse) };
