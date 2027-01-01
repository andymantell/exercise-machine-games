// The campsites' tents as they look from a field away and from the sea: a few hundred triangles each, made from the light ones: node tools/close/camp.mjs
// (src/scenery/tents.js draws many at once. Run it again after making one of the light models anew.)
import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Logger, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { compactPrimitive, dequantize, meshopt, prune, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import { KINDS } from '../../src/scenery/camping.js';

const AT = fileURLToPath(new URL('../../public/models/close/', import.meta.url)), MOST = +(process.env.MOST || 420);
Logger.DEFAULT_INSTANCE = new Logger(Logger.Verbosity.WARN);
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const count = (doc) => doc.getRoot().listMeshes().flatMap((m) => m.listPrimitives()).reduce((a, p) => a + p.getIndices().getCount() / 3, 0);
for (const name of KINDS) {
  const doc = await io.read(`${AT}${name}-lite.glb`), before = count(doc), most = name.startsWith('tent') ? MOST : 120; await doc.transform(dequantize(), weld());
  for (const p of doc.getRoot().listMeshes().flatMap((m) => m.listPrimitives())) {
    const P = new Float32Array(p.getAttribute('POSITION').getArray()), C = p.getAttribute('COLOR_0'), N = p.getAttribute('NORMAL'), n = P.length / 3, look = new Float32Array(n * 6), e = [];
    for (let i = 0; i < n; i++) { N.getElement(i, e); look.set(e.slice(0, 3), i * 6); C.getElement(i, e); look.set(e.slice(0, 3), i * 6 + 3); }
    const [few] = MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(p.getIndices().getArray()), P, 3, look, 6, [0.15, 0.15, 0.15, 0.6, 0.6, 0.6], null, most * 3, 0.2, ['Prune', 'Permissive']);
    p.getIndices().setArray(new Uint32Array(few)); compactPrimitive(p);
  }
  await doc.transform(prune(), meshopt({ encoder: MeshoptEncoder, level: 'high' })); await io.write(`${AT}${name}-far.glb`, doc);
  console.log(name, before, 'to', count(doc), 'triangles,', statSync(`${AT}${name}-far.glb`).size, 'bytes');
}
