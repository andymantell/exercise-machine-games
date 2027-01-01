// Writes src/air/ground.gen.js: how high the ground is where aircraft roll, from the game's own survey (public/scilly), so that they can be put down anywhere along their way
// without waiting for the islands to load there.   node tools/air/ground.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { Heights } from '../../src/scilly/heights.js';
import { PATCHES } from '../../src/air/places.js';

const root = new URL('../../', import.meta.url), map = await Heights.load(async (n) => new Response(await readFile(new URL(`public/scilly/${n}`, root))));
const out = {};
for (const [name, { at, u: [u0, u1, du], o: [o0, o1, dq] }] of Object.entries(PATCHES)) {
  const rows = []; for (let o = o0; o <= o1 + 1e-6; o += dq) { const row = []; for (let u = u0; u <= u1 + 1e-6; u += du) { const [x, z] = at(u, o); for (let i = 0; i < 3; i++) await map.want(x, z, 4); row.push(Math.round(map.at(x, z) * 100)); } rows.push(row); }
  out[name] = rows;
}
await writeFile(new URL('src/air/ground.gen.js', root), `// Made by tools/air/ground.mjs: heights in centimetres above mean sea level, a row for each step across, along the patches of places.js.\nexport default {\n${Object.entries(out).map(([n, r]) => `  ${n}: [\n${r.map((v) => `    [${v.join(', ')}],`).join('\n')}\n  ],`).join('\n')}\n};\n`);
for (const [n, r] of Object.entries(out)) console.log(n, r.length, 'x', r[0].length, Math.min(...r.flat()) / 100, 'to', Math.max(...r.flat()) / 100);
