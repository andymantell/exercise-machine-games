// Buildings from public/scenery/buildings.json: true footprints for walls, fitted roofs over them.
import { Mesh } from './mesh.js';
import { LAYER } from './textures.js';
import { COVERS, WALLS, lin } from './looks.js';
import { MADE } from './made/index.js';
import { Frame, LOOK, Maker, paneSeed } from './parts.js';
import { doorPaint } from './kit.js';
import { trim } from './trim.js';
import { breaks, corners, roofAt, roofFaces } from './roofs.js';

export { COVERS, WALLS, lin };

const BRICK = lin(0x9a5c48);
const BACK = 200; // in place of a door's bay: a wall with windows and no door

// Bands of another finish on a wall, in the order of BANDS in tools/scenery/place.py: a storey hung with tiles, a plinth.
const BANDS = [{ layer: LAYER.slate, color: lin(0x8a7048) }, { layer: LAYER.slate, color: lin(0x74787a) }, { layer: LAYER.render, color: lin(0x8d9aab) }, { layer: LAYER.boards, color: lin(0x3a3f42) }, WALLS.white, WALLS.granite, WALLS.grey, { layer: LAYER.render, color: lin(0xe8dfc8) }];

const bandsOnly = (fronts) => { const out = []; for (let i = 0; i < fronts.length; i += 6) if (fronts[i + 5] >= 50 && fronts[i + 5] < 70) out.push(...fronts.slice(i, i + 6)); return out; };

// One building of the file, unpacked. See tools/scenery/place.py for the packing.
export function unpack(row) {
  const [id, from, to, x0, z0, base, foot, wall, cover, open, stacks, outline, blocks, faces = '', dormers = [], fronts = []] = row, x = x0 / 10, z = z0 / 10, pts = [];
  for (let i = 0; i < outline.length; i += 2) pts.push([x + outline[i] / 10, z + outline[i + 1] / 10]);
  return {
    id, from, to, base: base / 10, foot: foot / 10, wall, cover, open, stacks, outline: pts, faces, dormers, fronts,
    blocks: Array.from({ length: blocks.length / 9 }, (_, i) => {
      const b = blocks.slice(i * 9, i * 9 + 9);
      return { x: x + b[0] / 10, z: z + b[1] / 10, a: b[2] / 1000, l: b[3] / 10, w: b[4] / 10, roof: b[5], turn: b[6], eave: b[7] / 10, ridge: b[8] / 10 };
    }),
  };
}

const hash = (n) => { const s = Math.sin(n * 12.9898) * 43758.5453; return s - Math.floor(s); };

const within = (pts, x, z) => {
  let odd = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[j];
    if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) odd = !odd;
  }
  return odd;
};

