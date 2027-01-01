// Rosevean House, Church Road, Hugh Town (OpenStreetMap 992433889), and its twin under the same roof (992433890): white, two storeys and dormers, blue woodwork, two-storey bays with a skirt of hung slates,
// and a wing behind with a paved court. P1427 (the door and bay), P43 (June 2018, both fronts from the gate) and P1498 (the back) were solved together with the survey's roofs, within 3.2 pixels.
// Not seen, so judged: the windows in this house's own front dormer (P43 shows the twin's; the harbour views only that it has some), most of both back dormers, the twin's court, wing side and back wall.
// u runs along both fronts from the join with the cream house, seen from the road, and they meet at 6.95; o out to the road; heights are above mean sea level.
import { PAINTS, block, chance, dentils, gutter, moulding, outset, pipe, ridge, rolltiles } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { granite, oldBoards, slated } from '../recipes.js';
import { lettering } from './lettering.js';
import { plant } from '../garden.js';
import own from './own.gen.js';

const F = new Frame(691.659, -518.674, -0.7938, -0.6083), B = F.back(0, 0), J = 6.95, END = 13.9, of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const WALL = of('render', 0xf0eff0), GREY = of('render', 0xa59c86), TAR = of('render', 0x1d1d20), WHITE = gloss(0xf3f4f4), NAVY = gloss(0x121e40, 'black'), BLUE = gloss(0x1b3568, 'black'), IRON = gloss(0x17181b, 'black'), HUNG = of('slate', 0x2b2c31), FELT = of('concrete', 0xb5b8b8), LEAD = of('concrete', 0x77828c), BROWN = of('boards', 0x4a3a30), FLAG = [0x625c54, 0x6a645b, 0x59544d, 0x70695f, 0x655e54].map((h) => of('concrete', h)), BED = of('concrete', 0x4b4943), CEMENT = of('concrete', 0x8d877c), COPE = of('concrete', 0xc9c6bb), BRICK = [0x8a4a33, 0x7c3f2d, 0x96553b, 0x6f392b, 0x9c6044].map((h) => of('concrete', h)), MORTAR = of('concrete', 0xa79b89), GREYPIPE = gloss(0xcdd2d6), DISH = gloss(0x6e7377, 'grey');
const RUBBLE = { tones: [0xa08f74, 0x8c7c64, 0xb09f83, 0x7b6d58, 0x9a8468, 0xa98f6a].map(lin), look: of('rubble', 0x95856b), mortar: of('concrete', 0x8a7d69), high: [0.14, 0.26], long: [0.2, 0.5], rag: 0.06, joint: 0.014, swell: 0.035, rough: 0.02, split: 0.3, vary: 0.26, fill: true };
const TILES = [0x54403a, 0x4b3833, 0x5d4840, 0x493a36].map(lin), ROOF = of('concrete', 0x513e37), TILE = of('concrete', 0x4f3c35);
const MID = -5.42, RIDGE = 20.24, EDGE = 0.26, EAVE = 16.96, REAR = -10.85, LIP = -11.02, LOW = 16.58, UP = (RIDGE - EAVE) / (EDGE - MID), DOWN = (RIDGE - LOW) / (MID - LIP), onFront = (o) => RIDGE - UP * (o - MID), onBack = (o) => RIDGE - DOWN * (MID - o);
const light = (u0, u1, y0, y1, grid, more = {}) => ({ u0, u1, y0, y1, make: 'sash', paint: WHITE, frame: 0.075, deep: 0.13, ajar: false, sill: false, ...more, style: { split: [], grid, ...more.style } });
const casement = (u0, u1, y0, y1, style, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.07, ajar: false, sill: false, ...more });
const quad = (m, f, pts, way, look) => m.flat(f, pts, way, { ...look, whole: true });

// A bay of two storeys from u0 to u1, its slates brown-black and its sill white, or (the twin's) grey with lichen under a blue sill.
function bay(m, u0, u1, twin) {
  const f = F, deep = 0.85, splay = 0.56, plan = [[u0, 0], [u0 + splay, deep], [u1 - splay, deep], [u1, 0]], fine = m.level > 1, near = m.level > 2, side = { deep, splay, look: WHITE, post: twin ? 0.15 : 0.085, top: false, teeth: false, style: { split: [], grid: [1, 2], net: twin } };
  m.sashBay(f, 0, { ...side, u0, u1, y0: 11.0, y1: 13.6, rail: 0.05, head: 0.3, foot: { y: 10.3, look: WALL, in: 0.03 } });
  m.sashBay(f, 0, { ...side, u0, u1, y0: 14.47, y1: 16.5, rail: 0.05, head: 0.36, style: { split: [], grid: [1, 2], net: 'full' } });
  const ring = (g, y) => outset(plan, g).map(([u, o]) => [u, o, y]), lid = (g, y, look, way) => m.flat(f, ring(g, y), [0, 0, way], look);
  const band = (g0, y0, g1, y1, look) => { const P = ring(g0, y0), Q = ring(g1, y1); for (let k = 1; k < 4; k++) { const du = P[k][0] - P[k - 1][0], d = P[k][1] - P[k - 1][1]; m.flat(f, [P[k - 1], P[k], Q[k], Q[k - 1]], [-d, du, 0], look); } };
  band(-0.02, 10.3, -0.02, 10.78, TAR);
  if (!fine) { band(0.06, 13.36, 0.3, 13.66, NAVY); band(0.05, 16.24, 0.33, 16.9, NAVY); }
  else for (const [line, a, b] of [[[[0.005, 13.34], [0.045, 13.34], [0.045, 13.46], [0.08, 13.48], [0.1, 13.53], [0.23, 13.58], [0.25, 13.62], [0.3, 13.645]], 13.385, 13.44], [[[0.005, 16.22], [0.045, 16.22], [0.045, 16.4], [0.09, 16.43], [0.115, 16.52], [0.26, 16.66], [0.28, 16.76], [0.34, 16.8], [0.34, 16.9]], 16.3, 16.36]]) { moulding(m, f, plan, line, NAVY); dentils(m, f, plan, 0.045, a, b, WHITE, { pitch: 0.115, out: 0.035 }); }
  lid(0.33, 13.645, NAVY, -1); band(0.332, 13.643, 0.332, 13.675, NAVY); lid(0.34, 16.91, twin ? BLUE : LEAD, 1); if (twin) band(0.082, 14.44, 0.082, 14.53, BLUE);
  // the skirt: slates hung on three slopes that flare a little to the foot
  const T = (twin ? [0x77756e, 0x6a6861, 0x85827a, 0x5d5b56, 0x928e80] : [0x2b2423, 0x261f1e, 0x312826, 0x241f21]).map(lin), far = of('slate', twin ? 0x74726b : 0x322b2a), line = near ? [[0.33, 13.66], [0.2, 13.95], [0.11, 14.23], [0.05, 14.5]] : [[0.33, 13.66], [0.05, 14.5]];
  for (let i = 1; i < line.length; i++) band(line[i - 1][0] - (near ? 0.012 : 0), line[i - 1][1], line[i][0] - (near ? 0.012 : 0), line[i][1], far); if (!near) return;
  const out = (t) => { const x = t * 3, i = Math.min(2, Math.floor(x)), k = x - i; return [line[i][0] + (line[i + 1][0] - line[i][0]) * k, line[i][1] + (line[i + 1][1] - line[i][1]) * k]; }, rows = twin ? 9 : 12;
  for (let j = rows - 1; j >= 0; j--) { const [g, y] = out(j / rows), [h, z] = out(Math.min(1, (j + 1.15) / rows)), P = ring(g + 0.006, y), Q = ring(h - 0.004, z);
    for (let k = 1; k < 4; k++) { const w = Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]), n = Math.max(2, Math.round(w / 0.19)), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), way = [-(P[k][1] - P[k - 1][1]), P[k][0] - P[k - 1][0], 0.25];
      for (let i = -1; i < n; i++) { const s = j * 31.7 + i * 5.3 + k * 91 + u0, a = Math.max(0, (i + (j % 2) / 2) / n), b = Math.min(1, (i + 1 + (j % 2) / 2) / n); if (b - a < 0.01) continue; const e = 0.004 / w, drop = [0, 0, -0.008 * chance(s + 1)], c = T[Math.floor(chance(s) * T.length)].map((v) => v * (0.85 + 0.3 * chance(s + 2))), p = mix(P[k - 1], P[k], a + e).map((v, i2) => v + drop[i2]), q = mix(P[k - 1], P[k], b - e).map((v, i2) => v + drop[i2]); m.flat(f, [p, q, mix(Q[k - 1], Q[k], b - e), mix(Q[k - 1], Q[k], a + e)], way, { layer: LAYER.concrete, color: c }); } } }
  band(0.075, 14.42, 0.075, 14.475, twin ? BLUE : WHITE);
}

