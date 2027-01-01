// Packs what air.py baked into the game:   node tools/air/pack.mjs FOLDER NAME ...   Each comes out twice in public/models/air/: NAME.glb with its full pictures, for a strong machine close to,
// and NAME-lite.glb for phones and from afar, thinned, with its colours in one small picture (so the lettering stays true) and its shine in another.
import { mkdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Logger, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { compactPrimitive, dedup, meshopt, prune, weld } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';

const FROM = process.argv[2], TO = fileURLToPath(new URL('../../public/models/air/', import.meta.url));
// the sides of the pictures (colour, shine, bumps), full and light; triangles of the light one
const SIZES = { twinotter: [4096, 2048, 2048, 2048, 512, 9000], islander: [4096, 2048, 2048, 2048, 512, 9000], s76: [4096, 2048, 2048, 2048, 512, 8000], s76gear: [1024, 512, 512, 256, 128, 1500], s76rotor: [2048, 512, 1024, 512, 128, 2600], s76tail: [512, 256, 256, 256, 128, 500], prop3: [512, 256, 256, 256, 128, 500], prop2: [512, 256, 256, 256, 128, 400] };
Logger.DEFAULT_INSTANCE = new Logger(Logger.Verbosity.WARN);
await Promise.all([MeshoptEncoder.ready, MeshoptSimplifier.ready]); mkdirSync(TO, { recursive: true });
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization, EXTTextureWebP]).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const looks = (p, n) => { const N = p.getAttribute('NORMAL'), U = p.getAttribute('TEXCOORD_0'), o = new Float32Array(n * 5), e = []; for (let i = 0; i < n; i++) { N.getElement(i, e); o.set(e.slice(0, 3), i * 5); U.getElement(i, e); o.set(e.slice(0, 2), i * 5 + 3); } return o; };

for (const name of process.argv.slice(3)) {
  const [C, O, N, c, o, most] = SIZES[name];
  for (const lite of [false, true]) {
    const doc = await io.read(`${FROM}/${name}.glb`); await doc.transform(dedup(), weld()); doc.createExtension(EXTTextureWebP).setRequired(true);
    const p = doc.getRoot().listMeshes()[0].listPrimitives()[0], mat = doc.createMaterial(lite ? 'lite' : 'full').setMetallicFactor(1).setRoughnessFactor(1), I = new Uint32Array(p.getIndices().getArray());
    const pic = async (key, side, quality) => doc.createTexture(key).setMimeType('image/webp').setImage(await sharp(`${FROM}/${name}_${key}.png`).resize(side, side).webp({ quality, effort: 6, smartSubsample: true }).toBuffer());
    let off = 0;
    if (lite) {
      const P = new Float32Array(p.getAttribute('POSITION').getArray()), [few, error] = MeshoptSimplifier.simplifyWithAttributes(I, P, 3, looks(p, P.length / 3), 5, [0.25, 0.25, 0.25, 0.6, 0.6], null, Math.min(I.length, most * 3), 0.01, ['Prune']); off = error;
      p.setIndices(doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(few)).setBuffer(doc.getRoot().listBuffers()[0])); compactPrimitive(p);
    } else mat.setNormalTexture(await pic('normal', N, 84));
    const orm = await pic('orm', lite ? o : O, 80); mat.setBaseColorTexture(await pic('colour', lite ? c : C, lite ? 78 : 86)).setMetallicRoughnessTexture(orm).setOcclusionTexture(orm); p.setMaterial(mat);
    await doc.transform(prune(), meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 14 }));
    const to = `${TO}${name}${lite ? '-lite' : ''}.glb`; await io.write(to, doc); console.log(`${name}${lite ? ', light' : ''}: ${p.getIndices().getCount() / 3} triangles, ${(statSync(to).size / 1e6).toFixed(2)} MB${lite ? `, ${(off * 100).toFixed(2)} % off` : ''}`);
  }
}