// Walls inside the outline: where one roof ends above the next, the wall between them shows (a gable over a lower wing).
function innerWalls(mesh, b, wall, seed) {
  for (const k of b.blocks) {
    const c = corners(k), others = b.blocks.filter((o) => o !== k);
    for (let i = 0; i < 4; i++) {
      const p = c[(i + 1) % 4], q = c[i], len = Math.hypot(q[0] - p[0], q[1] - p[1]), ts = [0, 1];
      const nx = -(q[1] - p[1]) / len, nz = (q[0] - p[0]) / len; // out of the block
      const at = (t, off) => [p[0] + (q[0] - p[0]) * t + nx * off, p[1] + (q[1] - p[1]) * t + nz * off];
      const own = (t) => roofAt(k, ...at(t, 0)), next = (t) => Math.max(-1, ...others.map((o) => roofAt(o, ...at(t, 0.15), 0)));
      for (const o of [...others, k]) breaks(o, at(0, 0.15), at(1, 0.15), ts);
      for (let j = 0, n = b.outline.length; j < n; j++) { // where the outline crosses
        const [ax, az] = b.outline[j], [bx, bz] = b.outline[(j + 1) % n], [px, pz] = at(0, 0.15), [qx, qz] = at(1, 0.15);
        const d = (qx - px) * (bz - az) - (qz - pz) * (bx - ax), t = ((ax - px) * (bz - az) - (az - pz) * (bx - ax)) / d, s = ((ax - px) * (qz - pz) - (az - pz) * (qx - px)) / d;
        if (t > 0 && t < 1 && s >= 0 && s <= 1) ts.push(t);
      }
      ts.sort((a, z) => a - z);
      for (let j = ts.length - 1; j > 0; j--) { // where the two roofs cross
        const a = ts[j - 1] + 1e-3, z = ts[j] - 1e-3, fa = own(a) - next(a), fz = own(z) - next(z);
        if (z > a && fa * fz < 0) ts.splice(j, 0, a + ((z - a) * fa) / (fa - fz));
      }
      for (let j = 1; j < ts.length; j++) {
        if ((ts[j] - ts[j - 1]) * len < 0.1) continue;
        const a = ts[j - 1] + 1e-3, z = ts[j] - 1e-3, mid = (a + z) / 2, low = next(mid);
        if (own(mid) - low < 0.15 || !within(b.outline, ...at(mid, 0.15))) continue;
        const [ax, az] = at(ts[j - 1], 0), [bx, bz] = at(ts[j], 0), foot = (t) => (low < 0 ? b.foot : b.base + Math.min(next(t), own(t)) - 0.05);
        mesh.poly([[ax, foot(a), az], [bx, foot(z), bz], [bx, b.base + own(z), bz], [ax, b.base + own(a), az]], { ...wall, seed, whole: true, uv: (r) => [Math.hypot(r[0] - p[0], r[2] - p[1]), r[1] - b.base] });
      }
    }
  }
}

// Windows whose lights are not all alike: a fixed pane with an opening light beside it, or small panes.
const STYLES = {
  40: { split: [0.66], vent: [0, 0.7] }, 41: { split: [0.34], vent: [0.7, 0] }, 42: { split: [0.22, 0.78], vent: [0.7, 0, 0.7] }, 43: { split: [], vent: [0.74] },
  44: { split: [0.333, 0.667], grid: [2, 3] }, 45: { split: [0.25, 0.5, 0.75], grid: [1, 3] }, 46: { split: [0.5], vent: [0.45, 0.45] }, 47: { split: [0.14, 0.5, 0.86] }, 48: { split: [0.5], grid: [2, 3] },
};

const SET_BACK = 0.12; // m a window or door stands in from the wall's face: judged, no photograph gives it

