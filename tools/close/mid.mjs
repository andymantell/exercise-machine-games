// The middle version of a detailed model, for machines between the strongest and the weakest: made from the full one in public/models/close, simplified,
// with its three pictures at a quarter of their size or so:   node tools/close/mid.mjs [NAME ...]   (every model placed by src/scenery/close.js, if none is named)
import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Logger, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { dequantize, meshopt, prune, simplify, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import { PLACES } from '../../src/scenery/close.js';

const AT = fileURLToPath(new URL('../../public/models/close/', import.meta.url)), MOST = 16000; // triangles
Logger.DEFAULT_INSTANCE = new Logger(Logger.Verbosity.WARN);
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization, EXTTextureWebP]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const names = process.argv.length > 2 ? process.argv.slice(2) : [...new Set(PLACES.map((p) => p.name))];
const count = (doc) => doc.getRoot().listMeshes().flatMap((m) => m.listPrimitives()).reduce((a, p) => a + p.getIndices().getCount() / 3, 0);
let total = 0;
for (const name of names) {
  const doc = await io.read(`${AT}${name}.glb`), before = count(doc);
  await doc.transform(dequantize(), weld(), simplify({ simplifier: MeshoptSimplifier, ratio: Math.min(1, MOST / before), error: 0.004 }), prune());
  for (const t of doc.getRoot().listTextures()) { // the colours at 1024 for the big ones and 512 for small gear, bumps and shine at half that
    const [w] = t.getSize(), size = Math.min(w, w >= 3000 ? 1024 : w >= 2048 ? (t === doc.getRoot().listMaterials().find((m) => m.getBaseColorTexture())?.getBaseColorTexture() ? 1024 : 512) : w >= 1024 ? 512 : 256);
    t.setImage(await sharp(t.getImage()).resize(size, size).webp({ quality: 84, effort: 6 }).toBuffer());
  }
  await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 14 }));
  await io.write(`${AT}${name}-mid.glb`, doc); const kb = statSync(`${AT}${name}-mid.glb`).size / 1000; total += kb;
  console.log(`${name}: ${before} triangles, now ${count(doc)}; ${kb.toFixed(0)} KB`);
}
console.log(`${names.length} models, ${(total / 1000).toFixed(1)} MB`);
