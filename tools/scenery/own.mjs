// Builds trees.bin, hedges.bin, paths.json and walls.json from tools/scenery/base and one file a place in tools/scenery/own, with made/own.gen.js (gardens, sunk ground),
// and, through burn.py, cover.png and ground.webp (what the ground is, and its colour).
// How to write such a file: own/README.md. Usage: node tools/scenery/own.mjs [--check | --adopt | --near x,z,r]. It starts from base/ every time, so it is safe to run again.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFile, readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { Heights } from '../../src/scilly/heights.js';

const at = (p) => fileURLToPath(new URL(`../../${p}`, import.meta.url)), BASE = 'tools/scenery/base/', OUT = 'public/scenery/', GEN = 'src/scenery/made/own.gen.js';
export const FILES = ['trees.bin', 'hedges.bin', 'paths.json', 'walls.json'];
const shorts = (b) => new Int16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));

// Each file as a list of rows, and back. A row is an array of whole numbers; hedges' are their runs. head: what a JSON file says before its rows.
export function rowsOf(name, bytes) {
  if (name === 'trees.bin') { const a = shorts(bytes), rows = []; for (let i = 0; i < a.length; i += 6) rows.push(Array.from(a.subarray(i, i + 6))); return { rows }; }
  if (name === 'hedges.bin') { const a = shorts(bytes), rows = []; for (let i = 0; i < a.length; i += 1 + a[i] * 5) rows.push(Array.from(a.subarray(i + 1, i + 1 + a[i] * 5))); return { rows }; }
  const d = JSON.parse(bytes), key = name.slice(0, -5), { [key]: rows, ...head } = d; return { rows, head, key };
}
export function bytesOf(name, { rows, head, key }) {
  if (name === 'trees.bin') return Buffer.from(Int16Array.from(rows.flat()).buffer);
  if (name === 'hedges.bin') return Buffer.from(Int16Array.from(rows.flatMap((r) => [r.length / 5, ...r])).buffer);
  return Buffer.from(`${JSON.stringify(head).slice(0, -1)},"${key}":[\n${rows.map((r) => JSON.stringify(r)).join(',\n')}\n]}\n`); // a row to a line, so that git can put two changes together
}
// What one list has that another has not, counting repeats; and a list with such changes made to it.
export function difference(from, to) { const n = new Map(); for (const r of from) { const k = r.join(); n.set(k, (n.get(k) ?? 0) + 1); } const more = []; for (const r of to) { const k = r.join(), c = n.get(k) ?? 0; if (c) n.set(k, c - 1); else more.push(r); } return { more, gone: n }; }
export function changed(rows, { more, gone }) { const left = new Map(gone); let lost = 0; const kept = rows.filter((r) => { const k = r.join(), c = left.get(k) ?? 0; if (c) { left.set(k, c - 1); return false; } return true; }); for (const c of left.values()) lost += c; return { rows: [...kept, ...more], lost }; }

const toLine = (x, z, line) => { let best = Infinity; for (let i = 0; i < Math.max(1, line.length - 1); i++) { const [a, b] = line[i], [c, d] = line[i + 1] ?? line[i], l = (c - a) ** 2 + (d - b) ** 2, t = l ? Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / l)) : 0; best = Math.min(best, Math.hypot(x - a - (c - a) * t, z - b - (d - b) * t)); } return best; };
const inside = (ring, x, z) => { let odd = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [c, d] = ring[j]; if (b > z !== d > z && x < a + ((c - a) * (z - b)) / (d - b)) odd = !odd; } return odd; };
const KEYS = ['from', 'frames', 'treesGone', 'trees', 'hedgesGone', 'hedges', 'pathsGone', 'paths', 'wallsGone', 'walls', 'feet', 'garden', 'ground'];
// The ground's two maps are pictures only Python reads: what they were last made from is kept as a sum, so that a test can ask without it.
const MAPS = ['cover.png', 'ground.webp'], SUM = `${BASE}ground.sum`;
const sum = async (areas) => { const h = createHash('sha256').update(JSON.stringify(areas)); for (const d of [BASE, OUT]) for (const n of MAPS) h.update(await readFile(at(d + n))); return `${h.digest('hex')}\n`; };

