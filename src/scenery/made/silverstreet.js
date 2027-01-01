// Silver Street, Hugh Town: the row of five houses running up from the Bishop and Wolf, 2 Silver Street the nearest to it (OpenStreetMap 992433998, then 992433997, ..996, ..999 and ..995 up the hill).
// P1400 looks along all five, P1381 stands before number 2, P1602 looks back from beside the pub (2018); the backs and roofs from the air in P92, P22 and P1403. Three street cameras and the houses were
// solved together, with the laser survey's roofs and street as ties. One plan, built five times with small differences: rough granite below, small slates of many colours hung above, a pier of single
// stones between neighbours with the rain pipe beside it, a white boarded gablet breaking the eaves over the door. Number 2 is 0.6 m wider, has sashes, and its door stands flush; the others' are set back.
// Not seen, so judged: number 995's doorway and how its windows are divided (it is 25 m from the camera), the doors of 995, 999 and 996 (dark in P1602), the back walls below their windows, the low back
// rooms (outline from the map, height from the survey), the rooms. The bunting across the street is left out.
// u runs along the front from its far (south-east) end, left to right as seen from the street, o out from the granite's face; heights are above mean sea level.
import { PAINTS, ashlar, block, chance, gutter, pipe, ridge, shiplap, slateEdge } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';

const F = new Frame(297.4845, -497.9002, -0.76898, -0.63927);
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const WHITE = gloss(0xeef0ef), CREAM = gloss(0xe6dcb4), BLACK = gloss(0x1b1c1f, 'black'), BROWN = gloss(0x4a3024, 'brown'), RED = gloss(0x5e2f26, 'brown'), STEEL = gloss(0x8f9294, 'grey'), PLATE = gloss(0x4a4038, 'black');
const TONES = [0x8a7f72, 0x7f766b, 0x958979, 0x766e66, 0x897c6c, 0x8f806d, 0x726b64, 0x857b70, 0x83786f].map(lin), GRANITE = of('rubble', 0x887b6b), POINTING = of('concrete', 0x695f54), PIERS = [0x908270, 0x867969, 0x998a75, 0x7e7367, 0x8d7e6b].map((c) => of('concrete', c));
const SLATE = of('slate', 0x4b4b4e), CAP = of('slate', 0x57504a), LICHEN = of('slate', 0x8a7446), VERGE = of('concrete', 0xb3afa5), HUNG = of('slate', 0x737a80), GAP = of('render', 0x23262a), SILL = of('concrete', 0x6f777b), LEAD = of('render', 0x83888c);
const TILE = of('concrete', 0x7e4c3c), STEP = of('concrete', 0x8f8a80), TIMBER = of('boards', 0x5b4032), PAVING = of('concrete', 0x827e75), KERBS = [0x949086, 0x88847b, 0x9e9a8f, 0x8c867c].map((c) => of('concrete', c)), FELT = of('concrete', 0x77797a), POT = of('render', 0xd9d7d0);
// the slates' colours, with how many of a hundred have each: most blue-grey, the rest gone brown, ochre or rust
const SLATES = [[0x7b8187, 26], [0x8a8f93, 20], [0x696f75, 16], [0x9b9c9a, 9], [0x575d63, 8], [0x807a70, 8], [0x6f675e, 5], [0x7f7363, 4], [0x7b6554, 2.5], [0x4c5055, 1.5]].map(([c, n]) => [lin(c), n / 100]);
const SCALLOP = lin(0x7f7c79);
const FOOT = 3.0, MID = -3.65, EDGE = 0.25, BACK = -7.3, LIP = 0.045, PIER = 0.31, REACH = 0.43;

const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [1, 2] }, make: 'sash', paint: WHITE, frame: 0.075, deep: 0.05, ajar: false, sill: false, ...more }), pair = { style: { split: [], grid: [2, 2] } };
const light = (u0, u1, y0, y1, style, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: WHITE, frame: 0.075, deep: 0.005, ajar: false, sill: false, ...more });
const small = (split) => ({ split, vent: [...split, 1].map(() => 0.79), head: [2, 1], grid: [2, 2] });

