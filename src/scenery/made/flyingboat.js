// The Flying Boat slip at New Grimsby, Tresco, and what stands about its head: Colossus (the tall yellow house with a hipped roof, and its cream wing), the yard of brick between them, the
// boulders north of it and the wall of split trunks south of it, with the steps down through that to the beach. The slip itself and the yard's bed are quays (tools/scenery/quays.py).
// Read from P1210 (from the air), P1222 and P1228 (from the water) and P1563 (from the air): the four cameras and the tower were solved together, mostly within 2 pixels, and the slip's line
// and heights are the laser survey's. OpenStreetMap's outlines here lie some metres east of both, so nothing below uses them.
// Judged: the south side and all that faces the next houses, the rooms, how far the slip runs on under water, the two flights of steps furthest south, the fin's far side.
// u runs south along Colossus's sea wall from its north corner, o out to the sea; heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, ashlar, block, chance } from '../kit.js';
import { Frame, LOOK, lin } from '../parts.js';
import { LAYER } from '../textures.js';

export const F = new Frame(-1067.6, -4967.04, -0.3293, 0.9442);
// The tower's own corner and turn. First set too far to the sea by 1.8 m, from cameras tied to nothing on land; the height survey and five photos together put it here.
const H = (() => { const [x, , z] = F.at(-0.353, -1.818, 0), c = Math.cos(0.009), s = -Math.sin(0.009); return new Frame(x, z, F.t[0] * c + F.n[0] * s, F.t[1] * c + F.n[1] * s); })();
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex) => ({ ...PAINTS.white, color: lin(hex) });
const YELLOW = of('render', 0xddb068), CREAM = of('render', 0xdcd2b4), STONE = of('rubble', 0xab9674), MORTAR = of('concrete', 0xb0a386), CAP = of('slate', 0x7c7d78), BLUE = gloss(0xa6c9da), DOORS = gloss(0x6fa3bd), WHITE = gloss(0xf1f0ea), BLACK = gloss(0x232427), LEAD = of('render', 0x9aa0a4);
const OAK = of('boards', 0xb29c7c), GREYED = of('boards', 0x8f8674), TERRACOTTA = of('render', 0xa8623f), CLAY = gloss(0xa85a38), DARK = of('concrete', 0x3a342b), EARTH = of('concrete', 0x66753a);
const GRANITE = [0xb59c78, 0xa68d6c, 0xc0a988, 0x9a8364, 0xb08c62, 0xab9a80, 0xc4ae8c].map(lin);
// slates, with the orange lichen that comes on them by the sea
const SLATE = lin(0x4c4f50), PATCH = lin(0x7a6c3e), spot = (x, z) => Math.max(0, Math.sin(x * 1.9 + z * 0.7) * Math.sin(z * 2.3 - x * 0.6) - 0.25) * 0.7;
const SLATES = { layer: LAYER.slate, color: SLATE, stain: ([x, , z]) => SLATE.map((v, i) => v + (PATCH[i] - v) * spot(x, z)) };

const PAIR = { split: [], grid: [2, 2] }, sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: PAIR, make: 'sash', paint: BLUE, deep: 0.1, ajar: false, ...more });
const light = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: 'one', make: 'casement', paint: BLUE, deep: 0.08, ajar: false, ...more });
const french = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: 'door', leaf: 'glazed', leaves: 2, paint: BLUE, frame: BLUE, sill: false, deep: 0.1, step: false, ...more });

// Bars of thin iron between two rails, along [u, o] points.
function bars(m, line, y0, y1, look, gap = 0.11) {
  for (let i = 1; i < line.length; i++) {
    const [a, p] = line[i - 1], [b, q] = line[i], L = Math.hypot(b - a, q - p), n = Math.round(L / (m.level > 2 ? gap : gap * 2.2)), P = (t, y) => F.at(a + (b - a) * t, p + (q - p) * t, y), bar = (s, e, r) => m.mesh.bar(s, e, r, look, m.level > 2 ? 5 : 3);
    bar(P(0, y1), P(1, y1), 0.02); bar(P(0, y0), P(1, y0), 0.014); for (let k = 0; k <= n; k++) bar(P(k / n, y0), P(k / n, y1), k % n ? 0.008 : 0.016);
  }
}

