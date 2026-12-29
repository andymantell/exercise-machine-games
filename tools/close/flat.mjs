// The light and middle versions of a building of stones and slates: its plain shape, from flatten in kit.py, thinned where nobody would see it. The light one, for phones and for afar,
// wears one picture, the middle one three. Simplified from the full one they lost most of their stones.
//   [LITE=9000] [SIDE=1024] node tools/close/flat.mjs FOLDER NAME...   Run it after pack.mjs, whose light one it takes the place of; mid.mjs is not needed.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { compactPrimitive, meshopt, prune, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';

const [, , FROM, ...names] = process.argv, TO = fileURLToPath(new URL('../../public/models/close/', import.meta.url)), LITE = +(process.env.LITE || 9000), SIDE = +(process.env.SIDE || 1024);
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization, EXTTextureWebP]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const panes = (doc, name) => { // as in pack.mjs
  const f = `${FROM}/${name}_glass.json`, quads = existsSync(f) ? JSON.parse(readFileSync(f)) : []; if (!quads.length) return;
  const b = doc.getRoot().listBuffers()[0], Q = [], M = [], J = [], acc = (a, t) => doc.createAccessor().setType(t).setArray(a).setBuffer(b);
  quads.forEach((q, k) => { const [u, v] = [1, 3].map((i) => q[i].map((x, j) => x - q[0][j])), w = [0, 1, 2].map((i) => u[(i + 1) % 3] * v[(i + 2) % 3] - u[(i + 2) % 3] * v[(i + 1) % 3]), l = Math.hypot(...w); q.forEach((c) => { Q.push(...c); M.push(...w.map((x) => x / l)); }); J.push(...[0, 1, 2, 0, 2, 3].map((i) => k * 4 + i)); });
  const glass = doc.createMaterial('glass').setBaseColorFactor([0.05, 0.11, 0.085, 0.4]).setMetallicFactor(0).setRoughnessFactor(0.04).setAlphaMode('BLEND').setDoubleSided(true);
  doc.getRoot().listScenes()[0].addChild(doc.createNode('glass').setMesh(doc.createMesh('glass').addPrimitive(doc.createPrimitive().setIndices(acc(new Uint16Array(J), 'SCALAR')).setAttribute('POSITION', acc(new Float32Array(Q), 'VEC3')).setAttribute('NORMAL', acc(new Float32Array(M), 'VEC3')).setMaterial(glass))));
};
for (const name of names) for (const mid of [false, true]) {
  const doc = await io.read(`${FROM}/${name}_flat.glb`); await doc.transform(weld()); const p = doc.getRoot().listMeshes()[0].listPrimitives()[0], P = new Float32Array(p.getAttribute('POSITION').getArray()), I = new Uint32Array(p.getIndices().getArray()), n = P.length / 3, look = new Float32Array(n * 5), N = p.getAttribute('NORMAL').getArray(), U = p.getAttribute('TEXCOORD_0').getArray();
  for (let i = 0; i < n; i++) { look.set(N.subarray(i * 3, i * 3 + 3), i * 5); look.set(U.subarray(i * 2, i * 2 + 2), i * 5 + 3); }
  if (!mid) { const [few] = MeshoptSimplifier.simplifyWithAttributes(I, P, 3, look, 5, [0.3, 0.3, 0.3, 1.5, 1.5], null, Math.min(I.length, LITE * 3), 0.01, ['Prune', 'Permissive']); p.getIndices().setArray(new Uint32Array(few)); compactPrimitive(p); }
  doc.createExtension(EXTTextureWebP).setRequired(true); const m = p.getMaterial().setName(mid ? 'mid' : 'lite').setRoughnessFactor(mid ? 1 : 0.88).setMetallicFactor(mid ? 1 : 0).setBaseColorFactor([1, 1, 1, 1]).setDoubleSided(false);
  const picture = async (key, side, quality) => doc.createTexture(`flat${key}`).setImage(await sharp(`${FROM}/${name}_flat${key}.png`).resize(side, side).webp({ quality, effort: 6 }).toBuffer()).setMimeType('image/webp');
  if (mid) { const orm = await picture('_orm', SIDE, 80); m.setBaseColorTexture(await picture('_colour', SIDE * 2, 84)).setMetallicRoughnessTexture(orm).setOcclusionTexture(orm).setNormalTexture(await picture('_normal', SIDE * 2, 86)); } else m.setBaseColorTexture(await picture('', SIDE, 82));
  panes(doc, name); const file = `${TO}${name}-${mid ? 'mid' : 'lite'}.glb`, now = p.getIndices().getCount() / 3;
  await doc.transform(prune(), meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 14 })); await io.write(file, doc); console.log(`${name}, ${mid ? 'middle' : 'light'}: ${I.length / 3} triangles, now ${now}, ${(statSync(file).size / 1000).toFixed(0)} KB`);
}
