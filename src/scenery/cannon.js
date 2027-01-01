// A ship's gun of about 1800 on its truck carriage, as they stand about the islands (P1481): a black iron barrel in rings, stepped wooden cheeks, four solid wooden wheels, the front pair larger.
// The middle of its front axle stands at u, o in the frame f, its muzzle turned by `turn` from straight out (+o) towards -u; the ground is y. Sizes are the ones that photograph gave: 1.55 m of barrel, 0.91 m
// over the wheels. up: how far the barrel is raised, in radians; high: its middle line over the ground; size: the whole gun smaller or larger; iron: pierced iron wheels in place of wooden ones; woods: its cheeks, its cross pieces and its axle trees; plug: the colour of the bung in its muzzle, if it has one.
import { PAINTS, block, timber } from './kit.js';
import { Frame, lin } from './parts.js';
import { LAYER } from './textures.js';

const gloss = (hex, as, door) => ({ ...PAINTS[as], color: lin(hex), door }), IRON = gloss(0x1b1c1e, 'black', 120), BOLT = gloss(0x2a2826, 'black', 150), DARK = { layer: LAYER.concrete, color: lin(0x060606) };

// Something turned on a lathe that does not stand upright: rings [along, radius] about a line from `from` in the direction `way`, smooth as lathe() in mesh.js.
function spun(mesh, from, way, rings, sides, look) {
  const l = Math.hypot(...way), d = way.map((v) => v / l), a0 = Math.abs(d[1]) < 0.9 ? [d[2], 0, -d[0]] : [1, 0, 0], k = Math.hypot(...a0), a = a0.map((v) => v / k), b = [d[1] * a[2] - d[2] * a[1], d[2] * a[0] - d[0] * a[2], d[0] * a[1] - d[1] * a[0]];
  for (let r = 1; r < rings.length; r++) {
    const [s0, r0] = rings[r - 1], [s1, r1] = rings[r], q = Math.hypot(r1 - r0, s1 - s0) || 1, out = (s1 - s0) / q, on = (r0 - r1) / q, at = mesh.vertices;
    for (let i = 0; i <= sides; i++) {
      const t = (i / sides) * Math.PI * 2, e = a.map((v, j) => v * Math.cos(t) + b[j] * Math.sin(t));
      for (const [s, R] of [[s0, r0], [s1, r1]]) { mesh.position.push(...from.map((v, j) => v + d[j] * s + e[j] * R)); mesh.normal.push(...e.map((v, j) => v * out + d[j] * on)); mesh.color.push(...look.color); mesh.uv.push(t * Math.max(r0, r1), s); mesh.face.push(0, 0); mesh.kind.push(look.layer, look.open ?? 0, 0, look.door ?? 0); }
      if (i) { const p = at + i * 2; mesh.index.push(p - 2, p, p - 1, p, p + 1, p - 1); }
    }
  }
}

