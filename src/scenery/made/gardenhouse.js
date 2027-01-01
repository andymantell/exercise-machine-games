// The Garden House, a small white house let for holidays at Porthloo, St Mary's (w233103613), seen over its garden from the south-west in P1516 and from the east in P1523, behind its neighbour Grenofen.
// Both cameras were solved with the laser survey, within about 1 pixel: dark slates under an orange ridge, black boards up the gables, a deep overhang along the south front with a brown window, a brown door and a glazed bay under it;
// before it a fence of grey planks with a pale pergola, a pot of pink hydrangeas, fan palms, tall yuccas and the big dark rosettes of aeoniums.
// Judged: the back and its windows, the foot of the east gable, the rooms, what the path before the front is made of, and how high the yuccas go above the photograph's edge.
// u runs along the south front from its west end, o out from it (0 is the survey's edge, the wall stands back of it); heights are above mean sea level.
import { plant } from '../garden.js';
import { block, glazing, gutter, pipe, ridge, tub } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen, oldBoards, slated } from '../recipes.js';
import { gloss, of } from './parade.js';
import OWN from './own.gen.js';

const F = new Frame(928.74, -1011.39, 0.9999, 0.0163), FLOOR = 9.35, L = 0.2, R = 7.85, S = -0.56, N = -4.0, BAY = -0.085, B0 = 4.92;
const MID = -2.17, TOP = 13.27, EAVE = 11.82, HALF = 2.55, FALL = (TOP - EAVE) / HALF, E0 = -0.17, E1 = 8.24, SOFFIT = 11.66;
const WHITE = of('render', 0xeceef0), BLACK = gloss(0x2b2422, 'black'), BOX = of('boards', 0x3a2c27), BROWN = gloss(0x62402e, 'grey'), LEAF = gloss(0x6b4a39, 'grey'), LEDGE = gloss(0xe4e2dc), ORANGE = of('concrete', 0xa9623f), SLATE = of('slate', 0x62728a), ROOM = of('render', 0x2a2422), CURTAIN = of('render', 0xcfc8bb), PATH = of('concrete', 0x9a9488), CLAY = of('concrete', 0xc08a62), PALE = of('boards', 0xb7b1a6), GREY = of('boards', 0x98948c), FELT = of('concrete', 0x45474a), LAMP = gloss(0x2c2d2f, 'black');
const SLATES = [0x64748c, 0x5d6c83, 0x6a7a92, 0x586679], roofAt = (o) => TOP - FALL * Math.abs(o - MID);

const wall = (m, f, { top, ...w }) => m.wall(f, { ...w, top: typeof top === 'number' ? [[w.u0, top], [w.u1, top]] : top });

