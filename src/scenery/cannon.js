// A ship's gun of about 1800 on its truck carriage, as they stand about the islands (P1481): a black iron barrel in rings, stepped wooden cheeks, four solid wooden wheels, the front pair larger.
// The middle of its front axle stands at u, o in the frame f, its muzzle turned by `turn` from straight out (+o) towards -u; the ground is y. Sizes are the ones that photograph gave: 1.55 m of barrel, 0.91 m
// over the wheels. up: how far the barrel is raised, in radians.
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

export function cannon(m, f, u, o, y, { turn = 0, up = 0.284 } = {}) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.n[0] * c - f.t[0] * s, f.n[1] * c - f.t[1] * s), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2; // g: u forward to the muzzle, o across
  const high = 1.007, from = -0.047, ce = Math.cos(up), se = Math.sin(up), on = (d) => g.at(from + ce * d, 0, y + high + se * d), along = [g.t[0] * ce, se, g.t[1] * ce], sides = near ? 28 : fine ? 12 : 6;
  if (!some) { m.mesh.bar(on(-0.68), on(0.87), 0.14, IRON, 5); m.box(g, -1, 0.2, -0.35, 0.35, y, y + 0.7, timber(g, 0x5d4c3c)); return; }
  // the barrel, from the knob at its breech to the muzzle, and its bore
  const rings = fine ? [[-0.87, 0.001], [-0.865, 0.03], [-0.84, 0.047], [-0.81, 0.047], [-0.785, 0.028], [-0.76, 0.026], [-0.745, 0.06], [-0.715, 0.12], [-0.7, 0.165], [-0.68, 0.178], [-0.65, 0.178], [-0.645, 0.163], [-0.42, 0.156], [-0.415, 0.166], [-0.385, 0.166], [-0.38, 0.152], [-0.02, 0.143], [-0.015, 0.153], [0.02, 0.153], [0.025, 0.136], [0.26, 0.129], [0.265, 0.137], [0.29, 0.137], [0.295, 0.121], [0.62, 0.104], [0.625, 0.113], [0.65, 0.113], [0.655, 0.103], [0.74, 0.108], [0.8, 0.126], [0.835, 0.134], [0.855, 0.133], [0.872, 0.122], [0.872, 0.05]] : [[-0.8, 0.04], [-0.7, 0.165], [0.65, 0.108], [0.85, 0.134], [0.87, 0.05]];
  spun(m.mesh, on(0), along, rings, sides, IRON); if (fine) spun(m.mesh, on(0), along, [[0.872, 0.05], [0.66, 0.046], [0.66, 0.001]], near ? 16 : 8, DARK);
  if (fine) { const p = (v) => g.at(from, v, y + high - 0.02); m.mesh.bar(p(-0.235), p(0.235), 0.048, IRON, near ? 14 : 6); }
  // two cheeks, each a plank that steps down to the tail, on two axle trees
  const cheek = [[0.1, 0.36], [0.1, 0.93], [-0.13, 0.93], [-0.17, 0.85], [-0.33, 0.83], [-0.39, 0.71], [-0.54, 0.68], [-0.6, 0.56], [-0.76, 0.52], [-0.84, 0.4], [-0.915, 0.36], [-0.915, 0.2], [-0.8, 0.2], [-0.72, 0.3], [-0.2, 0.36]], SIDE = timber(g, 0x403831, 'u', 3), FACE = timber(g, 0x564a3f, 'y', 5), TREE = timber(g, 0x463a30, 'o', 7);
  for (const e of [-1, 1]) {
    const a = e * 0.144, b = e * 0.249; // cut in upright strips, as its outline bends inwards at the steps
    const cuts = [...new Set(cheek.map((p) => p[0]))].sort((p, q) => p - q), cross = (v) => { const hit = []; cheek.forEach(([p, h], i) => { const [q, k] = cheek[(i + 1) % cheek.length]; if ((p - v) * (q - v) < 0) hit.push(h + ((k - h) * (v - p)) / (q - p)); }); return [Math.min(...hit), Math.max(...hit)]; };
    for (let i = 1; i < cuts.length; i++) { const p = cuts[i - 1], q = cuts[i], [l0, h0] = cross(p + 1e-5), [l1, h1] = cross(q - 1e-5); for (const [w, way] of [[a, -e], [b, e]]) m.flat(g, [[p, w, y + l0], [q, w, y + l1], [q, w, y + h1], [p, w, y + h0]], [0, way, 0], SIDE); }
    cheek.forEach(([p, h], i) => { const [q, k] = cheek[(i + 1) % cheek.length]; m.flat(g, [[p, a, y + h], [q, a, y + k], [q, b, y + k], [p, b, y + h]], [h === k ? 0 : k > h ? 1 : i < 11 ? 0.2 : -1, 0, i < 11 ? (i === 0 ? 0 : 1) : -1], i === 0 ? FACE : SIDE); });
    if (fine) { block(m, g, -0.13, 0.05, a < b ? a - 0.005 : b - 0.005, a < b ? b + 0.005 : a + 0.005, y + 0.93, y + 0.952, BOLT, { back: true }); for (const [p, h] of [[0.02, 0.6], [-0.3, 0.6], [-0.55, 0.42], [-0.8, 0.32]]) spun(m.mesh, g.at(p, b, y + h), [g.n[0] * e, 0, g.n[1] * e], [[0, 0.024], [0.012, 0.022], [0.018, 0.001]], near ? 10 : 5, BOLT); spun(m.mesh, g.at(-0.42, b, y + 0.5), [g.n[0] * e, 0, g.n[1] * e], [[0, 0.03], [0.03, 0.03], [0.034, 0.001]], near ? 10 : 5, BOLT); }
  }
  const box = (a, b, p, q, lo, hi, look) => block(m, g, a, b, p, q, y + lo, y + hi, look, { back: true, c: 0.008 });
  box(0.0, 0.085, -0.144, 0.144, 0.36, 0.67, FACE); box(-0.1, 0.12, -0.33, 0.33, 0.16, 0.36, TREE); box(-0.99, -0.81, -0.33, 0.33, 0.1, 0.28, TREE); if (fine) { box(-0.85, -0.1, -0.144, 0.144, 0.36, 0.41, SIDE); block(m, g, 0, 1, -0.09, 0.09, 0, 1, FACE, { back: true, c: 0.006, way: ([k, p, h]) => [-0.86 + 0.42 * k, p, y + 0.41 + h * (0.27 - 0.13 * k)] }); }
  // the wheels, cut from the plank, on the round ends of the trees
  for (const [p, r] of [[0, 0.247], [-0.899, 0.19]]) for (const e of [-1, 1]) {
    const at = g.at(p, e * 0.346, y + r), out = [g.n[0] * e, 0, g.n[1] * e], W = timber(g, 0x4b4239, 'y', p + e), n = near ? 28 : fine ? 14 : 8;
    spun(m.mesh, at, out, [[0, 0.03], [0, r - 0.012], [0.012, r], [0.098, r], [0.11, r - 0.012]], n, timber(g, 0x6a5542, 'o', p * 3 + e)); spun(m.mesh, at, out, [[0.11, r - 0.012], [0.11, 0.052]], n, W); if (fine) spun(m.mesh, at, out, [[0.09, 0.052], [0.165, 0.05], [0.168, 0.001]], near ? 14 : 7, TREE);
    if (near) spun(m.mesh, at, out, [[0.11, 0.075], [0.116, 0.073], [0.116, 0.052]], 14, BOLT);
  }
}
