// The buildings people steer by, made one at a time. Positions and heights are read off the 1 m survey (EA LiDAR), the
// shapes from photographs; docs/scenery.md says what is published, measured or judged by eye.
// Heights are metres above mean sea level. A turned frame `a` has u = x cos a + z sin a, v = -x sin a + z cos a.
import { Maker } from './parts.js';
import { stAgnesChurch as MADE_CHURCH } from './made/stagneschurch.js';
import { stMartinsChurch as MADE_MARTINS } from './made/stmartinschurch.js';
import { methodistChurch as MADE_CHAPEL } from './made/methodistchurch.js';
import { allSaints as MADE_ALL_SAINTS } from './made/allsaints.js';
import { oldTownChurch as MADE_OLD_TOWN_CHURCH } from './made/oldtownchurch.js';
import { stAgnesLighthouse as MADE_LIGHT } from './made/agneslight.js';
import * as DAYMARK from './made/daymark.js';
import { postBoxLane } from './made/oldtownstreet.js';
import { addBuilding, COVERS, lin, WALLS } from './buildings.js';
import { LAYER } from './textures.js';

const paint = (hex, layer = LAYER.render) => ({ layer, color: lin(hex) });
const WHITE = paint(0xf4f2ec), BLACK = paint(0x1c1d1f), GLASS = paint(0x8fa3ad, LAYER.glasshouse), DARK = paint(0x14171a), LEAD = paint(0x6d7072), STEEL = paint(0x8b9093);
const GRANITE = WALLS.granite, DRESSED = WALLS.ashlar;

// A block of a building in a turned frame: walls from `foot` to `eave`, roof to `ridge` (roofs.js for the kinds).
function hall(m, { a = 0, u, v, foot, eave, ridge = eave, roof = 1, turn = 0, wall = 'granite', cover = 'scantle', open = 0, stacks = [] }) {
  const c = Math.cos(a), s = Math.sin(a), P = (p, q) => [p * c - q * s, p * s + q * c], [x, z] = P((u[0] + u[1]) / 2, (v[0] + v[1]) / 2);
  const outline = [P(u[0], v[0]), P(u[1], v[0]), P(u[1], v[1]), P(u[0], v[1])], base = Math.max(foot, eave - 12);
  addBuilding(m, {
    id: Math.abs(Math.round(u[0] * 7 + v[0] * 13)), base, foot, wall, cover, open, outline,
    stacks: stacks.flatMap(([p, q, y, kind = 0]) => { const [sx, sz] = P(p, q); return [(sx - outline[0][0]) * 10, (sz - outline[0][1]) * 10, (y - base) * 10, kind]; }),
    blocks: [{ x, z, a, l: u[1] - u[0], w: v[1] - v[0], roof, turn, eave: eave - base, ridge: ridge - base }],
  });
}

// A block of the frame, plain on every side: corbels, merlons, piers.
function block(m, a, u, v, y0, y1, look) {
  const p = (u[0] + u[1]) / 2, q = (v[0] + v[1]) / 2, c = Math.cos(a), s = Math.sin(a);
  m.box({ x: p * c - q * s, z: p * s + q * c, a, l: u[1] - u[0], w: v[1] - v[0], y0, y1, ...look });
}

function battlements(m, a, u, v, y, look, { high = 0.7, wide = 0.8 } = {}) {
  for (const [along, across, end] of [[u, v, 0], [v, u, 1]]) {
    const len = along[1] - along[0], n = Math.max(2, Math.round(len / (wide * 2)));
    for (let i = 0; i <= n; i++) {
      const at = along[0] + wide / 2 + ((len - wide) * i) / n;
      for (const [q0, q1] of [[across[0], across[0] + 0.35], [across[1] - 0.35, across[1]]]) {
        const p = [at - wide / 2, at + wide / 2], q = [q0, q1];
        block(m, a, end ? q : p, end ? p : q, y, y + high, look);
      }
    }
  }
}

// A gable bellcote: two piers, a cap and the bell. `along` true when the wall it stands on runs along v.
function bellcote(m, a, u, v, y0, y1, w = 1.5, deep = 0.6) {
  const U = [u - deep / 2, u + deep / 2], open = y0 + (y1 - y0) * 0.35, head = y1 - w * 0.75;
  block(m, a, U, [v - w / 2, v + w / 2], y0, open, DRESSED);
  for (const s of [-1, 1]) block(m, a, U, [v + s * (w / 2 - 0.17) - 0.17, v + s * (w / 2 - 0.17) + 0.17], open, head, DRESSED);
  hall(m, { a, u: [U[0] - 0.08, U[1] + 0.08], v: [v - w / 2, v + w / 2], foot: head, eave: head + 0.15, ridge: y1, wall: 'ashlar' });
  block(m, a, [u - 0.18, u + 0.18], [v - 0.2, v + 0.2], head - 0.55, head - 0.1, DARK);
}

const cross = (m, x, y, z, a) => { m.box({ x, z, a, l: 0.14, w: 0.14, y0: y, y1: y + 0.9, ...DRESSED }); m.box({ x, z, a, l: 0.14, w: 0.55, y0: y + 0.5, y1: y + 0.64, ...DRESSED }); };

