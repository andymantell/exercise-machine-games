// The boats as they are drawn far off: node tools/harbours/afar.mjs. Every typical boat (public/models/close/moor-*-lite.glb) and every launch with a home mooring, each simplified from
// her light model to one or two thousand triangles, with her colours in her corners, all in one file: public/models/close/afar.glb, a mesh each, by the light file's name.
// The lifeboats (src/scenery/lifeboat.js) have a file of their own, made the same way: lifeboats-afar.glb.
import { readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Document, Logger, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { dequantize, meshopt } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import { BOATS } from '../../src/boats/catalogue.js';
import { VISITORS } from '../../src/scenery/lifeboat.js';
import { HOMES } from '../../src/scenery/moorings.js';

const PUBLIC = fileURLToPath(new URL('../../public/', import.meta.url)), LOOSE = +(process.env.LOOSE || 0.045); // m her outline may be out by
Logger.DEFAULT_INSTANCE = new Logger(Logger.Verbosity.WARN);
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]); MeshoptSimplifier.useExperimentalFeatures = true;
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization, EXTTextureWebP]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4), hex = (h) => [1, 3, 5].map((i) => linear(parseInt(h.slice(i, i + 2), 16) / 255));

const at3 = (P, i) => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const area = (P, [a, b, c]) => Math.hypot(...cross(sub(at3(P, b), at3(P, a)), sub(at3(P, c), at3(P, a)))) / 2;

// Her paints: a dozen or so colours, each the mean of what it stands for.
function paints(pos, attr, idx, most = 16) {
  const n = pos.length / 3, w = new Float64Array(n), look = (i) => [0, 1, 2].map((q) => Math.max(0, attr[i * 6 + 3 + q]) ** (1 / 2.2)); for (let i = 0; i < idx.length; i += 3) { const t = idx.slice(i, i + 3), a = area(pos, t); for (const v of t) w[v] += a; }
  const L = Array.from({ length: n }, (_, i) => look(i)), gap = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2, best = new Float64Array(n).fill(1e9); let c = [L[w.indexOf(w.reduce((a, b) => Math.max(a, b), 0))]];
  while (c.length < most) { let j = 0, top = 0; for (let i = 0; i < n; i++) { best[i] = Math.min(best[i], gap(L[i], c.at(-1))); const v = best[i] * Math.sqrt(w[i]); if (v > top) { top = v; j = i; } } if (!(top > 0) || best[j] < 0.03) break; c.push(L[j]); }
  const of = new Int8Array(n), colour = c.map(() => [0, 0, 0]);
  for (let k = 0; k < 12; k++) { const sum = c.map(() => [0, 0, 0, 1e-12]); for (let i = 0; i < n; i++) { let b = 0, g = 1e9; for (let j = 0; j < c.length; j++) { const d = gap(L[i], c[j]); if (d < g) { g = d; b = j; } } of[i] = b; for (let q = 0; q < 3; q++) sum[b][q] += w[i] * L[i][q]; sum[b][3] += w[i]; } c = sum.map((s, j) => (s[3] > 1e-9 ? [0, 1, 2].map((q) => s[q] / s[3]) : c[j])); }
  const sum = c.map(() => [0, 0, 0, 1e-12]); for (let i = 0; i < n; i++) { for (let q = 0; q < 3; q++) sum[of[i]][q] += w[i] * attr[i * 6 + 3 + q]; sum[of[i]][3] += w[i]; } sum.forEach((s, j) => { colour[j] = [0, 1, 2].map((q) => s[q] / s[3]); });
  return { of, colour };
}

