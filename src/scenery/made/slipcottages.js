// The houses round the Flying Boat slip at New Grimsby, Tresco, beside Colossus (flyingboat.js, whose frame F they all stand in). The cameras were solved again for these with the laser survey as a tie: photos and survey then agree within 2 or 3 pixels and 0.2 m. First the six of timber, in three pairs: Friendship and
// Fearless next to Colossus, Phoenix and Pegasus beyond them, Seaflower and Garland north of the slip. One make: the two of a pair are mirror images with a valley of lead between them.
// Read from P1228, P1209 and P1344 (from the water, square to the fronts), P1210 and P1331 (from the air, the backs), P1563 (from the air, the fronts and outer sides). The cameras and all
// six houses were solved together, mostly within 2 pixels; then each photo was laid flat on each wall and read in metres.
// Judged: the rooms, how deep the balcony is (1.3 m, from two photos that see it at different slants), the south pair's outer walls but for the box, all of a wall that its neighbour hides.
import { PAINTS, block, chance, pipe, timber } from '../kit.js';
import { plant } from '../garden.js';
import { Frame, LOOK, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { F } from './flyingboat.js';
import { terraceOfBrick, yardNorth } from './slipground.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex) => ({ ...PAINTS.white, color: lin(hex) });
const BLUE = gloss(0x9fc6d6), WHITE = gloss(0xf1f0ea), BLACK = gloss(0x232427), LEAD = of('render', 0x8f969c), STEEL = gloss(0x8d8f90), TERRACOTTA = of('render', 0xb05f3c), GAP = of('concrete', 0x2b2420);
const SLATE = lin(0x5b5f63), PATCH = lin(0x6f6a4c), spot = (x, z) => Math.max(0, Math.sin(x * 1.7 + z * 0.9) * Math.sin(z * 2.1 - x * 0.5) - 0.35) * 0.5;
const SLATES = { layer: LAYER.slate, color: SLATE, stain: ([x, , z]) => SLATE.map((v, i) => v + (PATCH[i] - v) * spot(x, z)) };
const SILVER = 0xa8998a, WEATHERED = 0x68594d; // larch gone silver to the sea, brown on the sides that stay dry

const sideways = (q, r) => (q > 0 ? r : [-r[1], -r[0]]); // a stretch read on one house of a pair, on the other
const pane = ([u0, u1], y0, y1, more) => ({ u0, u1, y0, y1, style: 'one', make: 'casement', paint: BLUE, frame: 0.07, deep: 0.05, sill: false, ajar: false, ...more });

// A wall of upright boards, no two of one tone, with a dark joint between each and the next. top: u => its height there.
export function boarded(m, f, { u0, u1, o = 0, y0, top, holes = [], hex, seed = 1, wide = 0.145 }) {
  const line = Array.isArray(top) ? top : [[u0, top], [u1, top]], look = m.level > 2 ? GAP : { layer: LAYER.boards, color: lin(hex) }; m.wall(f, { u0, u1, o: o - (m.level > 2 ? 0.02 : 0), y0, top: line, look, holes: holes.map((h) => ({ ...h, deep: (h.deep ?? 0.05) - (m.level > 2 ? 0.02 : 0) })) }); if (m.level < 3) return;
  const roof = (u) => { for (let i = 1; i < line.length; i++) if (u <= line[i][0] + 1e-6) { const [a, p] = line[i - 1], [b, q] = line[i]; return p + ((q - p) * (u - a)) / (b - a || 1); } return line.at(-1)[1]; }, base = lin(hex), n = Math.max(1, Math.round((u1 - u0) / wide)), w = (u1 - u0) / n;
  for (let i = 0; i < n; i++) {
    const a = u0 + i * w + 0.004, b = a + w - 0.008, t = 0.72 + 0.5 * chance(seed * 3.1 + i * 1.7), warm = 0.96 + 0.1 * chance(seed + i * 5.3), grain = timber(f, hex, 'y', chance(i * 2.3 + seed) * 9), out = o + 0.004 * chance(i * 7.7 + seed), foot = y0;
    const look = { ...grain, color: ([x, y, z]) => { const wet = Math.min(1, Math.max(0, (y - foot - 0.35) / 1.4)), run = 0.93 + 0.12 * Math.sin(y * 1.3 + i * 2.1) * Math.sin(y * 0.6 + i); return base.map((c, k) => c * t * run * (0.74 + 0.26 * wet) * (k === 0 ? warm : k === 2 ? 2 - warm : 1)); } };
    const cuts = [a, b, ...line.map((p) => p[0]), ...holes.flatMap((h) => [h.u0, h.u1])].filter((u) => u >= a && u <= b).sort((p, q) => p - q);
    for (let j = 1; j < cuts.length; j++) { const c = cuts[j - 1], d = cuts[j], mid = (c + d) / 2; if (d - c < 0.004) continue; let y = y0; const piece = (lo, l, r) => { const mid2 = lo + 2.2; let s = lo; while (s < Math.min(l, r) - 2.6) { m.flat(f, [[c, out, s], [d, out, s], [d, out, s + 2.2], [c, out, s + 2.2]], [0, 1, 0], look); s += 2.2; } m.flat(f, [[c, out, s], [d, out, s], [d, out, r], [c, out, l]], [0, 1, 0], look); };
      for (const h of holes.filter((g) => g.u0 < mid && g.u1 > mid).sort((p, q) => p.y0 - q.y0)) { if (h.y0 > y + 0.01) piece(y, h.y0, h.y0); y = h.y1; } piece(y, roof(c + 1e-6), roof(d - 1e-6)); }
  }
}

// The six: the front end of the ridge in F, [u, o], the turn of the front from F's, how long the roof is, and `q`, the side its partner stands on (+1 the south).
const MAKE = { R: 12.82, E: 9.93, H: 3.2, W: 2.97 }, SLOPE = (MAKE.R - MAKE.E) / MAKE.H;
export const SIX = {
  232633141: { name: 'Friendship', at: [12.51, -2.05], th: -0.021, L: 15.4, q: 1, valley: 2.45, flue: 3.95, lights: [[9.0, 1.75], [10.65, 1.75]], outer: [] },
  232633143: { name: 'Fearless', at: [18.335, -4.53], th: -0.025, L: 15.4, q: -1, flue: 3.95, lights: [[9.0, 1.75], [10.65, 1.75]], outer: [] },
  232633138: { name: 'Phoenix', at: [27.586, -2.66], th: 0.062, L: 15.4, q: 1, valley: 1.35, flue: 3.6, lights: [[8.6, 1.8], [10.2, 1.8]], outer: [] },
  232633140: { name: 'Pegasus', at: [33.46, -3.6], th: 0.06, L: 15.4, q: -1, flue: 3.6, lights: [[8.6, 1.8], [10.2, 1.8]], outer: [] },
  493872447: { name: 'Seaflower', at: [-42.416, -1.88], th: -0.237, L: 15.4, q: 1, valley: 1.2, flue: 4.5, lights: [[10.2, 1.66]], outer: [], wide: true },
  232631977: { name: 'Garland', at: [-36.994, -4.57], th: -0.244, L: 15.4, q: -1, flue: 4.4, lights: [[10.2, 1.66]], outer: [[6.6, 2.32], [8.6, 2.32]], wide: true },
};
export function frameOf({ at: [u, o], th }) { const [x, , z] = F.at(u, o, 0), c = Math.cos(th), s = Math.sin(th); return new Frame(x, z, F.t[0] * c + F.n[0] * s, F.t[1] * c + F.n[1] * s); }

function timberHouse(m, h) {
  const { R, W } = MAKE, { q, L } = h, f = frameOf(h), fine = m.level > 1, near = m.level > 2, under = (u) => R - SLOPE * Math.abs(u) - 0.2, FOOT = 4.7, REC = 1.3, BACK = L - 0.4, FRONT = 0.14, S = f.across(W, 0, 1), N = f.across(-W, 0, -1), B = f.back(0, -BACK), T = (a, b) => sideways(q, [a, b]);
  const pale = timber(f, 0xb7a896, 'u', 3), post = timber(f, 0xb4a593, 'y', 5), far = timber(f, 0xb0a190, 'o', 7), gable = [[-W, under(W)], [0, under(0)], [W, under(W)]];
  // the long sides. `d` runs back from the front; the outer one has its windows, high under the eave and low in slits
  for (const [g, s] of [[S, 1], [N, -1]]) {
    const outer = s !== q, d = ([a, b]) => (s > 0 ? [a, b] : [-b, -a]), holes = outer ? [[6.8, 7.48, 9.03, 9.52], [7.86, 8.55, 9.03, 9.5], [6.92, 7.5, 6.35, 7.45], [7.97, 8.56, 6.35, 7.45], [11.41, 11.96, 6.1, 7.29], [13.04, 13.58, 6.18, 7.3]].map(([a, b, y0, y1]) => pane(d([a, b]), y0, y1, { deep: 0.08 })) : [], [a, b] = d([FRONT, BACK]);
    boarded(m, g, { u0: a, u1: b, y0: FOOT, top: under(W), holes, hex: WEATHERED, seed: s + 5 + h.L });
    if (fine) for (const w of holes) m.box(g, w.u0 - 0.05, w.u1 + 0.05, -0.02, 0.05, w.y0 - 0.05, w.y0, LEAD, { under: true });
    if (outer) box(m, g, d, near); if (fine && outer) m.pipe(g, d([7.7, 7.7])[0], 0, 5.3, 9.75, BLACK); if (fine && !outer && h.valley) m.pipe(g, d([0.45, 0.45])[0], 0, 5.3, 9.75, BLACK);
    // its end to the sea, as thick as a post, and its inner face along the balcony
    const [i0, i1] = s > 0 ? [W - 0.27, W] : [-W, -W + 0.27]; m.box(f, i0, i1, -FRONT - 0.1, -FRONT + 0.012, FOOT, under(W) + 0.02, post, { back: false }); boarded(m, f.across(s * (W - 0.27), 0, -s), { u0: s > 0 ? -REC : FRONT, u1: s > 0 ? -FRONT : REC, y0: FOOT, top: under(W - 0.27), hex: SILVER, seed: 11 + s });
  }
  // the back: two tall windows over one and the door, a level board between the floors and another above
  const back = ([a, b]) => { const [c, d] = sideways(q, [a, b]); return [-d, -c]; }, tall = (r, y0, y1, bar) => [pane(back(r), y0, bar, { deep: 0.06 }), pane(back(r), bar, y1, { deep: 0.06 })], door = back([0.6, 1.5]);
  boarded(m, B, { u0: -W, u1: W, y0: FOOT, top: gable, hex: WEATHERED, seed: 21 + h.L, holes: [...tall([0.38, 1.27], 8.33, 10.7, 9.2), ...tall([-1.22, -0.34], 8.33, 10.7, 9.2), ...tall([-1.22, -0.34], 5.62, 7.92, 6.4), { u0: door[0], u1: door[1], y0: 5.68, y1: 7.86, style: 'door', leaf: 'slit', pane: [0.17, 0.62, 1.95], plain: true, paint: h.name === 'Seaflower' ? gloss(0x9a5424) : gloss(0x93501f), frame: WHITE, lock: q > 0 ? 'left' : 'right', sill: false, deep: 0.05, metal: gloss(0xb9bbbb) }] });
  const beam = timber(B, 0x8b7867, 'u', 9); m.box(B, -2.55, 2.6, -0.02, 0.05, 8.02, 8.24, beam, { under: true }); m.box(B, -1.75, 1.75, -0.02, 0.05, 10.86, 11.08, beam, { under: true });
  if (fine) { const u = back([0.2, 0.2])[0]; m.box(B, u - 0.03, u + 0.03, 0, 0.1, 7.7, 7.92, STEEL, { under: true }); const [a, b] = back([-0.24, 0.3]); m.box(B, a, b, 0, 0.02, 7.08, 7.17, BLACK, { under: true }); if (near) for (let i = 0; i < h.name.length; i++) m.box(B, a + 0.05 + (i * (b - a - 0.1)) / h.name.length, a + 0.05 + ((i + 0.62) * (b - a - 0.1)) / h.name.length, 0.02, 0.023, 7.1, 7.15 - 0.012 * (i > 0), WHITE); m.box(B, door[0] - 0.05, door[1] + 0.05, 0.02, 0.62, 5.5, 5.56, of('concrete', 0x3b3b3a)); }
  // the front, set back behind the balcony: four leaves of glass on each floor, the outer ones fixed, with a rail across low down
  const glass = (y0, y1) => [...[[-1.5, -0.8], [0.7, 1.4]].flatMap((r) => [pane(r, y0, y0 + 0.55), pane(r, y0 + 0.55, y1)]), { u0: -0.8, u1: 0.7, y0, y1, style: 'door', leaf: 'glazed', leaves: 2, paint: BLUE, frame: BLUE, sill: false, deep: 0.05, step: false, metal: STEEL }];
  boarded(m, f, { u0: -W + 0.2, u1: W - 0.2, o: -REC, y0: FOOT, top: [[-W + 0.2, under(W - 0.2)], [0, under(0)], [W - 0.2, under(W - 0.2)]], hex: SILVER, seed: 31 + h.L, holes: [...glass(5.5, 7.62), ...glass(8.17, 10.38)] });
  // the frame that stands before it: two posts, the balcony's edge, a tie across under the gable, a post up to the ridge beam
  const stout = m.level < 1 ? 0.025 : 0; for (const [a, b] of [[-1.83, -1.61], [1.53, 1.74]]) m.box(f, a - stout, b + stout, -FRONT - 0.21 - stout, -FRONT + stout, 5.35, 10.6, post, { back: true }); // a hand stouter from afar, where what is under 25 cm is left out
  m.box(f, -2.05, 2.05, -FRONT - 0.16, -FRONT + 0.04, 10.58, 10.83, pale, { under: true, back: true }); m.box(f, -2.7, 2.7, -FRONT - 0.18, -FRONT - 0.01, 7.97, 8.12, pale, { under: true, back: true }); m.box(f, -2.7, 2.7, -REC, -FRONT - 0.18, 8.05, 8.11, far, { under: true });
  if (fine) { for (const u of [-2.2, -1.1, 0, 1.1, 2.2]) m.box(f, u - 0.03, u + 0.03, -REC, -FRONT - 0.18, 7.93, 8.05, far, { under: true }); m.box(f, -0.11, 0.1, -FRONT - 0.2, -FRONT, 10.83, 12.5, post, { back: true }); m.box(f, -0.11, 0.1, -REC, 0.02, 12.32, 12.56, far, { under: true }); }
  // the roof and its boards: at each end two boards a side, one lapped over the other
  const over = 0.24, E0 = R - SLOPE * W; m.roof(S, { u0: 0, u1: L, mid: -W, ridge: R - 0.05, front: [0, E0 - 0.05], back: [-2 * W, E0 - 0.05], cover: SLATES, eaves: over, tiles: TERRACOTTA, spout: BLACK });
  for (const [g, o, hex] of [[f, 0, 0xbbad9b], [f.back(0, -L), 0, 0xa08d79]]) for (const s of [1, -1]) { const w = timber(g, hex, 'u', s + 2), e = MAKE.H + 0.02, y = (u) => R - SLOPE * u + 0.02;
    for (const [t0, t1, p] of [[0, 0.24, 0.035], [0.22, 0.4, 0.012]]) { m.flat(g, [[0, o + p, y(0) - t0], [s * e, o + p, y(e) - t0], [s * e, o + p, y(e) - t1], [0, o + p, y(0) - t1]], [0, 1, 0], w); if (fine) m.flat(g, [[0, o + p, y(0) - t1], [s * e, o + p, y(e) - t1], [s * e, o - 0.05, y(e) - t1], [0, o - 0.05, y(0) - t1]], [-s * SLOPE, 0, -1], w); }
    m.flat(g, [[s * e, o + 0.035, y(e)], [s * e, o - 0.06, y(e)], [s * e, o - 0.06, y(e) - 0.4], [s * e, o + 0.035, y(e) - 0.4]], [s, 0, 0], w);
    m.flat(g, [[0, o, y(0) - 0.24], [s * W, o, y(W) - 0.24], [s * W, o - 1.35, y(W) - 0.24], [0, o - 1.35, y(0) - 0.24]], [-s * SLOPE, 0, -1], w); } // boards under the roof over the balcony
  if (!fine) return;
  // on the roof: a steel flue, slate vents, windows, the lead of the valley between the two
  const slope = (t, d, up = 0) => f.at(q * t, -d, R - SLOPE * Math.abs(t) + up), lying = (t0, t1, d0, d1, up, look) => m.flat(f, [[q * t0, -d0, R - SLOPE * Math.abs(t0) + up], [q * t0, -d1, R - SLOPE * Math.abs(t0) + up], [q * t1, -d1, R - SLOPE * Math.abs(t1) + up], [q * t1, -d0, R - SLOPE * Math.abs(t1) + up]], [q * Math.sign(t0) * SLOPE, 0, 1], look);
  { const [x, y, z] = slope(2.05, h.flue); m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: [[0.2, y - 0.12], [0.11, y + 0.14], [0.085, y + 0.16], [0.085, y + 0.86], [0.1, y + 0.87], [0.1, y + 0.9], [0.06, y + 0.91], [0.06, y + 0.97]], ...STEEL }); m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: [[0.17, y + 0.96], [0.12, y + 1.02], [0.001, y + 1.05]], ...BLACK }); }
  for (const [t, d] of [[0.9, 4.6], [0.9, 7.3], [0.65, 9.0], [0.95, 9.15], [0.9, 12.0], [-1.0, 10.3]]) { const s = Math.sign(t); lying(t - s * 0.12, t + s * 0.12, d - 0.12, d + 0.12, 0.1, BLACK); lying(t - s * 0.14, t + s * 0.06, d - 0.13, d + 0.13, 0.13, of('slate', 0x4a4e52)); }
  const light = (d, t, s) => { m.skylight(S, { u0: d - 0.27, u1: d + 0.27, mid: -W, ridge: R, o: -W + s * q * MAKE.H, y: MAKE.E, from: t / MAKE.H, to: (t + 0.62) / MAKE.H }); }; for (const [d, t] of h.lights) light(d, t, 1); for (const [d, t] of h.outer) light(d, t, -1);
  if (h.valley) { const y = (t) => R - SLOPE * t + 0.08, steps = h.wide ? [[h.valley, 4.6, 0.14], [4.6, 7.6, 0.3], [7.6, 11.4, 0.4], [11.4, 13.4, 0.3], [13.4, L + 0.1, 0.14]] : [[h.valley, 5, 0.16], [5, 12, 0.3], [12, L + 0.1, 0.16]], mid = 2.95; for (const [a, b, w] of steps) { m.box(f, ...sideways(q, [mid - w, mid + w]), -b, -a, y(mid) - 0.25, y(mid - w) + 0.02, LEAD, { back: true }); if (near) for (let d = a + 1.1; d < b - 0.3; d += 1.3) m.box(f, ...sideways(q, [mid - w, mid + w]), -d - 0.02, -d + 0.02, y(mid - w) + 0.02, y(mid - w) + 0.045, LEAD, { back: true }); } }
  // the balcony's rail: thin bars between two flat rails, in three lengths between the posts, and two chairs behind it
  for (const [a, b] of [[-2.7, -1.83], [-1.61, 1.53], [1.74, 2.7]]) { m.box(f, a, b, -FRONT - 0.09, -FRONT - 0.03, 9.2, 9.24, pale, { under: true, back: true }); m.box(f, a, b, -FRONT - 0.08, -FRONT - 0.05, 8.2, 8.225, STEEL, { under: true, back: true }); const n = Math.round((b - a) / (near ? 0.115 : 0.23)); for (let i = 1; i < n; i++) { const u = a + ((b - a) * i) / n; m.mesh.bar(f.at(u, -FRONT - 0.065, 8.21), f.at(u, -FRONT - 0.065, 9.21), 0.007, STEEL, near ? 5 : 3); } }
  if (near) { const at = (u, o) => { const [x, , z] = f.at(u, o, 0); return [x, z]; }; plant(m.mesh, [['armchair', ...at(-2.25, -0.75), 8.11, 0.95, 0.5 - h.th], ['armchair', ...at(1.15, -0.72), 8.11, 0.95, 2.4 - h.th]], m.level, true); for (const s of [-1, 1]) m.box(f, s * 2.2 - 0.05, s * 2.2 + 0.05, -REC, -REC + 0.09, 7.5, 7.66, WHITE, { under: true }); }
}