function tower(m) {
  const f = H, W = 7.46, D = 5.6, FOOT = 4.7, BASE = 7.65, fine = m.level > 1, N = f.across(0, 0, -1), S = f.across(W, 0, 1), E = f.back(0, -D), top = 13;
  // its base of granite, the house's own wall above that
  const stones = (g, u0, u1, holes, more, o = 0, head = BASE) => { if (m.level > 2) ashlar(m, g, { u0, u1, o, y0: FOOT, top: [[u0, head], [u1, head]], holes }, { look: STONE, mortar: MORTAR, tones: GRANITE, high: [0.13, 0.3], long: [0.16, 0.6], rag: 0.06, joint: 0.012, vary: 0.25, skin: LAYER.concrete, ...more }); else m.wall(g, { u0, u1, o, y0: FOOT, top: [[u0, head], [u1, head]], look: STONE, holes }); };
  stones(f, 0, W, [french(1.04, 3.05, 5.5, 7.35), french(4.48, 6.48, 5.5, 7.35)], { seed: 3 });
  stones(N, -D, 0, [{ ...french(-1.0, -0.53, 5.71, 7.6), u0: -1.32, u1: -0.5, leaves: 1, leaf: 'panel', paint: DOORS }], { seed: 5 });
  stones(S, 0, D, [], { seed: 6 });
  const wall = (g, u0, u1, holes) => m.wall(g, { u0, u1, y0: BASE, top: [[u0, top], [u1, top]], look: YELLOW, holes });
  wall(f, 0, W, [sash(5.51, 6.51, 11.41, 12.6), sash(5.5, 6.5, 8.62, 10.09), french(1.47, 2.67, 10.7, 12.66), french(1.11, 2.95, 7.99, 10.06)]);
  wall(N, -D, 0, [sash(-1.48, -0.63, 11.44, 12.69), sash(-1.53, -0.65, 8.7, 10.3), light(-4.69, -4.24, 9.48, 10.22)]); wall(S, 0, D, []);
  wall(E, -W, 0, [light(-1.44, -0.96, 11.83, 12.39)]);
  // the roof, hipped all round, over boxed eaves
  const e = 0.44; m.roof(f, { u0: -e, u1: W + e, mid: -2.8, ridge: 15.02, front: [0, 13.08], back: [-D, 13.08], cover: SLATES, eaves: e, tiles: TERRACOTTA, spout: BLACK, hip: { left: 3.2, right: 3.27 } });
  for (const [a, b, p, q] of [[-e, W + e, 0, e], [-e, W + e, -D - e, -D], [-e, 0, -D, 0], [W, W + e, -D, 0]]) m.flat(f, [[a, p, 12.7], [b, p, 12.7], [b, q, 12.7], [a, q, 12.7]], [0, 0, -1], WHITE);
  if (m.level > 0) for (const [g, a, b, o] of [[f, -e, W + e, e], [N, -D - e, e, e], [S, -e, D + e, e], [E, -W - e, e, e]]) m.flat(g, [[a, o + 0.004, 12.69], [b, o + 0.004, 12.69], [b, o + 0.004, 12.83], [a, o + 0.004, 12.83]], [0, 1, 0], WHITE);
  m.chimney(f, { u: 0.68, o: -3.4, y0: 13.0, y1: 14.95, l: 1.5, w: 0.8, look: YELLOW, pots: 1, pot: 'short', clay: CLAY, plain: true, drip: false });
  if (m.level > 0) m.box(f, 0.22, 1.14, -4.21, -2.59, 14.86, 15.0, YELLOW, { under: true, back: true });

  // the stone wall that runs out from its north corner, and the one at the south, carrying the balcony
  for (const [a, b, out, head] of [[-0.37, 0.43, 1.9, 7.6], [6.48, 7.77, 0.5, 7.63]]) {
    const l = f.across(a, 0, -1), r = f.across(b, 0, 1); stones(f, a, b, [], { seed: 8 }, out, head); stones(l, 0, out, [], { seed: 9 }, 0, head); stones(r, -out, 0, [], { seed: 10 }, 0, head); m.box(f, a - 0.04, b + 0.04, 0, out + 0.05, head, head + 0.06, CAP, { under: true });
  }
  // the balcony: a great beam on a post, a deck of boards, thin rails, and a boarded end to the north
  const out = 1.9, [b0, b1] = [-0.23, 4.23];
  m.box(f, -0.46, 4.61, out - 0.28, out, 7.6, 7.83, OAK, { under: true, back: true }); m.box(f, b0, b1, 0, out + 0.03, 7.84, 7.93, GREYED, { under: true });
  m.box(f, 3.38, 3.62, out - 0.27, out - 0.03, 5.2, 7.6, OAK, { back: true }); if (fine) for (const u of [0.6, 1.5, 2.4, 3.3, 4.1]) m.box(f, u - 0.04, u + 0.04, 0, out - 0.28, 7.66, 7.84, OAK, { under: true });
  m.box(f, b0 - 0.03, b0 + 0.03, 0.02, out, 7.93, 9.09, GREYED, { back: true });
  // the small one above, on three brackets
  const [c0, c1, c] = [1.28, 2.9, 0.42]; m.box(f, c0, c1, 0, c, 10.56, 10.64, GREYED, { under: true });
  if (fine) {
    bars(m, [[b0, out - 0.03], [b1, out - 0.03], [b1, 0.03]], 8.02, 9.09, OAK, 0.13); bars(m, [[c0, 0.03], [c0, c - 0.03], [c1, c - 0.03], [c1, 0.03]], 10.72, 11.85, BLACK, 0.12);
    for (const u of [1.42, 2.09, 2.76]) { m.box(f, u - 0.03, u + 0.03, 0.02, c - 0.06, 10.48, 10.56, BLACK, { under: true }); m.box(f, u - 0.03, u + 0.03, 0.02, 0.07, 10.3, 10.5, BLACK, { under: true }); m.box(f, u - 0.09, u + 0.09, 0, 0.02, 10.27, 10.56, WHITE); }
    for (const u of [0.65, 3.4]) m.box(f, u - 0.05, u + 0.05, 0, 0.09, 10.29, 10.41, WHITE, { under: true });
    m.flat(f, [[0, 0.003, 10.443], [W, 0.003, 10.443], [W, 0.003, 10.455], [0, 0.003, 10.455]], [0, 1, 0], of('render', 0xb98a40)); // where one day's render met the next
    m.pipe(N, -D + 0.12, 0, 5.4, 12.7, BLACK); m.pipe(f, W - 0.12, 0, 7.7, 12.7, BLACK);
    const at = (u, o) => { const [x, , z] = f.at(u, o, 0); return [x, z]; }, set = (kind, u, o, y, size, turn) => [kind, ...at(u, o), y, size, turn];
    if (m.level > 2) plant(m.mesh, [set('armchair', 0.35, 1.0, 7.93, 1, -0.6), set('armchair', 3.7, 1.0, 7.93, 1, 2.6)], m.level, true);
    const [x, z] = at(5.5, 2.3); m.mesh.lathe({ x, z, sides: 10, rings: [[0.03, 5.5], [0.03, 5.75], [0.17, 5.8], [0.2, 6.3], [0.12, 7.4], [0.03, 7.95], [0.001, 8.02]], ...WHITE }); // a parasol, folded
  }
}

