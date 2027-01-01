// How everything in PLACES (src/scenery/close.js) and every pitch of the campsites (src/scenery/camping.js) lies on the ground, from the 1 m heights: node tools/close/rest.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { Heights } from '../../src/scilly/heights.js';
import { KIT, SITES, groundKey } from '../../src/scenery/camping.js';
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

// The campsites: under each pitch, and where a table stands by it, the ground's height and how much it climbs a metre towards +x and +z.
export async function camps() {
  const at = fileURLToPath(new URL('../../public/scilly/', import.meta.url)), heights = await Heights.load(async (n) => new Response(await readFile(at + n))), out = {};
  for (const site of SITES) for (const [p, r] of [...site.pitches.map((p) => [p, 1.6]), ...KIT.get(site).flat().map((p) => [p, 0.8])]) {
    for (let i = 0; i < 3; i++) await heights.want(p.x, p.z, 40);
    const [e, w, s, n] = [[r, 0], [-r, 0], [0, r], [0, -r]].map(([a, b]) => heights.at(p.x + a, p.z + b)); out[groundKey(p)] = [(e + w + s + n) / 4, (e - w) / (2 * r), (s - n) / (2 * r)].map((v) => +v.toFixed(3));
  }
  return out;
}
export const CAMPS = fileURLToPath(new URL('../../src/scenery/made/camps.gen.js', import.meta.url));
export const campText = (r) => `// Made by tools/close/rest.mjs from the pitches in camping.js: the ground's height there, and its climb towards +x and +z. Do not edit.\nexport default {\n${Object.entries(r).map(([k, v]) => `  '${k}': [${v.join(', ')}],`).join('\n')}\n};\n`;
if (process.argv[1] === fileURLToPath(import.meta.url)) { const r = await rests(); await writeFile(FILE, text(r)); console.log(Object.keys(r).length, 'things of', PLACES.length); const c = await camps(); await writeFile(CAMPS, campText(c)); console.log(Object.keys(c).length, 'places on the campsites'); }