// Fewer triangles, without paint running from one part into another. She is taken apart into the pieces that hang together, and each is thinned by itself: the lines between two colours are left where they are.
// Fenders, rails, lettering and the like are left out, as they were what spread into blotches; a mast or a boom is a plain four-sided spar, and a mooring float keeps its shape and colour.
function thin(pos, attr, idx, loose) {
  const spot = new Map(), up = [], root = (j) => { while (up[j] !== j) j = up[j] = up[up[j]]; return j; }, id = new Int32Array(pos.length / 3); for (let i = 0; i < id.length; i++) { const k = at3(pos, i).map((v) => Math.round(v * 500)).join(); if (!spot.has(k)) { spot.set(k, up.length); up.push(up.length); } id[i] = spot.get(k); }
  for (let i = 0; i < idx.length; i += 3) { const a = root(id[idx[i]]); up[root(id[idx[i + 1]])] = a; up[root(id[idx[i + 2]])] = a; }
  const parts = new Map(), from = new Map(); for (let i = 0; i < idx.length; i += 3) { const r = root(id[idx[i]]); if (!parts.has(r)) { parts.set(r, []); from.set(r, []); } parts.get(r).push(idx[i], idx[i + 1], idx[i + 2]); from.get(r).push(i / 3); }
  const paint = paints(pos, attr, idx), shade = new Int8Array(idx.length / 3), kinds = [...paint.of]; for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = [0, 1, 2].map((q) => kinds[idx[i + q]]); shade[i / 3] = a === b || a === c ? a : b === c ? b : a; }
  const index = [], vertices = [], jobs = []; let error = 0; const put = (p, n, c) => vertices.push({ p, n, c }) - 1;
  for (const [r, tris] of parts) {
    let all = 0; const mid = [0, 0, 0], c = [0, 0, 0], used = [...new Set(tris)];
    for (let i = 0; i < tris.length; i += 3) { const t = tris.slice(i, i + 3), a = area(pos, t); all += a; for (const v of t) for (let q = 0; q < 3; q++) { mid[q] += (a * pos[v * 3 + q]) / 3; c[q] += (a * attr[v * 6 + 3 + q]) / 3; } }
    if (!(all > 0)) continue; for (let q = 0; q < 3; q++) { mid[q] /= all; c[q] /= all; }
    const far = (o) => used.reduce((b, v) => { const d = Math.hypot(...sub(at3(pos, v), o)); return d > b.d ? { d, p: at3(pos, v) } : b; }, { d: -1 }), A = far(mid).p, { p: B, d: long } = far(A), way = unit(sub(B, A)), round = all / long, wide = Math.max(...used.map((v) => { const w = sub(at3(pos, v), A), k = dot(w, way); return Math.hypot(...w.map((x, q) => x - way[q] * k)); }));
    if (Math.min(c[0], c[2]) - c[1] > 0.3 && long < 1.2) { jobs.push({ tris, faces: from.get(r), all, long, fixed: true }); continue; } // a float
    if (long > 1.5 && wide < Math.max(0.12, long * 0.03)) { // a spar
      if (round < 0.13) continue; const r = round / 2 / Math.PI, u = unit(cross(way, Math.abs(way[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])), w = cross(way, u), sides = [u, w, u.map((x) => -x), w.map((x) => -x)];
      const ends = [A, B].map((e) => { const m = sub(e, way.map((x) => x * dot(sub(e, mid), way))); return way.map((x, q) => mid[q] + x * dot(sub(e, mid), way)); });
      const g = ends.map((e) => sides.map((d) => put(e.map((x, q) => x + d[q] * r * 1.1), d, c))); for (let k = 0; k < 4; k++) { const n = (k + 1) % 4; index.push(g[0][k], g[1][k], g[0][n], g[0][n], g[1][k], g[1][n]); } continue;
    }
    if (long < 0.5 || all < 0.12 || round < 0.1) continue; jobs.push({ tris, faces: from.get(r), all, long });
  }
  for (const j of jobs) {
    // corners at one place are made one, but for where two paints meet
    const own = new Map(), P = [], K = [], ix = []; j.faces.forEach((f, i) => { for (let q = 0; q < 3; q++) { const v = j.tris[i * 3 + q], k = `${id[v]} ${shade[f]}`; if (!own.has(k)) { own.set(k, P.length / 3); P.push(...at3(pos, v)); K.push(shade[f]); } ix.push(own.get(k)); } });
    const whole = []; for (let i = 0; i < ix.length; i += 3) { const [a, b, c] = ix.slice(i, i + 3); if (a !== b && b !== c && a !== c) whole.push(a, b, c); }
    const [few, off] = MeshoptSimplifier.simplify(new Uint32Array(whole), new Float32Array(P), 3, 0, j.fixed ? 0.012 : loose, ['ErrorAbsolute']); error = Math.max(error, off);
    // which way each corner faces: with the faces round it that lie within 50 degrees of its own
    const N = [], round = new Map(), spot2 = (v) => at3(P, v).map((x) => Math.round(x * 500)).join(); for (let i = 0; i < few.length; i += 3) { const [a, b, c] = [0, 1, 2].map((q) => at3(P, few[i + q])); N.push(cross(sub(b, a), sub(c, a))); for (let q = 0; q < 3; q++) { const k = spot2(few[i + q]); if (!round.has(k)) round.set(k, []); round.get(k).push(i / 3); } }
    const to = new Map(); for (let i = 0; i < few.length; i++) { const v = few[i], me = unit(N[Math.floor(i / 3)]), n = [0, 0, 0]; for (const f of round.get(spot2(v))) if (dot(unit(N[f]), me) > 0.64) N[f].forEach((x, q) => { n[q] += x; }); const u = unit(n), k = `${v} ${u.map((x) => Math.round(x * 8))}`; if (!to.has(k)) to.set(k, put(at3(P, v), u, paint.colour[K[v]])); index.push(to.get(k)); }
  }
  return { index, vertices, error };
}

