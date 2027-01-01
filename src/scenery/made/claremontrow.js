// The four houses that run down the street from Claremont, Hugh Town (OpenStreetMap 992433979, ..978, ..977 and 232912393, from Claremont down): cream, granite, cream, granite, under one long roof
// with two slated dormers. P1693 (2008) shows all four aslant from up the street, P1404 (new) the near house square on. Both cameras and the row were solved together with Claremont's windows and the
// laser survey, within 2 pixels. The near house is as P1404 has it (buff roughcast, white windows), no longer yellow with brown ones; its door was last seen in 2008, brown. The others are as in 2008.
// Not seen, so judged: everything behind (the heights and depths are the survey's and the map's, the windows made up), the far gable, the rooms. Left out: the car; a wire across the sky.
// u runs along the front from Claremont's corner, less and less down the street; o out from it; heights are above mean sea level. Claremont's own frame, turned a degree.
import { PAINTS, block, chance, gutter, pipe, ridge, slateEdge, tub } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { granite, lichen, slated } from '../recipes.js';
import { plant } from '../garden.js';
import own from './own.gen.js';

const F = new Frame(503.3, -452.9, 0.0191, 0.9998), of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const WHITE = gloss(0xeceeed), BROWN = gloss(0x3a211b, 'brown'), RED = gloss(0x4f281c, 'brown'), TAR = of('render', 0x1d1d1f), SLATE = of('slate', 0x5b5955), HUNG = of('slate', 0x3d4043), FELT = of('concrete', 0x7b7d7c), BACKWALL = of('render', 0xdcd7c8), LEAD = of('render', 0x8c9196), STONE = of('concrete', 0xa99a84), GREY = of('render', 0x7d7a73), CLAYRED = of('render', 0xa5533a), STEP = of('concrete', 0x8f887b), DARK = gloss(0x24272a, 'black'), SOIL = of('render', 0x3a3128);
const EAVE = 9.9, EDGE = 0.13, MID = -3.9, RIDGE = 12.5, BACK = -7, REAR = 10.35, UP = (RIDGE - EAVE) / (EDGE - MID), DOWN = (RIDGE - REAR) / (MID - BACK), HEAD = 9.8;
const street = (u) => { const S = [[-24, 4.45], [-17, 4.55], [-11, 4.7], [-5.5, 4.85], [0, 5.2]]; for (let i = 1; i < S.length; i++) if (u <= S[i][0] || i === S.length - 1) { const [a, p] = S[i - 1], [b, q] = S[i]; return p + ((q - p) * (u - a)) / (b - a); } };
const win = (u0, u1, y0, y1, paint, grid, more) => ({ u0, u1, y0, y1, style: { split: [], vent: [0.52], ...(grid && { grid }) }, make: 'sash', paint, frame: 0.075, deep: 0.2, sill: false, ajar: false, ...more }), way = (u0, u1, y1, paint, deep, leaf, more) => ({ u0, u1, y0: street((u0 + u1) / 2) + 0.1, y1, style: 'door', leaf, paint, frame: paint, step: false, deep, sill: false, ...more });
// warm stones in broad grey pointing (the near one), and smaller browner ones close set (the end of the row)
const WARM = { tones: [0x9b8269, 0x917b65, 0xa58a6d, 0x887767, 0xa18d7a, 0x9b795c, 0x8e8172, 0xa89582].map(lin), look: of('rubble', 0x928473), mortar: of('concrete', 0x9f9a90), high: [0.2, 0.42], long: [0.25, 0.75], rag: 0.04, joint: 0.011, swell: 0.014, rough: 0.012, split: 0.36, vary: 0.24, fill: true };
const DUN = { tones: [0x8c7962, 0x7f6e5b, 0x978269, 0x786b5c, 0x918070, 0x957a5f, 0x857867].map(lin), look: of('rubble', 0x837565), mortar: of('concrete', 0x83745f), high: [0.14, 0.32], long: [0.2, 0.58], rag: 0.04, joint: 0.008, swell: 0.014, rough: 0.014, split: 0.4, vary: 0.26, fill: true };
const sill = (m, h, look, thick = 0.14) => m.box(F, h.u0 - 0.13, h.u1 + 0.13, -0.15, 0.1, h.y0 - thick, h.y0, look, { under: true });
const HOUSES = {
  992433979: { u0: -5.3, u1: 0, wall: of('render', 0xcfc1ae), sills: of('concrete', 0xcfc3a8), tar: 0.3, seed: 1, orange: 0.34, holes: [win(-4.89, -4.02, 7.95, 9.36, WHITE, null, { deep: 0.12 }), win(-2.62, -1.75, 7.95, 9.36, WHITE, null, { deep: 0.12 }), win(-2.62, -1.73, 5.7, 7.03, WHITE, null, { deep: 0.12 }), way(-4.93, -4.05, 7.03, RED, 0.35, 'half')], back: [[-5.3, -0.1, -11.2, 10.45], [-5.3, -0.2, -15.6, 8.3]], stack: true },
  992433978: { u0: -11.0, u1: -5.3, stones: WARM, sills: STONE, seed: 23, orange: 0.1, holes: [win(-10.65, -9.65, 7.97, 9.37, WHITE, [2, 2]), win(-8.07, -7.05, 7.97, 9.37, WHITE, [2, 2]), win(-8.02, -7.05, 5.42, 6.83, WHITE, [2, 2]), way(-10.62, -9.68, 6.82, RED, 0.5, 'panel')], lintels: [[-10.95, -9.5, 6.83, 7.19], [-8.25, -6.85, 6.84, 7.18], [-10.85, -9.45, 9.38, 9.68], [-8.25, -6.85, 9.38, 9.68]], dormer: { u0: -8.2, u1: -7.26, y0: 10.78, y1: 11.76, o: -1.03, cheek: HUNG, trim: WHITE, hung: true }, back: [[-10.9, -7.9, -11.2, 10.45], [-9.4, -5.4, -17.2, 7.2]] },
  992433977: { u0: -16.8, u1: -11.0, wall: of('render', 0xead2a0), sills: of('concrete', 0xe0cfa2), tar: 0.34, seed: 3, orange: 0.06, holes: [win(-14.97, -14.05, 8.0, 9.42, WHITE), win(-12.3, -11.36, 8.0, 9.42, WHITE), win(-14.97, -14.05, 5.4, 6.8, WHITE, null, { style: { split: [] }, make: 'casement' }), way(-12.27, -11.36, 6.8, WHITE, 0.6, 'panel')], dormer: { u0: -13.68, u1: -12.74, y0: 10.8, y1: 11.92, o: -0.84, cheek: of('render', 0x2c2f33), trim: gloss(0x4a2a20, 'brown') }, back: [[-14.0, -11.1, -11.2, 10.45], [-14.2, -11.1, -19, 7.2]] },
  232912393: { u0: -23.05, u1: -16.8, stones: DUN, sills: STONE, seed: 41, orange: 0.04, end: true, holes: [win(-20.87, -19.85, 8.03, 9.47, BROWN), win(-18.1, -17.07, 8.03, 9.47, BROWN), win(-20.9, -19.88, 5.3, 6.77, BROWN), way(-18.0, -17.1, 6.77, BROWN, 0.5, 'panel')], lintels: [[-21.15, -19.6, 6.78, 7.12], [-18.25, -16.9, 6.78, 7.1]], back: [[-21.5, -17.0, -10.2, 9.3], [-22.2, -17.0, -19.7, 7.0]] },
};