// The sides of the hole a window stands in, where this strip has the window's own edge. a, b and in from them c, e.
function reveal(mesh, a, b, c, e, y0, y1, pane, u0, u1, look) {
  const near = (s, t) => Math.abs(s - t) < 1e-3;
  if (near(u0, pane.a)) mesh.poly([[a[0], y0, a[1]], [c[0], y0, c[1]], [c[0], y1, c[1]], [a[0], y1, a[1]]], look);
  if (near(u1, pane.z)) mesh.poly([[e[0], y0, e[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [e[0], y1, e[1]]], look);
  if (near(y0, pane.y0)) mesh.poly([[a[0], y0, a[1]], [b[0], y0, b[1]], [e[0], y0, e[1]], [c[0], y0, c[1]]], look);
  if (near(y1, pane.y1)) mesh.poly([[c[0], y1, c[1]], [e[0], y1, e[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], look);
}

// One upright strip of a wall that has marks across its whole width: cut at their tops and bottoms.
function wallWithMarks(mesh, { f, a, b, u0, u1, foot, ya, yb, wall, over, strip, seed, level }) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), inX = ((b[1] - a[1]) / L) * SET_BACK, inZ = (-(b[0] - a[0]) / L) * SET_BACK;
  const roof = Math.min(ya, yb), ys = [foot, ...over.flatMap((m) => [m.y0, m.y1]).filter((y) => y > foot + 0.02 && y < roof - 0.02), roof].sort((s, t) => s - t);
  for (let i = 1; i <= ys.length; i++) {
    const last = i === ys.length, y0 = ys[i - 1], y1 = last ? roof : ys[i];
    if (!last && y1 - y0 < 0.01) continue;
    const mid = last ? roof + 0.05 : (y0 + y1) / 2, on = over.filter((m) => m.y0 < mid && m.y1 > mid).at(-1), pane = on && on.kind < 50 ? on : null;
    if (last) { if (Math.abs(ya - yb) > 0.02) strip(roof, roof, ya, yb, on && !pane ? BANDS[on.kind - 50] : wall); continue; }
    if (!pane) { strip(y0, y0, y1, y1, on ? BANDS[on.kind - 50] : wall); continue; }
    let c = a, e = b;
    if (level > 1) {
      c = [a[0] + inX, a[1] + inZ]; e = [b[0] + inX, b[1] + inZ];
      const under = over.filter((m) => m.kind >= 50 && m.y0 < mid && m.y1 > mid).at(-1);
      reveal(mesh, a, b, c, e, y0, y1, pane, u0, u1, under ? BANDS[under.kind - 50] : wall);
      continue; // its frame and glass come later, in one piece
    }
    mesh.poly([[c[0], y0, c[1]], [e[0], y0, e[1]], [e[0], y1, e[1]], [c[0], y1, c[1]]], {
      ...wall, color: (pane.kind === 20 ? doorPaint(f, pane.a, pane.y0) : LOOK.white).color, whole: true, open: 6, door: STYLES[pane.kind] ? STYLES[pane.kind].split.length + 1 : pane.kind, seed: Math.floor(pane.kind / 10) === 2 ? seed : paneSeed(pane.a, pane.y0), face: [pane.z - pane.a, pane.y1 - pane.y0],
      uv: (r) => [u0 - pane.a + (Math.hypot(r[0] - c[0], r[2] - c[1]) > (u1 - u0) / 2 ? u1 - u0 : 0), r[1] - pane.y0],
    });
  }
}

// A glasshouse's bones, painted white: its ridge, eaves, end slopes and the bars between the panes.
function glazing(mesh, k, base) {
  const mix = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t), up = ([x, y, z]) => [x, y + base + 0.015, z];
  for (const [a, b, c, d] of roofFaces(k).map((f) => f.map(up))) { // a to b along the eaves, d to c along the ridge
    const n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 0.75));
    for (let i = 0; i <= n; i++) mesh.bar(mix(a, b, i / n), mix(d, c, i / n), i % n ? 0.024 : 0.05, LOOK.white, 4);
    mesh.bar(a, b, 0.05, LOOK.white, 4);
    mesh.bar(d, c, 0.06, LOOK.white, 4);
  }
}

// The frames and glass of the windows read off a photograph, each in the hole wallWithMarks left for it.
function frames(mesh, p, q, marks, roof, level) {
  const f = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]), m = new Maker(mesh, level);
  for (const { a, z, y0, y1, kind } of marks) {
    const top = Math.min(y1, roof((a + z) / 2)), lights = kind % 10 || 1;
    if (kind >= 50 || top - y0 < 0.03 || z - a < 0.03) continue;
    if (kind === 20) { m.door(f, -SET_BACK, { u0: a, u1: z, y0, y1: top }); continue; }
    m.window(f, -SET_BACK, { u0: a, u1: z, y0, y1: top, style: kind > 10 && kind < 20 ? 'tall' : STYLES[kind] ?? lights });
    if (kind < 30 && top - y0 > 0.3) m.box(f, a - 0.07, z + 0.07, -0.02, 0.06, y0 - 0.08, y0, LOOK.coping, { under: true });
  }
}