export function cannon(m, f, u, o, y, { turn = 0, up = 0.284, size = 1, high = 1.007, iron = false, woods = [0x403831, 0x564a3f, 0x463a30], plug = null } = {}) {
  const from0 = m.mesh.position.length, k0 = (high - 0.36) / 0.647, H = (h) => (h > 0.36 ? 0.36 + (h - 0.36) * k0 : h); // H: the carriage's own heights, lower where the gun lies lower
  gun(m, f, u, o, y, { turn, up, high, iron, H, k0, woods, plug }); if (size !== 1) { const [x, , z] = f.at(u, o, 0), P = m.mesh.position; for (let i = from0; i < P.length; i += 3) { P[i] = x + (P[i] - x) * size; P[i + 1] = y + (P[i + 1] - y) * size; P[i + 2] = z + (P[i + 2] - z) * size; } }
}
function gun(m, f, u, o, y, { turn, up, high, iron, H, k0, woods, plug }) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.n[0] * c - f.t[0] * s, f.n[1] * c - f.t[1] * s), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2; // g: u forward to the muzzle, o across
  const from = -0.047, ce = Math.cos(up), se = Math.sin(up), on = (d) => g.at(from + ce * d, 0, y + high + se * d), along = [g.t[0] * ce, se, g.t[1] * ce], sides = near ? 28 : fine ? 12 : 6;
  if (!some) { m.mesh.bar(on(-0.68), on(0.87), 0.14, IRON, 5); m.box(g, -1, 0.2, -0.35, 0.35, y, y + H(0.7), timber(g, 0x5d4c3c)); return; }
  // the barrel, from the knob at its breech to the muzzle, and its bore
  const rings = fine ? [[-0.87, 0.001], [-0.865, 0.03], [-0.84, 0.047], [-0.81, 0.047], [-0.785, 0.028], [-0.76, 0.026], [-0.745, 0.06], [-0.715, 0.12], [-0.7, 0.165], [-0.68, 0.178], [-0.65, 0.178], [-0.645, 0.163], [-0.42, 0.156], [-0.415, 0.166], [-0.385, 0.166], [-0.38, 0.152], [-0.02, 0.143], [-0.015, 0.153], [0.02, 0.153], [0.025, 0.136], [0.26, 0.129], [0.265, 0.137], [0.29, 0.137], [0.295, 0.121], [0.62, 0.104], [0.625, 0.113], [0.65, 0.113], [0.655, 0.103], [0.74, 0.108], [0.8, 0.126], [0.835, 0.134], [0.855, 0.133], [0.872, 0.122], [0.872, 0.05]] : [[-0.8, 0.04], [-0.7, 0.165], [0.65, 0.108], [0.85, 0.134], [0.87, 0.05]];
  spun(m.mesh, on(0), along, rings, sides, IRON); if (fine) spun(m.mesh, on(0), along, [[0.872, 0.05], [0.66, 0.046], [0.66, 0.001]], near ? 16 : 8, DARK); if (fine && plug !== null) spun(m.mesh, on(0), along, [[0.8, 0.1], [0.9, 0.1], [0.92, 0.085], [0.92, 0.001]], near ? 18 : 8, gloss(plug, 'white'));
  if (fine) { const p = (v) => g.at(from, v, y + high - 0.02); m.mesh.bar(p(-0.235), p(0.235), 0.048, IRON, near ? 14 : 6); }
  // two cheeks, each a plank that steps down to the tail, on two axle trees
  const cheek = [[0.1, 0.36], [0.1, 0.93], [-0.13, 0.93], [-0.17, 0.85], [-0.33, 0.83], [-0.39, 0.71], [-0.54, 0.68], [-0.6, 0.56], [-0.76, 0.52], [-0.84, 0.4], [-0.915, 0.36], [-0.915, 0.2], [-0.8, 0.2], [-0.72, 0.3], [-0.2, 0.36]].map(([p, h]) => [p, H(h)]), SIDE = timber(g, woods[0], 'u', 3), FACE = timber(g, woods[1], 'y', 5), TREE = timber(g, woods[2], 'o', 7);
  for (const e of [-1, 1]) {
    const a = e * 0.144, b = e * 0.249; // cut in upright strips, as its outline bends inwards at the steps
    const cuts = [...new Set(cheek.map((p) => p[0]))].sort((p, q) => p - q), cross = (v) => { const hit = []; cheek.forEach(([p, h], i) => { const [q, k] = cheek[(i + 1) % cheek.length]; if ((p - v) * (q - v) < 0) hit.push(h + ((k - h) * (v - p)) / (q - p)); }); return [Math.min(...hit), Math.max(...hit)]; };
    for (let i = 1; i < cuts.length; i++) { const p = cuts[i - 1], q = cuts[i], [l0, h0] = cross(p + 1e-5), [l1, h1] = cross(q - 1e-5); for (const [w, way] of [[a, -e], [b, e]]) m.flat(g, [[p, w, y + l0], [q, w, y + l1], [q, w, y + h1], [p, w, y + h0]], [0, way, 0], SIDE); }
    cheek.forEach(([p, h], i) => { const [q, k] = cheek[(i + 1) % cheek.length]; m.flat(g, [[p, a, y + h], [q, a, y + k], [q, b, y + k], [p, b, y + h]], [h === k ? 0 : k > h ? 1 : i < 11 ? 0.2 : -1, 0, i < 11 ? (i === 0 ? 0 : 1) : -1], i === 0 ? FACE : SIDE); });
    if (fine) { block(m, g, -0.13, 0.05, a < b ? a - 0.005 : b - 0.005, a < b ? b + 0.005 : a + 0.005, y + H(0.93), y + H(0.952), BOLT, { back: true }); for (const [p, h] of [[0.02, 0.6], [-0.3, 0.6], [-0.55, 0.42], [-0.8, 0.32]]) spun(m.mesh, g.at(p, b, y + H(h)), [g.n[0] * e, 0, g.n[1] * e], [[0, 0.024], [0.012, 0.022], [0.018, 0.001]], near ? 10 : 5, BOLT); spun(m.mesh, g.at(-0.42, b, y + H(0.5)), [g.n[0] * e, 0, g.n[1] * e], [[0, 0.03], [0.03, 0.03], [0.034, 0.001]], near ? 10 : 5, BOLT); }
  }
  const box = (a, b, p, q, lo, hi, look) => block(m, g, a, b, p, q, y + H(lo), y + H(hi), look, { back: true, c: 0.008 });
  box(0.0, 0.085, -0.144, 0.144, 0.36, 0.67, FACE); box(-0.1, 0.12, -0.33, 0.33, 0.16, 0.36, TREE); box(-0.99, -0.81, -0.33, 0.33, 0.1, 0.28, TREE); if (fine) { box(-0.85, -0.1, -0.144, 0.144, 0.36, 0.41, SIDE); block(m, g, 0, 1, -0.09, 0.09, 0, 1, FACE, { back: true, c: 0.006, way: ([k, p, h]) => [-0.86 + 0.42 * k, p, y + H(0.41) + h * (0.27 - 0.13 * k) * k0] }); }
  // the wheels, cut from the plank, on the round ends of the trees
  for (const [p, r] of [[0, 0.247], [-0.899, 0.19]]) for (const e of [-1, 1]) {
    const at = g.at(p, e * 0.346, y + r), out = [g.n[0] * e, 0, g.n[1] * e], W = timber(g, 0x4b4239, 'y', p + e), n = near ? 28 : fine ? 14 : 8;
    if (iron) { // cast iron wheels, a thin web with seven spokes in a broad rim, on a stout round end of the wooden tree (P232)
      spun(m.mesh, at, out, [[0, r - 0.045], [0, r - 0.008], [0.008, r], [0.11, r], [0.118, r - 0.008], [0.118, r - 0.04], [0.06, r - 0.045]], n, IRON); spun(m.mesh, at, out, [[0.05, 0.1], [0.1, 0.09], [0.1, 0.05]], n, IRON); spun(m.mesh, at, out, fine ? [[0.05, 0.072], [0.215, 0.068], [0.222, 0.055], [0.222, 0.001]] : [[0.1, 0.07], [0.2, 0.001]], near ? 16 : 7, TREE);
      for (let i = 0; i < 7; i++) { const t = (i * Math.PI * 2) / 7 + 0.2, C = Math.cos(t), S = Math.sin(t), P = (d) => g.at(p + C * d, e * 0.346 + e * 0.065, y + r + S * d); m.mesh.bar(P(0.07), P(r - 0.03), 0.024, IRON, near ? 6 : 3); } continue;
    }
    spun(m.mesh, at, out, [[0, 0.03], [0, r - 0.012], [0.012, r], [0.098, r], [0.11, r - 0.012]], n, timber(g, 0x6a5542, 'o', p * 3 + e)); spun(m.mesh, at, out, [[0.11, r - 0.012], [0.11, 0.052]], n, W); if (fine) spun(m.mesh, at, out, [[0.09, 0.052], [0.165, 0.05], [0.168, 0.001]], near ? 14 : 7, TREE);
    if (near) spun(m.mesh, at, out, [[0.11, 0.075], [0.116, 0.073], [0.116, 0.052]], 14, BOLT);
  }
}

