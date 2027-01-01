// Flat-roofed stone blocks behind a parapet, as a tower or a castellated wing has, and the stone-mullioned windows that go with them.
import { Frame } from '../parts.js';
import { block } from '../kit.js';
import { between, gloss, of } from './basics.js';
import { corbelRow } from './church.js';
import { laidWall } from './walls.js';

const DRESSED = of('concrete', 0xa39783), ROOFING = of('concrete', 0x5f6564), SHOWN = of('render', 0xe6e5df);

// Long and short stones up both ends of a wall from 0 to `long`, as `blocks` for `laidWall`: y0 to y1, each about `high`, keeping off `holes`.
export function endStones(long, y0, y1, { high = 0.36, reach = [0.52, 0.3], holes = [] } = {}) {
  const n = Math.max(1, Math.round((y1 - y0) / high)), h = (y1 - y0) / n, out = [];
  for (let i = 0; i < n; i++) for (const s of [0, 1]) { const w = reach[(i + s) % 2], a = s ? long - w : 0, b = a + w, y = y0 + i * h; if (!holes.some((q) => q.u0 < b + 0.05 && q.u1 > a - 0.05 && q.y0 < y + h && q.y1 > y)) out.push([a, b, y + 0.006, y + h - 0.006]); }
  return out;
}

// A flat-roofed block of stone on a convex plan (the tower of Tresco Abbey, P222, P1104): its corners in order, each wall's left end first as it is seen from outside. Every wall is made by `laidWall`, with quoins up its ends.
// walls[i]: what `laidWall` takes, with holes(side) if they depend on its length, `none` for a wall hidden in another, y0 of its own; stone: what the others are of. band: { y, out, high, w, every }: where the parapet begins to stand `out` from the wall, over a row of corbels `high`, each w wide, one every so many metres.
// strings: [{ y, out, high, gaps(i) => [[a, b], ...] }]: level courses standing out of every wall, left out at `gaps`. sunk: how deep the roof lies under the parapet's head; lining: what the parapet is inside; quoin: { high, reach } or null.
export function parapetBlock(m, plan, { y0, top, stone, walls = [], band = null, strings = [], sunk = 0.5, roof = ROOFING, cope = DRESSED, lining = null, thick = 0.36, quoin = {}, dressed = DRESSED, seed = 1 }) {
  const n = plan.length, out = band?.out ?? 0, head = band ? band.y : top, far = m.level < 1;
  plan.forEach((p, i) => {
    const w = walls[i] ?? {}; if (w.none) return; const { f, long } = between(p, plan[(i + 1) % n]), holes = typeof w.holes === 'function' ? w.holes(long) : w.holes ?? [], own = w.stone || w.look || w.worn || w.hewn ? w : { ...w, stone }, foot = w.y0 ?? y0;
    laidWall(m, f, { u0: 0, u1: long, y0: foot, top: [[0, head], [long, head]] }, { ...own, holes, block: own.block ?? dressed, blocks: [...(own.blocks ?? []), ...(quoin ? endStones(long, foot, head, { ...quoin, holes }) : [])] }, 1, seed + i * 11);
    if (band) {
      laidWall(m, f, { u0: -out, u1: long + out, o: out, y0: band.y, top: [[-out, top], [long + out, top]] }, { stone: own.stone ?? stone }, 1, seed + 5 + i * 11); m.flat(f, [[-out, out, band.y], [long + out, out, band.y], [long + out, 0, band.y], [-out, 0, band.y]], [0, 0, -1], dressed);
      if (m.level > 1 || (!far && (band.every ?? 0.64) > 0.55)) { const k = Math.max(2, Math.round(long / (band.every ?? 0.64)) + 1); corbelRow(m, f, { u0: 0, u1: long, n: k, w: band.w ?? 0.2, y0: band.y - band.high, y1: band.y, o1: out - 0.01, look: dressed, gap: (own.stone ?? stone).look, seed: seed + i }); }
    }
    for (const s of strings) { if (far) break; let a = -s.out; for (const [b, c] of [...(s.gaps?.(i) ?? []), [long + s.out, 0]]) { if (b - a > 0.05) { m.box(f, a, b, -0.05, s.out, s.y - s.high, s.y, dressed, { under: true }); m.flat(f, [[a, s.out, s.y], [b, s.out, s.y], [b, 0, s.y + s.out * 0.9], [a, 0, s.y + s.out * 0.9]], [0, 0.5, 1], dressed); } a = c; } }
    if (!far) m.box(f, -out - 0.03, long + out + 0.03, -thick, out + 0.05, top - 0.01, top + 0.1, cope, { under: true, back: true });
    if (sunk > 0.05 && !far) m.flat(f, [[thick, -thick, top - sunk], [long - thick, -thick, top - sunk], [long - thick, -thick, top], [thick, -thick, top]], [0, -1, 0], lining ?? (own.stone ?? stone).look);
  });
  m.flat(new Frame(0, 0, 1, 0), plan.map((p) => [p[0], p[1], far ? top - 0.05 : top - sunk]), [0, 0, 1], { ...roof, whole: true });
}