function wing(m) {
  const w = H.across(0.92, 0, -1), A = -15.35, B = -5.58, BACK = -5.98, MID = -3.03, FOOT = 4.7, EAVE = 10.32, RIDGE = 12.42, G = w.across(A, 0, -1), S = w.back(0, 0), fine = m.level > 1;
  m.wall(w, { u0: A, u1: B, y0: FOOT, top: [[A, EAVE], [B, EAVE]], look: CREAM, holes: [sash(-11.0, -10.38, 8.66, 10.05), sash(-8.1, -7.25, 8.6, 10.1), { u0: -8.9, u1: -6.5, y0: 6.6, y1: 7.6, style: 3, make: 'casement', paint: DOORS, deep: 0.1, ajar: false }, { u0: -11.4, u1: -10.5, y0: 5.27, y1: 7.3, style: 'door', leaf: 'half', paint: DOORS, sill: false, deep: 0.1 }] });
  m.wall(S, { u0: -B, u1: -A, o: -BACK, y0: FOOT, top: [[-B, EAVE], [-A, EAVE]], look: CREAM, holes: [sash(7.2, 8.0, 8.6, 9.9), sash(11.2, 12.0, 8.6, 9.9)] });
  m.wall(G, { u0: BACK, u1: 0, y0: FOOT, top: [[BACK, EAVE], [MID, RIDGE], [0, EAVE]], look: CREAM, holes: [sash(-2.45, -1.54, 8.82, 9.96)] });
  m.roof(w, { u0: A - 0.14, u1: B, mid: MID, ridge: RIDGE, front: [0, EAVE], back: [BACK, EAVE], cover: SLATES, eaves: 0.18, tiles: TERRACOTTA, spout: BLACK });
  const fall = (RIDGE - EAVE) / -MID; if (m.level > 0) for (const s of [1, -1]) { const e = MID + s * (-MID + 0.18), y = EAVE - fall * 0.18; m.flat(G, [[MID, 0.142, RIDGE + 0.05], [e, 0.142, y + 0.05], [e, 0.142, y - 0.13], [MID, 0.142, RIDGE - 0.13]], [0, 1, 0], WHITE); }
  // the porch: a lean-to of lead on two blue posts
  const [p0, p1, out] = [-13.3, -9.5, 1.5]; m.flat(w, [[p0, 0, 8.48], [p1, 0, 8.48], [p1, out + 0.12, 7.94], [p0, out + 0.12, 7.94]], [0, 0.36, 1], LEAD); m.flat(w, [[p0, 0, 8.4], [p1, 0, 8.4], [p1, out + 0.12, 7.86], [p0, out + 0.12, 7.86]], [0, -0.36, -1], BLUE); m.box(w, p0, p1, out + 0.09, out + 0.12, 7.82, 7.95, BLUE, { under: true, back: true });
  if (m.level > 0) { for (const u of [-12.1, -9.75]) m.box(w, u - 0.05, u + 0.05, out - 0.08, out + 0.02, 5.1, 7.9, BLUE, { back: true }); m.box(w, p0 + 0.05, p1 - 0.05, out - 0.09, out + 0.03, 7.72, 7.86, BLUE, { under: true, back: true }); }
  if (fine) { for (let u = p0 + 0.4; u < p1; u += 0.6) m.mesh.bar(w.at(u, 0, 8.49), w.at(u, out + 0.12, 7.95), 0.014, LEAD, 5); for (const u of [p0, p1]) m.flat(w, [[u, 0, 8.48], [u, out + 0.12, 7.94], [u, out + 0.12, 7.82], [u, 0, 8.3]], [u === p0 ? -1 : 1, 0, 0], BLUE); m.pipe(w, -9.0, 0, 5.2, 10.1, WHITE); m.lamp(w, -7.4, 0, 7.98); m.pipe(w, A + 0.1, 0, 5.2, 10.1, WHITE); }
}

