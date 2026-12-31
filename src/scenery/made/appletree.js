// Appletree, Hugh Town (P1481, its camera solved with the house, within about 1 pixel): a white rendered house of a storey and a half under a steep roof of flat black slates, a glazed gable standing forward
// in its middle, a stone screen beside it, and before it a lawn with a ship's gun on its carriage at the head of a bank of ice plants.
// Not in the photograph, so judged: the back, which the laser survey gives as a wide flat lid between two slopes with a low room under it; all windows but the front's; the right-hand end; where the drive
// comes in from the lane. The map draws a small porch on the right-hand end that the survey does not have: left out.
// u runs along the front from its left corner as seen from the lawn, o out to the lawn; heights are above mean sea level.
import { cannon } from '../cannon.js';
import { plant } from '../garden.js';
import { PAINTS, ashlar, block, chance, cobble, glazing, gutter, ridge } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { lettering } from './lettering.js';

const F = new Frame(786.6, -471.3, -0.4, 9.7), A = -0.08, B = 9.65, FOOT = 21.4, BAND = 21.9, HEAD = 24.12, MID = -3.95, TOP = 28.85, EDGE = 0.25, EAVE = 24.33, VA = -0.27, VB = 9.85, REAR = -10.6;
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const WALL = of('render', 0xf6f6f4), BLACK = gloss(0x1f2022, 'black', 200), UPVC = gloss(0xf6f7f8), SLATES = of('slate', 0x2c2d2f), RIDGE = of('slate', 0x37383a), LID = of('concrete', 0x57585a), CAP = of('concrete', 0xc3bcae), DARK = gloss(0x202225, 'black', 170), BLIND = gloss(0x7f868d, 'grey', 170);
const RATTAN = gloss(0x33353a, 'black', 200), LEGS = gloss(0x8f998c, 'grey', 150), CUSHION = of('render', 0xb9b7ae), SLAB = of('concrete', 0xaaa294), PALE = of('concrete', 0xc9c3b5), STONES = [0x8f8472, 0x7b7264, 0xa1957f, 0x6c6458, 0x94805f, 0x857b6c].map((c) => lin(c)), GREYS = [0xa9a497, 0x949086, 0xbdb7a8, 0x86847c].map((c) => of('concrete', c));
const fall = (TOP - EAVE) / (EDGE - MID), roofAt = (o) => EAVE + (EDGE - o) * fall, backAt = (o) => TOP - (MID - o) * fall;
const LOW = 27.3, BO = MID - (TOP - LOW) / fall; // the flat lid behind: its height, and where the ridge's back slope comes down to it
const pane = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: 'one', frame: 0.07, make: 'casement', paint: UPVC, deep: 0.06, sill: false, ajar: false, ...more });
const FRONT = [pane(2.27, 3.63, 22.86, 24.05, { style: { split: [], vent: [0.69] } }), pane(6.86, 8.66, 22.46, 24.02)];
const G = { a: 3.96, b: 6.45, o: 0.84, mid: 5.19, top: 26.16, ea: 24.4, L: 3.61, R: 6.74, out: 1.06 }, rise = (G.top - G.ea) / (G.mid - G.L); // the gable that stands forward

