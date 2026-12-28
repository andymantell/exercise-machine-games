// Roof shapes. A block is a rectangle with a roof: { x, z, a, l, w, roof, turn, eave, ridge }, centre in metres,
// a = radians of its long axis from +x towards +z, heights above the building's base. tools/scenery/blocks.py fits them.
export const ROOFS = ['flat', 'gable', 'hip', 'lean', 'half-hip'];
const OVER = 0.22; // m the slates run past the wall

// The block's own axes with the ridge along u: { cu, su, hl, hw } half length and half width.
function axes(b) {
  const a = b.a + (b.turn * Math.PI) / 2, odd = b.turn % 2 === 1;
  return { cu: Math.cos(a), su: Math.sin(a), hl: (odd ? b.w : b.l) / 2, hw: (odd ? b.l : b.w) / 2 };
}

// Roof height over a point, or -1 when it is outside the block (with `slack` metres to spare).
export function roofAt(b, x, z, slack = 0.12) {
  const { cu, su, hl, hw } = axes(b), dx = x - b.x, dz = z - b.z;
  const u = dx * cu + dz * su, v = -dx * su + dz * cu;
  if (Math.abs(u) > hl + slack || Math.abs(v) > hw + slack) return -1;
  let s = 0;
  if (b.roof === 1) s = 1 - Math.abs(v) / hw;
  else if (b.roof === 2) s = Math.min(1 - Math.abs(v) / hw, (hl - Math.abs(u)) / hw);
  else if (b.roof === 4) s = Math.min(1 - Math.abs(v) / hw, 0.5 + (hl - Math.abs(u)) / hw);
  else if (b.roof === 3) s = (hw - v) / (2 * hw);
  return b.eave + (b.ridge - b.eave) * Math.min(1, Math.max(0, s));
}

// The four corners of a block, in order round it.
export function corners(b) {
  const { cu, su, hl, hw } = axes(b);
  return [[-hl, -hw], [hl, -hw], [hl, hw], [-hl, hw]].map(([u, v]) => [b.x + u * cu - v * su, b.z + u * su + v * cu]);
}

// The roof's faces, each a list of [x, y, z] wound to face up and out, y above the base.
export function roofFaces(b) {
  const { cu, su, hl, hw } = axes(b), H = b.ridge - b.eave;
  const p = (u, v, y) => [b.x + u * cu - v * su, b.eave + y, b.z + u * su + v * cu];
  const slope = H / (b.roof === 3 ? 2 * hw : hw), o = OVER, L = hl + (b.roof === 2 ? o : 0.08), W = hw + o, e = -slope * o;
  if (b.roof === 0) return [[p(-hl, -hw, 0), p(-hl, hw, 0), p(hl, hw, 0), p(hl, -hw, 0)]];
  if (b.roof === 1) return [
    [p(-L, W, e), p(L, W, e), p(L, 0, H), p(-L, 0, H)],
    [p(L, -W, e), p(-L, -W, e), p(-L, 0, H), p(L, 0, H)],
  ];
  if (b.roof === 3) return [[p(-L, W, e), p(L, W, e), p(L, -W, H - e), p(-L, -W, H - e)]];
  if (b.roof === 4) { // the gables clipped half way up
    const m = hw / 2, R = Math.max(0, L - m), h = H / 2;
    return [
      [p(-L, W, e), p(L, W, e), p(L, m, h), p(R, 0, H), p(-R, 0, H), p(-L, m, h)],
      [p(L, -W, e), p(-L, -W, e), p(-L, -m, h), p(-R, 0, H), p(R, 0, H), p(L, -m, h)],
      [p(L, m, h), p(L, -m, h), p(R, 0, H)],
      [p(-L, -m, h), p(-L, m, h), p(-R, 0, H)],
    ];
  }
  const r = Math.max(0, hl - hw); // half length of a hipped roof's ridge
  return [
    [p(-L, W, e), p(L, W, e), p(r, 0, H), p(-r, 0, H)],
    [p(L, -W, e), p(-L, -W, e), p(-r, 0, H), p(r, 0, H)],
    [p(L, W, e), p(L, -W, e), p(r, 0, H)],
    [p(-L, -W, e), p(-L, W, e), p(-r, 0, H)],
  ];
}

// Where along the segment p -> q (0..1) a block's ridge or edges cross it, so a wall's top follows the gable.
export function breaks(b, p, q, out) {
  const { cu, su, hl, hw } = axes(b);
  const v = (r) => -(r[0] - b.x) * su + (r[1] - b.z) * cu, u = (r) => (r[0] - b.x) * cu + (r[1] - b.z) * su;
  const add = (f0, f1, at) => { if ((f0 - at) * (f1 - at) < 0) out.push((at - f0) / (f1 - f0)); };
  const v0 = v(p), v1 = v(q), u0 = u(p), u1 = u(q);
  add(v0, v1, 0); add(v0, v1, hw); add(v0, v1, -hw); add(u0, u1, hl); add(u0, u1, -hl);
  if (b.roof === 4) { add(v0, v1, hw / 2); add(v0, v1, -hw / 2); }
  if (b.roof === 2) { add(u0, u1, hl - hw); add(u0, u1, hw - hl); }
}
