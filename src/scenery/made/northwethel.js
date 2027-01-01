// Northwethel, Pilots Retreat, St Mary's (P1485, its camera solved with the house, within about 2 pixels; the laser survey agrees to a few centimetres): one long house that the map draws as two, smooth cream render
// under a wide roof of dark concrete tiles with five roof windows, a tall gabled porch, a flight of boarded steps that turns down to the drive behind a weathered rail, and a drive of pink and grey bricks.
// Not in the photograph, so judged: the back and the far end, where a few plain windows like those in front are put; how deep the chimney is; the drive's edge towards the road.
// u runs along the front from its left corner as seen from the road, o out to the road; heights are above mean sea level.
import { PAINTS, block, chance, cobble, faced, gutter, pipe, ridge, timber } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { lettering } from './lettering.js';

const F = new Frame(909.3, -380.28, -0.6509, -0.7592), L = 16.43, MID = -5.51, TOP = 25.6, EDGE = 0.31, EAVE = 21.68, FALL = (TOP - EAVE) / (EDGE - MID), REAR = 2 * MID, LAP = 0.38, SOFFIT = 21.5, JOIN = 19.24, GROUND = 18.33, REST = 19.5;
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const CREAM = of('render', 0xf1ead6), SHADE = of('render', 0xa9a290), UPVC = gloss(0xf6f7f6), SILL = of('concrete', 0x5d5b57), TILES = [0x444546, 0x404142, 0x4a4a4a, 0x464645, 0x4e4d4b].map((h) => of('concrete', h)), TILE = of('slate', 0x48484a), BUTT = of('render', 0x1f1d1c), CAPS = of('concrete', 0x23272e), RUST = of('concrete', 0x7a6446), GREY = of('concrete', 0x8a857d), LEAD = of('concrete', 0x777c80), POT = of('concrete', 0xa54a34);
const STEEL = gloss(0x9a968c, 'grey', 80), BLACK = gloss(0x17181a, 'black', 90), WOOD = 0x8d8377, TREAD = 0xb49a68, BRICKS = [0xb5918e, 0xad8d8b, 0xbd9a95, 0xa39a97, 0x989492, 0xb39a94, 0xa89d9a, 0xb99592].map((h) => of('concrete', h)), DRIVE = of('concrete', 0xa98f8b), BED = of('concrete', 0x8a7c76), BUFF = [0xc8b47e, 0xbda870, 0xd2c08c, 0xc4ad74].map((h) => of('concrete', h)), STONES = [0xb9b1a0, 0xc6bfae, 0xa79d89, 0x9c8d74, 0xcdc7ba, 0xb3a283].map((h) => of('concrete', h)), EARTH = of('concrete', 0x8b7f6c);
const pane = (u0, u1, y0, y1, split = [], vent = []) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)), vent: vent.map((v) => v && (v - y0) / (y1 - y0)) }, make: 'casement', paint: UPVC, frame: 0.07, deep: 0.1, ajar: false, sill: false });
const roof = (o) => TOP - Math.abs(o - MID) * FALL, down = (y) => EDGE - (y - EAVE) / FALL, SLOPE = Math.hypot(EDGE - MID, TOP - EAVE); // the roof's height over o; where its front slope has the height y
const FRONT = [pane(1.0, 3.22, 20.05, 21.45, [1.52, 2.68], [21.0, 0, 21.0]), pane(7.17, 8.22, 20.35, 21.45, [7.69], [21.13]), pane(10.0, 11.05, 20.35, 21.45, [10.52], [21.13]), pane(13.1, 14.15, 20.35, 21.45, [13.62], [21.13])];
const P = { a: 4.27, b: 6.33, o: 2.24, mid: 5.3, top: 22.4, out: 2.46, L: 4.0, R: 6.6, ea: 21.47 }, PF = (P.top - P.ea) / (P.R - P.mid); // the porch

