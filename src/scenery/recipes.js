// Finishes proved on a small patch first, for any building: granite walls and their pointing, a pantiled roof with its lichen, old wood. docs/kit/recipes.md shows each and says when to use which;
// tools/kit/samples.js draws them (/tools/kit/sheet.html?sample=NAME). New ones go here, with a sample. All sizes are metres, in a Frame: u along the wall, o out of it, y up. No three.js.
import { ashlar, block, chance, packed, timber } from './kit.js';
import { lin } from './looks.js';
import { LAYER } from './textures.js';

const tones = (list) => list.map(lin), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const wave = (u, v, s) => 0.5 + 0.25 * Math.sin(u * 1.9 + s) * Math.cos(v * 1.3 - s * 2) + 0.25 * Math.sin(u * 0.7 - v * 1.1 + s * 3); // slow patches, 0 to 1

const speck = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, h = (p, q) => chance(p * 1.37 + q * 7.91 + s * 3.3), e = a * a * (3 - 2 * a), g = b * b * (3 - 2 * b); return (h(i, j) * (1 - e) + h(i + 1, j) * e) * (1 - g) + (h(i, j + 1) * (1 - e) + h(i + 1, j + 1) * e) * g; };

// How much lichen, 0 to 1, a place on a slope has: u along it, v down it from the ridge, both in metres. Most along the ridge and in patches; more at one end where the wind or the damp brings it.
export const lichen = ({ ridge = 0.8, all = 0.12, left = 0, right = 0, long = 10, seed = 1 } = {}) => (u, v) => Math.min(1, all * 2 * wave(u, v, seed) + ridge * Math.exp(-((v / 0.45) ** 2)) + left * Math.exp(-((u / 0.9) ** 2)) + right * Math.exp(-(((long - u) / 0.9) ** 2)));

