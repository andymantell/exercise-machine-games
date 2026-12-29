// Finds the light models (NAME-lite.glb) that are darker than their own full ones, and makes them anew from what is in the game, without baking again: models packed before
// pictures.py left out the black between the baked pieces went black from afar. node tools/close/far.mjs FOLDER [NAME ...]   unpacks the full ones into FOLDER as pack.mjs
// wants them; then PY far.py FOLDER, and node pack.mjs FOLDER NAME with FAR=1 for the light one alone.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Logger, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { clearNodeTransform, dequantize } from '@gltf-transform/functions';
import { MeshoptDecoder } from 'meshoptimizer';
const [TO, ...only] = process.argv.slice(2), AT = fileURLToPath(new URL('../../public/models/close/', import.meta.url)); mkdirSync(TO, { recursive: true }); await MeshoptDecoder.ready;
const io = new NodeIO().setLogger(new Logger(Logger.Verbosity.ERROR)).registerExtensions([EXTMeshoptCompression, KHRMeshQuantization, EXTTextureWebP]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
if (only[0] === 'check') { // which are darker than they should be: name and triangles, for pack.mjs
  for (const f of JSON.parse(readFileSync(`${TO}/far.json`))) {
    const d = await io.read(`${TO}/${f.name}.glb`), p = d.getRoot().listMeshes()[0].listPrimitives()[0], P = p.getAttribute('POSITION').getArray(), U = p.getAttribute('TEXCOORD_0').getArray(), I = p.getIndices().getArray(), raw = readFileSync(`${TO}/${f.name}_small.rgb`); let area = 0; const mean = [0, 0, 0];
    for (let t = 0; t < I.length; t += 3) { const [e, g, h] = [0, 1, 2].map((q) => P.subarray(I[t + q] * 3, I[t + q] * 3 + 3)), a = [0, 1, 2].map((q) => g[q] - e[q]), b = [0, 1, 2].map((q) => h[q] - e[q]), s = Math.hypot(a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]); area += s; const [u, v] = [0, 1].map((q) => Math.min(255, Math.max(0, Math.floor(((U[I[t] * 2 + q] + U[I[t + 1] * 2 + q] + U[I[t + 2] * 2 + q]) / 3) * 256)))); for (let q = 0; q < 3; q++) mean[q] += (raw[(v * 256 + u) * 3 + q] / 255) ** 2.2 * s; }
    const lum = (c) => c[0] * 0.2126 + c[1] * 0.7152 + c[2] * 0.0722, share = lum(f.lite) / lum(mean.map((v) => v / area)); console.log(share < 0.85 ? 'dark' : 'fine', f.name, f.triangles, share.toFixed(2), f.spare ? 'more than one mesh' : '');
  }
  process.exit();
}
const list = [];
for (const f of readdirSync(AT)) {
  const name = f.replace(/-lite\.glb$/, ''); if (name === f || (only.length && !only.includes(name))) continue;
  const lite = await io.read(AT + f), full = await io.read(`${AT}${name}.glb`).catch(() => null); if (!full) continue;
  const c = lite.getRoot().listMeshes()[0].listPrimitives()[0], col = c.getAttribute('COLOR_0'), P = c.getAttribute('POSITION'), I = c.getIndices(); if (!col) continue;
  let area = 0; const mean = [0, 0, 0], e = [0, 0, 0], g = [0, 0, 0], h = [0, 0, 0], k = [];
  for (let t = 0; t < I.getCount(); t += 3) { const v = [0, 1, 2].map((q) => I.getScalar(t + q)); P.getElement(v[0], e); P.getElement(v[1], g); P.getElement(v[2], h); const a = g.map((x, q) => x - e[q]), b = h.map((x, q) => x - e[q]), s = Math.hypot(a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]); area += s; for (const i of v) { col.getElement(i, k); for (let q = 0; q < 3; q++) mean[q] += (k[q] * s) / 3; } }
  const node = full.getRoot().listNodes().find((n) => n.getMesh() && n.getMesh().listPrimitives()[0].getMaterial()?.getBaseColorTexture()); if (!node) continue;
  await full.transform(dequantize()); clearNodeTransform(node);
  const m = node.getMesh().listPrimitives()[0].getMaterial(); writeFileSync(`${TO}/${name}_colour.webp`, m.getBaseColorTexture().getImage()); for (const t of [m.getMetallicRoughnessTexture(), m.getNormalTexture(), m.getOcclusionTexture()]) t?.dispose();
  for (const x of full.getRoot().listExtensionsUsed()) if (x.extensionName !== 'EXT_texture_webp') x.dispose(); for (const n of full.getRoot().listNodes()) if (n !== node) n.dispose();
  await io.write(`${TO}/${name}.glb`, full); list.push({ name, lite: mean.map((v) => v / area), triangles: I.getCount() / 3, spare: lite.getRoot().listMeshes().length > 1 });
}
writeFileSync(`${TO}/far.json`, JSON.stringify(list)); console.log(list.length, 'unpacked');
