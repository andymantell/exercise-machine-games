// Railings and steps.
import { PAINTS, block, pipe, chance, timber } from '../kit.js';
import { gloss, of, paint, stretch } from './basics.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { GREY_LOOSE as LOOSE } from './walls.js';

const BLACK_FLUE = gloss(0x1e2023, 'black');

// Plain iron railings on a kerb: round bars through a flat rail, each with a small pointed head (P1389). At the middle level fewer bars and two rails.
export function kerbRailings(m, f, u0, u1, o, foot, rail, look) {
  if (m.level > 2) { const n = Math.round((u1 - u0) / 0.15); for (const y of [foot + 0.08, rail - 0.02]) m.box(f, u0, u1, o - 0.018, o + 0.018, y - 0.006, y + 0.006, look, { under: true, back: true }); for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n, [x, , z] = f.at(u, o, 0); m.mesh.bar(f.at(u, o, foot - 0.02), f.at(u, o, rail + 0.03), 0.0095, look, 6); m.mesh.lathe({ x, z, sides: 5, rings: [[0.009, rail + 0.02], [0.021, rail + 0.045], [0.016, rail + 0.07], [0.001, rail + 0.13]], ...look }); } } else if (m.level > 1) { for (const y of [foot + 0.1, rail]) m.box(f, u0, u1, o - 0.012, o + 0.012, y - 0.015, y + 0.015, look, { under: true, back: true }); for (let u = u0; u <= u1; u += 0.3) m.box(f, u - 0.01, u + 0.01, o - 0.01, o + 0.01, foot, rail + 0.12, look, { back: true }); }
}

// Thin upright bars between a top and a bottom rail along [u, o] places, from height y0 to y1.
export function thinRails(m, f, line, y0, y1, look, gap = 0.12) { for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / (m.level > 2 ? gap : gap * 2.4)), P = (t, y) => f.at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, y); m.mesh.bar(P(0, y1), P(1, y1), 0.025, look, 5); m.mesh.bar(P(0, y0), P(1, y0), 0.016, look, 4); for (let k = 0; k <= n; k++) m.mesh.bar(P(k / n, y0), P(k / n, y1), 0.008, look, m.level > 2 ? 5 : 3); } }

const OAK = of('boards', 0xb29c7c);
const GREYED = of('boards', 0x8f8674);
// A flight of timber steps between u = a and b, from its foot at [o, y] up to its head, with a board and a handrail each side.
export function timberSteps(m, f, [a, b], [o0, y0], [o1, y1], { n = m.level > 1 ? 14 : 5, tread = OAK, side = GREYED, rail = OAK } = {}) {
  const at = (k) => [o0 + ((o1 - o0) * k) / n, y0 + ((y1 - y0) * k) / n];
  for (let k = 0; k < n; k++) { const [o, y] = at(k), [p, z] = at(k + 1); m.flat(f, [[a, o, y - 0.05], [b, o, y - 0.05], [b, o, z], [a, o, z]], [0, 1, 0], side); m.flat(f, [[a, o, z], [b, o, z], [b, p, z], [a, p, z]], [0, 0, 1], tread); }
  for (const [u, s] of [[a, -1], [b, 1]]) { // a board up each side, and a handrail on posts
    const g = u + s * 0.05; for (const d of [1, -1]) m.flat(f, [[g + d * 0.03, o0, y0 - 0.3], [g + d * 0.03, o1, y1 - 0.2], [g + d * 0.03, o1, y1 + 0.24], [g + d * 0.03, o0, y0 + 0.24]], [d, 0, 0], side);
    m.flat(f, [[g - 0.03, o0, y0 + 0.24], [g + 0.03, o0, y0 + 0.24], [g + 0.03, o1, y1 + 0.24], [g - 0.03, o1, y1 + 0.24]], [0, 0.4, 1], rail);
    if (m.level < 2) continue; m.mesh.bar(f.at(g, o0, y0 + 0.95), f.at(g, o1, y1 + 0.95), 0.035, rail, 6); for (const k of [0, n / 2, n]) { const [o, y] = at(k); m.box(f, g - 0.045, g + 0.045, o - 0.045, o + 0.045, y - 0.4, y + 1.0, rail, { back: true }); }
  }
}

// A round stove flue out of a flat roof at [u, o], from y0 to y1, a collar at its foot and its head.
export const stoveFlue = (m, f, u, o, y0, y1, look = BLACK_FLUE, r = 0.1) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 8, rings: [[r * 1.6, y0], [r * 1.3, y0 + 0.11], [r, y0 + 0.13], [r, y1 - 0.12], [r * 1.15, y1 - 0.11], [r * 1.15, y1 - 0.02], [0.001, y1]], ...look }); };
// A rain hopper under a flat roof's edge, its box u0..u1 from y1 down 0.17, and its pipe down the wall to y0.
export function hopperPipe(m, f, { u, y0, y1, look = BLACK_FLUE, wide = 0.22 }) { if (m.level < 1) return; block(m, f, u - wide / 2, u + wide / 2, 0, 0.17, y1 - 0.17, y1, look, { c: 0.02 }); if (m.level > 1) block(m, f, u - wide / 3, u + wide / 3, 0, 0.13, y1 - 0.26, y1 - 0.16, look, { c: 0.03 }); pipe(m, f, u, 0.02, y0, y1 - 0.15, look); }

const BLACK = gloss(0x1c1d1f, 'black');
// Black iron railings along [u, o, foot] points in f: round-headed posts, two rails close together at the top, thin bars.
export function ironRailings(m, f, line, high = 1.05) {
  if (m.level < 1) return; for (let i = 1; i < line.length; i++) {
    const [a, p, y] = line[i - 1], [b, q, z] = line[i], l = Math.hypot(b - a, q - p), at = (t, h) => f.at(a + (b - a) * t, p + (q - p) * t, y + (z - y) * t + h), bar = (s, t, r, n = 6) => m.mesh.bar(s, t, r, BLACK, m.level > 2 ? n : 4), n = Math.max(1, Math.round(l / (m.level > 1 ? 0.115 : 0.4)));
    bar(at(0, high), at(1, high), 0.024, 10); bar(at(0, high - 0.13), at(1, high - 0.13), 0.012); bar(at(0, 0.09), at(1, 0.09), 0.016); for (let k = 1; k < n; k++) bar(at(k / n, 0.09), at(k / n, high - 0.13), 0.0085, 5);
    for (const t of i === 1 ? [0, 1] : [1]) { bar(at(t, -0.06), at(t, high + 0.03), 0.034, 10); if (m.level > 2) { const [x, h, w] = at(t, high + 0.03); m.mesh.lathe({ x, z: w, sides: 10, rings: [[0.034, h - 0.02], [0.048, h + 0.015], [0.034, h + 0.05], [0.001, h + 0.06]], ...BLACK }); } }
  }
}

const IRON = paint(0x1b1c1f);
// Iron posts and two bars along [u, o] places at height y, as along the quays.
export function quayRail(m, f, line, y, high = 1.05) { // iron posts and two bars, as along the whole quay
  for (let i = 1; i < line.length; i++) {
    const [a, p] = line[i - 1], [b, q] = line[i], L = Math.hypot(b - a, q - p), n = m.level > 1 ? Math.max(1, Math.round(L / 1.75)) : 1, P = (k, h) => f.at(a + (b - a) * k, p + (q - p) * k, y + h);
    if (m.level > 1) for (let k = 0; k <= n; k++) m.mesh.bar(P(k / n, -0.1), P(k / n, high), 0.035, IRON, 5);
    for (const h of [high * 0.5, high]) m.mesh.bar(P(0, h), P(1, h), 0.03, IRON, m.level > 1 ? 5 : 3);
  }
}