// The blue bracket with a carved white flower that stands over each door and upstairs window.
function bracket(m, u, y) {
  const b = (a, c, p, h, t, look, e = 0.006) => block(m, F, u + a, u + c, 0, p, y + h, y + t, look, { c: e }); if (m.level < 2) return;
  b(-0.105, 0.105, 0.1, 0.3, 0.35, NAVY); b(-0.085, 0.085, 0.07, 0.265, 0.3, NAVY); b(-0.065, 0.065, 0.045, 0, 0.265, NAVY); if (m.level < 3) { b(-0.03, 0.03, 0.05, 0.05, 0.24, WHITE); return; }
  for (let i = 0; i < 5; i++) { const t = (i / 5) * 6.283 + 0.31; b(Math.cos(t) * 0.024 - 0.014, Math.cos(t) * 0.024 + 0.014, 0.058, 0.2 + Math.sin(t) * 0.024 - 0.014, 0.2 + Math.sin(t) * 0.024 + 0.014, WHITE, 0.005); } b(-0.005, 0.005, 0.055, 0.03, 0.18, WHITE, 0.002);
  for (const [h, s] of [[0.055, 1], [0.055, -1], [0.1, 1], [0.1, -1], [0.14, 1], [0.14, -1]]) m.flat(F, [[u, 0.054, y + h], [u + s * 0.04, 0.056, y + h + 0.035], [u + s * 0.03, 0.056, y + h + 0.005]], [0, 1, 0], WHITE);
}

// The front door in its deep opening: four long panels in white mouldings on blue, a light over it, and a blue step.
function doorway(m, a, b, twin) {
  const f = F, O = -0.25, y0 = 10.8, y1 = 13.33, fine = m.level > 1, near = m.level > 2, B2 = (u0, u1, o0, o1, p, q, look, c = 0.004) => block(m, f, u0, u1, o0, o1, p, q, look, { c }), l = a + 0.02, r = b - 0.02;
  m.box(f, a - 0.02, b + 0.02, O - 0.02, twin ? 0.08 : 0.3, 10.5, y0 + 0.006, BLUE, { under: true });
  if (!fine) { m.flat(f, [[a, O, y0], [b, O, y0], [b, O, y1], [a, O, y1]], [0, 1, 0], BLUE); if (m.level > 0.5) for (const s of [0, 1]) m.flat(f, [[l + 0.09 + s * 0.5, O + 0.01, y0 + 0.4], [l + 0.43 + s * 0.5, O + 0.01, y0 + 0.4], [l + 0.43 + s * 0.5, O + 0.01, 12.74], [l + 0.09 + s * 0.5, O + 0.01, 12.74]], [0, 1, 0], of('render', 0x8f9dbb)); return; }
  m.flat(f, [[a, O - 0.02, y0], [b, O - 0.02, y0], [b, O - 0.02, y1], [a, O - 0.02, y1]], [0, 1, 0], BLUE);
  for (const [p, q] of [[a, l], [r, b]]) if (q - p > 0.03) B2(p, q, O - 0.02, O + 0.03, y0, y1, BLUE); B2(l, l + 0.06, O - 0.02, O + 0.08, y0, y1, BLUE); B2(r - 0.05, r, O - 0.02, O + 0.08, y0, y1, BLUE); B2(l + 0.06, r - 0.05, O - 0.02, O + 0.08, y1 - 0.09, y1, BLUE); B2(l + 0.06, r - 0.05, O - 0.02, O + 0.08, 12.82, 12.9, BLUE);
  m.window(f, O + 0.02, { u0: l + 0.05, u1: r - 0.04, y0: 12.88, y1: y1 - 0.07, style: 'one', make: 'casement', paint: BLUE, frame: 0.015, ajar: false });
  const p = l + 0.065, q = r - 0.055, c = (p + q) / 2; B2(p, q, O - 0.02, O + 0.03, y0 + 0.02, 12.81, BLUE); B2(p, q, O + 0.02, O + 0.05, y0 + 0.02, y0 + 0.13, BLUE);
  for (const [h, t] of [[11.19, 11.6], [11.84, 12.74]]) for (const s of [0, 1]) { const g = s ? c + 0.055 : p + 0.065, e = s ? q - 0.065 : c - 0.055; if (!near) { for (const [g0, g1, h0, h1] of [[g, g + 0.04, h, t], [e - 0.04, e, h, t], [g, e, h, h + 0.04], [g, e, t - 0.04, t]]) m.flat(f, [[g0, O + 0.035, h0], [g1, O + 0.035, h0], [g1, O + 0.035, h1], [g0, O + 0.035, h1]], [0, 1, 0], WHITE); continue; }
    for (const [w, d] of [[0, 0.048], [0.018, 0.058], [0.036, 0.042]]) for (const [g0, g1, h0, h1] of [[g + w, g + w + 0.018, h + w, t - w], [e - w - 0.018, e - w, h + w, t - w], [g + w, e - w, h + w, h + w + 0.018], [g + w, e - w, t - w - 0.018, t - w]]) B2(g0, g1, O + 0.02, O + d, h0, h1, WHITE, 0.003); }
  if (twin) return;
  const knob = (u, y, rad, look, d = 0.05) => { B2(u - rad * 0.5, u + rad * 0.5, O + 0.02, O + 0.03 + d * 0.7, y - rad * 0.5, y + rad * 0.5, look, rad * 0.3); B2(u - rad, u + rad, O + 0.03 + d * 0.4, O + 0.035 + d, y - rad, y + rad, look, rad * 0.55); }; knob(c, 11.71, 0.035, IRON); knob(q - 0.03, 11.7, 0.032, WHITE); knob(q - 0.03, 12.2, 0.02, IRON, 0.02); knob(c, 12.41, 0.05, IRON, 0.055); B2(c - 0.045, c + 0.045, O + 0.03, O + 0.07, 12.27, 12.37, IRON, 0.02); // the lion's head with its ring
  if (near) { const PALE = of('render', 0xa9b0b8); lettering(m, f, 'rosevean etched', { mid: c - 0.02, o: O + 0.075, y: 13.1, high: 0.075, wide: 0.5, look: PALE }); lettering(m, f, 'house etched', { mid: c - 0.05, o: O + 0.075, y: 12.99, high: 0.075, wide: 0.32, look: PALE }); }
}

