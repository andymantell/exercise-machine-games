// The road below St Martin's Church: the low dry wall, grey with lichen, that its tall hedge stands on, and the bank of bracken across from it (P1682, its edges traced on the laser survey's ground).
// Judged: the wall's east end, which is behind the camera; its far end, where the hedge hides it.
import { built, hexes, of } from '../kit/basics.js';
import { Frame, lin } from '../parts.js';
import { heapedWall } from '../kit/yardwalls.js';
import { plant } from '../garden.js';
import OWN from './own.gen.js';

const MAP = new Frame(0, 0, 1, 0), STONES = hexes([0x67645a, 0x727063, 0x5a574f, 0x7b786b, 0x655f50, 0x524f48, 0x6f6c5b]), FAR = of('rubble', 0x7d796c), SHAPE = { square: 0.35, rough: 0.16, cut: 5, sides: [9, 6], lichen: { color: lin(0x96987c), much: 0.4 } };

function wall(m) {
  const line = OWN.gardens['martins road wall'].map(([, x, z, y], i) => [x, z, y - 0.08, y + 1.08 + 0.07 * Math.sin(i * 2.3)]);
  if (m.level > 1) { heapedWall(m, MAP, line, { tones: STONES, side: -1, wide: 0.55, size: 0.33, seed: 7, shape: SHAPE }); return; }
  for (let i = 1; i < line.length; i++) { const [[a, b, f, t], [p, q, g, s]] = [line[i - 1], line[i]], w = new Frame(a, b, p - a, q - b), l = Math.hypot(p - a, q - b); m.box(w, 0, l, -0.3, 0, Math.min(f, g) - 0.2, (t + s) / 2, FAR, { back: true }); }
}

function growth(m) { const rows = OWN.gardens['martins road']; plant(m.mesh, m.level > 2 ? rows : rows.filter((r, i) => r[4] > 0.6 && (m.level > 1 || i % 2)), m.level > 2 ? m.level : Math.min(m.level, 1.5)); } // the small ones only from near

export const stMartinsRoad = built(wall, growth);
