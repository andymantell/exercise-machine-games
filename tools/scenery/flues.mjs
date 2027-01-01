// Where smoke can come out, and where washing can hang: the tops of the chimney pots of every house, found by building each one as the game does and looking for upright pipes high on its roof: node tools/scenery/flues.mjs
// (merge.mjs runs it, as a house made anew has its chimneys elsewhere). A house whose stacks are drawn without pots, capped or square, sends up no smoke.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { addBuilding, unpack } from '../../src/scenery/buildings.js';
import { MADE } from '../../src/scenery/made/index.js';
import { Mesh } from '../../src/scenery/mesh.js';

const at = (p) => fileURLToPath(new URL(`../../${p}`, import.meta.url)), rows = JSON.parse(readFileSync(at('public/scenery/buildings.json'))).buildings;
export const FILE = at('src/scenery/made/flues.gen.js');
const HARD = [0.06, 0.3, 0.15, 1.5], LOW = 3.5, FLOOR = 3, TWO = 2.5; // m: a pot's least and greatest radius and height, how far its top may be below the top of the house and above its floor, and how far from one smoking pot to the next

// Only what is needed of a house: its pots, and how high it goes.
class Pots extends Mesh {
  constructor() { super(); this.pots = []; this.lines = []; this.bare = true; this.high = -Infinity; }
  up(points) { for (const p of points) this.high = Math.max(this.high, p[1]); }
  poly(p) { this.up(p); } patch(p) { this.up(p); } blade() {} bar() {} box({ y1 }) { this.high = Math.max(this.high, y1); }
  hang(a, b, wash, seed) { this.lines.push([...[...a, ...b].map((v) => +v.toFixed(2)), seed, wash]); }
  lathe({ x, z, rings }) { const y = rings.map((r) => r[1]), r = Math.max(...rings.map((q) => q[0])), top = Math.max(...y), h = top - Math.min(...y); if (r > HARD[0] && r < HARD[1] && h > HARD[2] && h < HARD[3]) this.pots.push([x, top, z]); }
}
// [x, y, z, from, to, id] of each. Two pots of one stack are one fire in this.
export function fluesOf(row) {
  const b = unpack(row), m = new Pots(); addBuilding(m, b, 2, b.to ? b.to - 1 : 9999);
  if (!MADE[b.id]) for (let i = 0; i < b.stacks.length; i += 4) m.pots.push([b.outline[0][0] + b.stacks[i] / 10, b.base + b.stacks[i + 2] / 10 + 0.32, b.outline[0][1] + b.stacks[i + 1] / 10]); // a plain house's, as buildings.js draws them
  const out = []; for (const p of m.pots.sort((p, q) => q[1] - p[1])) if (p[1] > m.high - LOW && p[1] > b.base + FLOOR && out.every((q) => Math.hypot(p[0] - q[0], p[2] - q[2]) > TWO)) out.push(p);
  return { lines: m.lines.map((l) => [b.id, b.from ?? 0, b.to ?? 0, ...l]), pots: out.slice(0, 3).map(([x, y, z]) => [+x.toFixed(1), +y.toFixed(1), +z.toFixed(1), b.from ?? 0, b.to ?? 0, b.id]) };
}
export const text = ({ pots: all, lines }) => `// Made by tools/scenery/flues.mjs: the tops of the chimneys, as x, y, z, the years from and to (0: none), and the house. Do not edit.\nexport default [\n${all.map((r) => `  ${r.join(', ')},`).join('\n')}\n];\n// The washing lines and airers made with a house: the house, the years from and to, the two ends of the line, a number of its own, and the colours that hung there in a photograph (null: none did).\nexport const LINES = [\n${lines.map((l) => `  ${JSON.stringify(l)},`).join('\n')}\n];\n`;
export async function flues(many = 4) {
  const parts = await Promise.all(Array.from({ length: many }, (_, i) => new Promise((ok, no) => { const w = new Worker(fileURLToPath(import.meta.url), { workerData: [i, many] }); w.once('message', ok); w.once('error', no); })));
  const all = rows.map((_, i) => parts[i % many][Math.floor(i / many)]); return { pots: all.flatMap((r) => r.pots), lines: all.flatMap((r) => r.lines) };
}
if (!isMainThread && Array.isArray(workerData)) parentPort.postMessage(rows.filter((_, i) => i % workerData[1] === workerData[0]).map(fluesOf));
else if (process.argv[1] === fileURLToPath(import.meta.url)) { const all = await flues(); writeFileSync(FILE, text(all)); console.log(all.pots.length, 'chimneys on', new Set(all.pots.map((r) => r[5])).size, 'houses,', all.lines.length, 'washing lines'); }