const round = (n, f) => { for (let i = 0; i < n; i++) f((i / n) * Math.PI * 2, ((i + 1) / n) * Math.PI * 2); };
function rail(m, x, z, r, y, look, n = 16, high = 1.05) {
  round(n, (t, k) => {
    const p = [x + r * Math.cos(t), y, z + r * Math.sin(t)], q = [x + r * Math.cos(k), y, z + r * Math.sin(k)], up = (e, h) => [e[0], e[1] + h, e[2]];
    m.bar(p, up(p, high), 0.03, look, 3);
    for (const h of [high, high / 2]) m.bar(up(p, h), up(q, h), 0.025, look, 3);
  });
}
// Lantern bars that cross in diamonds.
function diamonds(m, x, z, r, y0, y1, n, look, thick = 0.05, tiers = 1) {
  const P = (t, y) => [x + r * Math.cos(t), y, z + r * Math.sin(t)], step = (y1 - y0) / tiers;
  for (let k = 0; k < tiers; k++) round(n, (t, e) => { const y = y0 + k * step; m.bar(P(t, y), P(e, y + step), thick, look, 3); m.bar(P(e, y), P(t, y + step), thick, look, 3); });
}
// A window on a round wall.
function pane(m, x, z, r, t, y, w, h, frame = WHITE) {
  const c = Math.cos(t), s = Math.sin(t), at = (d) => ({ x: x + (r + d) * c, z: z + (r + d) * s, a: t });
  m.box({ ...at(-0.1), l: 0.26, w: w + 0.16, y0: y - 0.08, y1: y + h + 0.08, ...frame });
  m.box({ ...at(-0.1), l: 0.3, w, y0: y, y1: y + h, ...DARK });
}
// A square lattice tower on four legs.
function lattice(m, { x, z, a = 0, y0, y1, w0, w1, bays, r, look, sides = 4 }) {
  const P = (i, t) => { const w = (w0 + (w1 - w0) * t) / Math.SQRT2, e = a + Math.PI / 4 + (i * Math.PI) / 2; return [x + w * Math.cos(e), y0 + (y1 - y0) * t, z + w * Math.sin(e)]; };
  // Bays shorten as the tower narrows, so the bracing keeps its angle.
  const ts = [0], q = (w1 / w0) ** (1 / bays), sum = q === 1 ? bays : (1 - q ** bays) / (1 - q);
  for (let k = 0; k < bays; k++) ts.push(ts[k] + q ** k / sum);
  for (let i = 0; i < sides; i++) {
    m.bar(P(i, 0), P(i, 1), r, look, 4);
    for (let k = 0; k < bays; k++) {
      m.bar(P(i, ts[k]), P(i + 1, ts[k + 1]), r * 0.5, look, 3); m.bar(P(i + 1, ts[k]), P(i, ts[k + 1]), r * 0.5, look, 3);
      m.bar(P(i, ts[k + 1]), P(i + 1, ts[k + 1]), r * 0.5, look, 3);
    }
  }
}
function lathe(m, x, z, segments, sides) { // segments: [[r, y], look for the part below it] from the bottom up
  m.lathe({ x, z, sides, rings: segments.map((s) => s[0]), looks: segments.slice(1).map((s) => s[1]), ...segments[1][1] });
}

// ---- Seamarks -------------------------------------------------------------------------------------------------------

function daymark(m) { // 1683; red and white bands since the 19th century. Its measures are made/daymark.js's, off six photographs and the laser survey
  m.lathe({ x: 4188.42, z: -6098.7, sides: 32, rings: [[2.42, 47], ...DAYMARK.RINGS, [0, 60.1]], looks: [WHITE, ...DAYMARK.BANDS, DAYMARK.BANDS.at(-1)], ...WHITE });
}
function trigPillar(m) { // the standard concrete one, about 1.2 m high; its place is off a photograph
  const x = 4192.4, z = -6087.5, y = 46.17, a = 0.53, look = paint(0xd6d2c6, LAYER.concrete), c = Math.cos(a), s = Math.sin(a);
  const at = (r, up) => [[-r, -r], [r, -r], [r, r], [-r, r]].map(([p, q]) => [x + p * c - q * s, y + up, z + p * s + q * c]), low = at(0.31, -0.4), top = at(0.18, 1.2);
  m.poly([...top].reverse(), look); top.forEach((p, i) => { const j = (i + 1) % 4; m.poly([p, top[j], low[j], low[i]], look); });
  m.box({ x, z, a, l: 1.5, w: 1.5, y0: y - 0.4, y1: y + 0.03, ...GRANITE }); m.box({ x, z, a, l: 0.5, w: 0.5, y0: y - 0.4, y1: y + 0.2, ...look });
}

// The signal station's ruin east of the Daymark and the concrete slab by it, and the smaller one south of it, as seen from far off; close to they are made/daymark.js's.
function ragged(m, line, tops, w = 0.55, foot = 0.6, look = GRANITE) { // line: [x, z, ground]; tops: how high it stands, evenly along each stretch
  for (let i = 1; i < line.length; i++) {
    const [x0, z0, y0] = line[i - 1], [x1, z1, y1] = line[i], len = Math.hypot(x1 - x0, z1 - z0), nx = -(z1 - z0) / len, nz = (x1 - x0) / len, n = Math.max(3, Math.round(len / 0.28)), t = tops[i - 1];
    const high = (s) => { const k = s * (t.length - 1), j = Math.min(t.length - 2, Math.floor(k)); return t[j] + (t[j + 1] - t[j]) * (k - j); };
    const post = Array.from({ length: n + 1 }, (_, k) => { // the two faces at the foot and at the top, each course a bit out of true
      const s = k / n, q = (e) => Math.sin(k * 2.7 * e + i * 4.1 + x0 * e), x = x0 + (x1 - x0) * s, z = z0 + (z1 - z0) * s, y = y0 + (y1 - y0) * s, h = y + high(s);
      const P = (side, d, up) => [x + nx * side * d, up, z + nz * side * d];
      return [P(-1, w / 2 + 0.05 * q(1), y - foot), P(-1, w * 0.42 + 0.05 * q(1.7), h + 0.12 * q(1.3)), P(1, w * 0.42 + 0.05 * q(2.3), h + 0.12 * q(1.9)), P(1, w / 2 + 0.05 * q(0.7), y - foot)];
    });
    const face = (a, b, c) => m.poly([a, b, c], look), quad = (a, b, c, d) => { face(a, b, c); face(a, c, d); };
    for (let k = 0; k < n; k++) { const a = post[k], b = post[k + 1]; for (let e = 0; e < 3; e++) quad(a[e], a[e + 1], b[e + 1], b[e]); }
    const [a, b] = [post[0], post[n]]; quad(a[3], a[2], a[1], a[0]); quad(...b);
  }
}
function daymarkRuin(m) {
  ragged(m, [[4212.2, -6078.7, 44.9], [4214.9, -6080.1, 44.9]], [[1.8, 1.8, 1.7, 0.6]]); ragged(m, [[4215.8, -6080.6, 44.8], [4218.5, -6082, 44.6]], [[0.6, 1.9, 2.1, 0.6]]);
  ragged(m, [[4212.4, -6078.7, 44.9], [4215.4, -6072.7, 44.5], [4216.1, -6073, 44.5]], [[1.8, 1.4, 1, 1.1, 2.1], [2, 1.8]]); ragged(m, [[4218.4, -6074.3, 44.3], [4221.4, -6075.9, 44.3], [4220.9, -6077.1, 44.3]], [[0.5, 0.8, 1.4, 1.5], [1.5, 1]]);
  ragged(m, [[4216, -6076.2, 44.5], [4217.4, -6077.1, 44.5]], [[2, 2.1]]); ragged(m, [[4219.4, -6091.4, 44.8], [4222.3, -6090, 44.8]], [[1.1, 1, 1.3]], 1);
  const top = [[4217.7, 46.05, -6118.2], [4218.9, 46.02, -6116.4], [4216, 45.98, -6114.5], [4214.8, 46.05, -6116.3]], look = paint(0xc9c6bc, LAYER.concrete), low = top.map(([x, y, z]) => [x, y - 0.5, z]);
  m.poly([...top].reverse(), look); top.forEach((p, i) => { const j = (i + 1) % 4; m.poly([low[i], low[j], top[j], p], look); m.poly([p, top[j], low[j], low[i]], look); });
}

