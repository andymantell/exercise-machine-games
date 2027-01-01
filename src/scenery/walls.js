// Field walls, sea walls and the Garrison's walls from public/scenery/walls.json (tools/scenery/walls.py):
// [kind, x, z, top, foot, width, ...] in decimetres, five numbers a post. Kind 1 is faced, low ground on its right; kind 2 is the same
// with turf and ivy grown over its top in a low bank, down to the ground behind it (the Garrison's from Hugh House to the gate: P44, P1535).
import { lin } from './buildings.js';
import { LAYER } from './textures.js';

// Field walls are grey with lichen and half grown over, and their tops are turf and ivy: from the air they are darker than the fields.
const DRY = { layer: LAYER.dry, color: lin(0x827d6c) }, TOP = { layer: LAYER.dry, color: lin(0x5d6440) }, FACED = { layer: LAYER.squared, color: lin(0xb9ac97) }, GROWN = { layer: LAYER.dry, color: lin(0x6a6c38) }, CAP = { layer: LAYER.concrete, color: lin(0xa39c8d) };

// The bank of growth across a wall: how far back from its face, as a share of its width, and how high over the stone.
const BANK = [[0.02, 0], [0.06, 0.2], [0.25, 0.36], [0.55, 0.38], [0.85, 0.22], [1.15, -0.25], [1.4, -0.9]];
const bank = ({ hi: [a, b] }, k) => { const [t, up] = BANK[k]; return [a[0] + (b[0] - a[0]) * t, a[1] + up, a[2] + (b[2] - a[2]) * t]; };

export function addWall(m, row) {
  const faced = row[0] >= 1, grown = row[0] === 2, P = [];
  for (let i = 1; i < row.length; i += 5) P.push(row.slice(i, i + 5).map((v) => v / 10));
  const n = P.length, look = faced ? FACED : DRY;
  let run = 0;
  const side = P.map(([x, z, top, foot, w], i) => { // the wall's edges at a post, square to the way it runs there
    const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    if (i) run += Math.hypot(x - a[0], z - a[1]);
    const nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L, h = w / 2, lean = faced ? (top - foot) * 0.05 : 0.06;
    return { run, hi: [[x + nx * h, top, z + nz * h], [x - nx * h, top, z - nz * h]], lo: [[x + nx * (h + lean), foot, z + nz * (h + lean)], [x - nx * (h + lean), foot, z - nz * (h + lean)]] };
  });
  for (let i = 1; i < n; i++) {
    const p = side[i - 1], q = side[i], uv = (r) => [Math.abs(r[0] - p.hi[0][0]) + Math.abs(r[2] - p.hi[0][2]) < Math.abs(r[0] - q.hi[0][0]) + Math.abs(r[2] - q.hi[0][2]) ? p.run : q.run, r[1]];
    m.poly([p.lo[0], p.hi[0], q.hi[0], q.lo[0]].reverse(), { ...look, uv });
    m.poly([p.lo[1], p.hi[1], q.hi[1], q.lo[1]], { ...look, uv });
    if (grown) for (let k = 1; k < BANK.length; k++) m.poly([bank(p, k - 1), bank(p, k), bank(q, k), bank(q, k - 1)].reverse(), { ...GROWN, uv: (r) => [r[0], r[2]] });
    else m.poly([p.hi[0], p.hi[1], q.hi[1], q.hi[0]].reverse(), { ...(faced ? CAP : TOP), uv: (r) => [r[0], r[2]] });
  }
  for (const [e, way] of [[side[0], 0], [side[n - 1], 1]]) { const f = [e.lo[0], e.lo[1], e.hi[1], e.hi[0]]; m.poly(way ? f.reverse() : f, look); }
}
