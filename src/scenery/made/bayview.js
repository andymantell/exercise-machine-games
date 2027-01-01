// Bay View Terrace, Porthmellon: the white row over the beach, six ids on the map under one roof of four equal stretches. Greenshank is number 2 (P1526); number 4's garden is P1547.
// P331 (2012), P1526, P1521 (from the air) and P1547 solved together with the laser survey (photo-tools/house): windows agree within 0.1 m. One frame, u along the front from left to right, o out from
// it to the gardens, heights over mean sea. Judged: everything behind (the survey's shapes, P84 far off; openings made up), the doors' make, the glass of the lean-to (P331; later it is white), and the other gardens' plants.
import { PAINTS, block, chance, faced } from '../kit.js';
import { Frame, LOOK, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { plant } from '../garden.js';
import own from './own.gen.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), F = new Frame(926.978, -825.254, 0.7459, 0.666);
const L = 6.12, R = 54.5, CUTS = [L, 16.9, 27.5, 34.6, 41.25, 47.8, R], EAVE = 13.5, TOP = 15.75, MID = -3.41, REAR = -6.68, FOOT = 7.3, FLOOR = 7.98, K = (TOP - EAVE) / -MID;
const WHITE = of('render', 0xf0f0ed), TILES = of('slate', 0x403c3b), RIDGE = of('concrete', 0x3f4247), PLASTIC = PAINTS.white, GUTTER = { ...PAINTS.white, color: lin(0xe6e7e6) }, BLACK = LOOK.black, CEMENT = of('concrete', 0x77736c), GREY = of('slate', 0x50555b), FELT = of('concrete', 0x85888a), ROUGH = of('render', 0xb7b2a6);
const IRON = { ...PAINTS.black, color: lin(0x3c3a38) }, WOOD = of('boards', 0x6f6455), POLE = of('boards', 0x958d80), WIRE = of('render', 0x26282a);

// Upstairs: [left, right, foot of the glass]; every head at 13.05. Downstairs the same width below, as windows or doors.
const UP = [[8.1, 9.15], [11.15, 11.95], [14.45, 15.5], [18.7, 19.8], [22.28, 23.1, 11.62], [25.15, 26.2], [29.68, 30.72], [33.35, 34.05], [34.88, 35.6], [38.05, 39.15], [42.85, 43.92], [46.45, 47.28], [48.03, 48.85], [51.35, 52.42]];
const OPEN = { 0: 0.16, 2: 0.2, 13: 0.2 }, NETS = [3, 4, 8, 10, 13], DOORS = { 1: 'white', 4: 'white', 7: 'black', 8: 'glass', 11: 'glass', 12: 'glass' };
const sash = (u0, u1, y0, y1, more = {}) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2], ...(more.net && { net: more.net }) }, make: 'sash', paint: PLASTIC, frame: 0.055, deep: 0.12, sill: false, ajar: false });
const HOLES = UP.flatMap(([u0, u1, y0 = 11.43], i) => {
  const up = sash(u0, u1, y0, 13.05, { net: NETS.includes(i) && true }), low = [u0 + 0.05, u1 + 0.05]; if (!DOORS[i]) return [up, sash(...low, 8.93, 10.43, { net: NETS.includes(i) && true })];
  const kind = DOORS[i]; return [up, { u0: low[0], u1: low[1], y0: FLOOR, y1: 10.43, style: 'door', leaf: kind === 'glass' ? 'glazed' : kind === 'black' ? 'half' : 'panel', paint: kind === 'black' ? { ...PAINTS.black, color: lin(0x1d1e20) } : PLASTIC, frame: PLASTIC, deep: 0.14, sill: false, step: false, light: 9.98 }];
});
const inside = (a, b) => HOLES.filter((h) => h.u0 >= a && h.u1 <= b);

function front(m, a, b) {
  // a door is two holes, the light over it and its leaf, with a white rail between
  const holes = inside(a, b), cut = holes.flatMap((h) => (h.light ? [{ ...h, y1: h.light - 0.03 }, { u0: h.u0, u1: h.u1, y0: h.light + 0.03, y1: h.y1, style: 'one', make: 'casement', paint: PLASTIC, frame: 0.06, deep: 0.14, sill: false, ajar: false }] : [h]));
  m.wall(F, { u0: a, u1: b, y0: FOOT, top: [[a, EAVE], [b, EAVE]], look: WHITE, holes: cut });
  for (const h of holes) if (h.light && m.level > 0) m.box(F, h.u0, h.u1, -0.14, -0.06, h.light - 0.035, h.light + 0.035, PLASTIC, { under: true });
  if (m.level > 1) for (const h of holes) {
    if (h.light) { block(m, F, h.u0 - 0.12, h.u1 + 0.12, -0.14, 0.3, 7.75, FLOOR, CEMENT, { c: 0.012 }); continue; }
    block(m, F, h.u0 - 0.16, h.u1 + 0.16, -0.11, 0.075, h.y0 - 0.2, h.y0, WHITE, { c: 0.012 }); // broad sills of painted concrete
  }
  const ends = { u0: a - (a === L ? 0.04 : 0), u1: b + (b === R ? 0.04 : 0) }; m.roof(F, { ...ends, mid: MID, ridge: TOP, front: [0, EAVE], back: [REAR, EAVE], cover: TILES, eaves: 0.1, gutter: false, tiles: null });
  for (const [o, s] of [[0.12, 1], [REAR - 0.12, -1]]) for (const [p, q, look] of s > 0 ? [[a, Math.min(b, 34.62), GUTTER], [Math.max(a, 34.62), Math.min(b, 41.2), BLACK], [Math.max(a, 41.2), b, GUTTER]] : [[a, b, GUTTER]]) if (q - p > 0.05 && m.level > 0) m.box(F, p, q, Math.min(o, o + s * 0.11), Math.max(o, o + s * 0.11), EAVE - 0.1, EAVE + 0.02, look, { under: true, back: true });
  if (m.level > 0) m.box(F, a, b, 0, 0.1, EAVE - 0.27, EAVE - 0.06, GUTTER, { under: true });
  if (m.level > 1) { // ridge tiles with their pale joints
    const n = Math.round((b - a) / 0.46), w = (b - a) / n; for (let i = 0; i < n; i++) block(m, F, a + w * i + 0.012, a + w * (i + 1) - 0.012, MID - 0.15, MID + 0.15, TOP - 0.02, TOP + 0.13, RIDGE, { c: 0.03, back: true, way: ([u, o, y]) => [u, o, y - Math.abs(o - MID) * (y > TOP ? 0.45 : 0.7)] }); m.box(F, a, b, MID - 0.11, MID + 0.11, TOP - 0.03, TOP + 0.05, CEMENT, { back: true });
  } else if (m.level > 0) m.box(F, a, b, MID - 0.13, MID + 0.13, TOP, TOP + 0.11, RIDGE, { back: true });
}