function house(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  m.wall(f, { u0: A, u1: B, y0: BAND, top: [[A, HEAD], [B, HEAD]], look: WALL, holes: some ? FRONT : [] }); m.wall(f, { u0: A, u1: B, o: 0.012, y0: FOOT, top: [[A, BAND], [B, BAND]], look: BLACK });
  if (fine) for (const h of FRONT) box(h.u0 - 0.03, h.u1 + 0.03, 0, 0.045, h.y0 - 0.035, h.y0, UPVC);
  // venetian blinds, their slats shut nearly flat: all of the big window, the lower light of the other
  if (near) for (const [a, b, y0, y1, o] of [[2.35, 3.55, 22.97, 23.6, -0.036], [6.95, 7.5, 22.56, 23.92, -0.018], [7.52, 8.03, 22.56, 23.92, -0.018], [8.05, 8.57, 22.56, 23.92, -0.018]]) for (let y = y0; y < y1; y += 0.052) m.flat(f, [[a, o + 0.002, y], [b, o + 0.002, y], [b, o, y + 0.02 - 0.009 * (y - y0)], [a, o, y + 0.02 - 0.009 * (y - y0)]], [0, 1, 0], BLIND);

  // the ends: gables whose back slope runs on down to the eaves behind on the right, and to the next house's roof on the left
  const R = f.across(B, 0, 1), L = f.across(A, 0, -1), low = 24.6, off = MID - (TOP - low) / fall, end = [[0, HEAD + 0.38], [-MID, TOP - 0.06], [-off, low - 0.03], [-REAR, low - 0.03]];
  m.wall(R, { u0: 0, u1: -REAR, y0: BAND, top: end, look: WALL, holes: some ? [pane(1.6, 2.7, 22.9, 24.0, { style: { split: [0.5] } }), pane(3.4, 4.5, 25.5, 26.6, { style: { split: [0.5] } }), pane(7.4, 8.4, 22.9, 24.0, { style: { split: [], vent: [0.69] } })] : [] }); m.wall(R, { u0: 0, u1: -REAR, o: 0.012, y0: FOOT, top: [[0, BAND], [-REAR, BAND]], look: BLACK });
  m.wall(L, { u0: REAR, u1: 0, y0: FOOT, top: [[REAR, low], [BO, LOW - 0.03], [MID, TOP - 0.06], [0, HEAD + 0.38]], look: WALL }); if (some) m.wall(L, { u0: -3.9, u1: 0, o: 0.012, y0: FOOT, top: [[-3.9, BAND], [0, BAND]], look: BLACK });
  if (some) for (const [g, s, u] of [[R, 1, VB], [L, -1, VA]]) for (const [o0, y0, o1, y1] of [[EDGE, EAVE, MID, TOP], [MID, TOP, s > 0 ? off : BO, s > 0 ? low : LOW]]) { // white boards up the slopes, close under the slates
    const k = (o) => -s * o, w = Math.abs(u - (s > 0 ? B : A)); m.flat(g, [[k(o0), w, y0 - 0.02], [k(o1), w, y1 - 0.02], [k(o1), w, y1 - 0.2], [k(o0), w, y0 - 0.2]], [0, 1, 0], UPVC); m.flat(g, [[k(o0), 0, y0 - 0.2], [k(o1), 0, y1 - 0.2], [k(o1), w, y1 - 0.2], [k(o0), w, y0 - 0.2]], [0, 0, -1], UPVC);
  }

  // the slates: the front slope; behind, down to the lid, and its two outer slopes, the right-hand one meeting the ridge's back slope in a valley
  m.roof(f, { u0: VA, u1: VB, mid: MID, ridge: TOP - 0.05, front: [0, roofAt(0) - 0.05], back: null, cover: SLATES, eaves: EDGE, gutter: false, tiles: null });
  const K = 7.8, U = VB + 0.05, V = REAR - 0.25, lay = (p, out) => m.flat(f, p, out, { ...SLATES, whole: true });
  lay([[VA, MID, TOP], [VB, MID, TOP], [VB, off, low], [K, BO, LOW], [VA, BO, LOW]], [0, -fall, 1]); lay([[K, BO, LOW], [U, off, low], [U, V, low], [K, -8.3, LOW]], [1.28, 0, 1]); lay([[VA, -8.3, LOW], [K, -8.3, LOW], [U, V, low], [VA, V, low]], [0, -1.06, 1]);
  m.flat(f, [[VA, BO, LOW + 0.005], [K, BO, LOW + 0.005], [K, -8.3, LOW + 0.005], [VA, -8.3, LOW + 0.005]], [0, 0, 1], LID);
  if (fine) { ridge(m, f, VA, VB, MID, TOP + 0.05, fall, RIDGE, { r: 0.1 }); m.mesh.bar(f.at(K, BO, LOW), f.at(K, -8.3, LOW), 0.045, RIDGE, 6); m.mesh.bar(f.at(K, -8.3, LOW), f.at(VA, -8.3, LOW), 0.045, RIDGE, 6); m.mesh.bar(f.at(K, -8.3, LOW), f.at(U, V, low), 0.05, RIDGE, 6); }
  if (some) for (const [a, b] of [[1.8, 2.57], [7.5, 8.27]]) m.skylight(f, { u0: a - 0.04, u1: b + 0.04, mid: MID, ridge: TOP, o: EDGE, y: EAVE, from: 0.487, to: 0.755 });
  // eaves: a white board and gutter each side of the gable, the board's foot turned back to the wall
  for (const [a, b] of [[VA, G.L + 0.02], [G.R - 0.02, VB]]) { if (some) box(a + 0.06, b, 0, 0.17, 24.1, 24.27, UPVC); if (near) gutter(m, f, a - 0.05, b, 0.17, 24.32, UPVC); else if (fine) m.box(f, a - 0.05, b, 0.17, 0.28, 24.24, 24.33, UPVC, { under: true, back: true }); }
  if (near) for (const [u, top] of [[0.23, 0.29], [9.32, 9.13]]) { // each pipe comes out of the gutter, steps back to the wall and a hand along it
    const p = (a, o, y) => f.at(a, o, y), bar = (a, b) => m.mesh.bar(a, b, 0.034, UPVC, 10); bar(p(u, 0.23, 24.28), p(u, 0.23, 24.15)); bar(p(u, 0.23, 24.16), p(top, 0.055, 23.8)); bar(p(top, 0.055, 23.82), p(top, 0.055, 21.72)); for (const y of [23.66, 22.75, 21.98]) { bar(p(top, 0.055, y), p(top, 0.055, y + 0.001)); m.mesh.bar(p(top, 0.055, y), p(top, 0.055, y + 0.07), 0.043, UPVC, 10); }
  } else if (fine) for (const u of [0.29, 9.13]) m.pipe(f, u, 0, 21.72, 24.2, UPVC);

  gable(m);

  // behind: the wall under the eaves, and a low flat-roofed room across its left part
  const rear = f.back(0, 0), Z = -12.6; m.wall(rear, { u0: -B, u1: -A, o: -REAR, y0: FOOT, top: [[-B, low - 0.05], [-A, low - 0.05]], look: WALL, holes: some ? [pane(-8.6, -7.1, 22.9, 24.1, { style: { split: [0.5] } })] : [] });
  m.wall(rear, { u0: -5.95, u1: -A, o: -Z, y0: FOOT, top: [[-5.95, 24.1], [-A, 24.1]], look: WALL, holes: some ? [pane(-5.3, -3.9, 22.9, 23.9, { style: { split: [0.5] } }), { u0: -2.9, u1: -2.0, y0: 21.95, y1: 23.95, style: 'door', leaf: 'half', paint: UPVC, deep: 0.08, sill: false }] : [] });
  m.wall(f.across(5.95, 0, 1), { u0: -REAR, u1: -Z, y0: FOOT, top: [[-REAR, 24.4], [-Z, 24.1]], look: WALL }); m.wall(L, { u0: Z, u1: REAR, y0: FOOT, top: [[Z, 24.1], [REAR, 24.4]], look: WALL });
  m.flat(f, [[A - 0.1, REAR, 24.5], [6.05, REAR, 24.5], [6.05, Z - 0.12, 24.15], [A - 0.1, Z - 0.12, 24.15]], [0, 0.1, 1], LID); if (some) { box(A - 0.1, 6.05, Z - 0.13, Z - 0.1, 23.98, 24.17, UPVC, { back: true }); m.flat(f, [[6.05, REAR, 24.5], [6.05, Z - 0.12, 24.15], [6.05, Z - 0.12, 23.98], [6.05, REAR, 24.33]], [1, 0, 0], UPVC); }
  if (fine) m.box(f, 6.1, VB, V - 0.1, V, low - 0.09, low + 0.02, UPVC, { under: true, back: true });

  if (!fine) return;
  // on the front: the name in white on a slate, a socket with its white lid up and its lead running down
  block(m, f, 0.39, 0.8, 0, 0.018, 23.19, 23.345, of('concrete', 0x26282b), { c: 0.004 }); lettering(m, f, 'appletree', { mid: 0.595, o: 0.0195, y: 23.262, high: 0.05, wide: 0.3, look: gloss(0xe9e9e4) }); if (near) block(m, f, 0.545, 0.645, 0.012, 0.0195, 23.214, 23.232, of('concrete', 0x9b9c9b), { c: 0.002 });
  if (near) { block(m, f, 0.56, 0.67, 0, 0.07, 22.05, 22.18, DARK, { c: 0.01 }); block(m, f, 0.69, 0.8, 0, 0.05, 22.04, 22.17, gloss(0xd9dad8), { c: 0.01 }); m.mesh.bar(f.at(0.62, 0.05, 22.06), f.at(0.65, 0.04, 21.75), 0.007, DARK, 5); }
}