// Courses of flat tiles down a slope: each tile its own grey, each course lying on the one below and showing its dark edge. at: (u, metres down, height off the slope) => [u, o, y]; span: metres down => [u0, u1].
function courses(m, f, { at, long, span, out, away, gauge = 0.3, wide = 0.33, seed = 1 }) {
  const n = Math.round(long / gauge), g = long / n; for (let i = 0; i < n; i++) {
    const v = i * g, w = v + g, [a, b] = span(v), [c, d] = span(w), k = Math.max(1, Math.round((d - c) / wide)), at0 = (t) => a + (b - a) * t, at1 = (t) => c + (d - c) * t;
    for (let j = 0; j < k; j++) { const s = seed + i * 17.3 + j * 3.1, look = TILES[Math.floor(chance(s) * 5)], tone = 0.9 + 0.17 * chance(s + 1) + 0.05 * Math.sin(j * 0.21 + i * 0.5), p = j / k, q = (j + 1) / k; m.flat(f, [at(at0(p), v, 0.012), at(at0(q), v, 0.012), at(at1(q), w, 0.046), at(at1(p), w, 0.046)], out, { ...look, color: look.color.map((x) => x * tone) }); }
    m.flat(f, [at(c, w, 0.046), at(d, w, 0.046), at(d, w, 0.005), at(c, w, 0.005)], away, BUTT);
  }
}

