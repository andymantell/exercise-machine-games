// The middle version of a detailed model, for machines between the strongest and the weakest: made from the full one in public/models/close, simplified,
// with its three pictures at a quarter of their size or so:   node tools/close/mid.mjs [NAME ...]   (every model placed by src/scenery/close.js or camping.js, if none is named)
import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Logger, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { compactPrimitive, dequantize, meshopt, prune, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import { KINDS } from '../../src/scenery/camping.js';
import { PLACES } from '../../src/scenery/close.js';
import { letters } from './letters.mjs';

const AT = fileURLToPath(new URL('../../public/models/close/', import.meta.url)), MOST = +(process.env.MOST || 16000), OFF = +(process.env.OFF || 0.004), SIDE = +(process.env.SIDE || 1024); // triangles aimed at, how far off a shape may be (of the model's size), and the colours' side. A machine with a painted stripe wants MOST=40000 OFF=0.0015 SIDE=2048; a wall of separate stones wants STONES=1, or their seams keep every corner
Logger.DEFAULT_INSTANCE = new Logger(Logger.Verbosity.WARN);
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization, EXTTextureWebP]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const names = process.argv.length > 2 ? process.argv.slice(2) : [...new Set([...PLACES.map((p) => p.name), ...KINDS])];
const count = (doc) => doc.getRoot().listMeshes().flatMap((m) => m.listPrimitives()).reduce((a, p) => a + p.getIndices().getCount() / 3, 0);
// What a corner looks like, so that thinning minds it: which way it faces, and where on the pictures it lies (or a stripe smears across its neighbours).
const looks = (p, n) => { const N = p.getAttribute('NORMAL'), U = p.getAttribute('TEXCOORD_0'), o = new Float32Array(n * 5), e = []; for (let i = 0; i < n; i++) { N?.getElement(i, e); if (N) o.set(e.slice(0, 3), i * 5); U?.getElement(i, e); if (U) o.set(e.slice(0, 2), i * 5 + 3); } return o; };
// The full one is packed to its own scale: back to metres, for finding letters by their size.
const metres = (doc, p, P) => { const n = doc.getRoot().listNodes().find((k) => k.getMesh()?.listPrimitives().includes(p)), t = n.getWorldTranslation(), s = n.getWorldScale(); return P.map((v, i) => v * s[i % 3] + t[i % 3]); };
let total = 0;
for (const name of names) {
  const doc = await io.read(`${AT}${name}.glb`), before = count(doc);
  await doc.transform(dequantize(), weld());
  let kept = 0;
  for (const p of doc.getRoot().listMeshes().flatMap((m) => m.listPrimitives())) { // with LETTERS=0.012 (letters.mjs), all but the lettering, which would turn ragged
    const P = new Float32Array(p.getAttribute('POSITION').getArray()), all = new Uint32Array(p.getIndices().getArray()), { rest, whole } = process.env.LETTERS ? letters(metres(doc, p, P), all, () => [0, 0, 0]) : { rest: all, whole: [] }, most = Math.max(3, Math.floor((rest.length / 3) * Math.min(1, MOST / before)) * 3);
    const [few] = rest.length ? MeshoptSimplifier.simplifyWithAttributes(rest, P, 3, looks(p, P.length / 3), 5, [0.3, 0.3, 0.3, 1, 1], null, most, OFF, process.env.STONES ? ['Prune', 'Permissive'] : []) : [rest]; kept += whole.length / 3; p.getIndices().setArray(new Uint32Array([...few, ...whole])); compactPrimitive(p);
  }
  await doc.transform(prune());
  for (const t of doc.getRoot().listTextures()) { // all at 1024 for the big ones and 512 for small gear, bumps and shine at half that
    const [w] = t.getSize(), size = Math.min(w, w >= 3000 ? (t === doc.getRoot().listMaterials().find((m) => m.getBaseColorTexture())?.getBaseColorTexture() ? SIDE : 1024) : w >= 2048 ? (t === doc.getRoot().listMaterials().find((m) => m.getBaseColorTexture())?.getBaseColorTexture() ? 1024 : 512) : w >= 1024 ? 512 : 256);
    t.setImage(await sharp(t.getImage()).resize(size, size).webp({ quality: 84, effort: 6 }).toBuffer());
  }
  await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 14 }));
  await io.write(`${AT}${name}-mid.glb`, doc); const kb = statSync(`${AT}${name}-mid.glb`).size / 1000; total += kb;
  console.log(`${name}: ${before} triangles, now ${count(doc)}, ${kept} of them lettering; ${kb.toFixed(0)} KB`);
}
console.log(`${names.length} models, ${(total / 1000).toFixed(1)} MB`);