// A flat-lidded dormer whose face stands at o on a slope that falls `way`: dark slates about its windows, a pale lid that oversails.
function dormer(m, f, u0, u1, o, foot, top, back, windows, over, dark, { trim = WHITE, boards = [] } = {}) {
  const y = foot - 0.25; m.wall(f, { u0, u1, o, y0: y, top: [[u0, top], [u1, top]], look: dark, holes: m.level > 0.5 ? windows : [] }); if (m.level <= 0.5) for (const w of windows) m.window(f, o + 0.01, w);
  const roofAt = (q) => top - ((top - foot) * (o - q)) / (o - back); for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(f, [[u, o, y], [u, o, top], [u, back, top], [u, back, roofAt(back) + 0.9 - 1.0]].slice(0, 3).concat([[u, back, top - 0.02]]), [s, 0, 0], dark);
  const a = u0 - 0.12, b = u1 + 0.12, p = o + over, t = top + 0.11; m.flat(f, [[a, back - 0.3, t], [b, back - 0.3, t], [b, p, t - 0.03], [a, p, t - 0.03]], [0, 0, 1], { ...FELT, whole: true }); m.flat(f, [[a, p, top], [b, p, top], [b, p, t - 0.03], [a, p, t - 0.03]], [0, 1, 0], trim); m.flat(f, [[a, back, top], [b, back, top], [b, p, top], [a, p, top]], [0, 0, -1], trim);
  for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [[u, back, top], [u, p, top], [u, p, t - 0.03], [u, back - 0.3, t]], [s, 0, 0], trim); if (m.level < 2) return;
  for (const w of windows) m.box(f, w.u0 - 0.05, w.u1 + 0.05, o - 0.02, o + 0.06, w.y0 - 0.06, w.y0, trim, { under: true }); if (m.level < 3) return;
  const T = [0x2b2c31, 0x24252a, 0x33353b, 0x2f2e31].map((h) => of('concrete', h)), cuts = [u0, ...windows.flatMap((w) => [w.u0, w.u1]), u1]; // slates between the windows
  for (let i = 0; i < cuts.length; i += 2) { const g = cuts[i] + 0.005, e = cuts[i + 1] - 0.005, plank = boards.includes(i / 2), n = Math.max(1, Math.round((e - g) / 0.2)), N = Math.round((top - foot) / 0.15); if (e - g < 0.06) continue; for (let j = 0; j < N; j++) for (let k = 0; k < (plank ? 1 : n); k++) { const w = (e - g) / (plank ? 1 : n), h = foot + ((top - foot) * j) / N, l = g + k * w; m.flat(f, [[l + 0.002, o + 0.022, h - 0.01], [l + w - 0.002, o + 0.022, h - 0.01], [l + w - 0.002, o + 0.006, h + (top - foot) / N], [l + 0.002, o + 0.006, h + (top - foot) / N]], [0, 1, 0.1], plank ? { ...BROWN, color: BROWN.color.map((v) => v * (0.85 + 0.3 * chance(j * 3.3 + i))) } : T[Math.floor(chance(j * 7.7 + k * 3.1 + u0 + i) * 4)]); } }
  for (const [u, s] of [[u0, -1], [u1, 1]]) for (let h = foot; h < top - 0.02; h += 0.15) { const q = o - ((o - back) * Math.max(0, h - foot)) / (top - foot); m.flat(f, [[u + s * 0.02, o, h], [u + s * 0.02, q, h], [u + s * 0.005, q, h + 0.15], [u + s * 0.005, o, h + 0.15]], [s, 0, 0.1], T[Math.floor(h * 7) % 4]); }
}