const IRON_ROUNDBARS = gloss(0x1a1b1d, 'black');
// Plain round bars under a rail: line [u, o, foot, top]; gap: between bars; spears: a turned spearhead on each, over the rail, or a number for how large (1 as at first); low: a second rail that far over their feet.
export function roundBars(m, f, line, { gap = 0.45, r = 0.009, rail = 0.014, spears = false, low: foot = 0, look = IRON_ROUNDBARS }) {
  if (m.level < 2) return; for (let i = 1; i < line.length; i++) { const a = line[i - 1], b = line[i], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / gap)), P = (t, y) => f.at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, y), F = (t) => a[2] + (b[2] - a[2]) * t, T = (t) => a[3] + (b[3] - a[3]) * t, near = m.level > 2; m.mesh.bar(P(0, T(0)), P(1, T(1)), rail, look, near ? 6 : 4); if (foot) m.mesh.bar(P(0, F(0) + foot), P(1, F(1) + foot), rail, look, near ? 6 : 4);
    for (let k = i > 1 ? 1 : 0; k <= n; k += near ? 1 : 2) { const t = k / n, y = T(t) + 0.1 * spears; m.mesh.bar(P(t, F(t)), P(t, y), r, look, near ? 6 : 3); if (spears && near) { const [x, , z] = P(t, 0); m.mesh.lathe({ x, z, sides: 5, rings: [[0.01, -0.05], [0.026, -0.02], [0.012, 0.01], [0.024, 0.05], [0.001, 0.13]].map(([a, h]) => [Math.max(a * spears, 0.001), y + h * spears]), ...look }); } } }
}

const STEEL = gloss(0xb9bab4, 'grey', 130);
const levels = (m) => ({ some: m.level > 0.5, fine: m.level > 1, near: m.level > 2 });
// A rail of thin upright bars along [u, o] places, or [u, o, y] where the ground falls.
export function uprightBars(m, f, line, y, { high = 1.0, gap = 0.115, look = STEEL }) {
  const { some, fine, near } = levels(m), bar = (g, p, q, r, n) => m.mesh.bar(g.at(...p), g.at(...q), r, look, n); if (!some) { for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], P = (p, h) => [p[0], p[1], (p[2] ?? y) + h], pale = { ...look, color: look.color.map((v) => v * 0.45 + 0.17) }; for (const s of [1, -1]) m.flat(f, [P(a, 0.1), P(b, 0.1), P(b, high), P(a, high)], [(a[1] - b[1]) * s, (b[0] - a[0]) * s, 0], pale); } return; } // from afar one pale sheet
  for (let i = 1; i < line.length; i++) {
    const [g, l] = stretch(f, line[i - 1], line[i]), wide = fine ? 1 : 3.3, y0 = line[i - 1][2] ?? y, y1 = line[i][2] ?? y, at = (u) => y0 + ((y1 - y0) * u) / l; bar(g, [0, 0, y0 + high], [l, 0, y1 + high], 0.022 * wide, near ? 7 : 4); bar(g, [0, 0, y0 + 0.08], [l, 0, y1 + 0.08], 0.014 * (fine ? 1 : 5), 4); if (fine) bar(g, [0, 0, y0 + high - 0.1], [l, 0, y1 + high - 0.1], 0.012, 4);
    const posts = Math.max(1, Math.round(l / 1.8)); for (let k = 0; k <= posts; k++) { const u = (l * k) / posts; bar(g, [u, 0, at(u)], [u, 0, at(u) + high], 0.021 * wide, near ? 6 : 4); }
    if (fine) for (let k = 1, n = Math.round(l / (near ? gap : gap * 2)); k < n; k++) { const u = (l * k) / n; bar(g, [u, 0, at(u) + 0.08], [u, 0, at(u) + high - 0.1], near ? 0.0075 : 0.011, near ? 4 : 3); }
  }
}

// n steps of rough stone between u = a and b, from (o, y) down and outward: rise and going of each.
export function looseSteps(m, f, a, b, o, y, n, rise, going) { for (let i = 0; i < n; i++) m.box(f, a, b, o + i * going, o + (i + 1) * going, y - (i + 1) * rise - 0.3, y - i * rise, LOOSE[i % 5]); }

const STONE = { layer: LAYER.squared, color: lin(0xc4b7a3) };
// n steps against a wall at o, from y0 up to y1, the widest at the foot.
export const stoneSteps = (m, f, u0, u1, o, y0, y1, n, look = STONE) => { for (let i = 0; i < n; i++) m.box(f, u0, u1, o, o + ((n - i) * 0.3), y0, y0 + ((y1 - y0) * (i + 1)) / n - 0.001 * i, look); };

// Steps of old sleepers from (o1, y1) at the top down to (o0, y0), between u0 and u1.
export function sleeperSteps(m, f, u0, u1, o1, y1, o0, y0) { const n = Math.round((y1 - y0) / 0.165); for (let i = 0; i < n; i++) { const o = o1 + ((o0 - o1) * i) / n, y = y1 - ((y1 - y0) * i) / n; m.box(f, u0 + 0.03 * chance(i), u1 - 0.03 * chance(i + 7), Math.min(o, o + (o0 - o1) / n), Math.max(o, o + (o0 - o1) / n) + 0.02, y - 0.75, y, { ...timber(f, [0x94805f, 0x857252, 0xa08d6b][i % 3], 'u', i) }); } }

// A rail of tube in clamps along a line of [u, o, y] from post to post: two rails, feet bolted down. high: of the top rail; loops: [at the first post, at the last], how far its rails run on past it to turn into one another in a half round (P458)
export function tubeRail(m, f, posts, { high = 1.05, r = 0.026, mid = 0.52, look = PAINTS.black, loops = [0, 0] } = {}) {
  if (m.level < 1) { for (let i = 0; i < posts.length - 1; i += 3) { const a = posts[i], b = posts[Math.min(posts.length - 1, i + 3)], P = ([u, o, y], h) => [u, o, y + h]; for (const s of [1, -1]) for (const h of [high, high * mid]) m.flat(f, [P(a, h - 0.15), P(b, h - 0.15), P(b, h + 0.15), P(a, h + 0.15)], [(a[1] - b[1]) * s, (b[0] - a[0]) * s, 0], { ...look, color: look.color.map((v) => v * 0.45 + 0.17) }); } return; } // from afar two bands, as pale as thin rails look against what is behind them
  const near = m.level > 2, n = near ? 9 : 4, R = m.level < 2 ? 0.072 : r, P = ([u, o, y], h) => f.at(u, o, y + h);
  loops.forEach((long, k) => { if (!long) return; const e = k ? posts.at(-1) : posts[0], q = k ? posts.at(-2) : posts[1], l = Math.hypot(e[0] - q[0], e[1] - q[1]), d = [0, 1, 2].map((j) => (e[j] - q[j]) / l), half = (high * (1 - mid)) / 2, c = high - half, s = near ? 8 : 3, at = (t, h) => P(e.map((v, j) => v + d[j] * t), h), turn = (j) => at(long - half + half * Math.sin((j / s) * Math.PI), c + half * Math.cos((j / s) * Math.PI));
    for (const h of [high, high * mid]) m.mesh.bar(P(e, h), at(long - half, h), R, look, n); for (let j = 0; j < s; j++) m.mesh.bar(turn(j), turn(j + 1), R, look, n); });
  posts.forEach((p, i) => { m.mesh.bar(P(p, -0.1), P(p, high), R, look, n); if (near) { m.mesh.bar(P(p, 0), P(p, 0.09), r * 1.5, look, 9); for (const h of [high, high * mid]) m.mesh.bar(P(p, h - 0.045), P(p, h + 0.04), r * 1.4, look, 9); }
    if (i) for (const h of [high, high * mid]) { m.mesh.bar(P(posts[i - 1], h), P(p, h), R, look, n); if (near) for (const [a, b] of [[posts[i - 1], p], [p, posts[i - 1]]]) { const k = 0.06 / Math.hypot(a[0] - b[0], a[1] - b[1]), q = a.map((v, j) => v + (b[j] - v) * k); m.mesh.bar(P(a, h), P(q, h), r * 1.35, look, 9); } } });
}

