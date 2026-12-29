// The models' largest pictures, for the photo map's store of assets (docs/photo-map.md). After a build:
//   node tools/photomap/pictures.mjs OUTDIR [LEAST]          writes out those of LEAST bytes and up (500000) that are still in the models, as 0.webp and so on
//   node tools/photomap/pictures.mjs --note ASSETS STORED    once they are uploaded: ASSETS is what list_assets gave, as JSON; adds their ids to STORED
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';

const [a, b, c] = process.argv.slice(2), sha = (x) => createHash('sha256').update(x).digest('hex');
if (a === '--note') {
  const was = existsSync(c) ? JSON.parse(readFileSync(c)) : {}, n = Object.keys(was).length;
  for (const x of JSON.parse(readFileSync(b)).assets) if (x.content_type === 'image/webp' && x.sha256 === x.source_sha256) was[x.sha256] = x.opaque_id;
  writeFileSync(c, JSON.stringify(was)); console.log(`${Object.keys(was).length - n} new, ${Object.keys(was).length} in all`);
} else {
  const dir = join(import.meta.dirname, 'dist/models/close'), seen = new Set(), least = +(b ?? 5e5); let sum = 0; mkdirSync(a, { recursive: true });
  for (const f of readdirSync(dir).filter((n) => n.endsWith('.glb'))) {
    const g = gunzipSync(readFileSync(join(dir, f))), len = g.readUInt32LE(12), j = JSON.parse(g.toString('utf8', 20, 20 + len));
    for (const i of j.images ?? []) {
      const v = j.bufferViews[i.bufferView], from = 28 + len + (v.byteOffset ?? 0), p = g.subarray(from, from + v.byteLength), h = sha(p); if (v.byteLength < least || !p[0] || seen.has(h)) continue;
      writeFileSync(join(a, `${seen.size}.webp`), p); seen.add(h); sum += p.length;
    }
  }
  console.log(`${seen.size} pictures, ${(sum / 1e6).toFixed(1)} MB`);
}