// A slated dormer with a little gable: the main roof is cut by nothing, its foot is hidden in the slates.
function dormer(m, d) {
  const near = m.level > 2, c = (d.u0 + d.u1) / 2, half = (d.u1 - d.u0) / 2 + 0.16;
  m.dormer(F, d.o, { u0: d.u0, u1: d.u1, y0: d.y0, y1: d.y1, peak: 0.46, into: 3.1, wide: 0.16, foot: 0.32, style: { split: [], vent: [0.5], grid: [2, 1] }, make: 'sash', paint: WHITE, frame: 0.08, ajar: false, sill: false, look: d.cheek, cheeks: d.cheek, cover: of('slate', 0x6a6b69), trim: d.trim, lip: 0.1, over: 0.1, eave: 0.12 });
  if (!near) return;
  block(m, F, d.u0 - 0.06, d.u1 + 0.06, d.o - 0.02, d.o + 0.09, d.y0 - 0.06, d.y0, WHITE, { c: 0.01 }); m.box(F, d.u0 - 0.24, d.u1 + 0.24, d.o, d.o + 0.3, d.y0 - 0.24, d.y0 - 0.2, LEAD); // sill and its apron of lead
  // slates hung on its cheeks, row by row, as far back as the roof lets them be seen
  if (d.hung) for (const s of [1, -1]) for (let r = 0, g = F.across(s > 0 ? c + half : c - half, d.o, s); r < 8; r++) { const y = d.y0 - 0.3 + r * 0.19, reach = (y + 0.19 - EAVE - (EDGE - d.o) * UP) / UP; for (let a = 0, i = 0; a < reach; a += 0.25, i++) { const b = Math.min(reach, a + 0.245), k = 0.82 + 0.36 * chance(r * 7.1 + i * 3.3 + s); m.flat(g, [[s * a, 0.018, y], [s * b, 0.018, y], [s * b, 0.006, y + 0.19], [s * a, 0.006, y + 0.19]], [0, 1, 0], { ...HUNG, color: HUNG.color.map((v) => v * k) }); } }
}