// Each house from the middle of the pier on its left, `at`, to that of the next, `to`. drop: how much higher it stands than number 2. The openings are in metres from `at`'s pier, heights as at number 2.
const row = (i, id, drop, top, fall, more) => ({ id, at: -0.1 + 6.12 * i, drop, ridge: top, eave: 8.3 + drop, down: fall, foot: 5.59 + drop, seed: 11 + 7 * i, gate: [4.72, 5.93], apex: 4.95, peak: 9.08 + drop, ...more });
const low = (h) => h.at + 0.155, HOUSES = [
  row(0, 992433995, 0.87, 11.77, 0.56, { up: light(1.08, 2.95, 7.02, 8.0, small([1 / 3, 2 / 3])), over: light(4.35, 5.61, 7.04, 8.02, small([0.5])), bow: { paint: CREAM, style: { split: [], net: 'full' } }, leaf: BROWN, wing: [3.75, 6.17, 7.05, 1.65] }),
  row(1, 992433999, 0.49, 11.4, 0.542, { up: light(1.08, 2.95, 7.02, 8.0, small([1 / 3, 2 / 3])), over: light(4.35, 5.61, 7.04, 8.02, small([0.5])), bow: { style: { split: [], vent: [0.8], head: [2, 1], grid: [2, 3] } }, leaf: RED, wing: [9.9, 12.29, 6.6, 1.65] }),
  row(2, 992433996, 0.15, 11.03, 0.563, { up: light(1.08, 2.95, 7.02, 8.0, small([1 / 3, 2 / 3])), over: light(4.35, 5.61, 7.04, 8.02, small([0.5])), bow: { style: { split: [], vent: [0.8], head: [2, 1], grid: [2, 3] } }, leaf: BROWN, wing: [16.0, 18.41, 6.45, 1.65] }),
  row(3, 992433997, 0.03, 10.9, 0.553, { up: light(1.08, 2.95, 7.02, 8.0, { split: [0.37, 0.69], vent: [0, 0.68, 0] }), over: light(4.35, 5.61, 7.04, 8.02, { split: [0.53], vent: [0.68, 0] }), bow: { style: { split: [], vent: [0.78] } }, leaf: WHITE, tiled: true, wing: [22.0, 24.53, 6.5, 1.65] }),
  row(4, 992433998, 0, 10.87, 0.518, { apex: 4.72, peak: 9.14, up: { u0: 1.0, u1: 2.7, y0: 7.1, y1: 8.07 }, over: sash(4.14, 5.3, 7.12, 8.09, { ...pair, deep: 0.005 }), number2: true, wing: [24.53, 27.6, 6.35, 2.95] }),
];
HOUSES.forEach((h, i) => { h.from = i ? low(h) : -0.16; h.to = i < 4 ? low(HOUSES[i + 1]) : 32.2; h.first = !i; h.next = HOUSES[i + 1]; h.before = HOUSES[i - 1]; });
const STREET = [[-1.2, 4.52], [0, 4.44], [3, 4.25], [6, 4.12], [9, 4.01], [12, 3.91], [15, 3.81], [18, 3.73], [21, 3.65], [24, 3.62], [33, 3.6]], line = (pts, u) => { const i = Math.max(1, pts.findIndex(([a]) => a >= u - 1e-6)), [a, p] = pts[i - 1], [b, q] = pts[i]; return p + ((q - p) * (u - a)) / (b - a); }, street = (u) => line(STREET, u);

// From afar a wall is one piece with its windows laid on it: strips too narrow to be drawn at that distance would leave gaps beside them.
export function plain(m, f, { holes = [], ...wall }) { if (m.level >= 1) { m.wall(f, { ...wall, holes }); return; } m.wall(f, wall); for (const h of holes) if (h.style) m.window(f, (wall.o ?? 0) + 0.02, h); }