const jobs = new Map(readdirSync(`${PUBLIC}models/close`).filter((f) => /^moor-.*-lite\.glb$/.test(f)).map((f) => [`models/close/${f}`, {}]));
for (const id of Object.keys(HOMES)) { const b = BOATS.find((o) => o.id === id); for (const u of [b.model?.url, ...b.liveries.map((l) => l.url)]) if (u) jobs.set(u, { colours: b.liveries.at(-1)?.colours }); }
async function make(file, jobs) {
  const out = new Document(), buffer = out.createBuffer(), scene = out.createScene(), mats = new Map(), paint = (r) => { const k = r.toFixed(2); if (!mats.has(k)) mats.set(k, out.createMaterial(`afar ${k}`).setRoughnessFactor(+k).setMetallicFactor(0).setDoubleSided(false)); return mats.get(k); }, acc = (a, t) => out.createAccessor().setType(t).setArray(a).setBuffer(buffer);
  for (const [url, { colours }] of [...jobs].sort()) {
    const doc = await io.read(PUBLIC + url); await doc.transform(dequantize());
    const pos = [], attr = [], idx = [], key = new Map(); let rough = 0, whole = 0; // how dull she is: the mean over her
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
        for (let i = 0; i < (I ? I.getCount() : at.length); i += 3) { const t = [0, 1, 2].map((q) => at[I ? I.getScalar(i + q) : i + q]); if (t[0] !== t[1] && t[1] !== t[2] && t[0] !== t[2]) { idx.push(...t); const a = area(pos, t); rough += a * (mt?.getRoughnessFactor() ?? 0.5); whole += a; } }
      }
    }
    const { index: ix, vertices: from, error } = thin(pos, attr, idx, LOOSE), name = url.replace(/^.*\/|\.glb$/g, '');
    const prim = out.createPrimitive().setIndices(acc(new Uint16Array(ix), 'SCALAR')).setAttribute('POSITION', acc(new Float32Array(from.flatMap((v) => v.p)), 'VEC3'))
      .setAttribute('NORMAL', acc(new Float32Array(from.flatMap((v) => v.n)), 'VEC3')).setAttribute('COLOR_0', acc(new Float32Array(from.flatMap((v) => v.c)), 'VEC3')).setMaterial(paint(rough / Math.max(1e-9, whole)));
    scene.addChild(out.createNode(name).setMesh(out.createMesh(name).addPrimitive(prim)));
    console.log(name, idx.length / 3, '->', ix.length / 3, `${(error * 100).toFixed(1)} % off`);
  }
  await out.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 14, quantizeNormal: 8, quantizeColor: 8 })); await io.write(file, out);
  console.log(jobs.size, 'boats', (statSync(file).size / 1000).toFixed(0), 'kB');
}
await make(`${PUBLIC}models/close/afar.glb`, jobs);
await make(`${PUBLIC}models/close/lifeboats-afar.glb`, new Map(['lifeboat', ...VISITORS.map((b) => b.name)].map((n) => [`models/close/${n}-lite.glb`, {}])));
