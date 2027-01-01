// The white house by the green behind Porthcressa Beach, Hugh Town (OpenStreetMap 232912390): a low granite house built up in white, hipped slates gone orange along their ridges, a glazed sun room
// on a flat terrace, a slated lean-to of glass doors on to a walled yard above the promenade.
// P102 looks at it from the Garrison across the beach, P1431 from higher up the same hill, P22 from the sea wall's far end along its granite side; P447, P1121, and from the air P24 and P1403. The
// seven cameras and the house were solved together, with the laser survey's roofs as ties, within about 2 pixels.
// Not seen, so judged: which way the doors open, the rooms, the yard's paving, what is under the flat roofs. Left out: the parasols, the people's things on the tables, the green bins on the grass.
// u runs along the sea side from west to east, o out to the beach; heights are above mean sea level.
import { PAINTS, ashlar, block, chance, gutter, lightWall } from '../kit.js';
import { plant } from '../garden.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import OWN from './own.gen.js';
import { lineWall } from './garrisongate.js';

const F = new Frame(277.125, -454.892, 0.99175, 0.12822);
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const WHITE = of('render', 0xf0f0ec), UPVC = gloss(0xf2f3f3), LID = of('render', 0xe4e6e6), DARK = gloss(0x1d1e20, 'black'), LEAD = of('render', 0x8a8d8f), FELT = of('concrete', 0x8b8a86), PAVING = of('concrete', 0x9a9284), CAST = of('concrete', 0x8e8a82), BUFF = of('render', 0xb7a88c), SLATE = of('slate', 0x524f4b), SILL = of('render', 0xe9e8e3);
const STONES = [0x978768, 0x8b7c63, 0xa08f74, 0x817562, 0x988f80, 0xa5967c, 0x877d72, 0x918267].map(lin), STONE = of('rubble', 0x95886f), JOINT = of('concrete', 0x94866f), GREYS = [0x8d8a83, 0x9b968c, 0x7f7c76, 0xa8a092, 0x95897a].map((c) => of('concrete', c));
const WALLING = { tones: STONES, look: STONE, mortar: JOINT, high: [0.17, 0.36], long: [0.2, 0.62], joint: 0.006, rag: 0.034, vary: 0.3, swell: 0.01, rough: 0.012, split: 0.42 };
const YARDWALL = { tones: [0x8f8b83, 0x9d978b, 0x827e77, 0xaaa08e, 0x978b78, 0x8a8378].map(lin), look: of('rubble', 0x8b857a), mortar: of('concrete', 0x857d6f), high: [0.15, 0.3], long: [0.17, 0.42], rag: 0.036, joint: 0.005, swell: 0.016, rough: 0.01, split: 0.4, vary: 0.3 };
const light = (u0, u1, y0, y1, style, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: UPVC, frame: 0.07, deep: 0.08, ajar: false, sill: false, ...more }), lone = { split: [] }, pair = { split: [0.5] };
const world = (u, o) => { const [x, , z] = F.at(u, o, 0); return [x, z]; }, along = (a, b) => { const p = world(...a), q = world(...b); return Object.assign(new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]), { long: Math.hypot(a[0] - b[0], a[1] - b[1]) }); }; // a frame from a to b, left to right as seen from outside

const EAVE = 12.09, RIDGE = 14.31, N = -14.01, V = -6.62, S = -1.05, E = 14.46, M = 10.78, MO = -10.31, APEX = [5.28, MO], HEAD = EAVE - 0.06, FOOT = 5.0, YARD = 6.72;

// One slope of slates between its eave (left to right as seen from outside) and the ridge or point above it.
function slope(m, a, b, topL, topR, y0, y1, seed, left = 0, right = 0, more = {}) {
  const g = along(a, b), put = ([u, o]) => { const d = [u - a[0], o - a[1]], t = [(b[0] - a[0]) / g.long, (b[1] - a[1]) / g.long]; return [d[0] * t[0] + d[1] * t[1], -d[0] * t[1] + d[1] * t[0]]; }, [l, back] = put(topL), [r] = put(topR), run = Math.hypot(back, y1 - y0);
  if (m.level < 3) { const p = [[l, back, y1], [r, back, y1], [g.long, 0, y0], [0, 0, y0]]; m.flat(g, r - l < 1e-3 ? p.slice(1) : p, [0, y1 - y0, -back], { ...SLATE, whole: true }); return g; } // from further off one sheet of scanned slates
  slated(m, g, { left: (v) => l * (1 - v / run), right: (v) => r + (g.long - r) * (v / run), top: [back, y1], foot: [0, y0], wide: 0.28, gauge: 0.21, thick: 0.014, slate: [0x4c4a49, 0x504d4b, 0x494746, 0x53504c], growth: [0x7d6a42, 0x87713f, 0x746547, 0x8d7743], grown: lichen({ ridge: 0.3, all: 0.02, left: left * 0.6, right: right * 0.6, long: 5, seed }), seed, ...more });
  return g;
}