// The wall of split trunks along the beach: [u, o] of its face, and the head of it. Flights of steps go down through it to the sand.
export const LINE = [[-2.2, 7.5, 3.95], [6, 7.6, 3.85], [30, 7.5, 3.75], [36, 8.4, 3.7], [42, 8.5, 3.7], [48, 9.0, 3.68], [55.35, 9.4, 3.66]], STEPS = [[15.75, 16.95], [30.6, 31.8], [44.7, 45.9]];
const along = (u) => { let i = 1; while (i < LINE.length - 1 && u > LINE[i][0]) i++; const [a, b] = [LINE[i - 1], LINE[i]], t = (u - a[0]) / (b[0] - a[0]); return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
const SAND = 2.45;
function trunks(m) {
  const f = F, LOGS = [0xcdb896, 0xbfa680, 0xd6c4a4, 0xb0946c, 0xc6aa7e, 0xa99578].map((h) => of('boards', h)), near = m.level > 2, runs = [LINE[0][0], ...STEPS.flat(), LINE.at(-1)[0]];
  for (let r = 0; r < runs.length; r += 2) {
    const [from, to] = [runs[r], runs[r + 1]], joints = [from, ...LINE.map((p) => p[0]).filter((u) => u > from && u < to), to];
    for (let i = 1; i < joints.length; i++) { // the dark behind the joints, and the bank coming down to the back of it
      const [a, b] = [joints[i - 1], joints[i]], [p, y] = along(a), [q, z] = along(b), k = m.level < 2 ? 0 : 0.14; m.flat(f, [[a, p - k, SAND], [b, q - k, SAND], [b, q - k, z - 0.12], [a, p - k, y - 0.12]], [0, 1, 0], m.level < 2 ? LOGS[1] : DARK);
      m.flat(f, [[a, p - 0.05, y - 0.12], [b, q - 0.05, z - 0.12], [b, q - 1.3, z + 0.42], [a, p - 1.3, y + 0.42]], [0, 0.4, 1], EARTH);
    }
    if (m.level < 2) continue;
    for (let u = from, n = r * 100; u < to - 0.08; n++) {
      const w = Math.min(0.21 + 0.17 * chance(n * 1.7 + 3), to - u), [o, y] = along(u + w / 2), h = y + 0.17 * (chance(n + 31) - 0.5), t = chance(n + 77), look = LOGS[Math.floor(t * LOGS.length)], a = u + 0.012, b = u + w - 0.012, lean = (chance(n + 9) - 0.5) * 0.05, tip = (chance(n + 5) - 0.5) * 0.09;
      const face = near ? [[a, -0.12], [a + w * 0.12, -0.02], [a + w * 0.36, 0.045], [a + w * 0.66, 0.05], [b - w * 0.1, -0.015], [b, -0.12]] : [[a, -0.05], [b, -0.05]], P = ([g, d], top) => [g + (top ? lean : 0), o + d, top ? h + tip * ((g - a) / w) - (near ? Math.max(0, d) * 0.6 : 0) : SAND];
      for (let i = 1; i < face.length; i++) { const [c, d] = [face[i - 1], face[i]]; m.flat(f, [P(c), P(d), P(d, 1), P(c, 1)], [d[1] - c[1] ? (c[1] - d[1]) : 0, d[0] - c[0], 0], look); }
      m.flat(f, near ? face.map((p) => P(p, 1)) : [P(face[0], 1), P(face[1], 1), [b, o - 0.22, h], [a, o - 0.22, h]], [0, 0, 1], LOGS[2]); u += w;
    }
  }
  for (const [a, b] of STEPS) flight(m, F, [a, b], [along((a + b) / 2)[0] + 0.35, 2.75], [2.1, 5.6]);
}

// A flight of timber steps between u = a and b, from its foot at [o, y] up to its head, with a board and a handrail up each side.
export function flight(m, f, [a, b], [o0, y0], [o1, y1], { n = m.level > 1 ? 14 : 5, tread = OAK, side = GREYED, rail = OAK } = {}) {
  const at = (k) => [o0 + ((o1 - o0) * k) / n, y0 + ((y1 - y0) * k) / n];
  for (let k = 0; k < n; k++) { const [o, y] = at(k), [p, z] = at(k + 1); m.flat(f, [[a, o, y - 0.05], [b, o, y - 0.05], [b, o, z], [a, o, z]], [0, 1, 0], side); m.flat(f, [[a, o, z], [b, o, z], [b, p, z], [a, p, z]], [0, 0, 1], tread); }
  for (const [u, s] of [[a, -1], [b, 1]]) { // a board up each side, and a handrail on posts
    const g = u + s * 0.05; for (const d of [1, -1]) m.flat(f, [[g + d * 0.03, o0, y0 - 0.3], [g + d * 0.03, o1, y1 - 0.2], [g + d * 0.03, o1, y1 + 0.24], [g + d * 0.03, o0, y0 + 0.24]], [d, 0, 0], side);
    m.flat(f, [[g - 0.03, o0, y0 + 0.24], [g + 0.03, o0, y0 + 0.24], [g + 0.03, o1, y1 + 0.24], [g - 0.03, o1, y1 + 0.24]], [0, 0.4, 1], rail);
    if (m.level < 2) continue; m.mesh.bar(f.at(g, o0, y0 + 0.95), f.at(g, o1, y1 + 0.95), 0.035, rail, 6); for (const k of [0, n / 2, n]) { const [o, y] = at(k); m.box(f, g - 0.045, g + 0.045, o - 0.045, o + 0.045, y - 0.4, y + 1.0, rail, { back: true }); }
  }
}

// A block of granite as it was split: a ball cut by some eight planes, so that it has faces and worn corners. r: half its width; it goes down into the ground below its top.
const SPLIT = [0xb8a17e, 0xa99270, 0xc3ae8c, 0x9f8a69, 0xb39a78, 0xada189].map(lin);
export function crag(m, [x, , z], r, top, n, tones = SPLIT) {
  const R = (i) => chance(n * 7.13 + i * 3.77), near = m.level > 2, A = near ? 14 : m.level > 1 ? 7 : 5, B = near ? 8 : m.level > 1 ? 3 : 2, turn = R(1) * 6.28, high = r * (0.72 + 0.3 * R(2)), y = top - high, tone = tones[Math.floor(R(3) * tones.length)];
  const cuts = [[0, 1, 0.92], [Math.PI, 1, 0.92], [Math.PI / 2, 1, 0.75], [-Math.PI / 2, 1, 0.78]].map(([a, , d], i) => { const t = a + turn + (R(i + 10) - 0.5) * 1.1, e = (R(i + 20) - 0.3) * 0.8; return [Math.cos(t) * Math.cos(e), Math.sin(e), Math.sin(t) * Math.cos(e), d * (0.9 + 0.2 * R(i + 30))]; });
  cuts.push([0.22 * (R(40) - 0.5), 1, 0.22 * (R(41) - 0.5), 0.9]); for (let i = 0; i < 4; i++) { const t = R(50 + i) * 6.28; cuts.push([Math.cos(t) * 0.75, 0.66, Math.sin(t) * 0.75, 0.98 + 0.14 * R(60 + i)]); }
  const at = (i, j) => { const a = ((i % A) / A) * 6.2832, e = -0.7 + (2.27 * j) / B, d = [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)]; let sum = 1; for (const c of cuts) { const k = (d[0] * c[0] + d[1] * c[1] + d[2] * c[2]) / c[3]; if (k > 0) sum += k ** 40; } const q = (1.02 / sum ** (1 / 40)) * (1 + 0.025 * Math.sin(a * 5 + n) * Math.sin(e * 6 + n)); return [x + d[0] * q * r, y + d[1] * q * high, z + d[2] * q * r]; };
  const color = ([px, py, pz]) => { const k = 0.82 + 0.3 * Math.min(1, Math.max(0, (py - y) / high)) + 0.1 * Math.sin(px * 7 + pz * 5) * Math.sin(py * 9 + n); return tone.map((v) => v * k); }, look = { layer: LAYER.concrete, color, uv: (p) => [p[0] + p[1] * 0.7, p[2] + p[1] * 0.7] };
  for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), d = at(i, j + 1); m.mesh.poly([a, d, b], look); if (j < B - 1) m.mesh.poly([b, d, c], look); }
}

// The blocks of granite heaped along the head of the beach north of the slip, and those that edge the yard. [u, o, radius, top] by hand at the slip's head, the rest by rule along the line of them.
function rocks(m) {
  const TOE = [[-7.9, 4.6], [-12, 5.2], [-18, 5.0], [-24, 5.7], [-30, 5.7], [-36, 6.2], [-44, 7.2]], heap = [[-7.9, 3.4, 0.7, 4.75], [-8.2, 4.7, 0.75, 4.25], [-8.1, 5.7, 0.6, 3.5], [-7.75, 2.0, 0.55, 4.95], [-8.8, 2.6, 0.7, 5.2]], few = m.level < 2 ? 2.4 : 1;
  for (let u = -9.2, n = 0; u > -44; n++) {
    let i = 1; while (i < TOE.length - 1 && u < TOE[i][0]) i++; const [a, b] = [TOE[i - 1], TOE[i]], toe = a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0]), q = chance(n * 3.1 + 2), r = (0.55 + 0.42 * q) * (few > 1 ? 1.5 : 1);
    heap.push([u, toe - 0.35 + 0.5 * chance(n + 40), r, 3.35 + 0.5 * chance(n + 12)]); if (few === 1 && n % 5 !== 3) heap.push([u - 0.4, toe - 1.35 + 0.3 * chance(n + 60), r * 0.95, 4.05 + 0.5 * chance(n + 25)]);
    u -= r * 1.75;
  }
  if (few === 1) for (let o = 4.2, n = 0; o > -5.2; n++) { const r = 0.34 + 0.2 * chance(n + 90); heap.push([-1.05 + 0.25 * chance(n + 70), o, r, (o > 0 ? 4.95 - o * 0.03 : 5.2) + 0.2 * chance(n + 50)]); if (n % 2) heap.push([-0.45, o + 0.2, r, 5.45]); o -= r * 1.7; }
  heap.forEach(([u, o, r, top], n) => crag(m, F.at(u, u < -8.5 ? o - 1.3 : o, 0), r, top, n)); // the survey has the beach's head 1.3 m further in than the photos were first read
}

