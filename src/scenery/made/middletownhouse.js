// Middletown House, Middle Town, St Martin's: the white house by the lane with its wing under red tiles, and what stands in its garden.
// Read from P749 (the front, 2011), P1008 (the same front over the hedges), P722 (from the west along the lane), P1025 (from the air), solved together with the laser survey: corners fall within 2 pixels.
// F: u along the front from the wing's west corner, o out from the front wall towards the lane. Heights are metres over mean sea.
// Judged: everything behind (its shape is the survey's and the map's, its openings made up), the west wall's small window (P1008 has only its shadow), the rooms. The name on the slate by the porch can't be read, so it is left blank.
import { PAINTS, block, chance, glazing, ridge, rolltiles, shiplap, tub } from '../kit.js';
import { bicycle } from '../kit-bicycle.js';
import { COVERS } from '../looks.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import own from './own.gen.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) });
const F = new Frame(2000.13, -6210.23, 0.973, -0.2308);
const LIME = of('render', 0xefeee6), WHITE = gloss(0xf0efe8), SAGE = gloss(0x8d8f6d), LEAF = gloss(0x74774f, 'sage'), DARK = gloss(0x2b2c2d, 'black'), SILL = of('slate', 0x3b3d3e), SLATE = { layer: LAYER.slate, color: lin(0x6f7574) }, RED = of('concrete', 0xa35d44), CAST = of('concrete', 0xaaa28c), STEP = of('concrete', 0x8f8774), STEEL = gloss(0xa9adb0, 'grey');
const TILE = [0xa8614a, 0xae6850, 0x9f5a44, 0xb06d55, 0xa4634e].map(lin), FAR = { ...COVERS.pantile, color: lin(0x93523e) };
// The house J to L, the wing 0 to J, W behind its front; each a ridge, and how far it falls for a metre out.
const J = 8.73, L = 17.11, W = 0.07, MID = -3.01, RIDGE = 16.92, FALL = 0.7355, REAR = -5.95, WMID = -3.28, WRIDGE = 16.29, WFALL = 0.722, LOW = -8.65, NEAR = -6.6, STEPIN = 1.04, FOOT = 9.15, FLOOR = 10.22;
const roofA = (o) => RIDGE - FALL * Math.abs(o - MID), roofB = (o) => WRIDGE - WFALL * Math.abs(o - WMID);
const box = (m, f, ...q) => (m.level > 2 ? block(m, f, ...q, { c: 0.006, back: true }) : m.box(f, ...q, { under: true, back: true }));
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.1, deep: 0.07, sill: false, ajar: false, ...more });
const light = (u0, u1, y0, y1, split, more) => ({ u0, u1, y0, y1, style: { split }, make: 'casement', paint: SAGE, frame: 0.07, deep: 0.1, sill: false, ajar: false, ...more });
// An end wall across the house at u, looking along `way`; its top a line of [o, y], holes in o too.
function side(m, u, way, line, look, holes = [], foot = FOOT) {
  const s = -way, top = line.map(([o, y]) => [s * o, y - 0.03]).sort((p, q) => p[0] - q[0]);
  m.wall(F.across(u, 0, way), { u0: top[0][0], u1: top.at(-1)[0], y0: foot, top, look, holes: holes.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })) });
}
// The dark board up a gable's edge, seen from both sides.
function verge(m, u, way, line) { if (m.level > 0.5) for (let i = 1; i < line.length; i++) { const [a, p] = line[i - 1], [b, q] = line[i]; for (const [x, w] of [[u + 0.055 * way, way], [u + 0.03 * way, -way]]) m.flat(F, [[x, a, p + 0.045], [x, b, q + 0.045], [x, b, q - 0.07], [x, a, p - 0.07]], [w, 0, 0], DARK); } }
const back = (u0, u1, o, y, look, m, holes = []) => m.wall(F.back(0, 0), { u0: -u1, u1: -u0, o: -o, y0: FOOT, top: [[-u1, y - 0.03], [-u0, y - 0.03]], look, holes: holes.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })) });
// A white stack: a shaft, a thin course standing out, and a top that draws in a little; a steel flue with its cowl.
function stack(m, u0, u1, o0, o1, y0, top) {
  const B = (g, a, b, way) => block(m, F, u0 - g, u1 + g, o0 - g, o1 + g, a, b, LIME, { c: 0.015, back: true, ...(way && { way }) }), c = (u0 + u1) / 2, d = (o0 + o1) / 2; B(0, y0, top - 0.42); if (m.level > 1) B(0.035, top - 0.42, top - 0.385);
  B(0, top - 0.385, top, ([u, o, y]) => { const t = 1 - (0.09 * (y - top + 0.385)) / 0.385; return [c + (u - c) * t, d + (o - d) * t, y]; });
  if (m.level < 1) return; const [x, , z] = F.at(c, d, 0), n = m.level > 2 ? 16 : 7; m.mesh.lathe({ x, z, sides: n, rings: [[0.075, top], [0.075, top + 0.3]], ...STEEL }); m.mesh.lathe({ x, z, sides: n, rings: [[0.1, top + 0.28], [0.15, top + 0.33], [0.13, top + 0.38], [0.001, top + 0.4]], ...DARK });
}

