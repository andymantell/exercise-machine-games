// Packs the kayakers made by people.py: node tools/close/people.mjs FOLDER NAME... Each comes out twice in public/models/close/: person-NAME.glb, and person-NAME-lite.glb
// with fewer triangles and pictures a quarter the size, for phones and from a few metres off. people.py has written the pictures at both sizes as WebP.
import { readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Logger, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { meshopt, prune } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';

const FROM = process.argv[2], TO = fileURLToPath(new URL('../../public/models/close/', import.meta.url)), LITE = { skin: 3200, eyes: 260, lashes: 0, hair: 2600, cloth: 3200, hat: 900, shades: 300, legs: 900 }; // triangles
Logger.DEFAULT_INSTANCE = new Logger(Logger.Verbosity.WARN);
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]); MeshoptSimplifier.useExperimentalFeatures = true;
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization, EXTTextureWebP]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });

for (const name of process.argv.slice(3)) for (const lite of [false, true]) {
  const doc = await io.read(`${FROM}/person-${name}.gltf`), mesh = doc.getRoot().listMeshes()[0]; doc.createExtension(EXTTextureWebP).setRequired(true); let left = 0;
  for (const t of doc.getRoot().listTextures()) t.setImage(readFileSync(`${FROM}/${t.getURI().replace('.png', `${lite ? '-lite' : ''}.webp`)}`)).setMimeType('image/webp').setURI('');
  for (const prim of mesh.listPrimitives()) {
    const kind = prim.getMaterial().getName(); if (!lite) { left += prim.getIndices().getCount() / 3; continue; }
    if (!LITE[kind]) { mesh.removePrimitive(prim); continue; } if (kind !== 'hair') prim.getMaterial().setNormalTexture(null);
    const P = prim.getAttribute('POSITION').getArray(), N = prim.getAttribute('NORMAL').getArray(), U = prim.getAttribute('TEXCOORD_0').getArray(), C = prim.getAttribute('COLOR_0').getArray(), n = P.length / 3, at = new Float32Array(n * 8); for (let i = 0; i < n; i++) at.set([N[i * 3], N[i * 3 + 1], N[i * 3 + 2], U[i * 2], U[i * 2 + 1], C[i * 3], C[i * 3 + 1], C[i * 3 + 2]], i * 8);
    const uv = kind === 'cloth' || kind === 'legs' ? 0 : 1, [few] = MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(prim.getIndices().getArray()), P, 3, at, 8, [0.4, 0.4, 0.4, uv, uv, 0.5, 0.5, 0.5], null, LITE[kind] * 3, 0.1, kind === 'hair' ? ['Prune'] : ['Permissive']); prim.getIndices().setArray(few); left += few.length / 3;
  }
  await doc.transform(prune(), meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 14, quantizeColor: 8 })); const f = `${TO}person-${name}${lite ? '-lite' : ''}.glb`; await io.write(f, doc); console.log(`${name}${lite ? ', light' : ''}: ${left} triangles, ${(statSync(f).size / 1e6).toFixed(2)} MB`);
}