function smallRuin(m) { ragged(m, [[4228.9, -6048.4, 42.5], [4231.1, -6049.8, 42.5]], [[1.5, 1.2, 1.2]]); ragged(m, [[4231.9, -6050.3, 42.5], [4233.9, -6051.5, 42.5], [4235.4, -6052.4, 42.4]], [[1.2, 1.3], [0.8, 1.1]]); }

function bishopRock(m, year) {
  const x = -9293.6, z = 3558.1, stone = paint(0xbdb6a6, LAYER.ashlar), wet = paint(0x5d5a50, LAYER.ashlar);
  lathe(m, x, z, [[[9.5, -4]], [[7.6, 0.8], paint(0x6a5f50, LAYER.concrete)], [[6.45, 1.2], wet]], 14); // the rock's top, under the drum
  lathe(m, x, z, [[[6.45, 0]], [[6.45, 6.4], wet], [[6.45, 9.6], stone], [[5.05, 9.7], stone], [[4.45, 15], stone], [[3.85, 22], stone], [[3.4, 30], stone], [[3.15, 38], stone], [[3.1, 41.6], stone], [[3.75, 42.4], stone], [[3.75, 43], stone]], 32);
  for (const [t, y] of [[0.4, 14.5], [0.9, 19], [0.4, 23.5], [0.9, 28], [0.4, 32.5], [0.9, 37]]) for (const s of [0, Math.PI]) pane(m, x, z, 4.45 - (y - 14.5) * 0.058, t + s, y, 0.6, 1.1, stone);
  rail(m, x, z, 3.6, 43, WHITE, 18);
  lathe(m, x, z, [[[2.3, 43]], [[2.3, 44.4], WHITE], [[2.15, 44.4], WHITE], [[2.15, 48.4], GLASS], [[2.35, 48.5], WHITE], [[1.5, 49.5], WHITE], [[0.35, 49.9], WHITE], [[0.3, 50.3], WHITE]], 20);
  if (year < HELIDECK) return;
  diamonds(m, x, z, 3.35, 43, 50.4, 14, WHITE, 0.09, 3);
  round(14, (t) => { m.bar([x + 3.35 * Math.cos(t), 50.4, z + 3.35 * Math.sin(t)], [x + 5.9 * Math.cos(t), 51.2, z + 5.9 * Math.sin(t)], 0.07, WHITE, 3); });
  lathe(m, x, z, [[[3.3, 50.35]], [[4.7, 50.7], STEEL], [[4.7, 50.95], STEEL]], 24);
  round(28, (t, k) => m.bar([x + 5.9 * Math.cos(t), 51.2, z + 5.9 * Math.sin(t)], [x + 5.9 * Math.cos(k), 51.2, z + 5.9 * Math.sin(k)], 0.05, WHITE, 3));
}
const HELIDECK = 1976; // docs/scenery.md

function roundIsland(m) {
  const x = 183.4, z = -7718.6;
  lathe(m, x, z, [[[3.35, 38]], [[3.35, 41], WHITE], [[3.1, 41.2], WHITE], [[2.75, 52.4], WHITE], [[3.05, 52.8], WHITE], [[3.05, 53.2], WHITE], [[3.35, 53.5], WHITE], [[3.35, 53.8], WHITE]], 28);
  rail(m, x, z, 3.25, 53.8, WHITE, 18);
  lathe(m, x, z, [[[2.15, 53.8]], [[2.15, 55.3], WHITE], [[1.95, 55.3], WHITE], [[1.95, 59.6], GLASS], [[2.2, 59.7], WHITE], [[1.5, 60.8], WHITE], [[0.5, 61.4], WHITE], [[0.5, 61.9], WHITE], [[0.1, 62.4], WHITE]], 20);
  diamonds(m, x, z, 2, 55.3, 59.6, 12, WHITE, 0.05, 2);
  for (const t of [Math.PI / 2, -Math.PI / 2]) for (const y of [44, 49.5]) pane(m, x, z, 3.05 - (y - 41) * 0.03, t, y, 0.75, 1.1);
}

function stAgnesLight(m) { // from far off; near to it stands made/agneslight.js, of the same sizes
  const x = -1979.94, z = 1798.13;
  lathe(m, x, z, [[[4.3, 26.5]], [[4.18, 29.5], WHITE], [[4.0, 33.1], WHITE], [[3.79, 37.6], WHITE], [[3.42, 42.05], WHITE], [[3.85, 42.45], WHITE], [[3.85, 42.75], WHITE]], 32);
  rail(m, x, z, 3.68, 42.75, WHITE, 24, 0.8);
  lathe(m, x, z, [[[2.07, 42.7]], [[2.07, 43.25], WHITE], [[2.0, 43.25], WHITE], [[2.0, 45.9], GLASS], [[2.24, 45.95], WHITE], [[1.8, 46.5], WHITE], [[1.12, 47], WHITE], [[1.1, 47.7], WHITE], [[0.7, 47.95], WHITE], [[0.1, 48.05], WHITE]], 24);
  round(16, (t) => m.bar([x + 2.07 * Math.cos(t), 43.2, z + 2.07 * Math.sin(t)], [x + 2.07 * Math.cos(t), 45.95, z + 2.07 * Math.sin(t)], 0.04, WHITE, 3));
  for (const [d, y, w, h] of [[50, 39.9, 0.65, 0.9], [32, 36.85, 0.68, 1], [17, 33.6, 1, 0.7], [146, 39.9, 0.65, 0.9], [140, 36.85, 0.68, 1], [156, 33.6, 1, 0.7], [228, 33.6, 1, 0.7]]) pane(m, x, z, y > 38 ? 3.55 : y > 35 ? 3.84 : 4.0, (d * Math.PI) / 180, y, w, h);
}