// A slope of pantiles from its top [o, y] to its foot [o, y], u0 to u1: a flat pan and a round roll to each tile, `wide` along and `gauge` down, every one lying its own way, with lichen where `grown` says.
// clay, growth: colours (hex). under: what shows beneath the tiles and at the slope's edges. From further off it is a flat slope in squares of colour, so that the lichen still tells.
export function pantiles(m, f, { u0, u1, top, foot, wide = 0.3, gauge = 0.34, clay = [0x73442e, 0x6a3d2a, 0x7b4933, 0x623929], growth = [0x9b6728, 0x8f5c28, 0xa3702e, 0x7e5a33], grown = lichen(), under = 0x2b221d, thick = 0.05, seed = 1 }) {
  const [oa, ya] = top, [ob, yb] = foot, run = Math.hypot(ob - oa, yb - ya), away = Math.sign(ob - oa) || 1, n = [0, ((ya - yb) / run) * away, Math.abs(ob - oa) / run], at = (u, v, h) => [u, oa + ((ob - oa) * v) / run + n[1] * h, ya + ((yb - ya) * v) / run + n[2] * h];
  const CLAY = tones(clay), GREEN = tones(growth), DARK = { layer: LAYER.render, color: lin(under) }, near = m.level > 2, mean = (list) => [0, 1, 2].map((i) => list.reduce((t, c) => t + c[i], 0) / list.length), base = mean(CLAY), over = mean(GREEN), H = near ? 0 : thick;
  if (near) m.flat(f, [at(u0, 0, H), at(u1, 0, H), at(u1, run, H), at(u0, run, H)], n, DARK);
  else if (m.level < 2) m.flat(f, [at(u0, 0, H), at(u1, 0, H), at(u1, run, H), at(u0, run, H)], n, { layer: LAYER.pantile, color: mix(base, over, 0.25), whole: true });
  else { // the top strip narrow, as the lichen of the ridge is
    const across = Math.max(1, Math.round((u1 - u0) / 0.6)), rows = [0, 0.3, 0.75]; for (let v = 1.4; v < run - 0.3; v += 0.65) rows.push(v); rows.push(run);
    const paint = (u, v) => mix(base, over, Math.min(1, grown(u - u0, v) * 1.1)).map((c) => c * 1.25); for (let j = 1; j < rows.length; j++) for (let i = 0; i < across; i++) { const a = u0 + ((u1 - u0) * i) / across, b = u0 + ((u1 - u0) * (i + 1)) / across, p = rows[j - 1], q = rows[j], key = new Map([[a, p], [b, p], [b, q], [a, q]].map(([u, v]) => [f.at(...at(u, v, H)).join(), paint(u, v)])); m.flat(f, [at(a, p, H), at(b, p, H), at(b, q, H), at(a, q, H)], n, { layer: LAYER.pantile, color: (w) => key.get(w.join()) }); }
  }
  // the underside and the edges
  m.flat(f, [at(u0, 0, -0.05), at(u1, 0, -0.05), at(u1, run, -0.05), at(u0, run, -0.05)], n.map((v) => -v), DARK); m.flat(f, [at(u0, run, -0.05), at(u1, run, -0.05), at(u1, run, H), at(u0, run, H)], [0, away, 0], DARK);
  for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(f, [at(u, 0, -0.05), at(u, run, -0.05), at(u, run, H), at(u, 0, H)], [s, 0, 0], DARK);
  if (!near) return;
  const cols = Math.max(1, Math.round((u1 - u0) / wide)), rows = Math.max(1, Math.round(run / gauge)), W = (u1 - u0) / cols, G = run / rows, P = [[0, 0.03], [0.1, 0.012], [0.5, 0.008], [0.62, 0.022], [0.74, 0.046], [0.88, 0.05], [1, 0.032]];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const s = seed + i * 7.13 + j * 31.7, x0 = u0 + W * i, v0 = G * j, v1 = G * (j + 1) + 0.025 + 0.01 * chance(s + 2), body = mix(mix(CLAY[0], CLAY[Math.floor(chance(s) * CLAY.length)], 0.6), lin(under), 0.1 * chance(s + 3)), skin = GREEN[Math.floor(chance(s + 4) * GREEN.length)], tilt = 0.004 * (chance(s + 5) - 0.5);
    // lichen runs on from tile to tile in small patches, thickest on the rolls and the lower edges; the pans keep the dirt
    const color = (k, low) => { const u = W * (i + P[k][0]), v = G * (j + low), t = grown(u, v), q = 0.65 * speck(u * 5.3, v * 4.1, seed) + 0.35 * chance(s * 1.7 + k * 3.1 + low * 11.3), much = Math.min(0.95, Math.max(0, (t * 1.3 + 0.25 - q) * 2.2)) * (k > 2 ? 1 : 0.7) * (0.75 + 0.25 * low); return mix(body, skin, much).map((c) => c * (0.9 + 0.12 * chance(s + k + low * 5)) * (low ? 1.02 : 0.95) * (k > 2 && k < 6 ? 1.14 : 0.6)); };
    for (let k = 1; k < P.length; k++) {
      const [a, p] = P[k - 1], [b, q] = P[k], xa = x0 + a * W, xb = x0 + b * W, pts = [at(xa, v0, p + 0.002), at(xb, v0, q + 0.002), at(xb, v1, q + 0.014 + tilt), at(xa, v1, p + 0.014 + tilt)], tint = new Map(pts.map((z, c) => [f.at(...z).join(), color(k - (c === 0 || c === 3 ? 1 : 0), c > 1 ? 1 : 0)])), lean = (p - q) / (xb - xa);
      m.flat(f, pts, [lean, n[1], n[2]], { layer: LAYER.concrete, color: (w) => tint.get(w.join()) }); m.flat(f, [at(xa, v1, p + 0.004), at(xb, v1, q + 0.004), at(xb, v1, q + 0.014 + tilt), at(xa, v1, p + 0.014 + tilt)], [0, away, 0], { layer: LAYER.concrete, color: body.map((c) => c * 0.75) });
    }
  }
}