// An old iron garden gate, rusty: round bars bent over in hoops above its top rail, from [u, o] to [u, o] of a frame, so that it may stand open. high: to the top of the hoops.
export function hoopGate(m, f, [a, p], [b, q], y, high = 1.15, look = of('concrete', 0x6b3a22)) {
  if (m.level < 1) return; const l = Math.hypot(b - a, q - p), near = m.level > 2, n = Math.max(2, Math.round(l / (near ? 0.17 : 0.34))), at = (t, h) => f.at(a + (b - a) * t, p + (q - p) * t, y + h), bar = (v, w, r = 0.01, s = 5) => m.mesh.bar(v, w, r, look, near ? s : 3), neck = high - 0.5 / n * l;
  for (const h of [0.08, 0.5, neck - 0.1]) bar(at(0, h), at(1, h), 0.016); for (const t of [0, 1]) bar(at(t, -0.05), at(t, neck + 0.05), 0.02);
  for (let i = 0; i < n; i++) { const c = (i + 0.5) / n, w = 0.32 / n, s = near ? 6 : 2, arc = (k) => at(c - w * Math.cos((k / s) * Math.PI), neck + (high - neck) * Math.sin((k / s) * Math.PI)); bar(at(c - w, 0.08), at(c - w, neck)); bar(at(c + w, 0.08), at(c + w, neck)); for (let k = 0; k < s; k++) bar(arc(k), arc(k + 1)); }
}

const WROUGHT = gloss(0x17181a, 'black');
// Iron railings set in a garden wall's coping (Quarter Deck, P1499): thin round bars up to a flat rail, and here and there a stouter post with a ball and a spearhead. line: [u, o, foot, rail] places; posts: those of the line that carry one.
export function copingRails(m, f, line, { gap = 0.17, r = 0.008, posts = [0], over = 0.2, look = WROUGHT } = {}) {
  if (m.level < 2) return; const near = m.level > 2;
  for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / (near ? gap : gap * 2))), P = (t, k, d = 0) => f.at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[k] + (b[k] - a[k]) * t + d); m.mesh.bar(P(0, 3), P(1, 3), near ? 0.014 : 0.018, look, near ? 6 : 4); for (let k = 1; k < n; k++) m.mesh.bar(P(k / n, 2, -0.02), P(k / n, 3), near ? r : r * 1.5, look, near ? 6 : 3); }
  for (const i of posts) { const [u, o, y, t] = line[i], [x, , z] = f.at(u, o, 0); m.mesh.bar([x, y - 0.03, z], [x, t + over * 0.35, z], 0.016, look, near ? 8 : 4); spearhead(m, x, z, t, over, look); if (near) m.mesh.lathe({ x, z, sides: 8, rings: [[0.018, y], [0.034, y + 0.04], [0.02, y + 0.1]], ...look }); }
}
const spearhead = (m, x, z, t, over, look) => m.mesh.lathe({ x, z, sides: m.level > 2 ? 8 : 4, rings: [[0.014, t], [0.03, t + over * 0.12], [0.014, t + over * 0.24], [0.012, t + over * 0.34], [0.026, t + over * 0.5], [0.022, t + over * 0.62], [0.001, t + over]], ...look });
// Railings round a grave or a monument with a cast spearhead on every bar (P1156): stout bars, black above and rusting below, through a flat rusty rail. line: [u, o, foot, rail] places; over: how far the heads stand over the rail; gap: between bars.
export function spearRails(m, f, line, { gap = 0.125, r = 0.012, over = 0.21, look = gloss(0x1d1a1a, 'black'), rust = gloss(0x4a2a22, 'black'), rail = of('concrete', 0x6b382b) } = {}) {
  if (m.level < 1) return; const near = m.level > 2, head = (x, z, t) => m.mesh.lathe({ x, z, sides: near ? 8 : 4, rings: (near ? [[0.013, 0], [0.021, 0.04], [0.014, 0.1], [0.018, 0.16], [0.013, 0.22], [0.022, 0.32], [0.024, 0.37], [0.016, 0.43], [0.022, 0.47], [0.019, 0.55], [0.001, 1]] : [[0.014, 0], [0.027, 0.4], [0.001, 1]]).map(([a, b]) => [a, t + b * over]), ...look });
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / (near ? gap : m.level > 1 ? gap * 2 : gap * 5))), w = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], P = (t, k, d = 0, s = 0) => [a[0] + (b[0] - a[0]) * t + w[0] * s, a[1] + (b[1] - a[1]) * t + w[1] * s, a[k] + (b[k] - a[k]) * t + d], H = 0.026, e = H / l;
    m.flat(f, [P(-e, 3, 0.008, -H), P(1 + e, 3, 0.008, -H), P(1 + e, 3, 0.008, H), P(-e, 3, 0.008, H)], [0, 0, 1], rail); for (const s of [-1, 1]) m.flat(f, [P(-e, 3, -0.008, s * H), P(1 + e, 3, -0.008, s * H), P(1 + e, 3, 0.008, s * H), P(-e, 3, 0.008, s * H)], [w[0] * s, w[1] * s, 0], rail);
    for (let k = i > 1 ? 1 : 0; k <= n; k++) { const t = k / n, [u, o, y] = P(t, 2, -0.05), top = P(t, 3)[2], [x, , z] = f.at(u, o, 0), c = near ? r : r * 1.7; m.mesh.bar([x, y, z], [x, top, z], c, rust, near ? 8 : 4); if (m.level > 1) head(x, z, top); else m.mesh.bar([x, top, z], [x, top + over, z], c, look, 3); }
  }
}
// An iron garden gate with a spearhead on every bar, a pair of rails low down with a ring between them (Quarter Deck, P1499): from u0 to u1, foot and head of its bars, the ring at `mid`.
export function spearGate(m, f, u0, u1, o, y0, y1, { mid = y0 + 0.16, n = Math.round((u1 - u0) / 0.13), look = WROUGHT } = {}) {
  if (m.level < 2) return; const near = m.level > 2, bar = (p, q, r) => m.mesh.bar(f.at(...p), f.at(...q), r, look, near ? 6 : 4), t = y1 - 0.18; for (const y of [t, mid - 0.06, mid + 0.06]) bar([u0, o, y], [u1, o, y], 0.011); for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n, [x, , z] = f.at(u, o, 0); bar([u, o, y0], [u, o, t + 0.04], i % n ? 0.008 : 0.014); if (near || !(i % 2)) spearhead(m, x, z, t, 0.18, look); }
  if (near) { const c = (u0 + u1) / 2, R = 0.055; for (let i = 0; i < 12; i++) { const P = (k) => [c + R * Math.cos(k * 0.5236), o + 0.014, mid + R * Math.sin(k * 0.5236)]; bar(P(i), P(i + 1), 0.008); } }
}

