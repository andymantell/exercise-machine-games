// Packs the detailed models (hut.py, boats.py) into the game: node tools/close/pack.mjs FOLDER. Each comes out twice in public/models/close/: NAME.glb with its
// pictures, for strong machines close to, and NAME-lite.glb, simplified from it with its colours in its corners, for phones and for afar.
// LITE=40000 SMALL=4096 PAINTED=1 (SMALL for pictures.py too) is for one with lettering and sharp edges of paint: its corners are not made one across a change of colour.
// Before it, pictures.py turns the baked pictures into WebP.
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Document, Logger, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { dedup, meshopt, prune, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import { letters } from './letters.mjs';

const FROM = process.argv[2], TO = fileURLToPath(new URL('../../public/models/close/', import.meta.url)), LITE = +(process.env.LITE || 5000), SMALL = +(process.env.SMALL || 256), PAINTED = !!process.env.PAINTED; // triangles; the picture the corners take their colour from
// TINT=0.16: how dark clear panes are, for old thin glass seen from near.
// THIN=1: for leaves, seen from both sides; THIN=4 for a tree, where only the separate leaves of up to four corners are such, and not its wood
Logger.DEFAULT_INSTANCE = new Logger(Logger.Verbosity.WARN);
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]); MeshoptSimplifier.useExperimentalFeatures = true;
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization, EXTTextureWebP]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
mkdirSync(TO, { recursive: true });
const squeeze = (doc) => doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 14, quantizeColor: 8 }));

// Panes to see through (NAME_glass.json, four corners each, in the game's axes) go in as a second mesh with a tinted surface of its own.
// Panes washed white (NAME_wash.json: four corners, how thick the wash is at each, and how white) come before them, for they lie behind.
const whitened = (doc, name, light) => { // each pane is nine pieces, side by side; the light one takes its outer corners
  const f = `${FROM}/${name}_wash.json`; if (!existsSync(f)) return;
  const b = doc.getRoot().listBuffers()[0], P = [], N = [], C = [], I = [], acc = (a, t) => doc.createAccessor().setType(t).setArray(a).setBuffer(b);
  let all = JSON.parse(readFileSync(f)); if (light) all = Array.from({ length: all.length / 9 }, (_, k) => { const at = [0, 6, 8, 2].map((i) => all[k * 9 + i]); return [at.map((c, i) => c[0][i]), at.map((c, i) => c[1][i]), at[0][2]]; });
  all.forEach(([q, thick, tone], k) => { const [u, v] = [1, 3].map((i) => q[i].map((x, j) => x - q[0][j])), n = [0, 1, 2].map((i) => u[(i + 1) % 3] * v[(i + 2) % 3] - u[(i + 2) % 3] * v[(i + 1) % 3]), l = Math.hypot(...n) * (n[1] < 0 ? -1 : 1); q.forEach((p, i) => { P.push(...p); N.push(...n.map((x) => x / l)); C.push(tone, tone, tone * 0.98, thick[i]); }); I.push(...(l > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]).map((i) => k * 4 + i)); });
  const wash = doc.createMaterial('wash').setBaseColorFactor([0.72, 0.72, 0.69, 1]).setMetallicFactor(0).setRoughnessFactor(0.5).setAlphaMode('BLEND').setDoubleSided(true);
  const p = doc.createPrimitive().setIndices(acc(new Uint16Array(I), 'SCALAR')).setAttribute('POSITION', acc(new Float32Array(P), 'VEC3')).setAttribute('NORMAL', acc(new Float32Array(N), 'VEC3')).setAttribute('COLOR_0', acc(new Float32Array(C), 'VEC4')).setMaterial(wash);
  doc.getRoot().listScenes()[0].addChild(doc.createNode('wash').setMesh(doc.createMesh('wash').addPrimitive(p)));
};
const panes = (doc, name, light) => {
  whitened(doc, name, light); const f = `${FROM}/${name}_glass.json`, quads = existsSync(f) ? JSON.parse(readFileSync(f)) : []; if (!quads.length) return;
  const b = doc.getRoot().listBuffers()[0], P = [], N = [], I = [], acc = (a, t) => doc.createAccessor().setType(t).setArray(a).setBuffer(b);
  quads.forEach((q, k) => { const [u, v] = [1, 3].map((i) => q[i].map((x, j) => x - q[0][j])), n = [0, 1, 2].map((i) => u[(i + 1) % 3] * v[(i + 2) % 3] - u[(i + 2) % 3] * v[(i + 1) % 3]), l = Math.hypot(...n); q.forEach((p) => { P.push(...p); N.push(...n.map((x) => x / l)); }); I.push(...[0, 1, 2, 0, 2, 3].map((i) => k * 4 + i)); });
  const glass = doc.createMaterial('glass').setBaseColorFactor([0.05, 0.11, 0.085, +(process.env.TINT || 0.4)]).setMetallicFactor(0).setRoughnessFactor(0.04).setAlphaMode('BLEND').setDoubleSided(true);
  const p = doc.createPrimitive().setIndices(acc(new Uint16Array(I), 'SCALAR')).setAttribute('POSITION', acc(new Float32Array(P), 'VEC3')).setAttribute('NORMAL', acc(new Float32Array(N), 'VEC3')).setMaterial(glass);
  doc.getRoot().listScenes()[0].addChild(doc.createNode('glass').setMesh(doc.createMesh('glass').addPrimitive(p)));
};