// One of the two houses: twin is the other way round.
function house(m, twin) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, X = (a, b) => (twin ? [END - b, END - a] : [a, b]), L = twin ? J : 0, R = twin ? END : J, [d0, d1] = X(5.28, 6.41), [w0, w1] = X(5.32, 6.35), box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  const up = light(w0, w1, 14.36, 16.31, twin ? [2, 2] : [1, 2], { style: twin ? { net: 'full' } : { net: 'full' }, deep: 0.16 });
  m.wall(f, { u0: L, u1: R, y0: 10.1, top: [[L, 17.05], [R, 17.05]], look: WALL, holes: [up, { u0: d0, u1: d1, y0: 10.8, y1: 13.33, style: null, sill: false, deep: 0.26 }] });
  doorway(m, d0, d1, twin); bay(m, ...X(0.65, 3.35), twin); bracket(m, (d0 + d1) / 2, 13.36); bracket(m, (w0 + w1) / 2, 16.36);
  if (some) { box(w0 - 0.1, w1 + 0.1, -0.16, 0.09, 14.28, 14.36, BLUE); for (const [a, b] of [X(3.35, 5.26), X(6.43, J), X(0, 0.65)]) box(a, b, 0, 0.015, 10.1, 10.83, TAR); }
  box(L, R, -0.05, 0.2, 16.66, 17.0, NAVY, { back: true }); if (near) gutter(m, f, L, R, 0.2, 17.0, IRON);
  // the name on a marble plate
  if (fine) { const [a, b] = twin ? [8.75, 9.15] : [4.78, 5.21], [y, z] = twin ? [12.1, 12.35] : [12.15, 12.38]; block(m, f, a, b, 0, 0.03, y, z, of('concrete', 0xb9bab4), { c: 0.004 }); if (!twin) { lettering(m, f, 'rosevean', { mid: (a + b) / 2, o: 0.032, y: 12.285, high: 0.036, wide: 0.355, look: IRON }); lettering(m, f, 'rosevean house', { mid: (a + b) / 2 + 0.01, o: 0.032, y: 12.2, high: 0.036, wide: 0.25, look: IRON }); } else for (const h of [12.27, 12.22, 12.17]) box(a + 0.06, b - 0.06, 0.03, 0.032, h, h + 0.016, GREY); }
  if (near) { const run = (pts, r, look) => { for (let i = 1; i < pts.length; i++) m.mesh.bar(F.at(...pts[i - 1]), F.at(...pts[i]), r, look, 4); }; if (!twin) run([[6.68, 0.01, 16.66], [6.76, 0.012, 15.6], [6.73, 0.01, 14.8], [6.78, 0.012, 14.1], [6.72, 0.02, 13.5]], 0.006, IRON); else run([[8.85, 0.02, 16.66], [8.85, 0.015, 13.3], [8.9, 0.015, 13.24], [10.5, 0.015, 13.2]], 0.01, of('render', 0x5b5f66)); }
  // the gables and the back wall
  const gable = [[0, 17], [-MID, RIDGE - 0.06], [-REAR, LOW + 0.05]], turned = gable.map(([a, y]) => [-a, y]).reverse(); if (twin) m.wall(f.across(R, 0, 1), { u0: 0, u1: -REAR, y0: 10, top: gable, look: WALL }); else m.wall(f.across(L, 0, -1), { u0: REAR, u1: 0, y0: 10, top: turned, look: WALL });
  const [b0, b1] = X(1.44, 2.37), back = [light(-b1, -b0, 14.17, 15.93, [1, 2], { style: { net: 'full' } }), light(-b1, -b0, 11.29, 13.0, [1, 2], { style: { net: 'full' } })]; m.wall(B, { u0: -R, u1: -L, o: -REAR, y0: 9.7, top: [[-R, LOW + 0.05], [-L, LOW + 0.05]], look: WALL, holes: some ? back : [] });
  if (some) for (const w of back) m.box(B, w.u0 - 0.09, w.u1 + 0.09, -REAR - 0.1, -REAR + 0.07, w.y0 - 0.07, w.y0, BLUE, { under: true });
  m.box(B, -R, -L, -REAR - 0.05, -REAR + 0.1, 16.42, 16.58, BLUE, { under: true, back: true }); if (near) gutter(m, B, -R, -L, -REAR + 0.1, 16.6, WHITE);
  // brown tiles with a roll, left out where the dormers stand
  const [g0, g1] = twin ? [7.5, 13.35] : [1.2, 5.45], [e0, e1] = twin ? [7.7, 12.3] : [1.6, 5.55], GU = 0.85, GB = 9.9, cut = (rows, a, b, o0, o1, edge, slopeTop) => (j, i) => { const W = (R - L) / Math.round((R - L) / 0.31), u = L + (i + 0.5) * W, long = Math.hypot(edge - MID, slopeTop), d = long - (j + 0.5) * (long / rows), o = MID + ((edge - MID) * d) / long; return u > a && u < b && o > Math.min(o0, o1) && o < Math.max(o0, o1); };
  const how = { u0: L, u1: R, mid: MID, ridge: RIDGE, wide: 0.31, rolls: 1, tones: TILES, far: ROOF, high: 0.034 }, n1 = 20, n2 = 20;
  rolltiles(m, f, { ...how, o: EDGE, y: EAVE, courses: n1, seed: twin ? 3 : 1, skip: cut(n1, g0 + 0.1, g1 - 0.1, -GU - 0.25, -3.5, EDGE, RIDGE - EAVE) }); rolltiles(m, f, { ...how, o: LIP, y: LOW, courses: n2, seed: twin ? 9 : 7, skip: cut(n2, e0 + 0.1, e1 - 0.1, -GB + 0.25, -7.3, LIP, RIDGE - LOW) });
  if (m.level < 1) { quad(m, f, [[L, EDGE, EAVE], [R, EDGE, EAVE], [R, MID, RIDGE], [L, MID, RIDGE]], [0, UP, 1], ROOF); quad(m, f, [[L, LIP, LOW], [R, LIP, LOW], [R, MID, RIDGE], [L, MID, RIDGE]], [0, -DOWN, 1], ROOF); }
  if (fine) ridge(m, f, L, R, MID, RIDGE + 0.05, UP, TILE);
  const s3 = twin ? [[8.33, 9.35], [10.0, 11.0], [11.65, 12.7]] : [[1.5, 2.45], [2.85, 3.8], [4.2, 5.15]]; dormer(m, f, g0, g1, -GU, 17.66, 19.16, -3.6, s3.map(([a, b]) => light(a, b, 17.86, 18.95, [2, 2], { deep: 0.04 })), 0.26, HUNG, { trim: gloss(0xb9b6ae) });
  const s4 = twin ? [[8.2, 9.3], [10.5, 12.1]] : [[1.75, 3.5], [4.55, 5.35]]; dormer(m, B, -e1, -e0, GB, 17.36, 19.0, 7.25, s4.map(([a, b]) => casement(-b, -a, 17.52, 18.62, b - a > 1.5 ? { split: [0.5], vent: [0.6, 0.6] } : { split: [], vent: [0.6] })).sort((p, q) => p.u0 - q.u0), 0.3, HUNG, { boards: [1] }); if (near) gutter(m, B, -e1 - 0.12, -e0 + 0.12, GB + 0.3, 19.06, WHITE);
}