// An iron gate of tall bars and short ones by turns, a spearhead on each, three rails, a brace from the foot of the hinge side up to the middle of the other, hung on a post with a curled top (St Nicholas, Tresco, P1110): from u0 to u1, y0 the lowest rail, y1 the highest; mid: the rail that the short bars stop above; hinge: 1 on the right, -1 on the left.
export function strutGate(m, f, u0, u1, o, y0, y1, { mid = y0 + (y1 - y0) * 0.5, n = 10, tip = 0.13, hinge = 1, look = WROUGHT } = {}) {
  if (m.level < 2) return; const near = m.level > 2, bar = (p, q, r) => m.mesh.bar(f.at(...p), f.at(...q), r, look, near ? 6 : 4), head = (u, t) => { const [x, , z] = f.at(u, o, 0); spearhead(m, x, z, t, tip, look); }, H = hinge > 0 ? u1 : u0, L = hinge > 0 ? u0 : u1;
  for (const y of [y0, mid, y1]) m.box(f, u0, u1, o - 0.006, o + 0.006, y - 0.012, y + 0.012, look, { under: true, back: true }); bar([H, o - 0.012, y0 + 0.02], [(u0 + u1) / 2, o - 0.012, mid], 0.009); for (const [u, top] of [[H, y1 + 0.1], [L, y1 + 0.02]]) bar([u, o, y0 - 0.06], [u, o, top], 0.013);
  for (let i = 1; i < n; i++) { const u = u0 + ((u1 - u0) * i) / n, tall = i % 2, top = tall ? y1 + 0.02 : mid + 0.07; bar([u, o, y0], [u, o, top], 0.0075); if (near || tall) head(u, top); }
  if (near) for (let i = 0; i < 8; i++) { const P = (k) => [H - hinge * (0.032 - 0.032 * Math.cos(k * 0.6)), o, y1 + 0.1 + 0.032 * Math.sin(k * 0.6)]; bar(P(i), P(i + 1), 0.011); }
}

const RUSTED = gloss(0x6b3a30, 'brown');
// Low iron posts with turned heads round a grave, one thin rusty rail run through all of them (St Nicholas, Tresco, P285): places [u, o, foot], the rail back to the first where `closed`. high: of a post; at: how high up it the rail goes.
export function graveRails(m, f, places, { high = 0.34, at = 0.58, closed = true, look = WROUGHT, rail = RUSTED } = {}) {
  if (m.level < 2) return; const near = m.level > 2, k = high; for (const [u, o, y] of places) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: near ? 9 : 4, rings: near ? [[0.026, y - 0.05], [0.024, y + 0.04 * k], [0.013, y + 0.12 * k], [0.013, y + 0.42 * k], [0.022, y + 0.47 * k], [0.027, y + 0.56 * k], [0.022, y + 0.66 * k], [0.013, y + 0.7 * k], [0.024, y + 0.79 * k], [0.012, y + 0.88 * k], [0.016, y + 0.93 * k], [0.001, y + k]] : [[0.018, y - 0.05], [0.02, y + 0.8 * k], [0.001, y + k]], ...look }); }
  for (let i = closed ? 0 : 1; i < places.length; i++) { const a = places[(i + places.length - 1) % places.length], b = places[i]; m.mesh.bar(f.at(a[0], a[1], a[2] + at * k), f.at(b[0], b[1], b[2] + at * k), 0.008, rail, near ? 5 : 3); }
}

const GALVANISED = gloss(0x777a73, 'grey', 120);
// A tall galvanised flue up the face of a wall: straight up at u, standing `off` from it, from y0 to `bend`, there a short crank outward past the eave to o = `clear`, then up to y1 under a pale collar; clips to the wall at the heights `clips`.
export function wallFlue(m, f, u, { off = 0.13, y0, bend, clear = 0.32, aside = 0, y1, r = 0.075, clips = [], look = GALVANISED, top = gloss(0xa9aca6, 'grey', 120) }) {
  if (m.level < 1) { m.box(f, u - r, u + r, off - r, clear + r, y0, y1, look); return; }
  const n = m.level > 2 ? 14 : 6, B = (a, b, k, l = look) => m.mesh.bar(f.at(...a), f.at(...b), r * k, l, n), p = [u, off, bend - 0.14], q = [u + aside, clear, bend + 0.14];
  B([u, off, y0], p, 1); B([u, off, bend - 0.18], [(u + q[0]) / 2, (off + clear) / 2, bend], 1.07); B([(u + q[0]) / 2, (off + clear) / 2, bend], [q[0], clear, q[2] + 0.04], 1.07); B([q[0], clear, q[2]], [q[0], clear, y1 - 0.1], 1); B([q[0], clear, y1 - 0.14], [q[0], clear, y1], 0.9, top); B([u, off, y0], [u, off, y0 + 0.09], 1.14);
  if (m.level > 1) for (const y of clips) { B([u, off, y - 0.018], [u, off, y + 0.018], 1.16, top); m.box(f, u + r, u + r + 0.03, 0, off, y - 0.018, y + 0.018, look, { under: true }); }
}

// A rail of thin round bars round a terrace, hoops standing on its top bar here and there (P1691). line: [u, o, foot, head] from post to post; hoops: how far along the longest stretch each ring stands, in metres of u;
// gate: [the stretch that is one, the u where it opens], a stouter bar there.
export function hoopedRail(m, f, line, { look = STEEL, gap = 0.105, hoops = [], gate = null, r = 0.05 } = {}) {
  if (m.level < 1) return; const near = m.level > 2, bar = (p, q, w, n = near ? 6 : 4) => m.mesh.bar(f.at(...p), f.at(...q), w, look, n), on = (i, t) => line[i - 1].map((v, k) => v + (line[i][k] - v) * t);
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / (near ? gap : m.level > 1 ? gap * 2 : 0.6)));
    bar([a[0], a[1], a[3] - 0.1], [b[0], b[1], b[3] - 0.1], 0.014); bar([a[0], a[1], a[2] + 0.06], [b[0], b[1], b[2] + 0.06], 0.014);
    for (let k = 1; k < n; k++) { const p = on(i, k / n); bar([p[0], p[1], p[2] + 0.06], [p[0], p[1], p[3] - 0.1], near ? 0.0075 : 0.011, near ? 5 : 3); }
  }
  for (const [u, o, y, z] of [line[0], ...line.slice(-2)]) bar([u, o, y - 0.3], [u, o, z + 0.03], 0.028); if (gate) { const [i, u] = gate, t = (u - line[i][0]) / (line[i + 1][0] - line[i][0]), p = on(i + 1, t); bar([u, p[1], p[2] - 0.05], [u, p[1], p[3] - 0.08], 0.018); }
  if (near) for (const u of hoops) { const i = line.findIndex((q, k) => k && q[0] >= u); if (i < 1) continue; const p = on(i, (u - line[i - 1][0]) / (line[i][0] - line[i - 1][0])), at = (k) => [u + r * Math.cos((k / 12) * 6.2832), p[1], p[3] - 0.05 + r * Math.sin((k / 12) * 6.2832)]; for (let k = 0; k < 12; k++) bar(at(k), at(k + 1), 0.006, 4); }
}

const PALEWOOD = of('boards', 0xa79c8b);
// A wind screen along a terrace: timber posts under a flat handrail, and clear glass between them shown by its edges and two thin wires, as glass itself can't be seen through here (P1349, P1557). line: [u, o, floor] places; high: of the handrail.
export function terraceRail(m, f, line, { high = 1.1, gap = 1.25, post = 0.09, look = PALEWOOD, wires = 2 } = {}) {
  for (let i = 1; i < line.length; i++) {
    const [g, L] = stretch(f, line[i - 1], line[i]), y0 = line[i - 1][2], y1 = line[i][2], Y = (u) => y0 + ((y1 - y0) * u) / L, n = Math.max(1, Math.round(L / gap));
    m.mesh.bar(g.at(0, 0, y0 + high), g.at(L, 0, y1 + high), m.level > 1 ? 0.045 : 0.07, look, 4); if (m.level < 1) continue;
    for (let j = i > 1 ? 1 : 0; j <= n; j += m.level > 1 ? 1 : 2) { const u = (L * j) / n; m.box(g, u - post / 2, u + post / 2, -post / 2, post / 2, Y(u) - 0.3, Y(u) + high, look, { back: true }); }
    if (m.level > 1) for (let k = 1; k <= wires; k++) { const h = (high * k) / (wires + 1); m.mesh.bar(g.at(0, 0, y0 + h), g.at(L, 0, y1 + h), 0.008, of('render', 0xaeb2b2), 3); }
  }
}