// Reads one place's file: every place in it as [x, z].
export function placed(name, own) {
  for (const k of Object.keys(own)) if (!KEYS.includes(k)) throw new Error(`${name}: what is "${k}"? One of ${KEYS.join(', ')}`);
  const take = (r) => { if (Array.isArray(r[0])) throw new Error(`${name}: ${JSON.stringify(r)}: write a place and its sizes in one list, ["M", 12, 3, 4.0, 1.8]`); if (typeof r[0] !== 'string') return r; const f = own.frames?.[r[0]]; if (!f) throw new Error(`${name}: no frame "${r[0]}"`); const l = Math.hypot(f[2], f[3]), t = [f[2] / l, f[3] / l]; return [f[0] + t[0] * r[1] - t[1] * r[2], f[1] + t[1] * r[1] + t[0] * r[2], ...r.slice(3)]; };
  const zone = (z) => ({ line: (Array.isArray(z.line?.[0]) ? z.line : [z.line ?? z.at]).map(take), within: z.within });
  return { treesGone: (own.treesGone ?? []).map(zone), trees: (own.trees ?? []).map(take), hedgesGone: (own.hedgesGone ?? []).map(zone), hedges: (own.hedges ?? []).map((run) => run.map(take)), pathsGone: own.pathsGone ?? [], paths: (own.paths ?? []).map(([kind, half, ...p]) => [kind, half, ...p.map(take)]),
    wallsGone: own.wallsGone ?? [], walls: own.walls ?? [], feet: (own.feet ?? []).map((f) => ({ floor: f.floor, ring: f.ring.map(take) })), ground: (own.ground ?? []).map((g) => ({ ...g, ring: g.ring.map(take) })), garden: Object.fromEntries(Object.entries(own.garden ?? {}).map(([k, rows]) => [k, rows.map(([kind, ...r]) => [kind, ...take(r)])])) };
}