function house(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, w = f.across(L, 0, -1), e = f.across(R, 0, 1), g = f.back(0, 0), FOOT = FLOOR - 0.5, under = (o) => roofAt(o) - 0.1;
  wall(m, w, { u0: N, u1: S, y0: FOOT, top: [[N, under(N)], [MID, under(MID)], [S, under(S)]], look: WHITE });
  wall(m, e, { u0: -S, u1: -N, y0: FOOT, top: [[-S, under(S)], [-MID, under(MID)], [-N, under(N)]], look: WHITE });
  wall(m, g, { u0: -R, u1: -L, o: -N, y0: FOOT, top: under(N), look: WHITE, holes: [{ u0: -6.3, u1: -5.5, y0: 10.5, y1: 11.5, make: 'casement', paint: BROWN, frame: 0.07, deep: 0.1, sill: false, ajar: false, style: { split: [0.5], grid: [1, 1] } }, { u0: -2.6, u1: -1.5, y0: 10.5, y1: 11.5, make: 'casement', paint: BROWN, frame: 0.07, deep: 0.1, sill: false, ajar: false, style: { split: [0.5], grid: [1, 1] } }] });
  // the front: a window with a curtain at its right, a door with small panes, then the bay
  const win = { u0: 1.38, u1: 2.84, y0: 10.5, y1: 11.6, make: 'casement', paint: BROWN, frame: 0.08, deep: 0.09, sill: false, ajar: false, style: { split: [0.76], grid: [1, 1] } };
  const door = { u0: 4.0, u1: 4.87, y0: FLOOR, y1: 11.58, style: 'door', leaf: 'half', panes: [2, 3], paint: BROWN, frame: BROWN, metal: gloss(0x8a7a58, 'grey'), deep: 0.07, step: false, sill: false };
  wall(m, f, { u0: L, u1: B0, o: S, y0: FOOT, top: SOFFIT, look: WHITE, holes: some ? [win, door] : [win] });
  if (fine) { block(m, f, 1.3, 2.92, S - 0.02, S + 0.07, 10.43, 10.5, BROWN, { c: 0.008 }); block(m, f, 4.87, 4.97, S - 0.03, S + 0.06, FLOOR, SOFFIT, LEDGE, { c: 0.008 }); }
  // the bay: a low white wall, a pale ledge, brown posts with a rail across, one light standing open
  const r = f.across(B0, 0, -1), lights = (h, o, u0, u1, at, y0 = 10.4, top = 11.58) => glazing(m, h, o, { u0, u1, y0, top: [[u0, top], [u1, top]], at, rails: [11.05], look: BROWN, w: 0.085, seed: 31 });
  wall(m, f, { u0: B0, u1: R, o: BAY, y0: FOOT, top: 10.3, look: WHITE }); wall(m, r, { u0: S, u1: BAY, y0: FOOT, top: 10.3, look: WHITE }); wall(m, e, { u0: -BAY, u1: -S, y0: FOOT, top: SOFFIT, look: WHITE });
  if (some) {
    m.box(f, B0 - 0.05, R + 0.02, S, BAY + 0.07, 10.28, 10.4, LEDGE, { under: true });
    lights(f, BAY, B0, 6.33, [5.35, 5.83]); lights(f, BAY, 6.83, R, [7.3]); lights(r, 0, S, BAY, []);
    m.flat(f, [[6.33, BAY - 0.3, 10.4], [6.83, BAY - 0.3, 10.4], [6.83, BAY - 0.3, 11.6], [6.33, BAY - 0.3, 11.6]], [0, 1, 0], ROOM);
    m.box(f, 6.33, 6.83, BAY - 0.03, BAY + 0.02, 11.55, SOFFIT, BROWN, { under: true });
    if (fine) { const q = f.across(6.35, 0, -1), b = f.across(6.38, 0, 1); glazing(m, q, 0, { u0: BAY + 0.02, u1: BAY + 0.5, y0: 10.44, top: [[BAY + 0.02, 11.54], [BAY + 0.5, 11.54]], look: LEAF, w: 0.06, seed: 32 }); glazing(m, b, 0, { u0: -BAY - 0.5, u1: -BAY - 0.02, y0: 10.44, top: [[-BAY - 0.5, 11.54], [-BAY - 0.02, 11.54]], look: LEAF, w: 0.06, seed: 32 }); }
  } else m.flat(f, [[B0, BAY, 10.3], [R, BAY, 10.3], [R, BAY, SOFFIT], [B0, BAY, SOFFIT]], [0, 1, 0], of('render', 0x4b3a32));
  m.box(f, B0, R, BAY - 0.05, BAY + 0.02, 11.58, SOFFIT, BROWN, { under: true });
  // the roof
  const slates = (h, a, b, top, foot, seed) => (fine ? slated(m, h, { left: () => a, right: () => b, top, foot, wide: 0.25, gauge: 0.19, slate: SLATES, growth: [0xb9773a, 0xa8743a, 0xc08a48, 0x8f8455], thick: 0.014, grown: lichen({ ridge: 0.25, all: 0.02, right: h === f ? 0.5 : 0, left: h === f ? 0 : 0.5, long: E1 - E0, seed }), seed }) : m.flat(h, [[a, top[0], top[1]], [b, top[0], top[1]], [b, foot[0], foot[1]], [a, foot[0], foot[1]]], [0, FALL, 1], SLATE));
  slates(f, E0, E1, [MID, TOP], [MID + HALF, EAVE], 3); slates(g, -E1, -E0, [-MID, TOP], [-MID + HALF, EAVE], 7);
  ridge(m, f, E0, E1, MID, TOP + 0.02, FALL, ORANGE, { long: 0.42, r: 0.1 });
  if (fine) for (const u of [1.55, 7.5]) { block(m, f, u - 0.11, u + 0.11, MID - 0.1, MID + 0.1, TOP + 0.02, TOP + 0.075, LAMP, { c: 0.02 }); }
  // the boards up the gables with a boxed end at each eave, the fascia, and the dark boards under the overhang
  m.flat(f, [[E0 + 0.05, S - 0.02, SOFFIT], [E1 - 0.05, S - 0.02, SOFFIT], [E1 - 0.05, MID + HALF - 0.05, SOFFIT], [E0 + 0.05, MID + HALF - 0.05, SOFFIT]], [0, 0, -1], BOX); m.flat(g, [[-E1, -N, SOFFIT], [-E0, -N, SOFFIT], [-E0, -MID + HALF - 0.05, SOFFIT], [-E1, -MID + HALF - 0.05, SOFFIT]], [0, 0, -1], BOX);
  for (const h of [f, g]) { const [a, b] = h === f ? [E0, E1] : [-E1, -E0], o = (h === f ? MID : -MID) + HALF; m.box(h, a, b, o - 0.06, o - 0.03, SOFFIT, EAVE - 0.01, BLACK, { under: true }); if (some) gutter(m, h, a + 0.02, b - 0.02, o - 0.03, EAVE - 0.03, BLACK); }
  for (const [h, way, u] of [[f.across(E0, 0, -1), 1, E0], [f.across(E1, 0, 1), -1, E1]]) for (const s of [-1, 1]) {
    const p = (k, v, out) => [way * (MID + s * k), out, TOP - 0.03 - FALL * k - v], D = HALF - 0.02, n = [0, 1, 0]; m.flat(h, [p(0, 0, 0.01), p(D, 0, 0.01), p(D, 0.15, 0.01), p(0, 0.15, 0.01)], n, BLACK); m.flat(h, [p(0, 0, -0.03), p(D, 0, -0.03), p(D, 0.15, -0.03), p(0, 0.15, -0.03)], [0, -1, 0], BLACK);
    m.flat(h, [p(0, 0.15, 0.01), p(D, 0.15, 0.01), p(D, 0.15, -0.03), p(0, 0.15, -0.03)], [0, 0, -1], BLACK);
    // pale lath and dark boards behind it, out to the wall
    m.flat(h, [p(0, 0.08, 0), p(D, 0.08, 0), p(D, 0.08, -0.42), p(0, 0.08, -0.42)], [0, 0, -1], BOX);
    const q = (k, y, out) => [way * (MID + s * k), out, y]; m.flat(h, [q(HALF - 0.36, SOFFIT, 0.012), q(D, SOFFIT, 0.012), q(D, EAVE, 0.012), q(HALF - 0.36, under(MID + HALF - 0.36), 0.012)], n, BLACK);
    const w0 = s > 0 ? S - MID : MID - N, back = way > 0 ? E0 - L : R - E1; m.flat(h, [q(w0, SOFFIT, back), q(HALF - 0.2, SOFFIT, back), q(HALF - 0.2, under(MID + HALF - 0.2), back), q(w0, under(MID + w0), back)], n, WHITE); // the gable's render closes the end of the overhang
  }
  if (near) { // at the top of the east gable a white swan-neck and a small lamp
    m.mesh.bar(e.at(1.98, 0.0, 12.2), e.at(1.98, 0.22, 12.3), 0.018, LEDGE, 6); m.mesh.bar(e.at(1.98, 0.22, 12.3), e.at(1.98, 0.26, 12.12), 0.03, LEDGE, 6); block(m, e, 1.5, 1.62, 0, 0.12, 11.95, 12.12, LAMP, { c: 0.01 });
  }
  if (some) pipe(m, f, 7.95, BAY - 0.25, FLOOR, SOFFIT, BLACK);
  // the path along the front
  if (some) m.box(f, -0.7, 9.2, S - 0.1, 3.2, FLOOR - 0.5, FLOOR - 0.02, PATH, { back: true });
}