// Slates hung on a wall one by one, about 16 by 11 cm showing, none quite true, each course breaking the joints of the one below; brown and ochre ones keep company. round: windows with a course of rounded slates under them.
// size: [wide, high] of what shows; uneven: how far their widths differ; bands: heights to cut the wall behind at, where `f` bends it (porthcressaview.js).
export function slates(m, f, { u0, u1, y0, y1, holes, round = [], seed, lip = LIP, size = [0.162, 0.114], uneven = 0.44, tones = SLATES, hung = HUNG, rounded = SCALLOP, bands = [] }) {
  if (m.level < 2) { plain(m, f, { u0, u1, o: lip, y0, top: [[u0, y1], [u1, y1]], look: hung, holes }); return; }
  const near = m.level > 2, high = near ? size[1] : 0.34, wide = near ? size[0] : 0.62; const back = [y0, ...bands, y1]; for (let i = 1; i < back.length; i++) m.wall(f, { u0, u1, o: near ? lip - 0.012 : lip, y0: back[i - 1], top: [[u0, back[i]], [u1, back[i]]], look: near ? GAP : hung, holes: i === back.length - 1 ? holes : [] });
  m.flat(f, [[u0, 0, y0], [u1, 0, y0], [u1, lip + 0.012, y0], [u0, lip + 0.012, y0]], [0, 0, -1], GAP);
  const pick = (n, grey) => { let r = chance(n) * (grey ? 0.79 : 1); for (const [c, share] of tones) if ((r -= share) < 0) return c; return tones[0][0]; };
  for (let y = y0, i = 0; y < y1 - 0.02; y += high, i++) {
    const t = Math.min(y1, y + high);
    for (let u = u0 - wide * (i % 2 ? 0.5 : 0.05) - 0.03 * chance(seed + i), k = 0; u < u1 - 0.01; k++) {
      const n = seed * 3.1 + i * 17.3 + k * 5.9, w = wide * (1 - uneven / 2 + uneven * chance(n)), patch = chance(seed + Math.floor(u / 0.5 + chance(i) * 0.6) * 3.7 + Math.floor(i / 3) * 9.1), c = pick(n + 1, patch < 0.55), tone = 0.86 + 0.26 * chance(n + 2), look = { layer: near ? LAYER.concrete : LAYER.slate, color: c.map((v) => v * tone) };
      let parts = [[Math.max(u0, u) + 0.0035, Math.min(u1, u + w) - 0.0035]]; u += w; const under = near && round.some((r) => t <= r.y0 - 0.02 && t > r.y0 - 0.02 - high && u - w / 2 > r.u0 && u - w / 2 < r.u1);
      let a1 = t; for (const h of holes) if (h.y0 < t - 0.004 && h.y1 > y + 0.004) { if (h.y0 > y + 0.03 && h.u0 < u && h.u1 > u - w) a1 = Math.min(a1, h.y0); else parts = parts.flatMap(([a, b]) => (h.u1 <= a || h.u0 >= b ? [[a, b]] : [[a, h.u0], [h.u1, b]])); }
      for (const [a, b] of parts) {
        if (b - a < 0.012) continue; if (!near) { m.flat(f, [[a, lip + 0.006, y], [b, lip + 0.006, y], [b, lip + 0.006, a1], [a, lip + 0.006, a1]], [0, 1, 0], look); continue; }
        const P = lip + 0.011 + 0.006 * chance(n + 3), e = 0.006 * (chance(n + 4) - 0.5), d = 0.006 * (chance(n + 5) - 0.5), Q = lip - 0.004;
        m.flat(f, [[a, P, y + e], [b, P, y + d], [b, Q, a1 + 0.004], [a, Q, a1 + 0.004]], [0, 1, 0.1], look); m.flat(f, [[a, lip - 0.012, y + e], [b, lip - 0.012, y + d], [b, P, y + d], [a, P, y + e]], [0, 0, -1], GAP);
        if (under) { const c2 = (a + b) / 2, r = (b - a) / 2, O = P + 0.012, drop = 0.055, arc = Array.from({ length: 9 }, (_, j) => { const v = Math.PI * (1 + j / 8); return [c2 + r * Math.cos(v), O, a1 - 0.035 + drop * Math.sin(v)]; }); m.flat(f, [...arc, [b, O - 0.01, a1 + 0.03], [a, O - 0.01, a1 + 0.03]], [0, 1, 0.1], { ...look, color: rounded.map((v) => v * tone) }); }
      }
    }
  }
}

// One dressed stone with a split face: a block, and close to the broken face laid on it.
export function split(m, f, u0, u1, o0, o1, y0, y1, look, seed, swell = 0.024) {
  if (m.level < 3) { block(m, f, u0, u1, o0, o1, y0, y1, look); return; }
  block(m, f, u0, u1, o0, o1 - 0.018, y0, y1, look, { c: 0.012 });
  ashlar(m, f, { u0, u1, o: o1 - 0.03, y0, top: [[u0, y1], [u1, y1]] }, { tones: [look.color], look, mortar: look, high: [y1 - y0, y1 - y0], long: [90, 90], joint: 0.004, rag: 0.026, vary: 0, swell, rough: 0.024, seed });
}

// A pier of single granite stones standing a hand's breadth out of the wall, from the street to the soffit.
export function pier(m, u, y0, y1, seed, w = PIER, { f = F, tones = PIERS, far = GRANITE, foot = FOOT, proud = 0.09, swell } = {}) {
  if (m.level < 2) { m.box(f, u, u + w, -0.02, proud + 0.01, foot, y1, { ...far }); return; }
  m.box(f, u + 0.012, u + w - 0.012, -0.02, proud - 0.012, foot, y1, POINTING);
  for (let y = y0 - 0.1, i = 0; y < y1 - 0.02; i++) { const h = Math.min(y1 - y, 0.2 + 0.26 * chance(seed + i * 3.3)), t = 0.88 + 0.24 * chance(seed + i * 1.7), look = tones[Math.floor(chance(seed + i * 5.1) * tones.length)], j = 0.014 * chance(seed + i * 2.9); split(m, f, u + j, u + w - 0.014 * chance(seed + i * 7.7), -0.02, proud + 0.022 * chance(seed + i), y + 0.007, y + h - 0.007, { ...look, color: look.color.map((v) => v * t) }, seed + i * 3, swell); y += h; }
}

const masonry = (h) => ({ tones: TONES, look: GRANITE, mortar: POINTING, high: [0.13, 0.31], long: [0.17, 0.52], joint: 0.007, rag: 0.03, vary: 0.3, swell: 0.03, rough: 0.022, split: 0.42, seed: h.seed, low: street(h.at + 3) + 0.16 });