// A stack across the ridge: rendered in cement, a course standing out at its head, no pots to be seen.
function stack(m, u0, u1, white) {
  const o0 = -3.98, o1 = -2.78, top = 16.66; m.box(F, u0, u1, o0, o1, 14.9, top, CEMENT, { back: true }); if (!m.level) return;
  block(m, F, u0 - 0.035, u1 + 0.035, o0 - 0.035, o1 + 0.035, top - 0.2, top - 0.04, CEMENT, { c: 0.02, back: true }); block(m, F, u0 + 0.02, u1 - 0.02, o0 + 0.02, o1 - 0.02, top - 0.04, top + 0.05, CEMENT, { c: 0.035, back: true });
  const y = (o) => TOP - K * Math.abs(o - MID); if (m.level > 1 && !white) for (const s of [u0 - 0.1, u1]) for (const [p, q] of [[o0, MID], [MID, o1]]) m.flat(F, [[s, p, y(p) + 0.075], [s + 0.1, p, y(p) + 0.075], [s + 0.1, q, y(q) + 0.075], [s, q, y(q) + 0.075]], [0, 0, 1], of('concrete', 0x9a968c)); // mortar down its sides
  if (m.level > 1) block(m, F, u0 - 0.08, u1 + 0.1, o1, o1 + 0.14, y(o1 + 0.07) + 0.02, y(o1 + 0.07) + 0.12, of('concrete', 0xa39f94), { c: 0.02 });
}
// A television aerial on a pole by a stack: a boom with its rods.
function aerial(m, u, o, y, high, way = 0.5) {
  if (m.level < 2) return; const bar = (p, q, r) => m.mesh.bar(F.at(...p), F.at(...q), r, of('render', 0x8b8d8e), m.level > 2 ? 5 : 3), c = Math.cos(way), s = Math.sin(way), t = y + high; bar([u, o, y - 1.2], [u, o, t], 0.018); bar([u - c * 0.35, o - s * 0.35, t - 0.05], [u + c * 0.65, o + s * 0.65, t - 0.05], 0.01);
  for (let i = 0; i < 7; i++) { const k = -0.33 + i * 0.16, w = 0.21 - i * 0.014; bar([u + c * k - s * w, o + s * k + c * w, t - 0.05], [u + c * k + s * w, o + s * k - c * w, t - 0.05], 0.006); }
}