for (const name of process.argv.slice(3)) {
  const doc = await io.read(`${FROM}/${name}.glb`); await doc.transform(dedup(), weld(), prune());
  const node = doc.getRoot().listNodes().find((n) => n.getMesh()), prim = node.getMesh().listPrimitives()[0], mat = prim.getMaterial();
  if (process.env.THIN) { // leaves take the light as the ground under them does, from both sides alike
    const up = prim.getAttribute('NORMAL'), i = prim.getIndices(), a = i.getArray(), n = new Float32Array(up.getArray()), root = Uint32Array.from({ length: n.length / 3 }, (_, k) => k), many = new Uint32Array(root.length), find = (v) => { while (root[v] !== v) v = root[v] = root[root[v]]; return v; };
    for (let t = 0; t < a.length; t += 3) { root[find(a[t + 1])] = find(a[t]); root[find(a[t + 2])] = find(a[t]); }
    for (let v = 0; v < root.length; v++) many[find(v)]++;
    const thin = (v) => +process.env.THIN < 2 || many[find(v)] <= +process.env.THIN, both = [...a];
    for (let v = 0; v < root.length; v++) if (thin(v)) for (let q = 0; q < 3; q++) n[v * 3 + q] = q === 1 ? 0.97 : n[v * 3 + q] * 0.24;
    for (let t = 0; t < a.length; t += 3) if (thin(a[t])) both.push(a[t], a[t + 2], a[t + 1]);
    up.setArray(n); i.setArray(new Uint32Array(both)); mat.setDoubleSided(false);
  }
  const P = prim.getAttribute('POSITION').getArray(), N = prim.getAttribute('NORMAL').getArray(), U = prim.getAttribute('TEXCOORD_0').getArray(), all = new Uint32Array(prim.getIndices().getArray());

  // The light one. Corners at one place facing much the same way are made one, with the mean of their colours, so that nothing holds the simplifier back.
  const raw = readFileSync(`${FROM}/${name}_small.rgb`), key = new Map(), first = [], pos = [], nor = [], col = [], n = [];
  const read = (u, v) => (Math.min(SMALL - 1, Math.floor(v * SMALL)) * SMALL + Math.min(SMALL - 1, Math.floor(u * SMALL))) * 3;
  const { rest: I, faces } = PAINTED ? letters(P, all, (c) => { const o = read(U[all[c] * 2], U[all[c] * 2 + 1]); return [0, 1, 2].map((q) => (raw[o + q] / 255) ** 2.2); }) : { rest: all, faces: [] }; // lettering is kept as it is (letters.mjs)
  const idx = new Uint32Array(I.length), lettered = faces.reduce((a, f) => a + f.index.length / 3, 0);
  for (let c = 0; c < I.length; c++) {
    const i = I[c], t = c - (c % 3), into = PAINTED ? 0.6 : 0, [u, v] = [0, 1].map((q) => U[i * 2 + q] * (1 - into) + ((U[I[t] * 2 + q] + U[I[t + 1] * 2 + q] + U[I[t + 2] * 2 + q]) / 3) * into), at = read(u, v); // a painted corner's colour is read a little inside its own face
    const k = `${[0, 1, 2].map((q) => Math.round(P[i * 3 + q] * 2000))},${[0, 1, 2].map((q) => Math.round(N[i * 3 + q] * 1.2))}`; if (!key.has(k)) key.set(k, []);
    let j = key.get(k).find((o) => !PAINTED || [0, 1, 2].every((q) => Math.abs(first[o * 3 + q] - raw[at + q]) < 45)); // PAINTED: only corners of one colour are made one
    if (j === undefined) { key.get(k).push((j = n.length)); n.push(0); first.push(raw[at], raw[at + 1], raw[at + 2]); pos.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); nor.push(0, 0, 0); col.push(0, 0, 0); }
    idx[c] = j; n[j]++; for (let q = 0; q < 3; q++) { nor[j * 3 + q] += N[i * 3 + q]; col[j * 3 + q] += (raw[at + q] / 255) ** 2.2; }
  }
  for (let j = 0; j < n.length; j++) { const l = Math.hypot(nor[j * 3], nor[j * 3 + 1], nor[j * 3 + 2]) || 1; for (let q = 0; q < 3; q++) { nor[j * 3 + q] /= l; col[j * 3 + q] /= n[j]; } }
  const pp = new Float32Array(pos), at = new Float32Array(n.length * 6); for (let j = 0; j < n.length; j++) for (let q = 0; q < 3; q++) { at[j * 6 + q] = nor[j * 3 + q]; at[j * 6 + 3 + q] = col[j * 3 + q]; }
  const seen = new Map(), keep = new Uint8Array(n.length); // 2: where two colours of paint meet, the line between them stays where it is (meshopt_SimplifyVertex_Protect)
  if (PAINTED) { const spot = (j) => [0, 1, 2].map((q) => Math.round(pos[j * 3 + q] * 2000)).join(), same = (a, b) => [0, 1, 2].every((q) => Math.abs(col[a * 3 + q] ** (1 / 2.2) - col[b * 3 + q] ** (1 / 2.2)) < 0.2);
    for (let j = 0; j < n.length; j++) { const k = spot(j); if (!seen.has(k)) seen.set(k, []); seen.get(k).push(j); }
    for (const at of seen.values()) if (at.some((j) => !same(j, at[0]))) for (const j of at) keep[j] = 2; }
  const [few, error] = MeshoptSimplifier.simplifyWithAttributes(idx, pp, 3, at, 6, [0.3, 0.3, 0.3, 0.8, 0.8, 0.8], PAINTED ? keep : null, Math.min(idx.length, Math.max(0, LITE - lettered) * 3), 0.05, ['Prune', 'Permissive']);
  const used = new Map(), whole = [...few]; for (const f of faces) { const o = pos.length / 3; pos.push(...f.pos); for (let j = 0; j < f.pos.length; j += 3) { nor.push(...f.normal); col.push(...f.colour); } whole.push(...f.index.map((j) => j + o)); }
  const ix = whole.map((v) => { if (!used.has(v)) used.set(v, used.size); return used.get(v); }), from = [...used.keys()], pick = (a) => new Float32Array(from.flatMap((v) => [a[v * 3], a[v * 3 + 1], a[v * 3 + 2]]));
  const d = new Document(), b = d.createBuffer(), acc = (a, t) => d.createAccessor().setType(t).setArray(a).setBuffer(b);
  const p = d.createPrimitive().setIndices(acc(new Uint32Array(ix), 'SCALAR')).setAttribute('POSITION', acc(pick(pos), 'VEC3')).setAttribute('NORMAL', acc(pick(nor), 'VEC3')).setAttribute('COLOR_0', acc(pick(col), 'VEC3')).setMaterial(d.createMaterial('lite').setRoughnessFactor(0.6).setMetallicFactor(0));
  d.createScene().addChild(d.createNode(name).setMesh(d.createMesh(name).addPrimitive(p)).setMatrix(node.getMatrix()));
  panes(d, name, true); await squeeze(d); await io.write(`${TO}${name}-lite.glb`, d);

  if (process.env.FAR) { console.log(`${name}: light one alone, ${whole.length / 3} triangles`); continue; } // far.mjs
  doc.createExtension(EXTTextureWebP).setRequired(true);
  for (const [t, f] of [[mat.getBaseColorTexture(), 'colour'], [mat.getMetallicRoughnessTexture(), 'orm'], [mat.getNormalTexture(), 'normal']]) t.setImage(readFileSync(`${FROM}/${name}_${f}.webp`)).setMimeType('image/webp').setURI('');
  mat.setOcclusionTexture(mat.getMetallicRoughnessTexture()).setMetallicFactor(1).setRoughnessFactor(1);
  panes(doc, name); await squeeze(doc); await io.write(`${TO}${name}.glb`, doc);
  const mb = (f) => (statSync(TO + f).size / 1e6).toFixed(2);
  console.log(`${name}: ${all.length / 3} triangles, ${mb(`${name}.glb`)} MB; light ${whole.length / 3} (lettering ${lettered} in ${faces.length}), ${mb(`${name}-lite.glb`)} MB, ${(error * 100).toFixed(2)} % off`);
}