// The shallow bow window of the four upper houses: four lights round a curve, 24 cm forward at its middle, on a white sill under a hood of slate, or, with `hood`, a flat white one that high.
export function bow(m, h, { f = F, a = h.at + 1.05, b = h.at + 3.48, y0 = 4.36 + h.drop, y1 = 5.55 + h.drop, rise = 0.24, hood = 0 } = {}) {
  const W = b - a, R = (W * W) / 8 / rise + rise / 2, c = (a + b) / 2, half = Math.asin(W / 2 / R), some = m.level > 0.5, n = 4;
  const at = (i, g = 0, N = n) => { const t = -half + (2 * half * i) / N; return [c + (R + g) * Math.sin(t), (R + g) * Math.cos(t) - R + rise]; };
  for (let i = 0; i < n; i++) {
    const [u, o] = at(i), [v, p] = at(i + 1), P = f.at(u, o, 0), Q = f.at(v, p, 0), side = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), L = Math.hypot(v - u, p - o);
    m.window(side, -0.03, light(0, L, y0, y1, 'one', { frame: 0.07, ...h.bow }));
  }
  const N = m.level > 2 ? 12 : 4, ring = (g, y) => Array.from({ length: N + 1 }, (_, i) => { const [u, o] = at(i, g, N); return [u, Math.max(0, o), y]; }), paint = h.bow.paint ?? WHITE;
  const band = (g, y, k, z, look) => { const p = ring(g, y), q = ring(k, z); for (let i = 0; i < N; i++) m.flat(f, [p[i], p[i + 1], q[i + 1], q[i]], [0, 1, g > k ? 0.8 : 0], look); };
  if (!some) return;
  band(0.06, y0 - 0.12, 0.06, y0 - 0.015, paint); band(0.06, y0 - 0.015, -0.02, y0 + 0.012, paint); m.flat(f, ring(0.06, y0 - 0.12), [0, 0, -1], paint);
  band(0.045, y1 - 0.03, 0.045, y1 + 0.03, paint); m.flat(f, ring(0.045, y1 - 0.03), [0, 0, -1], paint);
  if (hood) { band(0.05, y1 + 0.03, 0.1, y1 + 0.1, paint); band(0.1, y1 + 0.1, 0.1, y1 + hood, paint); band(0.1, y1 + hood, 0.02, y1 + hood + 0.03, paint); m.flat(f, ring(0.02, y1 + hood + 0.03), [0, 0, 1], paint); return; }
  const p = ring(0.07, y1 + 0.03), top = y1 + 0.2; for (let i = 0; i < N; i++) { const [u] = p[i], [v] = p[i + 1], look = { ...HUNG, color: HUNG.color.map((k) => k * (0.85 + 0.3 * chance(h.seed + i))) }; m.flat(f, [p[i], p[i + 1], [v, LIP + 0.014, top], [u, LIP + 0.014, top]], [0, 1, 0.8], look); }
  m.flat(f, ring(0.07, y1 + 0.03), [0, 0, -1], paint);
}

// The doorway set back beside the next pier: a side of big squared stones, a glazed door with a plain white strip on its left, a step.
function doorway(m, h) {
  const f = F, [a, b] = h.gate.map((u) => h.at + u), y0 = 3.76 + h.drop, y1 = h.foot, some = m.level > 0.5, near = m.level > 2, ground = Math.min(y0 - 0.05, street(b) + 0.02), side = f.across(a, 0, 1), far = f.across(b, 0, -1);
  if (m.level > 1) m.wall(side, { u0: 0, u1: REACH, o: -0.012, y0: FOOT, top: [[0, y1], [REACH, y1]], look: POINTING });
  if (m.level > 1) for (let y = ground - 0.15, i = 0; y < y1 - 0.02; i++) { // the big stones, right through the wall's thickness
    const z = Math.min(y1, y + 0.26 + 0.17 * chance(h.seed + i * 4.1)), two = chance(h.seed + i * 2.3) < 0.3 ? 0.2 + 0.08 * chance(i) : 0; for (const [p, q] of two ? [[0.0, two], [two, REACH]] : [[0, REACH]]) { const look = PIERS[Math.floor(chance(h.seed + i * 3.9 + p) * PIERS.length)], t = 0.8 + 0.22 * chance(h.seed + i + p); split(m, side, p + 0.005, q - 0.005, -0.03, 0.016, y + 0.006, z - 0.006, { ...look, color: look.color.map((v) => v * t) }, h.seed + i * 5); } y = z;
  } else m.wall(side, { u0: 0, u1: REACH, y0: FOOT, top: [[0, y1], [REACH, y1]], look: GRANITE });
  m.wall(far, { u0: -REACH, u1: 0, y0: FOOT, top: [[-REACH, y1], [0, y1]], look: GRANITE }); m.flat(f, [[a, 0.02, y1], [b, 0.02, y1], [b, -REACH, y1], [a, -REACH, y1]], [0, 0, -1], WHITE);
  m.box(f, a, b, -REACH, h.tiled ? 0.03 : -0.02, FOOT, y0 - 0.03, h.tiled ? TILE : STEP); if (near && h.tiled) for (let u = a + 0.15; u < b; u += 0.15) m.box(f, u - 0.003, u + 0.003, -REACH, 0.032, y0 - 0.17, y0 - 0.028, STEP);
  const frame = h.leaf === WHITE ? WHITE : h.leaf; m.flat(f, [[a, -REACH, y0 - 0.05], [b, -REACH, y0 - 0.05], [b, -REACH, y1], [a, -REACH, y1]], [0, 1, 0], frame); if (some) m.box(f, a, a + 0.25, -REACH, -REACH + 0.05, y0 - 0.03, y1, frame);
  m.window(f, -REACH + 0.015, { u0: a + 0.25, u1: b, y0: y0 - 0.03, y1, style: 'door', leaf: 'glazed', panes: h.leaf === WHITE ? [1, 2] : [1, 1], paint: h.leaf, frame, step: false, lock: 'left', metal: STEEL, plate: false });
}