// A garrison's gun on its iron carriage, a nine-foot barrel of about 1800 (P699, P1120): pierced cheeks of cast iron painted stone white, a brace across each, four black wheels with eight spokes, a round stone plug in the muzzle, flat granite pads under
// the wheels. The middle of its front axle stands at u, o of f, its muzzle `turn` radians round from the way f looks along (+u) towards +o; y: the ground. Sizes are fitted to both photographs, to about 2 cm.
// up: how steeply its barrel rises; high: the barrel's middle line over the ground at the axle; quoin: the look of the wedge under its breech, a wooden one say; pads: false where it stands on paving.
const CAST = { ...PAINTS.grey, color: lin(0xc9cabf), door: 120 }, PADS = { layer: LAYER.concrete, color: lin(0xa9a294) }, PLUG = { layer: LAYER.concrete, color: lin(0x9a968b) };
export function ironGun(m, f, u, o, y, { turn = 0, arms = true, up = 0.0136, high = 0.979, quoin = IRON, pads = true } = {}) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c + f.n[0] * s, f.t[1] * c + f.n[1] * s), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, axis = (d) => g.at(d, 0, y + high + up * d), way = [g.t[0], up, g.t[1]]; // g: u forward to the muzzle
  if (!some) { m.mesh.bar(axis(-1.26), axis(1.45), 0.19, IRON, 5); m.box(g, -1.4, 0.13, -0.33, 0.33, y + 0.2, y + 0.75, CAST); return; }
  const body = [[-1.47, 0.001], [-1.465, 0.03], [-1.44, 0.052], [-1.41, 0.056], [-1.38, 0.045], [-1.36, 0.034], [-1.335, 0.04], [-1.31, 0.12], [-1.285, 0.19], [-1.265, 0.215], [-1.255, 0.235], [-1.215, 0.236], [-1.205, 0.224], [-1.19, 0.222], [-0.545, 0.207], [-0.54, 0.215], [-0.51, 0.215], [-0.505, 0.204], [-0.045, 0.196], [-0.04, 0.203], [-0.01, 0.203], [-0.005, 0.194], [0.13, 0.19], [0.135, 0.197], [0.165, 0.197], [0.17, 0.186], [0.98, 0.16], [0.985, 0.167], [1.01, 0.167], [1.015, 0.158], [1.24, 0.152], [1.3, 0.16], [1.36, 0.183], [1.405, 0.203], [1.435, 0.206], [1.465, 0.198], [1.485, 0.17], [1.488, 0.13]];
  const rings = near ? body : [[-1.26, 0.001], [-1.25, 0.235], [-0.5, 0.208], [0.15, 0.194], [1.24, 0.153], [1.41, 0.205], [1.48, 0.19], [1.485, 0.001]], sides = near ? 30 : fine ? 12 : 7; spun(m.mesh, axis(0), way, rings, sides, IRON);
  if (fine) { spun(m.mesh, axis(0), way, [[1.47, 0.132], [1.525, 0.132], [1.54, 0.12], [1.54, 0.001]], near ? 24 : 10, PLUG); m.mesh.bar(g.at(-0.08, -0.38, y + high - 0.079), g.at(-0.08, 0.38, y + high - 0.079), 0.076, IRON, near ? 18 : 8); }
  if (fine) for (const e of [-1, 1]) m.flat(g, Array.from({ length: near ? 18 : 8 }, (_, i, n = near ? 18 : 8) => [-0.08 + 0.076 * Math.cos((i * 6.2832) / n), e * 0.38, y + high - 0.079 + 0.076 * Math.sin((i * 6.2832) / n)]), [0, e, 0], IRON);
  if (near) { const on = (pts, d, look) => m.flat(g, pts.map(([a, h]) => [d, -a, y + high + 0.021 + 1.54 * (up - 0.0136) + h]), [1, 0, 0], look), DUG = { layer: LAYER.concrete, color: lin(0x5f5b51) }; on(Array.from({ length: 24 }, (_, i) => [0.118 * Math.cos(i * 0.2618), 0.118 * Math.sin(i * 0.2618)]), 1.542, PLUG);
    if (arms) { on([[-0.044, 0.03], [-0.044, -0.022], [-0.028, -0.058], [0, -0.082], [0.028, -0.058], [0.044, -0.022], [0.044, 0.03]], 1.544, DUG); on([[-0.03, 0.044], [0.03, 0.044], [0.038, 0.074], [0.014, 0.088], [-0.014, 0.088], [-0.038, 0.074]], 1.544, DUG); on([[-0.036, 0.022], [-0.036, -0.02], [-0.022, -0.052], [0, -0.071], [0.022, -0.052], [0.036, -0.02], [0.036, 0.022]], 1.546, PLUG); for (const [row, h] of [[3, 0.008], [3, -0.014], [2, -0.034], [1, -0.053]]) for (let i = 0; i < row; i++) { const a = (i - (row - 1) / 2) * 0.021; on([[a - 0.006, h - 0.006], [a + 0.006, h - 0.006], [a + 0.006, h + 0.006], [a - 0.006, h + 0.006]], 1.548, DUG); } } // a shield of roundels cut on the plug, under a small crown
  }

  // each cheek out of flat bars, a plate `b - a` thick: [s, h] forward and up
  const A = 0.262, B = 0.334, rod = (p, q, w) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [(-(q[1] - p[1]) / l) * w / 2, ((q[0] - p[0]) / l) * w / 2]; return [[p[0] - n[0], p[1] - n[1]], [q[0] - n[0], q[1] - n[1]], [q[0] + n[0], q[1] + n[1]], [p[0] + n[0], p[1] + n[1]]]; };
  const plates = [[[0.04, 0.3], [0.137, 0.3], [0.13, 0.74], [0.04, 0.74]], [[-0.2, 0.71], [-0.235, 0.56], [-0.125, 0.56], [-0.07, 0.71]], [[-0.235, 0.56], [-0.215, 0.42], [-0.1, 0.42], [-0.125, 0.56]], [[-0.215, 0.42], [-0.15, 0.3], [-0.02, 0.3], [-0.1, 0.42]], [[-0.15, 0.3], [-0.12, 0.17], [-0.06, 0.11], [0.06, 0.11], [0.12, 0.17], [0.137, 0.3]], [[-0.24, 0.72], [-0.17, 0.68], [0.04, 0.68], [0.13, 0.72], [0.128, 0.915], [-0.235, 0.917]],
    rod([-0.22, 0.89], [-0.66, 0.825], 0.056), rod([-0.645, 0.845], [-0.735, 0.68], 0.07), rod([-0.72, 0.7], [-0.93, 0.7], 0.056), rod([-0.915, 0.722], [-0.975, 0.59], 0.06), rod([-0.96, 0.595], [-1.2, 0.588], 0.056), rod([-1.185, 0.61], [-1.235, 0.46], 0.06), rod([-1.22, 0.472], [-1.48, 0.468], 0.05), rod([-1.465, 0.49], [-1.48, 0.33], 0.06), rod([-1.19, 0.59], [-1.11, 0.27], 0.085), rod([-0.72, 0.7], [-0.77, 0.47], 0.085),
    rod([-1.5, 0.2], [-1.12, 0.245], 0.11), rod([-1.2, 0.235], [-0.76, 0.47], 0.105), rod([-0.79, 0.455], [-0.17, 0.72], 0.095), rod([-0.77, 0.465], [-0.14, 0.2], 0.095)];
  for (const e of [-1, 1]) for (const P of fine ? plates : [plates[0], plates[4], plates[5], plates[6], plates[17], plates[18], plates[19]]) {
    const a = e * A, b = e * B, mid = P.reduce((t, p) => [t[0] + p[0] / P.length, t[1] + p[1] / P.length], [0, 0]), face = (w, k) => m.flat(g, P.map(([p, h]) => [p, w, y + h]), [0, k, 0], CAST); face(b, e); face(a, -e);
    P.forEach((p, i) => { const q = P[(i + 1) % P.length], n = [q[1] - p[1], p[0] - q[0]], k = n[0] * ((p[0] + q[0]) / 2 - mid[0]) + n[1] * ((p[1] + q[1]) / 2 - mid[1]) > 0 ? 1 : -1; m.flat(g, [[p[0], a, y + p[1]], [q[0], a, y + q[1]], [q[0], b, y + q[1]], [p[0], b, y + p[1]]], [n[0] * k, 0, n[1] * k], CAST); });
  }
  const across = (p, h, r) => m.mesh.bar(g.at(p, -B - 0.045, y + h), g.at(p, B + 0.045, y + h), r, CAST, near ? 6 : 4), box = (a, b, p, q, lo, hi, look = CAST) => block(m, g, a, b, p, q, y + lo, y + hi, look, { back: true, c: 0.008 });
  if (fine) { across(-0.77, 0.465, 0.034); across(-0.175, 0.7, 0.034); across(-0.5, 0.66, 0.018); }
  box(-0.02, 0.12, -A, A, 0.2, 0.32); box(-1.22, -1.06, -A, A, 0.17, 0.28); if (fine) { box(-1.3, -0.62, -0.13, 0.13, 0.5, 0.57); box(-1.22, -0.86, -0.1, 0.1, 0.57, high - 0.244 - Math.max(0, up - 0.0136), quoin); }
  for (const [p, r] of [[0, 0.222], [-1.128, 0.215]]) { m.mesh.bar(g.at(p, -0.52, y + r), g.at(p, 0.52, y + r), 0.06, CAST, near ? 10 : 5); for (const e of [-1, 1]) { // wheels: a broad tyre, a thin web and eight spokes on it, and the painted end of the axle standing out
    const at = g.at(p, e * 0.5, y + r), out = [g.n[0] * e, 0, g.n[1] * e], n = near ? 30 : fine ? 14 : 8; spun(m.mesh, at, out, [[0, r - 0.045], [0, r - 0.006], [0.008, r], [0.108, r], [0.116, r - 0.006], [0.116, r - 0.034], [0.05, r - 0.045], [0.05, near ? r - 0.065 : 0.001]], n, IRON);
    if (near) { spun(m.mesh, at, out, [[0.05, r - 0.065], [0.03, r - 0.065]], n, IRON); spun(m.mesh, at, out, [[0.02, r - 0.045], [0.02, 0.001]], n, DARK); for (let i = 0; i < 8; i++) { const t = (i * Math.PI) / 4 + 0.2, C = Math.cos(t), S = Math.sin(t), P = (d) => g.at(p + C * d, e * 0.545, y + r + S * d); m.mesh.bar(P(0.06), P(r - 0.05), 0.017, IRON, 6); } }
    spun(m.mesh, at, out, [[0.05, 0.085], [0.095, 0.08], [0.1, 0.05]], near ? 20 : 8, IRON); spun(m.mesh, at, out, [[0.09, 0.05], [0.195, 0.048], [0.203, 0.04], [0.203, 0.001]], near ? 16 : 7, CAST);
    if (fine && pads) m.box(turnedPad(g, p, e * 0.56, 0.35 * e + p), -0.24, 0.24, -0.3, 0.3, y - 0.2, y + 0.012, { ...PADS, color: PADS.color.map((v) => v * (1 + 0.07 * e + 0.05 * p)) });
  } }
}
const turnedPad = (g, u, o, a) => { const [x, , z] = g.at(u, o, 0), c = Math.cos(a * 0.3), s = Math.sin(a * 0.3); return new Frame(x, z, g.t[0] * c + g.n[0] * s, g.t[1] * c + g.n[1] * s); };