function roof(m) {
  const f = F, fine = m.level > 1, near = m.level > 2, w1 = [2.13, N], w2 = [1.85, V], v = [7.1, V], s1 = [7.1, S], s2 = [E, S], n2 = [E, N], top = [M, -4.93], turn = [M, MO], y = EAVE + 0.02;
  const g = [slope(m, w2, v, APEX, turn, y, RIDGE, 3, 0.9, 0), slope(m, v, s1, turn, top, y, RIDGE, 5, 0, 0.9), slope(m, s1, s2, top, top, y, RIDGE, 7, 0.9, 0.9), slope(m, s2, n2, top, turn, y, RIDGE, 11, 0.8, 0.8), slope(m, n2, w1, turn, APEX, y, RIDGE, 13, 0.8, 0.8), slope(m, w1, w2, APEX, APEX, y, RIDGE, 17, 0.8, 0.9)];
  // the eaves: white boards under and before, a white gutter
  const ring = [[w2, v, 0.3], [v, s1, 0.3], [s1, s2, 0.33], [s2, n2, 0.3], [n2, w1, 0.28], [w1, w2, 0.3]];
  ring.forEach(([, , d], i) => { const h = g[i], L = h.long, skew = i < 2 ? [i ? 0 : 0, i ? 0 : 0] : [0, 0]; m.flat(h, [[skew[0], -d - 0.1, EAVE - 0.15], [L, -d - 0.1, EAVE - 0.15], [L, 0, EAVE - 0.15], [0, 0, EAVE - 0.15]], [0, 0, -1], UPVC); m.flat(h, [[0, 0, EAVE - 0.16], [L, 0, EAVE - 0.16], [L, 0, EAVE + 0.045], [0, 0, EAVE + 0.045]], [0, 1, 0], UPVC); if (near) gutter(m, h, 0.02, L - 0.02, 0.01, EAVE, UPVC); });
  // ridges and hips: round clay tiles bedded in mortar, orange with lichen
  const run = (a, b, ya, yb) => { if (m.level < 1) return; const n = !fine ? 1 : Math.round(Math.hypot(a[0] - b[0], a[1] - b[1]) / (near ? 0.42 : 1.6)), p = f.at(...a, ya), q = f.at(...b, yb), at = (t) => p.map((v2, i) => v2 + (q[i] - v2) * t); for (let i = 0; i < n; i++) { const k = chance(i * 3.7 + a[0] * 5.1), c = fine ? [0xa57d38, 0x917343, 0x7c6c4c, 0xae8a42][Math.floor(k * 4)] : 0x96763f; m.mesh.bar(at((i + 0.02) / n), at((i + 0.99) / n), 0.085 + 0.012 * (i % 2), of('concrete', c), near ? 9 : fine ? 5 : 3); } };
  run(APEX, turn, RIDGE + 0.02, RIDGE + 0.02); run(turn, top, RIDGE + 0.02, RIDGE + 0.02); run(APEX, w1, RIDGE, EAVE + 0.05); run(APEX, w2, RIDGE, EAVE + 0.05); run(top, s1, RIDGE, EAVE + 0.05); run(top, s2, RIDGE, EAVE + 0.05); run(turn, n2, RIDGE, EAVE + 0.05);
  if (m.level > 0) m.mesh.bar(f.at(7.12, V + 0.02, EAVE + 0.07), f.at(M - 0.05, MO + 0.05, RIDGE - 0.02), 0.06, LEAD, 5); // the lead of the valley
}

