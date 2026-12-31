// A wall of beach boulders laid dry, stone by stone, as they stand round the old gardens of St Agnes (P47, P250): courses that keep no true line, big round stones along the top.
import { boulder, chance, cobble } from './kit.js';

// m: the maker; f: a frame; line: [[u, o, foot, top], ...] along the wall's middle; side: 1 shows its left face as the line runs, -1 its right one.
// round: smooth boulders in place of knocked ones (P820), for a wall people walk along; its looks' colours are then its tones.
// Only the shown face and the top are laid: behind them stands the low core of the mapped wall, or the earth of a bank.
export function boulderWall(m, f, line, { looks, side = 1, wide = 0.6, size = 0.42, seed = 1, round = false }) {
  if (m.level < 2) return; const runs = line.slice(1).map((b, i) => Math.hypot(b[0] - line[i][0], b[1] - line[i][1])), long = runs.reduce((s, l) => s + l, 0);
  const at = (d) => { let k = 0; while (k < runs.length - 1 && d > runs[k]) d -= runs[k++]; const [a, b] = [line[k], line[k + 1]], t = Math.min(1, Math.max(0, d / runs[k])), e = [(b[0] - a[0]) / runs[k], (b[1] - a[1]) / runs[k]], w = [f.t[0] * e[0] + f.n[0] * e[1], f.t[1] * e[0] + f.n[1] * e[1]]; return { p: a.map((v, i) => v + (b[i] - v) * t), n: [-e[1] * side, e[0] * side], turn: Math.atan2(w[1], w[0]) }; };
  const high = Math.max(...line.map((p) => p[3] - p[2])), rows = Math.max(2, Math.round(high / (size * 0.62)));
  for (let r = 0; r <= rows; r++) for (let d = -0.2 * chance(r * 3.1 + seed), i = 0; d < long; i++) {
    const q = chance(i * 3.7 + r * 17.3 + seed), last = r === rows, l = size * (0.62 + 0.75 * q) * (last ? 1.05 : 1), { p, n, turn } = at(Math.min(long, Math.max(0, d + l / 2))), rise = (p[3] - p[2]) / rows, back = last ? -0.02 : wide / 2 - 0.17 - 0.03 * r;
    const y = last ? p[3] - 0.1 : p[2] + rise * (r + 0.35), jump = 0.09 * (chance(i * 9.1 + r + seed) - 0.5), o = last ? wide * (0.75 + 0.3 * q) : 0.42;
    const at3 = [p[0] + n[0] * back, p[1] + n[1] * back], box = [l * 1.12, o, last ? 0.24 + 0.16 * chance(i + seed) : rise * (1.15 + 0.35 * chance(i * 2.3 + r))], way = turn + 0.3 * (q - 0.5); d += l * 0.97;
    if (round) boulder(m, f, ...at3, y + jump - box[2] / 2, box, way, i * 5 + r + seed, { tones: looks.map((k) => k.color), sides: [11, 6] }); else cobble(m, f, ...at3, y + jump, box, way, i * 5 + r + seed, looks[Math.floor(chance(i * 7.7 + r * 3.3 + seed) * looks.length)]);
  }
}