function house(m) {
  const fine = m.level > 1, near = m.level > 2, T = roofA(0) - 0.03;
  const ups = [sash(10.17, 10.97, 13.27, 14.4), sash(14.77, 15.57, 13.27, 14.4)], lows = [sash(10.17, 10.97, 10.95, 12.22), sash(14.68, 15.5, 10.93, 12.22)];
  const door = { u0: 12.42, u1: 13.3, y0: FLOOR, y1: 12.17, style: 'door', leaf: 'half', panes: [1, 1], paint: LEAF, frame: WHITE, deep: 0.08, sill: false, step: false, lock: 'right' };
  m.wall(F, { u0: J, u1: L, y0: FOOT, top: [[J, T], [L, T]], look: LIME, holes: [...ups, ...lows, door] });
  const line = [[0, roofA(0)], [MID, RIDGE], [REAR, roofA(REAR)]]; side(m, L, 1, line, LIME); side(m, J, -1, line, LIME);
  back(J, L, REAR, roofA(REAR), LIME, m, fine || near ? [sash(10.2, 11, 13.3, 14.3), sash(15.2, 16, 13.3, 14.3), sash(15.3, 16.1, 11, 12.2)] : []);
  m.roof(F, { u0: J - 0.05, u1: L + 0.05, mid: MID, ridge: RIDGE - 0.02, front: [0, roofA(0) - 0.02], back: [REAR, roofA(REAR) - 0.02], cover: SLATE, eaves: 0.1, tiles: RED, spout: DARK });
  for (const [u, w] of [[L, 1], [J, -1]]) verge(m, u, w, [[0.1, roofA(0.1)], [MID, RIDGE], [REAR - 0.1, roofA(REAR - 0.1)]]);
  if (m.level > 0) for (const [f, a, b, o] of [[F, J, L, 0], [F.back(0, 0), -L, -J, -REAR]]) box(m, f, a - 0.04, b + 0.04, o - 0.02, o + 0.07, T - 0.24, T - 0.01, DARK);
  stack(m, J - 0.14, J + 0.5, -3.6, -2.5, 15.6, 17.84); stack(m, L - 0.66, L, -3.6, -2.5, 16.2, 17.86);
  if (!fine) return;
  for (const h of [...ups, ...lows]) { box(m, F, h.u0 - 0.06, h.u1 + 0.06, -0.06, 0.06, h.y0 - 0.055, h.y0, SILL); } for (const h of ups) for (const y of [13.45, 13.62]) box(m, F, h.u0 + 0.07, h.u1 - 0.07, -0.05, -0.025, y - 0.02, y + 0.02, WHITE); // rails across the upper windows' lower halves
  for (const u of [12.5]) box(m, F, u - 0.17, u + 0.17, MID - 0.12, MID + 0.12, RIDGE + 0.05, RIDGE + 0.13, DARK); box(m, F, 9.04, 9.16, 0, 0.07, 12.58, 12.72, gloss(0xc9c9bd)); m.pipe(F, L - 0.11, 0, 9.85, T - 0.14, DARK); box(m, F, 14.1, 14.17, 0, 0.07, 10.1, 10.72, gloss(0x8d8f88, 'grey'));
  // lead where the stacks meet the slates, and the grey foot of the walls
  for (const [a, b] of [[J, J + 0.55], [L - 0.71, L + 0.02]]) m.flat(F, [[a, -2.49, roofA(-2.49) + 0.055], [b, -2.49, roofA(-2.49) + 0.055], [b, -2.3, roofA(-2.3) + 0.06], [a, -2.3, roofA(-2.3) + 0.06]], [0, FALL, 1], of('concrete', 0x6d6f70)); box(m, F, 14.07, L + 0.015, 0, 0.015, FOOT, 9.97, CAST); { const g = F.across(L, 0, 1); box(m, g, -0.015, -REAR, 0, 0.015, FOOT, 9.97, CAST); }
}

