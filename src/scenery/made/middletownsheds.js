// The small slate shed across the slate house's garden at Middle Town, St Martin's, and the sky-blue hut beyond the hedge.
// Read from P370 (2012), its camera solved with the laser survey. Judged: the sides turned away from it; no door of either can be seen, so none is drawn.
// S: the shed's north wall, u from its east end, o out. H: the hut's east wall, u from its south end, o out.
import { PAINTS, block, boulder, chance, shiplap } from '../kit.js';
import { plant } from '../garden.js';
import { Frame, lin } from '../parts.js';
import { airy } from '../thicket.js';
import { POINTING, granite, lichen, oldBoards, slated } from '../recipes.js';
import { LAYER } from '../textures.js';
import own from './own.gen.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) });
const box = (m, f, ...q) => (m.level > 2 ? block(m, f, ...q, { c: 0.006, back: true }) : m.box(f, ...q, { under: true, back: true }));
// An end wall at u looking along `way`: its frame, and o there turned into the frame's own u.
const end = (f, u, way) => [f.across(u, 0, way), (o) => -way * o], sorted = (list) => list.sort((a, b) => a[0] - b[0]);

const S = new Frame(2067.15, -6155.62, -0.9918, -0.1278), H = new Frame(2041.19, -6159.45, -0.3781, -0.9258);
const RUBBLE = { tones: [0x7d766a, 0x746e63, 0x857d6e, 0x787164, 0x8a8170, 0x6d665a, 0x80776a].map(lin), look: of('coursed', 0x7d7467), mortar: POINTING.tan, high: [0.14, 0.27], long: [0.2, 0.6], rag: 0.036, joint: 0.005, swell: 0.01, rough: 0.008, split: 0.35, vary: 0.24 };
const BLUE = [0x666c76, 0x70767f, 0x5e646e, 0x6b7078], GOLD = [0x8a8352, 0x7d7a5c, 0x958a4a], BEAM = of('boards', 0x8b7a62), PALE = gloss(0xa9aba5, 'grey'), DARK = of('boards', 0x35322e);

function shed(m) {
  const near = m.level > 2, fine = m.level > 1, L = 5.18, D = -4.1, MID = -2.177, R = 11.21, E = 9.742, FOOT = 6.55, BEAMS = 9.12, fall = (R - E) / (0.12 - MID), y = (o) => R - fall * Math.abs(o - MID), under = (o) => y(o) - 0.05;
  const stone = (f, wall, seed) => (fine ? granite(m, f, wall, 'coursed', { ...RUBBLE, seed }) : m.wall(f, { ...wall, look: RUBBLE.look }));
  stone(S, { u0: 0, u1: L, y0: FOOT, top: [[0, under(0)], [L, under(0)]] }, 5); stone(S.back(0, 0), { u0: -L, u1: 0, o: -D, y0: FOOT, top: [[-L, under(D)], [0, under(D)]] }, 9);
  for (const [u, way, seed] of [[0, -1, 3], [L, 1, 7]]) {
    const [g, k] = end(S, u, way), open = way < 0, line = open ? [[D, BEAMS], [0, BEAMS]] : [[D, under(D)], [MID, under(MID)], [0, under(0)]];
    stone(g, { u0: Math.min(k(D), k(0)), u1: Math.max(k(D), k(0)), y0: FOOT, top: sorted(line.map(([o, h]) => [k(o), h])) }, seed);
    if (!open) continue; // the lane's end: tarred boards in the point, on a beam the whole way across
    m.wall(g, { u0: k(0) < k(D) ? k(0) : k(D), u1: Math.max(k(D), k(0)), y0: BEAMS, top: sorted([[D, under(D)], [MID, under(MID)], [0, under(0)]].map(([o, h]) => [k(o), h])), look: DARK }); if (!fine) continue;
    for (let o = D + 0.05; near && o < -0.04; o += 0.155) { const a = k(o), b = k(Math.min(-0.02, o + 0.147)), h = Math.min(under(o), under(Math.min(-0.02, o + 0.147))) - 0.03; oldBoards(m, g, { u0: Math.min(a, b), u1: Math.max(a, b), o: 0.004, y0: BEAMS + 0.16, y1: h, wide: 0.16, wood: [0x3b3733, 0x443f3a, 0x35312d], loose: 0, nails: false, seed: 20 + o * 9 }); }
    box(m, g, Math.min(k(D), k(0)), Math.max(k(D), k(0)), -0.1, 0.05, BEAMS, BEAMS + 0.17, BEAM);
  }
  const roof = { left: () => -0.1, right: () => L + 0.1, top: [MID, R], slate: BLUE, growth: GOLD, wide: 0.32, gauge: 0.21 };
  slated(m, S, { ...roof, foot: [0.12, E], grown: lichen({ ridge: 0.25, all: 0.04, right: 0.55, long: L }), seed: 31 }); slated(m, S, { ...roof, foot: [D - 0.12, y(D - 0.12)], grown: lichen({ ridge: 0.3, all: 0.1, right: 0.4, long: L }), seed: 37 });
  if (m.level > 0.5) { m.flat(S, [[-0.1, MID + 0.13, R - 0.05], [L + 0.1, MID + 0.13, R - 0.05], [L + 0.1, MID, R + 0.055], [-0.1, MID, R + 0.055]], [0, 0.6, 1], of('concrete', 0x6f7177)); m.flat(S, [[-0.1, MID - 0.13, R - 0.05], [L + 0.1, MID - 0.13, R - 0.05], [L + 0.1, MID, R + 0.055], [-0.1, MID, R + 0.055]], [0, -0.6, 1], of('concrete', 0x6f7177)); }
  // the slates' edges, and the boards under them, which stand in their own shade
  if (fine) for (const [u, w] of [[-0.1, -1], [L + 0.1, 1]]) for (const o of [0.12, D - 0.12]) m.flat(S, [[u, MID, R + 0.03], [u, o, y(o) + 0.03], [u, o, y(o) - 0.05], [u, MID, R - 0.06]], [w, 0, 0], of('concrete', 0x3e4044));
  if (fine) { for (const [a, b] of [[-0.1, 0], [L, L + 0.1]]) for (const o of [0.12, D - 0.12]) m.flat(S, [[a, MID, R - 0.05], [b, MID, R - 0.05], [b, o, y(o) - 0.05], [a, o, y(o) - 0.05]], [0, 0, -1], DARK); m.pipe(S, 0.05, 0.02, 7.1, E - 0.2, PALE); }
}