// The low box on the outer wall: boarded, a roof of lead with rolls falling away from the house, a tall window to the sea and one behind.
function box(m, g, d, near) {
  const [a, b] = d([2.95, 5.65]), out = 1.17, eave = 7.62, top = 8.12, fine = m.level > 1, line = [[0, top - 0.12], [out, eave]];
  boarded(m, g, { u0: a, u1: b, o: out, y0: 4.9, top: eave, hex: WEATHERED, seed: 41 });
  for (const [u, way] of [[a, -1], [b, 1]]) { const e = g.across(u, 0, way), r = way < 0 ? [0, out] : [-out, 0], w = way < 0 ? [0.28, 0.98] : [-0.98, -0.28]; boarded(m, e, { u0: r[0], u1: r[1], y0: 4.9, top: way < 0 ? line : [[-out, eave], [0, top - 0.12]], hex: WEATHERED, seed: 43 + way, holes: [pane(w, 5.65, 7.4)] }); }
  const [p, q] = [a - 0.16, b + 0.16]; m.flat(g, [[p, 0, top], [q, 0, top], [q, out + 0.2, eave + 0.02], [p, out + 0.2, eave + 0.02]], [0, 0.4, 1], LEAD); m.flat(g, [[p, 0, top - 0.09], [q, 0, top - 0.09], [q, out + 0.2, eave - 0.07], [p, out + 0.2, eave - 0.07]], [0, -0.4, -1], GAP); m.flat(g, [[p, out + 0.2, eave - 0.07], [q, out + 0.2, eave - 0.07], [q, out + 0.2, eave + 0.02], [p, out + 0.2, eave + 0.02]], [0, 1, 0], LEAD);
  for (const [u, s] of [[p, -1], [q, 1]]) m.flat(g, [[u, 0, top - 0.09], [u, out + 0.2, eave - 0.07], [u, out + 0.2, eave + 0.02], [u, 0, top]], [s, 0, 0], LEAD);
  if (fine) for (let i = 0; i <= 6; i++) { const u = p + ((q - p) * i) / 6; m.mesh.bar(g.at(u, 0, top + 0.008), g.at(u, out + 0.2, eave + 0.028), 0.018, LEAD, near ? 6 : 3); }
}

export const SLIP_COTTAGES = Object.fromEntries(Object.entries(SIX).map(([id, h]) => [id, (mesh, level, b, Maker) => { const m = new Maker(mesh, level); timberHouse(m, h); if (h.name === 'Phoenix') terraceOfBrick(m); if (h.name === 'Garland') yardNorth(m); }]));