// A gate of galvanised palisade between two stout posts at u0 and u1: a flat bar every `gap`, each cut to a blunt point, on two angle rails (P458). panel: [from, to, foot, head] of a notice board on it, in `board`.
export function palisadeGate(m, f, u0, u1, o, y, { high = 1.35, gap = 0.1, look = gloss(0xa7b0b3, 'grey'), panel = null, board = gloss(0xa9c6d2) } = {}) {
  const near = m.level > 2, box = (...q) => m.box(f, ...q, look, { back: true, under: near }); for (const u of [u0, u1]) box(u - 0.05, u + 0.05, o - 0.05, o + 0.05, y - 0.2, y + high + 0.1);
  if (m.level < 1) return; for (const h of [0.14, high - 0.22]) box(u0 + 0.06, u1 - 0.06, o - 0.05, o - 0.005, y + h, y + h + 0.05); if (panel) m.box(f, panel[0], panel[1], o + 0.01, o + 0.025, y + panel[2], y + panel[3], board, { back: true, under: true }); if (m.level < 2) return;
  for (let u = u0 + 0.1, w = 0.032; u < u1 - 0.08; u += gap) { const t = y + high; for (const s of near ? [1, -1] : [1]) m.flat(f, [[u, o, y + 0.05], [u + w * 2, o, y + 0.05], [u + w * 2, o, t - 0.03], [u + w * 1.3, o, t], [u + w * 0.7, o, t], [u, o, t - 0.03]], [0, s, 0], look); }
}

// A steel gangway laid down a slope, [u, y] of its deck at its two ends: a channel along each side (at o0 and o1), flat treads between them with the light showing through (P458, P128).
export function cleatWalk(m, f, [a, p], [b, q], o0, o1, { deep = 0.2, step = 0.46, look = gloss(0x97a2a6, 'grey'), tread = gloss(0x808b8f, 'grey') } = {}) {
  const y = (u) => p + ((q - p) * (u - a)) / (b - a), lo = Math.min(a, b), hi = Math.max(a, b), slab = (u0, u1, v0, v1, top, low, l) => { const A = [u0, v1], B = [u1, v1]; for (const [v, s] of [[v1, 1], [v0, -1]]) m.flat(f, [[u0, v, y(u0) + low], [u1, v, y(u1) + low], [u1, v, y(u1) + top], [u0, v, y(u0) + top]], [0, s, 0], l); for (const [h, s] of [[top, 1], [low, -1]]) m.flat(f, [[A[0], v0, y(u0) + h], [B[0], v0, y(u1) + h], [B[0], v1, y(u1) + h], [A[0], v1, y(u0) + h]], [0, 0, s], l); };
  if (m.level < 2) { slab(lo, hi, o0, o1, 0.02, -deep, look); return; } for (const v of [o0, o1 - 0.05]) slab(lo, hi, v, v + 0.05, 0.04, -deep, look);
  const wide = m.level > 2 ? 0.24 : 0.3, n = Math.round((hi - lo) / step); for (let i = 0; i < n; i++) { const u = lo + ((i + 0.5) * (hi - lo)) / n, h = y(u); m.box(f, u - wide / 2, u + wide / 2, o0 + 0.05, o1 - 0.05, h - 0.03, h, tread, { back: true, under: true }); }
}

// A thin iron arch over a gateway between two uprights, drawn in straight lengths, with an old four-sided lantern hung under its point and a brace each side (P394): uprights at u0 and u1 from y0 to `shoulder`, the point at `top`, the lantern's head `drop` under it.
export function lanternArch(m, f, { u0, u1, o = 0, y0, shoulder, top, r = 0.017, drop = 0.12, size = 1, look = WROUGHT, glass = gloss(0xa9aba2) }) {
  const c = (u0 + u1) / 2, n = m.level > 2 ? 6 : 4, h = top - shoulder, bar = (a, b, q = r) => m.mesh.bar(f.at(a[0], o, a[1]), f.at(b[0], o, b[1]), q, look, n), half = (c - u0), S = [[0, y0], [0, shoulder], [0.16 * half, shoulder + 0.2 * h], [0.8 * half, top - 0.1 * h], [half, top]]; if (m.level < 1) return;
  for (const s of [-1, 1]) { const P = S.map(([d, y]) => [s < 0 ? u0 + d : u1 - d, y]); for (let i = 1; i < P.length; i++) bar(P[i - 1], P[i]); if (m.level > 1) { bar([c + s * 0.2 * size, top - drop - 0.55 * size], [c + s * half * 0.62, top - 0.28 * h], r * 0.6); } } if (m.level < 2) return;
  const H = top - drop, sq = (w, y) => [[c - w, o - w, y], [c + w, o - w, y], [c + w, o + w, y], [c - w, o + w, y]], ring = (w0, h0, w1, h1, l) => { const A = sq(w0 * size, H - h0 * size), B = sq(w1 * size, H - h1 * size); A.forEach((p, i) => { const j = (i + 1) % 4; m.flat(f, [p, A[j], B[j], B[i]], [(p[0] + A[j][0]) / 2 - c, (p[1] + A[j][1]) / 2 - o, w0 > w1 ? 0.3 : -0.1], l); }); };
  bar([c, top], [c, H - 0.04], r * 0.8); ring(0.2, 0.3, 0.1, 0.13, look); ring(0.1, 0.13, 0.05, 0.02, look); ring(0.12, 0.82, 0.18, 0.3, glass); ring(0.13, 0.86, 0.13, 0.8, look); m.flat(f, sq(0.2 * size, H - 0.3 * size), [0, 0, -1], look); m.flat(f, sq(0.13 * size, H - 0.86 * size), [0, 0, -1], look); for (const a of [-1, 1]) for (const b of [-1, 1]) m.mesh.bar(f.at(c + a * 0.122 * size, o + b * 0.122 * size, H - 0.83 * size), f.at(c + a * 0.183 * size, o + b * 0.183 * size, H - 0.3 * size), 0.011, look, 4);
}

const ZINCED = gloss(0xb4babc, 'grey', 120);
// Galvanised cattle hurdles set end to end along [u, o, foot] places, a hurdle to each stretch: round rails closer together towards the foot, an upright at each end and one in the middle, feet under it (the field at Old Town, P701). high: of the top rail.
export function cattleHurdles(m, f, line, { high = 1.3, rails = 6, look = ZINCED, r = 0.021 } = {}) {
  if (m.level < 1) return; const n = m.level > 2 ? 8 : 4, bar = (a, b, k = r) => m.mesh.bar(f.at(...a), f.at(...b), k, look, n);
  for (let i = 1; i < line.length; i++) {
    const [a, p, y] = line[i - 1], [b, q, z] = line[i], l = Math.hypot(b - a, q - p), at = (t, h) => [a + (b - a) * t, p + (q - p) * t, y + (z - y) * t + h], e = 0.05 / l, N = m.level > 1 ? rails : 3;
    for (let k = 0; k < N; k++) { const h = 0.2 + (high - 0.2) * (k / (N - 1)) ** 1.25; bar(at(e, h), at(1 - e, h), k === N - 1 ? r * 1.15 : r); } for (const t of [e, 0.5, 1 - e]) bar(at(t, t === 0.5 ? 0.2 : 0), at(t, high), r * 1.1);
    if (m.level > 2) for (const t of [e, 1 - e]) { const d = [(-(q - p) / l) * 0.17, ((b - a) / l) * 0.17], [u, o, h] = at(t, 0.02); bar([u - d[0], o - d[1], h], [u + d[0], o + d[1], h]); }
  }
}