const SKY = gloss(0x84b5d6), TRIM = gloss(0xeef0ee), FELT = of('concrete', 0x8b8f8e);
function hut(m) {
  const near = m.level > 2, fine = m.level > 1, L = 4.33, D = -2.9, MID = D / 2, EAVE = 8.93, TOP = 9.83, FOOT = 6.55, fall = (TOP - EAVE) / (0.15 - MID), y = (o) => TOP - fall * Math.abs(o - MID), W = y(0) - 0.04;
  const lap = (f, a, b, seed, holes, span) => near && shiplap(m, f, { y0: FOOT + 0.3, y1: span ? TOP - 0.12 : W - 0.02, span: span || (() => [a, b]), holes }, SKY, { high: 0.14, thick: 0.016, seed, vary: 0.07 });
  m.wall(H, { u0: 0, u1: L, y0: FOOT, top: [[0, W], [L, W]], look: SKY }); lap(H, 0, L, 3); { const g = H.back(0, 0); m.wall(g, { u0: -L, u1: 0, o: -D, y0: FOOT, top: [[-L, W], [0, W]], look: SKY }); if (near) shiplap(m, g, { o: -D, y0: FOOT + 0.3, y1: W - 0.02, span: () => [-L, 0] }, SKY, { high: 0.14, thick: 0.016, seed: 5, vary: 0.07 }); }
  for (const [u, way] of [[0, -1], [L, 1]]) {
    const [g, k] = end(H, u, way), a = Math.min(k(D), k(0)), b = Math.max(k(D), k(0)), c = (a + b) / 2, pane = { y0: 7.75, y1: 8.68, style: { split: [] }, make: 'casement', paint: TRIM, frame: 0.045, deep: 0.02, sill: false, ajar: false };
    const holes = way < 0 ? [[-2.1, -1.45], [-0.84, -0.2]].map(([p, q]) => ({ ...pane, u0: Math.min(k(p), k(q)), u1: Math.max(k(p), k(q)) })) : [];
    m.wall(g, { u0: a, u1: b, y0: FOOT, top: [[a, W], [c, TOP - 0.04], [b, W]], look: SKY, holes }); lap(g, a, b, 7 + u, holes, (h) => { const w = h < W ? (b - a) / 2 : Math.max(0.03, (TOP - 0.05 - h) / fall); return [Math.max(a, c - w), Math.min(b, c + w)]; });
    if (fine) for (const h of holes) for (const q of [[h.u0 - 0.06, h.u1 + 0.06, h.y0 - 0.06, h.y0], [h.u0 - 0.06, h.u1 + 0.06, h.y1, h.y1 + 0.05], [h.u0 - 0.055, h.u0, h.y0, h.y1], [h.u1, h.u1 + 0.055, h.y0, h.y1]]) box(m, g, q[0], q[1], 0, 0.03, q[2], q[3], TRIM);
    // white boards up the gable's edges, standing out with the roof, and one down each corner
    if (m.level > 0.5) for (const o of [0.16, D - 0.16]) for (const [e, w] of [[0.14, 1], [0.11, -1]]) m.flat(g, [[c, e, TOP + 0.035], [k(o), e, y(o) + 0.035], [k(o), e, y(o) - 0.095], [c, e, TOP - 0.1]], [0, w, 0], TRIM);
    if (near) for (const [p, q] of [[a - 0.022, a + 0.06], [b - 0.06, b + 0.022]]) box(m, g, p, q, 0, 0.028, FOOT, W, SKY);
  }
  const felt = (o) => [[-0.13, MID, TOP], [L + 0.13, MID, TOP], [L + 0.13, o, y(o)], [-0.13, o, y(o)]]; for (const [o, s] of [[0.15, 1], [D - 0.15, -1]]) {
    m.flat(H, felt(o).map(([u, q, h]) => [u, q, h + 0.02]), [0, s * fall, 1], FELT); if (!fine) continue; m.flat(H, felt(o).map(([u, q, h]) => [u, q, h - 0.03]), [0, 0, -1], SKY); m.flat(H, [[-0.13, o, y(o) + 0.02], [L + 0.13, o, y(o) + 0.02], [L + 0.13, o, y(o) - 0.06], [-0.13, o, y(o) - 0.06]], [0, s, 0], TRIM);
    // two laps where one width of felt goes over the next, and a strip over the ridge
    const at = (t, h) => { const q = MID + (o - MID) * t; return [q, y(q) + h]; }; for (const [t0, t1] of [[0, 0.14], [0.55, 0.575]]) { const [p, h] = at(t0, 0.027), [q, i] = at(t1, 0.027); m.flat(H, [[-0.13, p, h], [L + 0.13, p, h], [L + 0.13, q, i], [-0.13, q, i]], [0, s * fall, 1], of('concrete', t0 ? 0x777b7a : 0x858988)); }
  }
}