function peninnis(m) { // 1911; an iron frame with the white tank high in it
  const x = 1106, z = 628.6, y = 24.8;
  lattice(m, { x, z, a: 0.5, y0: y - 0.5, y1: y + 6.6, w0: 3.5, w1: 2.6, bays: 2, r: 0.11, look: BLACK });
  lathe(m, x, z, [[[0.45, y - 0.5]], [[0.45, y + 6.4], BLACK]], 10);
  lathe(m, x, z, [[[1.75, y + 6.3]], [[1.75, y + 6.6], BLACK], [[1.5, y + 6.6], WHITE], [[1.3, y + 9.6], WHITE], [[1.9, y + 9.8], WHITE], [[1.9, y + 9.95], WHITE]], 20);
  rail(m, x, z, 1.85, y + 9.95, WHITE, 12, 0.95);
  lathe(m, x, z, [[[1.15, y + 9.9]], [[1.15, y + 12.6], WHITE], [[1.1, y + 12.6], WHITE], [[1.1, y + 14.1], GLASS], [[1.3, y + 14.15], BLACK], [[1.05, y + 14.8], BLACK], [[0.4, y + 15.1], BLACK], [[0.35, y + 15.5], BLACK]], 18);
  hall(m, { a: -0.506, u: [659.1, 663.4], v: [1072.6, 1082.4], foot: 24.5, eave: 28.35, roof: 0, wall: 'render', cover: 'felt', open: 2 });
}

// ---- Castles and towers --------------------------------------------------------------------------------------------

function starCastle(m) { // 1593: the house, its eight-pointed curtain wall, and the four guardrooms on the points
  const a = 0.314, U = -276.3, V = -585.2, c = Math.cos(a), s = Math.sin(a), P = (r, t, y) => { const u = U + r * Math.cos(t), v = V + r * Math.sin(t); return [u * c - v * s, y, u * s + v * c]; };
  const ring = Array.from({ length: 16 }, (_, i) => [i % 2 ? 16.3 : 20.6, (i * Math.PI) / 8]), walk = 39.2, top = 40.4;
  ring.forEach(([r, t], i) => {
    const [k, e] = ring[(i + 1) % 16], p = P(r + 0.5, t, 33), q = P(k + 0.5, e, 33), len = Math.hypot(q[0] - p[0], q[2] - p[2]);
    m.quadWall(q, p, P(r, t, top), P(k, e, top), len, 33, GRANITE);
    m.quadWall(P(r - 0.7, t, walk), P(k - 0.7, e, walk), P(k - 0.7, e, top), P(r - 0.7, t, top), len, walk, GRANITE);
    m.poly([P(r, t, top), P(r - 0.7, t, top), P(k - 0.7, e, top), P(k, e, top)], DRESSED);
    m.poly([P(0, 0, walk), P(k - 0.7, e, walk), P(r - 0.7, t, walk)], GRANITE);
  });
  const house = { a, foot: 36, eave: 43.2, wall: 'grey', cover: 'scantle', open: 1, roof: 2 };
  hall(m, { ...house, u: [-282.4, -275.7], v: [-591.6, -578.4], ridge: 46.6, turn: 1, stacks: [[-279, -588.3, 47.9], [-279, -581.6, 47.9]] });
  hall(m, { ...house, u: [-275.7, -269], v: [-591.6, -578.4], ridge: 46.6, turn: 1, stacks: [[-272.4, -588.3, 47.9], [-272.4, -581.6, 47.9]] });
  for (const u of [-282.8, -268.6]) for (const v of [-588.3, -581.7]) hall(m, { ...house, u: [u - 1.4, u + 1.4], v: [v - 1.9, v + 1.9], ridge: 44.6 });
  for (const [u, v] of [[16.8, 0], [-16.8, 0], [0, 16.8], [0, -16.8]]) hall(m, { a, u: [U + u - 2.4, U + u + 2.4], v: [V + v - 2.4, V + v + 2.4], foot: 39, eave: 41, ridge: 42.8, roof: 2 });
  const gx = -65, gz = -651.5, look = { x: gx, z: gz, a }; // the gateway on the town side, its bell in an arch above
  m.box({ ...look, l: 2.6, w: 3.4, y0: 33.5, y1: 41.6, ...DRESSED });
  hall(m, { a, u: [gx * c + gz * s - 1.5, gx * c + gz * s + 1.5], v: [-gx * s + gz * c - 1.9, -gx * s + gz * c + 1.9], foot: 41.5, eave: 41.7, ridge: 42.6, roof: 2 });
  bellcote(m, a, gx * c + gz * s, -gx * s + gz * c - 3.4, 40, 44, 1.7);
}