// A dormer read off a photograph: its window's sill, its width, and the height from sill to its top. One whose sill is under the
// eaves rises out of the wall itself; the rest stand a little way up the slope.
function readDormer(m, { f, u, w, y0, h, kind }, b, top, cover) {
  const roof = (o) => { const [x, , z] = f.at(u, o, 0); return b.base + top(x, z); }, gabled = kind < 80, o = y0 < Math.max(roof(-0.05), roof(-0.4)) - 0.5 ? 0.14 : -0.6;
  if (o < 0) { const lift = Math.max(0, roof(o) + 0.1 - y0); y0 += lift; h -= lift; }
  const high = gabled ? h * 0.62 : h - 0.28; let into = 0.4;
  while (into < 6 && roof(o - into) < y0 + h && top(...f.at(u, o - into, 0).filter((_, i) => i !== 1)) > 0) into += 0.2;
  const foot = o > 0 ? 0.12 : Math.max(0.1, y0 - roof(o) + 0.1);
  m.dormer(f, o, { foot, u0: u - w / 2, u1: u + w / 2, y0, y1: y0 + high, peak: gabled ? h - high - 0.16 : 0, into, wide: gabled ? 0.13 : 0.2, style: kind % 10, look: gabled ? undefined : BANDS[3], cover });
}