// The garden between: a bed of fennel, marigolds and one big dark shrub with pale stones along its front, and the airer on the grass beyond (its washing left out).
function garden(m) {
  if (m.level < 1) return; plant(m.mesh, own.gardens.slateshed, m.level > 1 ? m.level : 0.5, true); if (m.level <= 1) return;
  for (const [x, z, y, h] of [[2067.9, -6157.9, 7.55, 1.45], [2068.3, -6157.5, 7.6, 1.25], [2068.1, -6158.2, 7.6, 1.1]]) spire(m, x, y, z, h, x);
  // pale field stones along the bed's front
  [[2072.6, -6158.1, 8.02, 0.55, 0.3, 0.4], [2071.9, -6158.55, 7.95, 0.42, 0.3, 1.3], [2072.3, -6157.2, 8.1, 0.34, 0.14, 2.2], [2072.6, -6156.75, 8.16, 0.3, 0.12, 0.8]].forEach(([x, z, y, l, h, t], i) => boulder(m, new Frame(0, 0, 1, 0), x, z, y - 0.05, [l, l * 0.72, h + 0.05], t, i + 3, { tones: [0xa39a86, 0xb0a793, 0x968d7a].map(lin), sides: [11, 6] }));
  // old roses by the lane: long bare stems, leaves and pink flowers at their ends
  const world = new Frame(0, 0, 1, 0), WOODY = of('boards', 0x6b5a42), LEAVES = [0x5f7a34, 0x6e8a3e, 0x4f6a2c, 0x7f7a3a, 0x86542f].map((h) => of('render', h)), PINK = [0xd8507a, 0xe0728f, 0xc63a62].map((h) => of('render', h));
  for (const [x, z, y, k, i] of [[2077.3, -6159.9, 8.55, 1.5, 1], [2078.1, -6160.6, 8.6, 1.3, 2], [2074.9, -6160.5, 8.2, 1.15, 3], [2076.3, -6160.9, 8.4, 1.2, 4], [2079.0, -6160.0, 8.75, 1.1, 5]]) {
    const stems = [[0.4, 0.35], [1.9, 0.5], [3.2, 0.3], [4.4, 0.55], [5.5, 0.4]].map(([a, l]) => [a + i, l, 0.42 * k]); airy(m, world, { at: [x, z], floor: () => y, stems, forks: 3, thick: 0.014, bark: WOODY, looks: LEAVES, size: 0.06, spray: 22, leafy: 2, seed: i });
    for (let j = 0; j < 3; j++) { const a = i * 2 + j * 2.1, r = 0.3 * k, c = [x + Math.cos(a) * r, y + 0.85 * k + 0.12 * j, z + Math.sin(a) * r]; for (let q = 0; q < 9; q++) { const b = q * 2.4, e = 0.05 * (1 - q / 14), u = [Math.cos(b), Math.sin(b)], h = 0.005 * q; m.mesh.blade([[c[0] + u[0] * 0.01 - u[1] * e * 0.7, c[1] + h, c[2] + u[1] * 0.01 + u[0] * e * 0.7], [c[0] + u[0] * 0.01 + u[1] * e * 0.7, c[1] + h, c[2] + u[1] * 0.01 - u[0] * e * 0.7], [c[0] + u[0] * e * 1.1, c[1] + h + e * 0.8, c[2] + u[1] * e * 1.1]], [u[0] * 0.5, 0.8, u[1] * 0.5], PINK[q % 3]); } }
  }
  const [x, z] = [2052.1, -6161.2], y0 = 6.8, top = 8.62, STEEL = gloss(0xa9adb0, 'grey'), LINE = gloss(0xb9bcba, 'grey'), up = (a, r, h) => [x + Math.cos(a) * r, h, z + Math.sin(a) * r], arms = [0.4, 1.97, 3.54, 5.11];
  m.mesh.bar([x, y0, z], [x, top + 0.12, z], 0.022, STEEL, 6); for (const a of arms) { m.mesh.bar(up(a, 0.03, top - 0.35), up(a, 1.35, top + 0.1), 0.012, STEEL, 4); m.mesh.bar(up(a, 0.03, top + 0.1), up(a, 0.6, top - 0.16), 0.008, STEEL, 3); }
  for (const r of m.level > 2 ? [0.45, 0.65, 0.85, 1.05, 1.25] : [1.25]) arms.forEach((a, i) => m.mesh.bar(up(a, r, top - 0.35 + 0.34 * r), up(arms[(i + 1) % 4], r, top - 0.35 + 0.34 * r), 0.003, LINE, 3));
}