// Behind. B looks at the back: its u is -u here.
const B = F.back(0, 0), turned = (holes) => holes.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })), pane = (u0, u1, y0, y1) => ({ ...sash(u0, u1, y0, y1), style: 'pair', make: 'casement', deep: 0.08 }), back = (u0, u1, y1 = 10.05) => ({ u0, u1, y0: 8.1, y1, style: 'door', leaf: 'half', paint: PLASTIC, frame: PLASTIC, deep: 0.08, sill: false });
const wallB = (m, a, b, o, top, look, holes = []) => m.wall(B, { u0: -b, u1: -a, o: -o, y0: FOOT, top: Array.isArray(top) ? top.map(([u, y]) => [-u, y]).sort((p, q) => p[0] - q[0]) : [[-b, top], [-a, top]], look, holes: turned(holes) });
const sideOf = (m, u, o0, o1, y0, y1, out, look, foot = FOOT) => m.flat(F, [[u, o0, foot], [u, o1, foot], [u, o1, y1], [u, o0, y0]], [out, 0, 0], look); // y0 at o0
function flatRoof(m, a, b, o0, o1, h, look, holes, sides = [1, 1]) { // a block under felt, from o0 (far) to o1
  wallB(m, a, b, o0, h, look, holes); if (sides[0]) sideOf(m, a, o0, o1, h, h, -1, look); if (sides[1]) sideOf(m, b, o0, o1, h, h, 1, look); m.flat(F, [[a, o0, h + 0.1], [b, o0, h + 0.1], [b, o1, h + 0.1], [a, o1, h + 0.1]], [0, 0, 1], FELT);
  if (m.level > 0) { m.box(F, a - 0.06, b + 0.06, o0 - 0.08, o0, h - 0.12, h + 0.12, PLASTIC, { under: true, back: true }); for (const [u, s, on] of [[a, -1, sides[0]], [b, 1, sides[1]]]) if (on) m.box(F, Math.min(u, u + s * 0.06), Math.max(u, u + s * 0.06), o0, o1, h - 0.12, h + 0.12, PLASTIC, { under: true, back: true }); }
}
function wing(m, a, b, mid, top, eave, o0, look, holes, pots) { // a gabled wing of two floors whose roof runs into the main one
  const into = MID - (TOP - top) / K, e = 0.12; wallB(m, a, b, o0, [[a, eave], [mid, top], [b, eave]], look, holes); sideOf(m, a, o0, REAR, eave, eave, -1, look); sideOf(m, b, o0, REAR, eave, eave, 1, look);
  for (const [u, s] of [[a, -1], [b, 1]]) { const k = (top - eave) / Math.abs(u - mid), x = u + s * e, y = eave - k * e; m.flat(F, [[mid, o0 - 0.1, top + 0.06], [mid, into, top + 0.06], [x, REAR + 0.15, y + 0.06], [x, o0 - 0.1, y + 0.06]], [s * k, 0, 1], { ...GREY, whole: true }); if (m.level > 0) { m.flat(F, [[mid, o0 - 0.1, top + 0.06], [x, o0 - 0.1, y + 0.06], [x, o0 - 0.1, y - 0.12], [mid, o0 - 0.1, top - 0.12]], [0, -1, 0], PLASTIC); m.box(F, Math.min(x, x + s * 0.1), Math.max(x, x + s * 0.1), o0, REAR, y - 0.05, y + 0.06, GUTTER, { under: true, back: true }); } }
  if (m.level > 0) { m.box(F, mid - 0.11, mid + 0.11, o0 - 0.1, into, top + 0.03, top + 0.14, RIDGE, { back: true }); if (pots) { m.box(F, mid - 0.3, mid + 0.3, o0 + 0.15, o0 + 0.75, top - 0.5, top + 0.95, CEMENT, { back: true }); const [x, , z] = F.at(mid, o0 + 0.45, 0); m.mesh.lathe({ x, z, sides: m.level > 1 ? 12 : 6, rings: [[0.15, top + 0.94], [0.12, top + 1.3], [0.16, top + 1.34], [0.15, top + 1.42], [0.1, top + 1.42], [0.001, top + 1.2]], ...of('concrete', 0xb0603a) }); } }
}
// The glazed lean-to against the left gable, its white roof falling to the left (P331).
function leanTo(m) {
  const a = 2.0, b = L, o0 = -7.6, o1 = -0.55, high = 11.1, low = 10.42, top = (u) => low + ((high - low) * (u - a)) / (b - a), roof = of('render', 0xdfe0dd), sill = 9.55, n = 8, w = (b - a) / n;
  m.flat(F, [[a - 0.15, o0, low - 0.02], [b, o0, high], [b, o1 + 0.18, high], [a - 0.15, o1 + 0.18, low - 0.02]], [-0.1, 0, 1], { ...roof, whole: true }); m.flat(F, [[a - 0.15, o1 + 0.18, low - 0.17], [b, o1 + 0.18, high - 0.15], [b, o1 + 0.18, high], [a - 0.15, o1 + 0.18, low - 0.02]], [0, 1, 0], PLASTIC); m.flat(F, [[a - 0.15, o0, low - 0.17], [a - 0.15, o1 + 0.18, low - 0.17], [a - 0.15, o1 + 0.18, low - 0.02], [a - 0.15, o0, low - 0.02]], [-1, 0, 0], PLASTIC);
  m.wall(F, { u0: a, u1: b, o: o1, y0: FOOT, top: [[a, low - 0.1], [b, high - 0.1]], look: WHITE, holes: Array.from({ length: n }, (_, i) => ({ u0: a + w * i + 0.04, u1: a + w * (i + 1) - 0.04, y0: sill, y1: top(a + w * i) - 0.22, style: 'one', make: 'casement', paint: PLASTIC, frame: 0.05, deep: 0.05, sill: false, ajar: false })) });
  sideOf(m, a, o0, o1, low - 0.1, low - 0.1, -1, WHITE); wallB(m, a, b, o0, [[a, low - 0.1], [b, high - 0.1]], WHITE, [pane(2.7, 4.2, 9.2, 10.3)]); if (m.level > 1) m.box(F, a - 0.02, b, o1, o1 + 0.09, sill - 0.07, sill, PLASTIC, { under: true });
}
function gable(m, left) {
  const u = left ? L : R, f = F.across(u, 0, left ? -1 : 1), s = left ? 1 : -1, pts = [[0, EAVE], [s * MID, TOP], [s * REAR, EAVE]].sort((p, q) => p[0] - q[0]), slot = { ...sash(-5.32, -4.72, 11.95, 12.8), style: { split: [], grid: [1, 2] } };
  m.wall(f, { u0: pts[0][0], u1: pts[2][0], y0: FOOT, top: pts, look: WHITE, holes: left ? [slot] : [] });
  if (m.level > 1) for (const [o, y] of [[0.1, EAVE - 0.07], [REAR - 0.1, EAVE - 0.07]]) m.flat(f, [[s * MID, 0.05, TOP + 0.06], [s * o, 0.05, y + 0.06], [s * o, 0.05, y - 0.06], [s * MID, 0.05, TOP - 0.06]], [0, 1, 0], CEMENT); // the verge, pointed with cement
}
const fall = (m, u, y0 = 7.95) => { if (m.level > 1) { m.pipe(F, u, 0, y0, EAVE - 0.3, GUTTER); m.mesh.bar(F.at(u, 0.07, EAVE - 0.34), F.at(u, 0.17, EAVE - 0.08), 0.036, GUTTER, 7); } };
const eyeAt = (m, u, y = 13.2) => { if (m.level > 1) { m.box(F, u - 0.06, u + 0.06, 0, 0.1, y - 0.07, y + 0.08, BLACK, { under: true }); } }; // where a cable comes to the wall
const wire = (m, p, q, sag = 0.35, r = 0.012) => { if (m.level < 1.5) return; const n = m.level > 2 ? 14 : 6, at = (t) => F.at(...p.map((v, i) => v + (q[i] - v) * t - (i === 2 ? sag * 4 * t * (1 - t) : 0))); for (let i = 0; i < n; i++) m.mesh.bar(at(i / n), at((i + 1) / n), r, WIRE, 3); };
const pole = (m, u, o, y0, y1) => { if (m.level < 1) return; m.mesh.bar(F.at(u, o, y0), F.at(u, o, y1), 0.115, POLE, m.level > 2 ? 10 : 5); if (m.level > 1) { m.box(F, u - 0.02, u + 0.02, o - 0.28, o + 0.28, y1 - 0.45, y1 - 0.37, WIRE, { under: true, back: true }); for (const s of [-0.24, 0.24]) m.box(F, u - 0.04, u + 0.04, o + s - 0.04, o + s + 0.04, y1 - 0.37, y1 - 0.25, PAINTS.white, { back: true }); } };