function fence(m) {
  const fine = m.level > 1, near = m.level > 2, h = F.across(-0.78, 0, -1), rows = [[-1.62, 0.05, 11.6], [-1.62, 0.05, 11.37], [-1.62, 0.05, 11.13]]; for (let y = 10.88; y > 9.6; y -= 0.235) rows.push([-1.62, 3.05, y]);
  if (m.level < 1) return; rows.forEach(([a, b, y], i) => { const d = 0.012 * Math.sin(i * 2.7); if (near) oldBoards(m, h, { u0: a + d, u1: b + d, o: 0, y0: y - 0.155, y1: y, way: 'u', wide: 0.155, gap: 0.001, thick: 0.03, wood: [0xa39f99, 0x98938b, 0xaca8a2, 0x8c877d], seed: i + 2 }); m.box(h, a + d, b + d, -0.03, near ? -0.002 : 0, y - 0.15, y - 0.004, GREY, { under: fine, back: true }); });
  if (!fine) return; for (const [o, top] of [[-1.56, 11.62], [0, 11.62], [0.6, 10.9], [1.8, 10.9], [3.0, 10.9]]) m.box(h, o - 0.04, o + 0.04, -0.11, -0.03, 9, top, GREY, { back: true });
  // the pergola: two rails from the fence to a post on the house wall, slats across them
  block(m, F, 0.85, 1.05, S, S + 0.1, FLOOR, 11.64, GREY, { c: 0.008 }); for (const o of [-0.45, -0.08]) block(m, F, -0.8, 1.0, o - 0.02, o + 0.02, 11.52, 11.6, PALE, { c: 0.005, back: true });
  for (let i = 0; i < 9; i++) { const u = -0.68 + i * 0.2; block(m, F, u, u + 0.045, -0.55, 0.06, 11.6, 11.625, PALE, { c: 0.004, back: true }); }
}