// A slope of slates from its top [o, y] to its foot [o, y], every slate laid by itself: `gauge` of each shows, `wide` along, each with its own shade and a dark butt edge, with lichen where `grown` says (the church, St Agnes, P1091).
// left, right: v => u, the slope's two sides, v metres down it, so that a hip or a pyramid narrows upward. slate, growth: colours (hex). From further off squares of colour, then one flat slope.
export function slated(m, f, { left, right, top, foot, wide = 0.28, gauge = 0.2, slate = [0x5c5a55, 0x65625b, 0x545350, 0x6c675d], growth = [0x8a7434, 0x95803c, 0x7c6a38, 0xa08a48], grown = lichen(), thick = 0.03, vary = 0.32, seed = 1, backed = true, mid = [0.7, 0.55] }) { // mid: the squares a great roof is drawn in from the middle distance, across and down. vary: how far one slate's shade lies from the next, all told; backed: false for a roof that bends with its frame: the one dark sheet under all the slates would be straight
  const [oa, ya] = top, [ob, yb] = foot, run = Math.hypot(ob - oa, yb - ya), away = Math.sign(ob - oa) || 1, n = [0, ((ya - yb) / run) * away, Math.abs(ob - oa) / run], at = (u, v, h) => [u, oa + ((ob - oa) * v) / run + n[1] * h, ya + ((yb - ya) * v) / run + n[2] * h];
  const S = tones(slate), G = tones(growth), mean = (l) => [0, 1, 2].map((i) => l.reduce((t, c) => t + c[i], 0) / l.length), base = mean(S), over = mean(G), look = (color) => ({ layer: LAYER.concrete, color });
  const quad = (a, b, c, d, v, w, h, k, l) => m.flat(f, [at(a, v, h), at(b, v, h), at(c, w, k), ...(d < c - 1e-4 ? [at(d, w, k)] : [])], n, l);
  if (m.level < 2) { const p = [at(left(0), 0, thick), at(right(0), 0, thick), at(right(run), run, thick), at(left(run), run, thick)]; m.flat(f, Math.abs(right(0) - left(0)) < 1e-3 ? p.slice(1) : p, n, { layer: LAYER.slate, color: mix(base, over, Math.min(0.8, grown(1, run / 2))), whole: true }); return; }
  const near = m.level > 2, rows = Math.max(1, Math.round(run / (near ? gauge : mid[1]))), G2 = run / rows, W = near ? wide : mid[0];
  for (let j = 0; j < rows; j++) {
    const v = j * G2, w = v + G2, l0 = left(v), r0 = right(v), l1 = left(w), r1 = right(w), c = Math.max(1, Math.round((r1 - l1) / W)), step = (r1 - l1) / c, shift = near && j % 2 ? step / 2 : 0, cuts = [l1]; for (let i = shift ? 0 : 1; i <= c; i++) { const u = l1 + step * i + shift; if (u > l1 + 0.02 && u < r1 - 0.02) cuts.push(u); } cuts.push(r1);
    for (let i = 1; i < cuts.length; i++) {
      const a = cuts[i - 1], b = cuts[i], s = seed + j * 37.3 + i * 5.1, u = (a + b) / 2 - left(run), g = grown(u, (v + w) / 2), k = near ? Math.max(0, Math.min(1, g * (0.65 + 0.6 * chance(s)) + 0.35 * (g > 0.12 ? speck(u * 3, v * 3, seed) - 0.5 : 0))) : g, tone = near ? 1 - vary / 2 + vary * chance(s + 2) : 1, color = mix(near ? S[Math.floor(chance(s + 1) * S.length)] : base, near ? G[Math.floor(chance(s + 3) * G.length)] : over, k).map((x) => Math.min(255, x * tone));
      const up = (x) => Math.min(r0, Math.max(l0, x)), h = near ? thick + 0.006 * chance(s + 4) : thick, e = near ? 0.003 : 0, p = up(a + e), q = up(b - e); if (b - a < 0.01) continue;
      const pts = [at(p, v, near ? thick * 0.35 : h), ...(q > p + 1e-3 ? [at(q, v, near ? thick * 0.35 : h)] : []), at(b - e, w, h), at(a + e, w, h)]; m.flat(f, pts, n, look(color));
      if (near) m.flat(f, [at(a + e, w, h), at(b - e, w, h), at(b - e, w, 0), at(a + e, w, 0)], [0, away * n[2], -Math.abs(n[1])], look(color.map((x) => x * 0.6)));
    }
  }
  if (backed && (near || Math.abs(left(run) - left(0)) > 0.3 || Math.abs(right(run) - right(0)) > 0.3)) quad(left(0), right(0), right(run), left(run), 0, run, 0.002, 0.002, look(near ? base.map((x) => x * 0.35) : mix(base, over, 0.3))); // further off it fills the steps the courses leave along a valley
}

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) });
// What stands between the stones: tan lime (most old walls), brown and washed out, pale and new, dark where the joints are deep and dry.
export const POINTING = { tan: of('concrete', 0x8f806a), brown: of('concrete', 0x75664f), pale: of('concrete', 0xb5a88f), dark: of('concrete', 0x5d554d) };
// Granite walls. `wall` is as in Maker.wall; more: what this house has different, `tones` before all, read off its photograph.
export const GRANITE = {
  // courses that wander, stones of every size with their corners off: ordinary old cottages (New Grimsby, P1260)
  coursed: { tones: tones([0x91806c, 0x86765f, 0xa08f79, 0x796a59, 0x957d63, 0x8b8174, 0xa99b87, 0x80746a, 0x6f6356]), look: of('coursed', 0x93816a), mortar: POINTING.tan, high: [0.15, 0.29], long: [0.17, 0.52], rag: 0.034, joint: 0.005, vary: 0.2, swell: 0.016, split: 0.6 },
  // cut blocks, true courses and hairline joints: Victorian villas and fronts (Altamira, P1514)
  squared: { tones: tones([0x9c8f7d, 0x918470, 0xa79a86, 0x887b69, 0x9f8f78]), look: of('squared', 0xb5a68f), mortar: POINTING.brown, high: [0.25, 0.27], long: [0.28, 0.56], joint: 0.007, rag: 0.012, vary: 0.13, swell: 0.012 },
  // no courses at all, each stone its own shape and fitted to the next: barns, the oldest cottages (Ashvale Farm, P980). Dear: only for walls looked at from near
  packed: { tones: tones([0x979081, 0xaaa395, 0x898174, 0xa3967c, 0x7f7668, 0xb5ae9d]), look: of('rubble', 0xb3a58e), mortar: POINTING.tan, size: [0.44, 0.25], big: 0.13, grain: 0.05, vary: 0.34, joint: 0.015, swell: 0.042, round: 0.38, stain: { color: lin(0xa08a62), much: 0.3 }, lichen: { color: lin(0xc6c4b8), much: 0.12 } },
};
export function granite(m, f, wall, kind = 'coursed', more = {}) {
  const how = { ...GRANITE[kind], ...more }; if (kind !== 'packed') ashlar(m, f, wall, how); else if (m.level > 2) packed(m, f, wall, how); else m.wall(f, { ...wall, look: how.look });
}
// Wood long out of doors: teak and oak gone silver, brown boards that keep some oil, tarred boards worn at the edges.
export const OLD_WOOD = { silver: [0xa9a192, 0x9b9384, 0xb4ac9c, 0x8f877a], brown: [0x7d6652, 0x6f5946, 0x8b735c, 0x66503f], tarred: [0x3b3632, 0x443e39, 0x332f2c, 0x4d463f] };
// Old boards over a wall from u0 to u1, y0 to y1, standing o out from it: way 'y' upright, 'u' level. No two alike: each has its own shade, lies a little forward or back, leans, and ends where it likes at the foot. nails: rust marks on two rails.
export function oldBoards(m, f, { u0, u1, o = 0, y0, y1, way = 'y', wide = 0.15, gap = 0.007, thick = 0.022, wood = OLD_WOOD.silver, loose = 1, nails = true, seed = 1 }) {
  const up = way === 'y', a0 = up ? u0 : y0, a1 = up ? u1 : y1, n = Math.max(1, Math.round((a1 - a0) / wide)), W = (a1 - a0) / n;
  if (m.level < 2) { m.box(f, u0, u1, o, o + thick, y0, y1, timber(f, wood[0], way)); return; }
  if (m.level > 2) m.box(f, u0 + 0.01, u1 - 0.01, o, o + 0.004, y0 + 0.03, y1 - 0.01, of('concrete', 0x24211e)); // what is dark behind the gaps
  for (let i = 0; i < n; i++) {
    const r = (k) => chance(seed + i * 3.7 + k * 11.3), hex = wood[Math.floor(r(1) * wood.length)], dim = 0.86 + 0.24 * r(2), look = timber(f, hex, way, i * 0.37 + seed), from = a0 + W * i + gap / 2, to = a0 + W * (i + 1) - gap / 2, end = up ? 0.025 * r(3) * loose : 0, fwd = 0.004 + 0.007 * r(4) * loose, lean = 0.006 * (r(5) - 0.5) * loose; look.color = look.color.map((c) => c * dim);
    if (m.level < 3) { m.box(f, ...(up ? [from, to, o, o + thick, y0, y1] : [u0, u1, o, o + thick, from, to]), look); continue; }
    const bent = ([u, p, y]) => { const t = up ? (y - y0) / (y1 - y0) : (u - u0) / (u1 - u0), side = up ? (u - from) / (to - from) - 0.5 : (y - from) / (to - from) - 0.5; return [u + (up ? lean * t : 0), p + side * 0.007 * (r(6) - 0.5) * 2 * loose, y + (up ? 0 : lean * t)]; };
    block(m, f, ...(up ? [from, to, o + fwd, o + fwd + thick, y0 + end, y1] : [u0, u1, o + fwd, o + fwd + thick, from, to]), look, { c: 0.003, way: bent });
    if (nails) for (const t of up ? [y0 + (y1 - y0) * 0.16, y0 + (y1 - y0) * 0.84] : [u0 + 0.12, u1 - 0.12]) for (const q of [0.25, 0.75]) { const at = from + (to - from) * q, [u, y] = up ? [at + lean * 0.5, t] : [t, at], e = 0.0045, z = o + fwd + thick + 0.004; m.flat(f, [[u - e, z, y - e * 5], [u + e, z, y - e * 5], [u + e, z, y + e], [u - e, z, y + e]], [0, 1, 0], of('concrete', 0x4a3324)); }
  }
}