// The yard's bricks, laid across it, in a border of concrete: over the bed that quays.js draws.
export const YARD = [[4, 4.32], [0, 4.72], [-4, 4.92], [-8, 5.07], [-12, 5.18], [-15, 5.26]];
const yard = (o) => { let i = 1; while (i < YARD.length - 1 && o < YARD[i][0]) i++; const [a, b] = [YARD[i - 1], YARD[i]]; return a[1] + ((b[1] - a[1]) * (o - a[0])) / (b[0] - a[0]); };
function bricks(m) {
  if (m.level < 3) return;
  const TONES = [0x6b4a40, 0x5f423a, 0x745046, 0x563c36, 0x6a5048, 0x7a5a4c].map((h) => of('concrete', h)), L = 0.42, D = 0.21, y = (o) => yard(o) + 0.012; // two bricks to a piece: a joint is finer than that seen from anywhere but standing on it
  for (let j = 0, o = -14.8; o < 4.2; j++, o += D) for (let i = -1, u = -7.0 - (j % 2) * (L / 2); u < -1.55; i++, u += L) {
    const a = Math.max(-7.0, u) + 0.006, b = Math.min(-1.55, u + L) - 0.006, end = 3.55 - ((a + 7.0) / 5.45) * -0.95; if (b - a < 0.04 || o + D > end) continue;
    m.flat(F, [[a, o + 0.006, y(o + 0.006)], [b, o + 0.006, y(o + 0.006)], [b, o + D - 0.006, y(o + D)], [a, o + D - 0.006, y(o + D)]], [0, 0, 1], TONES[Math.floor(chance(i * 7.3 + j * 3.9) * TONES.length)]);
  }
}