// The Old Blockhouse, 1548-52: a gun platform on a crag, its far wall and the room built against it still standing. The plan is
// Historic England's (list entry 1013662) fitted to the LiDAR: platform 21 m up, thick walls broken down on the sea's sides.
function oldBlockhouse(m) {
  const worn = (look) => ({ ...look, color: look.color.map((c) => c * 0.68) }), OLD = worn(GRANITE), PAVED = worn(DRESSED); // four and a half centuries of lichen: by eye off the photographs
  const y = 21, W = [-271, -5467.2], N = [-263.2, -5470.9], E = [-261.6, -5465], S = [-265, -5460.5], thick = 0.95, len = Math.hypot(S[0] - W[0], S[1] - W[1]), a = Math.atan2(S[1] - W[1], S[0] - W[0]);
  const along = (d, out = 0) => [W[0] + d * Math.cos(a) - out * Math.sin(a), W[1] + d * Math.sin(a) + out * Math.cos(a)], at = (p, h = y) => [p[0], p[1], h]; // d from the west corner down the south-west wall; out is away from the platform
  m.poly([W, S, E, N].map(([x, z]) => [x, y, z]), PAVED);
  m.poly([W, N, E, S].map(([x, z]) => [x, y - 0.02, z]), PAVED);
  ragged(m, [at(W), at(N)], [[2, 0.9, 0.45, 0.5, 0.35, 0.5, 0.4]], thick, 4, OLD);
  ragged(m, [at(N), at(E)], [[0.4, 0.3, 0.15, 0.3, 0.2, 0.35]], thick, 6.5, OLD);
  ragged(m, [at(E), at(S)], [[0.35, 0.5, 0.45, 0.8, 1.6, 2.2]], thick, 5, OLD);
  ragged(m, [at(W), at(along(2))], [[1.9, 2.3, 2.2, 2.2]], thick, 3, OLD); // the wall with the doorway, 1.4 m wide and 1.8 m high under one slab
  ragged(m, [at(along(3.4)), at(S)], [[2.2, 2, 1.9, 2.3, 2.2, 2.4, 2.3]], thick, 3, OLD);
  const box = (d, out, l, w, y0, y1, look = OLD) => { const [x, z] = along(d, out); m.box({ x, z, a, l, w, y0, y1, ...look }); };
  box(2.7, 0, 1.4, thick, 18, y - 0.18);
  box(2.7, 0, 2.1, thick, y + 1.62, y + 2.12);
  for (let i = 0; i < 7; i++) box(2.7, thick / 2 + 0.15 + i * 0.3, 1.4, 0.32, 17.8, y - 0.4 - i * 0.3, PAVED);
  const [p, q, r, t] = [[3.85, 0.3], [3.85, 3.35], [7.9, 3.35], [7.9, 0.3]].map((c) => along(...c)); // the later room, 3.5 by 2.6 m inside, its lean-to roof gone
  ragged(m, [at(p, 18.8), at(q, 18.6), at(r, 18.6), at(t, 18.7)], [[3.9, 3, 2.5], [2.6, 2.9, 2.4, 3.2, 3.6, 3.3], [3.2, 3.6, 4.2]], 0.6, 1.2, OLD);
  box(len - 0.45, 0.35, 0.9, 0.9, y, y + 2.75); // the chimney in the south corner
}

function cromwellsCastle(m) { // 1651-2, the gun platform on its seaward side added later
  const x = -1817.3, z = -5968.3, r = 6.9, deck = [[-1822, -5957], [-1826, -5957], [-1832.5, -5953.6], [-1838.6, -5963], [-1837, -5968.4], [-1829, -5973.2], [-1822, -5972]].reverse();
  deck.forEach((p, i) => {
    const q = deck[(i + 1) % deck.length], len = Math.hypot(q[0] - p[0], q[1] - p[1]), k = 0.6 / len, nx = (q[1] - p[1]) * k, nz = -(q[0] - p[0]) * k;
    m.quadWall([p[0], 1, p[1]], [q[0], 1, q[1]], [q[0], 10.9, q[1]], [p[0], 10.9, p[1]], len, 1, GRANITE);
    m.quadWall([q[0] + nx, 10, q[1] + nz], [p[0] + nx, 10, p[1] + nz], [p[0] + nx, 10.9, p[1] + nz], [q[0] + nx, 10.9, q[1] + nz], len, 10, GRANITE);
    m.poly([[p[0], 10.9, p[1]], [q[0], 10.9, q[1]], [q[0] + nx, 10.9, q[1] + nz], [p[0] + nx, 10.9, p[1] + nz]], DRESSED);
  });
  m.poly(deck.map(([a, b]) => [a, 10.1, b]), GRANITE);
  lathe(m, x, z, [[[r + 0.35, 0.5]], [[r + 0.15, 7], GRANITE], [[r - 0.1, 19.4], GRANITE], [[r - 0.1, 19.6], GRANITE], [[r - 1.6, 19.6], GRANITE]], 32);
  m.lathe({ x, z, sides: 32, rings: [[0.01, 18.2], [r - 1.5, 18.2]].reverse(), ...GRANITE });
  for (let i = 0; i < 6; i++) { // the parapet is broken by six wide gun openings
    const t0 = (i / 6) * Math.PI * 2 + 0.24, n = 4, w = Math.PI / 3 - 0.42;
    for (let k = 0; k < n; k++) {
      const t = t0 + (w * (k + 0.5)) / n, R = r - 0.85;
      m.box({ x: x + R * Math.cos(t), z: z + R * Math.sin(t), a: t, l: 1.5, w: (w / n) * r + 0.02, y0: 19.5, y1: 21.2, ...GRANITE });
    }
  }
  for (const [t, y] of [[2.2, 15.6], [3.3, 15.6], [4.4, 15.6], [2.7, 10.5]]) pane(m, x, z, r + 0.02, t, y, 0.8, 1, GRANITE);
}

const plainTower = (m, { x, z, r, foot, top, shrink = 0.15, windows = [], merlons = 0 }) => {
  lathe(m, x, z, [[[r, foot]], [[r - shrink, top - 1.1], DRESSED], [[r + 0.12, top - 0.95], DRESSED], [[r + 0.12, top - 0.75], DRESSED], [[r - shrink, top - 0.7], DRESSED], [[r - shrink, top], DRESSED]], 28);
  for (const [t, y, w = 0.85, h = 1.3] of windows) pane(m, x, z, r - shrink / 2, t, y, w, h, paint(0x6a4038));
  round(merlons, (t) => m.box({ x: x + (r - shrink - 0.2) * Math.cos(t), z: z + (r - shrink - 0.2) * Math.sin(t), a: t, l: 0.4, w: r * 0.36, y0: top - 0.1, y1: top + 0.7, ...DRESSED }));
};

function telegraphTower(m) { // 1803; four floors of sashes, the lookout on the roof is later
  const x = 1255.9, z = -2063, sides = [0.55, 0.55 + Math.PI];
  plainTower(m, { x, z, r: 3.2, foot: 49.2, top: 62.4, windows: sides.flatMap((t) => [51.2, 54.2, 57.1, 60].map((y) => [t, y - 0.3])) });
  hall(m, { a: 0.55, u: [1255.9 * Math.cos(0.55) - 2063 * Math.sin(0.55) - 1.5, 1255.9 * Math.cos(0.55) - 2063 * Math.sin(0.55) + 1.5], v: [-1255.9 * Math.sin(0.55) - 2063 * Math.cos(0.55) - 1.2, -1255.9 * Math.sin(0.55) - 2063 * Math.cos(0.55) + 1.2], foot: 62.2, eave: 63.9, ridge: 64.4, roof: 2, wall: 'dark', cover: 'felt' });
}