// Number 4's garden below the front (P1547): a lawn with two seats of long granite slabs on rough blocks, two low walls of beach stone holding up a terrace with a rail, and a board fence on the right.
const YARD = 7.74, TIER = 7.1, STONES = [0xa59884, 0x93866f, 0xb5a78f, 0x877a66, 0x9c8a6c, 0xa8a095].map((h) => of('concrete', h)), EARTH = of('concrete', 0x4c4134), PAVING = of('concrete', 0x9c968a), SLAB = of('concrete', 0xbab09c), GRANITE = [0xb4aa95, 0xb1a792, 0xb7ad98, 0xb3a891, 0xb0a794].map((h) => of('concrete', h)), POT = of('concrete', 0xb0623d), OLD = of('concrete', 0x9b907b);
const P = (u, o, y) => { const [x, , z] = F.at(u, o, 0); return [x, z, y]; };
function dry(m, a, b, o, y0, y1, seed) { // rough stones laid in wandering rows, each its own size
  m.box(F, a, b, o - 0.3, o - 0.05, y0 - 0.3, y1 - 0.05, EARTH, { back: true }); if (m.level < 2) { m.flat(F, [[a, o, y0 - 0.2], [b, o, y0 - 0.2], [b, o, y1], [a, o, y1]], [0, 1, 0], of('rubble', 0x9a8d78)); return; }
  const rows = Math.max(2, Math.round((y1 - y0) / 0.2)), h = (y1 - y0) / rows; for (let r = 0; r < rows; r++) for (let u = a + 0.12 * chance(r + seed), i = 0; u < b - 0.08; i++) { const q = chance(seed + r * 7.3 + i * 2.9), l = Math.min(b - u, 0.2 + 0.42 * q * q + 0.08 * (i % 2)), j = 0.05 * (chance(seed + i * 5.1 + r) - 0.5), look = STONES[Math.floor(chance(seed * 2 + r * 3.7 + i * 1.3) * 6)]; faced(m, F, u + 0.008, u + l - 0.008, o - 0.06, y0 + h * r + j - 0.01, y0 + h * (r + 1) + j * 0.6 + 0.012 + (r === rows - 1 ? 0.05 * q : 0), 0.07 + 0.05 * q, seed + r * 31 + i * 3, look); if (r === rows - 1 && m.level > 1) block(m, F, u + 0.01, u + l - 0.01, o - 0.32, o + 0.02, y1 - 0.1, y1 + 0.05 * q, look, { c: 0.035, back: true }); u += l; }
}
function slabSeat(m, [u, o], [v, p], y0, y1, wide, seed) { // a long worn slab of granite across two rough blocks
  const l = Math.hypot(v - u, p - o), t = [(v - u) / l, (p - o) / l], n = m.level > 2 ? 22 : 4, k = m.level > 2 ? 12 : 4, tone = (i, a) => GRANITE[Math.floor(chance(seed + i * 1.7 + a * 4.3) * 5)], mid = [(u + v) / 2, (o + p) / 2], at = (s, a) => { const e = Math.sqrt(Math.max(0, 1 - Math.abs(2 * s - 1) ** 5)) * 0.94 + 0.02, j = 1 + 0.13 * Math.sin(s * 9 + a * 2 + seed) + 0.05 * Math.sin(s * 21 + a * 5) + 0.05 * (chance(seed + Math.round(s * 40) * 3.1 + Math.round(a * 4 % 25) * 1.9) - 0.5), c = Math.cos(a), d = Math.sin(a), sq = 1 / Math.max(Math.abs(c), Math.abs(d)) ** 0.72, x = (s - 0.5) * l, w = (c * sq * wide * e * j) / 2; return F.at(mid[0] + t[0] * x - t[1] * w, mid[1] + t[1] * x + t[0] * w, (y0 + y1) / 2 + d * sq * ((y1 - y0) / 2) * (0.35 + 0.65 * e) * (1 + 0.1 * Math.sin(s * 13 + seed))); };
  for (let i = 0; i < n; i++) for (let a = 0; a < k; a++) { const A = (a / k) * 6.2832, C = ((a + 1) / k) * 6.2832; m.mesh.poly([at(i / n, C), at(i / n, A), at((i + 1) / n, A), at((i + 1) / n, C)], tone(i, a)); } for (const s of [0, 1]) { const r = Array.from({ length: k }, (_, a) => at(s, (a / k) * 6.2832)); m.mesh.poly(s ? r : r.reverse(), SLAB); }
  for (const s of [0.13, 0.87]) { const x = (s - 0.5) * l, c = [mid[0] + t[0] * x, mid[1] + t[1] * x]; for (let i = 0; i < 2; i++) block(m, F, -0.24 + 0.05 * i, 0.24 - 0.04 * i, -wide * 0.42, wide * 0.42, y0 - 0.55 + 0.33 * i, y0 - 0.2 + 0.24 * i, OLD, { c: 0.05, back: true, way: ([a, b, y]) => [c[0] + t[0] * a - t[1] * b, c[1] + t[1] * a + t[0] * b + 0.05 * i, y] }); }
}
function trough(m, u, o, y, l, w, h, turn, foot = 0.78) { const c = Math.cos(turn), s = Math.sin(turn), put = (a0, a1, b0, b1, y0, y1, look, k = 1) => block(m, F, a0, a1, b0, b1, y0, y1, look, { c: 0.015, back: true, way: ([a, b, z]) => { const q = 1 - (1 - k) * (1 - (z - y) / h); return [u + (a * c - b * s) * q, o + (a * s + b * c) * q, z]; } }); put(-l / 2, l / 2, -w / 2, w / 2, y, y + h - 0.03, OLD, foot); for (const [a0, a1, b0, b1] of [[-l / 2 - 0.02, l / 2 + 0.02, w / 2 - 0.06, w / 2 + 0.02], [-l / 2 - 0.02, l / 2 + 0.02, -w / 2 - 0.02, -w / 2 + 0.06], [-l / 2 - 0.02, -l / 2 + 0.06, -w / 2, w / 2], [l / 2 - 0.06, l / 2 + 0.02, -w / 2, w / 2]]) put(a0, a1, b0, b1, y + h - 0.06, y + h + 0.03, OLD); m.flat(F, [[-l / 2, -w / 2], [l / 2, -w / 2], [l / 2, w / 2], [-l / 2, w / 2]].map(([a, b]) => [u + a * c - b * s, o + a * s + b * c, y + h - 0.01]), [0, 0, 1], EARTH); }
const AGAVE = [0x86a3a0, 0x789691, 0x97b0a8, 0x66837f].map((h) => of('render', h));
function agave(m, u, o, y, size, seed) { // thick blue-grey leaves from one heart, hollow along the middle
  const near = m.level > 2, n = near ? 26 : 7; for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, a = i * 2.39996 + seed, up = 1.4 - 1.05 * k, l = size * (0.7 + 0.35 * k), c = Math.cos(a), s = Math.sin(a), at = (t, v, dip) => { const b = up - 0.5 * t * k, r = 0.05 + l * t * Math.cos(b), h = l * t * Math.sin(b); return F.at(u + c * r - s * v, o + s * r + c * v, y + h - dip); }, w = 0.075 * size, ring = near ? [[0, 0.6], [0.3, 1], [0.65, 0.75], [1, 0.03]] : [[0, 0.8], [0.5, 1], [1, 0.05]];
    for (let j = 1; j < ring.length; j++) for (const e of [-1, 1]) { const [t0, w0] = ring[j - 1], [t1, w1] = ring[j]; m.mesh.blade([at(t0, 0, w * 0.3 * w0), at(t0, e * w * w0, 0), at(t1, e * w * w1, 0), at(t1, 0, w * 0.3 * w1)], [-s * e * 0.4, 0.9, c * e * 0.4], AGAVE[i % 4], [0.7, 0.9, 1.05, 0.85]); } }
}
const urn = (m, u, o, rings, look) => { const [x, , z] = F.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 18 : 7, rings, ...look }); };