// The low yellow-green growth that covers both banks: a lumpy mat over the land, with leaves standing out of it close to. BANK: the land's height in the laser survey, dm, every 2 m along from
// u = -46 and every metre out from o = -6.
const BANK = [[55,55,55,55,55,54,54,56,55,50,46,41,36,29,25,24,23],[56,56,57,57,57,57,58,59,56,50,44,39,34,27,25,23,22],[56,57,57,57,57,57,58,58,56,49,42,37,30,26,24,23,22],[57,57,57,57,56,55,56,55,53,48,42,36,29,25,24,23,22],[57,57,57,57,57,57,54,52,49,46,41,33,27,25,24,22,21],[57,57,57,58,59,59,57,51,45,42,40,30,26,25,23,22,21],[56,57,58,60,61,60,56,49,44,38,33,28,26,24,23,22,21],[54,56,60,62,61,59,54,49,45,40,33,28,25,24,23,22,21],[52,55,59,61,61,58,53,47,44,40,35,27,25,24,23,22,21],[52,53,60,61,59,57,50,46,43,39,31,27,25,24,23,22,21],[52,55,59,60,59,56,50,46,43,39,31,26,25,23,22,21,21],[52,55,60,60,59,56,50,46,43,38,32,26,25,23,22,21,21],[53,57,61,60,60,58,52,46,44,39,31,26,24,23,22,21,21],[53,58,60,60,60,55,50,47,45,40,32,26,25,23,23,22,21],[53,56,60,61,61,57,51,48,45,40,27,26,25,24,23,22,21],[54,59,61,61,61,59,53,48,44,35,28,27,26,24,23,22,21],[56,60,61,61,61,59,55,49,43,35,29,27,26,25,24,22,21],[55,59,61,61,61,58,54,46,40,35,29,28,27,25,24,23,22],[52,55,57,59,57,56,52,46,40,33,29,27,26,25,24,23,22],[50,50,50,50,50,49,48,47,44,36,31,29,27,26,25,23,22],[50,49,49,48,48,48,47,47,46,44,42,41,40,39,37,35,34],[49,49,49,48,48,47,47,47,46,45,43,42,41,39,38,37,36],[50,50,49,49,49,50,50,49,48,47,46,44,42,40,36,34,33],[52,52,54,56,58,60,57,57,56,56,53,49,45,39,34,32,31],[53,53,54,59,62,62,58,56,58,58,56,52,46,39,32,31,31],[53,54,54,55,57,57,56,56,59,60,57,53,47,41,32,30,29],[54,54,55,55,55,55,56,56,58,61,58,53,47,41,34,30,28],[54,54,54,55,55,56,56,57,61,61,57,53,47,41,34,30,29],[54,54,55,55,55,55,55,55,59,60,57,53,47,41,33,30,28],[54,54,55,55,55,55,54,55,57,58,56,51,46,41,34,30,28],[55,55,55,55,55,55,54,55,57,56,53,49,44,39,34,30,28],[55,55,55,55,55,54,54,54,55,54,49,41,36,33,31,30,28],[55,55,55,55,55,55,55,56,59,58,53,49,45,39,33,30,28],[54,55,55,55,55,55,55,57,59,58,55,51,47,40,32,29,28],[55,55,55,55,55,55,55,57,60,59,55,51,47,41,33,29,28],[55,55,55,55,55,55,55,57,61,59,55,51,47,42,34,30,28],[54,55,55,55,55,55,55,56,59,59,55,51,47,41,34,30,28],[55,55,55,55,55,55,55,55,56,57,55,49,45,39,33,30,28],[55,55,55,55,55,55,55,55,55,55,51,43,37,34,31,29,28],[55,55,55,55,55,55,55,56,59,59,55,50,44,40,35,31,29],[55,55,55,55,55,55,55,56,58,60,57,52,49,45,40,33,29],[55,55,55,55,55,55,55,55,57,59,56,52,49,45,40,33,29],[54,55,55,55,55,56,57,58,60,60,57,52,49,46,42,36,29],[54,54,55,55,55,56,56,56,60,61,57,53,48,45,41,34,30],[55,55,55,54,54,54,54,53,55,54,53,49,41,36,34,31,29],[55,55,55,54,55,55,55,54,54,55,55,52,49,46,41,37,30],[55,55,54,54,55,55,55,55,56,58,60,58,54,49,45,38,31],[55,55,54,55,55,55,58,63,65,65,65,61,56,51,46,39,32],[55,56,55,55,57,61,66,68,68,67,65,61,57,52,48,40,31],[56,56,56,56,57,58,61,64,68,68,67,66,61,55,49,42,34],[55,56,56,56,58,59,59,60,63,65,65,63,60,55,48,39,32],[55,55,55,56,57,58,59,59,59,58,56,54,51,47,42,35,31],[55,55,55,56,56,58,59,59,61,61,60,57,53,46,42,37,33],[57,57,57,58,58,59,60,61,63,64,62,60,58,52,44,38,33],[58,58,59,59,60,60,60,60,61,62,62,61,58,53,44,38,34]];
const land = (u, o) => { const i = Math.min(BANK.length - 1.001, Math.max(0, (u + 46) / 2)), j = Math.min(15.999, Math.max(0, o + 6)), a = Math.floor(i), b = Math.floor(j), s = i - a, t = j - b; return ((BANK[a][b] * (1 - s) + BANK[a + 1][b] * s) * (1 - t) + (BANK[a][b + 1] * (1 - s) + BANK[a + 1][b + 1] * s) * t) / 10; };
// A mat of low growth in frame f from u0 to u1, between o = from(u) and to(u): one lumpy sheet over the `land` (u, o => height), with leaves standing out of it close to. rough: how deep its lumps are;
// thick: leaves a square metre; tall: how many of them are long blades, and `long` how long those are; lip: what it rises by at its far edge.
const LEAFY = [0x5c7029, 0x6d802f, 0x4a5f25, 0x7a8638, 0x3f5422], BENEATH = [0x4a5c23, 0x586b2a, 0x3c4e1e], STRAW = [0x8f8850, 0x7f8046];
export function mat(m, f, [u0, u1], from, to, land, { lip = () => 0, rough = 1, thick = 26, tall = 0.07, long = 0.42, leaves = LEAFY, under = BENEATH, blades = STRAW, step = m.level > 2 ? 0.5 : m.level > 1 ? 1.2 : 4, leaf = 1 } = {}) {
  const GREENS = leaves.map((h) => of('render', h)), BASE = under.map(lin), grass = blades.map((h) => of('render', h));
  const lump = (u, o) => rough * (0.24 + 0.13 * Math.sin(u * 1.7 + o * 0.9) * Math.sin(o * 1.9 - u * 0.6) + 0.1 * Math.sin(u * 3.9 - o * 2.7) + 0.09 * chance(Math.round(u * 4) * 3.1 + Math.round(o * 4) * 7.7));
  const color = ([x, , z]) => { const t = 0.5 + 0.5 * Math.sin(x * 0.9 + z * 0.37) * Math.sin(z * 1.1 - x * 0.5), [a, b] = t > 0.5 ? [BASE[0], BASE[1]] : [BASE[2], BASE[0]], k = (t * 2) % 1; return a.map((v, i) => v + (b[i] - v) * k); };
  const n = Math.max(1, Math.round((u1 - u0) / step)), k = Math.max(2, Math.round((to((u0 + u1) / 2) - from((u0 + u1) / 2)) / step)), at = (i, j) => { const u = u0 + ((u1 - u0) * i) / n, o = from(u) + ((to(u) - from(u)) * j) / k, rim = i === 0 || j === 0 || i === n ? 0 : j === k ? 0.5 : 1; return [u, o, land(u, o) + (rim ? lump(u, o) * rim + 0.08 : -0.06) + (j === k ? lip(u, o) : 0)]; };
  // one sheet with its normals from its neighbours, so that it is lit as something soft
  const M = m.mesh, first = M.vertices, e = 0.3; for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) {
    const [u, o, y] = at(i, j), p = f.at(u, o, y), du = (land(u + e, o) + lump(u + e, o) - land(u - e, o) - lump(u - e, o)) / (2 * e), dv = (land(u, o + e) + lump(u, o + e) - land(u, o - e) - lump(u, o - e)) / (2 * e), l = Math.hypot(du, dv, 1), c = color(p), q = 0.72 + Math.min(0.5, Math.max(0, lump(u, o)));
    M.position.push(...p); M.normal.push((-du * f.t[0] - dv * f.n[0]) / l, 1 / l, (-du * f.t[1] - dv * f.n[1]) / l); M.color.push(...c.map((v) => v * q)); M.uv.push(u, o); M.face.push(0, 0); M.kind.push(LAYER.limewash, 0, 0, 0);
    if (i && j) { const d = first + i * (k + 1) + j; M.index.push(d, d - 1, d - k - 2, d, d - k - 2, d - k - 1); }
  }
  if (m.level < 3) return;
  const many = Math.round((u1 - u0) * (to(u0) - from(u0)) * thick);
  for (let i = 0; i < many; i++) {
    const q = (v) => chance(i * 1.37 + v * 19.1 + u0), u = u0 + 0.1 + (u1 - u0 - 0.2) * q(1), a = from(u), b = to(u), o = a + 0.1 + (b - a - 0.15) * q(2), y = land(u, o) + lump(u, o) + 0.03, t = q(3) * 6.283, high = q(4) > 1 - tall, w = (high ? 0.035 : 0.11) * leaf, h = high ? long * (tall > 0.2 ? 0.6 + 0.6 * q(8) : 1) : (0.16 + 0.1 * q(5)) * leaf, [x, , z] = f.at(u, o, 0), c = Math.cos(t), s = Math.sin(t), g = 0.75 + 0.45 * q(6);
    m.mesh.blade([[x - c * w, y - 0.04, z - s * w], [x + c * w, y - 0.04, z + s * w], [x - s * h * 0.7, y + h, z + c * h * 0.7]], [-s * 0.35, 1, c * 0.35], high ? grass[i % grass.length] : GREENS[Math.floor(q(7) * GREENS.length)], [g * 0.65, g * 0.65, g * 1.2]);
  }
}
function growth(m) {
  const toe = (u) => along(u)[0] - 0.12, crest = () => 1.35, runs = [-0.95, ...STEPS.flatMap(([a, b]) => [a - 0.12, b + 0.12]), LINE.at(-1)[0]], lip = (u, o) => (u > -2 ? Math.max(0, along(u)[1] - 0.05 - land(u, o)) * 0.8 : 0);
  for (let r = 0; r < runs.length; r += 2) mat(m, F, [runs[r], runs[r + 1]], crest, toe, land, { lip });
  mat(m, F, [-44, -9.1], () => -4.8, (u) => 2.3 + Math.max(0, -u - 20) * 0.06, land);
}