function buzzaTower(m) { // a gun tower of 1803 on the hill over Porthcressa, restored in 1911
  const x = 644.6, z = -380.2, y = 31;
  plainTower(m, { x, z, r: 2.75, foot: 30, top: 39, shrink: 0.1, windows: [[1.2, 36.2, 0.5, 0.7], [4.2, 36.2, 0.5, 0.7]] });
  lathe(m, x, z, [[[3.95, y + 2.3]], [[3.95, y + 2.4], LEAD], [[2.75, y + 3.1], COVERS.slate]], 24);
  for (let i = 0; i < 8; i++) { const t = (i / 8) * Math.PI * 2 + 0.2; m.box({ x: x + 3.3 * Math.cos(t), z: z + 3.3 * Math.sin(t), a: t, l: 1.1, w: 0.5, y0: 29.8, y1: y + 2.35, ...DRESSED }); }
}

function smithMonument(m) { // 1872: rough boulders piled to a point
  const x = -950.3, z = -4309.8, y = 33, r = (i) => { const s = Math.sin(i * 12.9898) * 43758.5453; return s - Math.floor(s); };
  for (let i = 0, h = 0; i < 9; i++) {
    const step = 0.42 + 0.22 * r(i), w = 2.5 * (1 - i / 11) * (0.92 + 0.16 * r(i + 20)); // 8 ft at the foot, about 15 ft high
    m.box({ x: x + (r(i + 5) - 0.5) * 0.12, z: z + (r(i + 9) - 0.5) * 0.12, a: r(i + 3) * 0.6, l: w, w: w * 0.95, y0: y + h - (i ? 0.04 : 0.8), y1: y + h + step, taper: 0.13, ...GRANITE });
    h += step;
    if (i === 8) { m.box({ x, z, a: 0.5, l: 1.2, w: 0.9, y0: y + h - 0.05, y1: y + h + 0.24, ...GRANITE }); m.box({ x, z, a: 0.2, l: 0.5, w: 0.45, y0: y + h + 0.2, y1: y + h + 1, taper: 0.4, ...GRANITE }); }
  }
}

// ---- Churches -------------------------------------------------------------------------------------------------------

function stMarysChurch(m) { // the new church of 1838, its tower to the harbour
  const a = -0.532, c = { a, foot: 9.5, open: 4 };
  hall(m, { ...c, u: [849.2, 871.9], v: [-176, -163.2], eave: 20.7, ridge: 24.1 });
  hall(m, { ...c, u: [871.8, 874.6], v: [-173, -166.2], eave: 20.2, ridge: 22.4, open: 0 });
  hall(m, { ...c, u: [852.3, 855.9], v: [-163.3, -161.2], eave: 12.6, ridge: 13.8, turn: 1, open: 0 });
  hall(m, { ...c, u: [848.3, 853.3], v: [-181, -175.8], eave: 27.2, roof: 0, cover: 'felt' });
  block(m, a, [848.1, 853.5], [-181.2, -175.6], 26.6, 26.85, DRESSED);
  battlements(m, a, [848.3, 853.3], [-181, -175.8], 27.2, DRESSED, { high: 0.9 });
}
function methodistChurch(m) { // from far off; closer to it is made/methodistchurch.js
  const a = -0.259, c = { a, foot: 4.5, cover: 'slate' };
  hall(m, { ...c, u: [663.6, 681.7], v: [-407, -395.3], eave: 12.7, ridge: 17.1, open: 4 });
  hall(m, { ...c, u: [670.8, 677.2], v: [-419.5, -407], eave: 9.2, roof: 0, cover: 'felt', open: 1 });
  hall(m, { ...c, u: [677.2, 683.3], v: [-422.6, -407], eave: 9.5, ridge: 11.4, turn: 1, open: 1 });
}
function stMartinsChurch(m) { // from far off; closer to it is made/stmartinschurch.js
  const a = -0.0534, c = { a, foot: 31, cover: 'slate' };
  hall(m, { ...c, u: [3132.65, 3150.28], v: [-5462.61, -5456.36], eave: 35.4, ridge: 37.6, open: 4 });
  hall(m, { ...c, u: [3130.32, 3134.67], v: [-5464.05, -5454.83], eave: 33.65, ridge: 35, turn: 1 });
  bellcote(m, a, 3132.95, -5459.51, 36.9, 41.37, 1.55);
  cross(m, 2854.30, 37.5, -5619.57, a);
}
function stAgnesChurch(m) { // from far off; closer to it is made/stagneschurch.js
  const a = -0.448, c = { a, foot: 7 };
  hall(m, { ...c, u: [-2781, -2767.5], v: [552.1, 562.8], eave: 13.1, ridge: 16.4, open: 4 });
  hall(m, { ...c, u: [-2783.8, -2780], v: [555.8, 559.6], eave: 17.1, roof: 0 });
  hall(m, { ...c, u: [-2784, -2779.8], v: [555.6, 559.8], foot: 17, eave: 17.2, ridge: 19.3, roof: 2, cover: 'slate' });
  hall(m, { ...c, u: [-2773.6, -2770.3], v: [562.7, 564.3], eave: 10.8, ridge: 11.8, turn: 1 });
}
function stNicholas(m) { // Tresco, 1877-79
  const a = 0.329, c = { a, foot: 3.4, wall: 'ashlar' };
  hall(m, { ...c, u: [-2501.4, -2476.7], v: [-4878.2, -4870.3], eave: 9.3, ridge: 13.8, open: 4 });
  hall(m, { ...c, u: [-2491.2, -2483.2], v: [-4881.6, -4865.4], eave: 9.3, ridge: 13.8, turn: 1, open: 4 });
  hall(m, { ...c, u: [-2483.4, -2478.8], v: [-4872.2, -4867.4], eave: 17.2, roof: 0, open: 4 });
  block(m, a, [-2483.6, -2478.6], [-4872.4, -4867.2], 16.7, 17.5, DRESSED);
  hall(m, { ...c, u: [-2482.8, -2479.4], v: [-4871.6, -4868], foot: 17.4, eave: 17.6, ridge: 20.6, roof: 2, cover: 'slate' });
  const u = -2501.45, v = -4874.25, x = u * Math.cos(a) - v * Math.sin(a), z = u * Math.sin(a) + v * Math.cos(a); // the rose window
  m.bar([x, 10.4, z], [x - 0.06 * Math.cos(a), 10.4, z - 0.06 * Math.sin(a)], 1.25, DRESSED, 20);
  const px = x - 0.08 * Math.cos(a), pz = z - 0.08 * Math.sin(a);
  m.poly(Array.from({ length: 20 }, (_, i) => { const t = (i / 20) * Math.PI * 2; return [px - Math.sin(a) * Math.cos(t), 10.4 + Math.sin(t), pz + Math.cos(a) * Math.cos(t)]; }), DARK);
  for (let i = 0; i < 4; i++) { const t = (i / 4) * Math.PI, q = 0.98, d = -0.03; m.bar([px + d - Math.sin(a) * Math.cos(t) * q, 10.4 + Math.sin(t) * q, pz + Math.cos(a) * Math.cos(t) * q], [px + d + Math.sin(a) * Math.cos(t) * q, 10.4 - Math.sin(t) * q, pz - Math.cos(a) * Math.cos(t) * q], 0.05, DRESSED, 3); }
  cross(m, x + 0.3, 13.7, z, a);
}
function allSaints(m) { // Bryher, from far off; closer to it is made/allsaints.js, whose sizes these are
  const a = 0.0881, c = { a, foot: 3.6 };
  hall(m, { ...c, u: [-2436.12, -2422.15], v: [-4719.59, -4710.3], eave: 8.86, ridge: 11.87, open: 4 });
  hall(m, { ...c, u: [-2422.22, -2420.07], v: [-4717.74, -4712.2], eave: 10.07, ridge: 11.87 });
  hall(m, { ...c, u: [-2440.83, -2435.57], v: [-4712.29, -4707.02], eave: 11.54, ridge: 14.26, roof: 2, open: 0 });
  hall(m, { ...c, u: [-2438.65, -2436.12], v: [-4719.59, -4712.29], eave: 6.74, ridge: 8.22, roof: 3, turn: 1 });
}
function oldChurch(m) { // Old Town, what is left of the medieval church: as made/oldtownchurch.js has it
  const a = -0.1896, c = { a, foot: 7.6 };
  hall(m, { ...c, u: [1093.92, 1103.77], v: [162.64, 170.9], eave: 11.6, ridge: 14.95 });
  hall(m, { ...c, u: [1099.82, 1103.32], v: [159.54, 162.74], eave: 10.02, ridge: 11.55, turn: 1 });
  block(m, a, [1093.97, 1094.87], [165.94, 168.29], 13, 16.12, GRANITE); for (const v of [[167.44, 168.29], [165.94, 166.79]]) block(m, a, [1093.97, 1094.87], v, 16, 17.15, GRANITE);
}