function house(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), list = (l) => (some ? l : []), R = f.across(L, 0, 1), Q = f.across(0, 0, -1), rear = f.back(0, 0);
  m.wall(f, { u0: 0, u1: L, o: 0, y0: 17.6, top: [[0, SOFFIT + 0.02], [L, SOFFIT + 0.02]], look: CREAM, holes: FRONT });
  if (some) for (const w of FRONT) block(m, f, w.u0 - 0.07, w.u1 + 0.07, -0.1, 0.05, w.y0 - 0.045, w.y0, SILL, { c: 0.006 });
  if (fine) for (const [a, b] of [[0, P.a], [P.b + 0.02, L]]) m.flat(f, [[a, 0.003, JOIN], [b, 0.003, JOIN], [b, 0.003, JOIN + 0.018], [a, 0.003, JOIN + 0.018]], [0, 1, 0], SHADE); // the line where the render of the foot begins
  // the ends and the back; R's u is -o, Q's is o, rear's is -u
  const gable = (way) => (way > 0 ? [[0, roof(0) - 0.05], [-MID, TOP - 0.05], [-REAR, roof(0) - 0.05]] : [[REAR, roof(0) - 0.05], [MID, TOP - 0.05], [0, roof(0) - 0.05]]);
  m.wall(R, { u0: 0, u1: -REAR, y0: 17.4, top: gable(1), look: CREAM, holes: list([pane(4.9, 6.1, 22.6, 23.7, [5.5])]) }); m.wall(Q, { u0: REAR, u1: 0, y0: 17.6, top: gable(-1), look: CREAM });
  const BACK = [pane(-15.2, -14.0, 20.5, 21.45, [-14.6]), pane(-12.3, -11.1, 20.5, 21.45, [-11.7]), { u0: -9.2, u1: -7.3, y0: REST, y1: 21.45, style: 'door', leaf: 'glazed', paint: UPVC, sill: false, deep: 0.1, step: false }, pane(-5.6, -4.4, 20.5, 21.45, [-5.0]), pane(-2.7, -1.5, 20.5, 21.45, [-2.1])];
  m.wall(rear, { u0: -L, u1: 0, o: -REAR, y0: 18.4, top: [[-L, SOFFIT + 0.02], [0, SOFFIT + 0.02]], look: CREAM, holes: list(BACK) }); if (fine) for (const w of BACK) if (w.y0 > 20) m.box(rear, w.u0 - 0.07, w.u1 + 0.07, -REAR - 0.05, -REAR + 0.05, w.y0 - 0.045, w.y0, SILL, { under: true });

  // the roof: two sheets of tiles, white boards and gutters under them, black caps up the gables and a ridge gone rusty with lichen
  const a = -LAP, b = L + LAP, on = (s) => (u, v, h) => { const o = MID + s * (v * (EDGE - MID)) / SLOPE; return [u, o + (s * FALL * h) / Math.hypot(1, FALL), TOP - (v * (TOP - EAVE)) / SLOPE + h / Math.hypot(1, FALL)]; };
  for (const s of [1, -1]) {
    const at = on(s), e = s > 0 ? EDGE : REAR - EDGE; if (near) courses(m, f, { at, long: SLOPE, span: () => [a, b], out: [0, s * FALL, 1], away: [0, s, 0], seed: s * 9, ...(s < 0 && { wide: 1.2 }) });
    m.flat(f, [at(a, 0, near ? 0 : 0.03), at(b, 0, near ? 0 : 0.03), at(b, SLOPE, near ? 0 : 0.03), at(a, SLOPE, near ? 0 : 0.03)], [0, s * FALL, 1], { ...TILE, whole: true });
    m.flat(f, [[a, e, EAVE - 0.02], [b, e, EAVE - 0.02], [b, e, EAVE + 0.06], [a, e, EAVE + 0.06]], [0, s, 0], BUTT);
    for (const [p, q] of s > 0 ? [[a + 0.03, P.L + 0.05], [P.R - 0.05, b - 0.03]] : [[a + 0.03, b - 0.03]]) { const o0 = s > 0 ? 0 : REAR - EDGE + 0.05, o1 = s > 0 ? EDGE - 0.05 : REAR; box(p, q, o0, o1, SOFFIT, EAVE, UPVC, { back: true }); if (near) gutter(m, f, p - 0.03, q + 0.03, e - s * 0.05, EAVE - 0.01, UPVC, s); else if (fine) box(p, q, Math.min(e - s * 0.05, e + s * 0.06), Math.max(e - s * 0.05, e + s * 0.06), EAVE - 0.08, EAVE, UPVC, { back: true }); }
    for (const [u, d] of [[a, -1], [b, 1]]) { // the gables' caps and the white board and soffit under them
      const w = d > 0 ? L : 0; if (near) { const n = 23; for (let i = 0; i < n; i++) { const p = (SLOPE * i) / n, q = (SLOPE * (i + 1)) / n - 0.008, x0 = Math.min(u, u - d * 0.1), x1 = Math.max(u, u - d * 0.1) + 0; m.flat(f, [at(x0, p, 0.05), at(x1, p, 0.05), at(x1, q, 0.075), at(x0, q, 0.075)], [0, s * FALL, 1], CAPS); m.flat(f, [at(u + d * 0.01, p, -0.1), at(u + d * 0.01, q, -0.1), at(u + d * 0.01, q, 0.075), at(u + d * 0.01, p, 0.05)], [d, 0, 0], CAPS); m.flat(f, [at(x0, q, 0.075), at(x1, q, 0.075), at(x1, q, 0.03), at(x0, q, 0.03)], [0, s, 0], BUTT); } }
      else if (some) m.flat(f, [at(u, 0, -0.1), at(u, SLOPE, -0.1), at(u, SLOPE, 0.05), at(u, 0, 0.05)], [d, 0, 0], CAPS);
      m.flat(f, [at(u - d * 0.02, 0, -0.26), at(u - d * 0.02, SLOPE, -0.26), at(u - d * 0.02, SLOPE, 0), at(u - d * 0.02, 0, 0)], [d, 0, 0], UPVC); m.flat(f, [at(u - d * 0.02, 0, -0.24), at(u - d * 0.02, SLOPE, -0.24), at(w, SLOPE, -0.24), at(w, 0, -0.24)], [0, 0, -1], UPVC);
    }
  }
  if (fine) ridge(m, f, a, b, MID, TOP + 0.05, FALL, RUST, { r: 0.12, long: 0.45 });
  // its windows, [u, u, metres up the slope, metres up], measured up from the eave
  if (some) for (const [p, q, lo, hi] of [[1.55, 2.65, 3.1, 4.55], [5.6, 6.15, 3.4, 4.55], [7.25, 7.95, 3.1, 4.5], [10.2, 10.9, 3.1, 4.5], [13.3, 14.5, 3.1, 4.5]]) m.skylight(f, { u0: p, u1: q, mid: MID, ridge: TOP, o: EDGE, y: EAVE, from: 1 - hi / SLOPE, to: 1 - lo / SLOPE });

  // the chimney at the left end: outside the wall with slates on its shoulders, then up through the slope, a cap and one red pot
  const c = { a: -0.3, b: 0.32, o: -2.9, p: -3.85 }; m.box(f, -0.56, 0.02, -4.3, -2.45, 17.9, 22.25, CREAM, { back: true }); m.flat(f, [[-0.56, -4.3, 22.25], [-0.56, -2.45, 22.25], [c.a, -2.7, 22.75], [c.a, -4.05, 22.75]], [-1, 0, 1], TILE); m.flat(f, [[-0.56, -2.45, 22.25], [0, -2.45, 22.25], [0, -2.7, 22.75], [c.a, -2.7, 22.75]], [0, 1, 1], TILE); m.flat(f, [[-0.56, -4.3, 22.25], [0, -4.3, 22.25], [0, -4.05, 22.75], [c.a, -4.05, 22.75]], [0, -1, 1], TILE);
  m.box(f, c.a, c.b, c.p, c.o, 22.2, 24.93, CREAM, { back: true }); m.box(f, c.a - 0.045, c.b + 0.045, c.p - 0.045, c.o + 0.045, 24.9, 25.1, CREAM, { back: true, under: true }); if (some) m.box(f, c.a + 0.06, c.b - 0.06, c.p + 0.06, c.o - 0.06, 25.1, 25.15, GREY, { back: true });
  { const [x, , z] = f.at(0.01, (c.o + c.p) / 2, 0); if (some) m.mesh.lathe({ x, z, sides: near ? 16 : 6, rings: [[0.13, 25.13], [0.115, 25.25], [0.11, 25.5], [0.125, 25.52], [0.125, 25.56], [0.095, 25.56], [0.09, 25.4]], ...POT }); }
  if (fine) { const o = c.o + 0.02, y = roof(o); box(c.a - 0.02, c.b + 0.05, o - 0.02, o + 0.16, y - 0.09, y + 0.02, LEAD); m.flat(f, [[c.a - 0.03, o, y + 0.11], [c.b + 0.03, o, y + 0.11], [c.b + 0.03, o + 0.17, y - 0.03], [c.a - 0.03, o + 0.17, y - 0.03]], [0, FALL, 1], LEAD); for (let i = 0; i < 4; i++) { const p = c.o - i * 0.24; box(c.b, c.b + 0.006, p - 0.24, p, roof(p) - 0.1, roof(p - 0.24) + 0.14, LEAD); } }
}