// Number 2: three sashes side by side in one frame, up and down, and the door flush with the wall.
const TWO = { up: [[1.0, 1.485], [1.485, 2.28], [2.28, 2.7]], low: [[1.6, 2.12], [2.12, 3.22], [3.22, 3.7]], door: [5.42, 6.35] };
const three = (h, spans, y0, y1, deep) => spans.map(([a, b], i) => sash(h.at + a, h.at + b, y0, y1, { ...(i === 1 && pair), deep, frame: 0.085 }));

function front(m, h) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, at = h.at, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), lift = (w) => ({ ...w, u0: at + w.u0, u1: at + w.u1, y0: w.y0 + h.drop, y1: w.y1 + h.drop });
  const S = h.eave - 0.155, end = h.next ? h.next.at : 31.22, up = h.number2 ? three(h, TWO.up, 7.1, 8.07, 0.005) : [lift(h.up)], over = h.number2 ? { ...h.over, u0: at + h.over.u0, u1: at + h.over.u1 } : lift(h.over); over.y1 = Math.min(over.y1, S);
  const door = { u0: at + TWO.door[0], u1: at + TWO.door[1], y0: 3.77, y1: 5.59, style: 'door', leaf: 'glazed', panes: [2, 2], paint: WHITE, step: false, sill: false, deep: 0.05, lock: 'left', metal: STEEL, plate: [0.1, 0.18], platelook: PLATE };
  const bare = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: null, sill: false, deep: 0.02 }), holes = h.number2 ? [...three(h, TWO.low, 4.42, 5.58, 0.05), door] : [bare(at + 1.08, at + 3.45, 4.38 + h.drop, 5.55 + h.drop), bare(at + h.gate[0], at + h.gate[1], street(at + 5) - 0.1, h.foot + 0.02)];
  if (m.level < 1) { plain(m, f, { u0: h.from, u1: h.to, y0: FOOT, top: [[h.from, h.eave + 0.15], [h.to, h.eave + 0.15]], look: GRANITE, holes: holes.filter((w) => w.style) }); }
  else ashlar(m, f, { u0: h.from, u1: h.to, y0: FOOT, top: [[h.from, h.foot + 0.03], [h.to, h.foot + 0.03]], holes }, masonry(h));
  // the slates between the piers, and the wall behind the piers' heads
  const a = at + PIER - 0.03, b = end + 0.03; slates(m, f, { u0: a, u1: b, y0: h.foot, y1: S, holes: [...up, over, bare(over.u0, over.u1, over.y1 - 0.001, S)], round: h.number2 ? [{ ...up[0], u1: up[2].u1 }, over] : [], seed: h.seed });
  if (m.level >= 1) for (const [p, q] of [[h.from, a], [b, h.to]]) m.wall(f, { u0: p, u1: q, o: 0.02, y0: h.foot, top: [[p, S], [q, S]], look: GRANITE });
  pier(m, at, street(at), S, h.seed); if (h.number2) pier(m, 31.22, street(31), S, 77, 0.34);
  if (some) for (const w of [{ ...up[0], u1: up.at(-1).u1 }, over]) box(w.u0 - 0.035, w.u1 + 0.035, 0, LIP + 0.085, w.y0 - 0.045, w.y0 + 0.004, WHITE);
  if (h.number2) {
    if (some) box(at + 1.42, at + 3.68, -0.03, 0.12, 4.33, 4.42, SILL); box(at + 5.36, at + 6.4, -0.05, 0.05, 3.69, 3.77, TIMBER); if (some) box(at + 5.48, at + 6.29, -0.06, -0.015, 3.77, 3.825, WHITE); if (some) box(at + 5.4, at + 6.36, -0.05, 0.03, 3.5, 3.69, POINTING);
    if (near) { const pts = [[-0.03, 0.03], [-0.02, 0.05], [0.005, 0.056], [0.028, 0.044], [0.03, 0.022], [-0.032, -0.05], [0.034, -0.05]]; block(m, f, at + 5.12, at + 5.33, -0.02, 0.056, 4.81, 5.04, PIERS[1], { c: 0.02 }); for (let i = 1; i < pts.length; i++) { const p = (v) => f.at(at + 5.225 + v[0], 0.057, 4.925 + v[1]); m.mesh.bar(p(pts[i - 1]), p(pts[i]), 0.0065, PLATE, 5); } } // its number, cut in a stone by the door
  } else { bow(m, h); if (m.level < 1) m.flat(f, [[at + h.gate[0], 0.03, 3.7 + h.drop], [at + h.gate[1], 0.03, 3.7 + h.drop], [at + h.gate[1], 0.03, h.foot], [at + h.gate[0], 0.03, h.foot]], [0, 1, 0], h.leaf); else doorway(m, h); }
  // the eaves, broken by the gablet
  const l = over.u0 - 0.01, r = over.u1 + 0.01, parts = [[h.from, l], [r, h.to]], E = h.eave;
  for (const [p, q] of parts) {
    m.flat(f, [[p, 0, S], [q, 0, S], [q, 0.2, S], [p, 0.2, S]], [0, 0, -1], WHITE); m.flat(f, [[p, 0.2, S - 0.01], [q, 0.2, S - 0.01], [q, 0.2, E], [p, 0.2, E]], [0, 1, 0], WHITE);
    for (const [s, u] of [[-1, p], [1, q]]) m.flat(f, [[u, -0.05, S - 0.01], [u, 0.2, S - 0.01], [u, 0.2, E], [u, -0.05, E + 0.17]], [s, 0, 0], WHITE);
    if (near) gutter(m, f, p - 0.02, q + 0.02, 0.2, E - 0.01, BLACK); else if (some) box(p, q, 0.2, 0.31, E - 0.07, E - 0.005, BLACK);
  }
  const flow = (u) => { if (near) pipe(m, f, u, LIP - 0.01, street(u) + 0.04, E - 0.05, BLACK, 0.25); else if (fine) m.pipe(f, u, 0, street(u), E - 0.1, BLACK); }; flow(at + PIER + 0.07); if (h.number2) flow(31.13);
  gablet(m, h, over, S);
}