// The wing behind, one roof over both houses, its ridge near this side: white here, grey render on the twin's half.
const W0 = 3.07, TOPU = 5.12, FAR = 11.3, OUT = -18.48, YR = 16.0, YW = 14.72, YF = YR - 0.4 * (FAR - TOPU);
function wing(m, twin) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, S = f.across(W0, 0, -1), sl = (YR - YW) / (TOPU - W0), at = (u) => (u < TOPU ? YR - sl * (TOPU - u) : YR - 0.4 * (u - TOPU)), over = 0.16, SL = { slate: [0x4c4d50, 0x55565a, 0x45464a], growth: [0x6b685c, 0x77725f], grown: () => 0.08, wide: 0.3, gauge: 0.22 }, far = of('slate', 0x4c4d50);
  // slates: across the house, so along frames that run with the ridge
  const slope = (g, a, b, top, foot, seed) => { slated(m, g, { left: () => a, right: () => b, top, foot, seed, ...SL }); };
  if (!twin) {
    const win = (a, b, y0, y1, style, more) => casement(a, b, y0, y1, style, more), holes = [
      win(-17.98, -16.52, 10.3, 12.3, { split: [0.5], grid: [2, 5] }, { deep: 0.1 }), win(-17.6, -16.75, 13.6, 14.5, { split: [0.5], vent: [0, 0], grid: [2, 3] }), win(-14.9, -14.45, 13.8, 14.45, { split: [] }), win(-13.3, -12.6, 13.5, 14.4, { split: [], vent: [0.66] }), win(-15.75, -15.2, 11.3, 12.25, { split: [], vent: [0.68] }),
      { u0: -13.7, u1: -12.8, y0: 10.2, y1: 12.18, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, step: false, deep: 0.1, sill: false }];
    m.wall(S, { u0: OUT, u1: REAR, y0: 9.7, top: [[OUT, YW], [REAR, YW]], look: WALL, holes: some ? holes : holes.slice(0, 2) });
    const end = { u0: -J, u1: -W0, o: -OUT, y0: 9.7, top: [[-J, at(J) - 0.04], [-TOPU, YR - 0.04], [-W0, YW]], look: WALL }; m.wall(B, end); m.box(B, -J, -W0, -OUT, -OUT + 0.015, 9.7, 10.28, TAR, { under: true }); m.box(S, OUT, -18.0, 0, 0.015, 9.7, 10.28, TAR);
    slope(f.across(0, 0, -1), OUT - over, REAR, [-TOPU, YR + 0.03], [-W0 + 0.16, YW - 0.16 * sl + 0.03], 31); slope(f.across(0, 0, 1), -REAR, -OUT + over, [TOPU, YR + 0.03], [J, at(J) + 0.03], 33);
    if (fine) { // thin raised lines in the render, the bargeboards, gutter and pipes
      m.box(B, -J, -W0, -OUT, -OUT + 0.035, 12.35, 12.39, WALL, { under: true }); m.box(B, -6.9, -W0, -OUT, -OUT + 0.035, 14.63, 14.67, WALL, { under: true });
      for (const [a, b] of [[J, TOPU], [TOPU, W0 - 0.14]]) for (const [drop, deep, o, look] of [[-0.035, 0.2, -OUT + over + 0.01, WHITE], [0.34, 0.05, -OUT + 0.02, WALL]]) { const y = (u) => (u < W0 ? YW - sl * (W0 - u) : at(u)) + 0.02; quad(m, B, [[-a, o, y(a) - drop - deep], [-b, o, y(b) - drop - deep], [-b, o, y(b) - drop], [-a, o, y(a) - drop]], [0, 1, 0], look); }
      quad(m, B, [[-J, -OUT, at(J)], [-J, -OUT + over, at(J)], [-TOPU, -OUT + over, YR], [-TOPU, -OUT, YR]].map(([a, b, c]) => [a, b, c - 0.12]), [0, 0, -1], WHITE); quad(m, B, [[-W0 + 0.14, -OUT, YW - 0.09], [-W0 + 0.14, -OUT + over, YW - 0.09], [-TOPU, -OUT + over, YR], [-TOPU, -OUT, YR]].map(([a, b, c]) => [a, b, c - 0.12]), [0, 0, -1], WHITE);
      ridge(m, f.across(0, 0, -1), OUT - over, REAR, -TOPU, YR + 0.06, 0.5, of('concrete', 0x5b5650)); block(m, f, TOPU - 0.09, TOPU + 0.09, OUT - over - 0.04, OUT - over + 0.22, YR + 0.03, YR + 0.2, of('concrete', 0x8f7a52), { c: 0.04, back: true });
      m.box(S, OUT - over, REAR, 0, 0.1, YW - 0.2, YW - 0.1, WHITE, { under: true }); m.box(S, -13.2, -13.1, 0, 0.1, 12.36, 12.52, IRON, { under: true });
      if (near) gutter(m, S, OUT - over, REAR, 0.1, YW - 0.07, WHITE); pipe(m, S, -18.36, 0.07, 9.95, YW - 0.1, WHITE); const bar = (a, b, r = 0.055, look = GREYPIPE) => m.mesh.bar(S.at(...a), S.at(...b), r, look, near ? 10 : 5); bar([-15.6, 0.1, 14.35], [-15.6, 0.1, 12.55]); bar([-15.6, 0.1, 12.55], [-15.5, 0.1, 12.38]); bar([-15.5, 0.1, 12.38], [-14.6, 0.1, 12.22]); bar([-14.6, 0.1, 12.22], [-14.5, 0.1, 12.05]); bar([-14.5, 0.1, 12.05], [-14.5, 0.1, 10.0]); bar([-15.6, 0.1, 14.33], [-15.6, 0, 14.33]);
      // on the house wall: the pipe that comes out of the corner and turns up, and a dish
      const c = (a, b) => m.mesh.bar(B.at(...a), B.at(...b), 0.05, WHITE, near ? 10 : 5), w = -REAR + 0.09; c([-1.0, w, 13.52], [-2.75, w, 13.64]); c([-2.75, w, 13.64], [-2.9, w, 13.8]); c([-2.9, w, 13.8], [-2.9, w, 15.75]); c([-2.9, w, 15.75], [-3.05, w, 15.85]);
      m.box(B, -6.75, -6.6, -OUT, -OUT + 0.1, 11.95, 12.1, WHITE, { under: true });
    }
    if (some) { for (const w of holes.slice(1, 5)) m.box(S, w.u0 - 0.04, w.u1 + 0.04, -0.07, 0.05, w.y0 - 0.05, w.y0, WHITE, { under: true }); m.box(S, -18.05, -16.45, -0.1, 0.12, 10.1, 10.3, CEMENT, { under: true }); m.box(S, -13.75, -12.75, -0.1, 0.1, 10.1, 10.2, CEMENT, { under: true }); }
    return;
  }
  const win = casement(-10.5, -8.5, 12.3, 13.1, { split: [0.33, 0.67] }); m.wall(B, { u0: -FAR, u1: -J, o: -OUT - 0.04, y0: 9.7, top: [[-FAR, YF - 0.04], [-J, at(J) - 0.04]], look: GREY, holes: [win] }); m.wall(f.across(FAR, 0, 1), { u0: -REAR, u1: -OUT, y0: 9.7, top: [[-REAR, YF - 0.05], [-OUT, YF - 0.05]], look: GREY });
  slope(f.across(0, 0, 1), -REAR, -OUT + over, [J, at(J) + 0.03], [FAR + 0.14, YF - 0.03], 35);
  if (some) quad(m, B, [[-FAR - 0.14, -OUT + over - 0.02, YF - 0.22], [-J, -OUT + over - 0.02, at(J) - 0.16], [-J, -OUT + over - 0.02, at(J)], [-FAR - 0.14, -OUT + over - 0.02, YF - 0.06]], [0, 1, 0], WHITE); if (some) m.box(B, -10.55, -8.45, -OUT - 0.1, -OUT + 0.04, 12.24, 12.3, WHITE, { under: true });
  // low and flat-roofed beyond, as the map and the survey have it
  const T = 11.95; m.wall(B, { u0: -10.5, u1: -7.15, o: 25, y0: 9.7, top: [[-10.5, T], [-7.15, T]], look: WALL }); m.wall(f.across(7.15, 0, -1), { u0: -25, u1: OUT, y0: 9.7, top: [[-25, T], [OUT, T]], look: WALL }); m.wall(f.across(10.5, 0, 1), { u0: -OUT, u1: 25, y0: 9.7, top: [[-OUT, T], [25, T]], look: WALL }); quad(m, f, [[7.1, OUT, T + 0.02], [10.55, OUT, T + 0.02], [10.55, -25.05, T], [7.1, -25.05, T]], [0, 0, 1], of('concrete', 0x77797a));
}