// What stands on the slates: the stack, a white box astride the ridge, two roof lights, a dish and an aerial.
function above(m) {
  const f = F, fine = m.level > 1, near = m.level > 2, fall = (RIDGE - EAVE) / (M - 7.1), line = (u) => EAVE + 0.05 + (u - 7.1) * fall;
  m.box(f, 12.9, 13.9, -4.65, -3.55, 12.3, 14.62, BUFF, { back: true }); m.box(f, 12.84, 13.96, -4.71, -3.49, 14.62, 14.8, of('concrete', 0xa59a86), { back: true, under: true });
  if (near) { m.box(f, 12.99, 13.81, -3.56, -3.543, 13.3, 14.58, of('concrete', 0xb4925a)); } if (fine) { m.box(f, 12.8, 14.0, -4.75, -3.45, 12.6, 12.72, LEAD, { back: true }); m.mesh.bar(f.at(13.4, -4.1, 14.8), f.at(13.4, -4.1, 15.02), 0.11, of('concrete', 0x9a8f80), 9); }
  m.box(f, 6.2, 7.85, -10.38, -9.72, 13.9, 14.62, WHITE, { back: true }); m.box(f, 6.12, 7.93, -10.46, -9.64, 14.62, 14.72, LID, { back: true, under: true });
  if (m.level < 1) return;
  for (const [a, b] of [[-9.05, -8.3], [-6.15, -5.3]]) { const q = (u, o, h) => [u, o, line(u) + h]; m.flat(f, [q(9.45, a - 0.07, 0.07), q(10.35, a - 0.07, 0.07), q(10.35, b + 0.07, 0.07), q(9.45, b + 0.07, 0.07)], [-fall, 0, 1], of('render', 0xb9bdbf)); m.flat(f, [q(9.53, a, 0.078), q(10.27, a, 0.078), q(10.27, b, 0.078), q(9.53, b, 0.078)], [-fall, 0, 1], gloss(0x5b7186, 'grey')); if (fine) for (const [p, r] of [[a - 0.07, a - 0.07], [b + 0.07, b + 0.07]]) m.flat(f, [q(9.45, p, 0), q(10.35, p, 0), q(10.35, r, 0.07), q(9.45, r, 0.07)], [0, p < (a + b) / 2 ? -1 : 1, 0], LEAD); if (fine) m.flat(f, [q(9.45, a - 0.07, 0), q(9.45, b + 0.07, 0), q(9.45, b + 0.07, 0.07), q(9.45, a - 0.07, 0.07)], [-1, 0, 0], LEAD); }
  if (!fine) return; const bar = (p, q, r, look, n = 6) => m.mesh.bar(f.at(...p), f.at(...q), r, look, n); // the dish on the east slope
  bar([12.2, -9.0, 13.3], [12.2, -9.0, 13.95], 0.022, LEAD); { const c = [12.32, -8.93, 13.9], n = near ? 14 : 8, P = (i, r, d) => { const a = (i / n) * 6.2832; return [c[0] + d, c[1] + Math.cos(a) * r, c[2] + Math.sin(a) * r]; }; for (let i = 0; i < n; i++) { m.flat(f, [P(i, 0.3, 0.07), P(i + 1, 0.3, 0.07), P(i + 1, 0.15, 0.015), P(i, 0.15, 0.015)], [1, 0, 0], UPVC); m.flat(f, [P(i, 0.15, 0.015), P(i + 1, 0.15, 0.015), [c[0], c[1], c[2]]], [1, 0, 0], UPVC); m.flat(f, [P(i, 0.3, 0.07), P(i + 1, 0.3, 0.07), [c[0] - 0.01, c[1], c[2]]], [-1, 0, 0], LEAD); } bar(c, [c[0] + 0.32, c[1], c[2] - 0.16], 0.012, LEAD); }
}

const masonry = (m, f, wall, seed) => { if (m.level > 1) ashlar(m, f, wall, { ...WALLING, seed }); else if (m.level > 0) m.wall(f, { ...wall, look: STONE }); else { m.wall(f, { ...wall, holes: [], look: STONE }); for (const h of wall.holes ?? []) if (h.style) m.window(f, (wall.o ?? 0) + 0.02, h); } };
const white = (m, f, wall, look = WHITE) => { if (m.level > 0) m.wall(f, { ...wall, look }); else { m.wall(f, { ...wall, holes: [], look }); for (const h of wall.holes ?? []) if (h.style) m.window(f, (wall.o ?? 0) + 0.02, h); } };
const sills = (m, f, o, list) => { if (m.level > 1) for (const w of list) m.box(f, w.u0 - 0.06, w.u1 + 0.06, o - 0.05, o + 0.05, w.y0 - 0.07, w.y0 + 0.004, SILL, { under: true }); };