// A rail of thin upright bars between two flat ones, in panels from post to post, as steel balustrades round a light well have (the White House on the Garrison, P1126). line: [u, o, y] places, its foot on y; high: to its top; gap: from bar to bar.
export function barRail(m, f, line, { high = 1.0, gap = 0.13, look = { ...PAINTS.black, color: lin(0x8e9394) }, r = 0.008 } = {}) {
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1], b = line[i], P = (t, h) => [0, 1, 2].map((j) => a[j] + (b[j] - a[j]) * t + (j === 2 ? h : 0)), n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / gap)), q = [a[1] - b[1], b[0] - a[0], 0];
    if (m.level < 2) { for (const s of [1, -1]) m.flat(f, [P(0, high - 0.16), P(1, high - 0.16), P(1, high), P(0, high)], q.map((v) => v * s), look); continue; }
    const bar = (A, B, w) => m.mesh.bar(f.at(...A), f.at(...B), w, look, 5); bar(P(0, high), P(1, high), r * 2.2); bar(P(0, 0.09), P(1, 0.09), r * 1.6); for (let k = 0; k <= n; k += m.level > 2 ? 1 : 3) bar(P(k / n, k % n ? 0.09 : -0.1), P(k / n, high), k % n ? r : r * 2.4);
  }
}

const CAST_STAIR = of('concrete', 0x8b8984);
// A straight outside flight cast in concrete between u = a and b, open below, its underside sloping with it: from its foot [o, y] up to its head (the stairs to the deck by Porthcressa, P1072). n: how many steps; thick: of the slab under them; board: what the board up each side is made of, none if left out, `deep` its height.
export function castFlight(m, f, [a, b], [o0, y0], [o1, y1], { n = 13, thick = 0.17, look = CAST_STAIR, board = null, deep = 0.26 } = {}) {
  const at = (k, d = 0) => [o0 + ((o1 - o0) * k) / n, y0 + ((y1 - y0) * k) / n + d], way = Math.sign(o0 - o1), rise = (y1 - y0) / n, slope = (u, v, d, e) => [[u, ...at(0, d)], [u, ...at(n, d)], [v, ...at(n, e)], [v, ...at(0, e)]];
  m.flat(f, slope(a, b, -thick, -thick), [0, -way * 0.6, -1], look); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, slope(u, u, -thick, 0), [s, 0, 0], look);
  if (m.level < 2) m.flat(f, slope(a, b, 0, 0), [0, way * 0.6, 1], look);
  else for (let k = 0; k < n; k++) { const [o, y] = at(k), [p] = at(k + 1); m.flat(f, [[a, o, y], [b, o, y], [b, o, y + rise], [a, o, y + rise]], [0, way, 0], look); m.flat(f, [[a, o, y + rise], [b, o, y + rise], [b, p, y + rise], [a, p, y + rise]], [0, 0, 1], look); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [[u, o, y], [u, o, y + rise], [u, p, y + rise]], [s, 0, 0], look); }
  if (!board) return; for (const u of [a - 0.025, b + 0.025]) { for (const s of [1, -1]) m.flat(f, slope(u + s * 0.025, u + s * 0.025, rise - deep * 0.7, rise + deep * 0.3), [s, 0, 0], board); m.flat(f, slope(u - 0.025, u + 0.025, rise + deep * 0.3, rise + deep * 0.3), [0, way * 0.6, 1], board); m.flat(f, slope(u - 0.025, u + 0.025, rise - deep * 0.7, rise - deep * 0.7), [0, -way * 0.6, -1], board); }
}

const NOSED_RISE = [0x8b8073, 0x7d7367, 0x998d7e, 0x736a60].map((h) => of('concrete', h)), NOSED_TREAD = [0x56606a, 0x4c565f, 0x626b73].map((h) => of('slate', h));
// Garden steps of rubble under treads of slate whose edges stand out over each riser (Racket Town, P1282): n of them between u = a and b, down from the tread at o, y outward.
export function slateSteps(m, f, a, b, o, y, n, rise, going, { lip = 0.035, thick = 0.035, seed = 1 } = {}) {
  for (let i = 0; i < n; i++) { const p = o + i * going, q = p + going, h = y - i * rise; if (m.level < 2) { m.box(f, a, b, p, q, h - rise - 0.5, h, NOSED_TREAD[0]); continue; }
    const cut = m.level > 2 ? [a, a + (b - a) * (0.3 + 0.15 * chance(seed + i)), a + (b - a) * (0.62 + 0.15 * chance(seed + i * 3.1)), b] : [a, b]; for (let j = 1; j < cut.length; j++) m.box(f, cut[j - 1] + 0.003, cut[j] - 0.003, p - 0.05, q + lip + 0.012 * chance(i * 7 + j), h - thick, h, NOSED_TREAD[(i + j) % 3], { under: true, back: true });
    const k = m.level > 2 ? 5 : 1; for (let j = 0; j < k; j++) { const e = (v) => a + ((b - a) * (v + (v > 0 && v < k ? 0.4 * (chance(seed + i * 5 + v) - 0.5) : 0))) / k; m.box(f, e(j) + 0.004, e(j + 1) - 0.004, p, q - 0.012 * chance(i + j * 3.3), h - rise - 0.3, h - thick, NOSED_RISE[(i * 3 + j) % 4]); } }
}

// Broad steps of slate laid on courses of squared granite, as new terraces have (the Island Hall, St Agnes): n treads between u = a and b, from y1 at o1 down to the ground y0 at o0, each tread's slate a finger over the stones under it. ends: a great block of granite closing each step at its left and right, its width, 0 for none.
export function slateTreads(m, f, [a, b], [o1, y1], [o0, y0], n, { slate = [0x50565b, 0x5a6064, 0x474d52, 0x63686b], stone = [0xb5a892, 0xa69a86, 0xc2b5a0, 0x9c917f, 0xb9a488], ends = [0, 0], seed = 1 } = {}) {
  const d = (o0 - o1) / n, h = (y1 - y0) / n, s = Math.sign(d); for (let i = 0; i < n; i++) { const p = o1 + d * i, q = p + d, y = y1 - h * i, lo = Math.min(p, q), hi = Math.max(p, q), back = s > 0 ? lo - 0.3 : lo, front = s > 0 ? hi : hi + 0.3, face = s > 0 ? hi : lo, look = (k, list) => of('concrete', list[Math.floor(chance(seed + i * 7.3 + k * 3.1) * list.length)]);
    m.box(f, a, b, back, front, y0 - 0.5, y - 0.035, of('concrete', stone[1]), { back: true }); if (m.level < 2) { m.box(f, a, b, back, front, y - 0.035, y, of('slate', slate[0]), { back: true }); continue; }
    for (let u = a, k = 0; u < b - 0.02; k++) { const w = Math.min(b - u, 0.45 + 0.4 * chance(seed + i * 3.7 + k)), e = b - u - w < 0.2 ? b : u + w; m.box(f, u + 0.003, e - 0.003, lo - 0.02, hi + 0.02, y - 0.035, y, look(k, slate), { back: true, under: true }); u = e; }
    if (m.level > 2) for (let u = a + 0.01, k = 0; u < b - 0.05; k++) { const w = Math.min(b - u, 0.35 + 0.5 * chance(seed + i * 5.1 + k * 1.9)), e = b - u - w < 0.15 ? b - 0.01 : u + w, g = s > 0 ? [face - 0.05, face + 0.012] : [face - 0.012, face + 0.05]; m.box(f, u + 0.008, e - 0.008, ...g, y - h + 0.005, y - 0.04, look(k + 40, stone), { back: true }); u = e; }
    for (const [w, l, r] of [[ends[0], a - ends[0], a], [ends[1], b, b + ends[1]]]) if (w) m.box(f, l, r, lo - 0.03, hi + 0.05, y0 - 0.4, y + 0.01, look(w, stone), { back: true }); }
}