// The porch: a room of its own two and a quarter metres out, its door in the side over the steps.
function porch(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, { a, b, o, mid, top, out, ea } = P, W = f.across(a, 0, -1), E = f.across(b, 0, 1), y = (u) => top - 0.1 - Math.abs(u - mid) * PF, head = Math.min(y(a), y(b)), w = pane(5.02, 5.6, 20.27, 21.38);
  m.wall(f, { u0: a, u1: b, o, y0: 17.5, top: [[a, head], [mid, y(mid)], [b, head]], look: CREAM, holes: some ? [w] : [] }); m.wall(W, { u0: 0, u1: o, y0: 17.5, top: [[0, head], [o, head]], look: CREAM });
  m.wall(E, { u0: -o, u1: 0, y0: 17.5, top: [[-o, head], [0, head]], look: CREAM, holes: some ? [{ u0: -1.62, u1: -0.72, y0: 19.42, y1: 21.4, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.1, step: false }] : [] });
  if (some) block(m, f, w.u0 - 0.07, w.u1 + 0.07, o - 0.1, o + 0.05, w.y0 - 0.045, w.y0, SILL, { c: 0.006 });
  for (const s of [-1, 1]) {
    const e = s < 0 ? P.L : P.R, long = Math.hypot(e - mid, top - ea), at = (q, v, h) => { const t = v / long, x = mid + (e - mid) * t, z = top + (ea - top) * t; return [x + (s * PF * h) / Math.hypot(1, PF), q, z + h / Math.hypot(1, PF)]; }, back = (v) => down(top + ((ea - top) * v) / long) - 0.06, way = [s * PF, 0, 1];
    if (near) courses(m, f, { at, long, span: (v) => [back(v), out], out: way, away: [s, 0, 0], seed: 40 + s, gauge: 0.3 });
    m.flat(f, [at(out, 0, near ? 0 : 0.03), at(out, long, near ? 0 : 0.03), at(back(long), long, near ? 0 : 0.03), at(back(0), 0, near ? 0 : 0.03)], way, { ...TILE, whole: true }); if (!some) continue;
    m.flat(f, [at(out, 0, -0.02), at(out, long, -0.02), at(o, long, -0.02), at(o, 0, -0.02)], [0, 0, -1], UPVC);
    if (near) { const n = 5; for (let i = 0; i < n; i++) { const p = (long * i) / n, q = (long * (i + 1)) / n - 0.01; m.flat(f, [at(out - 0.11, p, 0.055), at(out + 0.012, p, 0.055), at(out + 0.012, q, 0.085), at(out - 0.11, q, 0.085)], way, CAPS); m.flat(f, [at(out + 0.012, p, -0.07), at(out + 0.012, p, 0.055), at(out + 0.012, q, 0.085), at(out + 0.012, q, -0.07)], [0, 1, 0], CAPS); m.flat(f, [at(out - 0.11, q, 0.085), at(out + 0.012, q, 0.085), at(out + 0.012, q, 0.02), at(out - 0.11, q, 0.02)], [s, 0, 0], BUTT); } }
    else m.flat(f, [at(out + 0.01, 0, -0.07), at(out + 0.01, 0, 0.07), at(out + 0.01, long, 0.07), at(out + 0.01, long, -0.07)], [0, 1, 0], CAPS);
    m.flat(f, [at(out, 0, -0.19), at(out, 0, -0.06), at(out, long, -0.06), at(out, long, -0.19)], [0, 1, 0], UPVC); m.flat(f, [at(out, 0, -0.19), at(out, long, -0.19), at(o, long, -0.19), at(o, 0, -0.19)], [0, 0, -1], UPVC);
    const g = f.across(e, 0, s), k = s > 0 ? [-out + 0.02, -0.25] : [0.25, out - 0.02], wall = s < 0 ? a : b; m.box(f, Math.min(e - s * 0.03, wall), Math.max(e - s * 0.03, wall), 0, out - 0.03, ea - 0.13, ea, UPVC, { under: true }); if (near) gutter(m, g, k[0], k[1], -0.02, ea - 0.01, UPVC); else if (fine) m.box(f, Math.min(e, e + s * 0.1), Math.max(e, e + s * 0.1), 0.25, out, ea - 0.08, ea, UPVC, { under: true, back: true });
    if (near) m.mesh.bar(f.at(mid, down(top) + 0.02, top + 0.05), f.at(e, down(ea) + 0.03, ea + 0.05), 0.022, LEAD, 6); // the valley
  }
  if (fine) { const q = f.at(mid, down(top), 0); ridge(m, new Frame(q[0], q[2], f.n[0], f.n[1]), 0, out + 0.03 - down(top), 0, top + 0.03, PF, GREY, { r: 0.11, long: 0.45 }); m.flat(f, Array.from({ length: near ? 16 : 8 }, (_, i) => { const t = (i / (near ? 16 : 8)) * 6.2832; return [mid + 0.105 * Math.cos(t), out + 0.045, top + 0.02 + 0.105 * Math.sin(t)]; }), [0, 1, 0], GREY); }
  if (some) { // a roof window in its left slope
    const s = -1, long = Math.hypot(P.L - mid, top - ea), at = (q, v, h) => { const t = v / long; return [mid + (P.L - mid) * t - (PF * h) / Math.hypot(1, PF), q, top + (ea - top) * t + h / Math.hypot(1, PF)]; }, v0 = 0.22, v1 = 1.12, o0 = 0.75, o1 = 1.3, way = [-PF, 0, 1]; m.flat(f, [at(o0 - 0.08, v0 - 0.06, 0.07), at(o1 + 0.08, v0 - 0.06, 0.07), at(o1 + 0.08, v1 + 0.12, 0.07), at(o0 - 0.08, v1 + 0.12, 0.07)], way, LEAD);
    const frame = gloss(0x3c4044, 'grey', 90); m.flat(f, [at(o0, v0, 0.13), at(o1, v0, 0.13), at(o1, v1, 0.13), at(o0, v1, 0.13)], way, frame); for (const q of [o0, o1]) m.flat(f, [at(q, v0, 0.05), at(q, v1, 0.05), at(q, v1, 0.13), at(q, v0, 0.13)], [0, q === o1 ? 1 : -1, 0], frame); m.flat(f, [at(o0, v1, 0.05), at(o1, v1, 0.05), at(o1, v1, 0.13), at(o0, v1, 0.13)], [s, 0, 0], frame); m.flat(f, [at(o0 + 0.06, v0 + 0.06, 0.135), at(o1 - 0.06, v0 + 0.06, 0.135), at(o1 - 0.06, v1 - 0.06, 0.135), at(o0 + 0.06, v1 - 0.06, 0.135)], way, gloss(0x7d93a4, 'white', 40));
  }
  if (fine) { // the two steel lamps, lit up and down, and the name
    for (const u of [4.7, 6.0]) { block(m, f, u - 0.03, u + 0.03, o, o + 0.05, 20.62, 20.72, STEEL, { c: 0.004 }); m.mesh.bar(f.at(u, o + 0.085, 20.57), f.at(u, o + 0.085, 20.77), 0.04, STEEL, near ? 14 : 6); }
    block(m, f, 5.13, 5.5, o, o + 0.016, 19.52, 19.64, BLACK, { c: 0.003 }); lettering(m, f, 'northwethel', { mid: 5.315, o: o + 0.019, y: 19.56, high: 0.045, wide: 0.27, look: UPVC });
    if (near) pipe(m, f, L - 0.12, 0, 17.9, EAVE - 0.1, UPVC, EDGE - 0.02); else m.pipe(f, L - 0.12, 0, 17.9, SOFFIT, UPVC);
  }
}