// Adds a building to a mesh. y0 is its base; walls go down to `foot`, the lowest ground round it.
// level 0 is for where a metre is under a pixel: no dormers or chimneys, and its windows by rule. 0.5 is 1 without what is too small to see from
// 350 m or so: gardens are lumps of colour (garden.js). 1 has all we know, drawn
// flat. 2 is for close to: windows and doors read off a photograph stand in from the wall.
export function addBuilding(mesh, b, level = 1, year = 9999) {
  const made = level > 0 ? MADE[b.id] : null; // by hand from photographs: the whole of it, or { edit, add } to what follows
  if (typeof made === 'function') { made(mesh, level, b, Maker, year); return; }
  if (made?.edit) b = made.edit(b);
  if (level === 0) b = { ...b, dormers: [], stacks: [], fronts: bandsOnly(b.fronts ?? []) };
  const { faces = '', fronts = [] } = b, read = [], dormers = fronts.some((v, i) => i % 6 === 5 && v >= 70) ? [] : b.dormers ?? [], wall = WALLS[b.wall], cover = COVERS[b.cover], pts = b.outline, n = pts.length, seed = Math.floor(hash(b.id) * 255);
  const top = (x, z) => { let y = -1; for (const k of b.blocks) y = Math.max(y, roofAt(k, x, z)); return y; };
  const eaves = Math.min(...b.blocks.map((k) => (k.roof === 3 ? (k.eave + k.ridge) / 2 : k.eave)));
  let area = 0;
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n]; area += p[0] * q[1] - q[0] * p[1]; }
  const order = area > 0 ? pts.slice().reverse() : pts; // walls face out
  const edge = (i) => +(faces[area > 0 ? (2 * n - 2 - i) % n : i] ?? 2); // 0 joined to the next building, 1 gable end, 2 back or side, 3 front
  for (let i = 0; i < n; i++) {
    const p = order[i], q = order[(i + 1) % n], len = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (len < 0.05) continue;
    const ts = [0, 1], marks = []; // what a photograph shows on this wall: { a, z } along it, { y0, y1 } up it
    for (let j = 0, own = area > 0 ? (2 * n - 2 - i) % n : i; j < fronts.length; j += 6) {
      const [e, mid, y, w, h, kind] = fronts.slice(j, j + 6), m = (area > 0 ? len - mid / 100 : mid / 100);
      if (e === own && kind >= 70) read.push({ f: new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]), u: m, w: w / 100, y0: b.base + y / 100, h: h / 100, kind });
      else if (e === own && (w >= 30 || kind >= 50)) marks.push({ a: Math.max(0, m - w / 200), z: Math.min(len, m + w / 200), y0: b.base + y / 100, y1: b.base + (y + h) / 100, kind });
    }
    marks.sort((s, t) => t.kind - s.kind); // bands under windows
    for (const m of marks) for (const t of [m.a / len, m.z / len]) if (t > 1e-3 && t < 1 - 1e-3) ts.push(t);
    for (const k of b.blocks) breaks(k, p, q, ts);
    ts.sort((a, c) => a - c);
    const at = (t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const height = ts.map((t) => { const [x, z] = at(Math.min(1 - 0.02 / len, Math.max(0.02 / len, t))), y = top(x, z), back = y < 0 ? top(x + ((q[1] - p[1]) / len) * 0.35, z - ((q[0] - p[0]) / len) * 0.35) : y; return back < 0 ? eaves : back; }); // a wall just clear of its block takes the roof beside it
    const low = Math.max(2, Math.min(...height)); // this wall's own eaves, which say how many floors of windows it has
    const bays = Math.max(1, Math.floor((len - 0.6) / 3)), side = edge(i), open = side && !marks.some((m) => m.kind < 50) ? b.open : 0;
    const door = side === 3 ? 1 + Math.floor(hash(b.id + 5) * bays) : side === 2 ? BACK : 0;
    for (let k = 1; k < ts.length; k++) {
      if (ts[k] - ts[k - 1] < 1e-4) continue;
      const [ax, az] = at(ts[k - 1]), [bx, bz] = at(ts[k]), u0 = ts[k - 1] * len;
      const strip = (a0, b0, a1, b1, look) => mesh.poly([[ax, a0, az], [bx, b0, bz], [bx, b1, bz], [ax, a1, az]], {
        ...look, face: [len, low], open, seed: seed + i * 7, door, whole: true,
        uv: (r) => [u0 + Math.hypot(r[0] - ax, r[2] - az), r[1] - b.base],
      });
      const ya = b.base + height[k - 1], yb = b.base + height[k], first = b.base + eaves / 2;
      const over = marks.filter((m) => m.a < u0 + 0.01 && m.z > ts[k] * len - 0.01);
      if (over.length) wallWithMarks(mesh, { f: new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]), a: [ax, az], b: [bx, bz], u0, u1: ts[k] * len, foot: b.foot, ya, yb, wall, over, strip, seed, level });
      else if (wall.hung && side > 1 && Math.min(ya, yb) > first + 0.5) { strip(b.foot, b.foot, first, first, wall); strip(first, first, ya, yb, wall.hung); }
      else if (wall === WALLS.glass) { const y = Math.min(ya, yb, b.base + 0.5); strip(b.foot, b.foot, y, y, WALLS.concrete); strip(y, y, ya, yb, wall); } // glass stands on a low wall, which goes down with the ground
      else strip(b.foot, b.foot, ya, yb, wall);
    }
    if (level > 1 && marks.length) frames(mesh, p, q, marks, (u) => { let k = 1; while (k < ts.length - 1 && ts[k] * len < u) k++; return b.base + height[k - 1] + ((height[k] - height[k - 1]) * (u / len - ts[k - 1])) / (ts[k] - ts[k - 1] || 1); }, level);
  }
  innerWalls(mesh, b, wall.hung ?? wall, seed);
  if (level > 1 && COVERS.glass !== cover) trim(mesh, b, (x, z) => within(b.outline, x, z), hash(b.id + 17), { slate: cover.layer === LAYER.slate ? cover : null, ...b.trim }, level);
  for (const k of b.blocks) for (const f of roofFaces(k)) mesh.poly(f.map(([x, y, z]) => [x, y + b.base, z]), { ...(k.cover ?? cover), whole: true, seed: 1 + (seed % 254) });
  if (level > 1 && COVERS.glass === cover) for (const k of b.blocks) if (k.roof === 1) glazing(mesh, k, b.base);
  for (const d of read) readDormer(new Maker(mesh, level), d, b, top, cover);
  made?.add?.(new Maker(mesh, level), b);
  for (let i = 0; i < dormers.length; i += 5) { // x, z from the first corner, the way it faces, width, top above the base
    const [dx, dz, da, dw, dt] = dormers.slice(i, i + 5), c = Math.cos(da / 1000), s = Math.sin(da / 1000), x = pts[0][0] + dx / 10, z = pts[0][1] + dz / 10, w = dw / 20, y1 = dt / 10;
    const y0 = top(x, z); let deep = 0.4;
    while (deep < 5 && top(x - c * deep, z - s * deep) < y1 && top(x - c * deep, z - s * deep) > 0) deep += 0.2;
    if (y0 < 0 || y1 - y0 < 0.5) continue;
    const P = (back, across, y) => [x - c * back - s * across, b.base + y, z - s * back + c * across], pitched = w < 1.1 && hash(b.id + 3) < 0.6, eave = pitched ? y1 - w * 0.55 : y1, cheek = hash(b.id + 11) < 0.5 ? WALLS.limewash : cover;
    mesh.poly([P(0, w, y0 - 0.1), P(0, -w, y0 - 0.1), P(0, -w, eave), ...(pitched ? [P(0, 0, y1)] : []), P(0, w, eave)], { ...WALLS.limewash, face: [2 * w, eave - y0], open: 5, seed, uv: (r) => [(r[2] - z) * c - (r[0] - x) * s + w, r[1] - b.base - y0] });
    mesh.poly([P(0, -w, y0 - 0.1), P(deep, -w, y1 - 0.3), P(deep, -w, eave), P(0, -w, eave)], cheek);
    mesh.poly([P(0, w, y0 - 0.1), P(deep, w, y1 - 0.3), P(deep, w, eave), P(0, w, eave)].reverse(), cheek);
    const e = w + 0.12, f = -0.15;
    if (pitched) for (const k of [1, -1]) { const q = [P(f, k * e, eave - 0.07), P(deep, k * e, eave - 0.07), P(deep, 0, y1 + 0.04), P(f, 0, y1 + 0.04)]; mesh.poly(k > 0 ? q.reverse() : q, cover); }
    else { mesh.poly([P(f, e, y1 + 0.05), P(f, -e, y1 + 0.05), P(deep, -e, y1 + 0.1), P(deep, e, y1 + 0.1)], COVERS.felt); mesh.poly([P(f, e, y1 - 0.12), P(f, -e, y1 - 0.12), P(f, -e, y1 + 0.05), P(f, e, y1 + 0.05)], WALLS.limewash); }
  }
  for (let i = 0; i < b.stacks.length; i += 4) { // chimneys: x, z from the first corner, top above the base (dm), kind
    const [x, z, y, kind] = b.stacks.slice(i, i + 4), cx = pts[0][0] + x / 10, cz = pts[0][1] + z / 10, a = b.blocks[0].a + (b.blocks[0].turn * Math.PI) / 2;
    const look = kind === 1 ? { layer: LAYER.ashlar, color: BRICK } : kind === 2 ? wall : WALLS.granite, y1 = b.base + y / 10;
    if (level > 2) { new Maker(mesh, level).chimney(new Frame(cx, cz, Math.cos(a), Math.sin(a)), { u: 0, o: 0, y0: y1 - 2, y1, l: 0.95, w: 0.62, look }); continue; }
    mesh.box({ x: cx, z: cz, a, l: 0.62, w: 0.95, y0: y1 - 2, y1, ...look });
    for (const s of [-0.22, 0.22]) mesh.box({ x: cx - Math.sin(a) * s, z: cz + Math.cos(a) * s, a, l: 0.2, w: 0.2, y0: y1, y1: y1 + 0.32, layer: LAYER.render, color: BRICK });
  }
}

// Meshes a square of `cell` metres each, so the view can leave most out.
export function meshCells(cell = 500) {
  const cells = new Map();
  return {
    all: () => cells.values(),
    at(x, z) {
      const key = `${Math.floor(x / cell)},${Math.floor(z / cell)}`;
      if (!cells.has(key)) cells.set(key, new Mesh());
      return cells.get(key);
    },
  };
}

// Adds what stood in a given year.
export function addBuildings(cells, file, year) {
  for (const row of file.buildings) {
    if ((row[1] && year < row[1]) || (row[2] && year >= row[2])) continue;
    const b = unpack(row);
    addBuilding(cells.at(...b.outline[0]), b, 1, year);
  }
}
