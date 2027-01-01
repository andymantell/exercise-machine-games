// Clarence House, Hugh Town (P1494, from the corner of the lane; its camera solved with the house, the ground and the survey's roof together: within 2 pixels). White, two storeys at the
// front, its back slope running on down to one storey at the lane end; a flat-roofed block with a box bay beside a glazed porch, whose brown door stands open against the wall; a small
// garden with three cabbage palms behind a white wall with a rounded top.
// From the hotel next door (P1568, its camera solved on the museum's corners and this block's): the block's east side, its roof and bay, and the garden between it and the low white house, aloes behind a granite wall with spiked railings.
// Not seen, so judged: the back and its wing (the survey's shape, openings made up), the front of the block's bay and how low its glass runs (plants hide the sill), the gate in the railings, the garden's far end and the pavement before the hotel.
// u runs along the front from its left end, seen from the road, o out from it to the road; heights are above mean sea level.
import gardens from './gardens.gen.js';
import { plant } from '../garden.js';
import { granite } from '../recipes.js';
import { block, chance } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { built as by, gloss, mix, of, paint, xz } from '../kit/basics.js';
import { kerbedPavement } from '../kit/ground.js';
import { roundBars, spearGate } from '../kit/metal.js';
import { aloe, leafMound, yellowAeonium } from '../kit/planting.js';
import { copedBank } from '../kit/yardwalls.js';

const F = new Frame(508.3, -523.4, -0.97855, 0.20601);
const WALL = paint(0xf3f4f3), ROUGH = paint(0xe9eae2), TIMBER = gloss(0x2a211d, 'brown'), WHITE = gloss(0xf2f3f1), GREEN = gloss(0x1f3a30, 'green'), BROWN = gloss(0x4a2a1c, 'brown'), BLACK = gloss(0x1b1c1e, 'black'), CEMENT = paint(0x77746b, LAYER.concrete), WORN = paint(0xe2e0d8), RED = paint(0x6e2f27, LAYER.concrete), BUFF = paint(0xb9ab92, LAYER.concrete), FELT = paint(0x77787a, LAYER.concrete), SILL = gloss(0xe7e8e4), DARK = paint(0x54504a, LAYER.slate), EARTH = paint(0x4b4033, LAYER.concrete), PAVED = paint(0xa39e93, LAYER.concrete), BARK = paint(0x8a7c68, LAYER.boards);
const GLASS = { layer: LAYER.render, color: lin(0xffffff), open: 7 };
const FOOT = 4.3, YARD = 4.98, W = -0.11, L = 0, R = 11.58, MID = -3.0, TOP = 11.6, EAVE = 9.47, FALL = (TOP - EAVE) / (W - MID), BACK = -9.55, LOW = 7.7, REAR = (TOP - LOW) / (MID - BACK), STEP = 6.5, UP = -6.5, behind = (o) => TOP - (MID - o) * REAR;