// Cabbage palms: root, fork, heads [u, o, y, size] and the kind of leaf. The first two are number 4's (P1547), the others P331's, with the two lower down P1521 shows.
const PALMS = [
  { at: [34.45, 13.5], foot: 6.5, fork: 8.95, r: 0.19, kind: 'crown', heads: [[34.15, 13.5, 10.9, 1.9], [35.0, 13.3, 10.45, 1.9], [33.4, 13.7, 10.35, 1.7], [34.6, 14.0, 11.3, 1.9], [35.6, 13.6, 9.9, 1.35]] },
  { at: [39.95, 9.3], foot: 7.5, fork: 9.05, r: 0.17, kind: 'saltcrown', heads: [[39.5, 9.3, 11.0, 1.7], [40.3, 9.2, 10.7, 1.7], [38.95, 9.4, 10.35, 1.4], [40.75, 9.5, 10.2, 1.4], [39.9, 9.7, 10.15, 1.5], [39.85, 8.9, 11.35, 1.5]] },
  { at: [22.95, 8.4], foot: 7.4, fork: 9.2, r: 0.14, kind: 'darkcrown', heads: [[22.95, 8.4, 11.0, 1.9], [22.2, 8.5, 10.7, 1.6], [23.7, 8.3, 10.65, 1.6], [23.0, 8.9, 10.5, 1.5]] },
  { at: [29.6, 8.7], foot: 7.3, fork: 8.4, r: 0.2, kind: 'darkcrown', heads: [[29.6, 8.7, 10.25, 1.9], [28.5, 8.8, 9.95, 1.9], [30.8, 8.6, 9.95, 1.9], [27.8, 8.6, 9.25, 1.7], [31.5, 8.8, 9.25, 1.7], [29.7, 9.4, 9.5, 1.8], [29.0, 7.9, 9.6, 1.7], [30.4, 9.2, 9.4, 1.7], [28.6, 9.3, 9.2, 1.6]] },
  { at: [19.4, 4.8], foot: 7.7, fork: 9.3, r: 0.1, kind: 'darkcrown', heads: [[19.4, 4.8, 10.35, 1.7], [19.9, 4.9, 9.9, 1.3]] },
  { at: [29.6, 18.0], foot: 6.2, fork: 8.2, r: 0.17, kind: 'crown', heads: [[29.3, 18, 9.8, 1.8], [30.1, 18.1, 9.5, 1.7], [29.6, 17.5, 10.1, 1.7]] },
  { at: [31.3, 19.2], foot: 6.0, fork: 8.1, r: 0.17, kind: 'crown', heads: [[31.0, 19.2, 9.7, 1.8], [31.9, 19.3, 9.4, 1.6], [31.4, 18.7, 10.0, 1.7]] },
], BARK = of('concrete', 0x8f8371);
function palms(m, list) {
  if (m.level < 1) return; const near = m.level > 2, fine = m.level > 1, rows = [];
  for (const { at: [u, o], foot, fork, r, kind, heads } of list.map((i) => PALMS[i])) {
    const S = near ? 11 : 5; m.mesh.bar(F.at(u, o, foot - 0.3), F.at(u, o, foot + 0.45), r * 1.25, BARK, S); m.mesh.bar(F.at(u, o, foot + 0.3), F.at(u, o, fork), r, BARK, S);
    heads.forEach(([a, b, y, s], i) => { if (!fine && i > 2) return; if (fine) { const knee = [u + (a - u) * 0.6, o + (b - o) * 0.6, fork + (y - fork) * 0.42]; m.mesh.bar(F.at(u, o, fork - 0.1), F.at(...knee), r * 0.62, BARK, near ? 8 : 4); m.mesh.bar(F.at(...knee), F.at(a, b, y - 0.1 * s), r * 0.48, BARK, near ? 7 : 4); } rows.push([kind, ...P(a, b, y), s * (fine ? 1.1 : 1.35), i * 1.7 + u, 0]); });
  }
  plant(m.mesh, rows, fine ? m.level : 1, true);
}
function four(m) { // the garden of number 4
  if (m.level < 1) { for (const [p, q, g] of [[7, 12.5, 7.74], [12.5, 14.4, 7.1], [14.4, 19.95, 5.9]]) m.box(F, 40.5, 40.54, p, q, g - 0.1, g + 2.05, of('boards', 0x9d927e), { back: true }); return; } const a = 34.95, b = 40.4, fine = m.level > 1, near = m.level > 2;
  m.flat(F, [[a, 3.9, 7.84], [b, 3.9, 7.84], [b, 11.85, YARD], [a, 11.85, YARD]], [0, 0, 1], PAVING); m.flat(F, [[a, 11.7, TIER], [b, 11.7, TIER], [b, 13.9, TIER - 0.03], [a, 13.9, TIER - 0.03]], [0, 0, 1], of('concrete', 0x7b725f)); dry(m, a, b, 12, TIER - 0.05, 7.72, 3); dry(m, a + 0.3, b - 0.1, 14.05, 6.4, 7.02, 11);
  // the fence of broad level boards between posts
  const ground = (o) => (o < 12 ? YARD : o < 14 ? TIER : 6.45 - (o - 14) * 0.2), posts = [7, 8.85, 10.7, 12.55, 14.4, 16.25, 18.1, 19.95]; posts.forEach((o, i) => { const g = ground(o + 0.3), up = g + 2.05; m.box(F, b + 0.06, b + 0.18, o - 0.06, o + 0.06, g - 0.4, up + 0.06, WOOD, { back: true }); if (i === posts.length - 1) return; const c = F.across(b + 0.12, 0, -1); if (near) for (let k = 0; k < 11; k++) { const tone = [0xa79c87, 0x988d79, 0xb3a893, 0x8d8270][Math.floor(chance(i * 3.1 + k * 1.7) * 4)]; for (const s of [-1, 1]) m.box(F, b + 0.12 + Math.min(0, s * 0.022), b + 0.12 + Math.max(0, s * 0.022), o + 0.06, o + 1.79, g - 0.1 + k * 0.195, g + 0.085 + k * 0.195, of('boards', tone), { back: true }); } else m.box(F, b + 0.1, b + 0.14, o, o + 1.85, g - 0.1, up, of('boards', 0x9d927e), { back: true }); });
  if (!fine) return;
  // the rail along the terrace's edge near the house, thin upright bars, and a hurdle of pales at its left end
  const rail = (u0, u1, o, y) => { for (const h of [0.08, 0.92]) m.box(F, u0, u1, o - 0.012, o + 0.012, y + h - 0.012, y + h + 0.012, IRON, { under: true, back: true }); for (let u = u0; u <= u1 + 0.01; u += 0.135) m.mesh.bar(F.at(u, o, y + 0.02), F.at(u, o, y + 0.95), 0.009, IRON, near ? 5 : 3); }; rail(35.15, b, 4.2, 8.35); m.box(F, a, b, 3.95, 4.35, 7.5, 8.36, of('render', 0xd8d3c6), { back: true });
  for (let i = 0; i < 7; i++) block(m, F, 34.02 + i * 0.16, 34.14 + i * 0.16, 4.4, 4.43, 8.0, 9.5 + 0.05 * (i % 3), of('boards', [0xb39a78, 0xa38a68, 0xbfa583][i % 3]), { c: 0.006, back: true });
  // the table, its benches; the airer with its four arms; pots
  plant(m.mesh, [['picnic', ...P(38.15, 10.2, YARD), 1.5, Math.atan2(F.t[0], -F.t[1]), 0]], m.level, true); const arm = (p, q, r, look = PAINTS.white) => m.mesh.bar(F.at(...p), F.at(...q), r, look, near ? 7 : 3), x = 37.86, y = 12.75; arm([x, y, TIER - 0.1], [x, y, 8.95], 0.024);
  const tips = [[-1.4, -0.55, 9.42], [-0.5, 1.35, 9.45], [1.4, 0.55, 9.42], [0.5, -1.35, 9.45]].map(([p, q, h]) => [x + p, y + q, h]); for (const t of tips) { arm([x, y, 8.45], t, 0.014); arm([x + (t[0] - x) * 0.42, y + (t[1] - y) * 0.42, 8.45 + (t[2] - 8.45) * 0.42], [x, y, 8.93], 0.008); } if (near) for (let k = 0.3; k < 1.01; k += 0.1) tips.forEach((t, i) => { const n = tips[(i + 1) % 4], on = (w) => [x + (w[0] - x) * k, y + (w[1] - y) * k, 8.45 + (w[2] - 8.45) * k]; arm(on(t), on(n), 0.0025); });
  const pot = (u, o, h, r, g) => urn(m, u, o, [[r * 0.7, g], [r * 0.95, g + h * 0.8], [r * 1.08, g + h * 0.82], [r * 1.05, g + h], [r * 0.85, g + h], [r * 0.8, g + h - 0.05], [0.001, g + h - 0.05]], POT); pot(35.7, 11.8, 0.24, 0.17, 7.74); pot(37.1, 11.8, 0.22, 0.2, 7.74); pot(33.95 + 0.55, 12.6, 0.3, 0.17, 6.95); pot(40.1, 11.4, 0.34, 0.24, 7.74);
  urn(m, 35.1, 13.0, [[0.24, TIER - 0.1], [0.24, TIER + 0.06], [0.14, TIER + 0.14], [0.11, TIER + 0.4], [0.13, TIER + 0.72], [0.2, TIER + 0.78], [0.34, TIER + 0.86], [0.35, TIER + 0.92], [0.28, TIER + 0.92], [0.001, TIER + 0.86]], OLD); // the bird bath
  const seat = (u, o, g, turn) => { const c = Math.cos(turn), s = Math.sin(turn), green = of('render', 0x1d3a35), b2 = (p0, p1, q0, q1, y0, y1, tilt = 0) => block(m, F, p0, p1, q0, q1, g + y0, g + y1, green, { c: 0.01, back: true, way: ([p, q, h]) => { const k = q - tilt * Math.max(0, h - g - 0.42); return [u + p * c - k * s, o + p * s + k * c, h]; } }); b2(-0.24, 0.24, -0.22, 0.24, 0.38, 0.42); for (const p of [-0.27, 0.23]) { b2(p, p + 0.05, 0.18, 0.24, 0, 0.64); b2(p, p + 0.05, -0.26, -0.2, 0, 0.64); b2(p - 0.01, p + 0.06, -0.26, 0.27, 0.62, 0.66); } for (let i = 0; i < 6; i++) b2(-0.23 + i * 0.08, -0.17 + i * 0.08, -0.25, -0.22, 0.4, 0.88, 0.3); b2(-0.25, 0.25, -0.26, -0.22, 0.84, 0.92, 0.3); }; seat(39.75, 13.0, TIER, 1.1);
  // the lawn: seats, troughs, a wide urn with an agave, a dish of water
  slabSeat(m, [35.25, 18.1], [37.95, 18.95], 5.93, 6.25, 0.62, 2); slabSeat(m, [34.95, 16.15], [36.9, 16.75], 6.17, 6.5, 0.68, 7); trough(m, 38.92, 18.85, 5.62, 0.52, 0.4, 0.38, 0.35); trough(m, 39.2, 17.1, 5.97, 0.55, 0.38, 0.26, 0.3); agave(m, 39.75, 15.3, 6.3, 0.95, 1); agave(m, 34.55, 18.35, 6.24, 0.5, 4);
  trough(m, 34.55, 18.35, 5.9, 0.66, 0.5, 0.33, 0.35, 0.6); block(m, F, 34.37, 34.73, 18.2, 18.5, 5.7, 5.92, OLD, { c: 0.03, back: true });
  plant(m.mesh, own.gardens.bayviewfour ?? [], m.level);
}