// ---- Tresco Abbey --------------------------------------------------------------------------------------------------

function trescoAbbey(m, year) { // the house from 1834 on; its big square tower is of 1891
  const a = -0.05, c = { a, cover: 'slate', open: 1, foot: 8 };
  if (year >= 1891) {
    hall(m, { ...c, u: [-248.2, -239.6], v: [-4312.2, -4303.8], foot: 4.5, eave: 24, roof: 0, cover: 'felt', open: 1 });
    block(m, a, [-248.5, -239.3], [-4312.5, -4303.5], 23.4, 24.5, GRANITE);
  }
  hall(m, { ...c, u: [-291.5, -284], v: [-4319.6, -4309.8], eave: 19.4, ridge: 22.2, turn: 1, stacks: [[-289.2, -4319, 23.8], [-287.8, -4310.4, 22.8]] });
  hall(m, { ...c, u: [-284, -278], v: [-4318, -4310], eave: 18.6, ridge: 20.4 });
  hall(m, { ...c, u: [-278, -267.5], v: [-4320, -4310.4], eave: 19.8, ridge: 22.6, stacks: [[-268.4, -4319.2, 24.2]] });
  hall(m, { ...c, u: [-268, -248], v: [-4312.4, -4306.4], eave: 19.4, ridge: 21.6 });
  hall(m, { ...c, u: [-267, -255.6], v: [-4311, -4293], eave: 19.6, ridge: 22.2, turn: 1, stacks: [[-261, -4302, 23.6]] });
  hall(m, { ...c, u: [-272, -243.8], v: [-4297.4, -4291], eave: 18.8, ridge: 21.5, stacks: [[-245, -4294.2, 22.8]] });
  hall(m, { ...c, u: [-255.8, -243.8], v: [-4304, -4297], eave: 16.2, roof: 0, cover: 'felt', open: 3 });
  hall(m, { ...c, u: [-250.8, -246.2], v: [-4292, -4287.6], eave: 19.4, ridge: 21, turn: 1 });
  hall(m, { ...c, u: [-275, -264.6], v: [-4295, -4284.2], eave: 19.2, ridge: 22.3, turn: 1, stacks: [[-270, -4288.6, 23.4]] });
  hall(m, { ...c, u: [-284, -275], v: [-4290.6, -4279], eave: 16.4, ridge: 20.2, turn: 1 });
  hall(m, { ...c, u: [-291, -278], v: [-4310, -4303], eave: 17.2, ridge: 19.2 });
  hall(m, { ...c, u: [-281, -277], v: [-4320.2, -4316.2], foot: 16, eave: 24, ridge: 27.4, roof: 2 });
  const p = (u, v) => [u * Math.cos(a) - v * Math.sin(a), u * Math.sin(a) + v * Math.cos(a)], [fx, fz] = p(-258, -4306);
  m.bar([fx, 21, fz], [fx, 30.5, fz], 0.07, WHITE, 5); // the flagstaff
}

// ---- Masts ---------------------------------------------------------------------------------------------------------