// The steps: a landing by the porch's door, two treads down to a second landing, then three out to the drive between splayed white walls; rails of square bars gone grey.
function steps(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, o = P.o, b = P.b, T = [[b, 6.9, 19.4], [6.9, 7.3, 19.17], [7.3, 7.72, 19.0], [7.72, 8.47, 18.82]], board = (i, way = 'o') => timber(way === 'o' ? f.across(0, 0, -1) : f, TREAD, 'u', i * 1.7);
  for (const [p, q, y] of T) { m.box(f, p, q, 0, o, 17.5, y - 0.04, CREAM); if (fine) { const n = Math.max(2, Math.round((q - p) / 0.145)), e = (q - p) / n; for (let i = 0; i < n; i++) block(m, f, p + e * i + (i ? 0.004 : 0), p + e * (i + 1) + (i === n - 1 ? 0.02 : 0), 0.01, o + 0.02, y - 0.04, y, board(i + p), { c: 0.004 }); } else m.flat(f, [[p, 0, y], [q, 0, y], [q, o, y], [p, o, y]], [0, 0, 1], board(1)); }
  for (const [i, [u, y, z]] of [[b + 0.57, 19.17, 19.37], [7.3, 19.0, 19.14], [7.72, 18.82, 18.97]].entries()) if (fine) block(m, f, u - 0.002, u + 0.018, 0.01, o + 0.01, y, z, board(i + 4), { c: 0.003 });
  // the flight out: its near wall leans away from the porch, its far one runs straight
  const near0 = [7.42, 7.78], far = 8.5, end = 3.1, foot = 17.5, A = (t) => near0[0] + (near0[1] - near0[0]) * t, slope = [[o, 18.8], [end, 18.24]]; const side = (p, q, out) => m.flat(f, [[p, o, foot], [q, end, foot], [q, end, slope[1][1]], [p, o, slope[0][1]]], out, CREAM);
  side(near0[0], near0[1], [-1, 0.3, 0]); side(near0[0] + 0.13, near0[1] + 0.13, [1, 0, 0]); side(far, far, [1, 0, 0]); side(far - 0.1, far - 0.1, [-1, 0, 0]); for (const [p, q, d] of [[near0[0], near0[1], 0.13], [far - 0.1, far - 0.1, 0.1]]) m.flat(f, [[p, o, slope[0][1]], [p + d, o, slope[0][1]], [q + d, end, slope[1][1]], [q, end, slope[1][1]]], [0, 0.5, 1], CREAM);
  m.flat(f, [[near0[1], end, foot], [far, end, foot], [far, end, 18.22], [near0[1], end, 18.22]], [0, 1, 0], CREAM);
  for (const [i, [p, q, y]] of [[o, 2.66, 18.56], [2.62, end, 18.3]].entries()) { const u0 = A((p - o) / (end - o)) + 0.1, u1 = far - 0.1; if (fine) { m.box(f, u0, u1, p, p + 0.02, y, y + 0.25, board(i, 'u')); for (let k = 0; k < 3; k++) { const e = (q + 0.02 - p) / 3; block(m, f, u0, u1, p + e * k + 0.003, p + e * (k + 1), y - 0.04, y, board(i * 3 + k, 'u'), { c: 0.004 }); } } else m.flat(f, [[u0, p, y], [u1, p, y], [u1, q, y], [u0, q, y]], [0, 0, 1], board(1)); }
  // the rails: a post every turn, a flat hand rail, a low rail, and square bars between
  if (!some) return; const wood = (i, way = 'y') => { const k = timber(f, WOOD, way, i * 2.3), t = 0.86 + 0.26 * chance(i * 1.9 + 3); return { ...k, color: k.color.map((v) => v * t) }; };
  const g = f.across(far - 0.05, 0, 1), put = (h, { at, posts, pairs }) => {
    for (const [i, [u, y, z]] of posts.entries()) block(m, h, u - 0.045, u + 0.045, at - 0.045, at + 0.045, y, z, wood(i + at), { c: 0.006, back: true });
    for (const [i, [u0, y0, u1, y1, drop, n]] of pairs.entries()) {
      const S = (y1 - y0) / (u1 - u0), way = ([u, p, y]) => [u, p, y + y0 + (u - u0) * S]; block(m, h, u0 - 0.05, u1 + 0.05, at - 0.06, at + 0.06, -0.035, 0.005, wood(i + 5, 'u'), { c: 0.005, back: true, way }); block(m, h, u0, u1, at - 0.022, at + 0.022, -0.1, -0.035, wood(i + 6, 'u'), { c: 0.004, back: true, way }); block(m, h, u0, u1, at - 0.022, at + 0.022, -drop, -drop + 0.07, wood(i + 7, 'u'), { c: 0.004, back: true, way });
      if (fine) for (let k = 1; k < n; k++) { const u = u0 + ((u1 - u0) * k) / n; block(m, h, u - 0.019, u + 0.019, at - 0.019, at + 0.019, -drop + 0.06, -0.09, wood(k + i * 9), { c: 0.003, back: true, way }); } }
  };
  put(f, { at: o + 0.05, posts: [[6.27, 18.98, 20.3], [6.89, 19.0, 20.3], [7.73, 18.7, 19.88]], pairs: [[6.27, 20.33, 6.89, 20.33, 0.87, 6], [6.89, 20.33, 7.73, 19.88, 0.9, 7]] });
  put(g, { at: 0, posts: [[-3.2, 18.0, 19.3], [-2.36, 18.6, 19.68], [-0.05, 18.8, 19.68]], pairs: [[-3.2, 19.3, -2.36, 19.71, 0.92, 7], [-2.36, 19.71, -0.05, 19.71, 0.86, 17]] });
}