// The two tall yuccas beside the photographer: trunks grey with old scars, skirts of dead leaves, swords in big heads. [u, o, foot], [u, o, top], radius, heads [u, o, height, size]
const YUCCAS = [{ low: [2.4, 3.22, 9.2], top: [2.62, 3.24, 13.1], r: 0.125, heads: [[2.58, 3.24, 13.75, 2.3], [3.0, 3.5, 14.7, 1.9]] }, { low: [1.84, 3.73, 9.2], top: [2.1, 3.85, 13.0], r: 0.12, heads: [[2.0, 4.1, 13.45, 2.4], [2.3, 3.6, 14.5, 1.9]] }, { low: [3.6, 4.33, 9.3], top: [3.7, 4.4, 13.1], r: 0.09, heads: [[3.7, 4.4, 13.3, 1.8]] }];
function yuccas(m) {
  if (m.level < 0.5) return; const fine = m.level > 1, near = m.level > 2, bark = of('concrete', 0x8c8070), dry = [0x9b8a63, 0x857452, 0xb29f74, 0x6f6046].map((h) => of('render', h)), rows = [];
  for (const { low, top, r, heads } of YUCCAS) {
    m.mesh.bar(F.at(...low), F.at(...top), r, bark, near ? 12 : 6);
    for (const [u, o, y, s] of heads) { const [x, , z] = F.at(u, o, 0); if (fine) { m.mesh.bar(F.at(top[0], top[1], top[2] - 0.15), F.at(u, o, y), r * 0.7, bark, near ? 9 : 5); rows.push(['swordcrown', x, z, y, s, u * 7, 0]); } else m.mesh.lathe({ x, z, sides: 6, rings: [[0.001, y - s * 0.35], [s * 0.42, y - s * 0.1], [s * 0.38, y + s * 0.3], [0.001, y + s * 0.5]], ...of('render', 0x55682f) }); }
    if (fine) for (let i = 0, k = near ? 190 : 45; i < k; i++) { // the dead leaves against the trunk
      const q = (i * 0.618) % 1, a = i * 2.4, c = Math.cos(a), s = Math.sin(a), t = 1 - q * 0.5, [x, , z] = F.at(low[0] + (top[0] - low[0]) * t, low[1] + (top[1] - low[1]) * t, 0), y = low[2] + (top[2] - low[2]) * t, l = (q < 0.35 ? 0.75 : 0.4) + 0.4 * ((i * 0.37) % 1), v = near ? 0.024 : 0.045, R0 = r + 0.01, R1 = r + 0.05 + (q < 0.35 ? 0.24 : 0.12) * ((i * 0.71) % 1);
      m.mesh.blade([[x + c * R0 - s * v, y, z + s * R0 + c * v], [x + c * R0 + s * v, y, z + s * R0 - c * v], [x + c * R1, y - l, z + s * R1]], [c, 0.3, s], dry[i % 4], [0.9, 0.9, 0.65]);
    }
  }
  plant(m.mesh, rows, m.level, true);
}

export const GARDEN_HOUSE = { 233103613: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); fence(m); yuccas(m); if (m.level > 1) tub(m, F, 5.6, 0.35, FLOOR - 0.02, 0.52, CLAY); if (level > 0) plant(m.mesh, OWN.gardens.gardenhouse, level); } };