function walls(m) {
  const f = F, fine = m.level > 1, near = m.level > 2, flat = (a, b, y) => [[a, y], [b, y]], east = f.across(14.15, 0, 1), back = f.back(0, 0), tan = { surround: { look: SILL, w: 0.1 } };
  // the granite side towards the green, which runs on past the corner as a wing wall beside the lean-to
  const e = [light(2.05, 2.4, 11.1, 11.9, lone, tan), light(8.55, 9.35, 11.0, 11.85, pair, tan), light(11.55, 12.2, 10.85, 11.8, lone, tan)];
  masonry(m, east, { u0: -1.1, u1: 13.75, y0: 6.3, top: [[-1.1, 10.85], [1.06, 10.85], [1.07, HEAD], [13.75, HEAD]], holes: e }, 3);
  masonry(m, f.across(13.72, 0, -1), { u0: -1.42, u1: 1.1, y0: 6.3, top: flat(-1.42, 1.1, 10.85) }, 5); masonry(m, f, { u0: 13.72, u1: 14.15, o: 1.1, y0: 6.3, top: flat(13.72, 14.15, 10.85) }, 6); m.box(f, 13.68, 14.19, -1.4, 1.14, 10.83, 10.95, GREYS[1], { under: true });
  if (fine) { const bar = (p, q) => m.mesh.bar(f.at(...p), f.at(...q), 0.045, UPVC, near ? 9 : 6); bar([14.21, -1.8, 12.0], [14.21, -1.8, 7.75]); bar([14.21, -1.8, 7.77], [14.21, -0.55, 7.2]); }
  if (fine) for (const y of [10.1, 10.74]) m.box(east, 3.84, 4.02, 0, 0.012, y - 0.07, y + 0.07, DARK); // two vents
  // the back
  const n = [light(-11.6, -11.05, 10.7, 11.6, lone), light(-9.25, -8.6, 11.0, 11.65, lone), light(-7.1, -6.45, 11.0, 11.65, lone), light(-5.45, -4.8, 11.0, 11.65, lone), light(-9.7, -9.05, 8.35, 9.1, lone), light(-8.85, -8.25, 8.35, 9.1, lone), light(-7.0, -6.3, 8.35, 9.1, lone), light(-5.4, -4.7, 8.35, 9.1, lone)];
  masonry(m, back, { u0: -14.15, u1: -2.05, o: 13.75, y0: 6.2, top: flat(-14.15, -2.05, HEAD), holes: n }, 7); sills(m, back, 13.75, n); if (fine) m.mesh.bar(f.at(7.7, -13.82, 12.0), f.at(7.7, -13.82, 7.1), 0.04, UPVC, near ? 9 : 6);
  // a low slated wing at the back
  { const [a, b, o, t] = [10.84, 13.2, -18.0, 8.62], R = back; white(m, R, { u0: -b, u1: -a, o: -o, y0: 6.4, top: flat(-b, -a, t), holes: [light(-12.5, -11.5, 7.5, 8.35, pair)] }); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [[u, -13.7, 6.4], [u, o, 6.4], [u, o, t], [u, -13.7, t + 0.2]], [s, 0, 0], WHITE); m.flat(f, [[a - 0.12, o - 0.14, t + 0.06], [b + 0.12, o - 0.14, t + 0.06], [b + 0.12, -13.74, t + 0.29], [a - 0.12, -13.74, t + 0.29]], [0, 0, 1], { ...SLATE, whole: true }); if (m.level > 0) m.box(f, a - 0.13, b + 0.13, o - 0.16, o - 0.1, t - 0.1, t + 0.08, UPVC, { back: true, under: true }); }

  // the upper floor's white west end, two wide windows in it, stone at its far corner; it comes down white behind the flat roof
  const W = along([2.36, -13.75], [2.12, -6.4]), w = [light(1.9, 3.7, 10.9, 11.65, lone), light(4.6, 6.5, 10.65, 11.65, lone)];
  masonry(m, W, { u0: 0, u1: 1.25, y0: 9.4, top: flat(0, 1.25, HEAD) }, 9); white(m, W, { u0: 1.25, u1: W.long, y0: 9.3, top: flat(1.25, W.long, HEAD), holes: w }); sills(m, W, 0, w);
  white(m, f, { u0: 2.12, u1: 7.38, o: V + 0.22, y0: 9.3, top: flat(2.12, 7.38, HEAD) });
  // the south part, white: its west side with the glazed door, its end with a three-light window
  const P = f.across(7.4, 0, -1), door = { u0: -3.72, u1: -2.78, y0: 10.32, y1: 11.78, style: 'door', leaf: 'glazed', panes: [1, 1], paint: DARK, frame: UPVC, step: false, sill: false, deep: 0.1 }; white(m, P, { u0: V + 0.2, u1: -1.4, y0: 10.2, top: flat(V + 0.2, -1.4, HEAD), holes: [door] });
  if (fine) { m.box(P, -2.55, -2.22, 0, 0.012, 11.05, 11.5, gloss(0xf3f4f4)); m.box(P, -2.5, -2.3, 0.012, 0.016, 11.2, 11.42, gloss(0x58a7c8, 'blue')); } // a notice by the door
  const three = light(9.72, 11.97, 10.62, 11.76, { split: [0.235, 0.765] }); white(m, f, { u0: 7.4, u1: 13.86, o: -1.4, y0: 10.2, top: flat(7.4, 13.86, HEAD), holes: [three] }); sills(m, f, -1.4, [three]); white(m, f.across(13.86, 0, 1), { u0: 1.0, u1: 1.4, y0: 10.2, top: flat(1.0, 1.4, HEAD) });
}