// A satellite dish of radius r at c, looking along n.
function dish(m, c, n, r, look = DISH) { if (m.level < 2) return; const l = Math.hypot(...n), d = n.map((v) => v / l), a = [d[2], 0, -d[0]], k = Math.hypot(...a), e = a.map((v) => v / k), g = [d[1] * e[2] - d[2] * e[1], d[2] * e[0] - d[0] * e[2], d[0] * e[1] - d[1] * e[0]], sides = m.level > 2 ? 18 : 8, P = (q, t, h) => [0, 1, 2].map((i) => c[i] + (e[i] * Math.cos(t) + g[i] * Math.sin(t)) * q + d[i] * h); for (let j = 0; j < 2; j++) for (let i = 0; i < sides; i++) { const t0 = (i / sides) * 6.2832, t1 = ((i + 1) / sides) * 6.2832, r0 = (j * r) / 2, r1 = r0 + r / 2, h = (q) => (q * q * 0.3) / r, q = [P(r0, t0, h(r0)), P(r1, t0, h(r1)), P(r1, t1, h(r1)), ...(j ? [P(r0, t1, h(r0))] : [])]; m.mesh.poly(q, look); m.mesh.poly([...q].reverse(), look); } m.mesh.bar(P(r * 0.95, 1.57, r * 0.27), P(0, 0, r), 0.01, look, 4); m.mesh.bar(c, P(0, 0, -0.25), 0.02, look, 5); }

// Flags of 0.6 m, or of another size, between two corners.
function flags(m, u0, u1, o0, o1, y, seed, size = 0.6) {
  if (m.level < 1) return; m.box(F, u0, u1, o0, o1, y - 0.45, y - 0.012, m.level > 2 ? BED : FLAG[0], { back: true }); if (m.level < 3) return;
  const a = Math.max(1, Math.round((u1 - u0) / size)), b = Math.max(1, Math.round((o1 - o0) / size)), w = (u1 - u0) / a, d = (o1 - o0) / b; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const s = seed + i * 3.1 + j * 5.7, h = (k) => y + 0.007 * chance(s + k), u = u0 + i * w + 0.006, o = o0 + j * d + 0.006, c = FLAG[Math.floor(chance(s * 1.7) * 5)]; m.flat(F, [[u, o, h(0)], [u + w - 0.012, o, h(1)], [u + w - 0.012, o + d - 0.012, h(2)], [u, o + d - 0.012, h(3)]], [0, 0, 1], { ...c, color: c.color.map((v) => v * (0.9 + 0.2 * chance(s + 9))) }); }
}
// Brickwork on a flat face of g, from u0 to u1.
function bricks(m, g, u0, u1, o, y0, y1, seed) { m.flat(g, [[u0, o, y0], [u1, o, y0], [u1, o, y1], [u0, o, y1]], [0, 1, 0], m.level > 2 ? MORTAR : BRICK[1]); if (m.level < 3) return; const n = Math.round((y1 - y0) / 0.075), h = (y1 - y0) / n; for (let j = 0; j < n; j++) for (let u = u0 - (j % 2) * 0.1125, i = 0; u < u1; u += 0.225, i++) { const a = Math.max(u0, u) + 0.005, b = Math.min(u1, u + 0.225) - 0.005; if (b - a < 0.02) continue; const s = seed + i * 3.7 + j * 11.3, c = BRICK[Math.floor(chance(s) * 5)]; m.flat(g, [[a, o + 0.006, y0 + j * h + 0.005], [b, o + 0.006, y0 + j * h + 0.005], [b, o + 0.006, y0 + (j + 1) * h - 0.005], [a, o + 0.006, y0 + (j + 1) * h - 0.005]], [0, 1, 0], { ...c, color: c.color.map((v) => v * (0.85 + 0.3 * chance(s + 1))) }); } }
function pier(m, u0, u1, o0, o1, y0, y1, cap, seed) { if (m.level < 1) { m.box(F, u0, u1, o0, o1, y0, y1 + 0.05, BRICK[1], { back: true }); return; } for (const [g, a, b, o] of [[F, u0, u1, o1], [B, -u1, -u0, -o0], [F.across(u0, 0, -1), o0, o1, 0], [F.across(u1, 0, 1), -o1, -o0, 0]]) bricks(m, g, a, b, o, y0, y1, seed); m.flat(F, [[u0, o0, y1], [u1, o0, y1], [u1, o1, y1], [u0, o1, y1]], [0, 0, 1], BRICK[3]); if (cap) m.box(F, u0 - 0.03, u1 + 0.03, o0 - 0.03, o1 + 0.03, y1, y1 + 0.06, cap, { under: true, back: true }); }

