// Joins the squares of close ground (scilly/close/*.bin) into one file, close.bin, and says in close.json where each is:
// the private pages take only so many files at a time.   node tools/photomap/pack.mjs dist/scilly
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export function pack(dir) {
  const at = {}, parts = []; let n = 0;
  for (const f of readdirSync(join(dir, 'close')).sort()) { const b = readFileSync(join(dir, 'close', f)); at[f.replace('.bin', '')] = [n, n + b.length]; n += b.length; parts.push(b); }
  writeFileSync(join(dir, 'close.bin'), Buffer.concat(parts));
  writeFileSync(join(dir, 'close.json'), JSON.stringify({ ...JSON.parse(readFileSync(join(dir, 'close.json'))), pack: at }));
  rmSync(join(dir, 'close'), { recursive: true });
}
if (process.argv[1] === import.meta.filename) pack(process.argv[2]);
