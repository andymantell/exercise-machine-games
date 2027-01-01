// The obelisk at the top of the churchyard above Old Town Church, St Mary's, put up to one of those lost with the liner Schiller in 1875 (P1156 from close to; P1117 and P1127 show it from the church and across the bay, which gave its place and height). It stands by no house, so it is made beside the landmarks.
// O: its middle; u runs north along the terrace, o east, down the hill to the church. Heights are above mean sea level. Good to about 3 m in place and 10 % in size. Judged: the wall under its railings and the bench in front, which P1156 only hints at; the second, smaller obelisk down the slope, whose bearing P1156 gives and whose distance only follows from P1117 not showing it.
import { plant } from '../garden.js';
import { Frame } from '../parts.js';
import { chance } from '../kit.js';
import { of, turnedAt } from '../kit/basics.js';
import { graveKerb, obelisk } from '../kit/churchyard.js';
import { bowBench } from '../kit/furniture.js';
import { spearRails } from '../kit/metal.js';
import { looseStone, lineWall } from '../kit/yardwalls.js';

const O = new Frame(1068.75, -34.44, -0.432, -0.902), R = 2.09, FLOOR = 17.75, RAIL = 18.75, FOOT = 18.24, GREYED = [0xa39d8f, 0x948e80, 0xb0aa9c].map((c) => of('boards', c)), ROUGH = [0x8d8a7c, 0x7c7a6e, 0x9c998b, 0x716f63].map((c) => of('concrete', c)), EARTH = of('concrete', 0x5b5740);
export const SCHILLER_OBELISK = [1068.75, -34.44];
export function schillerObelisk(mesh, level, b, Make) {
  const m = new Make(mesh, level);
  obelisk(m, O, 0, 0, FOOT + 0.3, [[0.432, 0], [0.386, 0.845], [0.255, 0.936], [0.132, 3.825]], { cap: 0.13, tones: [0x80817f, 0x757678], lichen: [2.72, 0x38341f, 0x5c5433], spots: 0.24, grain: 0.019, lines: [[-1, 0.42, 0.74, 0.5, 5], [1, 0.25, 0.78, 0.55, 9]] });
  m.box(O, -R - 0.15, R + 0.15, -R - 0.15, R + 0.15, FLOOR - 1.9, FLOOR, EARTH, { back: true });
  if (level > 1) obelisk(m, O, 0, 0, FLOOR, [[0.76, -0.1], [0.73, FOOT + 0.27 - FLOOR], [0.69, FOOT + 0.3 - FLOOR]], { cap: 0.001, tones: [0x8a877a, 0x4e4c43], spots: 0.36, grain: 0.03, seed: 3 }); else m.box(O, -0.7, 0.7, -0.7, 0.7, FLOOR, FOOT + 0.3, ROUGH[0], { back: true });
  const S = [1073.8, -39.1]; // the second one
  { const g = new Frame(...S, -0.432, -0.902); obelisk(m, g, 0, 0, 15.0, [[0.42, 0], [0.4, 1.2], [0.3, 1.26], [0.16, 4.05]], { cap: 0.4, tones: [0x98957f, 0x7a765c], spots: 0.3, grain: 0.07, seed: 5 }); }
  plant(m.mesh, [['flatcypress', 1097.5, -64.5, 8.9, 16.5, 2.3], ['flatcypress', 1099.5, -68, 8.3, 14, 0.8]], level < 2 ? Math.min(level, 1.5) : level, true); // the two old cypresses down the slope to the north-east, where the survey has them
  if (level < 1) return;
  spearRails(m, O, [[-R, R, FLOOR, RAIL], [R, R, FLOOR, RAIL], [R, -R, FLOOR, RAIL], [-R, -R, FLOOR, RAIL], [-R, R, FLOOR, RAIL]]);
  lineWall(m, O, [[-R - 0.5, R + 0.02], [R + 0.5, R + 0.02]], { foot: 15.9, top: [FLOOR, FLOOR], wide: 0.5, seed: 4 });
  for (const s of [-1, 1]) lineWall(m, O, [[s * (R + 0.05), R - 0.2], [s * (R + 0.05), -0.6]], { foot: 16.2, top: [FLOOR, FLOOR + 0.02], wide: 0.45, seed: 9 + s });
  if (level < 2) return;
  for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.95 + 0.85 * chance(i * 3.1), l = 0.4 + 0.45 * chance(i * 5.3); looseStone(m, turnedAt(O, Math.max(-1.75, Math.min(1.75, 1.3 * r * Math.cos(a))), Math.max(-1.75, Math.min(1.75, 1.3 * r * Math.sin(a))), a + 1.57 + 0.5 * chance(i)), FLOOR - 0.06, { l, w: l * 0.7, h: 0.14 + 0.24 * chance(i * 7.7) }, ROUGH[i % 4], i + 1); }
  bowBench(m, O, -0.95, 0.75, R + 0.42, 16.05, GREYED, 0);
  graveKerb(m, O, [[-1.7, R + 1.55, 16.1], [1.7, R + 1.55, 16.1]], { wide: 0.3, deep: 0.6, long: 0.8, tones: [0x8d8a7c, 0x9c998b, 0x7c7a6e], seed: 7 });
}