// The bare hole for a wall that `stoneLights` fills.
export const stoneHole = ({ u0, u1, y0, y1, deep = 0.2 }) => ({ u0, u1, y0, y1, style: null, sill: false, deep });

// A window of two or more lights between square stone mullions, under a deep lintel that rests on small corbels and over a slab (Tresco Abbey, P222): `lights` how many, `open` which of them has its casement standing ajar, `stone` its dressings.
// lintel: how far it reaches past each side, and how high; white: which lights have white frames, all if none is given, the others being glazed straight into the stone.
export function stoneLights(m, f, o, { u0, u1, y0, y1, deep = 0.2, lights = 2, mullion = 0.15, lintel = [0.24, 0.36], slab = 0.1, stone = DRESSED, paint = gloss(0xeeeeea), open = [], white = null, seed = 1 }) {
  const far = m.level < 2, w = (u1 - u0 - mullion * (lights - 1)) / lights, back = o - deep;
  if (m.level < 1) { m.window(f, o + 0.15, { u0, u1, y0, y1, style: lights, paint }); return; }
  for (let i = 0; i < lights; i++) {
    const a = u0 + i * (w + mullion), own = !white || white.includes(i); m.window(f, back + 0.02, { u0: a, u1: a + w, y0, y1, style: 'one', make: 'casement', paint: own ? paint : stone, frame: own ? 0.05 : 0.02, ajar: open.includes(i) ? 0 : false });
    if (i) { if (far) m.flat(f, [[a - mullion, o - 0.04, y0], [a, o - 0.04, y0], [a, o - 0.04, y1], [a - mullion, o - 0.04, y1]], [0, 1, 0], stone); else block(m, f, a - mullion, a, back, o - 0.03, y0, y1, stone, { c: 0.02 }); }
  }
  m.box(f, u0 - lintel[0], u1 + lintel[0], o - 0.1, o + 0.03, y1, y1 + lintel[1], stone, { under: true }); m.box(f, u0 - 0.1, u1 + 0.1, back, o + 0.07, y0 - slab, y0, stone, { under: true });
  if (!far) for (let i = 0; i <= lights; i++) { const c = i === 0 ? u0 - 0.05 : i === lights ? u1 + 0.05 : u0 + i * (w + mullion) - mullion / 2; block(m, f, c - 0.06, c + 0.06, o - 0.05, o + 0.045, y1 - 0.13, y1, stone, { c: 0.02 }); }
}

// A maker for a big house at the light level, where every cut round a window counts: its walls are whole, and the windows stand just before them (Tresco Abbey has 60). From nearer it is `m` itself.
export function uncutWalls(m) {
  if (m.level >= 1) return m; const own = Object.create(m);
  own.wall = (f, { holes = [], ...w }) => { m.wall(f, w); for (const h of holes) if (h.style) m.window(f, (w.o ?? 0) + 0.15, h); };
  return own;
}