export async function build({ quiet = true } = {}) {
  const heights = await Heights.load(async (n) => new Response(await readFile(at(`public/scilly/${n}`)))), ground = async (x, z) => { for (let i = 0; i < 3; i++) await heights.want(x, z, 4); return heights.at(x, z); };
  const files = Object.fromEntries(await Promise.all(FILES.map(async (n) => [n, rowsOf(n, await readFile(at(BASE + n)))]))), gardens = {}, feet = [], areas = [], names = (await readdir(at('tools/scenery/own'))).filter((n) => n.endsWith('.json')).sort();
  for (const name of names) {
    const p = placed(name, JSON.parse(await readFile(at(`tools/scenery/own/${name}`)))), said = [], T = files['trees.bin'], H = files['hedges.bin'];
    if (p.treesGone.length) { const n = T.rows.length; T.rows = T.rows.filter((r) => !p.treesGone.some((g) => toLine(r[0] / 2, r[1] / 2, g.line) <= g.within)); said.push(`${n - T.rows.length} trees out`); }
    for (const [x, z, h, r, kind = 0] of p.trees) T.rows.push([x * 2, z * 2, (await ground(x, z)) * 10, h * 10, r * 10, kind].map(Math.round)); if (p.trees.length) said.push(`${p.trees.length} in`);
    if (p.hedgesGone.length) { let out = 0; H.rows = H.rows.flatMap((r) => { const parts = [[]]; for (let i = 0; i < r.length; i += 5) if (p.hedgesGone.some((g) => toLine(r[i] / 2, r[i + 1] / 2, g.line) <= g.within)) { out++; if (parts.at(-1).length) parts.push([]); } else parts.at(-1).push(...r.slice(i, i + 5)); return parts.length < 2 && parts[0].length === r.length ? [r] : parts.filter((q) => q.length > 5); }); said.push(`${out} points of hedge out`); }
    for (const run of p.hedges) { const row = []; for (const [x, z, h, w] of run) row.push(...[x * 2, z * 2, (await ground(x, z)) * 10, h * 10, w * 10].map(Math.round)); H.rows.push(row); } if (p.hedges.length) said.push(`${p.hedges.length} hedges in`);
    for (const k of ['paths', 'walls']) { const F = files[`${k}.json`], more = k === 'paths' ? p.paths.map(([kind, half, ...line]) => [kind, half * 10, ...line.flatMap(([x, z]) => [x * 10, z * 10])].map(Math.round)) : p.walls, c = changed(F.rows, { more, gone: difference(p[`${k}Gone`], []).gone }); if (c.lost) throw new Error(`${name}: ${c.lost} of its ${k}Gone are not in ${k}.json; look with --near`); F.rows = c.rows; if (more.length || p[`${k}Gone`].length) said.push(`${k}: ${p[`${k}Gone`].length} out, ${more.length} in`); }
    feet.push(...p.feet); if (p.feet.length) said.push(`${p.feet.length} floors`);
    areas.push(...p.ground.map((g) => ({ from: name, ...g }))); if (p.ground.length) said.push(`${p.ground.length} grounds`);
    for (const [k, rows] of Object.entries(p.garden)) { if (gardens[k]) throw new Error(`${name}: another place has a garden called ${k}`); gardens[k] = []; for (const [kind, x, z, size, turn = 0, up = 0] of rows) { const f = p.feet.find((q) => inside(q.ring, x, z)), y = f ? f.floor : await ground(x, z); gardens[k].push([kind, x, z, y, size, turn, ...(up ? [up] : [])].map((v) => (typeof v === 'number' ? +v.toFixed(2) : v))); } said.push(`garden ${k} ${rows.length}`); }
    if (!quiet) console.log(name, said.join(', ') || 'nothing');
  }
  const text = `// Made by tools/scenery/own.mjs from tools/scenery/own/*.json. Do not edit.\nexport default {\n  gardens: {\n${Object.entries(gardens).map(([k, rows]) => `    ${JSON.stringify(k)}: [\n${rows.map((r) => `      ${JSON.stringify(r)},\n`).join('')}    ],\n`).join('')}  },\n  feet: [\n${feet.map((f) => `    ${JSON.stringify({ floor: f.floor, ring: f.ring.map((p) => p.map((v) => +v.toFixed(2))) })},\n`).join('')}  ],\n};\n`;
  return { files, text, areas };
}
// The names of those that are not as they would be built.
export async function stale(files, text, areas) { if (!files) ({ files, text, areas } = await build()); const out = []; for (const n of FILES) { const now = rowsOf(n, await readFile(at(OUT + n))), d = difference(files[n].rows, now.rows); if (d.more.length || [...d.gone.values()].some(Boolean)) out.push(n); } if ((await readFile(at(GEN), 'utf8').catch(() => '')) !== text) out.push('own.gen.js'); if ((await readFile(at(SUM), 'utf8').catch(() => '')) !== await sum(areas)) out.push('cover.png and ground.webp'); return out; }

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [what, arg] = process.argv.slice(2);
  if (what === '--check') { const s = await stale(); console.log(s.length ? `not as built: ${s.join(', ')}. Run node tools/scenery/own.mjs, or with --adopt if the public file itself was changed` : 'up to date'); process.exitCode = s.length ? 1 : 0; }
  else if (what === '--adopt') {
    const { files, areas } = await build(); for (const n of FILES) { const now = rowsOf(n, await readFile(at(OUT + n))), d = difference(files[n].rows, now.rows), base = rowsOf(n, await readFile(at(BASE + n))), c = changed(base.rows, d); await writeFile(at(BASE + n), bytesOf(n, { ...base, rows: c.rows })); const out = [...d.gone.values()].reduce((a, b) => a + b, 0); if (out || d.more.length) console.log(n, `${out} rows out of base, ${d.more.length} in${c.lost ? `; ${c.lost} were a place's own: change its file` : ''}`); }
    if (await readFile(at(SUM), 'utf8').catch(() => '') !== await sum(areas)) { for (const n of MAPS) await copyFile(at(OUT + n), at(BASE + n)); await writeFile(at(SUM), await sum(areas)); console.log('cover.png and ground.webp taken as they are; now run own.mjs'); }
  } else if (what === '--near') {
    const [x, z, r = 15] = arg.split(',').map(Number), near = (a, b) => Math.hypot(a - x, b - z) <= r;
    for (const n of FILES) for (const row of rowsOf(n, await readFile(at(OUT + n))).rows) {
      if (n === 'trees.bin') { if (near(row[0] / 2, row[1] / 2)) console.log('tree', row[0] / 2, row[1] / 2, `${row[3] / 10} m high, crown ${row[4] / 10}, ${['broadleaf', 'pine', 'bush', 'palm'][row[5]]}`); }
      else if (n === 'hedges.bin') { const p = []; for (let i = 0; i < row.length; i += 5) if (near(row[i] / 2, row[i + 1] / 2)) p.push(`${row[i] / 2},${row[i + 1] / 2} (${row[i + 3] / 10} high, ${row[i + 4] / 10} wide)`); if (p.length) console.log('hedge', p.join('; ')); }
      else { const step = n === 'paths.json' ? 2 : 5, from = n === 'paths.json' ? 2 : 1; let hit = false; for (let i = from; i < row.length; i += step) if (near(row[i] / 10, row[i + 1] / 10) || (i > from && toLine(x, z, [[row[i - step] / 10, row[i - step + 1] / 10], [row[i] / 10, row[i + 1] / 10]]) <= r)) hit = true; if (hit) console.log(n.slice(0, -6), JSON.stringify(row)); }
    }
  } else { const { files, text, areas } = await build({ quiet: false }); const old = new Set(await stale(files, text, areas));
    if (old.has('cover.png and ground.webp')) { execFileSync('python3', [at('tools/scenery/burn.py'), at(OUT), '--own'], { input: JSON.stringify(areas), stdio: ['pipe', 'inherit', 'inherit'] }); await writeFile(at(SUM), await sum(areas)); }
    await Promise.all([...FILES.filter((n) => old.has(n)).map((n) => writeFile(at(OUT + n), bytesOf(n, files[n]))), writeFile(at(GEN), text)]); console.log(old.size ? `written: ${[...old].join(', ')}` : 'nothing to change'); }
}