// The drive's height: level along the house, falling to the road and to the right.
const US = [-0.1, 4, 8, 12], OS = [0, 2.24, 4, 6, 8.2], HIGH = [[18.33, 18.33, 18.25, 18.15], [18.24, 18.19, 18.08, 17.85], [18.14, 18.1, 17.85, 17.35], [18.08, 17.98, 17.4, 16.8], [17.95, 17.6, 16.95, 16.6]];
const lie = (u, o) => { const i = Math.max(0, Math.min(US.length - 2, US.findIndex((v) => v > u) - 1 < 0 ? (u >= US.at(-1) ? US.length - 2 : 0) : US.findIndex((v) => v > u) - 1)), j = Math.max(0, Math.min(OS.length - 2, OS.findIndex((v) => v > o) - 1 < 0 ? (o >= OS.at(-1) ? OS.length - 2 : 0) : OS.findIndex((v) => v > o) - 1)), s = (u - US[i]) / (US[i + 1] - US[i]), t = (o - OS[j]) / (OS[j + 1] - OS[j]); return (HIGH[j][i] * (1 - s) + HIGH[j][i + 1] * s) * (1 - t) + (HIGH[j + 1][i] * (1 - s) + HIGH[j + 1][i + 1] * s) * t; };
function drive(m) {
  const f = F, fine = m.level > 1, near = m.level > 2, at = (u, o, h = 0) => [u, o, lie(u, o) + h], [U0, U1, O1] = [US[0], 11.6, 8.2], h = near ? -0.012 : 0; if (m.level < 0.5) { m.flat(f, [at(U0, 0), at(U1, 0), at(U1, O1), at(U0, O1)], [0, 0, 1], DRIVE); return; }
  const us = [-0.1, 2, 4, 6, 8, 10, U1], os = [0, 2.24, 4, 6, O1]; for (let i = 1; i < us.length; i++) for (let j = 1; j < os.length; j++) for (const t of [[[0, 0], [1, 0], [1, 1]], [[0, 0], [1, 1], [0, 1]]]) m.flat(f, t.map(([p, q]) => at(us[i - 1 + p], os[j - 1 + q], h)), [0, 0, 1], near ? BED : DRIVE);
  for (let j = 1; j < os.length; j++) for (const [u, s] of [[U0, -1], [U1, 1]]) m.flat(f, [at(u, os[j - 1], -0.5), at(u, os[j], -0.5), at(u, os[j]), at(u, os[j - 1])], [s, 0, 0], BED); m.flat(f, [at(U0, O1, -0.5), at(U1, O1, -0.5), at(U1, O1), at(U0, O1)], [0, 1, 0], BED);
  const buff = (u, o) => o > 2.75 && u > 6.35 && u < 7.65 && o < 7.2; // a strip of buff paving from the foot of the steps
  if (!near) { m.flat(f, [[6.35, 2.75], [7.65, 2.75], [7.65, 7.2], [6.35, 7.2]].map(([u, o]) => at(u, o, 0.02)), [0, 0, 1], BUFF[0]); } else {
    // bricks laid in a herringbone: each pair turns the corner of the last
    const B = 0.105, taken = (u, o) => u < U0 || u > U1 || o < 0 || o > O1 || (u > P.a && u < P.b && o < P.o) || (u > 6.3 && u < 8.5 && o < P.o) || (u > 7.6 && u < 8.45 && o < 3.05) || (u > 6.35 && u < 7.65 && buff(u, o));
    for (let j = 0; j < O1 / B; j++) for (let i = 0; i < (U1 - U0) / B; i++) { const k = (((i - j) % 4) + 4) % 4; if (k !== 0 && k !== 3) continue; const [w, d] = k === 0 ? [2, 1] : [1, 2], u = U0 + i * B, o = (k === 0 ? j : j - 1) * B, e = 0.004, s = i * 3.1 + j * 7.7; if (taken(u + (w * B) / 2, o + (d * B) / 2)) continue; const c = BRICKS[Math.floor(chance(s) * 8)], t = 0.9 + 0.2 * chance(s + 2), q = 0.006 * chance(s + 5); m.flat(f, [at(u + e, o + e, q), at(u + w * B - e, o + e, q), at(u + w * B - e, o + d * B - e, q), at(u + e, o + d * B - e, q)], [0, 0, 1], { ...c, color: c.color.map((v) => v * t) }); }
    for (let o = 2.78, r = 0; o < 7.1; o += 0.16, r++) for (let u = 6.36 - 0.14 * (r % 2), i = 0; u < 7.6; u += 0.3, i++) { const p = Math.max(6.36, u), q = Math.min(7.64, u + 0.29); if (q - p < 0.03 || (q > 7.6 && o < 3.0)) continue; const c = BUFF[Math.floor(chance(r * 3.3 + i) * 4)], t = 0.86 + 0.24 * chance(r + i * 5.1); m.flat(f, [at(p, o, 0.006), at(q, o, 0.006), at(q, o + 0.15, 0.006), at(p, o + 0.15, 0.006)], [0, 0, 1], { ...c, color: c.color.map((v) => v * t) }); }
  }
  // the low wall of rough granite along its left edge, earth and stones behind it
  const g = f.across(0.02, 0, 1), top = 18.56, w = 4.25; m.box(f, -0.62, -0.05, 0.35, w - 0.05, 17.6, top - 0.05, EARTH, { back: true }); if (!fine) return; const face = (g2, a, b, o, y0, y1, seed) => { for (let y = y0, r = 0; y < y1 - 0.05; r++) { const e = Math.min(0.14 + 0.1 * chance(seed + r * 5.3), y1 - y + 0.02); for (let u = a - 0.1 * chance(seed + r), k = 0; u < b; k++) { const l = 0.18 + 0.24 * chance(seed + k * 3.7 + r * 9.1); faced(m, g2, Math.max(a, u) + 0.006, Math.min(b, u + l) - 0.006, o - 0.06, y + 0.006, y + e - 0.006, 0.09, seed + k * 7 + r * 31, STONES[Math.floor(chance(seed + k * 1.9 + r * 4.3) * 6)]); u += l; } y += e; } };
  face(g, -w, -0.35, 0, 18.0, top, 3); face(f, -0.62, 0, w, 17.95, top, 60);
  for (let o = 0.38, r = 0; o < w - 0.06; r++) { const l = 0.2 + 0.2 * chance(r * 4.1); for (const [k, p, q] of [[0, -0.64, -0.34], [1, -0.36, 0.05]]) { const z = r * 2.7 + k * 9; cobble(m, f, (p + q) / 2, o + l / 2 + 0.05 * k, top - 0.03 + 0.03 * chance(z), [l * 1.12, (q - p) * 1.12, 0.13 + 0.07 * chance(z + 3)], Math.PI / 2 + Math.atan2(f.t[1], f.t[0]) + 0.3 * (chance(z + 1) - 0.5), z, STONES[Math.floor(chance(z + 2) * 6)]); } o += l; }
}

export const NORTHWETHEL = { 85826213: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); porch(m); steps(m); drive(m); }, 992580433: () => {} }; // the map's second outline is the house's other half