// The porch: low white walls, narrow lights over them, an open doorway, boards in its point under deep dark edges.
function porch(m) {
  const f = F, a = 11.64, b = 14.07, c = 12.855, O = 1.19, near = m.level > 2, fine = m.level > 1, d0 = 12.37, d1 = 13.39, cap = 12.2, top = 13.3, fall = 0.745, half = 1.42, y = (w) => top - fall * w, pane = { style: { split: [], grid: [1, 2] }, make: 'casement', paint: WHITE, frame: 0.035, deep: 0.03, sill: false, ajar: false };
  m.wall(f, { u0: a, u1: d0, o: O, y0: FOOT, top: [[a, cap], [d0, cap]], look: LIME, holes: [{ u0: 11.83, u1: 12.14, y0: 11.17, y1: 12.13, ...pane }] }); m.wall(f, { u0: d1, u1: b, o: O, y0: FOOT, top: [[d1, cap], [b, cap]], look: LIME, holes: [{ u0: 13.55, u1: 13.85, y0: 11.17, y1: 12.13, ...pane }] });
  for (const [u, w] of [[b, 1], [a, -1]]) side(m, u, w, [[0, cap + 0.03], [O, cap + 0.03]], LIME, [{ u0: 0.22, u1: 0.58, y0: 11.17, y1: 12.13, ...pane }, { u0: 0.68, u1: 1.02, y0: 11.17, y1: 12.13, ...pane }]);
  m.wall(f, { u0: a, u1: b, o: O + 0.01, y0: cap, top: [[a, y(c - a) - 0.02], [c, top - 0.02], [b, y(b - c) - 0.02]], look: WHITE });
  const g = f.across(c, 0, -1); m.roof(g, { u0: 0, u1: O + 0.33, mid: 0, ridge: top, front: [half - 0.1, y(half - 0.1)], back: [0.1 - half, y(half - 0.1)], cover: { layer: LAYER.slate, color: lin(0x545957) }, eaves: 0.1, gutter: false, tiles: RED });
  for (const s of [-1, 1]) for (const [o, w] of [[O + 0.345, 1], [O + 0.31, -1]]) m.flat(f, [[c, o, top + 0.06], [c + s * (half + 0.03), o, y(half + 0.03) + 0.06], [c + s * (half + 0.03), o, y(half + 0.03) - 0.16], [c + s * (half - 0.14), o, y(half + 0.03) - 0.16], [c, o, top - 0.17]], [0, w, 0], DARK);
  if (!fine) return;
  for (const s of [-1, 1]) { const e = c + s * (half - 0.01); box(m, f, Math.min(e, e + 0.02 * s), Math.max(e, e + 0.02 * s), 0, O + 0.32, y(half) - 0.14, y(half) + 0.03, DARK); const i = s < 0 ? a : b; m.flat(f, [[i, 0, y(half) - 0.13], [e, 0, y(half) - 0.13], [e, O + 0.31, y(half) - 0.13], [i, O + 0.31, y(half) - 0.13]], [0, 0, -1], WHITE); }
  if (near) shiplap(m, f, { o: O + 0.012, y0: cap + 0.04, y1: top - 0.12, span: (h) => { const w = Math.min((b - a) / 2, (top - 0.06 - h) / fall); return [c - w, c + w]; } }, WHITE, { high: 0.13, seed: 4 });
  box(m, f, a - 0.01, b + 0.01, O, O + 0.03, cap - 0.03, cap + 0.06, WHITE); for (const [p, q] of [[a - 0.03, d0 + 0.02], [d1 - 0.02, b + 0.03]]) box(m, f, p, q, O - 0.2, O + 0.045, 11.03, 11.08, WHITE); for (const u of [[a - 0.045, a + 0.16], [b - 0.16, b + 0.045]]) box(m, f, ...u, 0, O, 11.03, 11.08, WHITE); // its sill, all round
  for (const u of [d0 - 0.05, d1 - 0.05 + 0.01]) box(m, f, u, u + 0.1, O - 0.1, O + 0.02, FLOOR, cap, WHITE);
  // inside: the floor, the ceiling, the walls' inner faces
  box(m, f, a, b, 0, O + 0.1, 9.2, FLOOR, CAST); m.flat(f, [[a, 0, cap], [b, 0, cap], [b, O, cap], [a, O, cap]], [0, 0, -1], WHITE); m.flat(f, [[a + 0.14, 0, FLOOR], [a + 0.14, O, FLOOR], [a + 0.14, O, 11.05], [a + 0.14, 0, 11.05]], [1, 0, 0], LIME); m.flat(f, [[b - 0.14, 0, FLOOR], [b - 0.14, O, FLOOR], [b - 0.14, O, 11.05], [b - 0.14, 0, 11.05]], [-1, 0, 0], LIME); m.flat(f, [[a, O - 0.13, FLOOR], [d0, O - 0.13, FLOOR], [d0, O - 0.13, 11.05], [a, O - 0.13, 11.05]], [0, -1, 0], LIME);
  box(m, f, 13.45, 14.02, O, O + 0.018, 10.9, 10.98, SILL); // the slate with the house's name
}