// Before the houses: a white wall along the pavement, brick piers, a blue gate, a white wall between the two courts.
function front(m, twin) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, white = (a, b, p, q, t) => { m.box(f, a, b, p, q, 10.1, t - 0.05, WALL, { back: true }); m.box(f, a - 0.01, b + 0.01, p - 0.015, q + 0.015, t - 0.05, t, WALL, { back: true, under: true }); m.box(f, a - 0.006, b + 0.006, p - 0.006, q + 0.006, 10.1, 10.76, TAR, { back: true }); };
  if (!twin) {
    white(-2.45, 6.25, 3.47, 3.83, 11.62); white(-2.45, -2.25, 0, 3.47, 11.65); white(6.88, 7.06, 0, 3.2, 11.64); if (some) m.box(f, 6.84, 7.1, 0, 3.25, 11.64, 11.7, COPE, { back: true, under: true });
    { pier(m, 6.25, 6.9, 3.22, 3.82, 10.4, 11.7, COPE, 3); pier(m, 8.45, 9.1, 3.22, 3.82, 10.4, 11.7, COPE, 5); }
    flags(m, -2.25, 4.46, 0, 3.47, 10.5, 41); if (some) { m.box(f, 4.55, 6.88, 0, 3.47, 10.1, 10.61, CEMENT, { back: true }); m.box(f, 4.46, 4.55, 0, 3.47, 10.1, 10.62, BRICK[0], { back: true }); } if (near) m.box(f, 5.45, 6.2, 0.33, 0.78, 10.61, 10.625, of('concrete', 0x2b2a28)); // the mat
    if (fine) gate(m); if (near) for (const [u, o, h] of [[3.66, 2.3, 1.0], [3.8, 2.35, 1.12]]) { const P = (y) => F.at(u + 0.05 * y, o, 10.5 + y * h), g = of('render', 0x6f8a3a); m.mesh.bar(P(0), P(0.5), 0.014, g, 6); m.mesh.bar(P(0.5), P(1), 0.011, g, 6); const [x, y, z] = P(1); m.mesh.lathe({ x, z, sides: 10, rings: [[0.008, y - 0.02], [0.034, y + 0.03], [0.036, y + 0.07], [0.018, y + 0.12], [0.002, y + 0.16]], ...of('render', 0xb7ad62) }); } // agapanthus in bud
    return;
  }
  pier(m, 10.7, 11.35, 3.22, 3.82, 10.4, 11.76, null, 7); pier(m, 11.35, END, 3.4, 3.65, 10.4, 11.25, COPE, 9); pier(m, 9.1, 10.7, 3.4, 3.65, 10.4, 11.25, COPE, 10); m.box(f, 7.06, END, 0, 3.4, 10.1, 10.6, CEMENT, { back: true });
}
// The blue iron gate, open against the twin's side, a fleur-de-lys on every bar.
function gate(m) {
  const g = new Frame(F.at(8.42, 3.3, 0)[0], F.at(8.42, 3.3, 0)[2], F.at(8.0, 1.9, 0)[0] - F.at(8.42, 3.3, 0)[0], F.at(8.0, 1.9, 0)[2] - F.at(8.42, 3.3, 0)[2]), b = (p, q, r = 0.009) => m.mesh.bar(g.at(p[0], 0, p[1]), g.at(q[0], 0, q[1]), r, BLUE, m.level > 2 ? 6 : 4), W = 1.4; for (const y of [10.72, 10.95, 11.5]) b([0, y], [W, y], 0.014);
  for (let i = 0; i <= 11; i++) { const u = (W * i) / 11, t = 11.66 + 0.06 * Math.sin((i / 11) * Math.PI); b([u, 10.68], [u, t], i % 11 ? 0.008 : 0.016); if (m.level > 2) { const s = (pts) => { for (const way of [1, -1]) m.flat(g, pts.map(([a, y]) => [u + a, 0, t + y]), [0, way, 0], BLUE); }; s([[0, -0.01], [0.022, 0.05], [0, 0.12], [-0.022, 0.05]]); s([[0.005, 0], [0.05, 0.035], [0.055, 0.075], [0.02, 0.045]]); s([[-0.005, 0], [-0.05, 0.035], [-0.055, 0.075], [-0.02, 0.045]]); } }
}