const MAST_STEEL = gloss(0xa3a8ab, 'grey', 170), MAST_GRATING = of('concrete', 0x6a6c6b);
// The place of a lattice tower's leg `i` at height y: profile gives [height, how far its legs stand from its middle], lowest first; turn: the way to the first leg, in radians from east towards south.
export const towerLeg = ({ at: [x, z], turn, profile }, i, y) => { let k = 1; while (k < profile.length - 1 && y > profile[k][0]) k++; const [[a, p], [b, q]] = [profile[k - 1], profile[k]], d = p + ((q - p) * (y - a)) / (b - a), t = turn + (i * Math.PI) / 2; return [x + d * Math.cos(t), y, z + d * Math.sin(t)]; };
// A tall lattice tower on four legs whose sides narrow in stages (the transmitter on Halangy Down, P413, P1608): a level bar on every side at each of `levels` and two crossed between them, drawn at every detail level. r: of its legs; brace: of its bars; halves: below this height the crossed bars are stiffened again at their middles.
export function latticeTower(m, T, levels, { r = 0.12, brace = 0.05, look = MAST_STEEL, halves = -Infinity } = {}) {
  const mesh = m.mesh, near = m.level > 2, fine = m.level > 1, ys = [T.profile[0][0], ...levels], n = near ? 8 : fine ? 5 : 3, P = (i, y) => towerLeg(T, i, y), mid = (p, q) => p.map((v, k) => (v + q[k]) / 2);
  for (let i = 0; i < 4; i++) {
    for (let k = 1; k < T.profile.length; k++) mesh.bar(P(i, T.profile[k - 1][0]), P(i, T.profile[k][0]), r * (1 - (0.45 * (k - 1)) / T.profile.length), look, near ? 8 : 4);
    for (let k = 1; k < ys.length; k++) { const a = P(i, ys[k - 1]), b = P(i + 1, ys[k - 1]), c = P(i + 1, ys[k]), d = P(i, ys[k]); mesh.bar(a, c, brace, look, n); mesh.bar(b, d, brace, look, n); mesh.bar(d, c, brace, look, n); if (fine && ys[k] <= halves) { const e = (ys[k] + ys[k - 1]) / 2; mesh.bar(P(i, e), P(i + 1, e), brace * 0.7, look, n); mesh.bar(mid(a, b), mid(a, d), brace * 0.7, look, n); mesh.bar(mid(a, b), mid(b, c), brace * 0.7, look, n); } }
  }
}
// A walkway round or inside a lattice tower at height y: a square of grating with its corners d from the middle and a square hole `hole` from it, a deep edge, and a rail of tube if `rail` is its height.
export function towerWalk(m, { at: [x, z], turn }, y, d, hole, { rail = 1.05, deep = 0.28, look = MAST_STEEL, floor = MAST_GRATING } = {}) {
  const C = (i, k, h) => { const t = turn + (i * Math.PI) / 2; return [x + k * Math.cos(t), h, z + k * Math.sin(t)]; }, both = (q, l) => { m.mesh.poly(q, l); m.mesh.poly([...q].reverse(), l); }, whole = { ...floor, whole: true };
  for (let i = 0; i < 4; i++) { both([C(i, d, y), C(i + 1, d, y), C(i + 1, hole, y), C(i, hole, y)], whole); both([C(i, d, y - deep), C(i + 1, d, y - deep), C(i + 1, d, y + 0.02), C(i, d, y + 0.02)], whole); if (m.level < 2) continue;
    if (rail) { const a = C(i, d, y), b = C(i + 1, d, y), n = Math.max(2, Math.round((d * 1.414) / 1.3)), P = (t, h) => [a[0] + (b[0] - a[0]) * t, y + h, a[2] + (b[2] - a[2]) * t]; for (const h of [rail, rail / 2]) m.mesh.bar(P(0, h), P(1, h), 0.024, look, 5); for (let k = 0; k < n; k++) m.mesh.bar(P(k / n, 0), P(k / n, rail), 0.024, look, 5); } }
}
// A flat white panel aerial on a pole, as telephone masts carry: its middle, the way [x, z] it looks, its height; back: how far behind it the steel it is clamped to stands.
export function panelAerial(m, [x, y, z], [nx, nz], high, { wide = 0.28, deep = 0.14, back = 0.7, look = gloss(0xe6e8e7), iron = MAST_STEEL } = {}) {
  const l = Math.hypot(nx, nz), f = new Frame(x, z, nz / l, -nx / l); m.box(f, -wide / 2, wide / 2, -deep / 2, deep / 2, y - high / 2, y + high / 2, look, { back: true, under: true }); if (m.level < 2) return;
  m.mesh.bar(f.at(0, -deep / 2 - 0.08, y - high * 0.62), f.at(0, -deep / 2 - 0.08, y + high * 0.62), 0.035, iron, 6); for (const h of [-0.35, 0.35]) m.mesh.bar(f.at(0, -deep / 2, y + h * high), f.at(0, -back, y + h * high), 0.03, iron, 5);
}
// A round dish on a mast or a post with a white rim and its feed on an arm: its middle, the way it looks [x, y, z], its half width.
export function feedDish(m, c, n, r, { look = gloss(0xdfe2e2), iron = MAST_STEEL } = {}) {
  const l = Math.hypot(...n), d = n.map((v) => v / l), k = Math.hypot(d[0], d[2]) || 1, e = [-d[2] / k, 0, d[0] / k], g = [d[1] * e[2] - d[2] * e[1], d[2] * e[0] - d[0] * e[2], d[0] * e[1] - d[1] * e[0]], N = m.level > 2 ? 28 : 12, R = m.level > 2 ? 5 : 2, P = (q, t, h) => [0, 1, 2].map((i) => c[i] + (e[i] * Math.cos(t) + g[i] * Math.sin(t)) * q + d[i] * h), bowl = (q) => (0.32 * q * q) / r - 0.16 * r;
  for (let j = 0; j < R; j++) for (let i = 0; i < N; i++) { const a = (i / N) * 6.28319, b = ((i + 1) / N) * 6.28319, p = (r * j) / R, q = (r * (j + 1)) / R, s = [...(j ? [P(p, a, bowl(p))] : [P(0, 0, bowl(0))]), P(q, a, bowl(q)), P(q, b, bowl(q)), ...(j ? [P(p, b, bowl(p))] : [])]; m.mesh.poly(s, look); m.mesh.poly([...s].reverse(), look); }
  if (m.level < 2) return; const feed = P(r * 0.15, -1.5708, r * 0.85); for (const t of [-1.5708, 0.6, 2.54]) m.mesh.bar(P(r * 0.97, t, bowl(r)), feed, 0.014, iron, 5); m.mesh.bar(feed, feed.map((v, i) => v - d[i] * 0.16), 0.045, iron, 7);
}
// A ladder of cables up a mast: two dark side rails with pale cables packed between them and rungs behind. at: y => the place of its middle; ys: the heights where it bends, lowest first; face: the way [x, z] it looks; wide: between its rails.
export function cableLadder(m, at, ys, [nx, nz], wide, { look = gloss(0x77736a, 'cream', 200), rail = gloss(0x33373a, 'black'), seed = 1 } = {}) {
  const near = m.level > 2, P = (y, u, o = 0) => { const [x, , z] = at(y); return [x + nz * u + nx * o, y, z - nx * u + nz * o]; }, n = near ? Math.round(wide / 0.085) : 1;
  for (let i = 1; i < ys.length; i++) { const [a, b] = [ys[i - 1], ys[i]]; for (const s of [-1, 1]) m.mesh.bar(P(a, (s * wide) / 2), P(b, (s * wide) / 2), 0.065, rail, 4);
    if (near) for (let k = 0; k < n; k++) { const u = ((k + 0.5) / n - 0.5) * (wide - 0.08); if (chance(seed * 13 + k) > 0.3) m.mesh.bar(P(a, u), P(b, u), 0.026 + 0.012 * chance(seed + k * 7), look, 5); } else { const q = [P(a, -wide / 2 + 0.05), P(a, wide / 2 - 0.05), P(b, wide / 2 - 0.05), P(b, -wide / 2 + 0.05)]; m.mesh.poly(q, { ...look, whole: true }); m.mesh.poly([...q].reverse(), { ...look, whole: true }); }
    if (near) for (let y = a; y < b; y += 1.2) m.mesh.bar(P(y, -wide / 2, -0.05), P(y, wide / 2, -0.05), 0.03, rail, 4); }
}
// A dish behind a flat round cover, as radio links on masts have: a short drum closed at both ends (Halangy Down, P413). c: its middle; n: the way [x, y, z] it looks; r: its half width; deep: from back to cover.
export function drumDish(m, c, n, r, deep = 0.35, look = gloss(0xe2e4e3)) {
  const l = Math.hypot(...n), d = n.map((v) => v / l), k = Math.hypot(d[0], d[2]) || 1, e = [-d[2] / k, 0, d[0] / k], g = [d[1] * e[2] - d[2] * e[1], d[2] * e[0] - d[0] * e[2], d[0] * e[1] - d[1] * e[0]], N = m.level > 2 ? 20 : m.level > 1 ? 12 : 8, at = (h) => c.map((v, i) => v + d[i] * h);
  m.mesh.bar(at(-deep / 2), at(deep / 2), r, { ...look, whole: true }, N); for (const s of [-1, 1]) { const q = Array.from({ length: N }, (_, i) => { const t = (i / N) * 6.28319; return at((s * deep) / 2).map((v, j) => v + r * 0.985 * (e[j] * Math.cos(t) + g[j] * Math.sin(t))); }); m.mesh.poly(q, { ...look, whole: true }); m.mesh.poly([...q].reverse(), { ...look, whole: true }); }
}