// The slip's own surface close to, over the flat bed quays.js draws (Andy, 2026-12-31: "looks a bit smooth?"): the ridges of the board it was tamped with, across it from edge to edge; the face worn off in
// pale lanes where boats are hauled and dark with damp between; sand caught in the hollows; green, then brown, as it goes down under the tide (P1228, P1210).
const noise = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), c = (p, q) => chance((i + p) * 1.31 + (j + q) * 57.17 + s * 11.3); return (c(0, 0) * (1 - u) + c(1, 0) * u) * (1 - v) + (c(0, 1) * (1 - u) + c(1, 1) * u) * v; };
function surface(m) {
  if (m.level < 2) return; const near = m.level > 2;
  const f = F, M = m.mesh, U0 = -7.19, U1 = -2.21, O0 = 4.5, O1 = 47, rows = near ? 700 : 108, cols = near ? 18 : 4, first = M.vertices, lift = near ? 0.012 : 0.035, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * Math.min(1, Math.max(0, t)));
  const tamp = (u, o) => { const w = o + 0.05 * noise(u * 0.8, o * 0.6, 3) + 0.03 * Math.sin(u * 0.9 + o * 0.2), t = (w / 0.27) % 1; return (t < 0.3 ? t / 0.3 : 1 - (t - 0.3) / 0.7) * 0.011 * (0.3 + 0.9 * noise(u * 0.7, o * 0.45, 5)); }; // steep on the one side, long on the other, as a board leaves it
  const high = (u, o) => tamp(u, o) + 0.02 * noise(u * 0.9, o * 0.7, 7) + 0.007 * noise(u * 4, o * 5, 9);
  const DRY = lin(0xb3a28c), PALE = lin(0xcfbda4), DAMP = lin(0x7c6f60), GRIME = lin(0x635b4f), SAND = lin(0xd3bd9c), OLIVE = lin(0x77734a), WEEDY = lin(0x4f4c30), RED = lin(0x8d5636);
  const colour = (u, o) => {
    const y = deck(u, o), streak = noise(u * 0.55, o * 4.2, 11), fine = noise(u * 1.6, o * 13, 13), speck = noise(u * 9, o * 11, 25), broad = noise(u * 0.5, o * 0.32, 15), lane = Math.exp(-(((u + 5.7) / 0.5) ** 2)) + Math.exp(-(((u + 3.8) / 0.5) ** 2)), k = high(u, o) / 0.034, edge = Math.min(u - U0, U1 - u);
    let c = mix(DAMP, DRY, 0.05 + streak * 0.95 + (broad - 0.5) * 1.3 + Math.min(0.35, (o - 4.5) * 0.035)); c = mix(c, PALE, lane * 0.4 * (0.4 + fine) + (fine - 0.6) * 1.3 + (speck - 0.7) * 0.8); c = mix(c, GRIME, (0.4 - streak) * 2.2 + (0.34 - fine) * 1.3 + (0.25 - speck) * 0.9 + Math.max(0, 0.35 - edge) * 1.5 * noise(o * 0.9, u, 17));
    c = mix(c, SAND, o > 11 ? (0.42 - k) * 1.5 * noise(u * 0.7, o * 0.5, 19) : 0); // blown and washed up it
    c = mix(c, OLIVE, 0.75 * Math.max(0, noise(u * 0.45, o * 0.22, 21) - 0.45) * 2 * Math.min(1, Math.max(0, (o - 11) / 4)) * (0.5 + streak * 0.6)); c = mix(c, WEEDY, (1.15 - y + 0.9 * (noise(u * 0.8, o * 0.6, 23) - 0.5) + (edge < 0.7 ? 0.35 : 0)) * 0.75);
    for (const [a, b, r, l] of [[-7.05, 18.2, 0.17, 1.5], [-2.42, 17.95, 0.2, 1.8], [-6.27, 18.3, 0.2, 0.9]]) c = mix(c, RED, 0.85 * Math.exp(-(((u - a) / r) ** 2) - (o > b ? (o - b) / l : ((o - b) / 0.12) ** 2)) * (0.5 + fine * 0.7)); // rust run down from the irons
    return c;
  };
  for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) {
    const o = O0 + ((O1 - O0) * i) / rows, u = U0 + ((U1 - U0) * j) / cols, rim = j === 0 || j === cols ? 0 : 1, y = deck(u, o) + 0.004 + lift + high(u, o) * rim, e = 0.05, fall = (deck(u, o + 0.3) - deck(u, o - 0.3)) / 0.6, du = ((high(u + e, o) - high(u - e, o)) / (2 * e)) * rim, dv = fall + (high(u, o + e * 0.6) - high(u, o - e * 0.6)) / (1.2 * e), l = Math.hypot(du, dv, 1);
    M.position.push(...f.at(u, o, y)); M.normal.push((-du * f.t[0] - dv * f.n[0]) / l, 1 / l, (-du * f.t[1] - dv * f.n[1]) / l); M.color.push(...colour(u, o)); M.uv.push(u, o); M.face.push(0, 0); M.kind.push(LAYER.concrete, 0, 0, 0);
    if (i && j) { const d = first + i * (cols + 1) + j; M.index.push(d, d - cols - 2, d - 1, d, d - cols - 1, d - cols - 2); }
  }
  if (!near) return;
  // its sides: a rough lip knocked about along the top, dark runs down from it, green towards the sand
  for (const [u, s] of [[U0 - 0.012, -1], [U1 + 0.012, 1]]) { const from = M.vertices, n = 230, hs = [0, 0.06, 0.22, 0.5, 1.0, 1.7]; for (let i = 0; i <= n; i++) for (let j = 0; j < hs.length; j++) { const o = O0 + ((O1 - O0) * i) / n, h = deck(u, o) + 0.004 - hs[j], run = noise(o * 3.1, hs[j] * 0.5, 31 + s), chip = j === 1 ? 0.035 * noise(o * 2.7, 3, 33) ** 2 : 0, d = 0.02 * noise(o * 2, hs[j] * 4, 35) - chip; let c = mix(mix(DAMP, DRY, run * 1.3), GRIME, (0.45 - noise(o * 6, 1, 37)) * 2.2); c = mix(c, OLIVE, hs[j] * 0.5 * noise(o * 0.5, 2, 39)); c = mix(c, WEEDY, (1.5 - h) * 0.6); if (j < 2) c = mix(c, PALE, 0.35 * noise(o * 5, 7, 41)); M.position.push(...f.at(u + s * d, o, h)); M.normal.push(s * f.t[0], j ? 0 : 0.4, s * f.t[1]); M.color.push(...c); M.uv.push(o, h); M.face.push(0, 0); M.kind.push(LAYER.concrete, 0, 0, 0); if (i && j) { const d2 = from + i * hs.length + j, q = [d2, d2 - 1, d2 - hs.length - 1, d2, d2 - hs.length - 1, d2 - hs.length]; M.index.push(...(s > 0 ? q : q.reverse())); } } }
  // pocks where a stone has come out; the iron ring at each edge and the stub of a third; wrack left along its north edge by the last tide
  const IRON = of('concrete', 0x4a3228), HOLE = of('concrete', 0x453d33); for (let i = 0; i < 46; i++) { const u = -7 + 4.6 * chance(i * 3.1), o = 6 + 26 * chance(i * 5.7), r = 0.014 + 0.05 * chance(i * 9.1) ** 3; m.flat(f, Array.from({ length: 7 }, (_, k) => { const t = (k / 7) * 6.2832, q = r * (0.7 + 0.5 * chance(i * 7 + k)); return [u + q * 1.7 * Math.cos(t), o + q * Math.sin(t), deck(u, o) + 0.034 - 0.1 * q * Math.sin(t)]; }), [0, 0, 1], HOLE); }
  for (const u of [-7.05, -2.42]) { const o = u < -5 ? 18.2 : 17.95, y = deck(u, o); m.box(f, u - 0.17, u + 0.17, o - 0.06, o + 0.06, y, y + 0.05, IRON, { back: true }); const P = (k) => { const t = (k / 12) * 6.2832; return f.at(u + 0.03 + 0.1 * Math.cos(t), o + 0.02 + 0.05 * Math.sin(t), y + 0.1 + 0.06 * Math.sin(t)); }; for (let k = 0; k < 12; k++) m.mesh.bar(P(k), P(k + 1), 0.014, IRON, 5); } m.box(f, -6.38, -6.18, 18.26, 18.32, deck(-6.28, 18.3), deck(-6.28, 18.3) + 0.045, IRON, { back: true });
  const WRACK = [0x3a2d1e, 0x4a3a26, 0x2f261a, 0x55452d].map((h) => of('render', h)); for (let i = 0; i < 26; i++) { const o0 = 15 + 13 * chance(i * 2.3), u0 = -7.02 + 1.5 * chance(i * 4.9) ** 3, R = 0.1 + 0.16 * chance(i * 6.1); for (let k = 0; k < 34; k++) { const a = chance(i * 9 + k) * 6.283, q = R * Math.sqrt(chance(i * 13 + k * 1.7)), u = Math.max(-7.15, u0 + q * 0.8 * Math.cos(a)), o = o0 + q * 2 * Math.sin(a), t = chance(i * 5 + k * 3) * 6.283, l = 0.02 + 0.035 * chance(k * 2.9 + i), w = 0.006 + 0.008 * chance(k * 4.1), c = Math.cos(t), z = Math.sin(t), h = (v) => deck(u, v) + 0.042 + 0.012 * chance(k * 3 + i); m.flat(f, [[u - c * l - z * w, o - z * l + c * w, h(o)], [u + c * l, o + z * l, h(o) + 0.008], [u - c * l + z * w, o - z * l - c * w, h(o)]], [0, 0, 1], WRACK[k % 4]); } }
}