function wing(m) {
  const fine = m.level > 1, near = m.level > 2, T = roofB(-W) - 0.03, a = 1.72, b = 4.78, foot = 10.13, head = 13.63, in2 = -W - 0.14;
  const high = light(6.0, 7.7, 13.05, 13.62, [0.25, 0.5, 0.75], { frame: 0.05 }), low = light(5.99, 7.69, 10.74, 12.03, [0.3, 0.55, 0.79]);
  m.wall(F, { u0: 0, u1: a, o: -W, y0: FOOT, top: [[0, T], [a, T]], look: LIME }); m.wall(F, { u0: b, u1: J, o: -W, y0: FOOT, top: [[b, T], [J, T]], look: LIME, holes: [high, low] }); for (const [p, q] of [[FOOT, foot], [head, T]]) m.wall(F, { u0: a, u1: b, o: -W, y0: p, top: [[a, q], [b, q]], look: LIME });
  // the tall screen of sage timber: six lights above, a deep beam, then a pair of doors between fixed lights, each with a low pane
  for (const [u, s] of [[a, 1], [b, -1]]) m.flat(F, [[u, -W, foot], [u, in2, foot], [u, in2, head], [u, -W, head]], [s, 0, 0], LIME); m.flat(F, [[a, -W, head], [b, -W, head], [b, in2, head], [a, in2, head]], [0, 0, -1], LIME); m.flat(F, [[a, -W, foot], [b, -W, foot], [b, in2, foot], [a, in2, foot]], [0, 0, 1], CAST);
  glazing(m, F, in2, { u0: a, u1: b, y0: 12.4, top: [[a, head], [b, head]], at: [2.31, 2.83, 3.35, 3.87, 4.37], look: SAGE, w: 0.085, seed: 61 }); glazing(m, F, in2, { u0: a, u1: b, y0: foot, top: [[a, 12.0], [b, 12.0]], at: [2.31, 2.83, 3.35, 3.92, 4.41], rails: [10.93], look: SAGE, w: 0.12, seed: 62 }); box(m, F, a, b, in2 - 0.03, in2 + 0.05, 11.98, 12.42, SAGE);
  if (fine) { box(m, F, a - 0.02, b, in2, -W + 0.01, 12.26, 12.3, SAGE); for (const [p, q] of [[2.33, 2.82], [3.38, 3.88], [3.95, 4.42]]) { for (const [g, h, r, s] of [[p, p + 0.085, foot + 0.05, 11.95], [q - 0.085, q, foot + 0.05, 11.95], [p, q, 11.85, 11.95], [p, q, 10.85, 11.0], [p, q, foot + 0.05, foot + 0.2]]) box(m, F, g, h, in2, in2 + 0.035, r, s, SAGE); } box(m, F, 3.83, 3.86, in2 + 0.03, in2 + 0.08, 11.0, 11.16, STEEL); }
  // the walls round its west end and behind, where the roof runs on down nearly to a man's height
  side(m, 0, -1, [[-W, roofB(-W)], [WMID, WRIDGE], [NEAR, roofB(NEAR)]], LIME, [light(-3.75, -3.3, 12.5, 13.4, [], { frame: 0.06 })]); back(0, STEPIN, NEAR, roofB(NEAR), LIME, m); side(m, STEPIN, -1, [[NEAR, roofB(NEAR)], [LOW, roofB(LOW)]], LIME); side(m, J, 1, [[REAR, roofB(REAR)], [LOW, roofB(LOW)]], LIME);
  back(STEPIN, J, LOW, roofB(LOW), LIME, m, fine || near ? [light(2.2, 3.4, 11, 12, [0.5]), light(6.6, 7.6, 11, 12, [0.5])] : []);
  const at = (o) => ({ mid: WMID, ridge: WRIDGE, o, y: roofB(o) }), e0 = -W + 0.09, e1 = LOW - 0.12, rows = 17, below = Math.round(((NEAR - 0.1 - e1) / (WMID - e1)) * rows), tiles = { u0: -0.06, wide: 0.285, rolls: 1, high: 0.04, tones: TILE, far: FAR };
  rolltiles(m, F, { ...tiles, u1: J, ...at(e0), courses: 13, seed: 21 }); rolltiles(m, F, { ...tiles, u1: J, ...at(e1), courses: rows, seed: 22, from: (j) => (j < below ? STEPIN - 0.04 : -0.06) });
  verge(m, 0, -1, [[e0, roofB(e0)], [WMID, WRIDGE], [NEAR - 0.1, roofB(NEAR - 0.1)]]); verge(m, STEPIN, -1, [[NEAR - 0.1, roofB(NEAR - 0.1)], [e1, roofB(e1)]]);
  if (m.level > 0) { box(m, F, -0.05, J, -W - 0.02, -W + 0.07, T - 0.2, T, DARK); if (near) { ridge(m, F, -0.06, J, WMID, WRIDGE + 0.1, WFALL, RED); eaves(m); } else m.flat(F, [[-0.06, WMID + 0.14, WRIDGE], [J, WMID + 0.14, WRIDGE], [J, WMID, WRIDGE + 0.09], [-0.06, WMID, WRIDGE + 0.09]], [0, 1, 1], RED); }
  if (!fine) return;
  for (const u of [2.7, 5.8]) box(m, F, u - 0.17, u + 0.17, WMID - 0.12, WMID + 0.12, WRIDGE + 0.08, WRIDGE + 0.15, DARK); for (const h of [high, low]) box(m, F, h.u0 - 0.04, h.u1 + 0.03, -W - 0.09, -W + 0.06, h.y0 - 0.05, h.y0, SILL); box(m, F, 5.13, 5.67, -W, -W + 0.02, 10.86, 10.92, SILL); m.pipe(F, 0.07, -W, 9.6, T - 0.14, DARK); m.mesh.bar(F.at(0.0, WMID, WRIDGE + 0.05), F.at(0.0, WMID, WRIDGE + 0.36), 0.035, DARK, 6);
  // a model boat on the sill, its two sails against the glass
  const s = -W - 0.055, SAIL = gloss(0xd9d7c6); m.flat(F, [[6.62, s, 11.02], [6.98, s, 11.02], [6.98, s, 11.72]], [0, 1, 0], SAIL); m.flat(F, [[7.06, s, 11.02], [7.36, s, 11.02], [7.07, s, 11.68]], [0, 1, 0], SAIL); m.flat(F, [[6.72, s, 10.95], [7.3, s, 10.95], [7.22, s, 10.84], [6.82, s, 10.84]], [0, 1, 0], gloss(0x5a3a28, 'brown'));
}