// The wing that stands forward under its own gable: glass right up into the peak, over one tall fixed light between two narrow pairs.
function gable(m) {
  const f = F, { a, b, o, mid, top, ea, out } = G, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, face = f, y = (u) => top - 0.06 - Math.abs(u - mid) * rise, win = { u0: 4.33, u1: 6.09, y0: 23.23, y1: 24.72 };
  m.wall(face, { u0: a, u1: b, o, y0: BAND, top: [[a, y(a)], [mid, y(mid)], [b, y(b)]], look: WALL, holes: some ? [pane(win.u0, win.u1, win.y0, win.y1, { style: { split: [0.2, 0.765], vent: [0.51, 0, 0.51] }, frame: 0.055 })] : [] }); m.wall(face, { u0: a, u1: b, o: o + 0.012, y0: FOOT, top: [[a, BAND], [b, BAND]], look: BLACK });
  for (const [u, s] of [[a, -1], [b, 1]]) { const g = f.across(u, 0, s), k = s > 0 ? [-o, 0] : [0, o]; m.wall(g, { u0: k[0], u1: k[1], y0: FOOT, top: [[k[0], y(u)], [k[1], y(u)]], look: WALL }); }
  if (some) { // the peak's glass, from a white board over the window up to the boards of the gable
    const y0 = 24.86, w = (h) => (top - 0.3 - h) / rise; if (fine) glazing(m, face, o + 0.045, { u0: mid - w(y0) - 0.02, u1: mid + w(y0) + 0.02, y0, top: [[mid - w(y0) - 0.02, y0 + 0.03], [mid, top - 0.27], [mid + w(y0) + 0.02, y0 + 0.03]], w: 0.03, look: UPVC }); else m.flat(face, [[mid - w(y0), o + 0.02, y0], [mid + w(y0), o + 0.02, y0], [mid, o + 0.02, top - 0.3]], [0, 1, 0], gloss(0x4c565f, 'grey', 40));
    m.flat(face, [[win.u0 - 0.02, o + 0.03, 24.72], [win.u1 + 0.02, o + 0.03, 24.72], [mid + w(y0) + 0.05, o + 0.03, y0], [mid - w(y0) - 0.05, o + 0.03, y0]], [0, 1, 0], UPVC); if (fine) m.box(f, win.u0 - 0.03, win.u1 + 0.03, o, o + 0.05, win.y0 - 0.04, win.y0, UPVC, { under: true });
  }
  if (near) for (const [p, q] of [[4.37, 4.63], [5.73, 5.99]]) for (const [c, d, e, h] of [[p, q, 23.28, 23.325], [p, q, 23.92, 23.965], [p, p + 0.045, 23.325, 23.92], [q - 0.045, q, 23.325, 23.92]]) block(m, f, c, d, o - 0.025, o + 0.012, e, h, UPVC, { c: 0.005 }); // the two small lights that open have frames of their own
  // its two slopes, running back until the main roof meets them
  const back = (h) => EDGE - (h - EAVE) / fall; for (const [u, s] of [[G.L, -1], [G.R, 1]]) {
    const e = top - Math.abs(u - mid) * rise; m.flat(f, [[mid, out, top], [mid, back(top) - 0.1, top], [u, back(e) - 0.1, e], [u, out, e]], [s * rise, 0, 1], { ...SLATES, whole: true });
    m.flat(f, [[mid, out, top - 0.06], [mid, o, top - 0.06], [u, o, e - 0.06], [u, out, e - 0.06]], [0, 0, -1], UPVC); if (some) m.flat(f, [[u, out, e - 0.16], [u, 0, e - 0.16], [u, 0, e], [u, out, e]], [s, 0, 0], UPVC);
    const len = Math.abs(u - mid); block(m, f, 0, len + 0.02, out - 0.02, out + 0.012, -0.3, 0.01, UPVC, { back: true, c: 0.006, way: ([k, p, h]) => [mid + s * k, p, top - k * rise + h] });
    if (fine) { m.flat(f, [[mid, out + 0.014, top + 0.03], [mid, out + 0.014, top - 0.012], [u, out + 0.014, e - 0.012], [u, out + 0.014, e + 0.03]], [0, 1, 0], RIDGE); if (near) { const g = f.across(u, 0, s), k = s > 0 ? [-out, -0.1] : [0.1, out]; gutter(m, g, k[0], k[1], 0, e + 0.01, UPVC); } }
  }
  if (fine) { ridge(m, alongRidge(f, mid), 0, out + 0.03 - back(top), 0, top + 0.075, rise, RIDGE, { r: 0.085, long: 0.36 }); const g = f.at(mid, out + 0.02, top - 0.02), n = near ? 12 : 6; m.mesh.poly(Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * (i / n); return [g[0] + f.t[0] * Math.cos(t) * 0.125 + f.n[0] * 0.04, g[1] + Math.sin(t) * 0.125, g[2] + f.t[1] * Math.cos(t) * 0.125 + f.n[1] * 0.04]; }), CAP); m.mesh.bar(f.at(mid, out - 0.12, top - 0.02), f.at(mid, out + 0.058, top - 0.02), 0.122, CAP, near ? 16 : 6); }
}
// The frame whose u runs out along the gable's ridge from where it leaves the main roof.
const alongRidge = (f, mid) => { const [x, , z] = f.at(mid, EDGE - (G.top - EAVE) / fall, 0); return new Frame(x, z, f.n[0], f.n[1]); };

