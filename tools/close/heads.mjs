// Packs the kayakers' heads made by heads.py: node tools/close/heads.mjs FOLDER NAME... Each comes out twice in public/models/close/: head-NAME.glb, and head-NAME-lite.glb
// with fewer triangles and a picture a quarter the size, for phones and from a few metres off. heads.py has written the pictures at both sizes as WebP.
import { readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Logger, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { meshopt, prune } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';

const FROM = process.argv[2], TO = fileURLToPath(new URL('../../public/models/close/', import.meta.url)), LITE = +(process.env.LITE || 4000); // triangles
Logger.DEFAULT_INSTANCE = new Logger(Logger.Verbosity.WARN);
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]); MeshoptSimplifier.useExperimentalFeatures = true;
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization, EXTTextureWebP]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });

for (const name of process.argv.slice(3)) for (const lite of [false, true]) {
  const doc = await io.read(`${FROM}/head-${name}.gltf`), prim = doc.getRoot().listMeshes()[0].listPrimitives()[0], mat = prim.getMaterial(); doc.createExtension(EXTTextureWebP).setRequired(true);
  for (const [t, kind] of [[mat.getBaseColorTexture(), 'colour'], [mat.getMetallicRoughnessTexture(), 'rough']]) t.setImage(readFileSync(`${FROM}/head-${name}-${kind}${lite ? '-lite' : ''}.webp`)).setMimeType('image/webp').setURI('');
  let left = prim.getIndices().getCount() / 3;
  if (lite) {
    const P = prim.getAttribute('POSITION').getArray(), N = prim.getAttribute('NORMAL').getArray(), U = prim.getAttribute('TEXCOORD_0').getArray(), n = P.length / 3, at = new Float32Array(n * 5); for (let i = 0; i < n; i++) at.set([N[i * 3], N[i * 3 + 1], N[i * 3 + 2], U[i * 2], U[i * 2 + 1]], i * 5);
    const [few] = MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(prim.getIndices().getArray()), P, 3, at, 5, [0.4, 0.4, 0.4, 1, 1], null, LITE * 3, 0.05, ['Permissive']); prim.getIndices().setArray(few); left = few.length / 3;
  }
  await doc.transform(prune(), meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 14, quantizeColor: 8 })); const f = `${TO}head-${name}${lite ? '-lite' : ''}.glb`; await io.write(f, doc); console.log(`${name}${lite ? ', light' : ''}: ${left} triangles, ${(statSync(f).size / 1e6).toFixed(2)} MB`);
}