// The gabled porch behind the house, from the map's outline and the survey's heights alone.
function rear(m) {
  const a = 12.25, b = 14.6, c = (a + b) / 2, end = -8.1, top = 12.95, fall = 0.745, y = (w) => top - fall * w, W2 = F.back(0, 0), e = y(b - c);
  m.wall(W2, { u0: -b, u1: -a, o: -end, y0: FOOT, top: [[-b, e - 0.03], [-c, top - 0.03], [-a, e - 0.03]], look: LIME, holes: [{ u0: -c - 0.45, u1: -c + 0.45, y0: 10.05, y1: 12.05, style: 'door', leaf: 'half', paint: LEAF, frame: WHITE, deep: 0.08, sill: false }] });
  for (const [u, w] of [[b, 1], [a, -1]]) side(m, u, w, [[REAR, e], [end, e]], LIME); m.roof(F.across(c, 0, -1), { u0: end - 0.15, u1: REAR, mid: 0, ridge: top, front: [b - c, e], back: [a - c, e], cover: SLATE, eaves: 0.14, gutter: false, tiles: RED });
}

const eaves = (m) => { const o = -W + 0.06, y = roofB(o) - 0.05; m.box(F, -0.05, J, o, o + 0.1, y - 0.09, y + 0.005, DARK); };