function house(m, h) {
  const f = F, { u0, u1 } = h, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, foot = Math.min(street(u0), street(u1)) - 0.35, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  const wall = { u0, u1, y0: foot, top: [[u0, HEAD], [u1, HEAD]], holes: h.holes };
  if (h.stones) granite(m, f, { ...wall, holes: h.holes }, 'coursed', { ...h.stones, seed: h.seed, skip: fine ? (h.lintels ?? []).map(([a, b, y, z]) => ({ u0: a, u1: b, y0: y, y1: z })) : [] }); else m.wall(f, { ...wall, look: h.wall });
  if (fine) for (const [a, b, y, z] of h.lintels ?? []) block(m, f, a, b, -0.03, 0.045, y, z, { ...STONE, color: h.stones.tones[(Math.round(a * 7) & 7) % h.stones.tones.length] }, { c: 0.02 });
  // the deep sides of the openings are stone too, not pointing
  if (fine && h.stones) for (const q of h.holes) for (const s of [1, -1]) { const u = s > 0 ? q.u0 + 0.004 : q.u1 - 0.004; for (let y = q.y0, i = 0; y < q.y1 - 0.01; i++) { const z = Math.min(q.y1, y + 0.22 + 0.16 * chance(i * 3.7 + q.u0)); m.flat(f, [[u, -q.deep, y], [u, 0, y], [u, 0, z - 0.012], [u, -q.deep, z - 0.012]], [s, 0, 0], { ...STONE, color: h.stones.tones[Math.floor(chance(i * 5.1 + q.u1 + s) * 7)].map((v) => v * 0.9) }); y = z; } }
  if (some) for (const q of h.holes) if (q.style !== 'door') sill(m, q, h.sills); else box(q.u0 - 0.04, q.u1 + 0.04, -q.deep, 0.22, q.y0 - 0.25, q.y0, STEP);
  if (h.tar && some) { const d = h.holes.at(-1); for (const [a, b] of [[u0 + 0.03, d.u0], [d.u1, u1]]) { const n = Math.max(1, Math.round((b - a) / 2)); for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n; m.flat(f, [[p, 0.012, foot], [q, 0.012, foot], [q, 0.012, street(q) + h.tar], [p, 0.012, street(p) + h.tar]], [0, 1, 0], TAR); } } }
  // roof: slates to the street, to the back, ridge, gutter and the board behind it
  const end = h.end ? -23.3 : u0;
  slated(m, f, { left: () => end, right: () => u1, top: [MID, RIDGE], foot: [EDGE, EAVE], wide: 0.27, gauge: 0.19, slate: [0x5f5d58, 0x6a6762, 0x55544f, 0x716b62], growth: h.orange > 0.2 ? [0x8f6138, 0x9c6a3c, 0x7c5c3c] : [0x77705c, 0x857b60], grown: lichen({ ridge: h.orange * 0.5, all: h.orange * 0.55, long: u1 - end, seed: h.seed }), seed: h.seed });
  m.flat(f, [[end, BACK - 0.15, REAR - 0.1], [u1, BACK - 0.15, REAR - 0.1], [u1, MID, RIDGE + 0.03], [end, MID, RIDGE + 0.03]], [0, -DOWN, 1], { ...SLATE, whole: true });
  if (fine) { ridge(m, f, end, u1, MID, RIDGE + 0.07, UP, of('concrete', 0x6b665d)); box(end + 0.1, u1, 0, 0.05, HEAD - 0.02, EAVE - 0.03, of('concrete', 0xb9b09c)); }
  if (near) { slateEdge(m, f, end, u1, EDGE, EAVE, UP, SLATE); gutter(m, f, end, u1, EDGE + 0.01, EAVE - 0.03, WHITE); } else if (some) box(end, u1, 0.1, 0.23, EAVE - 0.12, EAVE - 0.02, WHITE);
  if (h.dormer && some) dormer(m, h.dormer);
  // the back: two storeys under a flat roof, then a low one
  const B = f.back(0, 0), pane = (a, b, y, z) => win(-b, -a, y, z, WHITE, null, { deep: 0.1, sill: true }), c = (u0 + u1) / 2, [A, Z] = h.back;
  m.wall(B, { u0: -u1, u1: -u0, o: -BACK, y0: foot, top: [[-u1, REAR - 0.02], [-u0, REAR - 0.02]], look: BACKWALL, holes: [] });
  for (const [[a, b, o, T], from, holes] of [[A, BACK, [pane((A[0] + A[1]) / 2 - 0.5, (A[0] + A[1]) / 2 + 0.5, 8.3, 9.4)]], [Z, BACK, [pane(Z[0] + 0.5, Z[0] + 1.4, 5.6, 6.7)]]]) {
    m.wall(B, { u0: -b, u1: -a, o: -o, y0: foot, top: [[-b, T], [-a, T]], look: BACKWALL, holes: some ? holes : [] }); m.wall(f.across(b, 0, 1), { u0: -from, u1: -o, y0: foot, top: [[-from, T], [-o, T]], look: BACKWALL }); m.wall(f.across(a, 0, -1), { u0: o, u1: from, y0: foot, top: [[o, T], [from, T]], look: BACKWALL }); m.flat(f, [[a - 0.08, from, T + 0.02], [b + 0.08, from, T + 0.02], [b + 0.08, o - 0.08, T - 0.05], [a - 0.08, o - 0.08, T - 0.05]], [0, 0, 1], { ...FELT, whole: true });
    if (fine) m.box(B, -b - 0.08, -a + 0.08, -o, -o + 0.08, T - 0.18, T - 0.03, WHITE, { under: true });
  }
}