// The ground's height before the house by the laser survey, along u about 3: it falls slowly over the lawn, faster down the bank.
const LINE = [[0, 21.75], [2.5, 21.52], [4.5, 21.38], [6.5, 21.18], [8, 20.98], [9, 20.86], [10, 20.55], [11, 20.33], [12, 20.12], [13.5, 19.88]];
const ground = (o) => { for (let i = 1; i < LINE.length; i++) if (o <= LINE[i][0]) { const [a, p] = LINE[i - 1], [b, q] = LINE[i]; return p + ((q - p) * (o - a)) / (b - a); } return LINE.at(-1)[1]; };

function garden(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, at = (kind, u, o, size, a = 0, h = ground(o)) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, h, size, a, 0]; };
  cannon(m, f, 3.853, 9.048, 20.865, { turn: 0.535 }); if (!some) return;
  // the stone screen from the wing's corner to the left, rough stones in uneven courses under a few flat ones
  const w = { u0: 1.2, u1: 3.96, o: 0.84, y0: 21.45, top: [[1.2, 22.36], [1.45, 22.5], [2.6, 22.46], [3.96, 22.47]] }, MORTAR = of('concrete', 0x5d5140); if (fine) ashlar(m, f, w, { tones: STONES, look: of('concrete', 0x84796a), mortar: MORTAR, high: [0.09, 0.19], long: [0.12, 0.42], rag: 0.045, swell: 0.02, split: 0.3, joint: 0.009, seed: 4 }); else m.wall(f, { ...w, look: of('concrete', 0x84796a) });
  m.flat(f, [[1.2, 0.5, 22.36], [3.96, 0.5, 22.47], [3.96, 0.85, 22.47], [1.2, 0.85, 22.36]], [0, 0, 1], of('concrete', 0x7c7264)); m.flat(f, [[1.2, 0.5, 21.45], [1.2, 0.84, 21.45], [1.2, 0.84, 22.36], [1.2, 0.5, 22.36]], [-1, 0, 0], of('concrete', 0x84796a)); m.flat(f, [[1.2, 0.5, 21.45], [3.96, 0.5, 21.45], [3.96, 0.5, 22.47], [1.2, 0.5, 22.36]], [0, -1, 0], of('concrete', 0x84796a));
  if (near) for (let u = 1.18, i = 0; u < 3.8; i++) { const l = 0.3 + 0.3 * chance(i * 3.1), c = Math.min(3.95, u + l); block(m, f, u + 0.005, c - 0.005, 0.5, 0.87, 0, 0.06 + 0.03 * chance(i * 5), { layer: LAYER.concrete, color: STONES[i % 6].map((v) => v * 0.9) }, { c: 0.015, back: true, way: ([p, q, h]) => [p, q, 22.4 + 0.1 * Math.min(1, (p - 1.2) * 4) - 0.02 * chance(i) + h] }); u = c; }
  if (fine) { const [x, , z] = f.at(1.08, 0.62, 0); m.mesh.lathe({ x, z, sides: near ? 16 : 8, rings: [[0.13, 21.6], [0.135, 21.66], [0.135, 22.12], [0.12, 22.22], [0.06, 22.28], [0.045, 22.3], [0.045, 22.32], [0.07, 22.33], [0.07, 22.4], [0.05, 22.42], [0.001, 22.42]], ...gloss(0x1a1b1d, 'black', 130) }); } // a black gas bottle against its end
  // before it the bed's edge: bricks set on end
  if (near) for (let i = 0; i < 20; i++) { const u = 2.5 + i * 0.077, o = 4.5; block(m, f, u, u + 0.066, o - 0.05, o + 0.05, ground(o) - 0.1, ground(o) + 0.085 + 0.012 * chance(i * 7), { layer: LAYER.concrete, color: lin([0x7b736a, 0x8a8177, 0x6b645d][i % 3]) }, { c: 0.006, back: true }); } else if (fine) m.box(f, 2.5, 4.04, 4.45, 4.55, 21.28, 21.47, of('concrete', 0x7b736a), { back: true });
  // the drive's two low steps, their edges painted white, and a whitened stone by the bed
  for (const [o, u, h] of [[7.6, 1.32, 0.025], [9.75, 1.95, 0.035]]) block(m, f, -1.9, u, o - 0.16, o, ground(o) - 0.15, ground(o) + h, gloss(0xd6d5cf, 'white', 230), { c: 0.012 });
  if (fine) cobble(m, f, 0.75, 4.05, 21.45, [0.3, 0.2, 0.12], 0.3, 2, gloss(0xe4e3dd, 'white', 220));
  // the slab the gun stands on, and flat stones stepping down from it
  for (const [a, b, p, q, h, look, t] of [[3.35, 4.75, 8.0, 9.32, 20.87, SLAB, -0.1], [3.62, 4.3, 9.3, 9.62, 20.76, SLAB, 0.05], [3.7, 4.34, 9.6, 9.95, 20.64, PALE, -0.06]]) block(m, f, a, b, p, q, h - 0.3, h, look, { c: 0.02, back: true, way: ([u, o, y]) => { const cu = (a + b) / 2, co = (p + q) / 2; return [cu + (u - cu) * Math.cos(t) - (o - co) * Math.sin(t), co + (u - cu) * Math.sin(t) + (o - co) * Math.cos(t), y]; } });
  if (fine) for (const [i, [u, o, l, d, h, y]] of [[6.55, 10.05, 0.42, 0.32, 0.28, 20.6], [6.1, 10.5, 0.34, 0.3, 0.24, 20.5], [6.35, 10.85, 0.4, 0.28, 0.22, 20.42], [5.95, 11.0, 0.34, 0.26, 0.2, 20.42], [6.6, 11.2, 0.36, 0.3, 0.24, 20.35], [5.62, 11.95, 0.75, 0.5, 0.28, 20.12], [6.35, 11.95, 0.6, 0.42, 0.26, 20.12], [5.05, 12.35, 0.3, 0.24, 0.16, 20.06], [7.0, 10.4, 0.4, 0.32, 0.26, 20.52], [7.3, 11.0, 0.42, 0.3, 0.26, 20.4], [7.9, 10.6, 0.36, 0.3, 0.24, 20.46], [8.5, 10.9, 0.44, 0.32, 0.26, 20.42], [4.25, 12.4, 0.3, 0.22, 0.14, 20.03], [9.2, 10.6, 0.36, 0.3, 0.24, 20.5]].entries()) cobble(m, f, u, o, y, [l, d, h], i * 1.7, i * 2.3, GREYS[i % 4]);
  // on the paving by the house, dark woven chairs round two low tables with pale frames, and a pot
  if (fine) {
    const put = (u, o, turn) => { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn); return new Frame(x, z, f.t[0] * c + f.n[0] * s, f.t[1] * c + f.n[1] * s); };
    const chair = (u, o, turn, k = 1) => { const g = put(u, o, turn), y = ground(o) + 0.02, b = (p, q, r, t, lo, hi, look = RATTAN) => m.box(g, p, q, r, t, y + lo, y + hi, look, { under: true, back: true }); b(-0.3 * k, 0.3 * k, -0.29, 0.27, 0.28, 0.36); b(-0.3 * k, 0.3 * k, 0.24, 0.28, 0.1, 0.3); b(-0.26 * k, 0.26 * k, -0.24, 0.24, 0.36, 0.4, gloss(0x55585e, 'grey', 220));
      for (const e of [-1, 1]) { b(e > 0 ? 0.3 * k : -0.37 * k, e > 0 ? 0.37 * k : -0.3 * k, -0.3, 0.33, 0.55, 0.59); for (const [p, q] of [[-0.3, -0.24], [0.25, 0.31]]) b(e > 0 ? 0.31 * k : -0.36 * k, e > 0 ? 0.36 * k : -0.31 * k, p, q, 0, 0.56); b(e > 0 ? 0.32 * k : -0.34 * k, e > 0 ? 0.34 * k : -0.32 * k, -0.3, 0.27, 0.12, 0.36); }
      block(m, g, -0.32 * k, 0.32 * k, 0, 0.045, 0, 0.44, RATTAN, { back: true, c: 0.012, way: ([p, q, h]) => [p, -0.27 - h * 0.28 + q, y + 0.34 + h] }); };
    chair(6.45, 2.4, -1.15); chair(7.3, 2.0, -0.12); chair(8.5, 2.3, 1.25, 1.25);
    for (const [a, b, p, q, h] of [[7.05, 7.5, 2.85, 3.3, 0.36], [7.75, 8.45, 2.8, 3.3, 0.38]]) { const y = ground(3.1) + 0.02; m.box(f, a, b, p, q, y + h - 0.03, y + h, LEGS, { under: true, back: true }); for (const u of [a, b - 0.035]) for (const o of [p, q - 0.035]) m.box(f, u, u + 0.035, o, o + 0.035, y, y + h - 0.03, LEGS, { back: true }); } m.box(f, 7.95, 8.4, 2.9, 3.25, 21.55, 21.65, CUSHION, { back: true });
    for (const [u, o, r, h, look] of [[8.9, 2.7, 0.16, 0.25, DARK], [-1.45, -3.0, 0.2, 0.3, DARK]]) { const [x, , z] = f.at(u, o, 0), y = o < 0 ? 21.82 : ground(o); m.mesh.lathe({ x, z, sides: near ? 14 : 8, rings: [[r * 0.75, y], [r, y + h], [r * 0.9, y + h], [0.001, y + h - 0.03]], ...look }); }
  }
  // what grows: cushions of ice plant on the bank, silver daisies beside the drive, heathers round the lawn's corner
  const big = [at('iceplant', 3.28, 11.12, 1.0, 0, 20.33), at('iceplant', 4.15, 10.85, 0.95, 0, 20.5), at('iceplant', 4.68, 10.72, 0.85, 0, 20.52), at('redice', 5.25, 10.85, 1.0, 0, 20.45), at('redice', 5.68, 10.95, 0.8, 0, 20.36), at('redice', 5.25, 11.2, 0.62, 0, 20.3), at('purpleice', 4.62, 12.15, 0.72, 0, 20.08), at('purpleice', 5.2, 12.2, 0.7, 0, 20.08), at('paleice', 5.5, 4.65, 0.8, 0, 21.37), at('arctotis', 2.5, 10.25, 0.85, 1), at('arctotis', 2.95, 9.7, 0.8, 2), at('arctotis', 3.35, 9.45, 0.6, 3), at('arctotis', 2.25, 10.5, 0.6, 4)];
  const more = [at('redice', 5.5, 9.85, 0.5, 0, 20.55), at('redice', 6.0, 9.9, 0.45, 0, 20.52), at('russet', 3.15, 2.3, 0.62), at('bush', 3.15, 2.3, 0.6, 3), at('heathery', 1.65, 7.0, 0.42, 1), at('heathery', 1.75, 6.4, 0.44, 2), at('russet', 1.75, 6.4, 0.44), at('heathery', 1.95, 5.8, 0.46, 3), at('heathery', 2.3, 5.4, 0.44, 4), at('russet', 2.3, 5.4, 0.44), at('hebe', 1.5, 4.7, 0.5, 5), at('daisies', 1.5, 4.7, 0.55), at('hebe', 2.05, 4.4, 0.5, 6), at('daisies', 2.05, 4.4, 0.56), at('daisies', 1.75, 4.5, 0.6, 2), at('hebe', 2.7, 2.6, 0.4, 7), at('heathery', 3.6, 2.6, 0.4, 8), at('yellowcrop', 3.72, 12.1, 0.5, 1), at('iceleaves', 4.72, 11.35, 0.75, 1, 20.2), at('iceleaves', 4.22, 11.3, 0.8, 2, 20.24), at('straps', 4.45, 9.65, 0.25, 3), at('flax', 8.9, 2.7, 0.33, 1, ground(2.7) + 0.22), at('straps', -1.45, -3.0, 0.62, 1, 22.1), at('hebe', 7.6, 10.9, 0.5, 4), at('heathery', 8.6, 11.3, 0.55, 5), at('stonecrop', 6.8, 11.6, 0.5, 5), at('daisies', 7.6, 10.9, 0.55)];
  plant(m.mesh, near ? [...big, ...more] : big, near ? m.level : fine ? 1 : 0.5, true);
}

export const APPLETREE = { 232911345: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); garden(m); } };