function clarence(m) {
  const f = F, fine = m.level > 1, near = m.level > 2, right = f.across(R, 0, 1), left = f.across(L, 0, -1), rear = f.back(0, 0), box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  // a sash of two panes over two in a dark green frame, its opening u0..u1
  const lights = [[2.84, 3.7, 7.75, 9.06], [5.59, 6.42, 7.75, 9.06], [8.51, 9.36, 7.75, 9.06], [8.53, 9.37, 5.52, 6.84]], D = 0.1, G = 0.055;
  const sashes = (g, o, list) => { for (const [a, b, y0, y1] of list) {
    m.window(g, o - D, { u0: a + G, u1: b - G, y0: y0 + 0.02, y1: y1 - G, style: { split: [], grid: [2, 2], net: 'full' }, make: 'sash', paint: WHITE, frame: 0.05, ajar: false });
    if (m.level > 0) for (const [p, q, y, z] of [[a, a + G, y0, y1], [b - G, b, y0, y1], [a, b, y1 - G, y1], [a, b, y0, y0 + 0.025]]) m.box(g, p, q, o - D - 0.05, o - 0.02, y, z, GREEN, { under: true });
    if (fine) m.box(g, a - 0.05, b + 0.05, o - D, o + 0.05, y0 - 0.065, y0, SILL, { under: true });
  } };
  const hole = ([u0, u1, y0, y1]) => ({ u0, u1, y0, y1, style: null, sill: false, deep: D + 0.04 }), pane = (u0, u1, y0, y1, split = [0.5]) => ({ u0, u1, y0, y1, style: { split }, make: 'casement', paint: WHITE, deep: 0.08, ajar: false, sill: false });

  // the walls
  m.wall(f, { u0: L, u1: R, o: W, y0: FOOT, top: [[L, EAVE], [R, EAVE]], look: WALL, holes: [...lights.map(hole), { u0: 5.6, u1: 6.35, y0: YARD, y1: 6.85, style: null, sill: false, deep: 0.3 }] }); sashes(f, W, lights);
  m.flat(f, [[5.6, W - 0.3, YARD], [6.35, W - 0.3, YARD], [6.35, W - 0.3, 6.85], [5.6, W - 0.3, 6.85]], [0, 1, 0], paint(0x2b2926)); // the dark of the hall
  m.wall(right, { u0: -W, u1: -BACK, y0: FOOT, top: [[-W, EAVE + 0.03], [-MID, TOP + 0.03], [-BACK, LOW + 0.03]], look: WALL });
  m.wall(left, { u0: UP, u1: W, y0: FOOT, top: [[UP, behind(UP)], [MID, TOP - 0.03], [W, EAVE]], look: WALL });
  m.wall(rear, { u0: -R, u1: -STEP, o: -BACK, y0: FOOT, top: [[-R, LOW], [-STEP, LOW]], look: WALL, holes: [pane(-10.6, -9.4, 5.7, 6.9), { u0: -8.6, u1: -7.7, y0: 4.7, y1: 6.75, style: 'door', leaf: 'half', paint: WHITE, sill: false, deep: 0.08 }] });
  m.wall(rear, { u0: -STEP, u1: -L, o: -UP, y0: FOOT, top: [[-STEP, behind(UP)], [-L, behind(UP)]], look: WALL, holes: [pane(-5.9, -4.9, 7.95, 9.1), pane(-1.9, -1.0, 8.1, 9.1, [])] });
  m.flat(f, [[STEP, UP, FOOT], [STEP, BACK, FOOT], [STEP, BACK, LOW], [STEP, UP, behind(UP)]], [-1, 0, 0], WALL);

  // the roof: brown-grey slates, dark at the top under the big stack, with a black gutter
  const old = lin(0x6b645a), stain = ([x, , z]) => { const u = (x - f.x) * f.t[0] + (z - f.z) * f.t[1], o = (x - f.x) * f.n[0] + (z - f.z) * f.n[1], q = chance(Math.round(u * 3.3) * 3.1 + Math.round(o * 5) * 7.7), near = Math.max(0, 1 - Math.abs(u - 10.9) / 1.1); return mix(mix(old, lin(0x7f776a), q * 0.6), lin(0x4a4640), near * 0.6); }, slates = { layer: LAYER.slate, color: old, stain };
  m.roof(f, { u0: L, u1: R + 0.05, mid: MID, ridge: TOP, front: [W, EAVE], cover: slates, eaves: 0.17, spout: BLACK, tiles: paint(0x4f4a44, LAYER.concrete) });
  m.roof(f, { u0: STEP - 0.1, u1: R + 0.05, mid: MID, ridge: TOP, back: [BACK, LOW], cover: DARK, eaves: 0.12, spout: BLACK, tiles: null }); m.roof(f, { u0: L, u1: STEP - 0.1, mid: MID, ridge: TOP, back: [UP, behind(UP)], cover: DARK, eaves: 0.12, spout: BLACK, tiles: null });
  if (m.level > 0) for (const [p, q, h, k] of [[W + 0.17, MID, EAVE - 0.17 * FALL, TOP], [MID, BACK - 0.12, TOP, LOW - 0.12 * REAR]]) m.flat(f, [[R + 0.055, p, h + 0.06], [R + 0.055, q, k + 0.06], [R + 0.055, q, k - 0.05], [R + 0.055, p, h - 0.05]], [1, 0, 0], paint(0x35322e, LAYER.concrete)); // the dark edge of the slates up the gable
  if (fine) {
    m.pipe(f, 11.47, W, FOOT + 0.6, 9.3, BLACK); m.mesh.bar(f.at(11.47, 0.08, 9.42), f.at(11.47, W + 0.06, 9.2), 0.036, BLACK, 8);
    m.pipe(right, 7.24, 0, 4.72, 7.27, BLACK); m.mesh.bar(right.at(7.24, 0.055, 7.25), right.at(9.45, 0.055, 7.38), 0.032, BLACK, 8);
  }

  // the stacks: a great whitewashed one on the gable, a bare one that slopes in at its shoulder at the other end
  const pot = (u, o, y, h, r, look) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: fine ? 14 : 6, rings: [[r * 1.02, y - 0.03], [r * 0.92, y + h * 0.78], [r * 1.12, y + h * 0.83], [r * 1.12, y + h * 0.95], [r, y + h], [r * 0.75, y + h], [r * 0.7, y + h - 0.1], [0.001, y + h - 0.1]], ...look }); };
  block(m, f, 10.87, R - 0.004, -3.3, -2.0, 10.5, 12.22, WORN, { c: 0.03, back: true }); if (fine) block(m, f, 10.9, R - 0.03, -3.27, -2.03, 12.22, 12.27, CEMENT, { c: 0.02, back: true });
  block(m, f, 0.42, 1.46, -3.0, -1.95, 10.4, 12.0, CEMENT, { c: 0.03, back: true, way: ([u, o, y]) => { const t = 1 + 0.12 * Math.max(0, 1 - (y - 10.4) / 1.6); return [0.94 + (u - 0.94) * t, -2.48 + (o + 2.48) * t, y]; } }); if (fine) block(m, f, 0.46, 1.42, -2.96, -1.99, 12.0, 12.05, CEMENT, { c: 0.02, back: true });
  if (m.level > 0) { for (const o of [-2.35, -2.95]) pot(11.2, o, 12.26, 0.56, 0.12, RED); pot(0.72, -2.48, 12.04, 0.42, 0.11, BUFF); pot(1.15, -2.48, 12.04, 0.4, 0.11, RED); }
  if (fine) { const n = 14, c = [1.62, -3.35, 11.72], P = (r, k, d) => { const a = (k / n) * 6.2832; return f.at(c[0] + Math.cos(a) * r, c[1] - d, c[2] + Math.sin(a) * r); }, dish = gloss(0x8b9095, 'grey'); for (let k = 0; k < n; k++) for (const [r, d, s, e] of [[0.001, 0.05, 0.15, 0.03], [0.15, 0.03, 0.27, -0.02]]) { const q = [P(r, k, d), P(r, k + 1, d), P(s, k + 1, e), P(s, k, e)]; m.mesh.poly(q, dish); m.mesh.poly(q.slice().reverse(), dish); } m.mesh.bar(f.at(1.62, -3.42, 11.7), f.at(1.44, -2.9, 11.6), 0.018, BLACK, 6); }

  // the wing behind, its ridge running back from the house, and the low part beside it
  { const [a, b, end, eave, ridge] = [0, 4.3, -13.5, 7.0, 8.2], c = (a + b) / 2, g = f.across(a, UP, -1), h = f.across(b, UP, 1), n = UP - end; m.wall(rear, { u0: -b, u1: -a, o: -end, y0: FOOT, top: [[-b, eave], [-c, ridge], [-a, eave]], look: WALL, holes: [pane(-2.8, -1.5, 5.6, 6.7)] });
    m.wall(g, { u0: -n, u1: 0, y0: FOOT, top: [[-n, eave], [0, eave]], look: WALL }); m.wall(h, { u0: 0, u1: n, y0: FOOT, top: [[0, eave], [n, eave]], look: WALL, holes: [pane(2.2, 3.3, 5.6, 6.6), { u0: 4.4, u1: 5.3, y0: 4.7, y1: 6.7, style: 'door', leaf: 'half', paint: WHITE, sill: false, deep: 0.08 }] });
    const e = 0.15, k = (ridge - eave) / (c - a); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [[c, UP, ridge + 0.04], [c, end - 0.08, ridge + 0.04], [u + s * e, end - 0.08, eave + 0.04 - k * e], [u + s * e, UP, eave + 0.04 - k * e]], [s * 0.5, 0, 1], DARK); if (m.level > 0) for (const [u, s] of [[a, -1], [b, 1]]) box(Math.min(u + s * e, u + s * (e + 0.1)), Math.max(u + s * e, u + s * (e + 0.1)), end - 0.08, UP, eave - k * e - 0.06, eave - k * e + 0.04, BLACK, { back: true });
    block(m, f, c - 0.35, c + 0.35, -11.35, -10.65, 7.6, 9.3, WORN, { c: 0.02, back: true }); if (m.level > 0) pot(c, -11, 9.3, 0.35, 0.11, RED);
    const lo = -7.85; m.wall(rear, { u0: -STEP, u1: -b, o: -lo, y0: FOOT, top: [[-STEP, 7.2], [-b, 7.2]], look: WALL, holes: [pane(-5.9, -5.0, 5.7, 6.7, [])] }); m.flat(f, [[b, UP, 7.72], [STEP, UP, 7.72], [STEP, lo - 0.12, 7.2], [b, lo - 0.12, 7.2]], [0, -0.3, 1], DARK); }

  // the flat-roofed block (its east side from P1568, across the garden): white roughcast on a bare stone foot, an upper band that stands a little proud, and a coping with the felt sunk inside it
  const [be, bw, bo, high, band, lid] = [-0.05, 5.47, 3.82, 7.67, 7.25, 7.78], sides = [[f, be, bw, bo], [f.across(be, 0, -1), W, bo, 0], [f.across(bw, 0, 1), -bo, -W, 0]];
  sides.forEach(([g, p, q, o], i) => {
    m.wall(g, { u0: p, u1: q, o, y0: FOOT, top: [[p, high], [q, high]], look: ROUGH }); m.box(g, p - (i === 2 ? 0 : 0.05), q + (i === 1 ? 0 : 0.05), o, o + 0.075, band, high, { ...ROUGH, whole: true }, { under: true });
    if (fine && i === 1) granite(m, g, { u0: p, u1: q, o: o + 0.012, y0: 4.9, top: [[p, 5.86], [q, 5.86]] }, 'coursed', { high: [0.16, 0.24], tones: [0x8d8068, 0x7d715c, 0x9a8c72].map(lin), seed: 5 + i });
  });
  for (const [p, q, o0, o1] of [[be - 0.1, bw + 0.1, bo - 0.2, bo + 0.1], [be - 0.1, be + 0.2, W, bo - 0.2], [bw - 0.2, bw + 0.1, W, bo - 0.2]]) box(p, q, o0, o1, high, lid, { ...WORN, whole: true }, { back: true });
  m.flat(f, [[be + 0.15, W, 7.62], [bw - 0.15, W, 7.62], [bw - 0.15, bo - 0.15, 7.62], [be + 0.15, bo - 0.15, 7.62]], [0, 0, 1], FELT);
  if (fine) { const g = sides[1][0]; m.box(g, 1.37, 1.61, -0.02, 0.006, 7.04, 7.2, paint(0x3f2f28, LAYER.concrete), { under: true }); for (const y of [7.07, 7.12, 7.17]) m.box(g, 1.39, 1.59, 0, 0.014, y, y + 0.018, paint(0x6f5346, LAYER.concrete), { under: true }); m.box(g, 1.34, 1.64, 0, 0.035, 7.01, 7.04, WHITE, { under: true }); } // the clay air brick on its little sill
  // its bay, a box with a flat roof of its own: dark timber lights down to a low sill, a transom across them, a white post against the wall
  { const [p, q, o, sill, head] = [1.2, 3.9, 4.4, 5.5, 7.0], B = (a, b, c, d, y, z, look) => box(a, b, c, d, y, z, look, { back: true });
    for (const [g, c, d, l, n] of [[f, p, q, o, 3], [f.across(p, 0, -1), bo, o, 0, 1], [f.across(q, 0, 1), -o, -bo, 0, 1]]) m.wall(g, { u0: c, u1: d, o: l, y0: FOOT, top: [[c, head], [d, head]], look: ROUGH, holes: Array.from({ length: n }, (_, i) => { const w = (d - c - 0.1) / n; return [[sill, 6.31], [6.37, head - 0.04]].map(([y0, y1]) => ({ u0: c + 0.05 + w * i + 0.02, u1: c + 0.05 + w * (i + 1) - 0.02, y0, y1, style: { split: [] }, make: 'casement', paint: TIMBER, frame: 0.07, deep: 0.03, ajar: false, sill: false })); }).flat() });
    if (m.level > 0) { for (const [a, b] of [[p - 0.012, p + 0.075], [q - 0.075, q + 0.012]]) { B(a, b, o - 0.07, o + 0.012, sill, head, TIMBER); B(a - 0.01, b, bo, bo + 0.29, sill, head, WHITE); } B(p, q, o - 0.02, o + 0.014, 6.3, 6.38, TIMBER); for (const [a, b] of [[p - 0.014, p + 0.02], [q - 0.02, q + 0.014]]) B(a, b, bo + 0.29, o, 6.3, 6.38, TIMBER); for (const t of [1 / 3, 2 / 3]) { const u = p + 0.05 + (q - p - 0.1) * t; B(u - 0.035, u + 0.035, o - 0.02, o + 0.012, sill, head, TIMBER); } B(p - 0.04, q + 0.04, bo, o + 0.05, sill - 0.06, sill, WHITE); }
    box(p - 0.05, q + 0.05, bo + 0.05, o + 0.05, head, 7.14, { ...WHITE, whole: true }, { back: true }); m.flat(f, [[p, bo, 7.16], [q, bo, 7.16], [q, o, 7.16], [p, o, 7.16]], [0, 0, 1], BUFF);
    if (m.level > 0) for (const [a, b, c, d] of [[p - 0.1, q + 0.1, o, o + 0.1], [p - 0.1, p + 0.02, bo + 0.05, o], [q - 0.02, q + 0.1, bo + 0.05, o]]) B(a, b, c, d, 7.12, 7.24, WORN); }

  // the porch: four lights over white boards, a transom across them, dark slates; its right side boarded as far as an open doorway
  const [pl, pr, po] = [5.49, 7.25, 1.15], sill = 5.8, head = 6.88, posts = [5.95, 6.325, 6.7];
  if (m.level > 0) {
    m.box(f, pl, pr, po - 0.09, po, FOOT, sill, WHITE); m.flat(f, [[pl, po - 0.05, sill], [pr - 0.1, po - 0.05, sill], [pr - 0.1, po - 0.05, head], [pl, po - 0.05, head]], [0, 1, 0], { ...GLASS, whole: true, door: 1, seed: 90, face: [pr - pl, head - sill], uv: (p) => [(p[0] - f.x) * f.t[0] + (p[2] - f.z) * f.t[1] - pl, p[1] - sill] });
    const P = (a, b, y, z, t = 0) => box(a, b, po - 0.09, po + t, y, z, WHITE); P(pl, 5.57, sill, head, 0.005); P(7.07, pr, FOOT, 6.95, 0.012); for (const u of posts) P(u - 0.035, u + 0.035, sill, head); P(pl, pr, 6.45, 6.52); P(pl, pr, head - 0.03, 6.98); P(pl, pr, sill - 0.05, sill + 0.03, 0.035);
    if (fine) for (let y = 5.05; y < sill - 0.1; y += 0.125) box(pl, 7.07, po, po + 0.008, y, y + 0.112, WHITE);
    m.box(f, pr - 0.07, pr, 0.88, po - 0.005, FOOT, 6.95, WHITE); if (fine) for (let y = 5.05; y < 6.8; y += 0.125) box(pr, pr + 0.008, 0.88, po, y, y + 0.112, WHITE); // the boarded cheek
    box(pr - 0.07, pr, W, 0.9, 6.81, 6.95, WHITE); m.flat(f, [[pr, W, 6.93], [pr, po, 6.93], [pr, W, 7.24]], [1, 0, 0], WHITE); if (fine) m.box(f, pr - 0.03, pr + 0.025, W, po + 0.06, 6.9, 6.96, WHITE, { under: true });
    m.flat(f, [[pl, W, 7.27], [pr + 0.09, W, 7.27], [pr + 0.09, po + 0.16, 6.97], [pl, po + 0.16, 6.97]], [0, 0.2, 1], paint(0x3b3d40, LAYER.slate)); m.flat(f, [[pl, W, 7.2], [pr + 0.09, W, 7.2], [pr + 0.09, po + 0.16, 6.92], [pl, po + 0.16, 6.92]], [0, 0, -1], WHITE); m.flat(f, [[pr + 0.09, W, 7.27], [pr + 0.09, po + 0.16, 6.97], [pr + 0.09, po + 0.16, 6.92], [pr + 0.09, W, 7.21]], [1, 0, 0], WHITE);
    m.box(f, pl - 0.02, pr + 0.1, po + 0.13, po + 0.22, 6.9, 6.985, WHITE, { under: true, back: true }); m.flat(f, [[pl, W, YARD + 0.03], [pr, W, YARD + 0.03], [pr, po - 0.05, YARD + 0.03], [pl, po - 0.05, YARD + 0.03]], [0, 0, 1], PAVED);
    // its door, brown, small panes under an arched head, folded right back against the house
    const [a, b, o, y0, y1] = [7.27, 8.06, W + 0.03, YARD + 0.03, 6.81], g0 = 5.62, spring = 6.48, c = (a + b) / 2, r = 0.29, B = (p, q, y, z, t = 0.05) => m.box(f, p, q, o, o + t, y, z, BROWN, { under: true }); m.flat(f, [[c - r, o + 0.015, g0], [c + r, o + 0.015, g0], [c + r, o + 0.015, y1 - 0.08], [c - r, o + 0.015, y1 - 0.08]], [0, 1, 0], { ...GLASS, whole: true, door: 1, seed: 33, face: [2 * r, 1.1], uv: (p) => [(p[0] - f.x) * f.t[0] + (p[2] - f.z) * f.t[1] - c + r, p[1] - g0] });
    B(a, c - r, y0, y1); B(c + r, b, y0, y1); B(c - r, c + r, y0, y0 + 0.2); B(c - r, c + r, y0 + 0.2, g0 - 0.1, 0.03); B(c - r, c + r, g0 - 0.1, g0);
    const n = fine ? 10 : 4, arc = (i) => { const t = -1 + (2 * i) / n; return [c + r * t, o + 0.05, spring + 0.23 * Math.sqrt(Math.max(0, 1 - t * t * 0.86))]; }; for (let i = 0; i < n; i++) { const p = arc(i), q = arc(i + 1); m.flat(f, [p, q, [q[0], q[1], y1], [p[0], p[1], y1]], [0, 1, 0], BROWN); m.flat(f, [p, q, [q[0], o, q[2]], [p[0], o, p[2]]], [0, 0, -1], BROWN); } m.box(f, c - r, c + r, o, o + 0.05, y1 - 0.01, y1, BROWN);
    if (fine) { for (const u of [c - r / 3, c + r / 3]) B(u - 0.012, u + 0.012, g0, 6.68, 0.035); for (const y of [5.9, 6.2, 6.47]) B(c - r, c + r, y - 0.012, y + 0.012, 0.035); m.mesh.bar(f.at(b - 0.05, o + 0.05, 5.86), f.at(b - 0.05, o + 0.1, 5.86), 0.022, gloss(0xb99b52, 'varnish'), 8); }
  }
  if (fine) { // the black lantern beside the way in, and the round clipped pot at the porch's foot
    const [x, , z] = f.at(6.86, W + 0.17, 0); m.mesh.lathe({ x, z, sides: 6, rings: [[0.001, 6.2], [0.035, 6.25], [0.055, 6.3], [0.09, 6.52], [0.115, 6.54], [0.05, 6.64], [0.02, 6.67], [0.018, 6.72], [0.001, 6.74]], ...BLACK }); m.box(f, 6.84, 6.88, W, W + 0.17, 6.45, 6.48, BLACK, { under: true }); m.box(f, 6.81, 6.91, W, W + 0.02, 6.36, 6.58, BLACK);
    { const [x, , z] = f.at(6.6, 1.55, 0), r = 0.17, y = 5.5, rings = []; for (let i = 0; i <= 8; i++) { const a = -1.571 + (i / 8) * 3.1416; rings.push([Math.max(0.001, Math.cos(a) * r), y + Math.sin(a) * r]); } m.mesh.lathe({ x, z, sides: 14, rings, ...paint(0x1e3326, LAYER.concrete) }); m.mesh.bar([x, 5.2, z], [x, 5.4, z], 0.03, BARK, 6); m.mesh.lathe({ x, z, sides: 12, rings: [[0.12, YARD], [0.16, 5.22], [0.17, 5.24], [0.13, 5.25], [0.001, 5.22]], ...BLACK }); }
  }

  // the garden wall. ribbon: a wall along `line`, [u, o, top] on its road side, `t` thick, its top rounded; caps where an end shows
  if (m.level === 0) return;
  const ribbon = (line, t, caps) => {
    const n = near ? 8 : fine ? 5 : 2, dir = line.map((_, i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
    const ring = line.map(([u, o, y], i) => { const [p, q] = dir[i], at = (s, h) => [u + p * s, o + q * s, h], out = [at(0, FOOT)]; for (let k = 0; k <= n; k++) { const a = (k / n) * Math.PI; out.push(at(t / 2 - Math.cos(a) * (t / 2), y - 0.13 + Math.sin(a) * 0.13)); } out.push(at(t, FOOT)); return out; });
    for (let i = 1; i < ring.length; i++) for (let k = 1; k < ring[0].length; k++) { const a = ((k - 1.5) / n) * Math.PI, c = k === 1 ? -1 : k === ring[0].length - 1 ? 1 : -Math.cos(a), s = k === 1 || k === ring[0].length - 1 ? 0 : Math.sin(a), [p, q] = dir[i]; m.flat(f, [ring[i - 1][k - 1], ring[i][k - 1], ring[i][k], ring[i - 1][k]], [p * c, q * c, s], WALL); }
    for (const [i, s] of caps) { const [p, q] = dir[i]; m.flat(f, ring[i], [s * q, -s * p, 0], WALL); }
  };
  ribbon([[R - 0.02, W, 5.96], [11.34, 1.6, 5.95], [11.22, 3.0, 5.95], [11.08, 4.2, 5.95], [10.9, 5.2, 5.95]], 0.36, [[4, 1]]);
  ribbon([[10.7, 5.1, 5.76], [8.5, 5.12, 5.75], [6, 5.14, 5.74], [4.3, 5.05, 5.85]], 0.38, [[3, 1]]);
  block(m, f, 3.95, 4.5, 4.99, 5.45, 4.9, 5.97, ROUGH, { c: 0.03, back: true }); // the thick end of it, seen in P1568
  m.flat(f, [[5.47, 0, YARD], [11.4, 0, YARD], [10.9, 4.95, YARD], [5.47, 4.95, YARD]], [0, 0, 1], PAVED);
  for (const [a, b, p, q] of [[5.5, 10.75, 2.9, 4.86], [8.1, 11.1, W, 1.5], [9.3, 10.95, 1.5, 2.9]]) m.flat(f, [[a, p, YARD + 0.05], [b, p, YARD + 0.05], [b, q, YARD + 0.12], [a, q, YARD + 0.12]], [0, 0, 1], EARTH);

  // three cabbage palms: a thin one, a tall one that forks at head height, and a third by the door
  const stem = (pts, r0, r1) => { for (let i = 1; i < pts.length; i++) m.mesh.bar(f.at(...pts[i - 1]), f.at(...pts[i]), r0 + ((r1 - r0) * i) / pts.length, BARK, near ? 10 : fine ? 7 : 4); };
  stem([[6.4, 3.3, 4.9], [6.36, 3.3, 6.2], [6.26, 3.3, 7.6], [6.28, 3.3, 8.5], [6.34, 3.3, 8.95]], 0.055, 0.035);
  stem([[7.5, 3.5, 4.9], [7.53, 3.5, 5.9], [7.52, 3.5, 7.2], [7.56, 3.5, 8.15]], 0.115, 0.085); stem([[7.56, 3.5, 8.1], [7.66, 3.5, 8.6], [7.7, 3.5, 8.95], [7.58, 3.5, 9.3], [7.57, 3.5, 9.85]], 0.075, 0.045); stem([[7.56, 3.5, 8.1], [7.8, 3.5, 8.38], [7.97, 3.5, 8.65], [8.05, 3.5, 9.05], [8.27, 3.5, 9.3], [8.5, 3.5, 9.45]], 0.07, 0.045); stem([[7.6, 3.5, 8.1], [7.78, 3.55, 8.15]], 0.05, 0.04);
  stem([[9.66, 2.5, 4.9], [9.6, 2.5, 6.0], [9.62, 2.5, 7.0], [9.57, 2.5, 7.75], [9.5, 2.5, 8.05]], 0.08, 0.05);
  const heads = [[6.35, 3.3, 9.02, 0.62], [7.57, 3.5, 9.92, 0.85], [8.55, 3.5, 9.5, 1.35], [7.9, 3.55, 8.13, 0.7], [9.5, 2.5, 8.12, 1.15]]; plant(m.mesh, (fine ? heads : heads.filter((h) => h[3] > 1)).map(([u, o, y, s], i) => { const [x, , z] = f.at(u, o, 0); return ['crown', x, z, y, s, i * 1.7]; }), m.level, true);
}

// The garden between the block and the low white house (P1568): u from the block's wall towards the hotel is below 0.
function aloes(m) {
  const f = F, fine = m.level > 1, near = m.level > 2, green = (list) => list.map((h) => of('render', h)), EDGE = 5.0;
  // the street wall, low and granite under a worn coping, its spiked railing along the outer side; then a gate, and the wall that runs on to the hotel's terrace is the map's
  copedBank(m, f, -5.25, -0.75, { top: 5.86, foot: 5.05, o: [EDGE - 0.05, 5.32], tones: [0xa08f72, 0x8f7f64, 0xae9c7e, 0x7f7159].map(lin), both: true, soft: 0.05, cope: 0xa0927a });
  const RAIL = [[-5.3, 5.24, 5.86, 5.97], [-0.72, 5.24, 5.86, 5.97]], POST = (u, y, look) => { const [x, , z] = f.at(u, 5.24, 0); m.mesh.lathe({ x, z, sides: fine ? 8 : 4, rings: [[0.03, 5.1], [0.03, y], [0.05, y + 0.03], [0.022, y + 0.07], [0.045, y + 0.13], [0.001, y + 0.25]], ...look }); };
  if (fine) { roundBars(m, f, RAIL, { gap: 0.115, r: 0.006, rail: 0.011, spears: 0.6 }); POST(-5.34, 6.02, BLACK); POST(-6.3, 6.02, BLACK); spearGate(m, f, -6.24, -5.4, 5.24, 5.25, 6.1); m.box(f, -0.74, -0.64, 5.18, 5.28, 5.0, 6.05, CEMENT, { back: true }); }
  m.flat(f, [[-3.0, 0.6, 5.235], [-0.06, 0.6, 5.2], [-0.06, EDGE, 5.24], [-5.2, EDGE, 5.24], [-5.2, 3.9, 5.25], [-3.0, 3.6, 5.25]], [0, 0, 1], EARTH);
  // the bank of aloes against the wall: arching rosettes over dark leaves, a few dead flower stems
  const LEAF = green([0x46572c, 0x586a34, 0x38472a, 0x66763c]), SHADE = { inside: of('render', 0x27301c), afar: green([0x4b5a30, 0x57673a, 0x3f4d2b]), crown: 1, dapple: true, many: 900 };
  for (const [u, o, r, h, s] of [[-0.95, 2.2, 1.0, 0.62, 3], [-1.0, 3.7, 1.0, 0.68, 7], [-2.1, 2.7, 1.0, 0.45, 11], [-2.2, 4.0, 0.9, 0.42, 15]]) leafMound(m, [...xz(f, u, o), 5.2], r, h, { ...SHADE, looks: LEAF, seed: s });
  leafMound(m, [...xz(f, -1.4, 1.35), 5.2], 0.75, 0.85, { ...SHADE, looks: green([0x4d4428, 0x5c4f2e, 0x3f3e24, 0x66602f]), size: 0.04, seed: 19 }); leafMound(m, [...xz(f, -1.5, 4.7), 5.2], 0.62, 0.9, { ...SHADE, looks: green([0x2c4526, 0x36522c, 0x233a20, 0x42602f]), many: 1500, size: 0.07, seed: 23 });
  if (m.level > 0) for (let i = 0; i < (near ? 64 : fine ? 42 : 12); i++) { const a = chance(i * 3.7 + 1), b = chance(i * 5.3 + 2), u = -0.35 - 2.55 * a, o = 1.75 + 2.75 * b, t = 1 - a; aloe(m, f, u, o, 5.42 + 0.5 * t + 0.16 * chance(i * 7.1), 0.4 + 0.14 * chance(i * 2.9), { leaves: 15, slim: 0.72, droop: 1.05, lift: 0.9, tones: [0x5f6c37, 0x737e43, 0x4c5a2d, 0x838a50], tip: 0x8b7544, seed: i * 1.7 }); }
  if (near) for (const [u, o, y, lean] of [[-0.6, 3.35, 6.2, 0.14], [-0.5, 3.6, 6.1, 0.02], [-0.55, 4.75, 5.95, 0.1], [-1.1, 2.2, 5.85, 0.05]]) { m.mesh.bar(f.at(u, o, y - 0.2), f.at(u, o - lean, y + 0.12), 0.007, BARK, 5); m.mesh.bar(f.at(u, o - lean, y + 0.1), f.at(u, o - lean * 1.1, y + 0.3), 0.012, paint(0x3a2c26), 6); }
  // dark red aeoniums at the corner, a spiky young palm by the wall, yellow heads, a red spiky plant, pale fleshy leaves, and daisies in the lawn
  const put = (k, u, o, y, s, t = u * 2.3) => { const [x, z] = xz(f, u, o); return [k, x, z, y, s, t]; };
  if (fine) plant(m.mesh, [put('aeonium', -3.75, 4.15, 5.2, 0.85), put('aeonium', -4.35, 4.3, 5.2, 0.85), put('aeonium', -4.0, 3.75, 5.2, 0.75), put('aeonium', -4.75, 4.45, 5.2, 0.7), put('bronzeflax', -3.1, 3.85, 5.3, 0.55), put('freshaeonium', -4.9, 4.75, 5.22, 0.45), put('freshaeonium', -4.6, 3.6, 5.22, 0.4), put('turfdaisies', -3.4, 2.2, 5.22, 0.9), put('turfdaisies', -4.4, 1.6, 5.22, 0.9)], m.level);
  else if (m.level > 0) leafMound(m, [...xz(f, -4.2, 4.1), 5.2], 0.9, 0.6, { ...SHADE, looks: green([0x3a1c24]), afar: green([0x3d1f28, 0x4a2731]), seed: 29 });
  if (fine) { yellowAeonium(m, f, -3.8, 4.62, 5.98, 0.28, 3); yellowAeonium(m, f, -3.2, 4.2, 5.92, 0.18, 8); for (const [u, o, y, s] of [[-3.0, 4.72, 5.5, 0.85], [-2.6, 4.45, 5.5, 0.7]]) aloe(m, f, u, o, y, s, { leaves: 30, slim: 0.32, droop: 0.3, tones: [0x6d7a4a, 0x7f8a55, 0x5d6a40, 0x8c8a58], tip: 0x9a8a5a }); }
}
// The pavement from the lane to the hotel's steps, brown tar behind a flush kerb with a yellow line (P1568); it runs in under the bay, where no wall stands before the block.
const WALK = [[11.4, 5.5, 4.95], [6, 5.45, 5.0], [3.97, 5.45, 5.05], [3.93, 3.82, 5.06], [0, 3.82, 5.19], [-0.6, 3.9, 5.21], [-0.66, 5.3, 5.2], [-5.4, 5.3, 5.2], [-8.3, 5.75, 5.24], [-16, 5.95, 5.3], [-25, 6.1, 5.36]];
const pavement = (m) => kerbedPavement(m, F, WALK, WALK.map(([u, , y], i) => [u - i * 0.002, u > -5 ? 6.95 : 6.95 - (u + 5) * 0.03, y + 0.02]), { look: of('concrete', 0x857b6c), stone: of('concrete', 0x8b8272), wide: 0.14, drop: 0.07, line: 0.22 });

export const CLARENCE = { 232912386: by(aloes, pavement, (m) => { clarence(m); if (m.level > 1 && gardens.clarence) plant(m.mesh, gardens.clarence, m.level); }) };