const CAP = (m, u0, u1, o0, o1, y) => { m.box(F, u0 - 0.04, u1 + 0.04, o0 - 0.04, o1 + 0.04, y, y + 0.09, STEP, { under: true, back: true }); };
const EXTRA = {
  992433979(m) { // the grey stack on the join, and the white pipe there; the little stones let in under the eaves, all along
    const some = m.level > 0.5, fine = m.level > 1; if (some) { m.box(F, -6.05, -5.35, -4.35, -3.5, 11.7, 13.12, GREY, { back: true }); CAP(m, -6.05, -5.35, -4.35, -3.5, 13.05); }
    if (fine) { pipe(m, F, -5.43, 0.03, street(-5.4), 9.5, WHITE, 0.03); m.mesh.bar(F.at(-5.43, 0.06, 9.5), F.at(-5.9, 0.15, 9.82), 0.035, WHITE, 8); }
    if (m.level > 2) for (let u = -5.1; u < -0.1; u += 0.34) block(m, F, u, u + 0.085, 0.045, 0.056, HEAD - 0.005, HEAD + 0.02, DARK, { c: 0.003 });
  },
  992433978(m) { // a slate let into the wall, an oval plate by the door, a long box of stone to sit on
    if (m.level <= 1) return; const g = 0.05; m.flat(F, [[-6.52, g, 7.27], [-6.1, g, 7.25], [-6.12, g, 7.54], [-6.38, g, 7.53]], [0, 1, 0], HUNG);
    const N = m.level > 2 ? 20 : 8, c = [-9.4, 6.33], rim = Array.from({ length: N }, (_, i) => { const t = (i / N) * 6.2832; return [c[0] + 0.17 * Math.cos(t), 0.075, c[1] + 0.13 * Math.sin(t)]; }); for (let i = 0; i < N; i++) { const a = rim[i], b = rim[(i + 1) % N]; m.flat(F, [[c[0], 0.082, c[1]], a, b], [0, 1, 0], DARK); m.mesh.bar(F.at(...a), F.at(...b), 0.008, DARK, 4); }
    const y = street(-8); block(m, F, -8.72, -7.2, 0.1, 0.48, y - 0.1, y + 0.3, of('concrete', 0x5f5344), { c: 0.03, back: true }); for (const u of [-8.35, -7.55]) block(m, F, u - 0.15, u + 0.15, 0.47, 0.5, y + 0.02, y + 0.22, of('concrete', 0x8b7c66), { c: 0.01 });
  },
  992433977(m) { // two tiles with the number and name, the white letter box, pots along the foot
    if (m.level <= 1) return; block(m, F, -12.8, -12.43, 0, 0.022, 6.34, 6.46, CLAYRED, { c: 0.006 }); block(m, F, -12.75, -12.53, 0, 0.022, 6.13, 6.26, CLAYRED, { c: 0.006 }); block(m, F, -12.98, -12.55, 0, 0.14, 5.64, 5.95, WHITE, { c: 0.015 }); m.box(F, -13.0, -12.53, 0, 0.17, 5.95, 5.985, WHITE, { under: true }); if (m.level > 2) block(m, F, -12.9, -12.63, 0.14, 0.144, 5.85, 5.88, DARK, { c: 0.002 });
    for (const [u, o, s] of [[-15.25, 0.27, 0.36], [-14.75, 0.25, 0.4], [-13.62, 0.27, 0.4], [-13.1, 0.3, 0.36], [-11.5, 0.26, 0.46]]) tub(m, F, u, o, street(u) - 0.03, s, CLAYRED);
    plant(m.mesh, own.gardens.claremontrow, m.level);
  },
  232912393(m) { // the far gable and a shed against it, the white pipe at the corner, a round stone over the door's left
    const some = m.level > 0.5, L = F.across(-23.05, 0, -1), foot = 4.1, top = [[BACK, REAR - 0.06], [MID, RIDGE - 0.06], [0, EAVE + 0.02]]; m.wall(L, { u0: BACK, u1: 0, y0: foot, top, look: DUN.look });
    if (some) for (const [p, q, y, z] of [[EDGE, MID, EAVE, RIDGE], [MID, BACK - 0.15, RIDGE, REAR - 0.1]]) m.flat(L, [[q, 0.25, z - 0.16], [p, 0.25, y - 0.16], [p, 0.25, y + 0.03], [q, 0.25, z + 0.03]], [0, 1, 0], of('concrete', 0x8f887b));
    m.box(F, -25.5, -23.05, -9.3, -6.6, foot, 7.0, BACKWALL, { back: true });
    if (m.level > 1) { pipe(m, F, -23.1, 0.03, street(-23), EAVE - 0.05, WHITE, 0.12); const N = 12; for (let i = 0; i < N; i++) { const a = (i / N) * 6.2832, b = ((i + 1) / N) * 6.2832; m.flat(F, [[-19.05, 0.055, 7.05], [-19.05 + 0.2 * Math.cos(a), 0.035, 7.05 + 0.19 * Math.sin(a)], [-19.05 + 0.2 * Math.cos(b), 0.035, 7.05 + 0.19 * Math.sin(b)]], [0, 1, 0], of('concrete', 0xb9ab95)); } }
  },
};
export const CLAREMONT_ROW = Object.fromEntries(Object.entries(HOUSES).map(([id, h]) => [id, (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m, h); EXTRA[id](m); }]));