// The gablet: white boards over the window, up into a steep little roof of its own that runs back into the slates.
function gablet(m, h, w, S) {
  const f = F, c = h.at + h.apex, near = m.level > 2, g = [w.u0 - c - 0.035, w.u1 - c + 0.035], y0 = h.eave + 0.05, top = h.peak, main = (h.ridge - h.eave) / (EDGE - MID), o = LIP + 0.01, reach = (y) => EDGE - (y - h.eave) / main, Y = (d) => top - ((top - y0) * Math.abs(d)) / Math.abs(d < 0 ? g[0] : g[1]);
  const foot = w.y1, P = [[w.u0, foot], [w.u1, foot], [w.u1, Y(g[1] - 0.035)], [c, top], [w.u0, Y(g[0] + 0.035)]]; m.flat(f, P.map(([u, y]) => [u, o, y - (y > S ? 0.02 : 0)]), [0, 1, 0], WHITE);
  const span = (y) => (y < y0 ? [w.u0, w.u1] : [c + (g[0] * (top - y)) / (top - y0) + 0.01, c + (g[1] * (top - y)) / (top - y0) - 0.01]); shiplap(m, f, { o, y0: foot, y1: top - 0.06, span }, WHITE, { high: 0.158, thick: 0.014, seed: h.seed, vary: 0.03 });
  for (const s of [0, 1]) {
    const d = g[s], u = c + d, e = 0.13, T = 0.035, way = s ? 1 : -1; // one side: slates, the white board under their edge, and the slates' own edge
    m.flat(f, [[c, e, top + T], [c, reach(top) - 0.05, top + T], [u, reach(y0) - 0.05, y0 + T], [u, e, y0 + T]], [way, 0, 0.7], CAP); m.flat(f, [[c, e, top], [c, e, top + T], [u, e, y0 + T], [u, e, y0]], [0, 1, 0], CAP); m.flat(f, [[c, e, top], [c, o, top], [u, o, y0], [u, e, y0]], [-way, 0, -1], WHITE);
    if (m.level > 0.5) block(m, f, 0, Math.abs(d), o, 0.105, -0.115, 0, WHITE, { c: 0.004, back: true, way: ([a, p, y]) => [c + way * a, p, top - ((top - y0) * a) / Math.abs(d) + y] });
    m.flat(f, [[u, o - 0.05, y0 - 0.12], [u, 0.13, y0 - 0.12], [u, 0.13, y0 + T], [u, o - 0.05, y0 + T]], [way, 0, 0], WHITE);
    if (near) for (let i = 1; i < 7; i++) { const q = i / 7, y = top + T - (top - y0) * q; m.mesh.bar(f.at(c + d * q, e, y + 0.002), f.at(c + d * q, reach(y), y + 0.002), 0.005, CAP, 4); }
  }
  if (m.level > 1) m.mesh.bar(f.at(c, 0.14, top + 0.045), f.at(c, reach(top) - 0.05, top + 0.045), 0.035, h.number2 ? CAP : LICHEN, near ? 8 : 5);
}