// The sun room on the terrace: white frames under a thin flat lid.
function sunroom(m) {
  const f = F, W = f.across(3.05, 0, -1), a = 3.05, b = 7.38, o = -3.95, y = 10.3, t = 11.98;
  white(m, W, { u0: -6.4, u1: -5.98, y0: y, top: [[-6.4, t], [-5.98, t]] }, UPVC); if (m.level > 0) m.window(W, 0.005, light(-6.36, -6.04, 10.95, 11.7, lone, { frame: 0.05 }));
  if (m.level > 1) { lightWall(m, W, 0, { u0: -5.98, u1: o, y0: y, y1: t, at: [-4.97], rail: 11.5, w: 0.085, look: UPVC, ajar: [], seed: 61 }); lightWall(m, f, o, { u0: a, u1: b, y0: y, y1: t, at: [3.95, 4.8, 5.65, 6.5], rail: 0, w: 0.085, look: UPVC, ajar: [], seed: 64 }); }
  else { const q = (g, u0, u1, n, d) => { m.wall(g, { u0, u1, o: d, y0: y, top: [[u0, t], [u1, t]], look: UPVC }); m.window(g, d + 0.02, { u0: u0 + 0.08, u1: u1 - 0.08, y0: y + 0.12, y1: t - 0.1, style: n, paint: UPVC }); }; q(W, -5.98, o, 2, 0); q(f, a, b, 5, o); }
  m.box(f, a - 0.22, b, V + 0.2, o + 0.25, t, t + 0.17, LID, { under: true });
}

// The terrace's flat roof, the slated lean-to before it, and the glass doors on to the yard.
function leanto(m) {
  const f = F, fine = m.level > 1, near = m.level > 2, T = 10.3, O = 0.2, top = 8.85, [a, b] = [0.75, 13.72];
  m.flat(f, [[2.05, V + 0.2, T], [13.72, V + 0.2, T], [13.72, -1.05, T], [2.05, -1.05, T]], [0, 0, 1], FELT); m.box(f, 2.0, 13.72, -1.13, -0.98, 10.1, 10.44, WHITE, { back: true }); // its white kerb over the slates
  const w = f.across(2.05, 0, -1); masonry(m, w, { u0: V + 0.2, u1: -1.0, y0: 9.2, top: [[V + 0.2, 10.12], [-1.0, 10.12]] }, 21); m.box(w, V + 0.2, -0.98, -0.1, 0.05, 10.12, 10.36, WHITE, { under: true, back: true });
  slope(m, [0.45, 0.52], [13.72, 0.52], [2.05, -1.0], [13.72, -1.0], 9.24, 10.32, 23, 0.2, 0.1); slope(m, [0.45, -1.06], [0.45, 0.52], [2.05, -1.06], [2.05, -1.0], 9.24, 10.32, 27, 0, 0.2); if (fine) m.mesh.bar(f.at(0.45, 0.52, 9.29), f.at(2.05, -1.0, 10.37), 0.06, of('concrete', 0x8a8378), near ? 8 : 5);
  for (const [g, u0, u1, o] of [[f, 0.45, 13.72, 0.52], [f.across(0.45, 0, -1), -1.06, 0.52, 0]]) { m.box(g, u0, u1, o - 0.04, o, 9.1, 9.25, UPVC, { under: true }); m.flat(g, [[u0, o - 0.36, 9.12], [u1, o - 0.36, 9.12], [u1, o, 9.12], [u0, o, 9.12]], [0, 0, -1], UPVC); if (near) gutter(m, g, u0, u1, o + 0.01, 9.22, UPVC); else if (m.level > 0) m.box(g, u0, u1, o, o + 0.11, 9.13, 9.22, UPVC, { under: true }); }
  const glass = { deep: 0.3, frame: 0.09 }, doors = [[4.3, 5.55], [9.85, 10.55]], tall = ([u0, u1]) => light(u0, u1, YARD + 0.06, top, u1 - u0 > 1 ? pair : lone, glass), holes = [light(1.95, 3.55, YARD + 0.06, top, pair, glass), ...doors.map(tall), light(6.25, 7.75, YARD + 0.06, top, pair, glass), light(8.55, 9.15, 7.45, top, lone, glass), light(11.35, 12.45, 7.45, top, { split: [], vent: [0.76] }, { ...glass, deep: 0.16 }), light(12.85, 13.35, 7.0, top, lone, glass)];
  masonry(m, f, { u0: a, u1: b, o: O, y0: FOOT + 1, top: [[a, 9.16], [b, 9.16]], holes }, 31); if (m.level > 0 && !fine) for (const h of holes) m.box(f, h.u1, h.u1 + 0.1, O - 0.05, O + 0.02, h.y0, h.y1, UPVC); sills(m, f, O, [holes[4], holes[5]]); if (fine) for (const h of holes) m.box(f, h.u1 - 0.07, h.u1, O - h.deep, O - 0.01, h.y0, h.y1, UPVC); // the white lining that shows on each right side
  const side = light(-1.07, -0.42, 7.92, 8.55, pair); masonry(m, f.across(a, 0, -1), { u0: -5.2, u1: O, y0: FOOT, top: [[-5.2, 9.3], [O, 9.16]], holes: [side, { u0: -3.0, u1: -1.7, y0: 7.0, y1: 8.95, style: 'door', leaf: 'glazed', panes: [1, 1], leaves: 2, paint: UPVC, frame: UPVC, step: false, sill: false, deep: 0.12 }] }, 33);
  if (fine) { m.mesh.bar(f.at(13.6, 0.58, 9.15), f.at(13.6, O + 0.06, 8.9), 0.038, UPVC, 8); m.mesh.bar(f.at(13.6, O + 0.06, 8.92), f.at(13.6, O + 0.06, YARD), 0.038, UPVC, 8); }
  m.flat(f, [[a, -5.2, 9.36], [2.1, -5.2, 9.36], [2.1, -1.06, 9.36], [a, -1.06, 9.36]], [0, 0, 1], FELT);
}

