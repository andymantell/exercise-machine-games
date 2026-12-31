// Finishes proved on a square metre first, for any building (tools/kit/recipes.html shows each; docs/kit/recipes.md says when to use which): a pantiled roof with its lichen, and the settings
// for walls of granite that kit.js's `ashlar` lays. New ones go here, with a sample. All sizes are metres, in a Frame: u along the wall, o out of it, y up. No three.js.
import { chance } from './kit.js';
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