// A spire of blue flowers over a few leaves (P370): florets all round it, fewer and smaller to the tip.
function spire(m, x, y, z, high, seed) {
  const looks = [0x6f78c4, 0x8890d6, 0x5d63b0, 0x9aa0e0].map((h) => of('render', h)), STEM = of('render', 0x5a7038), n = m.level > 2 ? 90 : 16; m.mesh.bar([x, y - 0.05, z], [x, y + high, z], 0.012, STEM, 4);
  for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, h = y + high * (0.42 + 0.58 * k), a = i * 2.39996 + seed, r = 0.075 * (1 - 0.75 * k), c = Math.cos(a), s = Math.sin(a), w = (m.level > 2 ? 0.026 : 0.06) * (1 - 0.5 * k) * (0.8 + 0.5 * chance(i + seed)); m.mesh.blade([[x + c * r - s * w, h - w, z + s * r + c * w], [x + c * r + s * w, h - w, z + s * r - c * w], [x + c * (r + w * 0.5), h + w, z + s * (r + w * 0.5)]], [c, 0.3, s], looks[i % 4]); }
}

export const MIDDLETOWN_SHEDS = {
  233562825: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); shed(m); garden(m); },
  233562832: (mesh, level, b, Maker) => hut(new Maker(mesh, level)),
};