// Behind: a flagged court, a step up to the paved place for the table, a stone store under a slate slab, a raised bed, brick and boards along the twin's side.
function court(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, G = 10.12; flags(m, 0.9, W0, -18.5, REAR, G, 11); flags(m, 0.9, 4.1, -20.3, -18.5, G, 13); flags(m, -0.9, 4.1, -23.7, -20.3, G, 15); flags(m, 4.1, 6.95, -21.1, -18.5, G + 0.1, 17, 0.45); flags(m, 4.1, 6.95, -23.7, -21.1, G, 19);
  if (!some) { m.box(f, 6.96, 7.14, -25, OUT, 9.9, 11.3, BRICK[1], { back: true }); m.box(f, 6.96, 7.14, -25, OUT, 11.3, 12.25, of('boards', 0x857d71), { back: true }); m.box(f, 3.6, 4.75, -20.05, -18.85, G, 10.7, RUBBLE.look, { back: true }); m.box(f, 3.6, 6.9, -22.8, -21.35, G, 10.42, RUBBLE.look, { back: true }); return; }
  // the store: cobbles in cement, a little door of boards on two straps
  const s0 = 3.6, s1 = 4.75, t0 = -20.05, t1 = -18.85, T = 10.64; for (const [g, a, b, o, seed] of [[B, -s1, -s0, -t0, 51], [F.across(s0, 0, -1), t0, t1, 0, 53]]) { const w = { u0: a, u1: b, o, y0: G - 0.1, top: [[a, T], [b, T]] }; if (near) granite(m, g, w, 'coursed', { ...RUBBLE, swell: 0.05, seed }); else m.wall(g, { ...w, look: RUBBLE.look }); } m.box(f, s0 + 0.01, s1, t0 + 0.01, t1, G - 0.1, T, RUBBLE.look, { back: true }); m.box(f, s0 - 0.09, s1 + 0.06, t0 - 0.08, t1 + 0.08, T, T + 0.06, of('slate', 0x6f7472), { back: true, under: true });
  if (fine) { const S = F.across(s0, 0, -1); for (let i = 0; i < 5; i++) block(m, S, -19.62 + i * 0.13, -19.5 + i * 0.13, 0.05, 0.075, G + 0.05, T - 0.03, of('boards', [0xb09a72, 0xa58f69, 0xbaa47b][i % 3]), { c: 0.003 }); for (const y of [G + 0.14, T - 0.13]) block(m, S, -19.62, -19.14, 0.075, 0.083, y, y + 0.03, IRON, { c: 0.002 }); }
  // the raised bed, its rough granite edge open to the wall
  const edge = [[6.9, -21.3], [3.52, -21.35], [3.58, -22.78], [4.2, -22.85], [6.9, -22.95]]; for (let i = 1; i < edge.length; i++) { const [a, p] = edge[i], [b, q] = edge[i - 1], A = F.at(a, p, 0), Z = F.at(b, q, 0), g = new Frame(A[0], A[2], Z[0] - A[0], Z[2] - A[2]), l = Math.hypot(a - b, p - q), w = { u0: 0, u1: l, y0: G - 0.1, top: [[0, 10.42], [l, 10.42]] }, way = i === 1 ? g : g; m.box(way, 0, l, -0.22, -0.02, G - 0.1, 10.4, RUBBLE.look, { back: true }); if (near) for (const h of [way, null]) { if (!h) continue; granite(m, h, w, 'coursed', { ...RUBBLE, high: [0.13, 0.17], long: [0.3, 0.65], swell: 0.06, seed: 60 + i }); } if (fine) for (let u = 0, k = 0; u < l - 0.1; k++) { const e = Math.min(l - u, 0.3 + 0.35 * chance(k * 3.1 + i)); block(m, way, u + 0.01, u + e - 0.01, -0.26, 0.035 * chance(k + 2), 10.36, 10.42 + 0.06 * chance(k * 5.7 + i), { ...CEMENT, color: RUBBLE.tones[k % 6] }, { c: 0.035, back: true }); u += e; } }
  m.flat(f, [[6.9, -21.35, 10.36], [3.65, -21.4, 10.36], [3.7, -22.7, 10.36], [6.9, -22.9, 10.36]], [0, 0, 1], of('concrete', 0x3d3126));
  // the long side: brick, and grey boards standing on it
  const S = F.across(6.98, 0, -1), a = -25, b = OUT; bricks(m, S, a, b, 0, 9.9, 11.27, 71); m.box(F, 6.99, 7.14, a, b, 9.9, 11.27, BRICK[1], { back: true }); const P = [0xa39b8c, 0x958c7d, 0xaea595, 0x8a8172].map((h) => of('boards', h)); if (!fine) m.box(S, a, b, -0.1, -0.02, 11.27, 12.25, P[0], { back: true }); else { oldBoards(m, S, { u0: a, u1: b, o: -0.06, y0: 11.25, y1: 12.23, wide: 0.15, wood: [0x857d71, 0x786f64, 0x918879, 0x6c645a], seed: 5 }); m.box(S, a, b, -0.1, -0.06, 12.05, 12.12, P[1], { back: true, under: true }); m.box(S, a, b, -0.1, 0.0, 12.24, 12.28, P[3], { back: true, under: true }); }
  if (!fine) return; const [x, , z] = F.at(5.9, -20.1, 0), y = G + 0.1, TOP = of('boards', 0x6b4532); m.mesh.lathe({ x, z, sides: near ? 24 : 10, rings: [[0.56, y + 0.69], [0.58, y + 0.7], [0.58, y + 0.73], [0.001, y + 0.735]], ...TOP }); for (let i = 0; i < 4; i++) { const t = i * 1.571 + 0.5; m.mesh.bar([x + Math.cos(t) * 0.42, y, z + Math.sin(t) * 0.42], [x + Math.cos(t) * 0.3, y + 0.69, z + Math.sin(t) * 0.3], 0.02, TOP, 4); }
  for (const [u, o, t] of [[5.0, -20.55, 2.5], [5.35, -19.3, 3.9], [6.5, -19.35, 5.4], [5.95, -21.0, 1.3]]) cushioned(m, u, o, y, t);
  // plant boxes and pots by the wing
  block(m, F, 5.35, 5.75, -19.05, -18.68, y, y + 0.42, of('boards', 0x8d9aa5), { c: 0.01, back: true }); const tub = (u, o, r, h, look) => { const [px, , pz] = F.at(u, o, 0); m.mesh.lathe({ x: px, z: pz, sides: near ? 16 : 7, rings: [[r * 0.72, G], [r * 0.95, G + h * 0.8], [r * 1.08, G + h * 0.82], [r * 1.08, G + h], [r * 0.9, G + h], [0.001, G + h - 0.04]], ...look }); }; tub(2.74, -15.8, 0.17, 0.3, of('concrete', 0xa9603f)); tub(2.58, -15.2, 0.24, 0.3, of('render', 0xe4e4e0)); tub(2.6, -14.2, 0.18, 0.34, of('concrete', 0xa9603f)); m.box(F, 2.1, 2.6, -17.3, -16.5, G, G + 0.015, of('concrete', 0x3f3a33));
  dish(m, F.at(3.35, REAR - 0.3, 15.5), [F.n[0] * -0.6 + 0.55, 0.35, F.n[1] * -0.6 + 0.3], 0.27, GREYPIPE);
}
// A metal armchair under a long cushion striped white and two blues. t: the way its sitter looks, round from u towards o.
function cushioned(m, u, o, y, t) {
  const c = Math.cos(t), s = Math.sin(t), P = (a, b, h) => F.at(u + c * a - s * b, o + s * a + c * b, y + h), bar = (p, q, r = 0.014) => m.mesh.bar(P(...p), P(...q), r, of('render', 0x4c5560), 5); for (const b of [-0.27, 0.27]) { bar([0.24, b, 0], [0.24, b, 0.64]); bar([0.24, b, 0.64], [-0.24, b, 0.66]); bar([-0.34, b, 0], [-0.2, b, 0.42]); bar([-0.2, b, 0.42], [-0.42, b, 1.04]); bar([-0.2, b, 0.42], [0.24, b, 0.42]); } bar([-0.42, -0.27, 1.04], [-0.42, 0.27, 1.04]);
  const line = [[0.27, 0.47], [-0.17, 0.46], [-0.37, 1.1]], T = [0xe6e8ee, 0x39466f, 0xe6e8ee, 0x8793b4, 0x39466f, 0xe6e8ee, 0x8793b4, 0xe6e8ee, 0x39466f, 0xe6e8ee], w = 0.46 / T.length; for (let i = 1; i < 3; i++) for (const d of [0, -0.05]) for (const [k, h] of (d ? [[0, 0x8793b4]] : T.map((v, j) => [j, v]))) { const a = -0.23 + (d ? 0 : k * w), b = d ? 0.23 : a + w, [p, q] = line[i - 1], [r, v] = line[i], n = i === 2 ? [d, 0] : [0, d], f4 = [P(p + n[0], a, q + n[1]), P(p + n[0], b, q + n[1]), P(r + n[0], b, v + n[1]), P(r + n[0], a, v + n[1])], look = of('render', h); m.mesh.poly(f4, look); m.mesh.poly(f4.reverse(), look); }
  for (const b of [-0.23, 0.23]) { const look = of('render', 0xc8cedc); for (let i = 1; i < 3; i++) { const [p, q] = line[i - 1], [r, v] = line[i], n = i === 2 ? [-0.05, 0] : [0, -0.05], f4 = [P(p, b, q), P(r, b, v), P(r + n[0], b, v + n[1]), P(p + n[0], b, q + n[1])]; m.mesh.poly(f4, look); m.mesh.poly(f4.reverse(), look); } } const look = of('render', 0xc8cedc), e = [P(0.27, -0.23, 0.47), P(0.27, 0.23, 0.47), P(0.27, 0.23, 0.42), P(0.27, -0.23, 0.42)], g = [P(-0.37, -0.23, 1.1), P(-0.37, 0.23, 1.1), P(-0.42, 0.23, 1.1), P(-0.42, -0.23, 1.1)]; for (const q of [e, g]) { m.mesh.poly(q, look); m.mesh.poly([...q].reverse(), look); }
}

export const ROSEVEAN = {
  992433889: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m, false); wing(m, false); front(m, false); court(m); if (level > 0.5) plant(m.mesh, own.gardens.rosevean, level > 1 ? level : 1); },
  992433890: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m, true); wing(m, true); front(m, true); dish(m, F.at(8.7, OUT - 0.45, 13.5), [F.n[0] * -0.5 + 0.6, 0.35, F.n[1] * -0.5 + 0.3], 0.42); if (level > 0.5) plant(m.mesh, own.gardens.roseveantwin, level > 1 ? level : 1); },
};
