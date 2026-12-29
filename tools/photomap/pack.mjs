// Joins the squares of close ground (scilly/close/*.bin) into one file, close.bin, and says in close.json where each is:
// the private pages take only so many files at a time.   node tools/photomap/pack.mjs dist/scilly
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import sharp from 'sharp';

export function pack(dir) {
  const at = {}, parts = []; let n = 0;
  for (const f of readdirSync(join(dir, 'close')).sort()) { const b = readFileSync(join(dir, 'close', f)); at[f.replace('.bin', '')] = [n, n + b.length]; n += b.length; parts.push(b); }
  writeFileSync(join(dir, 'close.bin'), Buffer.concat(parts));
  writeFileSync(join(dir, 'close.json'), JSON.stringify({ ...JSON.parse(readFileSync(join(dir, 'close.json'))), pack: at }));
  rmSync(join(dir, 'close'), { recursive: true });
}
// A model with its big shine pictures (roughness and metal, 2048 and up) at half their size. They take a quarter of the page and hardly show; colours and
// bumps stay as they are. (smartSubsample, or roughness and metal bleed into each other.) Everything keeps its place in the file: a smaller picture leaves a run of zeros behind it, which gzip takes out.
export async function lighter(b) {
  const len = b.readUInt32LE(12), j = JSON.parse(b.toString('utf8', 20, 20 + len)), at = 20 + len + 8, out = Buffer.from(b), done = new Set();
  for (const m of j.materials ?? []) {
    const t = j.textures?.[m.pbrMetallicRoughness?.metallicRoughnessTexture?.index]; if (!t) continue;
    const n = t.extensions?.EXT_texture_webp?.source ?? t.source, other = (x) => x && (j.textures[x.index].extensions?.EXT_texture_webp?.source ?? j.textures[x.index].source) === n;
    if (done.has(n) || j.materials.some((q) => other(q.pbrMetallicRoughness?.baseColorTexture) || other(q.normalTexture))) continue;
    done.add(n); const v = j.bufferViews[j.images[n].bufferView], from = at + (v.byteOffset ?? 0), was = b.subarray(from, from + v.byteLength), { width, height } = await sharp(was).metadata();
    if (width < 2048) continue;
    const now = await sharp(was).resize(width / 2, height / 2).webp({ quality: 84, effort: 5, smartSubsample: true }).toBuffer(); if (now.length >= was.length) continue;
    out.fill(0, from, from + v.byteLength); now.copy(out, from); v.byteLength = now.length;
  }
  const text = Buffer.from(JSON.stringify(j)); if (text.length > len) return b; // the sizes only get shorter, so what is said about them fits where it was
  out.fill(0x20, 20, 20 + len); text.copy(out, 20); return out;
}
// Makes the models in a folder fit the page: leaves out the middle versions, which are the full ones with smaller pictures, and squeezes the rest, keeping
// their names. page/squeezed.js opens them again, and gives the full one where a middle one is asked for.
export async function squeeze(dir) {
  const all = new Set(readdirSync(dir)), todo = [...all].filter((f) => f.endsWith('.glb'));
  const one = async () => {
    for (let f; (f = todo.pop());) {
      if (f.endsWith('-mid.glb') && all.has(f.replace('-mid.glb', '.glb'))) rmSync(join(dir, f));
      else writeFileSync(join(dir, f), gzipSync(await lighter(readFileSync(join(dir, f))), { level: 9 }));
    }
  };
  await Promise.all([one(), one(), one(), one()]);
}
if (process.argv[1] === import.meta.filename) pack(process.argv[2]);
