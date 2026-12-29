// How everything in PLACES (src/scenery/close.js) lies on the ground, from the 1 m heights: node tools/close/rest.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { Heights } from '../../src/scilly/heights.js';
import { PLACES, lay, restKey } from '../../src/scenery/close.js';

export async function rests() {
  const at = fileURLToPath(new URL('../../public/scilly/', import.meta.url)), heights = await Heights.load(async (n) => new Response(await readFile(at + n))), out = {};
  for (const p of PLACES) {
    for (let i = 0; i < 3; i++) await heights.want(p.x, p.z, 40);
    out[restKey(p)] = lay(p, (x, z) => heights.at(x, z)).elements.map((v) => +v.toFixed(4));
  }
  return out;
}
export const FILE = fileURLToPath(new URL('../../src/scenery/made/rests.gen.js', import.meta.url));
export const text = (r) => `// Made by tools/close/rest.mjs from PLACES in close.js: how each thing lies, as a matrix. Do not edit.\nexport default {\n${Object.entries(r).map(([k, v]) => `  '${k}': [${v.join(', ')}],`).join('\n')}\n};\n`;
if (process.argv[1] === fileURLToPath(import.meta.url)) { const r = await rests(); await writeFile(FILE, text(r)); console.log(Object.keys(r).length, 'things of', PLACES.length); }