const HOUSES = [
  (m) => { leanTo(m); gable(m, true); stack(m, L + 0.04, L + 0.58, true); aerial(m, 17.3, -3.2, 16.9, 0.55); fall(m, 6.5); eyeAt(m, 12.68);
    wallB(m, L, 12.5, REAR, EAVE, WHITE, [pane(8.2, 9.3, 11.9, 12.9)]); flatRoof(m, L + 0.02, 12.5, -8.6, REAR, 10.5, WHITE, [back(7.2, 8.1), pane(9.4, 10.6, 9.1, 10.1)], [1, 0]); wing(m, 12.5, 21.3, 17.3, 14.6, 12.85, -11.45, ROUGH, [pane(14.6, 15.7, 11.6, 12.6), pane(18.6, 19.7, 11.6, 12.6), pane(14.6, 15.7, 9.0, 10.1), back(18.8, 19.7)]);
    pole(m, 16.73, 10.49, 7.0, 14.05); wire(m, [16.73, 10.49, 13.85], [12.68, 0.1, 13.2]); wire(m, [16.73, 10.49, 13.85], [30.35, -28.8, 18.9], 0.9); palms(m, [4]); plant(m.mesh, (own.gardens.bayview ?? []).filter((r, i) => m.level > 1 || i % 3 === 0), m.level > 1 ? m.level : 1); },
  (m) => { stack(m, 16.9, 17.46); aerial(m, 28.3, -3.7, 16.9, 0.75, 2); wallB(m, 21.3, 27.5, REAR, EAVE, WHITE); flatRoof(m, 21.3, 31.3, -9.0, REAR, 12.95, WHITE, [pane(23, 24.2, 11.3, 12.4), pane(25.6, 26.8, 11.3, 12.4), pane(29, 30.1, 11.3, 12.4)], [0, 0]); flatRoof(m, 21.3, 27.4, -11.5, -9.0, 10.5, ROUGH, [back(22.2, 23.1), pane(24.6, 25.9, 9.0, 10.0)], [0, 1]);
    if (m.level > 1) { m.mesh.bar(F.at(23.42, 0.02, 10.3), F.at(23.42, 0.02, 13.0), 0.014, GUTTER, 4); m.mesh.bar(F.at(23.42, 0.02, 13.0), F.at(23.75, 0.06, 13.3), 0.014, GUTTER, 4); } palms(m, [2]); },
  (m) => { stack(m, 27.82, 28.38); fall(m, 28.3); wing(m, 31.3, 38.05, 34.6, 14.55, 13.3, -11.25, ROUGH, [pane(33, 34.2, 11.6, 12.6), pane(35.4, 36.5, 11.6, 12.6)], true); flatRoof(m, 30.2, 39.9, -15.35, -11.25, 10.5, ROUGH, [back(31.4, 32.3), pane(33.2, 34.6, 9.0, 10.0), pane(36.2, 37.6, 9.0, 10.0)]); wallB(m, 27.5, 31.3, REAR, EAVE, WHITE); pole(m, 30.35, -28.8, 12.9, 19.2); palms(m, [3, 5, 6]); },
  (m) => { eyeAt(m, 34.5, 13.25); wallB(m, 34.6, 41.25, REAR, EAVE, WHITE); wire(m, [16.73, 10.49, 13.85], [34.5, 0.1, 13.25], 0.5); flatRoof(m, 38.05, 44.5, -9.1, REAR, 13.2, WHITE, [pane(39.2, 40.4, 11.5, 12.6), pane(42, 43.1, 11.5, 12.6), back(40.9, 41.8)], [0, 0]); skylight(m); palms(m, [0, 1]); four(m); },
  (m) => { stack(m, 40.94, 41.5); aerial(m, 41.0, -3.8, 16.9, 0.6, 1); fall(m, 41.42); wing(m, 44.5, 51.3, 47.9, 14.9, 13.15, -11.6, WHITE, [pane(46, 47.1, 11.6, 12.6), pane(48.7, 49.8, 11.6, 12.6)], true); flatRoof(m, 43.8, 54.35, -15.65, -11.6, 10.7, WHITE, [back(45, 45.9), pane(46.8, 48.2, 9.1, 10.2), pane(50.6, 52, 9.1, 10.2)]); },
  (m) => { gable(m, false); stack(m, 53.94, R + 0.02); flatRoof(m, 51.3, 54.4, -10.1, REAR, 13.2, WHITE, [pane(52.2, 53.3, 11.5, 12.6)], [0, 1]); flatRoof(m, 51.3, 54.35, -11.6, -10.1, 10.7, WHITE, [], [0, 1]); pole(m, 71.3, -44.1, 20, 24.8); wire(m, [71.3, -44.1, 24.5], [30.35, -28.8, 18.9], 1.4); },
];
const skylight = (m) => m.level > 0 && m.skylight(F, { u0: 35.93, u1: 36.6, mid: MID, ridge: TOP, o: 0, y: EAVE, from: 0.1, to: 0.45 }); // the roof window of number 4
const made = (i) => (mesh, level, b, Maker) => { const m = new Maker(mesh, level); front(m, CUTS[i], CUTS[i + 1]); HOUSES[i](m); };
export const BAY_VIEW = { 72499546: made(0), 992580384: made(1), 992580385: made(2), 992580386: made(3), 992580387: made(4), 992580388: made(5) };