// The flat-roofed granite part at the west, a storey high, higher at its back, with the boarded bin tower at its corner.
function west(m) {
  const f = F, fine = m.level > 1, near = m.level > 2, A = [0.54, -12.79], B = [-2.12, -4.8], g = along(A, B), L = g.long, at = (d) => [A[0] + ((B[0] - A[0]) * d) / L, A[1] + ((B[1] - A[1]) * d) / L], c = 3.36, C = at(c), H = 10.72, h = 9.36; // c: where the higher part ends
  const win = light(1.2, 2.67, 9.55, 10.4, pair, { deep: 0.12 }), low = { u0: 5.22, u1: 5.9, y0: 6.3, y1: 8.68, style: null, sill: false, deep: 0.16 };
  masonry(m, g, { u0: 0, u1: L, y0: FOOT, top: [[0, H], [c, H], [c + 0.01, h], [L, h]], holes: [win, low] }, 41); m.flat(g, [[5.2, -0.15, 6.2], [5.95, -0.15, 6.2], [5.95, -0.15, 8.7], [5.2, -0.15, 8.7]], [0, 1, 0], of('boards', 0x2e2a26));
  masonry(m, along([2.3, -12.79], A), { u0: 0, u1: 1.76, y0: FOOT, top: [[0, H], [1.76, H]] }, 43); masonry(m, along(B, [0.8, B[1]]), { u0: 0, u1: 3.07, y0: FOOT, top: [[0, h], [3.07, h]] }, 45);
  white(m, along(C, [2.3, C[1]]), { u0: 0, u1: 2.3 - C[0], y0: h - 0.05, top: [[0, H + 0.12], [2.3 - C[0], H + 0.12]] }); 
  m.flat(f, [[...A, H + 0.05], [...C, H + 0.05], [2.32, C[1], H + 0.05], [2.36, A[1], H + 0.05]], [0, 0, 1], FELT); m.flat(f, [[...C, h + 0.05], [...B, h + 0.05], [2.15, B[1], h + 0.05], [2.25, C[1], h + 0.05]], [0, 0, 1], of('render', 0xbfc1c0));
  m.box(g, c, L + 0.05, -0.12, 0.06, h - 0.12, h + 0.12, WHITE, { under: true, back: true }); m.box(g, -0.05, c, -0.12, 0.05, H - 0.04, H + 0.1, GREYS[2], { under: true, back: true });
  if (fine) { m.box(g, 2.9, 3.02, 0, 0.12, 9.0, 9.14, LEAD, { under: true }); m.box(g, 5.0, 5.14, 0, 0.14, 9.02, 9.14, UPVC, { under: true }); }
  // the tower: narrow grey boards laid flat between posts, a pale lid
  const [u0, u1, o0, o1, y1] = [-1.25, 1.45, -4.82, -3.05, 9.62], BOARDS = [0x77736d, 0x827e77, 0x6c6965, 0x8b867d].map((q) => of('boards', q)); m.box(f, u0 + 0.03, u1 - 0.03, o0 + 0.03, o1 - 0.03, FOOT, y1, near ? DARK : BOARDS[0], { back: true }); m.box(f, u0 - 0.06, u1 + 0.06, o0 - 0.06, o1 + 0.06, y1, y1 + 0.1, of('render', 0xb7c0c6), { under: true, back: true });
  if (near) for (const [k, p, q, o] of [[f, u0, u1, o1], [f.across(u0, 0, -1), o0, o1, 0]]) for (let y = 5.6, i = 0; y < y1 - 0.05; y += 0.115, i++) m.box(k, p, q, o - 0.028, o, y, y + 0.1, BOARDS[Math.floor(chance(i * 3.1 + p) * 4)], { under: true });
  // the black slatted screen on top of the yard's west wall
  const s = f.across(0.05, 0, -1); if (near) { for (let i = 0; i < 10; i++) m.box(s, -2.55, -0.25, -0.015, 0.015, 8.93 + i * 0.12, 9.036 + i * 0.12, DARK, { under: true, back: true }); for (const o of [-2.5, -1.75, -1.0, -0.3]) m.box(s, o - 0.04, o + 0.04, -0.06, -0.015, 8.7, 10.27, DARK, { back: true }); } else if (m.level > 0) m.box(s, -2.55, -0.25, -0.03, 0.02, 8.95, 10.13, DARK, { under: true, back: true });
}

