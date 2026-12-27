// Buildings from public/scenery/buildings.json: true footprints for walls, fitted roofs over them.
import { Mesh } from './mesh.js';
import { LAYER } from './textures.js';
import { breaks, roofAt, roofFaces } from './roofs.js';

export const lin = (hex) => [16, 8, 0].map((s) => { const c = ((hex >> s) & 255) / 255; return Math.round(255 * (c < 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); });

// Colours judged by eye from the reference photographs (docs/scenery.md).
export const WALLS = {
  granite: { layer: LAYER.rubble, color: lin(0xd6c8b2) },
  ashlar: { layer: LAYER.ashlar, color: lin(0xd2c8b6) },
  limewash: { layer: LAYER.limewash, color: lin(0xf3f0e6) },
  render: { layer: LAYER.render, color: lin(0xefe9da) },
  cream: { layer: LAYER.render, color: lin(0xe6d9b4) },
  grey: { layer: LAYER.render, color: lin(0xb9b6ac) },
  timber: { layer: LAYER.boards, color: lin(0x8d8579) },
  dark: { layer: LAYER.boards, color: lin(0x3f4440) },
  glass: { layer: LAYER.glasshouse, color: lin(0xc9d3d2) },
  concrete: { layer: LAYER.concrete, color: lin(0xb4afa4) },
};
export const COVERS = {
  slate: { layer: LAYER.slate, color: lin(0x7d8086) },
  scantle: { layer: LAYER.slate, color: lin(0xa09a8c) }, // slurried or lichened slate, paler
  asbestos: { layer: LAYER.slate, color: lin(0xb3afa6) },
  pantile: { layer: LAYER.pantile, color: lin(0xb8674a) },
  sheet: { layer: LAYER.sheet, color: lin(0x9aa09c) },
  green: { layer: LAYER.sheet, color: lin(0x5d7462) },
  felt: { layer: LAYER.concrete, color: lin(0x74746f) },
  glass: { layer: LAYER.glasshouse, color: lin(0xc9d3d2) },
};
const BRICK = lin(0x9a5c48);

// One building of the file, unpacked. See tools/scenery/place.py for the packing.
export function unpack(row) {
  const [id, from, to, x0, z0, base, foot, wall, cover, open, stacks, outline, blocks] = row, x = x0 / 10, z = z0 / 10, pts = [];
  for (let i = 0; i < outline.length; i += 2) pts.push([x + outline[i] / 10, z + outline[i + 1] / 10]);
  return {
    id, from, to, base: base / 10, foot: foot / 10, wall, cover, open, stacks, outline: pts,
    blocks: Array.from({ length: blocks.length / 9 }, (_, i) => {
      const b = blocks.slice(i * 9, i * 9 + 9);
      return { x: x + b[0] / 10, z: z + b[1] / 10, a: b[2] / 1000, l: b[3] / 10, w: b[4] / 10, roof: b[5], turn: b[6], eave: b[7] / 10, ridge: b[8] / 10 };
    }),
  };
}

const hash = (n) => { const s = Math.sin(n * 12.9898) * 43758.5453; return s - Math.floor(s); };

// Adds a building to a mesh. y0 is its base; walls go down to `foot`, the lowest ground round it.
export function addBuilding(mesh, b) {
  const wall = WALLS[b.wall], cover = COVERS[b.cover], pts = b.outline, n = pts.length, seed = Math.floor(hash(b.id) * 255);
  const top = (x, z) => { let y = -1; for (const k of b.blocks) y = Math.max(y, roofAt(k, x, z)); return y; };
  const eaves = Math.min(...b.blocks.map((k) => (k.roof === 3 ? (k.eave + k.ridge) / 2 : k.eave)));
  let area = 0;
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n]; area += p[0] * q[1] - q[0] * p[1]; }
  const order = area > 0 ? pts.slice().reverse() : pts; // walls face out
  let front = 0, longest = 0;
  for (let i = 0; i < n; i++) { const p = order[i], q = order[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L > longest * 1.02) { longest = L; front = i; } }
  for (let i = 0; i < n; i++) {
    const p = order[i], q = order[(i + 1) % n], len = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (len < 0.05) continue;
    const ts = [0, 1];
    for (const k of b.blocks) breaks(k, p, q, ts);
    ts.sort((a, c) => a - c);
    const at = (t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const height = ts.map((t) => { const [x, z] = at(Math.min(1 - 0.02 / len, Math.max(0.02 / len, t))), y = top(x, z); return y < 0 ? eaves : y; });
    const bays = Math.max(1, Math.floor((len - 0.6) / 3)), door = i === front && b.open ? 1 + Math.floor(hash(b.id + 5) * bays) : 0;
    for (let k = 1; k < ts.length; k++) {
      if (ts[k] - ts[k - 1] < 1e-4) continue;
      const [ax, az] = at(ts[k - 1]), [bx, bz] = at(ts[k]), u0 = ts[k - 1] * len;
      mesh.poly([[ax, b.foot, az], [bx, b.foot, bz], [bx, b.base + height[k], bz], [ax, b.base + height[k - 1], az]], {
        ...wall, face: [len, Math.max(2, eaves)], open: b.open, seed: seed + i * 7, door,
        uv: (r) => [u0 + Math.hypot(r[0] - ax, r[2] - az), r[1] - b.base],
      });
    }
  }
  for (const k of b.blocks) for (const f of roofFaces(k)) mesh.poly(f.map(([x, y, z]) => [x, y + b.base, z]), cover);
  for (let i = 0; i < b.stacks.length; i += 4) { // chimneys: x, z from the first corner, top above the base (dm), kind
    const [x, z, y, kind] = b.stacks.slice(i, i + 4), cx = pts[0][0] + x / 10, cz = pts[0][1] + z / 10, a = b.blocks[0].a + (b.blocks[0].turn * Math.PI) / 2;
    const look = kind === 1 ? { layer: LAYER.ashlar, color: BRICK } : kind === 2 ? wall : WALLS.granite, y1 = b.base + y / 10;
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
    addBuilding(cells.at(...b.outline[0]), b);
  }
}