const hues = (list) => list.map((h) => of('concrete', h)), STONES = hues([0x756b5c, 0x655d50, 0x857b6c, 0x5b5449, 0x6f634f, 0x877f6f, 0x625e55]);
const PINE = [0x8f7a5c, 0x877254, 0x988365, 0x7f6b4f].map((h) => of('boards', h));
// What stands about it. The ground rises from about 9.3 by the lane to 9.9 at the door.
function garden(m) {
  const f = F, near = m.level > 2, fine = m.level > 1; if (m.level < 1) return;
  // the sloping path of pale concrete, its side showing where it nears the porch; two steps down to the paving
  const path = [[12.15, 6.1, 9.8], [13.45, 6.15, 9.8], [13.3, 2.5, 10.06], [13.3, 1.2, FLOOR], [11.7, 1.2, FLOOR], [11.6, 2.3, 10.08]]; m.flat(f, [path[0], path[1], path[2], path[5]], [0, 0, 1], CAST); m.flat(f, [path[5], path[2], path[3], path[4]], [0, 0, 1], CAST); for (const [p, q, s] of [[1, 2, 1], [2, 3, 1], [5, 4, -1], [0, 5, -1]]) m.flat(f, [path[p], path[q], [path[q][0], path[q][1], 9.4], [path[p][0], path[p][1], 9.4]], [s, 0, 0], STEP);
  box(m, f, 13.3, 14.35, 1.19, 2.0, 9.5, 10.06, STEP); box(m, f, 13.3, 15.5, 1.19, 2.25, 9.4, 9.9, CAST); box(m, f, 14.07, 15.5, 0, 1.19, 9.4, 9.9, CAST); box(m, f, 15.5, 17.9, 0, 0.55, 9.4, 9.89, CAST); box(m, f, 17.11, 17.9, -6.2, 0, 9.4, 9.9, CAST);
  // the stone walls: one from the lane to the wing, one along the lane from the gate's post
  const row = (line, seed, size) => boulderWall(m, f, line, { looks: STONES, wide: 0.62, size, seed, round: true, side: 1 }), other = (line, seed, size) => boulderWall(m, f, line, { looks: STONES, wide: 0.62, size, seed, round: true, side: -1 });
  const runs = [[[8.55, 10.3, 9.35, 10.15], [8.6, 5, 9.5, 10.4], [8.72, 0.15, 9.6, 10.45]], [[13.5, 11.95, 9.2, 9.86], [15.6, 12.55, 9.2, 9.96], [18.6, 13.35, 9.2, 9.97], [22.2, 14.1, 9.2, 9.9], [26.5, 15.0, 9.25, 9.9]]];
  if (fine) for (const q of [row, other]) { q(runs[0], 3, 0.27); q(runs[1], 7, 0.34); }
  else for (const line of runs) for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(-(b[1] - a[1]) / l) * 0.25, ((b[0] - a[0]) / l) * 0.25], p = (q, s, y) => [q[0] + n[0] * s, q[1] + n[1] * s, y], HEAP = of('dry', 0x857b6c);
    for (const s of [-1, 1]) m.flat(f, [p(a, s * 1.2, a[2] - 0.3), p(b, s * 1.2, b[2] - 0.3), p(b, s, b[3]), p(a, s, a[3])], [n[0] * s, n[1] * s, 0], HEAP); m.flat(f, [p(a, -1, a[3]), p(b, -1, b[3]), p(b, 1, b[3]), p(a, 1, a[3])], [0, 0, 1], HEAP); } // from far off, the same walls plain
  block(m, f, 12.9, 13.32, 11.75, 12.1, 9.0, 10.28, of('concrete', 0x9a8d78), { c: 0.05, back: true, way: ([u, o, y]) => [u + 0.05 * (y - 9) * (u > 13.1 ? -1 : 1) + 0.03 * Math.sin(y * 5), o, y + 0.06 * (u - 13)] });
  // the boarded box for gas bottles by the gate, its lid falling away behind
  { const p = f.at(14.55, 10.95, 0), g = new Frame(p[0], p[2], f.t[0] * 0.97 + f.n[0] * 0.24, f.t[1] * 0.97 + f.n[1] * 0.24), w = 1.3, d = 0.78, y0 = 9.4, y1 = 10.32, B = (u0, u1, o0, o1, a, b, l, cut) => block(m, g, u0 - w, u1 - w, o0, o1, a, b, l, { c: 0.008, back: true, ...(cut && { way: ([u, o, y]) => [u, o, y > y0 + 0.5 ? y + o * 0.16 : y] }) });
    if (!fine) B(0, w, -d, 0, y0, y1, PINE[0]); else { B(0.03, w - 0.03, -d + 0.03, -0.05, y0, y1 - 0.02, of('boards', 0x54452f), true); for (const u of [0, w - 0.09]) for (const o of [-d, -0.09]) B(u, u + 0.09, o, o + 0.09, y0, y1, PINE[1], true);
      for (let i = 0; i < 5; i++) { const a = y0 + 0.03 + i * 0.172, l = PINE[i % 4]; B(0.09, w - 0.09, -0.06, -0.022, a, a + 0.158, l, i > 2); for (const u of [[0.02, 0.058], [w - 0.058, w - 0.02]]) B(...u, -d + 0.09, -0.09, a, a + 0.158, PINE[(i + 2) % 4], i > 2); } }
    block(m, g, -w - 0.06, 0.06, -d - 0.06, 0.07, y1, y1 + 0.035, of('concrete', 0x6f726c), { back: true, way: ([u, o, y]) => [u, o, y + o * 0.16] }); }
  // the fence at the wing's corner, two rails on posts, and its like beyond the house
  const post = (u, o, y0, y1) => box(m, f, u - 0.05, u + 0.05, o - 0.05, o + 0.05, y0, y1, PINE[2]), rail = (u0, u1, o, y) => box(m, f, u0, u1, o + 0.04, o + 0.075, y, y + 0.1, PINE[0]);
  for (const u of [-0.25, -1.9, -3.6]) post(u, -0.6, 9.3, 10.75); for (const y of [10.05, 10.5]) rail(-3.65, -0.2, -0.6, y); for (const u of [18.05, 20.3, 22.4]) post(u, -2.2, 9.3, 11.0 + (u - 18) * 0.1); for (const y of [10.25, 10.72]) rail(18, 22.45, -2.2, y);
  if (!fine) { plant(m.mesh, own.gardens.middletownhouse, m.level, true); return; }
  for (const u of [-5.9, -8.2, -10.5]) post(u, -0.9, 9.4, 10.8); if (near) for (const y of [10.15, 10.45, 10.7]) m.mesh.bar(f.at(-3.6, -0.6, y), f.at(-10.5, -0.9, y + 0.05), 0.004, STEEL, 3);
  // flags let into the grass
  for (const [u0, u1, o0, o1, y] of [[14.2, 15.1, 6.6, 7.3, 9.81], [18.15, 18.9, 10.9, 11.65, 9.48], [13.6, 14.5, 7.5, 8.3, 9.68]]) box(m, f, u0, u1, o0, o1, y - 0.1, y + 0.035, of('slate', 0x8a908f));
  // pots along the wall, a trough, the blue pot by the step; the bicycle against the wall
  const clay = [0x9c5a3e, 0xa76447, 0x8f5138].map((h) => of('concrete', h)); [[14.3, 0.28, 0.2], [14.62, 0.24, 0.17], [14.85, 0.24, 0.17], [15.1, 0.24, 0.2], [15.38, 0.28, 0.26], [13.9, 1.45, 0.14], [14.08, 1.42, 0.12]].forEach(([u, o, s], i) => tub(m, f, u, o, 9.9, s, clay[i % 3])); box(m, f, 15.75, 16.35, 0.18, 0.4, 9.89, 10.07, clay[1]); tub(m, f, 13.55, 1.55, 10.06, 0.34, gloss(0x1d2230, 'navy'));
  { const p = f.at(9.25, 9.0, 0); bicycle(m, new Frame(p[0], p[2], -f.n[0], -f.n[1]), 0, 0, 9.5, { way: 1, paint: gloss(0x9fb3c4, 'grey'), low: true }); }
  plant(m.mesh, own.gardens.middletownhouse, m.level, true); olive(m, f.at(17.3, 5.4, 9.8));
}
// A young olive: one thin stem with a bend in it, whips low down, a small grey-green head.
function olive(m, p) {
  const near = m.level > 2, bark = of('rubble', 0x7c7161), looks = [0x6b7557, 0x7e886c, 0x565f45, 0x8f987f].map((h) => of('render', h)), r = (k) => chance(k * 1.37 + 5), at = (x, y, z) => [p[0] + x, p[1] + y, p[2] + z], stem = [at(0, -0.1, 0), at(0.03, 0.5, 0.01), at(-0.02, 0.9, 0), at(0.03, 1.25, 0.02), at(0.05, 1.7, 0)]; for (let i = 1; i < stem.length; i++) m.mesh.bar(stem[i - 1], stem[i], 0.022 - i * 0.003, bark, near ? 7 : 4);
  const twig = (a, b, n, l) => { m.mesh.bar(a, b, 0.006, bark, 3); for (let i = 0; i < n; i++) { const t = 0.25 + 0.8 * r(i + a[0] * 9 + b[1] * 31), q = a.map((v, k) => v + (b[k] - v) * t + (r(i * 3 + k * 7 + b[0] * 17) - 0.5) * 0.14), g = r(i * 5 + b[2] * 13) * 6.28, c = Math.cos(g), s = Math.sin(g), h = 0.2 + 0.7 * r(i + 77), w = l * 0.2; m.mesh.blade([[q[0] - s * w, q[1], q[2] + c * w], [q[0] + c * l * 0.6, q[1] + h * l * 0.6, q[2] + s * l * 0.6], [q[0] + s * w, q[1], q[2] - c * w], [q[0] - c * l * 0.5, q[1] - h * l * 0.5, q[2] - s * l * 0.5]], [c * 0.3, 1, s * 0.3], looks[i % 4]); } };
  const n = near ? 34 : 10; for (let i = 0; i < n; i++) { const a = i * 2.4, y0 = 1.1 + 0.55 * r(i), l = 0.22 + 0.25 * r(i + 50); twig(at(0.03, y0, 0), at(Math.cos(a) * l, y0 + 0.12 + 0.3 * r(i + 90), Math.sin(a) * l), near ? 26 : 5, near ? 0.055 : 0.15); } for (let i = 0; i < 9; i++) { const a = i * 2.4, y0 = 0.35 + 0.05 * i; twig(at(0.01, y0, 0), at(Math.cos(a) * 0.32, y0 + 0.2, Math.sin(a) * 0.32), near ? 6 : 2, near ? 0.05 : 0.1); }
}

export const MIDDLETOWN_HOUSE = { 233562817: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); porch(m); wing(m); rear(m); garden(m); } };