function roof(m, h) {
  const f = F, fine = m.level > 1, near = m.level > 2, a = h.from, b = h.to, main = (h.ridge - h.eave) / (EDGE - MID), T = 0.03, hi = (o) => h.eave + (EDGE - o) * main + T, w = h.over, l = h.at + w.u0 - 0.01, r = h.at + w.u1 + 0.01, E2 = -7.65, back = h.ridge - h.down * (MID - E2);
  for (const [p, q, o] of [[a, l, EDGE], [l, r, -0.1], [r, b, EDGE]]) { m.flat(f, [[p, o, hi(o)], [q, o, hi(o)], [q, MID, h.ridge + T], [p, MID, h.ridge + T]], [0, main, 1], { ...SLATE, whole: true }); if (o > 0) { m.flat(f, [[p, o, h.eave - 0.02], [q, o, h.eave - 0.02], [q, o, h.eave + T], [p, o, h.eave + T]], [0, 1, 0], SLATE); if (near) slateEdge(m, f, p, q, o, hi(o), main, SLATE); } }
  m.flat(f, [[a, E2, back + T], [b, E2, back + T], [b, MID, h.ridge + T], [a, MID, h.ridge + T]], [0, -h.down, 1], { ...SLATE, whole: true }); m.flat(f, [[a, E2, back - 0.15], [b, E2, back - 0.15], [b, E2, back + T], [a, E2, back + T]], [0, -1, 0], WHITE); m.flat(f, [[a, E2, back - 0.15], [b, E2, back - 0.15], [b, BACK, back - 0.15], [a, BACK, back - 0.15]], [0, 0, -1], WHITE);
  if (near) gutter(m, f.back(0, 0), -b, -a, -E2, back - 0.01, BLACK); if (fine) ridge(m, f, a, b, MID, h.ridge + 0.08, main, SLATE);
  // where it stands above the next roof down the hill, and at the free end, its edge is pale cement
  const edge = (u, s, deep) => { m.flat(f, [[u, EDGE, h.eave - deep], [u, EDGE, h.eave + T], [u, MID, h.ridge + T], [u, MID, h.ridge - deep]], [s, 0, 0], VERGE); m.flat(f, [[u, E2, back - deep], [u, E2, back + T], [u, MID, h.ridge + T], [u, MID, h.ridge - deep]], [s, 0, 0], VERGE); if (fine) for (const [o, y] of [[EDGE, h.eave], [E2, back]]) m.mesh.bar(f.at(u, o, y + T), f.at(u, MID, h.ridge + T), 0.028, VERGE, near ? 6 : 4); };
  if (h.next) edge(b, 1, 0.5); if (h.first) edge(a, -1, 0.14);
  // one small white flue by the ridge
  if (fine) { const u = h.at + 2.85, o = MID - 0.3, bar = (p, q, R, look) => m.mesh.bar(f.at(u, o, h.ridge + p), f.at(u, o, h.ridge + q), R, look, near ? 12 : 6); bar(-0.25, 0.58, 0.075, POT); bar(0.62, 0.7, 0.11, POT); bar(0.5, 0.64, 0.05, BLACK); bar(-0.25, -0.02, 0.12, LEAD); } else if (m.level > 0.5) m.box(f, h.at + 2.77, h.at + 2.93, MID - 0.38, MID - 0.22, h.ridge - 0.2, h.ridge + 0.68, POT);
}