const COLUMN_STONE = of('concrete', 0x77736a);
// A slim round iron column at [u, o] from the floor at y0 to y1, a moulded ring at its head and foot in a paler paint, standing on a low round block of stone (the quay at Hugh Town, P717). r: its radius.
export function castColumn(m, f, u, o, y0, y1, { r = 0.07, look = gloss(0x6f93cf, 'blue'), pale = gloss(0xb3c3e4, 'blue'), stone = COLUMN_STONE, block: high = 0.15 } = {}) {
  const [x, , z] = f.at(u, o, 0), fine = m.level > 1, near = m.level > 2; if (!fine) { const w = m.level > 0.5 ? r : r * 1.3; m.box(f, u - w, u + w, o - w, o + w, y0, y1, { ...look, whole: true }, { back: true }); return; }
  const sides = near ? 20 : 8, turn = (k, rings, paint) => m.mesh.lathe({ x, z, sides, rings: rings.map(([q, y]) => [r * q, y]), ...paint }), b = y0 + high;
  turn(1, [[1.62, y0 - 0.05], [1.62, b - 0.01], [1.56, b], [0.01, b]], stone); turn(1, [[1, b + 0.1], [1, y1 - 0.08]], look);
  if (near) { turn(1, [[1.5, b], [1.56, b + 0.02], [1.5, b + 0.042], [1.2, b + 0.062], [1.12, b + 0.08], [1.3, b + 0.088], [1.34, b + 0.103], [1.28, b + 0.118], [1, b + 0.122]], pale); turn(1, [[1, y1 - 0.115], [1.2, y1 - 0.108], [1.22, y1 - 0.092], [1.1, y1 - 0.08], [1.14, y1 - 0.06], [1.42, y1 - 0.035], [1.46, y1]], pale); } else { turn(1, [[1.5, b], [1.3, b + 0.12]], pale); turn(1, [[1.1, y1 - 0.11], [1.44, y1]], pale); }
}

// A cast iron bracket under a ceiling at y1, flat against a wall at o: two arms, a ring cut in scallops in the corner between them, and a curled strut to the end of each arm (P717). out: how far it stands out and hangs down.
export function scallopBracket(m, f, u, o, y1, { out = 0.38, thick = 0.022, look = gloss(0x232733, 'black', 150) } = {}) {
  if (m.level < 2) return; const t = thick / 2, S = (a, b) => f.at(u, o + a * out, y1 - b * out), bar = (a, b, r = t) => m.mesh.bar(S(...a), S(...b), r, look, m.level > 2 ? 5 : 3);
  m.box(f, u - t * 1.3, u + t * 1.3, o, o + out, y1 - 0.025, y1, look, { under: true, back: true }); m.box(f, u - t * 1.3, u + t * 1.3, o, o + 0.025, y1 - out * 1.08, y1, look, { under: true, back: true });
  const c = [0.36, 0.34], R = 0.27, n = m.level > 2 ? 32 : 10, at = (i) => { const a = (i / n) * 6.2832, q = R - 0.055 * Math.abs(Math.sin(a * 4)); return [c[0] + q * Math.cos(a), c[1] + q * Math.sin(a)]; }; for (let i = 0; i < n; i++) bar(at(i), at(i + 1), t * 1.25);
  for (const flip of [false, true]) { const P = [[0.93, 0.05], [0.8, 0.13], [0.74, 0.24], [0.64, 0.33], [0.58, 0.44]].map(([a, b]) => (flip ? [b, a] : [a, b])); for (let i = 1; i < P.length; i++) bar(P[i - 1], P[i]); }
}

const TURBINE_WHITE = gloss(0xeff0ee);
// A small house's wind turbine: a slim mast at [u, o] from y0 up to its hub at y, a long pod, a tail fin and three tapered blades (Little Arthur, St Martin's, P801). r: how long a blade is; turn: which way the rotor looks, 0 out along o, in radians; spin: how far round the blades stand.
export function windTurbine(m, f, u, o, y0, y, { r = 0.6, turn = 0, spin = 0.35, mast = 0.04, look = TURBINE_WHITE } = {}) {
  const c = Math.cos(turn), s = Math.sin(turn), P = (along, side, up) => f.at(u + along * s + side * c, o + along * c - side * s, y + up), n = m.level > 2 ? 10 : 5, L = { ...look, whole: true };
  m.mesh.bar(f.at(u, o, y0), f.at(u, o, y - 0.05), mast, L, n);
  m.mesh.bar(P(-0.28, 0, 0), P(0.2, 0, 0), 0.075, L, n); m.mesh.bar(P(0.2, 0, 0), P(0.3, 0, 0), 0.045, L, n); m.mesh.bar(P(-0.28, 0, 0), P(-0.62, 0, 0.02), 0.018, L, 4);
  const fin = [[-0.5, 0.02], [-0.82, 0.2], [-0.86, -0.1]]; for (const k of [1, -1]) m.mesh.poly((k > 0 ? fin : [...fin].reverse()).map(([a, b]) => P(a, 0, b)), { ...L });
  for (let i = 0; i < 3; i++) { const a = spin + i * 2.0944, q = [Math.sin(a), Math.cos(a)], w = [q[1], -q[0]], at = (d, e) => P(0.24, q[0] * d + w[0] * e, q[1] * d + w[1] * e), blade = [at(0.03, -0.03), at(r * 0.25, -0.065), at(r, -0.018), at(r, 0.018), at(0.03, 0.03)]; m.mesh.poly(blade, L); m.mesh.poly([...blade].reverse(), L); }
}