// An arched gate of upright boards between o = a and b of a frame across the yard's walls.
const PLANK = [0x8a4b26, 0x96532a, 0x7f4421, 0x9c5a30].map((c) => of('boards', c));
function gate(m, g, a, b, y0, y1, seed) {
  const n = m.level > 2 ? 9 : m.level > 1 ? 5 : 3, top = (u) => y1 - 0.34 * ((u - (a + b) / 2) / ((b - a) / 2)) ** 2, w = (b - a) / n; for (let i = 0; i < n; i++) { const p = a + w * i + 0.003, q = p + w - 0.006, look = PLANK[Math.floor(chance(seed + i * 2.3) * 4)]; for (const s of [1, -1]) m.flat(g, [[p, s * 0.022, y0], [q, s * 0.022, y0], [q, s * 0.022, top(q)], [p, s * 0.022, top(p)]], [0, s, 0], look); m.flat(g, [[p, -0.022, top(p)], [q, -0.022, top(q)], [q, 0.022, top(q)], [p, 0.022, top(p)]], [0, 0, 1], look); }
  if (m.level < 2) return; for (const y of [y0 + 0.25, y1 - 0.65]) m.box(g, a + 0.03, b - 0.03, -0.05, -0.022, y, y + 0.11, PLANK[2], { under: true, back: true }); m.box(g, b - 0.16, b - 0.1, 0.022, 0.04, y0 + 0.95, y0 + 1.12, DARK, { under: true });
}