function behind(m, h) {
  const f = F, B = f.back(0, 0), base = street(h.at + 3), back = h.ridge - h.down * (MID + 7.65) - 0.15, head = back + (m.level < 1 ? 0.3 : 0), u = (s) => -(h.at + s), some = m.level > 0.5, main = (h.ridge - h.eave) / (EDGE - MID), y = back - 1.2;
  const wide = light(u(2.8), u(0.95), y, back - 0.12, { split: [1 / 3, 2 / 3] }, { deep: 0.04 }), two = light(u(5.75), u(4.75), y + 0.25, back - 0.12, { split: [0.5] }, { deep: 0.04 }), [w0, w1, top, out] = h.wing, inWing = (p, q) => q > -w1 && p < -w0, kitchen = light(u(2.9), u(1.5), base + 1.1, base + 2.1, { split: [0.5] }, { deep: 0.1, sill: true });
  plain(m, B, { u0: -h.to, u1: -h.from, o: -BACK, y0: base + 2.45, top: [[-h.to, head], [-h.from, head]], look: HUNG, holes: [wide, two] }); plain(m, B, { u0: -h.to, u1: -h.from, o: -BACK, y0: FOOT, top: [[-h.to, base + 2.45], [-h.from, base + 2.45]], look: GRANITE, holes: inWing(kitchen.u0, kitchen.u1) ? [] : [kitchen] });
  if (some) for (const w of [wide, two]) m.box(B, w.u0 - 0.04, w.u1 + 0.04, 7.28, 7.38, w.y0 - 0.05, w.y0, WHITE, { under: true });
  // the low flat-roofed room built on behind
  const O = 7.3 + out, L = f.across(w0, 0, -1), R = f.across(w1, 0, 1), c = -(w0 + w1) / 2; plain(m, B, { u0: -w1, u1: -w0, o: O, y0: FOOT, top: [[-w1, top], [-w0, top]], look: GRANITE, holes: [light(c - 0.5, c + 0.5, base + 1.05, base + 2.05, { split: [0.5] }, { deep: 0.1, sill: true })] });
  m.wall(L, { u0: -O, u1: BACK, y0: FOOT, top: [[-O, top], [BACK, top]], look: GRANITE }); m.wall(R, { u0: 7.3, u1: O, y0: FOOT, top: [[7.3, top], [O, top]], look: GRANITE }); m.box(f, w0 - 0.06, w1 + 0.06, -O - 0.08, BACK, top - (m.level < 1 ? 0.2 : 0.02), top + 0.14, WHITE, { under: true, back: true }); m.flat(f, [[w0, -O, top + 0.145], [w1, -O, top + 0.145], [w1, BACK, top + 0.145], [w0, BACK, top + 0.145]], [0, 0, 1], FELT);
  if (h.first) { const g = f.across(0, 0, -1), t = [[BACK, back], [MID, h.ridge - 0.05], [0, h.eave + EDGE * main - 0.02]], wall = { u0: BACK, u1: 0, o: 0.1, y0: FOOT, top: t }; if (m.level > 2) ashlar(m, g, wall, { ...masonry(h), swell: 0, high: [0.2, 0.4], long: [0.25, 0.7], seed: 5 }); else m.wall(g, { ...wall, look: GRANITE }); }
}

// The pavement before each house: concrete, 2 m wide, behind a kerb of granite.
function pavement(m, from, to) {
  const f = F, n = m.level > 1 ? Math.round((to - from) / 0.95) : 2, at = (i) => from + ((to - from) * i) / n, W = 2.1;
  for (let i = 0; i < n; i++) {
    const a = at(i), b = at(i + 1), p = street(a), q = street(b), look = KERBS[(i * 7) % 4]; m.flat(f, [[a, -0.05, p + 0.02], [b, -0.05, q + 0.02], [b, W - 0.14, q - 0.02], [a, W - 0.14, p - 0.02]], [0, 0, 1], { ...PAVING, whole: true }); if (m.level < 1) continue; const j = m.level > 1 ? 0.005 : 0;
    m.flat(f, [[a + j, W - 0.135, p - 0.012], [b - j, W - 0.135, q - 0.012], [b - j, W - 0.012, q - 0.018], [a + j, W - 0.012, p - 0.018]], [0, 0, 1], look); m.flat(f, [[a + j, W - 0.012, p - 0.018], [b - j, W - 0.012, q - 0.018], [b - j, W, q - 0.35], [a + j, W, p - 0.35]], [0, 1, 0], look);
  }
  if (from < 0) m.flat(f, [[from, 0, street(from)], [from, W, street(from) - 0.02], [from, W, 3.9], [from, 0, 3.9]], [-1, 0, 0], KERBS[0]);
}

// The survey's ground stands a hand higher than the pavement here and there: it is sunk under it, 4 m at a time (feet.js).
export const SILVER_FEET = [-0.4, 3.6, 7.6, 11.6, 15.6, 19.6, 23.6, 27.6].map((u) => ({ floor: street(u + 4) - 0.1, ring: [[u, -0.6], [u + 4, -0.6], [u + 4, 1.75], [u, 1.75]].map(([a, o]) => { const [x, , z] = F.at(a, o, 0); return [x, z]; }) }));

const made = (h) => (mesh, level, b, Maker) => { const m = new Maker(mesh, level); front(m, h); roof(m, h); behind(m, h); pavement(m, h.first ? -0.4 : h.from, h.next ? h.to : 31.9); };
export const SILVER_STREET = Object.fromEntries(HOUSES.map((h) => [h.id, made(h)]));