// What years of use have left on the slip: the joints between its pours, cracks (one long one slants down from its head, P1228). Its own shape is a quay.
const SLIP = [[3.4, 4.36], [10, 3.5], [19, 2.5], [28, 1.45], [38, 0.3], [50, -1.1]], deck = (u, o) => { let i = 1; while (i < SLIP.length - 1 && o > SLIP[i][0]) i++; const [a, b] = [SLIP[i - 1], SLIP[i]], south = Math.min(1, Math.max(0, (u + 7.1) / 4.8)); return a[1] + ((b[1] - a[1]) * (o - a[0])) / (b[0] - a[0]) + south * 0.054 * Math.min(1, Math.max(0, (10 - o) / 5.5)); }; // its head runs askew, so the south side stands 5 cm above the north there
function wear(m) {
  if (m.level < 3) return; const f = F, JOINT = of('concrete', 0x5f5747), CRACK = of('concrete', 0x7d725e);
  const lay = (pts, look, up = 0.044) => m.flat(f, pts.map(([u, o]) => [u, o, deck(u, o) + up]), [0, 0, 1], look), line = (pts, w, look) => { for (let i = 1; i < pts.length; i++) { const [a, p] = pts[i - 1], [b, q] = pts[i], l = Math.hypot(b - a, q - p) || 1, x = (-(q - p) / l) * w, y = ((b - a) / l) * w; lay([[a - x, p - y], [b - x, q - y], [b + x, q + y], [a + x, p + y]], look); } };
  line([[-7.15, 3.5], [-2.25, 4.5]], 0.035, JOINT); for (const o of [9.6, 15.2, 21.1, 26.8, 32.6, 38.3]) line([[-7.15, o], [-4.6, o + 0.02], [-2.25, o]], 0.012, JOINT);
  for (const [u, o, n, way] of [[-6.46, 4.7, 8, 0.28], [-3.3, 11.4, 7, 0.4], [-6.6, 17, 8, -0.3], [-4.4, 22.4, 9, 0.6]]) { let a = u, b = o; const pts = [[a, b]]; for (let i = 0; i < n; i++) { a += 0.35 * way + 0.4 * (chance(i * 5.1 + o) - 0.5); b += 0.3 + 0.25 * chance(i * 3.3 + u); pts.push([Math.min(-2.3, Math.max(-7.1, a)), b]); } line(pts, 0.009, CRACK); }
}

// A dark fin of a sculpture on a pale block, on the bank north of the slip, its point leaning to the sea.
function fin(m) {
  const f = F, u = -12.5, o = -3.2, y = 6.0, BRONZE = gloss(0x34383a), n = m.level > 2 ? 14 : 5; m.box(f, u - 0.42, u + 0.42, o - 0.35, o + 0.35, y - 0.6, y + 0.22, of('concrete', 0xb9b2a2), { back: true });
  if (m.level < 1) return; const ring = (k) => { const t = k / n, w = 0.4 * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.88) ** 1.35) + 0.012, d = 0.1 * (1 - t) + 0.012, c = -0.1 + 0.42 * t * t, h = y + 0.22 + 1.75 * t; return [[u, o + c - w, h], [u - d, o + c, h], [u, o + c + w, h], [u + d, o + c, h]]; };
  for (let k = 0; k < n; k++) { const a = ring(k), b = ring(k + 1); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; m.flat(f, [a[i], a[j], b[j], b[i]], [i === 0 || i === 1 ? -1 : 1, i === 0 || i === 3 ? -0.3 : 0.3, 0], BRONZE); } }
}

export const FLYING_BOAT = { 232633142: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); tower(m); wing(m); trunks(m); rocks(m); bricks(m); growth(m); surface(m); wear(m); fin(m); } };
