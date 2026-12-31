// Joins the squares of close ground (scilly/close/*.bin) into one file, close.bin, and says in close.json where each is:
// the private pages take only so many files at a time.   node tools/photomap/pack.mjs dist/scilly
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import sharp from 'sharp';

export function pack(dir) {
  const at = {}, parts = []; let n = 0;
  for (const f of readdirSync(join(dir, 'close')).sort()) { const b = readFileSync(join(dir, 'close', f)); at[f.replace('.bin', '')] = [n, n + b.length]; n += b.length; parts.push(b); }
  writeFileSync(join(dir, 'close.bin'), Buffer.concat(parts));
  writeFileSync(join(dir, 'close.json'), JSON.stringify({ ...JSON.parse(readFileSync(join(dir, 'close.json'))), pack: at }));
  rmSync(join(dir, 'close'), { recursive: true });
}
// A model with its big pictures made smaller. Shine (roughness and metal, 2048 and up) at half its size, as it hardly shows. (smartSubsample, or roughness and metal bleed into
// each other.) Colours of 4096 keep their size and are packed harder, to about two thirds of the bytes and 1 to 2 of 255 off on average. The rest, bumps too, stay as they are.
// Everything keeps its place in the file: a smaller picture leaves a run of zeros behind it, which gzip takes out.
export async function lighter(b) {
  const len = b.readUInt32LE(12), j = JSON.parse(b.toString('utf8', 20, 20 + len)), at = 20 + len + 8, out = Buffer.from(b), done = new Set();
  const source = (x) => x && (j.textures[x.index].extensions?.EXT_texture_webp?.source ?? j.textures[x.index].source);
  const colours = new Set(j.materials?.map((m) => source(m.pbrMetallicRoughness?.baseColorTexture))), bumps = new Set(j.materials?.map((m) => source(m.normalTexture)));
  const shrink = async (n, least, how) => {
    if (n === undefined || done.has(n) || bumps.has(n)) return; done.add(n);
    const v = j.bufferViews[j.images[n].bufferView], from = at + (v.byteOffset ?? 0), was = b.subarray(from, from + v.byteLength), { width, height } = await sharp(was).metadata(); if (width < least) return;
    const now = await how(sharp(was), width, height).toBuffer(); if (now.length >= was.length) return;
    out.fill(0, from, from + v.byteLength); now.copy(out, from); v.byteLength = now.length;
  };
  for (const m of j.materials ?? []) {
    const shine = source(m.pbrMetallicRoughness?.metallicRoughnessTexture);
    await shrink(source(m.pbrMetallicRoughness?.baseColorTexture), 4096, (p) => p.webp({ quality: 75, effort: 5 }));
    if (!colours.has(shine)) await shrink(shine, 2048, (p, w, h) => p.resize(w / 2, h / 2).webp({ quality: 84, effort: 5, smartSubsample: true }));
  }
  const text = Buffer.from(JSON.stringify(j)); if (text.length > len) return b; // the sizes only get shorter, so what is said about them fits where it was
  out.fill(0x20, 20, 20 + len); text.copy(out, 20); return out;
}
// The pictures in a model that are to be had from the page's store of assets, which has room of its own, taken out: `stored` gives an asset's id by the sha256 of its bytes.
// Each leaves a run of zeros. Returns the file and [where in the file, how long, id] for each, by which page/squeezed.js puts them back.
export function lift(b, stored) {
  const len = b.readUInt32LE(12), j = JSON.parse(b.toString('utf8', 20, 20 + len)), at = 20 + len + 8, out = Buffer.from(b), gone = [];
  for (const i of j.images ?? []) {
    const v = j.bufferViews[i.bufferView]; if (!v) continue; const from = at + (v.byteOffset ?? 0), id = stored[createHash('sha256').update(b.subarray(from, from + v.byteLength)).digest('hex')];
    if (id && !gone.some((g) => g[0] === from)) { out.fill(0, from, from + v.byteLength); gone.push([from, v.byteLength, id]); }
  }
  return [out, gone];
}
// Makes the models in a folder fit the page: leaves out the middle versions, which are the full ones with smaller pictures, and squeezes the rest, keeping
// their names. page/squeezed.js opens them again, and gives the full one where a middle one is asked for.
// The small ones go together in small.bin, as the page may hold no more than 512 files; small.json says where each is.
export async function squeeze(dir, stored = {}, small = 60000) {
  const pictures = {}, all = new Set(readdirSync(dir)), todo = [...all].filter((f) => f.endsWith('.glb'));
  const one = async () => {
    for (let f; (f = todo.pop());) {
      if (f.endsWith('-mid.glb') && all.has(f.replace('-mid.glb', '.glb'))) rmSync(join(dir, f));
      else { const [b, gone] = lift(await lighter(readFileSync(join(dir, f))), stored); if (gone.length) pictures[f] = gone; writeFileSync(join(dir, f), gzipSync(b, { level: 9 })); }
    }
  };
  await Promise.all([one(), one(), one(), one()]);
  writeFileSync(join(dir, 'pictures.json'), JSON.stringify(Object.fromEntries(Object.entries(pictures).sort(([x], [y]) => (x < y ? -1 : 1)))));
  const at = {}, parts = []; let n = 0;
  for (const f of readdirSync(dir).filter((g) => g.endsWith('.glb')).sort()) { const b = readFileSync(join(dir, f)); if (b.length >= small) continue; at[f] = [n, n + b.length]; n += b.length; parts.push(b); rmSync(join(dir, f)); }
  writeFileSync(join(dir, 'small.bin'), Buffer.concat(parts)); writeFileSync(join(dir, 'small.json'), JSON.stringify(at));
}
if (process.argv[1] === import.meta.filename) pack(process.argv[2]);