function halangyMast(m) { // a 76.2 m tower (planning application P/24/032) and the aerial on it, about 11 m by photographs
  const x = 1155.7, z = -2478.9, y = 34.7, look = paint(0x7d8388);
  lattice(m, { x, z, a: 1.93, y0: y - 1, y1: y + 43, w0: 8.6, w1: 3, bays: 9, r: 0.17, look });
  lattice(m, { x, z, a: 1.93, y0: y + 43, y1: y + 75, w0: 2.6, w1: 1.3, bays: 14, r: 0.1, look });
  for (const [h, r] of [[43, 2.3], [72, 1.4]]) m.lathe({ x, z, sides: 12, rings: [[r, y + h - 0.15], [r, y + h + 0.15], [0, y + h + 0.16]], ...look }); // platforms
  m.lathe({ x, z, sides: 12, rings: [[0.9, y + 73.5], [0.9, y + 76.2], [0, y + 76.3]], ...look });
  m.bar([x, y + 76, z], [x, y + 87.2, z], 0.17, WHITE, 8);
  for (const [t, h, r] of [[0.6, 27, 0.9], [2.4, 33, 0.6], [4, 41, 0.6]]) { const c = Math.cos(t), s = Math.sin(t); m.bar([x + 2.6 * c, y + h, z + 2.6 * s], [x + 3.1 * c, y + h, z + 3.1 * s], r, WHITE, 14); }
}
function powerStationChimney(m) { // about 32 m, measured on photographs against the church tower and Buzza Tower
  const x = 702.5, z = -414.9, y = 16.5, look = paint(0xdedcd3), top = paint(0x4a4642);
  lathe(m, x, z, [[[1.32, y]], [[1.2, y + 29.6], look], [[1.42, y + 29.9], look], [[1.42, y + 30.3], look], [[1.2, y + 30.4], look], [[1.2, y + 31.4], look], [[1.05, y + 32], top], [[0, y + 31.6], top]], 20);
}
function telegraphMasts(m) {
  for (const [x, z, y, h] of [[1248.5, -2106.2, 49.2, 15], [1310.2, -2012, 48.7, 15], [1315.4, -2029, 49.1, 14]]) {
    lattice(m, { x, z, a: 0.35, y0: y - 0.3, y1: y + h, w0: 1.9, w1: 1.5, bays: 7, r: 0.07, look: STEEL });
    m.bar([x, y + h - 1, z], [x, y + h + 3, z], 0.05, STEEL, 4);
    for (const k of [0.5, 0.85]) m.bar([x + 0.9, y + h * k, z + 0.4], [x + 1.4, y + h * k, z + 0.6], 0.75, WHITE, 12);
  }
}

// What stands, and from when. A year is given only where a source gives one.
export const LANDMARKS = [
  { name: "St Martin's Daymark", from: 1683, at: [4188, -6098], make: daymark, near: DAYMARK.daymark },
  { name: 'Trig pillar by the Daymark', from: 1936, at: [4192, -6087], make: trigPillar, near: DAYMARK.pillar },
  { name: 'Ruin by the Daymark', from: 0, at: [4216, -6078], make: daymarkRuin, near: DAYMARK.ruin },
  { name: 'Smaller ruin by the Daymark', from: 0, at: [4232, -6050], make: smallRuin, near: DAYMARK.secondRuin },
  { name: 'Bishop Rock Lighthouse', from: 1887, at: [-9294, 3558], make: bishopRock },
  { name: 'Round Island Lighthouse', from: 1887, at: [183, -7718], make: roundIsland },
  { name: 'St Agnes Lighthouse', from: 1680, at: [-1980, 1798], make: stAgnesLight, near: MADE_LIGHT },
  { name: 'Peninnis Lighthouse', from: 1911, at: [1106, 628], make: peninnis },
  { name: 'Star Castle', from: 1593, at: [-76, -643], make: starCastle },
  { name: 'Old Blockhouse', from: 1552, at: [-266, -5466], make: oldBlockhouse },
  { name: "Cromwell's Castle", from: 1652, at: [-1817, -5968], make: cromwellsCastle },
  { name: 'Garrison Tower', from: 0, at: [-198, -334], make: (m) => plainTower(m, { x: -198.4, z: -334.1, r: 2.65, foot: 40, top: 50.4, merlons: 9, windows: [[1, 47.4, 0.6, 0.8], [3.6, 47.4, 0.6, 0.8], [5.2, 43.8, 0.6, 0.8]] }) },
  { name: 'Telegraph Tower', from: 1803, at: [1256, -2063], make: telegraphTower },
  { name: 'Buzza Tower', from: 1803, at: [645, -380], make: buzzaTower },
  { name: 'Smith Monument', from: 1872, at: [-950, -4310], make: smithMonument },
  { name: "St Mary's Church", from: 1838, at: [652, -583], make: stMarysChurch },
  { name: "St Mary's Methodist Church", from: 1899, at: [548, -566], make: methodistChurch, near: MADE_CHAPEL },
  { name: "St Martin's Church", from: 0, at: [2843, -5619], make: stMartinsChurch, near: MADE_MARTINS },
  { name: 'St Agnes Church', from: 0, at: [-2259, 1705], make: stAgnesChurch, near: MADE_CHURCH },
  { name: "St Nicholas's Church, Tresco", from: 1879, at: [-780, -5415], make: stNicholas },
  { name: "All Saints' Church, Bryher", from: 0, at: [-2008, -4909], make: allSaints, near: MADE_ALL_SAINTS },
  { name: 'Old Town Church', from: 0, at: [1110, -44], make: oldChurch, near: MADE_OLD_TOWN_CHURCH },
  { name: 'Tresco Abbey', from: 1834, at: [-475, -4282], make: trescoAbbey },
  { name: 'Wall and post box, Old Town', from: 0, at: [1422.5, -247.5], make: (m) => postBoxLane(m, 0.5, null, Maker), near: postBoxLane },
  { name: 'Halangy Down transmitter', from: 1969, at: [1156, -2479], make: halangyMast },
  { name: 'Power station chimney', from: 1973, at: [702, -415], make: powerStationChimney },
  { name: 'Telegraph masts', from: 1970, at: [1280, -2050], make: telegraphMasts },
];

export function addLandmarks(cells, year) {
  for (const l of LANDMARKS) if (year >= l.from) { const m = cells.at(...l.at); if (!l.near) l.make(m, year); }
}
// Those made by hand from photographs, `near`, are drawn anew for each level of detail: `make` far off, `near` closer to. here: (x, z) => whether it is in the square being built.
export function addNearLandmarks(mesh, year, level, here) {
  for (const l of LANDMARKS) if (l.near && year >= l.from && here(...l.at)) level > 0 ? l.near(mesh, level, null, Maker) : l.make(mesh, year);
}
