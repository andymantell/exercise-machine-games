// Finds the water Lyonesse Lady goes by between the quays, and writes it to src/boats/lyonesse/legs.gen.js. Run it again when the seabed changes: node tools/ferries/legs.mjs
// The way is the shortest over a grid of the seabed that keeps LEAST metres below mean sea level under it and SIDE metres to each side, leaning towards deeper water; then as few straight legs as keep to that.
import { readFile, writeFile } from 'node:fs/promises';
import { Heights } from '../../src/scilly/heights.js';
import { MOORING, CLEAR } from '../../src/scenery/lifeboat.js';
const root = new URL('../../', import.meta.url), map = await Heights.load(async (n) => new Response(await readFile(new URL(`public/scilly/${n}`, root))));
const STEP = 10, LEAST = 3.3, SIDE = 20, X0 = -2600, Z0 = -3800, W = 380, H = 590;
// Where each leg begins and ends: clear water off each quay, judged from the seabed there
const GATES = { mary: [300, -1070], agnes: [-1530, 1330], carn: [-630, -3258] }, LEGS = [['mary', 'agnes'], ['agnes', 'carn'], ['carn', 'mary']];
const bed = new Float32Array(W * H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) bed[j * W + i] = map.at(X0 + i * STEP, Z0 + j * STEP);
for (const [x, z] of Object.values(GATES)) for (let i = 0; i < 6; i++) await map.want(x, z, 300);
const worst = new Float32Array(W * H).fill(9), n = Math.ceil(SIDE / STEP);
for (let j = n; j < H - n; j++) for (let i = n; i < W - n; i++) { let m = -99; for (let b = -n; b <= n; b++) for (let a = -n; a <= n; a++) m = Math.max(m, bed[(j + b) * W + i + a]); if (Math.hypot(X0 + i * STEP - MOORING.x, Z0 + j * STEP - MOORING.z) < CLEAR + 40) m = 9; worst[j * W + i] = m; }
const at = ([x, z]) => Math.round((z - Z0) / STEP) * W + Math.round((x - X0) / STEP), open = (k) => worst[k] <= -LEAST;
function way(a, b) {
  const s = at(a), e = at(b), cost = new Float64Array(W * H).fill(Infinity), from = new Int32Array(W * H).fill(-1), heap = [[0, s]]; cost[s] = 0;
  const push = (v) => { let i = heap.push(v) - 1; while (i && heap[(i - 1) >> 1][0] > heap[i][0]) { const p = (i - 1) >> 1; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= heap[i][0]) break; [heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } } return t; };
  while (heap.length) {
    const [c, k] = pop(); if (k === e) break; if (c > cost[k] + 1e-9) continue;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const q = k + dx + dz * W; if (!open(q) && q !== e) continue; const w = c + Math.hypot(dx, dz) * (1 + 0.6 * Math.max(0, 1 - (-worst[q] - LEAST) / 3)); if (w < cost[q]) { cost[q] = w; from[q] = k; push([w, q]); } }
  }
  const out = []; for (let k = e; k !== -1; k = from[k]) out.push([X0 + (k % W) * STEP, Z0 + Math.floor(k / W) * STEP]); if (out.length < 2) throw new Error(`no way through from ${a} to ${b}: the worst near them is ${worst[s]} and ${worst[e]}`); out.reverse(); out[0] = a; out[out.length - 1] = b;
  const clear = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); for (let s2 = 0; s2 <= d; s2 += 5) if (!open(at([p[0] + ((q[0] - p[0]) * s2) / d, p[1] + ((q[1] - p[1]) * s2) / d])) && s2 > 25 && s2 < d - 25) return false; return true; };
  const short = [out[0]]; for (let i = 0; i < out.length - 1;) { let j = out.length - 1; while (j > i + 1 && !clear(out[i], out[j])) j--; short.push(out[j]); i = j; }
  return short;
}
let text = '// Made by tools/ferries/legs.mjs from the seabed: do not edit. Game x, z.\nexport const LEGS = {\n';
for (const [a, b] of LEGS) { const w = way(GATES[a], GATES[b]), d = w.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - w[i][0], p[1] - w[i][1]), 0); console.log(a, b, Math.round(d), 'm', JSON.stringify(w)); text += `  '${a} ${b}': ${JSON.stringify(w).replaceAll('],[', '], [').replaceAll(/(-?\d+),(-?\d+)/g, '$1, $2')},\n`; }
await writeFile(new URL('src/boats/lyonesse/legs.gen.js', root), `${text}};\n`);