// The yard: paved, a wall of rough stones above the promenade, gates at both ends, tables.
const SEA = [[-3.3, 5.35], [-1.4, 5.05], [3.9, 4.5], [8, 3.75], [12, 3.2], [14.85, 2.62]];
function yard(m) {
  const f = F, fine = m.level > 1, near = m.level > 2, at = (y) => (pts) => m.flat(f, pts.map(([u, o]) => [u, o, y]), [0, 0, 1], { ...PAVING, whole: true }); [[[1.5, 0.1], [4, 0.1], [4, 4.5], [1.5, 4.75]], [[4, 0.1], [8, 0.1], [8, 3.75], [4, 4.5]], [[8, 0.1], [14.3, 0.1], [14.6, 2.7], [12, 3.2], [8, 3.75]]].forEach(at(YARD));
  // the concrete promenade between the yard wall and the sea wall, cast in bays
  { const edge = [[-1.4, 5.1, 5.35], [0.8, 4.9, 5.56], [3, 4.65, 5.74], [5.5, 4.2, 5.84], [8, 3.75, 5.86], [10.5, 3.4, 5.86], [13, 3.0, 5.86], [15.2, 2.75, 5.86], [17.5, 3.6, 5.84], [20, 3.7, 5.82], [22.5, 3.9, 5.78]]; for (let i = 1; i < edge.length; i++) { const [[u, o, y], [v, p, z]] = [edge[i - 1], edge[i]], t = 0.93 + 0.12 * chance(i * 3.1), look = { ...CAST, color: CAST.color.map((c) => c * t), whole: true }, g = m.level > 1 ? 0.008 : 0; m.flat(f, [[u + g, o, y], [v - g, p, z], [v - g, 8.35, z - 0.04], [u + g, 8.35, y - 0.04]], [0, 0, 1], look); } const [u, o, y] = edge[0], [v, p, z] = edge.at(-1); m.flat(f, [[u, o, y - 0.6], [u, o, y], [u, 8.35, y - 0.04], [u, 8.35, y - 0.6]], [-1, 0, 0], CAST); m.flat(f, [[v, p, z - 0.5], [v, p, z], [v, 8.35, z - 0.04], [v, 8.35, z - 0.5]], [1, 0, 0], CAST); }
  for (let i = 0; i < 4; i++) m.box(f, 0.1 + 0.36 * i, 1.55, 0.25, 3.5 + 0.35 * i, 5.3, 5.97 + 0.187 * (i + 1), GREYS[i], {}); m.box(f, -0.5, 0.15, 1.85, 3.6, 4.9, 5.97, GREYS[1], { back: true }); for (let i = 0; i < 4; i++) m.box(f, -0.84 - 0.34 * i, -0.5 - 0.34 * i, 1.9, 3.7 + 0.25 * i, 4.6, 5.78 - 0.19 * i, GREYS[(i + 2) % 5], { back: true }); // steps up through the gate
  const walls = [[[[0, -2.6], [0, 2.0]], 5.0, [9.0, 7.9], 51], [[[0, 3.52], [0.1, 5.05]], 5.0, [7.5, 7.35], 53], [[[14.2, 1.1], [14.2, 1.28]], 6.0, [8.75, 8.75], 57]];
  if (fine) { lineWall(m, f, SEA, { foot: 4.7, top: [7.2, 7.4], wide: 0.5, seed: 61, how: YARDWALL, cap: GREYS }); for (const [line, foot, top, seed] of walls) lineWall(m, f, line, { foot, top, wide: 0.4, seed, how: { ...WALLING, tones: STONES }, cap: GREYS }); }
  else for (const [line, foot, top] of [[SEA, 4.7, [7.2, 7.4]], ...walls]) for (let i = 1; i < line.length; i++) { const g = along(line[i - 1], line[i]); m.box(g, 0, g.long, -0.24, 0.24, foot, (top[0] + top[1]) / 2, of('rubble', 0x8b857a), { back: true }); }
  gate(m, f.across(0, 0, -1), 2.05, 3.42, 5.99, 7.8, 3); gate(m, f.across(14.25, 0, 1), -2.42, -1.34, 6.55, 8.2, 8);
  if (!fine) return;
  const put = (rows) => rows.map(([k, u, o, y, s, t = 0]) => { const [x, z] = world(u, o); return [k, x, z, y, s, t + 0.129]; }); plant(m.mesh, put([['picnic', 6.2, 2.5, YARD, 1.6, 0.1], ['picnic', 9.0, 2.2, YARD, 1.6, 0], ['picnic', 11.9, 1.9, YARD, 1.6, -0.1]]), m.level, true);
  m.box(f, 3.0, 4.5, 2.9, 3.65, YARD + 0.7, YARD + 0.74, UPVC, { under: true, back: true }); for (const [u, o] of [[3.1, 3.0], [4.4, 3.0], [3.1, 3.55], [4.4, 3.55]]) m.box(f, u - 0.025, u + 0.025, o - 0.025, o + 0.025, YARD, YARD + 0.7, UPVC, { back: true }); // the white table
  // two red net buoys hung on the wall
  for (const [o, y, r, look] of [[-2.07, 8.4, 0.24, 0xd8413a], [-1.7, 8.1, 0.27, 0xe0504a]]) { const [x, , z] = f.at(-0.44, o, 0), n = near ? 9 : 5; m.mesh.lathe({ x, z, sides: near ? 16 : 8, rings: [[0.001, y - r], ...Array.from({ length: n }, (_, i) => { const a = (Math.PI * (i + 1)) / (n + 1); return [Math.sin(a) * r, y - Math.cos(a) * r]; }), [0.05, y + r], [0.05, y + r + 0.07], [0.001, y + r + 0.08]], ...gloss(look, 'red') }); m.mesh.bar(f.at(-0.44, o, y + r), f.at(-0.15, o + 0.05, y + r + 0.3), 0.01, of('boards', 0x4f6fa0), 4); }
  // the rocks of the bank below
  for (const [u, o, y, s, i] of [[-4.6, 0.6, 5.5, 1.1, 1], [-5.6, 2.6, 5.35, 0.8, 2], [-4.2, 2.9, 5.2, 0.95, 3], [-6.9, 2.9, 5.3, 0.9, 4], [-3.1, 1.3, 5.5, 0.7, 5]]) block(m, f, u - s / 2, u + s / 2, o - s * 0.35, o + s * 0.35, y - 0.35, y + s * 0.38, GREYS[i % 5], { c: 0.12, back: true });
}

// The yellow warning sign on its pole by the lane, at the corner of the green.
function sign(m) { const f = F, [u, o] = [15.09, -16.6]; if (m.level < 1) return; m.mesh.bar(f.at(u, o - 0.07, 6.6), f.at(u, o - 0.07, 13.6), 0.07, of('boards', 0x4a4a42), m.level > 2 ? 10 : 5); const r = 0.78, d = [[u, o, 11.0 - r], [u + r, o, 11.0], [u, o, 11.0 + r], [u - r, o, 11.0]]; m.flat(f, d, [0, 1, 0], gloss(0xe59a1c, 'cream')); m.flat(f, d.map(([a, b, y]) => [a, b - 0.015, y]), [0, -1, 0], LEAD); }

function house(mesh, level, b, Maker) { const m = new Maker(mesh, level); roof(m); above(m); walls(m); sunroom(m); leanto(m); west(m); yard(m); sign(m); if (m.level >= 1) plant(m.mesh, OWN.gardens.porthcressabeach ?? [], m.level); }
export const PORTHCRESSA_BEACH = { 232912390: house };
