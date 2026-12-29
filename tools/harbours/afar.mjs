// The boats as they are drawn far off: node tools/harbours/afar.mjs. Every typical boat (public/models/close/moor-*-lite.glb) and every launch with a home mooring, each simplified from
// her light model to a few hundred triangles, with her colours in her corners, all in one file: public/models/close/afar.glb, a mesh each, by the light file's name.
// The lifeboats (src/scenery/lifeboat.js), which are bigger and looked at more, have a file and a budget of their own: lifeboats-afar.glb.
import { readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Document, Logger, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { dequantize, meshopt } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import { BOATS } from '../../src/boats/catalogue.js';
import { VISITORS } from '../../src/scenery/lifeboat.js';
import { HOMES } from '../../src/scenery/moorings.js';

const PUBLIC = fileURLToPath(new URL('../../public/', import.meta.url)), SMALL = 450, LARGE = 1100, LIFEBOAT = 3000; // triangles: a typical boat, a launch, a lifeboat
Logger.DEFAULT_INSTANCE = new Logger(Logger.Verbosity.WARN);
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]); MeshoptSimplifier.useExperimentalFeatures = true;
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization, EXTTextureWebP]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4), hex = (h) => [1, 3, 5].map((i) => linear(parseInt(h.slice(i, i + 2), 16) / 255));

const jobs = new Map(readdirSync(`${PUBLIC}models/close`).filter((f) => /^moor-.*-lite\.glb$/.test(f)).map((f) => [`models/close/${f}`, { most: SMALL }]));
for (const id of Object.keys(HOMES)) { const b = BOATS.find((o) => o.id === id); for (const u of [b.model?.url, ...b.liveries.map((l) => l.url)]) if (u) jobs.set(u, { most: LARGE, colours: b.liveries.at(-1)?.colours }); }
async function make(file, jobs) {
  const out = new Document(), buffer = out.createBuffer(), scene = out.createScene(), mat = out.createMaterial('afar').setRoughnessFactor(0.55).setMetallicFactor(0).setDoubleSided(true), acc = (a, t) => out.createAccessor().setType(t).setArray(a).setBuffer(buffer);
  for (const [url, { most, colours }] of [...jobs].sort()) {
    const doc = await io.read(PUBLIC + url); await doc.transform(dequantize());
    const pos = [], attr = [], idx = [], key = new Map();
    for (const node of doc.getRoot().listNodes()) {
      if (!node.getMesh() || /watermask/.test(node.getName() + node.getMesh().getName())) continue;
      const m = node.getWorldMatrix(), dir = (x, y, z) => { const v = [0, 1, 2].map((i) => m[i] * x + m[4 + i] * y + m[8 + i] * z), l = Math.hypot(...v) || 1; return v.map((q) => q / l); };
      for (const p of node.getMesh().listPrimitives()) {
        const P = p.getAttribute('POSITION'), N = p.getAttribute('NORMAL'), C = p.getAttribute('COLOR_0'), I = p.getIndices(), mt = p.getMaterial(), own = colours?.[mt?.getName()], base = own ? hex(own) : (mt?.getBaseColorFactor() ?? [1, 1, 1]), e = [], at = [];
        for (let i = 0; i < P.getCount(); i++) {
          P.getElement(i, e); const w = [0, 1, 2].map((q) => m[q] * e[0] + m[4 + q] * e[1] + m[8 + q] * e[2] + m[12 + q]); N.getElement(i, e); const n = dir(e[0], e[1], e[2]); const c = C ? C.getElement(i, []).slice(0, 3) : [1, 1, 1];
          const col = c.map((v, q) => v * base[q]), k = `${w.map((v) => Math.round(v * 200))},${n.map((v) => Math.round(v * 1.2))},${col.map((v) => Math.round(v * 6))}`;
          if (!key.has(k)) { key.set(k, pos.length / 3); pos.push(...w); attr.push(...n, ...col); }
          at.push(key.get(k));
        }
        for (let i = 0; i < (I ? I.getCount() : at.length); i += 3) { const t = [0, 1, 2].map((q) => at[I ? I.getScalar(i + q) : i + q]); if (t[0] !== t[1] && t[1] !== t[2] && t[0] !== t[2]) idx.push(...t); }
      }
    }
    const [few, error] = MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(idx), new Float32Array(pos), 3, new Float32Array(attr), 6, [0.15, 0.15, 0.15, 0.5, 0.5, 0.5], null, most * 3, 1, ['Prune', 'Permissive']);
    const used = new Map(), ix = [...few].map((v) => { if (!used.has(v)) used.set(v, used.size); return used.get(v); }), from = [...used.keys()], name = url.replace(/^.*\/|\.glb$/g, '');
    const prim = out.createPrimitive().setIndices(acc(new Uint16Array(ix), 'SCALAR')).setAttribute('POSITION', acc(new Float32Array(from.flatMap((v) => pos.slice(v * 3, v * 3 + 3))), 'VEC3'))
      .setAttribute('NORMAL', acc(new Float32Array(from.flatMap((v) => attr.slice(v * 6, v * 6 + 3))), 'VEC3')).setAttribute('COLOR_0', acc(new Float32Array(from.flatMap((v) => attr.slice(v * 6 + 3, v * 6 + 6))), 'VEC3')).setMaterial(mat);
    scene.addChild(out.createNode(name).setMesh(out.createMesh(name).addPrimitive(prim)));
    console.log(name, idx.length / 3, '->', ix.length / 3, `${(error * 100).toFixed(1)} % off`);
  }
  await out.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 14, quantizeNormal: 8, quantizeColor: 8 })); await io.write(file, out);
  console.log(jobs.size, 'boats', (statSync(file).size / 1000).toFixed(0), 'kB');
}
await make(`${PUBLIC}models/close/afar.glb`, jobs);
await make(`${PUBLIC}models/close/lifeboats-afar.glb`, new Map(['lifeboat', ...VISITORS.map((b) => b.name)].map((n) => [`models/close/${n}-lite.glb`, { most: LIFEBOAT }])));
