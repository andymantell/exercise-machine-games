// What is built on to a house: porches, hoods, balconies, garden rooms, flat-roofed rooms, and sheds.
import { fitted, oldwall, blunt, hewn } from '../hewn.js';
import { block, chance, corrugated, glazing, gutter, HALL, PAINTS, ridge, rolltiles, shiplap, timber } from '../kit.js';
import { Frame, lin, LOOK } from '../parts.js';
import { granite, lichen, POINTING, slated, pantiles } from '../recipes.js';
import { LAYER } from '../textures.js';
import { gloss, of, outward as side, between, hexes as tones, tint, xz, turnedAt } from './basics.js';
import { tubChair } from './furniture.js';
import { leafMound } from './planting.js';
import { sideWall as flank, post, GREY_RUBBLE as STONES, hungSlates, rubbleFace, uprightBoards, laidWall, gabledBlock, gabledCross } from './walls.js';
import { oakLight as oak, roundArch } from './windows.js';
import { feltedSlope, outSlope, slatePitch, crossSlope, gableCopings, mouldedKneelers } from './roofs.js';
import { castColumn, scallopBracket, uprightBars } from './metal.js';

const WALL = of('render', 0xf1eee6);
const WHITE = gloss(0xf6f6f2);
const BLACK = gloss(0x1c1d1f, 'black');
const SILL = of('slate', 0x4c5054);
const SLATES = of('slate', 0x63686a);
const CLAY = of('render', 0xb85538);
const slate = [0x62676a, 0x585d61, 0x6c7172, 0x5f6363, 0x54595c];
const wash = (look, k) => ({ ...look, color: look.color.map((v) => v * k) });
const lights = (u0, u1, y0, y1, split = [], more) => ({ u0, u1, y0, y1, style: { split }, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.08, ajar: false, sill: false, ...more });
// A gabled porch: white posts, boards up the gable, windows over a low wall of granite with a slate sill, slates and a red ridge. door: the doorway's edges; panes: the front's windows either side.
export function glazedPorch(m, f, { a, b, out, y0, dwarf, eave, top, door, panes, over = 0.3, wide = 0.4, side, plate }) {
  const c = (a + b) / 2, rise = (top - eave) / ((b - a) / 2 + wide), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, at = (u) => top - Math.abs(u - c) * rise, head = dwarf ? y0 + 2.12 : y0 + 2.1, hood = (u) => at(u) - 0.12;
  if (!some) { m.wall(f, { u0: a, u1: b, o: out, y0, top: [[a, hood(a)], [c, hood(c)], [b, hood(b)]], look: WALL }); for (const [g, s] of [[f.across(a, 0, -1), 1], [f.across(b, 0, 1), -1]]) m.wall(g, { u0: s > 0 ? 0 : -out, u1: s > 0 ? out : 0, y0, top: [[s > 0 ? 0 : -out, hood(a)], [s > 0 ? out : 0, hood(a)]], look: WALL }); }
  else {
    // the gable of white boards on a beam, and under it posts, doorway and windows
    m.wall(f, { u0: a, u1: b, o: out, y0: head, top: [[a, hood(a)], [c, hood(c)], [b, hood(b)]], look: near ? wash(WHITE, 0.5) : WHITE }); if (near) shiplap(m, f, { o: out, y0: head + 0.1, y1: hood(c) - 0.05, span: (y) => { const w = Math.max(0, (hood(c) - y) / rise); return [Math.max(a, c - w), Math.min(b, c + w)]; } }, WHITE, { high: 0.15, thick: 0.014, vary: 0.02 }); m.box(f, a, b, out - 0.1, out + 0.02, head - 0.03, head + 0.1, WHITE, { under: true, back: true });
    for (const u of [a, b - 0.11, door[0] - 0.09, door[1]]) m.box(f, u, u + (u === a || u === b - 0.11 ? 0.11 : 0.09), out - 0.11, out + 0.012, y0, head, WHITE, { back: true });
    for (const [p, q] of panes) { const foot = dwarf ?? y0 + 0.05; m.wall(f, { u0: p, u1: q, o: out - 0.03, y0, top: [[p, head], [q, head]], look: WHITE, holes: [{ ...lights(p + 0.04, q - 0.04, foot + 0.06, head - 0.06, [], { style: { split: [], grid: [1, 2] }, deep: 0.03, frame: 0.05 }), seed: HALL }] }); if (!dwarf) m.box(f, p, q, out - 0.03, out - 0.01, y0, y0 + 0.5, WHITE, {}); }
    for (const [g, s, w] of [[f.across(a, 0, -1), 1, 1], [f.across(b, 0, 1), -1, 2]]) { const u0 = s > 0 ? 0 : -out, u1 = u0 + out; m.wall(g, { u0, u1, y0, top: [[u0, hood(a)], [u1, hood(a)]], look: side ? WHITE : WALL, holes: side ? [{ ...lights(u0 + 0.22, u1 - 0.2, (dwarf ?? y0 + 0.8) + 0.06, head - 0.06, [0.5], { style: { split: [0.5], grid: [1, 2] }, frame: 0.05, deep: 0.03 }), seed: HALL }] : [] }); }
    if (dwarf) { // granite, its stones split and flush, up to the slate sill
      const how = { tones: [0xb8977a, 0xa68a72, 0xc7a98c, 0x9b8474, 0xb39a85].map(lin), mortar: of('concrete', 0xc0b09a), lay: fitted, size: [0.3, 0.19], joint: 0.02, cell: 0.08, pale: 0.1 }, w = 0.12; for (const [p, q] of [[a - 0.5, door[0] - 0.05], [door[1] + 0.05, b + w]]) { oldwall(m, f.across(0, 0, 1) && new Frame(...xz(f, 0, out + w), ...f.t), { u0: p, u1: q, y0: y0 - 0.3, top: [[p, dwarf - 0.04], [q, dwarf - 0.04]] }, { ...how, seed: p * 7 }); m.box(f, p - 0.02, q + 0.03, out - 0.12, out + w + 0.04, dwarf - 0.045, dwarf, SILL, { under: true }); }
      const g = f.across(b + w, 0, 1); oldwall(m, g, { u0: -out - w, u1: 0, y0: y0 - 0.3, top: [[-out - w, dwarf - 0.04], [0, dwarf - 0.04]] }, { ...how, seed: 31 }); m.box(f, b - 0.05, b + w + 0.04, 0, out + w + 0.04, dwarf - 0.045, dwarf, SILL, { under: true }); m.box(f, a - 0.5, a - 0.38, 0, out + w, y0 - 0.3, dwarf - 0.04, how.tones[0] && of('rubble', 0xb39a82), { back: true });
    }
    // inside: cream walls and a flagged floor
    m.box(f, a + 0.03, b - 0.03, 0.005, out, y0 - 0.1, y0 + 0.03, of('concrete', 0x8b8577)); m.flat(f, [[a + 0.1, 0.01, y0], [b - 0.1, 0.01, y0], [b - 0.1, 0.01, head], [a + 0.1, 0.01, head]], [0, 1, 0], of('render', 0xe6dfc6)); if (fine) { const d = [c - 0.42, c + 0.42]; m.flat(f, [[d[0], 0.02, y0 + 0.03], [d[1], 0.02, y0 + 0.03], [d[1], 0.02, y0 + 2.0], [d[0], 0.02, y0 + 2.0]], [0, 1, 0], gloss(0xe9e4cf, 'cream')); }
    if (near) { const e = door[0] + 0.14; m.mesh.bar(f.at(e, out - 0.05, y0 + 0.1), f.at(e + 0.42, out - 0.12, y0 + 1.42), 0.013, of('render', 0x6b4a30), 7); block(m, f, e - 0.15, e + 0.13, out - 0.09, out - 0.02, y0 + 0.03, y0 + 0.16, of('render', 0x8a6b3a), { c: 0.02 }); } // a broom leaning in the doorway
  }
  // its roof: black boards up the front, a deep soffit, slates
  const ends = [a - wide, b + wide], e = out + over; for (const [u, s] of [[ends[0], -1], [ends[1], 1]]) {
    if (near) { const w = Math.abs(u - c), L = Math.hypot(w, top - eave), n = Math.round(L / 0.2); for (let i = 0; i < n; i++) { const p = i / n, q = (i + 1) / n, cols = Math.round(e / 0.28), step = e / cols, sh = i % 2 ? step / 2 : 0; for (let k = -1; k < cols + 1; k++) { const o0 = Math.max(0, k * step + sh), o1 = Math.min(e, (k + 1) * step + sh - 0.004); if (o1 - o0 < 0.02) continue; const t = 0.85 + 0.3 * chance(i * 7 + k * 3.1 + s), P = (o, v, h) => [c + s * w * v, o, top - (top - eave) * v + h]; m.flat(f, [P(o0, p, 0.006), P(o1, p, 0.006), P(o1, q, 0.028), P(o0, q, 0.028)], [s * rise, 0, 1], { layer: LAYER.concrete, color: lin(slate[(i * 3 + k + 9) % 5]).map((v) => v * t) }); } } }
    m.flat(f, [[c, 0, top], [c, e, top], [u, e, eave], [u, 0, eave]], [s * rise, 0, 1], near ? wash(SLATES, 0.4) : { ...SLATES, whole: true }); if (!some) continue; m.flat(f, [[c, 0, top - 0.03], [c, e, top - 0.03], [u, e, eave - 0.03], [u, 0, eave - 0.03]], [-s * rise, 0, -1], BLACK);
    m.flat(f, [[c, e + 0.01, top + 0.02], [u, e + 0.01, eave + 0.02], [u, e + 0.01, eave - 0.18], [c, e + 0.01, top - 0.2]], [0, 1, 0], BLACK); m.flat(f, [[c, e - 0.02, top - 0.2], [u, e - 0.02, eave - 0.18], [u, e - 0.02, eave - 0.02], [c, e - 0.02, top - 0.02]], [0, -1, 0], BLACK); m.flat(f, [[u, 0, eave - 0.14], [u, e, eave - 0.14], [u, e, eave + 0.01], [u, 0, eave + 0.01]], [s, 0, 0], BLACK); if (fine) m.box(f, Math.min(u, u + s * 0.1), Math.max(u, u + s * 0.1), 0, e, eave - 0.1, eave - 0.01, BLACK, { under: true, back: true });
  }
  if (fine) ridge(m, new Frame(...xz(f, c, 0), ...f.n), 0, e, 0, top + 0.06, rise, CLAY, { r: 0.085, long: 0.4 });
  if (fine && plate) { block(m, f, plate[0], plate[1], out + 0.02, out + 0.045, plate[2], plate[3], BLACK, { c: 0.006 }); if (near) for (let i = 0; i < 9; i++) { const p = plate[0] + 0.05 + ((plate[1] - plate[0] - 0.1) * i) / 9; m.flat(f, [[p, out + 0.046, plate[2] + 0.04], [p + 0.03, out + 0.046, plate[2] + 0.04], [p + 0.03, out + 0.046, plate[3] - 0.04], [p, out + 0.046, plate[3] - 0.04]], [0, 1, 0], of('render', 0x8f8f8a)); } } // pale letters, too small on the photograph to read
}

const SLATES_SMALLPORCH = { layer: LAYER.slate, color: lin(0x63666a) };
const SASH = 'tall';
const win = (u0, u1, y0, y1, style = SASH) => ({ u0, u1, y0, y1, style });
// A porch on a front wall that stands at `o`: a small gabled roof with white boards, on walls of the house's stone.
export function smallPorch(m, f, o, { u, half = 1.05, out = 1.7, y0, eave, peak, look, cover = SLATES_SMALLPORCH, door = true }) {
  const e = o + out;
  m.wall(f, { u0: u - half, u1: u + half, o: e, y0, top: [[u - half, eave], [u, peak], [u + half, eave]], look, holes: door ? [{ u0: u - 0.42, u1: u + 0.42, y0: y0 + 0.1, y1: Math.min(eave - 0.05, y0 + 2.05), style: 'door', sill: false }] : [win(u - 0.35, u + 0.35, y0 + 0.9, eave - 0.1, 1)] });
  for (const s of [1, -1]) {
    m.flat(f, [[u + s * half, o, y0], [u + s * half, e, y0], [u + s * half, e, eave], [u + s * half, o, eave]], [s, 0, 0], look);
    const x = u + s * (half + 0.18), fall = (peak - eave) / half, y = eave - fall * 0.18;
    m.flat(f, [[u, o, peak + 0.08], [u, e + 0.15, peak + 0.08], [x, e + 0.15, y + 0.08], [x, o, y + 0.08]], [s * fall, 0, 1], cover);
    m.flat(f, [[u, e + 0.16, peak - 0.1], [x, e + 0.16, y - 0.1], [x, e + 0.16, y + 0.1], [u, e + 0.16, peak + 0.1]], [0, 1, 0], LOOK.white);
  }
}

const STONE = { tones: tones([0x857c6c, 0x7c7364, 0x8d8474, 0x736b5d, 0x877b68, 0x80786b, 0x928a7a]), look: of('coursed', 0x877d6c), mortar: POINTING.tan, high: [0.2, 0.34], long: [0.28, 0.85], split: 0.35 };
const LINTEL = of('concrete', 0x958a76);
const WHITE_GABLEDPORCH = PAINTS.white;
const BLUE = of('render', 0x2f333c);
const LEAD = of('render', 0x8f9599);
// A gabled porch (board: the look of the boards along its gable and eaves): its ridge at u, meeting the wall at `peak`; its roof's edges `half` to each side at `eave`.
export function gabledPorch(m, f, { u, half, out, peak, eave, look, stone, cover, tiles = BLUE, boards = true, front = [], side = [], other = [], foot, flash = LEAD, bare = false, board = WHITE_GABLEDPORCH }) {
  const w = half - 0.17, fall = (peak - eave) / half, y = (d) => peak - fall * d - 0.05, E = f.across(u + w, 0, 1), s = Math.sign((E.at(1, 0, 0)[0] - E.at(0, 0, 0)[0]) * f.n[0] + (E.at(1, 0, 0)[2] - E.at(0, 0, 0)[2]) * f.n[1]);
  const lay = (g, wall, seed) => (stone ? granite(m, g, wall, 'coursed', { ...STONE, high: [0.2, 0.42], long: [0.3, 0.9], split: 0.5, seed }) : m.wall(g, { ...wall, look }));
  lay(f, { u0: u - w, u1: u + w, o: out, y0: foot, top: [[u - w, y(w)], [u, y(0)], [u + w, y(w)]], holes: front }, 5 + u);
  for (const [way, list] of [[1, side], [-1, other]]) { const g = f.across(u + way * w, 0, way), k = way * s, a = Math.min(0, k * out), b = Math.max(0, k * out); lay(g, { u0: a, u1: b, y0: foot, top: [[a, y(w)], [b, y(w)]], holes: list.map(({ o0, o1, ...h }) => ({ ...h, u0: Math.min(k * o0, k * o1), u1: Math.max(k * o0, k * o1) })) }, 9 + u + way); }
  const o1 = out + (boards ? 0.14 : 0.09), T = 0.06;
  for (const q of [1, -1]) {
    const e = u + q * half; m.flat(f, [[u, 0, peak + T], [u, o1, peak + T], [e, o1, eave + T], [e, 0, eave + T]], [q * fall, 0, 1], cover); m.flat(f, [[u, 0, peak], [u, o1, peak], [e, o1, eave], [e, 0, eave]], [-q * fall, 0, -1], LOOK.black);
    m.flat(f, [[e, 0, eave], [e, o1, eave], [e, o1, eave + T], [e, 0, eave + T]], [q, 0, 0], boards ? board : LOOK.black); m.flat(f, [[u, o1, peak - 0.02], [e, o1, eave - 0.02], [e, o1, eave + T], [u, o1, peak + T]], [0, 1, 0], boards ? board : LOOK.black);
    if (boards) { m.flat(f, [[u, o1 + 0.02, peak - 0.17], [e, o1 + 0.02, eave - 0.15], [e, o1 + 0.02, eave + 0.07], [u, o1 + 0.02, peak + 0.09]], [0, 1, 0], board); if (m.level > 1) m.box(f, Math.min(e, e - q * 0.1), Math.max(e, e - q * 0.1), 0, o1, eave - 0.1, eave + 0.02, board, { under: true }); }
    if (m.level > 1) m.flat(f, [[u, 0.015, peak + T], [e, 0.015, eave + T], [e, 0.015, eave + T + 0.17], [u, 0.015, peak + T + 0.19]], [0, 1, 0], flash); // lead or mortar where the roof meets the wall
  }
  if (tiles && m.level > 1) m.box(f, u - 0.09, u + 0.09, 0, o1 - 0.02, peak + T, peak + T + 0.075, tiles, { back: true });
  if (stone && !bare && m.level > 2) block(m, f, u - 0.75, u + 0.75, out - 0.1, out + 0.045, eave - 0.18, eave + 0.17, LINTEL, { c: 0.03 }); // the long stone over the window
}

const BLACK_GARDENROOM = gloss(0x24262a, 'black');
const BOARDS = of('boards', 0x857f76);
const CREST = of('concrete', 0x8a5544);
const FAR = of('pantile', 0x74463a);
const TONES = [0x764535, 0x6d3d2e, 0x7f4d3b, 0x64382b, 0x855743, 0x5b3d32, 0x734030, 0x79493a];
const OCHRE = of('render', 0xd6c1a3);
const OAK = gloss(0x866748, 'brown');
const WEATHERED = 0x928b80;
// A garden room before the house, gable on: walls at a and z round `mid`, its roof `half` wide to each side, its front at `out`. glass: [u0, u1, sill] each; its left side is glazed near the front, or stone if `shut`; its right side is stone, or boards between posts for the last `plank` metres and render behind; stone: where the front turns to granite.
export function gardenRoom(m, f, { a, z, mid, half, out, top, eave, head, floor, foot, glass, stone, shut, plank, paint, seed = 71, boards: cloth = [0x64625f, 0x5a5856, 0x6e6b67], split }) {
  const fine = m.level > 1, near = m.level > 2, gy = (u) => top - ((top - eave) * Math.abs(u - mid)) / half - 0.05, [nx, , nz] = f.at(0, out, 0), N = new Frame(nx, nz, ...f.t), light = (u0, u1, y0, more) => oak(u0, u1, y0, head, [], { frame: 0.07, deep: 0.05, ...more }), end = stone ?? z;
  m.wall(N, { u0: a, u1: end, y0: foot, top: [[a, head], [end, head]], look: BOARDS, holes: glass.map(([p, q, y]) => light(p, q, y ?? floor + 0.05)) });
  if (stone) { const w = { u0: stone, u1: z, y0: foot, top: [[stone, head], [z, head]] }; if (fine) granite(m, N, w, 'coursed', { ...STONES, seed }); else m.wall(N, { ...w, look: STONES.look }); }
  m.wall(N, { u0: a, u1: z, y0: head, top: [[a, gy(a)], [mid, gy(mid)], [z, gy(z)]], look: of('boards', cloth[0]) });
  if (near) for (let i = 0, y = head + 0.16; y < top - 0.2; i++, y += 0.15) { const h = Math.min(1, (top - 0.17 - y) / (top - eave)) * half, p = Math.max(a, mid - h), q = Math.min(z, mid + h); if (q - p > 0.1) m.box(N, p, q, 0, 0.02 + 0.004 * chance(i), y, y + 0.142, { ...timber(N, cloth[i % 3], 'u', i) }, { under: true }); }
  const d = out - 5.4, plain = { y0: foot, y1: head + 0.05 };
  if (shut) flank(m, f, a, -1, { ...plain, o0: 0, o1: out, stone: true, seed: seed + 3 }); else {
    const { g, s } = flank(m, f, a, -1, { ...plain, o0: 1.86 + d, o1: out, look: BOARDS, holes: [light(1.93 + d, 2.68 + d, floor + 0.05), light(3.0 + d, 3.85 + d, floor + 0.03, { style: 'door', leaf: 'glazed', plain: true, frame: OAK }), light(4.12 + d, 4.95 + d, floor + 0.05)] });
    flank(m, f, a, -1, { ...plain, o0: 0, o1: 1.86 + d, stone: true, seed: seed + 3 }); if (fine) for (const [p, q] of [[2.7, 2.96], [3.88, 4.1], [4.98, 5.42]]) post(m, g, Math.min(s * (p + d), s * (q + d)), Math.max(s * (p + d), s * (q + d)), 0, 0.09, floor - 0.15, head, WEATHERED);
  }
  if (plank) { const { g, s } = flank(m, f, z, 1, { ...plain, o0: out - plank, o1: out, look: BOARDS }); flank(m, f, z, 1, { ...plain, o0: 0, o1: out - plank, look: OCHRE }); if (fine) for (const o of [out - 0.09, out - plank / 2, out - plank + 0.09]) post(m, g, s * o - 0.09, s * o + 0.09, 0, 0.07, floor - 0.6, head, WEATHERED); }
  else flank(m, f, z, 1, { ...plain, o0: 0, o1: out, stone: true, seed: seed + 8 });
  const w = new Frame(f.at(mid, 0, 0)[0], f.at(mid, 0, 0)[2], -f.n[0], -f.n[1]), far = -out - 0.18; for (const o of [half, -half]) rolltiles(m, w, { u0: far, u1: 0, mid: 0, ridge: top, o, y: eave, wide: 0.236, rolls: 1, high: 0.045, tones: tones([...TONES, 0x6f4a38]), far: FAR, seed: seed + 10 + o });
  if (near) ridge(m, w, far, 0, 0, top + 0.12, 0.75, CREST, { r: 0.12, long: 0.42 }); else if (fine) m.box(w, far, 0, -0.1, 0.1, top, top + 0.1, CREST);
  if (fine) for (const k of [1, -1]) { if (near) gutter(m, w, far, -0.05, k * (half - 0.03), eave - 0.03, BLACK_GARDENROOM, k); m.box(w, far, 0, Math.min(k * (half - 0.12), k * (half - 0.02)), Math.max(k * (half - 0.12), k * (half - 0.02)), eave - 0.2, eave - 0.03, paint, { under: true, back: true }); }
  for (const k of [1, -1]) { m.flat(N, [[mid, 0.2, top - 0.01], [mid + k * half, 0.2, eave - 0.01], [mid + k * half, 0.2, eave - 0.24], [mid, 0.2, top - 0.25]], [0, 1, 0], paint); if (fine) m.flat(N, [[mid, 0, top - 0.2], [mid + k * half, 0, eave - 0.18], [mid + k * half, 0.2, eave - 0.18], [mid, 0.2, top - 0.2]], [0, 0, -1], paint); }
  if (!fine) return; const gaps = [[a - 0.02, glass[0][0]], ...glass.slice(1).map((h, i) => [glass[i][1], h[0]]), [glass.at(-1)[1], end]];
  for (const [p, q] of gaps) post(m, N, p + (p < a ? 0 : 0.015), q - 0.015, 0, 0.09, floor - 0.15, head, WEATHERED); post(m, N, a, end, 0, 0.1, head - 0.04, head + 0.15, 0x89837a, 'u'); m.box(N, a - 0.1, z, 0, 0.35, floor - 0.2, floor, of('slate', 0x5c6468));
  if (split) { const [p, q] = glass.at(-1); m.box(N, p, q, -0.05, 0.02, split - 0.05, split + 0.05, OAK, { under: true }); }
}

const EDGE = gloss(0x9fbab8);
const SAND = 0x9a9279;
// A balcony from b0 to b1, `deep` out from the wall: beam, joists, rails and posts, its ends boarded, sheets of glass before it. rests: the u of each post it stands on, down to `foot`.
export function balcony(m, f, { b0, b1, deep = 1.36, deck, rail = deck + 1.1, stands = [], rests = [], foot, seats = [], beam = true }) {
  if (m.level < 2) { m.box(f, b0, b1, 0, deep, deck - 0.2, deck, BOARDS, { under: true }); return; } const near = m.level > 2, D = deep, mids = [b0 + 0.06, ...stands, b1 - 0.06], n = Math.max(5, Math.round((b1 - b0) / 0.5) + 1);
  post(m, f, b0, b1, 0, D, deck - 0.06, deck, 0x847d72, 'u'); if (beam) post(m, f, b0 - 0.12, b1 + 0.05, D - 0.18, D - 0.02, deck - 0.39, deck - 0.12, SAND, 'u'); for (let i = 0; i < n; i++) { const u = b0 + 0.12 + (i * (b1 - b0 - 0.24)) / (n - 1); post(m, f, u - 0.05, u + 0.05, 0, D + 0.18, deck - 0.17, deck - 0.05, 0x8c8468, 'o'); }
  for (const u of mids) post(m, f, u - 0.045, u + 0.045, D - 0.06, D + 0.04, deck - 0.3, rail - 0.05); post(m, f, b0, b1, D - 0.07, D + 0.05, rail - 0.06, rail, 0x8f887e, 'u'); for (const u of [b0 + 0.04, b1 - 0.04]) post(m, f, u - 0.05, u + 0.05, 0, D, rail - 0.06, rail, 0x8f887e, 'o');
  for (const u of [b0, b1]) for (const way of [1, -1]) { const { g, s } = side(f, u, way), high = (rail - deck - 0.08) / 7; for (let i = 0; i < 7; i++) m.box(g, Math.min(0, s * D), Math.max(0, s * D), -0.012, 0.012, deck + 0.02 + i * high, deck + 0.013 + (i + 1) * high, timber(g, [0x6f6e6e, 0x676669, 0x787672][i % 3], 'u', i)); }
  if (near) for (let i = 1; i < mids.length; i++) { const p = mids[i - 1] + 0.06, q = mids[i] - 0.06; for (const y of [deck + 0.03, rail - 0.17]) m.box(f, p, q, D - 0.01, D + 0.002, y, y + 0.01, EDGE, { back: true, under: true }); for (const u of [p, q]) m.box(f, u - 0.005, u + 0.005, D - 0.01, D + 0.002, deck + 0.03, rail - 0.16, EDGE, { back: true }); }
  for (const [u, t] of seats) tubChair(m, f, u, 0.6, deck, t); for (const u of rests) post(m, f, u - 0.08, u + 0.08, D - 0.18, D - 0.02, foot, deck - 0.39, WEATHERED);
}

const SHEET = { layer: LAYER.sheet, color: lin(0x8c857a) };
// A shed under one ridge between two places on the ground [x, z], `half` its width to each side. looks: the wall at a, the wall at b, the long sides.
export function ridgedShed(m, a, b, half, { y0, eave, ridge, looks: [first, last, sides], cover = SHEET, verge = 0.18 }) {
  const { f, long } = between(a, b), line = [[0, eave], [long, eave]], gable = [[-half, eave], [0, ridge], [half, eave]], ends = [f.across(0, 0, -1), f.across(long, 0, 1)];
  m.wall(f, { u0: 0, u1: long, o: half, y0, top: line, look: sides }); m.wall(f.back(0, -half), { u0: -long, u1: 0, y0, top: [[-long, eave], [0, eave]], look: sides });
  [first, last].forEach((look, i) => m.wall(ends[i], { u0: -half, u1: half, y0, top: gable, look }));
  m.roof(f, { u0: -verge, u1: long + verge, ridge, front: [half, eave], back: [-half, eave], cover, gutter: false, tiles: null });
  return { f, long, ends };
}

const WHITE_FLATROOM = gloss(0xeeefec);
const FELT = of('concrete', 0x77797a);
// A flat-roofed room built on behind: u0 to u1, from the back wall out to o1, its roof at `top`; felt: what lies on that.
export function flatRoom(m, f, u0, u1, o0, o1, foot, top, look, holes = [], sides = [], felt = FELT) {
  const g = f.back(0, 0), L = f.across(u0, 0, -1), Q = f.across(u1, 0, 1), put = (h, wall) => { if (m.level < 1) { m.wall(h, { ...wall, holes: [], look }); for (const w of wall.holes) m.window(h, (wall.o ?? 0) + 0.02, w.style === 'door' ? { ...w, style: 'one' } : w); } else m.wall(h, { ...wall, look }); };
  put(g, { u0: -u1, u1: -u0, o: o1, y0: foot, top: [[-u1, top], [-u0, top]], holes }); put(L, { u0: -o1, u1: -o0, y0: foot, top: [[-o1, top], [-o0, top]], holes: sides }); put(Q, { u0: o0, u1: o1, y0: foot, top: [[o0, top], [o1, top]], holes: [] });
  m.box(f, u0 - 0.06, u1 + 0.06, -o1 - 0.08, -o0, top - 0.12, top + 0.06, WHITE_FLATROOM, { under: true, back: true }); m.flat(f, [[u0, -o1, top + 0.085], [u1, -o1, top + 0.085], [u1, -o0, top + 0.085], [u0, -o0, top + 0.085]], [0, 0, 1], felt);
}

const OLDPLANK = gloss(0x33231c, 'brown', 170);
const SLAB = of('concrete', 0x8d8a80);
// A small old porch on a front wall at o = 0, its ridge running out at u: rough walls, a boarded door between the corner stones, a rendered gable under thin stone slabs, and worn pantiles deep in lichen and moss (P1185).
// half: half its width; out: how far it stands; door: [u0, u1, head]; stone: for `granite`, or lay(frame, wall, seed): whatever else makes its walls; tiles: what `pantiles` is told of clay and growth.
export function tiledPorch(m, f, { u, half, out, y0, eave, peak, door, stone, gable = of('concrete', 0x9a9182), tiles = {}, leaf = OLDPLANK, lay = (g, w, n) => granite(m, g, w, 'coursed', { ...stone, seed: n }), seed = 1 }) {
  const a = u - half, b = u + half, fine = m.level > 1, k = (peak - eave) / half, over = 0.1, front = { u0: a, u1: b, o: out, y0, top: [[a, eave], [b, eave]], holes: [{ u0: door[0], u1: door[1], y0: y0 + 0.05, y1: door[2], style: 'door', leaf: 'plank', deep: 0.12, paint: leaf, frame: leaf, sill: false, step: false }] };
  lay(f, front, seed); lay(f.across(a, 0, -1), { u0: 0, u1: out, y0, top: [[0, eave], [out, eave]] }, seed + 1); lay(f.across(b, 0, 1), { u0: -out, u1: 0, y0, top: [[-out, eave], [0, eave]] }, seed + 2);
  m.flat(f, [[a, out, eave - 0.02], [b, out, eave - 0.02], [u, out, peak - 0.03]], [0, 1, 0], gable); if (fine) m.box(f, a, b, out - 0.1, out + 0.03, eave - 0.05, eave + 0.05, SLAB, { under: true });
  for (const way of [1, -1]) { // its roof: one slope to each side, its ends under stone slabs
    const g = f.across(u, 0, way), s = -way, ends = [s * (out + over), 0].sort((p, q) => p - q); pantiles(m, g, { u0: ends[0], u1: ends[1], top: [0, peak + 0.02], foot: [half + 0.12, eave - 0.12 * k + 0.02], seed: seed + way, ...tiles });
    if (fine) m.flat(f, [[u, out + over + 0.01, peak + 0.06], [u + way * (half + 0.13), out + over + 0.01, eave - 0.13 * k + 0.06], [u + way * (half + 0.13), out + over + 0.01, eave - 0.13 * k - 0.05], [u, out + over + 0.01, peak - 0.05]], [0, 1, 0], SLAB);
  }
  if (fine) m.mesh.bar(f.at(u, 0, peak + 0.06), f.at(u, out + over, peak + 0.06), 0.08, SLAB, 6);
}

const DECKING = [0x6f5845, 0x644e3c, 0x7a624e, 0x6b5442];
// Square balusters between posts, under a flat rail: along `line` ([u, o] places), from the floor at y to `high` over it. gap: from one baluster to the next; posts: at most so far apart. From afar only what is wide enough is drawn.
export function squareRails(m, f, line, y, { high = 0.97, gap = 0.125, posts = 1.15, tones = DECKING, post = 0.09 } = {}) {
  const near = m.level > 2, step = near ? gap : m.level > 1 ? gap * 2 : 0.38, wide = m.level > 1 ? 0.05 : 0.055;
  for (let i = 1; i < line.length; i++) {
    const A = f.at(...line[i - 1], 0), B = f.at(...line[i], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]), n = Math.max(1, Math.round(L / posts)), b = near ? 0.021 : m.level > 1 ? 0.03 : 0.053, wood = (k, way) => timber(g, tones[Math.floor(chance(k * 3.3 + i) * tones.length)], way, k);
    if (m.level < 1) { if (posts > 3) m.box(g, 0, L, -0.05, 0.05, y + high - 0.26, y + high, wood(1, 'u'), { back: true }); const q = posts > 3 ? Math.max(n, Math.round(L / 0.6)) : n; for (let k = 0; k <= q; k++) { const c = Math.min(L - 0.13, Math.max(0.13, (L * k) / q)); m.box(g, c - 0.13, c + 0.13, -0.05, 0.05, y, y + high, wood(1, 'y'), { back: true }); } continue; } // as much as the balusters hide, in pieces big enough to be drawn
    m.box(g, 0, L, -wide, wide, y + high - (m.level > 1 ? 0.035 : 0.11), y + high, wood(1, 'u'), { under: true, back: true }); if (m.level > 1) { m.box(g, 0, L, -0.02, 0.02, y + high - 0.13, y + high - 0.06, wood(2, 'u'), { under: true, back: true }); m.box(g, 0, L, -0.02, 0.02, y + 0.07, y + 0.14, wood(3, 'u'), { under: true, back: true }); }
    for (let k = 0; k <= n; k++) { const c = (L * k) / n; m.box(g, c - Math.max(post / 2, m.level > 1 ? 0 : 0.055), c + Math.max(post / 2, m.level > 1 ? 0 : 0.055), -post / 2, post / 2, y - 0.25, y + high + (near ? 0.03 : 0), wood(k + 5, 'y'), { back: true }); }
    const q = Math.round(L / step); for (let k = 1; k < q; k++) { const c = (L * k) / q; m.box(g, c - b, c + b, -b, b, y + 0.1, y + high - 0.08, wood(k + 20, 'y'), { back: true }); }
  }
}

// A raised floor of boards, each of `parts` a rectangle [u0, u1, o0, o1] of it, its top at y and a deep board round its edges; posts of `legs` ([u, o, foot]) under it, and braces ([u, o, y] to [u, o, y]). Rails: squareRails.
export function raisedDeck(m, f, parts, y, { deep = 0.3, legs = [], braces = [], tones = DECKING, wide = 0.145 } = {}) {
  const near = m.level > 2, skin = of('boards', tones[0]), DARK = of('render', 0x2a211b);
  for (const [u0, u1, o0, o1] of parts) {
    m.box(f, u0, u1, o0, o1, y - deep, y - 0.03, timber(f, tones[2], 'u', u0), { back: true }); m.flat(f, [[u0, o0, y - deep], [u1, o0, y - deep], [u1, o1, y - deep], [u0, o1, y - deep]], [0, 0, -1], DARK);
    if (!near) { m.box(f, u0, u1, o0, o1, y - 0.03, y, skin, { back: true }); continue; }
    const n = Math.max(1, Math.round((o1 - o0) / wide)), w = (o1 - o0) / n; for (let i = 0; i < n; i++) { const t = timber(f, tones[Math.floor(chance(i * 2.7 + u0) * tones.length)], 'u', i * 0.7), k = 0.9 + 0.2 * chance(i * 4.1 + u0); m.box(f, u0 - 0.015, u1 + 0.015, o0 + i * w + 0.003, o0 + (i + 1) * w - 0.003, y - 0.03, y, { ...t, color: t.color.map((v) => v * k) }, { back: true }); }
  }
  if (m.level > 0.5) legs.forEach(([u, o, foot], i) => m.box(f, u - 0.065, u + 0.065, o - 0.065, o + 0.065, foot, y - 0.03, timber(f, tones[i % tones.length], 'y', i), { back: true })); if (m.level > 1) braces.forEach(([a, b], i) => m.mesh.bar(f.at(...a), f.at(...b), 0.06, timber(f, tones[(i + 1) % tones.length], 'y', i), 4));
}

const ROOF_PANE = { ...PAINTS.navy, color: lin(0x5f757c), door: 30 };
// A glass lean-to against a wall at o = 0 of `f` (P1088): glass in a white frame on three sides over a low wall, its roof of glass between bars falling from `top` to `low`. u0..u1 along the wall, `out` from it; dwarf: the low wall's height.
export function glazedLean(m, f, { u0, u1, out, y0, dwarf, top, low, wall, look = PAINTS.white, bays = 4, foot = y0 - 0.5 }) {
  const fine = m.level > 1, g = new Frame(f.at(0, out, 0)[0], f.at(0, out, 0)[2], ...f.t), y = (o) => top + ((low - top) * o) / out, sill = y0 + dwarf, cuts = (a, b, n) => Array.from({ length: n - 1 }, (_, i) => a + ((b - a) * (i + 1)) / n), rail = sill + (low - sill) * 0.72;
  m.wall(g, { u0, u1, y0: foot, top: [[u0, sill], [u1, sill]], look: wall }); glazing(m, g, 0, { u0, u1, y0: sill, top: [[u0, low - 0.04], [u1, low - 0.04]], at: cuts(u0, u1, bays), rails: [rail], look, w: 0.06, seed: 41 });
  for (const [u, way] of [[u0, -1], [u1, 1]]) { const s = side(f, u, way), [a, b] = [0, s.s * out].sort((p, q) => p - q), h = (v) => y(Math.abs(v)) - 0.04; m.wall(s.g, { u0: a, u1: b, y0: foot, top: [[a, sill], [b, sill]], look: wall }); glazing(m, s.g, 0, { u0: a, u1: b, y0: sill, top: [[a, h(a)], [b, h(b)]], at: cuts(a, b, 3), rails: [rail], look, w: 0.06, seed: 43 + way }); }
  m.flat(f, [[u0 - 0.06, 0, top], [u1 + 0.06, 0, top], [u1 + 0.06, out + 0.1, y(out + 0.1)], [u0 - 0.06, out + 0.1, y(out + 0.1)]], [0, top - low, out], { ...ROOF_PANE, whole: true }); if (!fine) return;
  for (const u of [u0 - 0.04, ...cuts(u0, u1, bays * 2), u1 + 0.04]) block(m, f, u - 0.022, u + 0.022, 0, out + 0.1, 0, 0.035, look, { way: ([a, o, h]) => [a, o, y(o) + h] }); block(m, f, u0 - 0.08, u1 + 0.08, out + 0.07, out + 0.13, y(out + 0.1) - 0.09, y(out + 0.1) + 0.03, look); block(m, f, u0 - 0.08, u1 + 0.08, 0, 0.06, top - 0.03, top + 0.07, look);
}

const LEADROLL = of('concrete', 0x3c3b3a), PORCH_SLATES = { slate: [0x6a6966, 0x5d5c5a, 0x757370, 0x52514f], growth: [0x8b887e, 0x7c7a70], wide: 0.2, gauge: 0.13, vary: 0.3 };
// A glazed porch under a hipped roof of old slates that leans on the house: lights all round on a low rendered wall, a half-glazed door in one side beside the house, a few clay tiles where the roof meets the wall (Carron Farm, P838).
// u0, u1, out: its plan; foot, sill, rail, head: heights of the ground, the low wall's top, the bar across the lights and the lights' top; eave, over: its roof's edge; top, crest: where the roof meets the wall, [from, to]; lights: how many in the front, the side with the door and the other; door: [side, 1 or -1, from, to along o, foot, head].
export function hippedPorch(m, f, { u0, u1, out, foot, sill, rail, head, eave, over = 0.22, top, crest: [c0, c1], lights: [front, beside, blank], door: [way, d0, d1, d2, d3], wall = of('render', 0x8d8478), paint = WHITE, slates = PORCH_SLATES, tiles = of('render', 0xa8573c), seed = 1 }) {
  const fine = m.level > 1, far = m.level < 1, W = out + over, low = eave - 0.02, LIGHT = (a, b, n) => Array.from({ length: n - 1 }, (_, i) => a + ((b - a) * (i + 1)) / n), flat = (a, b) => [[a, head], [b, head]];
  const faces = [[f, out, u0, u1, front]]; for (const [u, s1] of [[u0, -1], [u1, 1]]) { const { g, s } = side(f, u, s1), a = s1 === way ? d1 : 0; faces.push([g, 0, Math.min(s * a, s * out), Math.max(s * a, s * out), s1 === way ? beside : blank]); }
  for (const [g, o, a, b, n] of faces) {
    m.wall(g, { u0: a, u1: b, o, y0: foot, top: [[a, sill], [b, sill]], look: wall });
    if (far) m.window(g, o - 0.02, { u0: a, u1: b, y0: sill, y1: head, style: n, look: paint, paint }); else glazing(m, g, o, { u0: a, u1: b, y0: sill, top: flat(a, b), at: LIGHT(a, b, n), rails: [rail], look: paint, w: 0.07, seed: seed + a });
    m.box(g, a, b, o - 0.05, o + 0.03, head, low, paint, { under: true });
  }
  { const { g, s } = side(f, way > 0 ? u1 : u0, way), a = Math.min(s * d0, s * d1), b = Math.max(s * d0, s * d1); m.box(g, Math.min(0, s * d1), Math.max(0, s * d1), -0.05, 0.03, d3, low, paint, { under: true }); m.box(g, Math.min(0, s * d0), Math.max(0, s * d0), -0.06, 0.02, foot, d3, paint);
    if (fine) m.door(g, -0.06, { u0: a, u1: b, y0: d2, y1: d3, kind: 'twin', look: paint, frame: paint, step: false, metal: BLACK, lock: s > 0 ? 'right' : 'left' }); else m.window(g, -0.03, { u0: a, u1: b, y0: d2, y1: d3, style: 'door', leaf: 'twin', paint }); }
  // the roof: one slope out, one to each side, from the short ridge on the wall
  const slope = (g, t, e, l, r, n) => { if (fine) slated(m, g, { left: l, right: r, top: t, foot: e, grown: lichen({ ridge: 0.2, all: 0.1, seed: n }), ...slates, seed: n }); else m.flat(g, [[l(0), ...t], [r(0) + 0.001, ...t], [r(1e9), ...e], [l(1e9), ...e]], [0, 0.6, 1], { ...of('slate', slates.slate[0]), whole: true }); };
  const along = (t, e, a, b) => { const run = Math.hypot(e[0] - t[0], e[1] - t[1]); return (v) => a + (b - a) * Math.min(1, v / run); };
  { const t = [0.01, top], e = [W, eave]; slope(f, t, e, along(t, e, c0, u0 - over), along(t, e, c1, u1 + over), seed); }
  for (const [c, u, s1] of [[c0, u0 - over, -1], [c1, u1 + over, 1]]) { const { g, s } = side(f, c, s1), t = [0, top], e = [Math.abs(u - c), eave], z = along(t, e, 0, s * W), o = () => 0; slope(g, t, e, s > 0 ? o : z, s > 0 ? z : o, seed + 5 + s1); if (fine) m.mesh.bar(f.at(c, 0.03, top + 0.03), f.at(u, W, eave + 0.05), 0.04, LEADROLL, 6); }
  m.flat(f, [[u0 - over, 0, eave - 0.03], [u1 + over, 0, eave - 0.03], [u1 + over, W, eave - 0.03], [u0 - over, W, eave - 0.03]], [0, 0, -1], paint); if (m.level > 0.5) for (const [a, b, p, q] of [[u0 - over, u1 + over, W - 0.03, W], [u0 - over, u0 - over + 0.03, 0, W], [u1 + over - 0.03, u1 + over, 0, W]]) m.box(f, a, b, p, q, eave - 0.07, eave + 0.025, paint, { under: true, back: true });
  if (fine) for (let i = 0, n = Math.max(1, Math.round((c1 - c0) / 0.36)), w = (c1 - c0) / n; i < n; i++) m.mesh.bar(f.at(c0 + i * w + 0.01, 0.04, top + 0.05), f.at(c0 + (i + 1) * w - 0.005, 0.04, top + 0.05 + 0.01 * (i % 2)), 0.085, i % 3 === 1 ? wash(tiles, 1.15) : tiles, m.level > 2 ? 10 : 5);
}

// A closed porch of bare cast concrete between u = a and b, out to `out` from a wall at `back`: three walls with openings left in them, a plinth, and a thin slab of a roof that leans out, a pale board round its edge and a gutter along its front (P541).
// front, left, right: its openings as for a wall; those of the sides give u0, u1 as places out from the house (o). y0: the ground; plinth: where the thicker foot ends; top: head of its walls; roof: [height at the wall, height at the front edge, how far it stands over];
// painted: the look of the right-hand side where that is painted; ledges: its concrete sills.
export function castPorch(m, f, { a, b, back = 0, out, y0, plinth, top, roof: [high, low, lip = 0.1], front = [], left = [], right = [], look, painted = look, ledges: sill, board, spout, cover = look }) {
  const L = f.across(a, 0, -1), R = f.across(b, 0, 1), turned = right.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 }));
  m.wall(f, { u0: a, u1: b, o: out, y0, top: [[a, top], [b, top]], look, holes: front }); m.wall(L, { u0: back, u1: out, y0, top: [[back, top], [out, top]], look, holes: left }); m.wall(R, { u0: -out, u1: -back, y0, top: [[-out, top], [-back, top]], look: painted, holes: turned });
  const e = out + lip, A = a - lip, B = b + lip, T = 0.05;
  m.flat(f, [[A, back, high], [B, back, high], [B, e, low], [A, e, low]], [0, high - low, 1], cover); m.flat(f, [[A, back, top], [B, back, top], [B, e, top], [A, e, top]], [0, 0, -1], board);
  m.flat(f, [[A, e, top], [B, e, top], [B, e, low], [A, e, low]], [0, 1, 0], board); for (const [u, s] of [[A, -1], [B, 1]]) m.flat(f, [[u, back, top], [u, e, top], [u, e, low], [u, back, high]], [s, 0, 0], board);
  if (m.level < 2) return;
  // the edge of the covering over the board, the board's own foot standing down, the plinth and the sills
  m.box(f, A - 0.02, B + 0.02, e - 0.03, e + 0.02, low - 0.01, low + T, cover, { under: true, back: true }); for (const [u, s] of [[A - 0.02, -1], [B + 0.02, 1]]) { m.flat(f, [[u, back, high - 0.01], [u, e, low - 0.01], [u, e, low + T], [u, back, high + T]], [s, 0, 0], cover); m.flat(f, [[u, back, high + T], [u, e, low + T], [u - s * 0.04, e, low + T], [u - s * 0.04, back, high + T]], [0, 0, 1], cover); }
  m.box(f, A + 0.01, B - 0.01, e - 0.02, e + 0.004, top - 0.02, top + 0.06, board, { under: true }); gutter(m, f, A, B, e, low - 0.03, spout);
  const ring = (y, z, p, l) => { m.box(f, a - p, b + p, out - 0.02, out + p, y, z, l, { under: true }); m.box(L, back, out, -0.02, p, y, z, l, { under: true }); }; if (plinth) ring(y0, plinth, 0.025, look);
  if (sill) for (const [g, o, list] of [[f, out, front], [L, 0, left]]) for (const h of list) m.box(g, h.u0 - 0.06, h.u1 + 0.06, o - 0.1, o + 0.05, h.y0 - 0.075, h.y0, sill, { under: true });
}

const CLEAR_SLATES = { slate: [0x77787a, 0x828383, 0x6b6c6f, 0x8b8a88], growth: [0x8f9078, 0x9a9a82, 0x84846e] };
const HUNG_PALE = [[lin(0x818275), 0.34], [lin(0x8d8e82), 0.28], [lin(0x74766b), 0.24], [lin(0x9a9684), 0.14]];
// A garden porch of clear glass between thin white bars on a low wall of field stones, under a low gable hung with big slates (Periglis Cottage, P51). Near to, the glass is left out, as it can't be told from air, and the room behind shows.
// u0, u1, out: its plan; foot, floor, sill, rail, head: heights of the ground, the floor, the wall's top, the bar across the lights, the lights' top; lights: [in the front, in each side]; peak: the bargeboards' point;
// tip: [how far out from the middle, y] of their lower ends; boards, deep: their paint and depth; door: -1 or 1, the side that has a half-glazed door beside the house, 0 for none; stone: the low wall's (as `granite` has it, or { look } for render); hung: the gable's slates; clad: or the look of its boards (Veronica Farm, P1085).
export function clearPorch(m, f, { u0, u1, out, foot, floor = foot, sill, rail, head, lights: [front, beside], peak, tip: [half, low], over = 0.23, boards, deep = 0.22, door = 0, stone, paint = WHITE, lime = WALL, slates = CLEAR_SLATES, hung = HUNG_PALE, clad, seed = 1 }) {
  const c = (u0 + u1) / 2, k = (peak - low) / half, fine = m.level > 1, near = m.level > 2, at = (u) => peak - 0.06 - k * Math.abs(u - c), e = 0.02, gable = [[u0, Math.max(head, at(u0))], [c, at(c)], [u1, Math.max(head, at(u1))]];
  const faces = [[f, out, u0, u1, front, 1]]; for (const [u, way] of [[u0, -1], [u1, 1]]) { const { g, s } = side(f, u, way), a = way === door ? 1.0 : 0; faces.push([g, 0, Math.min(s * a, s * out), Math.max(s * a, s * out), beside, s, way]); }
  for (const [i, [g, o, a, b, n, , way]] of faces.entries()) {
    const wall = { u0: a, u1: b, o, y0: foot - 0.4, top: [[a, sill - 0.05], [b, sill - 0.05]] }; if (fine && stone.tones) granite(m, g, wall, 'coursed', { ...stone, seed: seed + i * 7 }); else m.wall(g, { ...wall, look: stone.look });
    if (!fine) { m.window(g, o - 0.02, { u0: a, u1: b, y0: sill, y1: head, style: n, look: paint }); if (way) m.box(g, a, b, o - 0.05, o + e, head, Math.max(head + 0.03, at(way < 0 ? u0 : u1)), paint, { under: true }); continue; }
    block(m, g, a - 0.03, b + 0.03, o - 0.16, o + 0.07, sill - 0.05, sill + 0.015, paint, { c: 0.008, back: true }); m.box(g, a, b, o - 0.06, o + e, head - 0.035, head + 0.02, paint, { under: true, back: true });
    for (const [p, q] of [[a, a + 0.12], [b - 0.12, b]]) m.box(g, p, q, o - 0.12, o + e, sill, head, paint, { back: true });
    for (let j = 1; j < n; j++) { const u = a + 0.12 + ((b - a - 0.24) * j) / n; m.box(g, u - 0.018, u + 0.018, o - 0.05, o + 0.005, sill, head, paint, { back: true }); } m.box(g, a + 0.1, b - 0.1, o - 0.045, o, rail - 0.016, rail + 0.016, paint, { under: true, back: true });
    if (way) m.box(g, a, b, o - 0.08, o + e, head, Math.max(head + 0.03, at(way < 0 ? u0 : u1)), paint, { under: true, back: true });
    const inner = (p, q, y0, y1) => m.flat(g, [[p, o - 0.3, y0], [q, o - 0.3, y0], [q, o - 0.3, y1], [p, o - 0.3, y1]], [0, -1, 0], lime); inner(a, b, floor, sill - 0.04); m.flat(g, [[a, o - 0.31, sill - 0.04], [b, o - 0.31, sill - 0.04], [b, o - 0.1, sill - 0.04], [a, o - 0.1, sill - 0.04]], [0, 0, 1], paint);
  }
  if (door) { const { g, s } = side(f, door < 0 ? u0 : u1, door), a = Math.min(0.06 * s, 0.94 * s), b = Math.max(0.06 * s, 0.94 * s), D = { u0: a, u1: b, y0: floor, y1: head - 0.03, look: paint, frame: paint }; m.wall(g, { u0: Math.min(0, s), u1: Math.max(0, s), y0: foot - 0.4, top: [[Math.min(0, s), floor], [Math.max(0, s), floor]], look: stone.look });
    if (fine) { m.door(g, -0.05, { ...D, kind: 'twin', step: false, lock: s > 0 ? 'right' : 'left' }); for (const [p, q] of [[Math.min(0, a), Math.max(Math.min(0, a), a)], [b, Math.max(s, 0)]]) if (q - p > 0.01) m.box(g, p, q, -0.1, e, floor, head, paint, { back: true }); m.box(g, Math.min(0, s), Math.max(0, s), -0.1, e, head - 0.03, Math.max(head + 0.03, at(u0)), paint, { under: true, back: true }); } else m.window(g, -0.02, { ...D, style: 'door', leaf: 'twin', paint }); }
  if (fine) m.flat(f, [[u0 + 0.1, 0, floor], [u1 - 0.1, 0, floor], [u1 - 0.1, out - 0.1, floor], [u0 + 0.1, out - 0.1, floor]], [0, 0, 1], of('concrete', 0x8a7f6e));
  // the gable, its slates, its boards; the roof back to the house
  if (fine) { const q = f.at(0, out, 0); m.flat(f, [[u0 + 0.05, 0, head], [u1 - 0.05, 0, head], [u1 - 0.05, out - 0.03, head], [u0 + 0.05, out - 0.03, head]], [0, 0, -1], lime); if (clad) m.wall(f, { u0, u1, o: out, y0: head, top: gable, look: clad }); else hungSlates(m, new Frame(q[0], q[2], ...f.t), { u0, u1, y0: head, y1: at(c), holes: [], seed, size: [0.26, 0.145], uneven: 0.12, tones: hung, hung: of('slate', 0x828377), under: gable }); } else m.wall(f, { u0, u1, o: out, y0: head, top: gable, look: of('slate', 0x828377) });
  for (const w of [-1, 1]) outSlope(f, c, w, { o0: 0.0, o1: out + over, y: peak, half, drop: peak - low }, (g, a, b, t, q) => slatePitch(m, g, { u0: a, u1: b, top: t, foot: q, kind: slates, grown: lichen({ ridge: 0, all: 0.12, seed }), seed: seed + w, trough: false, fascia: boards, high: 0.07, wide: 0.24, gauge: 0.18 }));
  for (const w of [-1, 1]) { const a = [c, out + over + 0.005, peak + 0.01], b = [c + w * half, out + over + 0.005, low + 0.01], d = deep * Math.hypot(1, k); m.flat(f, [a, b, [b[0], b[1], b[2] - deep * 0.95], [a[0], a[1], a[2] - d]], [0, 1, 0], boards); m.flat(f, [[c, out + over, peak - d], [c + w * half, out + over, low - deep * 0.95], [c + w * half, out + over - 0.04, low - deep * 0.95], [c, out + over - 0.04, peak - d]], [0, 0, -1], boards); }
  if (near) m.mesh.bar(f.at(c, 0, peak + 0.03), f.at(c, out + over, peak + 0.03), 0.045, of('concrete', 0x77767a), 6);
}

const CANOPY_SLATES = [0x625a50, 0x6a6157, 0x585149, 0x736a5e];
// A lean-to hood of old slates over a door between two whitened cheeks, with a row of slates set upright against the wall over it to throw the rain off (Old Lane, St Agnes, P1639). u0, u1, out: its plan; foot: the ground; top, low: the slates' height at the wall and at their edge;
// crest: the height of the upright slates' tops, which reach from c0 to c1; cheek: how wide each side wall is; wall: its finish; deep: the white board under the slates' edge.
export function slateHood(m, f, { u0, u1, out, foot, top, low, crest = top + 0.25, span: [c0, c1] = [u0, u1], cheek = 0.3, wall, deep = 0.16, paint = WHITE, over = 0.1, seed = 1 }) {
  const fine = m.level > 1, e = out + over, k = (top - low) / e, y = (o) => top - k * o, WALLS = (g, w) => (wall.tones && fine ? granite(m, g, w, 'coursed', { ...wall, seed }) : m.wall(g, { ...w, look: wall.look ?? wall }));
  for (const [u, way] of [[u0, -1], [u0 + cheek, 1], [u1 - cheek, -1], [u1, 1]]) { const { g, s } = side(f, u, way), a = Math.min(0, s * out), b = Math.max(0, s * out); WALLS(g, { u0: a, u1: b, y0: foot - 0.4, top: [[a, y(s > 0 ? 0 : out) - 0.06], [b, y(s > 0 ? out : 0) - 0.06]] }); }
  for (const a of [u0, u1 - cheek]) WALLS(f, { u0: a, u1: a + cheek, o: out, y0: foot - 0.4, top: [[a, y(out) - 0.06], [a + cheek, y(out) - 0.06]] });
  m.box(f, u0 - 0.02, u1 + 0.02, out - 0.04, out + 0.04, y(out) - 0.06 - deep, y(out) - 0.03, paint, { under: true, back: true });
  slatePitch(m, f, { u0: u0 - 0.07, u1: u1 + 0.07, top: [0.02, top], foot: [e, low], kind: { slate: CANOPY_SLATES, growth: [0x8d8468, 0x7f7a62], thick: 0.022 }, seed, trough: false, fascia: of('slate', 0x4b4845), high: 0.05, wide: 0.26, gauge: 0.22 });
  if (!fine) { m.box(f, c0, c1, 0, 0.05, top - 0.02, crest, of('slate', 0x4f5054)); return; } const n = Math.round((c1 - c0) / 0.085); for (let i = 0; i < n; i++) { const a = c0 + ((c1 - c0) * i) / n, q = chance(seed + i * 1.7), t = of('slate', [0x55565b, 0x5f6065, 0x4a4b50][i % 3]); m.box(f, a + 0.003, a + (c1 - c0) / n - 0.003, -0.01, 0.045 + 0.02 * q, top - 0.02, crest - 0.03 * q, t); }
}

const HUT_BLUE = gloss(0x3b7ba9, 'blue'), HUT_CREAM = gloss(0xe9e2c6), HUT_ROOF = [0x4a4644, 0x413e3d, 0x55504c].map((c) => of('boards', c)), HUT_LINE = gloss(0x9a948a, 'grey');
// A little beach hut of painted boards, as tickets are sold from (P42, P1573): its door, f's side, in upright stripes, its other walls in level ones, and a small finial on the ridge, which runs back from the door. u0, u1: along the door; deep: how far back it goes; foot, eave, apex: heights; low: the door's foot; paints: the two colours.
export function stripedHut(m, f, { u0, u1, deep, foot, eave, apex, low = foot, paints = [HUT_BLUE, HUT_CREAM] }) {
  const [blue, cream] = paints, mid = (u0 + u1) / 2, half = (u1 - u0) / 2, fall = (apex - eave) / half, top = (u) => apex - Math.abs(u - mid) * fall, fine = m.level > 1, sides = [[f.across(u1, 0, 1), -1], [f.across(u0, 0, -1), 1], [f.back(0, 0), 0]];
  const part = { ...blue, color: blue.color.map((v, i) => Math.round((v + cream.color[i]) / 2)) };
  m.wall(f, { u0, u1, y0: foot, top: [[u0, eave], [mid, apex], [u1, eave]], look: fine ? blue : part }); m.wall(sides[2][0], { u0: -u1, u1: -u0, o: deep, y0: foot, top: [[-u1, eave], [-mid, apex], [-u0, eave]], look: fine ? cream : part });
  for (const [g, k] of sides.slice(0, 2)) { const a = k < 0 ? 0 : -deep; m.wall(g, { u0: a, u1: a + deep, y0: foot, top: [[a, eave], [a + deep, eave]], look: fine ? cream : part }); if (fine) for (let y = eave - 0.34; y > foot; y -= 0.31) m.box(g, a, a + deep, 0, 0.008, y, y + 0.155, blue, { under: true }); }
  if (fine) { const n = 9, a = u0 + 0.05, w = (u1 - u0 - 0.1) / n; for (let i = 1; i < n; i += 2) m.box(f, a + i * w, a + (i + 1) * w, 0, 0.01, low, eave - 0.06, cream, { under: true }); m.box(f, u0, u1, 0, 0.018, eave - 0.06, eave + 0.02, blue, { under: true }); m.flat(f, [[mid - half * 0.42, 0.004, eave + 0.1], [mid + half * 0.42, 0.004, eave + 0.1], [mid, 0.004, apex - 0.12]], [0, 1, 0], cream); m.box(f, u0 + 0.06, u0 + 0.12, 0.01, 0.03, low + 0.72, low + 0.78, HUT_ROOF[1], { under: true }); }
  const over = 0.09, lip = 0.07, T = 0.03; for (const s of [1, -1]) { // the roof: boards from the ridge down, thin lines of light where they meet
    const e = mid + s * (half + over), y = top(e), n = m.level > 2 ? 6 : 1, z0 = -deep - lip, l = deep + 2 * lip, out = [s * fall, 0, 1]; for (let i = 0; i < n; i++) { const a = z0 + (l * i) / n, b = z0 + (l * (i + 1)) / n; m.flat(f, [[mid, a, apex + T], [mid, b, apex + T], [e, b, y + T], [e, a, y + T]], out, HUT_ROOF[i % 3]); if (i && m.level > 2) m.flat(f, [[mid, a - 0.006, apex + T + 0.004], [mid, a + 0.006, apex + T + 0.004], [e, a + 0.006, y + T + 0.004], [e, a - 0.006, y + T + 0.004]], out, HUT_LINE); }
    for (const [o, w] of [[lip, 1], [z0, -1]]) m.flat(f, [[mid, o, apex + T], [e, o, y + T], [e, o, y - 0.05], [mid, o, apex - 0.05]], [0, w, 0], blue); m.flat(f, [[e, z0, y + T], [e, lip, y + T], [e, lip, y - 0.03], [e, z0, y - 0.03]], [s, 0, 0], HUT_ROOF[1]); if (m.level > 0.5) m.flat(f, [[mid, lip, apex - 0.05], [e, lip, y - 0.05], [e, 0, y - 0.05], [mid, 0, apex - 0.05]], [-s * fall, 0, -1], blue);
  }
  if (fine) { m.box(f, mid - 0.035, mid + 0.035, lip - 0.01, lip + 0.06, apex - 0.02, apex + 0.16, blue, { under: true }); m.box(f, mid - 0.045, mid + 0.045, lip - 0.02, lip + 0.07, apex + 0.16, apex + 0.2, cream, { under: true }); }
}

const OAK_VERANDAH = [0x8d7f70, 0x83766a, 0x988a7a, 0x7a6e62];
// An open verandah of heavy oak (Island Fish): posts at each of `posts` along the line o, a beam over them whose underside is at y, a second beam on the wall at `back`, a brace from each post to the beam on both sides,
// and rafters laid over the two, `every` so far, their ends standing `out` past the front and cut off slanting. floor: the posts' feet; thick: a post's width; bays: no brace into the bay after the post of these numbers.
export function oakVerandah(m, f, { posts, o, back = 0, y, floor, every = 0.66, out = 0.3, thick = 0.18, beam = 0.13, brace = 0.62, bays = [], tones = OAK_VERANDAH, seed = 1 }) {
  const a = posts[0] - thick / 2 - 0.12, b = posts[posts.length - 1] + thick / 2 + 0.12, near = m.level > 2, some = m.level > 0.5, wood = (way, k) => timber(f, tones[Math.floor(chance(seed + k * 3.7) * tones.length)], way, k * 0.31), all = { under: true, back: true }, h = thick / 2, t = some ? 0 : 0.05;
  posts.forEach((u, i) => { m.box(f, u - h - t, u + h + t, o - h - t, o + h + t, floor, y, wood('y', i), { back: true }); if (!some) return; m.box(f, u - h, u + h, back, back + 0.1, floor, y - 0.1, wood('y', i + 20)); if (m.level < 2) return;
    for (const s of [-1, 1]) { if ((s < 0 && i === 0) || (s > 0 && i === posts.length - 1) || bays.includes(s > 0 ? i : i - 1)) continue; const P = (d, e, p) => [u + s * (h + d), p, y - e], w = 0.1, look = wood('y', i + s * 7 + 40), A = [[0, brace], [brace, 0], [brace - w * 1.45, 0], [0, brace - w * 1.45]], q = (pts, n) => m.flat(f, pts, n, look); // the brace, cut to lie against post and beam
      for (const p of [-0.05, 0.05]) q(A.map(([d, e]) => P(d, e, o + p)), [0, Math.sign(p), 0]); q([P(0, brace, o - 0.05), P(0, brace, o + 0.05), P(brace, 0, o + 0.05), P(brace, 0, o - 0.05)], [s, 0, -1]); q([P(0, brace - w * 1.45, o - 0.05), P(0, brace - w * 1.45, o + 0.05), P(brace - w * 1.45, 0, o + 0.05), P(brace - w * 1.45, 0, o - 0.05)], [-s, 0, 1]); } });
  m.box(f, a, b, o - 0.08, o + 0.08, y, y + beam + t * 2, wood('u', 60), all); if (some) m.box(f, a, b, back, back + 0.08, y - 0.12, y, wood('u', 61), all);
  if (m.level < 2) { const n = some ? Math.round((b - a) / (every * 2)) : 0; for (let i = 0; i <= n && n; i++) { const u = a + 0.1 + ((b - a - 0.2) * i) / n; m.box(f, u - 0.06, u + 0.06, back, o + out, y + beam, y + beam + 0.13, wood('o', i), all); } return; }
  const n = Math.round((b - a - 0.1) / every); for (let i = 0; i <= n; i++) { const u = a + 0.05 + ((b - a - 0.1) * i) / n; block(m, f, u - 0.032, u + 0.032, back, o + out, y + beam - 0.03, y + beam + 0.115, wood('o', i + 80), { back: true, c: near ? 0.005 : 0.002, way: ([v, p, z]) => [v, p > o + out - 0.02 && z < y + beam + 0.04 ? p - 0.14 : p, z] }); }
}

const LICHENED = of('concrete', 0xa3a196);
// An old porch of a few great squared stones a side under a gable of stone slabs, open before the door (P515). out: how far it stands from the wall; left, right: [from, to] of its two side walls along u; head: where the slabs rest; peak: their top; tones: the stones' colours, mortar: the look between them, slab: the look of the roof.
export function slabPorch(m, f, { left, right, out, foot, head, peak, over = 0.12, rows = 6, tones, mortar, slab = LICHENED, patches = [0xd4d3ca, 0xc3c3b8, 0x6b685e], seed = 1 }) {
  const fine = m.level > 1, near = m.level > 2, h = (head - foot) / rows, [a, b] = [left[0] - over, right[1] + over], mid = (a + b) / 2, lie = 0.12;
  for (const [n, [u0, u1]] of [left, right].entries()) {
    m.box(f, u0, u1, 0, out, foot, head, fine ? mortar : { ...of('coursed', 0), color: tones[0] }); if (!fine) continue;
    for (const [q, p0, p1] of [[new Frame(...xz(f, 0, out), ...f.t), u0, u1], ...[[u0, -1], [u1, 1]].map(([u, way]) => { const { g, s } = side(f, u, way); return [g, Math.min(0, s * out), Math.max(0, s * out)]; })]) for (let i = 0; i < rows; i++) { // the same courses on its front and on both its sides, where every other one is of two stones
      const c = (k) => chance(seed + n * 31 + i * 3.7 + k + p0), y = foot + i * h, l = p1 - p0, cut = l > 0.6 && i % 2 ? l * (0.38 + 0.24 * c(1)) : 0; for (const [d, e] of cut ? [[0, cut], [cut, l]] : [[0, l]]) hewn(m, q, blunt(p0 + d + 0.006, p0 + e - 0.006, y + 0.01, y + h - 0.01, seed + i + d * 7), { color: tones[Math.floor(c(d * 9 + 5) * tones.length)] }, { seed: seed + i * 1.7 + d * 11 + n * 5 + p0, pale: 0.28, out: 0.012, cell: 0.08 });
    }
  }
  const rise = (peak - head) / (mid - a); for (const s of [-1, 1]) { // one slab each side, leaning on the other
    const P = (t, o, d) => [mid + s * (mid - a) * t, o, head + lie + (peak - head) * (1 - t) - d], n = near ? 4 : 1; for (let i = 0; i < n; i++) { const t = i / n, v = (i + 1) / n, w = (k) => (near ? 0.03 * (chance(seed + k * 5 + s) - 0.5) : 0), e = out + over; m.flat(f, [P(t, 0, 0), P(v, 0, 0), P(v, e + w(i + 1), 0), P(t, e + w(i), 0)], [s * rise, 0, 1], slab); m.flat(f, [P(t, e + w(i), 0), P(v, e + w(i + 1), 0), P(v, e + w(i + 1) - 0.02, lie), P(t, e + w(i) - 0.02, lie)], [0, 1, 0], slab); m.flat(f, [P(t, 0, lie), P(v, 0, lie), P(v, e - 0.02, lie), P(t, e - 0.02, lie)], [-s * rise, 0, -1], mortar); } m.flat(f, [P(1, 0, 0), P(1, out + over, 0), P(1, out + over, lie), P(1, 0, lie)], [s, 0, 0], slab);
    if (near) for (let i = 0; i < 150; i++) { const c = (k) => chance(seed * 3 + i * 7.3 + k * 1.9 + s * 11), r = 0.012 + 0.07 * c(1) ** 2, t = 0.05 + 0.9 * c(2), o = 0.06 + (out + over - 0.12) * c(3), L = of('concrete', patches[Math.floor(c(4) ** 2 * patches.length)]); m.flat(f, Array.from({ length: 7 }, (_, j) => { const g = (j / 7) * 6.2832, q = r * (0.7 + 0.5 * c(j + 6)), x = P(Math.max(0, Math.min(1, t + (q * Math.cos(g)) / (mid - a))), 0, 0); return [x[0] + s * 0.002, o + q * Math.sin(g), x[2] + 0.004 + i * 2e-5]; }), [s * rise, 0, 1], L); }
  }
  m.flat(f, [[a + 0.06, out - 0.05, head], [b - 0.06, out - 0.05, head], [mid, out - 0.05, peak]], [0, 1, 0], { ...of('ashlar', 0), color: tones[0] });
}

// A doorcase of painted wood flat on a wall, as on Georgian houses (P699, P1120): a pilaster each side with a plain foot and head, a deep board across, and a pediment on a moulded shelf. u0, u1: the doorway, y0 its foot, head its top; wide: the pilasters;
// frieze: how high the board stands over the doorway; over: how far the pediment reaches past the pilasters; top: its peak; out: how far the pilasters stand out. `panel(m, f, o)` may hang something on the pediment's face, which is at o.
export function pedimentCase(m, f, { u0, u1, y0, head, wide = 0.28, frieze = 0.48, over = 0.34, top, out = 0.13, look = gloss(0xf1f2f2), panel }) {
  const fine = m.level > 1, b = (a, c, p, y, z, e = 0.01) => (fine ? block(m, f, a, c, -0.02, p, y, z, look, { c: e }) : m.box(f, a, c, 0, p, y, z, look, { under: true })), a = u0 - wide, c = u1 + wide, y1 = head + frieze;
  if (m.level < 1) { m.box(f, a, c, 0, out, head, y1, look); for (const [p, q] of [[a, u0], [u1, c]]) m.box(f, p, q, 0, out, y0, head, look); m.flat(f, [[a - over, out, y1], [c + over, out, y1], [(a + c) / 2, out, top]], [0, 1, 0], look); return; }
  for (const [p, q] of [[a, u0], [u1, c]]) { b(p, q, out, y0, head); if (fine) { b(p - 0.015, q + 0.015, out + 0.02, y0, y0 + 0.16); b(p - 0.02, q + 0.02, out + 0.03, head - 0.07, head); } }
  b(a, c, out, head, y1); if (fine) { b(a - 0.01, c + 0.01, out + 0.02, head, head + 0.035); b(a - 0.05, c + 0.05, out + 0.05, y1 - 0.06, y1 + 0.001); b(a - 0.12, c + 0.12, out + 0.12, y1, y1 + 0.03); }
  const A = a - over, C = c + over, mid = (a + c) / 2, shelf = y1 + (fine ? 0.03 : 0), lip = out + 0.24; b(A, C, lip, shelf, shelf + 0.06); const foot = shelf + 0.06, face = out + 0.06, run = Math.hypot(C - mid, top - foot), k = (top - foot) / (C - mid);
  m.flat(f, [[A + 0.06, face, foot], [C - 0.06, face, foot], [mid, face, top - 0.06]], [0, 1, 0], look); for (const s of [-1, 1]) { const E = s < 0 ? A : C, t = fine ? 0.085 : 0.1, P = [[E, lip, foot - 0.02], [mid, lip, top]], lo = P.map(([u, o, y]) => [u, o, y - t]); lo[0][2] = foot - 0.02; lo[0][0] = E - s * (t / k) * 0.5;
    m.flat(f, [P[0], P[1], [mid, -0.01, top], [E, -0.01, foot - 0.02]], [s * k, 0, 1], look); m.flat(f, [lo[0], lo[1], P[1], P[0]], [0, 1, 0], look); m.flat(f, [lo[0], lo[1], [mid, face, lo[1][2]], [lo[0][0], face, lo[0][2]]], [-s * k, 0, -1], look); void run;
    if (fine) { const q = (u, o, y) => [u - s * 0.05, o, y - 0.05]; m.flat(f, [q(lo[0][0], lip - 0.07, lo[0][2] + 0.05), [mid, lip - 0.07, lo[1][2] - 0.045], [mid, lip - 0.07, lo[1][2]], [lo[0][0], lip - 0.07, lo[0][2]]], [0, 1, 0], look); } }
  if (panel) panel(m, f, face);
}

const SHEET_EDGE = { ...gloss(0xa9b8ba, 'varnish') };
// A rail of weathered timber round a terrace or a deck: square posts along a line of [u, o] places at height y, a flat board on their heads, and between them sheets of glass, of which only the edges can be drawn, or level boards (Abalone, P1215, P1214; Nautilus).
// bays: for each stretch of the line what fills each of its bays, g for glass, b for boards, a dot for nothing: 'ggb'; post: how thick; hex: [posts, boards].
export function glassRail(m, f, line, y, { high = 1.1, bays = [], post: w = 0.11, hex: [POST, LEVEL] = [0x8a8378, 0x7d766c] } = {}) {
  const near = m.level > 2, h = w / 2; for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], A = f.at(...a, 0), B = f.at(...b, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(b[0] - a[0], b[1] - a[1]), fill = bays[i - 1] ?? 'g'.repeat(Math.max(1, Math.round(L / 1.15))), n = fill.length;
    if (m.level < 1) { m.box(g, -h, L + h, -h, h, y - 0.02, y + high, timber(g, LEVEL, 'u', i), { back: true }); continue; } m.box(g, -h, L + h, -h - 0.02, h + 0.02, y + high - (m.level > 1 ? 0.05 : 0.12), y + high, timber(g, POST, 'u', i), { under: true, back: true });
    for (let k = i > 1 ? 1 : 0; k <= n; k++) { const c = (L * k) / n; m.box(g, c - h, c + h, -h, h, y - 0.02, y + high - 0.05, timber(g, POST, 'y', i * 3 + k), { back: true }); }
    [...fill].forEach((c, k) => { const p = (L * k) / n + h, q = (L * (k + 1)) / n - h; if (c === 'b') { const rows = near ? 6 : 1, d = (high - 0.11) / rows; for (let r = 0; r < rows; r++) { const t = timber(g, LEVEL, 'u', r + k * 7 + i), s = 0.86 + 0.28 * chance(r * 3.1 + k * 7.7 + i); m.box(g, p, q, -0.014, 0.014, y + 0.03 + r * d, y + 0.03 + (r + 1) * d - (near ? 0.008 : 0), { ...t, color: t.color.map((v) => v * s) }, { under: true, back: true }); } } else if (c === 'g' && near) { for (const v of [y + 0.05, y + high - 0.14]) m.box(g, p + 0.02, q - 0.02, -0.005, 0.005, v, v + 0.01, SHEET_EDGE, { back: true, under: true }); for (const u of [p + 0.02, q - 0.03]) m.box(g, u, u + 0.01, -0.005, 0.005, y + 0.05, y + high - 0.13, SHEET_EDGE, { back: true }); } });
  }
}

const PORCH_PANE = { ...PAINTS.navy, color: lin(0x9fb0b2), door: 30 }, PORCH_LIT = { ...PAINTS.navy, color: lin(0xb4bab3), door: 40 }, PORCH_FOOT = of('concrete', 0x57544e), PORCH_SPOUT = gloss(0x24262a, 'black');
// A gabled porch all of glass, its roof too, in a slim white frame on a low plinth (the white house on Higher Town's lane, P710).
// u, half, out: its middle, half its width, how far it stands out; foot, sill, eave, peak: heights of the ground, the plinth's top, the eaves and the ridge; posts: how many lights across its front, side: along each side; spout: the gutters and the pipes at its two front corners.
export function glassPorch(m, f, { u, half, out, foot, sill, eave, peak, posts = 4, side: beside = 3, look = WHITE, spout = PORCH_SPOUT, plinth = PORCH_FOOT, over = 0.1, bars = beside + 1 }) {
  const fine = m.level > 1, cuts = (a, b, n) => Array.from({ length: n - 1 }, (_, i) => a + ((b - a) * (i + 1)) / n), a = u - half, b = u + half, k = (peak - eave) / half, y = (v) => peak - k * Math.abs(v - u), line = [[a, eave], [u, peak], [b, eave]], g = new Frame(f.at(0, out, 0)[0], f.at(0, out, 0)[2], ...f.t);
  m.box(f, a - 0.06, b + 0.06, 0, out + 0.06, foot, sill, plinth, { back: true });
  if (m.level < 1) m.wall(g, { u0: a, u1: b, y0: sill, top: line, look }); else glazing(m, g, 0, { u0: a, u1: b, y0: sill, top: line, at: cuts(a, b, posts), rails: [eave - 0.03], look, w: 0.06, bare: true }); if (m.level >= 1) m.flat(g, [[a, -0.02, sill], [b, -0.02, sill], [b, -0.02, eave], [u, -0.02, peak], [a, -0.02, eave]], [0, 1, 0], PORCH_LIT); // pale, as one sees the white wall behind through it
  for (const [v, way] of [[a, -1], [b, 1]]) {
    const { g: q, s } = side(f, v, way), [p, r] = [0, s * out].sort((i, j) => i - j), wall = { u0: p, u1: r, y0: sill, top: [[p, eave], [r, eave]] }; if (m.level < 1) m.wall(q, { ...wall, look }); else glazing(m, q, 0, { ...wall, at: cuts(p, r, beside), look, w: 0.06, bare: true }); if (m.level >= 1) m.flat(q, [[p, -0.02, sill], [r, -0.02, sill], [r, -0.02, eave], [p, -0.02, eave]], [0, 1, 0], PORCH_LIT);
    const e = u + way * (half + over), low = y(e); for (const d of [1, -1]) m.flat(f, [[u, 0, peak + 0.03], [u, out + over, peak + 0.03], [e, out + over, low + 0.03], [e, 0, low + 0.03]], [way * k * d, 0, d], { ...PORCH_PANE, whole: true }); if (!fine) continue;
    for (const o of [0.03, ...cuts(0, out + over, bars), out + over]) { const lo = Math.min(u, e), hi = Math.max(u, e); block(m, f, lo, hi, o - 0.022, o + 0.022, 0.03, 0.065, look, { way: ([i, p0, h]) => [i, p0, y(i) + h] }); }
    m.mesh.bar(f.at(e + way * 0.03, 0, low - 0.01), f.at(e + way * 0.03, out + over, low - 0.03), 0.042, spout, m.level > 2 ? 10 : 5); m.mesh.bar(f.at(e - way * 0.03, out + 0.05, low - 0.05), f.at(e - way * 0.07, out + 0.07, foot), 0.032, spout, m.level > 2 ? 10 : 5);
  }
  if (fine) block(m, f, u - 0.045, u + 0.045, 0, out + over + 0.02, peak + 0.03, peak + 0.09, look);
}

// A small gabled porch with a round-headed doorway and no door of its own, as P54 has two on Higher Town's terrace: one white, one of stone.
// u, half, out: its middle, half its width, how far it stands out; foot, floor, eave, peak: heights; r, spring: half the doorway's width and where its round head begins; wall: { look } or { stone } as `rubbleFace` takes it; rim: the band round the doorway; cover: its roof.
export function archedPorch(m, f, { u, half, out, foot, floor = foot, eave, peak, r = 0.48, spring, wall, rim, cover = SLATES, over = 0.12, step = of('concrete', 0x86807a), seed = 1 }) {
  const p = roundArch({ c: u, r, foot: floor, spring }), a = u - half, b = u + half, k = (peak - eave) / half, g = new Frame(f.at(0, out, 0)[0], f.at(0, out, 0)[2], ...f.t), lay = (q, w, n) => (wall.stone ? rubbleFace(m, q, w, { cell: 0.1, ...wall.stone }, seed + n) : m.wall(q, { ...w, look: wall.look }));
  lay(g, { u0: a, u1: b, y0: foot, top: [[a, eave], [u, peak], [b, eave]], holes: m.level < 1 ? [] : p.holes }, 0);
  for (const [v, way] of [[a, -1], [b, 1]]) {
    const { g: q, s } = side(f, v, way), [i, j] = [0, s * out].sort((x, y) => x - y); lay(q, { u0: i, u1: j, y0: foot, top: [[i, eave], [j, eave]] }, 2 + way);
    const e = v + way * over, low = eave - k * over; m.flat(f, [[u, 0, peak + 0.06], [u, out + 0.1, peak + 0.06], [e, out + 0.1, low + 0.06], [e, 0, low + 0.06]], [way * k, 0, 1], cover); m.flat(f, [[u, 0, peak], [u, out + 0.1, peak], [e, out + 0.1, low], [e, 0, low]], [-way * k, 0, -1], BLACK);
    m.flat(f, [[u, out + 0.1, peak - 0.01], [e, out + 0.1, low - 0.01], [e, out + 0.1, low + 0.06], [u, out + 0.1, peak + 0.06]], [0, 1, 0], BLACK); m.flat(f, [[e, 0, low], [e, out + 0.1, low], [e, out + 0.1, low + 0.06], [e, 0, low + 0.06]], [way, 0, 0], BLACK);
  }
  if (m.level < 1) { m.flat(g, [[u - r, 0.02, floor], [u + r, 0.02, floor], [u + r, 0.02, spring + r * 0.6], [u - r, 0.02, spring + r * 0.6]], [0, 1, 0], BLACK); return; }
  const n = m.level > 2 ? 8 : 3, w = 0.11, inner = p.arc(n), outer = p.arc(n, w), face = (q) => m.flat(g, q.map(([x, y]) => [x, 0.03, y]), [0, 1, 0], rim), deep = (q) => q; for (let i = 1; i < inner.length; i++) { face([inner[i - 1], inner[i], outer[i], outer[i - 1]]); const [c, d] = [inner[i - 1], inner[i]]; m.flat(g, deep([[c[0], 0.03, c[1]], [d[0], 0.03, d[1]], [d[0], -0.16, d[1]], [c[0], -0.16, c[1]]]), [u - (c[0] + d[0]) / 2, 0, spring - (c[1] + d[1]) / 2], rim); }
  for (const s of [-1, 1]) { const x = u + s * r; face([[x, floor], [x + s * w, floor], [x + s * w, spring], [x, spring]]); m.flat(g, [[x, 0.03, floor], [x, 0.03, spring], [x, -0.16, spring], [x, -0.16, floor]], [-s, 0, 0], rim); }
  m.box(f, a, b, 0, out + 0.25, foot, floor, step, { back: true }); // its floor, a step before it
}

// The glass wall of an old garden room, looked right through (Covean Cottage, P630, P254): white posts on a white sill, close to with nothing between them, as its glass can't be told from air, and glass from further off. posts: [[its middle, its width], ...] between u0 and u1;
// y0, y1: the wall's top and the gutter's foot; vents: [[a, b, y], ...], lights in two halves with a bar at y. What stands in the room is the house's own.
export function clearLights(m, f, o, { u0, u1, y0, y1, posts = [], vents = [], paint = WHITE, seed = 7 }) {
  if (m.level < 2) { m.window(f, o, { u0, u1, y0, y1, style: posts.length + 1, look: paint }); return; }
  if (m.level < 3) { glazing(m, f, o, { u0, u1, y0, top: [[u0, y1], [u1, y1]], at: posts.map(([u]) => u), look: paint, bare: true, seed }); return; }
  const B = (a, b, p, q, c, d) => block(m, f, a, b, o + p, o + q, c, d, paint, { c: 0.006, back: true });
  B(u0, u1, -0.1, 0.03, y0, y0 + 0.06); B(u0, u1, -0.08, 0.0, y1 - 0.06, y1); for (const [u, w] of [[u0 + 0.035, 0.07], ...posts, [u1 - 0.035, 0.07]]) B(u - w / 2, u + w / 2, -0.045, 0.005, y0 + 0.055, y1 - 0.055);
  for (const [a, b, y] of vents) { B(a, b, -0.07, 0.012, y - 0.045, y + 0.045); for (const u of [a + 0.03, b - 0.03]) B(u - 0.03, u + 0.03, -0.05, 0.014, y + 0.045, y1 - 0.06); B(a, b, -0.05, 0.014, y1 - 0.11, y1 - 0.06); }
}

// A thin white partition with small-paned windows that are seen right through, both its faces finished (the shelter on the Strand, P1146, P206): it stands at o, `thick` through. lights: [[u0, u1, y0, y1], ...]; grid: panes across and down. Close to there is nothing between the bars, as in
// `clearLights`; from across a field its panes are drawn as any window's are, and from the far side of the harbour it is a plain wall.
export function clearScreen(m, f, o, { u0, u1, y0, y1, lights = [], grid = [2, 3], thick = 0.09, look = of('render', 0xeceae2), paint = WHITE }) {
  const h = thick / 2, r = f.back(0, 0), gaps = m.level < 1 ? [] : lights.map(([a, b, c, d]) => ({ u0: a, u1: b, y0: c, y1: d, style: m.level < 2 ? { split: [0.5] } : null, sill: false, deep: h, paint }));
  m.wall(f, { u0, u1, o: o + h, y0, top: [[u0, y1], [u1, y1]], look, holes: gaps }); m.wall(r, { u0: -u1, u1: -u0, o: h - o, y0, top: [[-u1, y1], [-u0, y1]], look, holes: gaps.map((g) => ({ ...g, u0: -g.u1, u1: -g.u0 })) });
  if (m.level < 2) return; const B = (a, b, c, d, w) => m.box(f, a, b, o - w, o + w, c, d, paint, { under: true, back: true }), e = 0.045, bar = 0.011;
  for (const [a, b, c, d] of lights) {
    B(a, b, c, c + e, h + 0.012); B(a, b, d - e, d, h - 0.01); B(a, a + e, c + e, d - e, h - 0.01); B(b - e, b, c + e, d - e, h - 0.01);
    for (let i = 1; i < grid[0]; i++) { const u = a + ((b - a) * i) / grid[0]; B(u - bar, u + bar, c + e, d - e, 0.016); } for (let j = 1; j < grid[1]; j++) { const y = c + ((d - c) * j) / grid[1]; B(a + e, b - e, y - bar, y + bar, 0.014); }
  }
}

const LEAD_STRIP = of('render', 0xb9bdbd);
// A small closed porch under a lean-to roof of slates against a wall at o = 0 of f (the end doors at Old Town, P1073). out: how far it stands; eave, top: heights of the slates at their foot and at the wall; front: holes of the wall before you; near, far: of the
// walls at u0 and u1, near's u running outward from 0 to out, far's from -out to 0.
export function slateLean(m, f, { u0, u1, out, y0, eave, top, look, front = [], near = [], far = [], lip = 0.1, edge = WHITE, slates = {}, lead = LEAD_STRIP, seed = 1 }) {
  const fall = (top - eave) / (out + lip), at = (o) => top - fall * o - 0.05, L = f.across(u0, 0, -1), R = f.across(u1, 0, 1);
  m.wall(f, { u0, u1, o: out, y0, top: [[u0, at(out)], [u1, at(out)]], look, holes: front }); m.wall(L, { u0: 0, u1: out, y0, top: [[0, at(0)], [out, at(out)]], look, holes: near }); m.wall(R, { u0: -out, u1: 0, y0, top: [[-out, at(out)], [0, at(0)]], look, holes: far });
  const a = u0 - lip, b = u1 + lip, e = out + lip; slated(m, f, { left: () => a, right: () => b, top: [0, top], foot: [e, eave], grown: lichen({ ridge: 0.1, all: 0.05, seed }), wide: 0.26, gauge: 0.19, seed, ...slates });
  m.flat(f, [[a, 0, top - 0.03], [b, 0, top - 0.03], [b, e, eave - 0.03], [a, e, eave - 0.03]], [0, 0, -1], edge); if (m.level < 1) return;
  m.box(f, a, b, out - 0.01, e - 0.02, eave - 0.15, eave - 0.02, edge, { under: true, back: true }); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [[u, 0, top - 0.15], [u, e - 0.02, eave - 0.15], [u, e - 0.02, eave + 0.005], [u, 0, top + 0.005]], [s, 0, 0], edge);
  m.box(f, a + 0.02, b - 0.02, 0, 0.04, top - 0.02, top + 0.1, lead, { under: true });
}

const NEW_CEDAR = [0xcdb09a, 0xc4a68f, 0xd6bba6, 0xbb9d87], RAIL_EDGE = of('render', 0xb9c4c4);
// A balcony of heavy new timber before a wall (Lighthouse Cottage, P1257): posts down to the ground at its two front corners, a deep beam between them, joists, boards, sheets of glass under a flat rail. u0, u1: its ends; out: how far it stands; deck: its floor; rail: the rail's height; foot: where its posts stand; between: uprights that carry the glass; wing: how much higher its boarded ends are at the wall than at the rail, 0 for no boards; posts, braces: false for none, as where it hangs between the posts of a gable.
export function beamBalcony(m, f, { u0, u1, out, deck, rail, foot, o = 0, between = [], wing = 0, posts = true, braces = true, tones = NEW_CEDAR, floor = 0xa08a76, size = 0.22 }) {
  const fine = m.level > 1, wood = (a, b, p, q, y, h, way, i = 0) => post(m, f, a, b, p, q, y, h, tones[i % 4], way), T = size, a = u0 + (posts ? T : 0), b = u1 - (posts ? T : 0);
  m.box(f, u0, u1, o, out - 0.03, deck - 0.05, deck, timber(f, floor, 'u', u0), { under: true, back: true }); wood(u0, u1, out - 0.12, out, deck - 0.42, deck - 0.17, 'u', 1);
  if (posts) for (const [p, i] of [[u0, 0], [u1 - T, 2]]) wood(p, p + T, out - T + 0.02, out + 0.03, foot, rail, 'y', i);
  for (const s of wing ? [-1, 1] : []) { const u = s < 0 ? u0 : u1, line = [[o, rail + wing], [out - 0.1, rail]]; for (const way of [-1, 1]) { const { g, s: k } = side(f, u - (way === s ? 0 : s * 0.05), way), top = line.map(([p, y]) => [k * p, y]).sort((p, q) => p[0] - q[0]); if (m.level > 1) uprightBoards(m, g, { u0: top[0][0], u1: top[1][0], y0: deck - 0.1, top, tones: [0xb8977c, 0xa98a72, 0xc4a389, 0x9f8069], look: of('boards', 0xb0917a), wide: 0.13, seed: u0 + way }); else m.wall(g, { u0: top[0][0], u1: top[1][0], y0: deck - 0.1, top, look: of('boards', 0xb0917a) }); } if (fine) m.mesh.bar(f.at(u - s * 0.03, o, rail + wing + 0.02), f.at(u - s * 0.03, out - 0.1, rail + 0.02), 0.045, timber(f, tones[2], 'o'), 4); }
  m.box(f, a, b, out - 0.1, out + 0.03, rail - 0.06, rail, timber(f, tones[0], 'u', 3), { under: true, back: true }); if (!fine) return;
  for (let i = 0, n = Math.round((u1 - u0) / 0.42); i <= n; i++) { const u = a + 0.06 + ((b - a - 0.12) * i) / n; m.box(f, u - 0.025, u + 0.025, o, out + 0.06, deck - 0.19, deck - 0.05, timber(f, 0x8f7864, 'o', i), { under: true, back: true }); }
  const ends = [a, ...between, b]; for (const u of between) wood(u - 0.045, u + 0.045, out - 0.02, out + 0.06, deck - 0.34, rail - 0.03, 'y', 3);
  m.box(f, a, b, out - 0.05, out - 0.01, deck + 0.02, deck + 0.06, timber(f, tones[1], 'u', 5), { under: true, back: true });
  for (let i = 1; i < ends.length; i++) { const p = ends[i - 1] + 0.05, q = ends[i] - 0.05; for (const u of [p, q]) m.box(f, u - 0.006, u + 0.006, out - 0.03, out - 0.018, deck + 0.06, rail - 0.06, RAIL_EDGE, { back: true }); for (const y of [deck + 0.07, rail - 0.08]) m.box(f, p, q, out - 0.03, out - 0.018, y, y + 0.012, RAIL_EDGE, { back: true, under: true }); }
  if (posts && braces) for (const [u, s] of [[u0 + T, 1], [u1 - T, -1]]) m.mesh.bar(f.at(u - s * 0.04, out - 0.07, deck - 0.95), f.at(u + s * 0.5, out - 0.07, deck - 0.38), 0.055, timber(f, tones[3], 'y', u), 4);
}

// The open gable of a house in new timber frame (Lighthouse Cottage, P1257), all in one plane at o: broad boarded corners to the eaves, two posts between them, rafters under the bargeboards, a collar across and a short king post through it. mid, half: of its walls; top: the ridge; pitch: how much its roof falls a metre; foot: the ground; collar: the height of its lower edge; posts: [u0, u1] each; corner: how wide the corners are; band: where a flat block is set round each corner.
export function trussGable(m, f, { mid, half, o, top, pitch, foot, collar, posts = [], corner = 0.4, band, rafter = 0.27, drop = 0.34, tones = NEW_CEDAR }) {
  const line = (u) => top - pitch * Math.abs(u - mid) - drop, D = 0.16, wood = (a, b, y, h, way, i, p = 0) => post(m, f, a, b, o - D, o + p, y, h, tones[i % 4], way);
  for (const s of [-1, 1]) {
    const a = mid + s * half, b = a - s * corner, [p, q] = [Math.min(a, b), Math.max(a, b)], c = (p + q) / 2; for (const [u, v, i] of [[p, c, 0], [c, q, 2]]) { m.wall(f, { u0: u, u1: v, o, y0: foot, top: [[u, line(u)], [v, line(v)]], look: timber(f, tones[i], 'y', i) }); } const { g, s: k } = side(f, b, -s); m.wall(g, { u0: Math.min(k * (o - 0.3), k * o), u1: Math.max(k * (o - 0.3), k * o), y0: foot, top: [[Math.min(k * (o - 0.3), k * o), line(b)], [Math.max(k * (o - 0.3), k * o), line(b)]], look: timber(g, tones[1], 'y') });
    const t = timber(f, tones[s > 0 ? 2 : 0], 'u', s), e = b + s * 0.02, E = o + 0.02, ends = [[e, line(e)], [mid, line(mid)]]; m.flat(f, [[ends[0][0], E, ends[0][1] - rafter], [mid, E, ends[1][1] - rafter], [mid, E, ends[1][1]], [ends[0][0], E, ends[0][1]]], [0, 1, 0], t); m.flat(f, [[ends[0][0], E, ends[0][1] - rafter], [mid, E, ends[1][1] - rafter], [mid, o - D, ends[1][1] - rafter], [ends[0][0], o - D, ends[0][1] - rafter]], [s * pitch, 0, -1], { ...t, color: t.color.map((v) => v * 0.8) });
    if (band && m.level > 1) m.box(f, p - 0.02, q + 0.02, o - 0.1, o + 0.03, band, band + 0.22, timber(f, tones[1], 'u', s), { under: true });
  }
  for (const [[a, b], i] of posts.map((p, i) => [p, i])) wood(a, b, foot, Math.min(line(a), line(b)) - rafter + 0.05, 'y', i + 1, -0.01);
  const reach = (top - drop - rafter - collar - 0.1) / pitch; m.box(f, mid - reach, mid + reach, o - 0.08, o + 0.05, collar, collar + 0.24, timber(f, tones[2], 'u', 7), { under: true, back: true }); if (m.level > 1) m.box(f, mid - 0.06, mid + 0.06, o - 0.02, o + 0.1, collar + 0.03, line(mid) - rafter + 0.05, timber(f, tones[0], 'y', 9), { under: true, back: true });
}

const RUSTED = [0x8a7767, 0x9a8878, 0x7b6656, 0x6d5a4e, 0xa08f80];
// A half-round shelter of old corrugated iron, rusty, standing on the ground like half a barrel and open at its ends (by Church Quay, Bryher, P145): f: its frame, u along it; u0, u1: its ends; r: half its width; high: to its crown; y: the ground.
export function archedShelter(m, f, u0, u1, o, y, { r = 1.5, high = 1.6, tones = RUSTED, inside = of('render', 0x2c2723), pitch = 0.12, full = 0.8, seed = 1 } = {}) {
  const near = m.level > 2, n = near ? 14 : m.level > 1 ? 8 : 5, rows = near ? Math.round((u1 - u0) / pitch) : m.level > 1 ? 5 : 1, P = (a, k) => [o - Math.cos(a) * r * k, y - 0.15 + (high + 0.15) * Math.max(0, Math.sin(a)) ** full * k];
  for (let j = 0; j < rows; j++) { const a = u0 + ((u1 - u0) * j) / rows, b = u0 + ((u1 - u0) * (j + 1)) / rows, c = (a + b) / 2, look = tint(of('concrete', tones[Math.floor(chance(seed + Math.floor(j / 7) * 3.1) * tones.length)]), seed + j, near ? 0.25 : 0);
    for (let i = 0; i < n; i++) { const s = (i / n) * 3.1416, t = ((i + 1) / n) * 3.1416, w = (s + t) / 2, out = [0, -Math.cos(w), Math.sin(w)], p = P(s, 1), q = P(t, 1), v = P(s, 1.018), e = P(t, 1.018);
      if (near) { m.flat(f, [[a, ...p], [a, ...q], [c, ...e], [c, ...v]], [-0.8, out[1], out[2]], look); m.flat(f, [[c, ...v], [c, ...e], [b, ...q], [b, ...p]], [0.8, out[1], out[2]], look); } else m.flat(f, [[a, ...p], [a, ...q], [b, ...q], [b, ...p]], out, look); } }
  for (let i = 0; i < n; i++) { const s = (i / n) * 3.1416, t = ((i + 1) / n) * 3.1416, w = (s + t) / 2, p = P(s, 0.985), q = P(t, 0.985); m.flat(f, [[u0, ...p], [u0, ...q], [u1, ...q], [u1, ...p]], [0, Math.cos(w), -Math.sin(w)], inside); }
}

// A lodge's porch (Trinity Cottages, P698, P232): a closed porch whose gable wall stands up through its slates as a parapet under a moulded coping, a tall sash in it, and its door in one side. u: its middle; half: to its side walls; out: to its front; eave: where the slates end, at the side walls;
// top: its roof's ridge; peak, tip: [the gable's point, the height of its coping where it ends] and `span` how far from the middle that is; holes: the front's openings; door: { way, o0, o1, y0, y1, ...as `door` of the kit } in the wall on the side of more u (1) or less (-1).
export function lodgePorch(m, f, { u, half, out, foot, eave, top, peak, tip, span, holes = [], door, wall, cope = wall, foots, plinth, slates, gold = lichen({ ridge: 0.15, all: 0.05 }), seed = 1 }) {
  const near = m.level > 2, some = m.level > 0.5, g = turnedAt(f, 0, out, 0), fall = (peak - tip) / span, gy = (d) => peak - fall * d, W = half + 0.05, th = 0.24; // the front stands a little wider than the porch behind it
  m.wall(g, { u0: u - W, u1: u + W, y0: foot, top: [[u - W, gy(W)], [u, peak], [u + W, gy(W)]], look: wall, holes }); const b = g.back(0, 0); m.wall(b, { u0: -u - W, u1: -u + W, o: th, y0: eave - 0.35, top: [[-u - W, gy(W)], [-u, peak], [-u + W, gy(W)]], look: wall });
  for (const way of [1, -1]) {
    const { g: q, s } = side(f, u + way * half, way), at = (a, c) => ({ u0: Math.min(s * a, s * c), u1: Math.max(s * a, s * c) }), list = door && door.way === way ? [{ style: 'door', sill: false, deep: 0.12, ...door, ...at(door.o0, door.o1) }] : [];
    m.wall(q, { ...at(0, out - 0.02), y0: foot, top: [[at(0, out - 0.02).u0, eave], [at(0, out - 0.02).u1, eave]], look: wall, holes: list }); const c = side(f, u + way * W, way); m.wall(c.g, { u0: Math.min(c.s * (out - th), c.s * out), u1: Math.max(c.s * (out - th), c.s * out), y0: foot, top: [[-99, gy(W)], [99, gy(W)]].map(([e, y]) => [e < 0 ? Math.min(c.s * (out - th), c.s * out) : Math.max(c.s * (out - th), c.s * out), y]), look: wall });
    crossSlope(m, f, u, way, [0, top], [half + 0.12, eave - 0.06], 0, out - th + 0.02, { kind: slates, gold, seed: seed + way, lip: 0.09, trough: near, wide: 0.22, gauge: 0.16 });
    if (foots) { const P = [[0, out - 0.02, half], [out - th, out, W]]; for (const [p, r, e] of P) { const runs = list.length && p === 0 ? [[p, door.o0], [door.o1, r]] : [[p, r]]; if (some) for (const [x, y] of runs) if (y - x > 0.02) m.box(f, Math.min(u + way * e, u + way * (e + 0.012)), Math.max(u + way * e, u + way * (e + 0.012)), x, y, foot, plinth, foots); } }
    if (m.level > 1) m.pipe(q, s * (out - th - 0.1), 0, foot + 0.02, eave - 0.12, BLACK);
  }
  if (foots && some) m.box(f, u - W - 0.012, u + W + 0.012, out - 0.01, out + 0.014, foot, plinth, foots);
  if (m.level > 1) m.mesh.bar(f.at(u, 0, top + 0.03), f.at(u, out - th + 0.02, top + 0.03), 0.07, of('concrete', 0x5d5b57), 6);
  if (some) { gableCopings(m, g, { mid: u, half: span - 0.06, eave: gy(span - 0.06), top: peak, thick: 0.07, back: -th - 0.03, front: 0.04, look: cope, ends: false }); mouldedKneelers(m, g, { mid: u, half: W, y: tip + 0.1, out: span - W + 0.06, inn: 0.06, high: 0.34, cap: 0.1, back: -th - 0.03, front: 0.04, look: cope }); }
}

const BAY_ROOF = { ...PAINTS.navy, color: lin(0x8c8a86), door: 60 };
// A garden room leaning on a wall at o, its front pushed out in a canted bay under a small glazed gable (the pink house behind Porthcressa, P447): glass in a white frame over a low wall, a pale ribbed roof falling from `top` to `head`.
// u0..u1 and out: its plan; bay: [from, to, how much further out]; gable: [from, to, its point's height]; door: [from, to] in the bay; floor, sill, head: heights; wall: the low wall's finish; roof: the sheets'.
export function bayedConservatory(m, f, { u0, u1, o = 0, out, bay: [b0, b1, more], foot, floor, sill, head, top, gable: [g0, g1, peak], door, look = WHITE, wall = WALL, roof = BAY_ROOF }) {
  const e = o + out, c = more * 0.6, plan = [[u0, o], [u0, e], [b0, e], [b0 + c, e + more], [b1 - c, e + more], [b1, e], [u1, e], [u1, o]], fall = (top - head) / out, y = (v) => Math.max(head - 0.25, top - fall * (v - o)), fine = m.level > 1, low = head - fall * more * 0.35;
  const Y = (v) => (v <= e ? top - fall * (v - o) : head - ((head - low) * (v - e)) / more);
  for (let i = 1; i < plan.length; i++) {
    const [a, p] = plan[i - 1], [b, q] = plan[i], A = f.at(a, p, 0), B = f.at(b, q, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(b - a, q - p), front = i === 4, n = Math.max(1, Math.round(L / 0.75)), line = front ? [[0, low], [g0 - a, low], [(g0 + g1) / 2 - a, peak - 0.12], [g1 - a, low], [L, low]] : [[0, Y(p)], [L, Y(q)]], at = (k, l) => Array.from({ length: k - 1 }, (_, j) => (l * (j + 1)) / k);
    if (!front) { m.wall(g, { u0: 0, u1: L, y0: foot, top: [[0, sill], [L, sill]], look: wall }); glazing(m, g, 0, { u0: 0, u1: L, y0: sill, top: line, at: at(n, L), rails: [sill + (head - sill) * 0.68], look, w: 0.07, seed: 30 + i }); continue; }
    const [d0, d1] = door.map((v) => v - a); m.wall(g, { u0: 0, u1: L, y0: foot, top: [[0, floor], [L, floor]], look: wall }); m.wall(g, { u0: 0, u1: d0, y0: floor, top: [[0, sill], [d0, sill]], look: wall }); m.wall(g, { u0: d1, u1: L, y0: floor, top: [[d1, sill], [L, sill]], look: wall });
    glazing(m, g, 0, { u0: 0, u1: d0, y0: sill, top: [[0, low], [d0, low]], look, w: 0.07, seed: 37 }); glazing(m, g, 0, { u0: d1, u1: L, y0: sill, top: [[d1, low], [L, low]], look, w: 0.07, seed: 38 }); m.window(g, 0, { u0: d0, u1: d1, y0: floor, y1: low - 0.04, style: 'door', leaf: 'glazed', paint: look, frame: look, step: false, lock: 'left', plate: false, ajar: false });
    glazing(m, g, 0.01, { u0: g0 - a, u1: g1 - a, y0: low - 0.02, top: [[g0 - a, low + 0.03], [(g0 + g1) / 2 - a, peak], [g1 - a, low + 0.03]], at: [(g0 + g1) / 2 - a], look, w: 0.08, seed: 39 });
  }
  const over = 0.12, lay = (pts, n) => { m.flat(f, pts, n, { ...roof, whole: true }); m.flat(f, pts.map(([u, v, h]) => [u, v, h - 0.03]), n.map((k) => -k), look); }, h = 0.05, P = (u, v) => [u, v, Y(v) + h], mid = (g0 + g1) / 2, back = o + (top - peak) / fall, E = e + over;
  lay([[u0 - over, o, top + h], [u1 + over, o, top + h], [u1 + over, E, Y(E) + h], [u0 - over, E, Y(E) + h]], [0, fall, 1]); lay([P(b0, e), P(b1, e), [b1 - c, e + more + over, low + h], [b0 + c, e + more + over, low + h]], [0, 0.3, 1]);
  const F0 = e + more + over, V = (s) => { const g = s < 0 ? g0 : g1; lay([[mid, back, peak + h], [mid, F0, peak + h], [g, F0, low + h], [g, e + more * 0.2, low + 0.1 + h]], [s * (peak - low), 0, mid - g0]); }; V(-1); V(1); if (!fine) return;
  const bar = (p, q, r = 0.028) => m.mesh.bar(f.at(...p), f.at(...q), r, look, m.level > 2 ? 6 : 4); for (let i = 0, n = Math.round((u1 - u0) / 0.62); i <= n; i++) { const u = u0 - over + ((u1 - u0 + 2 * over) * i) / n; if (u > g0 + 0.1 && u < g1 - 0.1) { const t = back + ((E - back) * Math.abs(u - mid)) / (mid - g0); bar([u, o, top + h], [u, t, Y(t) + h]); } else bar([u, o, top + h], [u, E, Y(E) + h]); }
  for (const g of [g0, g1]) { bar([mid, F0, peak + h], [g, F0, low + h], 0.045); for (const t of [0.33, 0.66]) bar([mid + (g - mid) * 0, back + (F0 - back) * t, peak + h], [g, e + more * 0.2 + (F0 - e - more * 0.2) * t, low + h + 0.03]); } bar([mid, back, peak + h], [mid, F0, peak + h], 0.045); bar([u0 - over, E, Y(E)], [b0, E, Y(E)], 0.05); bar([b1, E, Y(E)], [u1 + over, E, Y(E)], 0.05); bar([b0 + c, F0, low], [b1 - c, F0, low], 0.05); bar([b0, e, Y(e)], [b0 + c, F0, low], 0.05); bar([b1, e, Y(e)], [b1 - c, F0, low], 0.05);
}

// A lean-to against the end wall of a house (the cottages behind Porthcressa, P453, P1121): the wall is at u, the lean-to runs `wide` out from it on its `way` side (-1: towards less u), from o0 (the back) to o1, its roof falling from `top` at the wall to `low`.
// holes: the openings of its front, in u from the house's own frame as far as the front is concerned; side: those of its long outer wall, in o; slates: settings of `slated`; cover: how the slope looks from further off; edge: its boards.
export function steppedLean(m, f, { u, way, wide, o0, o1, top, low, foot, look, slates, cover, edge = BLACK, holes = [], side: outer = [], over = 0.14 }) {
  const e = u + way * wide, k = (top - low) / wide, y = (v) => top - k * Math.abs(v - u), [a, b] = [Math.min(u, e), Math.max(u, e)], line = [[a, y(a) - 0.05], [b, y(b) - 0.05]], { g, s } = side(f, e, way), tip = e + way * over, lie = (v, o, h) => [v, o, y(v) + h];
  m.wall(f, { u0: a, u1: b, o: o1, y0: foot, top: line, look, holes }); m.wall(f.back(0, o0), { u0: -b, u1: -a, y0: foot, top: [[-b, line[1][1]], [-a, line[0][1]]], look });
  const [p, q] = [s * o0, s * o1].sort((i, j) => i - j); m.wall(g, { u0: p, u1: q, y0: foot, top: [[p, low - 0.05], [q, low - 0.05]], look, holes: outer.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })) });
  const { g: G, s: t } = side(f, u, way), [i, j] = [t * (o0 - 0.1), t * (o1 + over)].sort((v, w) => v - w), near = m.level > 2; if (near) slated(m, G, { left: () => i, right: () => j, top: [0.0, top + 0.03], foot: [wide + over, y(tip) + 0.03], ...slates });
  m.flat(f, [lie(u, o1 + over, 0), lie(tip, o1 + over, 0), lie(tip, o0 - 0.1, 0), lie(u, o0 - 0.1, 0)], [way * k, 0, 1], { ...cover, whole: true });
  for (const [o, n] of [[o1 + over, 1], [o0 - 0.1, -1]]) m.flat(f, [lie(u, o, -0.14), lie(tip, o, -0.14), lie(tip, o, 0.03), lie(u, o, 0.03)], [0, n, 0], edge); m.flat(f, [lie(tip, o0 - 0.1, -0.14), lie(tip, o1 + over, -0.14), lie(tip, o1 + over, 0.03), lie(tip, o0 - 0.1, 0.03)], [way, 0, 0], edge);
}

// A stone porch with a low arched top under a thin hood of slates that follows it and stands out all round (Newman House, P1627, P1628): u0..u1, `out` from the wall, its top from `spring` at the sides up `rise` to the middle.
// walls: { front, left, right }, each what `laidWall` takes, holes in u, o and o; over: how far the hood stands out; slab: what it is made of.
export function bowedPorch(m, f, { u0, u1, out, foot, spring, rise, walls, over = 0.14, thick = 0.07, slab = of('slate', 0x565247), seed = 1 }) {
  const n = m.level > 2 ? 10 : m.level > 1 ? 6 : 3, W = u1 - u0, c = (u0 + u1) / 2, r = (W * W) / 8 / rise + rise / 2, y = (u) => spring + rise - r + Math.sqrt(Math.max(0, r * r - (u - c) ** 2)), at = (a, b) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
  laidWall(m, f, { u0, u1, o: out, y0: foot, top: at(u0, u1).map((u) => [u, y(u)]) }, walls.front, 1, seed);
  for (const [u, way, w] of [[u0, -1, walls.left], [u1, 1, walls.right]]) { const { g, s } = side(f, u, way), [a, b] = [0, s * out].sort((p, q) => p - q); laidWall(m, g, { u0: a, u1: b, y0: foot, top: [[a, spring], [b, spring]] }, w ?? walls.front, s, seed + way); }
  const us = at(u0 - over, u1 + over), e = out + over; for (let i = 0; i < n; i++) { const [a, b] = [us[i], us[i + 1]], [p, q] = [y(a), y(b)], h = m.level > 2 ? thick * (0.8 + 0.5 * chance(seed + i * 3.3)) : thick, k = (p - q) / (b - a);
    m.flat(f, [[a, 0, p + h], [b, 0, q + h], [b, e, q + h], [a, e, p + h]], [k, 0, 1], slab); m.flat(f, [[a, 0, p], [b, 0, q], [b, e, q], [a, e, p]], [-k, 0, -1], slab); m.flat(f, [[a, e, p], [b, e, q], [b, e, q + h], [a, e, p + h]], [0, 1, 0], slab); }
  for (const [u, s] of [[u0 - over, -1], [u1 + over, 1]]) m.flat(f, [[u, 0, y(u)], [u, e, y(u)], [u, e, y(u) + thick], [u, 0, y(u) + thick]], [s, 0, 0], slab);
}

// Two boards leaning together over a door, slates on them, on two wall brackets: no posts, no walls (the White House on the Garrison, P1571). u: its middle; half: how far it reaches to each side, out: from the wall; eave, peak: heights.
export function apexHood(m, f, { u, half, out = 0.6, eave, peak, cover = SLATES, look = WHITE, thick = 0.07 }) {
  const k = (peak - eave) / half; for (const s of [-1, 1]) {
    const e = u + s * half; m.flat(f, [[u, 0, peak], [u, out, peak], [e, out, eave], [e, 0, eave]], [s * k, 0, 1], cover); m.flat(f, [[u, 0, peak - thick], [u, out, peak - thick], [e, out, eave - thick], [e, 0, eave - thick]], [-s * k, 0, -1], look);
    m.flat(f, [[u, out + 0.01, peak - thick * 2], [e, out + 0.01, eave - thick * 2], [e, out + 0.01, eave + 0.02], [u, out + 0.01, peak + 0.02]], [0, 1, 0], look); m.flat(f, [[e, 0, eave - thick * 2], [e, out, eave - thick * 2], [e, out, eave + 0.01], [e, 0, eave + 0.01]], [s, 0, 0], look);
    if (m.level > 1) { const b = e - s * 0.14; m.box(f, b - 0.035, b + 0.035, 0, 0.06, eave - 0.6, eave - 0.02, look, { under: true }); m.mesh.bar(f.at(b, 0.05, eave - 0.52), f.at(b, out - 0.1, eave - 0.03), 0.03, look, 5); } }
}

// A flat-roofed porch of squared stone with its door round the side (Porthloo Terrace, P700): a tall sash in front on a stone sill under a stone head, a dark moulded course, and a thin white roof edge over it.
// u0..u1: its walls; out: how far it stands out; foot; top: where the moulding begins (it is 0.2 deep, the white edge included); window: the sash in front; door: { way (1 on the right), o0, o1, y0, y1, light }, light: where the panes over the door begin; lay(f, wall, seed): builds the walls.
export function cornicePorch(m, f, { u0, u1, out, foot, top, window: w, door: d, lay, mould, head, white = PAINTS.white, lead = of('concrete', 0x8d9396) }) {
  const B = (a, b, c, e, p, q, l) => m.box(f, a, b, c, e, p, q, l, { under: true }), fine = m.level > 1;
  lay(f, { u0, u1, o: out, y0: foot, top: [[u0, top], [u1, top]], holes: [w] }, 3); if (m.level > 0.5) { B(w.u0 - 0.2, w.u1 + 0.2, out - 0.05, out + 0.09, w.y0 - 0.2, w.y0, head); B(w.u0 - 0.22, w.u1 + 0.22, out - 0.05, out + 0.016, w.y1, top, head); }
  for (const way of [-1, 1]) {
    const { g, s } = side(f, way > 0 ? u1 : u0, way), a = Math.min(0, s * out), b = Math.max(0, s * out), here = way === d.way, hole = { u0: Math.min(s * d.o0, s * d.o1), u1: Math.max(s * d.o0, s * d.o1), y0: d.y0, y1: d.y1 };
    lay(g, { u0: a, u1: b, y0: foot, top: [[a, top], [b, top]], holes: here && m.level >= 1 ? [{ ...hole, style: null, deep: 0.3, sill: false }] : [] }, 5 + way); if (!here) continue;
    if (m.level < 1) { m.window(g, 0.02, { ...hole, style: 'door', leaf: 'glazed', paint: white }); continue; }
    const D = -0.24, sash = (y0, y1, grid, frame = 0.05) => m.window(g, D, { u0: hole.u0, u1: hole.u1, y0, y1, style: { split: [], grid }, make: 'casement', paint: white, frame, ajar: false, sill: false });
    sash(d.light, d.y1, [3, 1]); m.box(g, hole.u0, hole.u1, D, D + 0.05, d.light - 0.1, d.light, white, { under: true }); sash(d.y0 + 0.72, d.light - 0.1, [3, 4], 0.1); m.box(g, hole.u0, hole.u1, D - 0.03, D + 0.01, d.y0, d.y0 + 0.72, white); if (fine) m.box(g, hole.u0 + 0.16, hole.u1 - 0.16, D, D + 0.025, d.y0 + 0.16, d.y0 + 0.6, white, { under: true });
    m.box(g, hole.u0 - 0.1, hole.u1 + 0.1, -0.3, 0.25, d.y0 - 0.25, d.y0, head);
  }
  const ring = (g, y0, y1, l) => B(u0 - g, u1 + g, 0, out + g, y0, y1, l); if (fine) ring(0.04, top - 0.01, top + 0.07, mould); if (fine) { ring(0.1, top + 0.06, top + 0.25, mould); ring(0.15, top + 0.25, top + 0.32, white); } else ring(0.12, top - 0.05, top + 0.33, mould); m.flat(f, [[u0 - 0.13, 0, top + 0.37], [u1 + 0.13, 0, top + 0.37], [u1 + 0.13, out + 0.13, top + 0.325], [u0 - 0.13, out + 0.13, top + 0.325]], [0, 0, 1], lead); if (fine) B(u0 - 0.1, u1 + 0.1, 0, 0.05, top + 0.3, top + 0.44, white);
}

// A long old glasshouse of white timber on a low wall: a ridge with a slope of long panes either side, upright panes below, a rail half way down each slope, glazed ends with a door in one (beside Juliet's Garden, P635, P1655). u0..u1 its length, o0 (behind) .. o1 its width; foot, sill, eave, ridge: heights; mid: where its ridge runs; pane: how wide a pane.
export function glasshouse(m, f, { u0, u1, o0, o1, mid = (o0 + o1) / 2, foot, sill, eave, ridge: top, pane = 0.62, paint = PAINTS.white, glass = gloss(0x8fa39b, 'varnish'), base = of('render', 0xa39a8b), seed = 1 }) {
  const near = m.level > 1, bar = (a, b, r = 0.032) => m.mesh.bar(f.at(...a), f.at(...b), r, paint, 4), pale = (k) => ({ ...glass, color: glass.color.map((v) => v * (0.62 + 0.6 * chance(seed + k * 3.7))) }), n = Math.round((u1 - u0) / pane), step = near ? 1 : n;
  for (const [o, s] of [[o1, 1], [o0, -1]]) {
    m.flat(f, [[u0, o, foot], [u1, o, foot], [u1, o, sill], [u0, o, sill]], [0, s, 0], base); const rise = [0, (s * (top - eave)) / Math.hypot(top - eave, o - mid), Math.abs(o - mid) / Math.hypot(top - eave, o - mid)];
    for (let i = 0; i < n; i += step) { const a = u0 + ((u1 - u0) * i) / n, b = u0 + ((u1 - u0) * (i + step)) / n, c = (o + mid) / 2, y = (eave + top) / 2; m.flat(f, [[a, o, sill], [b, o, sill], [b, o, eave], [a, o, eave]], [0, s, 0], pale(i)); if (!near) { m.flat(f, [[a, o, eave], [b, o, eave], [b, mid, top], [a, mid, top]], rise, glass); continue; } m.flat(f, [[a, o, eave], [b, o, eave], [b, c, y], [a, c, y]], rise, pale(i + s * 7)); m.flat(f, [[a, c, y], [b, c, y], [b, mid, top], [a, mid, top]], rise, pale(i + s * 19)); }
    if (near) for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; bar([u, o, eave], [u, mid, top]); bar([u, o, sill], [u, o, eave]); } for (const [q, y, r] of [[o, eave, 0.045], [o, sill, 0.04], [(o + mid) / 2, (eave + top) / 2 + 0.01, 0.03]]) if (near || r > 0.03) bar([u0, q, y], [u1, q, y], r);
  }
  bar([u0, mid, top + 0.03], [u1, mid, top + 0.03], 0.05);
  for (const [u, s] of [[u0, -1], [u1, 1]]) { m.flat(f, [[u, o0, foot], [u, o1, foot], [u, o1, sill], [u, o0, sill]], [s, 0, 0], base); m.flat(f, [[u, o0, sill], [u, o1, sill], [u, o1, eave], [u, mid, top], [u, o0, eave]], [s, 0, 0], glass); if (!near) continue; const k = Math.round((o1 - o0) / 0.7); for (let i = 0; i <= k; i++) { const o = o0 + ((o1 - o0) * i) / k, y = o < mid ? eave + ((top - eave) * (o - o0)) / (mid - o0) : eave + ((top - eave) * (o1 - o)) / (o1 - mid); bar([u, o, s > 0 && Math.abs(o - mid) < 0.5 ? foot : sill], [u, o, y]); } for (const o of [o0, o1]) bar([u, o, eave], [u, mid, top], 0.04); bar([u, o0, eave], [u, o1, eave], 0.035); }
}

const ARCH_WHITE = gloss(0xe6e7e4), ARCH_SHEEN = [0xb9c6c8, 0xa7b8ba, 0x8fa8a8, 0xc8d0d2], ARCH_KERB = of('boards', 0x9a8466);
// A low glasshouse of white bars bent into a faceted arch, on kerbs of timber, clear enough to look right through (Tresco Abbey's nursery, P89). It runs along u from u0 to u1, half wide to either side of o; y: the ground; sill, high: heights over it; bays: panes along its length; milky: how many of the panes catch the light and hide what is behind.
export function archedGlass(m, f, { u0, u1, o, half = 2.4, y, sill = 0.35, high = 2.6, bays = 12, milky = 0.12, paint = ARCH_WHITE, sheen = ARCH_SHEEN, kerb = ARCH_KERB, r = 0.03, seed = 1 }) {
  const side = [[1, sill], [1, 0.52 * high], [0.74, 0.8 * high], [0.3, 0.97 * high]], P = [...side.map(([a, h]) => [o + a * half, y + h]), ...side.slice().reverse().map(([a, h]) => [o - a * half, y + h])], near = m.level > 2, fine = m.level > 1, n = fine ? (near ? bays : Math.ceil(bays / 2)) : 1, at = (i) => u0 + ((u1 - u0) * i) / n, bar = (a, b, w = r) => m.mesh.bar(f.at(...a), f.at(...b), w, paint, near ? 5 : 3);
  for (const s of [-1, 1]) m.box(f, u0, u1, o + s * half - 0.07, o + s * half + 0.07, y - 0.4, y + sill, kerb, { back: true }); for (const u of [u0, u1]) m.box(f, u - 0.05, u + 0.05, o - half, o + half, y - 0.4, y + sill, kerb, { back: true });
  for (let j = 1; j < P.length; j++) { const [a, p] = P[j - 1], [b, q] = P[j], l = Math.hypot(a - b, q - p), N = [0, (q - p) / l, (a - b) / l]; for (let i = 0; i < n; i++) { const k = seed + i * 3.7 + j * 11.3; if (fine && chance(k) > milky) continue; const C = [[at(i), a, p], [at(i + 1), a, p], [at(i + 1), b, q], [at(i), b, q]], look = { ...gloss(sheen[Math.floor(chance(k + 1) * sheen.length)], 'varnish'), whole: true }; m.flat(f, C, N, look); if (fine) m.flat(f, C, N.map((v) => -v), look); } }
  if (!fine) { for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(f, P.map(([a, h]) => [u, a, h]), [s, 0, 0], gloss(sheen[1], 'varnish')); return; }
  for (let i = 0; i <= n; i++) for (let j = 1; j < P.length; j++) bar([at(i), ...P[j - 1]], [at(i), ...P[j]], i % n ? r : r * 1.5); P.forEach(([a, h], j) => bar([u0, a, h], [u1, a, h], j === 1 || j === P.length - 2 ? r * 1.3 : r));
  for (const u of [u0, u1]) { for (const h of [0.52 * high, 0.8 * high]) { const w = h < 0.6 * high ? 1 : 0.74; bar([u, o - half * w, y + h], [u, o + half * w, y + h]); } for (const a of [-0.3, 0.3]) bar([u, o + a * half, y + sill], [u, o + a * half, y + 0.97 * high]); for (const a of [-0.74, 0.74]) bar([u, o + a * half, y + sill], [u, o + a * half, y + 0.8 * high]); }
}

const NETTING = of('render', 0x1c5044);
// A nursery tunnel of green netting stretched over hoops (Tresco Abbey, P89), along u from u0 to u1, half wide to either side of o, high over the ground y (one height, or [at u0, at u1] where it runs up a slope); hoops: how many; open: [at u0, at u1], an end one can walk in at, with earth and dark inside.
export function nettingTunnel(m, f, { u0, u1, o, half = 2.7, y, high = 2.4, hoops = 9, net = NETTING, hoop = of('render', 0x3b7766), open = [false, false], seed = 1 }) {
  const [ya, yb] = Array.isArray(y) ? y : [y, y], g = (u) => ya + ((yb - ya) * (u - u0)) / (u1 - u0), n = m.level > 2 ? 14 : m.level > 1 ? 9 : 5, P = Array.from({ length: n + 1 }, (_, i) => { const t = (Math.PI * i) / n; return [o + half * Math.cos(t), high * Math.sin(t) ** 0.8]; }), k = m.level > 1 ? hoops - 1 : 1, S = (u, [p, h]) => [u, p, g(u) + h];
  for (let i = 0; i < k; i++) { const a = u0 + ((u1 - u0) * i) / k, b = u0 + ((u1 - u0) * (i + 1)) / k, c = (a + b) / 2, dip = m.level > 2 ? 0.985 : 1, D = ([p, h]) => [o + (p - o) * dip, h * dip]; for (let j = 1; j <= n; j++) { const t = (Math.PI * (j - 0.5)) / n, N = [0, Math.cos(t), Math.sin(t)], v = 0.9 + 0.2 * chance(seed + i * 5.1 + j * 0.9), look = { ...net, color: net.color.map((q) => q * v) }; for (const [p, q, e, d] of dip < 1 ? [[a, c, 0, 1], [c, b, 1, 0]] : [[a, b, 0, 0]]) { const A = (u, w, x) => S(u, x ? D(P[w]) : P[w]), F = [A(p, j - 1, e), A(q, j - 1, d), A(q, j, d), A(p, j, e)]; m.flat(f, F, N, look); if (open[0] || open[1]) m.flat(f, F, N.map((w) => -w), { ...look, color: look.color.map((w) => w * 0.6) }); } } }
  [[u0, -1, open[0]], [u1, 1, open[1]]].forEach(([u, s, way]) => { m.flat(f, P.map((p) => S(u + (way ? -s * Math.min(3.5, (u1 - u0) / 3) : 0), p)), [s, 0, 0], way ? { ...net, color: net.color.map((q) => q * 0.35) } : net); }); if (open[0] || open[1]) m.flat(f, [[u0, o - half, ya + 0.05], [u1, o - half, yb + 0.05], [u1, o + half, yb + 0.05], [u0, o + half, ya + 0.05]], [0, 0, 1], POLY_EARTH);
  if (m.level > 1) for (let i = 0; i <= k; i++) { const u = u0 + ((u1 - u0) * i) / k; for (let j = 1; j <= n; j++) m.mesh.bar(f.at(u, P[j - 1][0], g(u) + P[j - 1][1] + 0.012), f.at(u, P[j][0], g(u) + P[j][1] + 0.012), 0.022, hoop, 4); }
}

const CAGE_NET = of('render', 0x3f6f6a), CAGE_POLE = of('boards', 0xa39c8e);
// A fruit cage in a kitchen garden: posts in rows, pale poles across their heads and round the sides, green-blue netting over them that has gone from some of the strips (below the farmhouse at Great Porth, P94). Its plan from u0 to u1, o0 to o1; land: (u, o) => the ground; top: how high its poles lie, one height for all; bays: strips across o, each running along u; rows: posts along u; bare: the strips with no net left; sides: netting down the sides too; net, pole: looks.
export function fruitCage(m, f, { u0, u1, o0, o1, land, top, bays = 8, rows = 4, bare = [], sides = true, net = CAGE_NET, pole = CAGE_POLE, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, O = (i) => o0 + ((o1 - o0) * i) / bays, U = (j) => u0 + ((u1 - u0) * j) / rows, bar = (a, b, r, look = pole) => m.mesh.bar(f.at(...a), f.at(...b), r, { ...look, whole: true }, near ? 5 : 3), shade = (k) => ({ ...net, color: net.color.map((v) => v * (0.8 + 0.4 * chance(seed + k))) });
  const r = near ? 0.025 : fine ? 0.04 : 0.06, every = fine ? 1 : 2;
  for (let i = 0; i <= bays; i += every) { bar([u0, O(i), top], [u1, O(i), top], r); for (let j = 0; j <= rows; j += every) if (i === 0 || i === bays || (fine && i % 2 === 0)) bar([U(j), O(i), land(U(j), O(i)) - 0.2], [U(j), O(i), top], r * 1.15); }
  for (const j of [0, rows]) bar([U(j), o0, top], [U(j), o1, top], r); if (fine) for (const o of [o0, o1]) bar([u0, o, (land(u0, o) + top) / 2], [u1, o, (land(u1, o) + top) / 2], r * 0.8);
  // the net: threads close to, narrow bands from the middle distance, half the strip's width from afar
  const pitch = near ? 0.16 : fine ? 0.34 : (o1 - o0) / bays, w = near ? 0.032 : fine ? 0.15 : pitch * 0.45, strip = (a, b, look) => { m.flat(f, [a[0], a[1], b[1], b[0]], [0, 0, 1], look); m.flat(f, [a[0], a[1], b[1], b[0]], [0, 0, -1], look); };
  for (let i = 0; i < bays; i++) { if (bare.includes(i)) continue; const n = Math.max(1, Math.round((O(i + 1) - O(i)) / pitch)); for (let k = 0; k < n; k++) { const o = O(i) + ((O(i + 1) - O(i)) * (k + 0.5)) / n, y = top - 0.06 * Math.sin((Math.PI * (k + 0.5)) / n); strip([[u0, o - w / 2, y], [u0, o + w / 2, y]], [[u1, o - w / 2, y], [u1, o + w / 2, y]], shade(i * 7 + k)); }
    if (near) for (let u = u0 + 0.08; u < u1; u += pitch) strip([[u - w / 2, O(i), top], [u + w / 2, O(i), top]], [[u - w / 2, O(i + 1), top - 0.02], [u + w / 2, O(i + 1), top - 0.02]], shade(i + u)); }
  if (!sides) return; for (const [fixed, along] of [[o0, 'u'], [o1, 'u'], [u0, 'o'], [u1, 'o']]) { const [a, b] = along === 'u' ? [u0, u1] : [o0, o1], P = (t, y) => (along === 'u' ? [t, fixed, y] : [fixed, t, y]), g = (t) => (along === 'u' ? land(t, fixed) : land(fixed, t)) + 0.05, N = along === 'u' ? [0, 1, 0] : [1, 0, 0], n = Math.max(1, Math.round((b - a) / pitch));
    for (let k = 0; k < n; k++) { const t = a + ((b - a) * (k + 0.5)) / n, ring = [P(t - w / 2, g(t)), P(t + w / 2, g(t)), P(t + w / 2, top), P(t - w / 2, top)]; for (const s of [1, -1]) m.flat(f, ring, N.map((v) => v * s), shade(k * 1.7 + fixed)); } }
}

const POLYTHENE = gloss(0xeef1f3, 'white', 150), POLY_TIMBER = of('boards', 0x8d8271), POLY_STEEL = gloss(0xa9adae, 'grey'), POLY_EARTH = of('render', 0x4a4032);
// A polytunnel of milky white polythene over steel hoops (the flower farm on Bryher, P94), along u from u0 to u1, half wide to either side of o; y: the ground, one height or [at u0, at u1] where it runs downhill; high: over the ground; hoops: how many, the film sinking a little between each two. ends: [at u0, at u1], 'open' for a wide doorway in a timber frame, looked into, or 'shut' for one with its door closed; door: [its half width, its height]; film: the polythene; beds: rows of plants inside behind an open end, as leaf colours in hex; skirt: how far up clear film or net runs along its feet, where what grows inside shows green, as a share of the height (a garden's above Great Porth, P94), and clear: its look; patch: [u, u], a length whose film is newer and bluer. tone: (how many bays along, as 2.5, how high as a share, whether on the side of less o, which bay) => the film's colour there as [r, g, b] in linear light, for old clear film through which one half sees what is inside; ribs: the look of hoops that show through it as pale lines, from afar too (the tunnels at Longstone, P85).
export function polytunnel(m, f, { u0, u1, o, half = 2.5, y, high = 2.5, hoops, ends = ['open', 'shut'], door: [dw, dh] = [half * 0.46, high * 0.78], film = POLYTHENE, wood = POLY_TIMBER, steel = POLY_STEEL, beds = [0x53683a, 0x617544], skirt = 0, clear = of('render', 0x869a92), patch = null, tone = null, ribs = null, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, [ya, yb] = Array.isArray(y) ? y : [y, y], g = (u) => ya + ((yb - ya) * (u - u0)) / (u1 - u0), n = near ? 16 : fine ? 10 : 6, bays = Math.max(1, fine || (ribs && m.level > 0.5) ? (hoops ?? Math.round((u1 - u0) / 1.8) + 1) - 1 : 1), arch = (p) => high * Math.max(0, 1 - ((p - o) / half) ** 2) ** 0.4;
  const P = Array.from({ length: n + 1 }, (_, i) => { const t = (Math.PI * i) / n; return [o + half * Math.cos(t), high * Math.sin(t) ** 0.8]; }), at = (i) => u0 + ((u1 - u0) * i) / bays, shade = (look, v) => ({ ...look, color: look.color.map((q) => q * v) }), within = shade(film, 0.62);
  for (let i = 0; i < bays; i++) { const a = at(i), b = at(i + 1), c = (a + b) / 2, dip = near ? 0.982 : 1, D = ([p, h]) => [o + (p - o) * dip, h * dip];
    for (let j = 1; j <= n; j++) { const [A, B] = [P[j - 1], P[j]], l = Math.hypot(A[0] - B[0], B[1] - A[1]), N = [0, (B[1] - A[1]) / l, (A[0] - B[0]) / l], own = (A[1] + B[1]) / 2 < skirt * high ? shade(clear, 0.8 + 0.3 * chance(seed + i * 2.3 + j)) : patch && c > patch[0] && c < patch[1] ? { ...film, color: film.color.map((v, k) => v * [0.91, 0.96, 1][k]) } : film, look = tone ? { ...film, whole: true, color: (w) => { const u = (w[0] - f.x) * f.t[0] + (w[2] - f.z) * f.t[1]; return tone(((u - u0) * bays) / (u1 - u0), (w[1] - g(u)) / high, B[0] < o, i); } } : shade(own, 0.95 + 0.06 * chance(seed + i * 5.1)); for (const [p, q, e, h] of near ? [[a, c, 0, 1], [c, b, 1, 0]] : [[a, b, 0, 0]]) { const X = (w, x) => (x ? D(P[w]) : P[w]), V = (u, [v, t]) => [u, v, g(u) + t], C = [V(p, X(j - 1, e)), V(q, X(j - 1, h)), V(q, X(j, h)), V(p, X(j, e))]; m.flat(f, C, N, look); if (fine && ends.includes('open')) m.flat(f, C.map(([u, v, t]) => [u, o + (v - o) * 0.985, t - 0.02]), N.map((v) => -v), within); } } }
  for (const [k, u, s] of [[0, u0, -1], [1, u1, 1]]) { const Y = g(u), open = ends[k] === 'open', ring = (test) => P.filter(([p]) => test(p)).map(([p, h]) => [u, p, Y + h]), skin = (C) => { if (C.length < 3) return; m.flat(f, C, [s, 0, 0], film); if (fine) m.flat(f, C.map(([v, p, h]) => [v - s * 0.03, p, h]), [-s, 0, 0], within); };
    if (!fine) { m.flat(f, P.map(([p, h]) => [u, p, Y + h]), [s, 0, 0], film); if (open) m.flat(f, [[u + s * 0.03, o - dw, Y], [u + s * 0.03, o + dw, Y], [u + s * 0.03, o + dw, Y + dh], [u + s * 0.03, o - dw, Y + dh]], [s, 0, 0], POLY_EARTH); continue; }
    skin([[u, o + dw, Y], ...ring((p) => p > o + dw + 0.02), [u, o + dw, Y + arch(o + dw)]]); skin([[u, o - dw, Y + arch(o - dw)], ...ring((p) => p < o - dw - 0.02), [u, o - dw, Y]]); skin([[u, o + dw, Y + dh], [u, o + dw, Y + arch(o + dw)], ...ring((p) => Math.abs(p - o) < dw - 0.02), [u, o - dw, Y + arch(o - dw)], [u, o - dw, Y + dh]]);
    const stud = (p, q, h0, h1, t = 0.05) => m.box(f, u - t, u + t, p, q, Y + h0, Y + h1, wood, { back: true, under: true }); for (const w of [-1, 1]) { stud(o + w * dw - 0.045, o + w * dw + 0.045, -0.1, arch(o + dw) - 0.02); } stud(o - dw, o + dw, dh - 0.045, dh + 0.045); for (const w of [-1, 1]) { const a = o + w * dw, b = o + w * half * 0.97; stud(Math.min(a, b), Math.max(a, b), 0.02, 0.16, 0.035); }
    if (!open) { const mid = Y + dh * 0.45; for (const w of [-1, 1]) { const p = o + (w < 0 ? -dw + 0.05 : 0.015), q = o + (w < 0 ? -0.015 : dw - 0.05), v = u + s * 0.02; m.flat(f, [[v, p, Y + 0.05], [v, q, Y + 0.05], [v, q, Y + dh - 0.05], [v, p, Y + dh - 0.05]], [s, 0, 0], film); m.flat(f, [[v - s * 0.05, p, Y + 0.05], [v - s * 0.05, q, Y + 0.05], [v - s * 0.05, q, Y + dh - 0.05], [v - s * 0.05, p, Y + dh - 0.05]], [-s, 0, 0], within); for (const [a, b, c, d] of [[p, q, Y + 0.05, Y + 0.13], [p, q, Y + dh - 0.13, Y + dh - 0.05], [p, q, mid - 0.04, mid + 0.04], [p, p + 0.07, Y + 0.05, Y + dh - 0.05], [q - 0.07, q, Y + 0.05, Y + dh - 0.05]]) m.box(f, v - 0.025, v + 0.025, a, b, c, d, wood, { back: true, under: true }); } } }
  if (ribs && m.level > 0.5) for (let i = 0; i <= bays; i++) for (let j = 1; j <= n; j++) m.mesh.bar(f.at(at(i), P[j - 1][0], g(at(i)) + P[j - 1][1] + 0.02), f.at(at(i), P[j][0], g(at(i)) + P[j][1] + 0.02), fine ? 0.035 : 0.06, { ...ribs, whole: true }, fine ? 4 : 3);
  if (!fine) return; // below: the hoops, the board along each foot, and what is seen through an open end
  for (let i = 0; i <= bays; i++) { const u = at(i), end = i === 0 || i === bays; if (!near && !end) continue; for (let j = 1; j <= n; j++) m.mesh.bar(f.at(u, P[j - 1][0], g(u) + P[j - 1][1] + (end ? 0.012 : -0.012)), f.at(u, P[j][0], g(u) + P[j][1] + (end ? 0.012 : -0.012)), end ? 0.03 : 0.022, end ? shade(film, 0.9) : steel, 4); }
  for (const w of [-1, 1]) { const p = o + w * half; for (let i = 0; i < bays; i++) m.flat(f, [[at(i), p + w * 0.03, g(at(i)) - 0.15], [at(i + 1), p + w * 0.03, g(at(i + 1)) - 0.15], [at(i + 1), p + w * 0.03, g(at(i + 1)) + 0.14], [at(i), p + w * 0.03, g(at(i)) + 0.14]], [0, w, 0], wood); }
  m.flat(f, [[u0, o - half, ya + 0.05], [u1, o - half, yb + 0.05], [u1, o + half, yb + 0.05], [u0, o + half, ya + 0.05]], [0, 0, 1], POLY_EARTH);
  if (near && beds.length && ends.includes('open')) for (const w of [-1, 1]) for (let u = u0 + 0.9, i = 0; u < u1 - 0.8; u += 0.95, i++) { const q = f.at(u, o + w * half * 0.5, g(u)); leafMound(m, [q[0], q[2], q[1]], half * 0.2, 0.5 + 0.35 * chance(seed + i * 2.3 + w), { many: 90, looks: beds.map((h) => of('render', h)), seed: Math.round(seed * 31 + i * 7 + w + 2) }); }
}

// Rows of low garden frames laid side by side on a slope, white glass in white bars, here and there a light without its glass (Tresco Abbey, P89). from, to: [o, y] of the upper and lower edge; rows: lights down the slope; wide: how wide one is; bare: places [a, b] in u where most have lost their whitewash.
export function gardenFrames(m, f, { u0, u1, from: [o0, y0], to: [o1, y1], foot, rows = 4, wide = 1.1, bare = [], paint = ARCH_WHITE, glass = gloss(0xe3e8ea, 'varnish'), clear = gloss(0x3b4a48, 'varnish'), seed = 1 }) {
  const n = Math.round((u1 - u0) / wide), y = (o) => y0 + ((y1 - y0) * (o - o0)) / (o1 - o0), d = Math.hypot(o1 - o0, y0 - y1), N = [0, (y0 - y1) / d, (o1 - o0) / d]; m.flat(f, [[u0, o1, foot], [u1, o1, foot], [u1, o1, y1], [u0, o1, y1]], [0, 1, 0], paint); for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(f, [[u, o0, foot], [u, o1, foot], [u, o1, y1], [u, o0, y0]], [s, 0, 0], paint);
  if (m.level < 2) { m.flat(f, [[u0, o1, y1], [u1, o1, y1], [u1, o0, y0], [u0, o0, y0]], N, glass); return; }
  for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) { const a = u0 + ((u1 - u0) * i) / n, b = a + (u1 - u0) / n, p = o0 + ((o1 - o0) * j) / rows, q = p + (o1 - o0) / rows, c = (a + b) / 2, k = seed + i * 7.1 + j * 3.3, open = bare.some(([s, e]) => c > s && c < e) && chance(k) < 0.72; m.flat(f, [[a, q, y(q)], [b, q, y(q)], [b, p, y(p)], [a, p, y(p)]], N, open ? clear : { ...glass, color: glass.color.map((v) => v * (0.88 + 0.16 * chance(k + 1))) }); }
  const bar = (a, b, r) => m.mesh.bar(f.at(...a), f.at(...b), r, paint, m.level > 2 ? 4 : 3); for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; bar([u, o0, y0 + 0.02], [u, o1, y1 + 0.02], 0.04); } for (let j = 0; j <= rows; j++) { const o = o0 + ((o1 - o0) * j) / rows; bar([u0, o, y(o) + 0.02], [u1, o, y(o) + 0.02], 0.035); }
}

// A glasshouse set against the sun: one long slope of glass from a ridge near its back wall down to a row of upright lights and boards (Tresco Abbey, P89). back, ridge, front: [o, y] of the back wall's head, the ridge and the eave; foot; pane: how wide; rows: panes down the slope; ends: looks of the two end walls.
export function sunGlasshouse(m, f, { u0, u1, back: [ob, yb], ridge: [om, ym], front: [of1, yf], foot, pane = 1, rows = 5, paint = ARCH_WHITE, glass = gloss(0x8b8ca2, 'varnish'), dark = gloss(0x6d7274, 'varnish'), ends = [ARCH_WHITE, ARCH_WHITE], seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, n = fine ? Math.round((u1 - u0) / pane) : 1, k = fine ? rows : 1, at = (i) => u0 + ((u1 - u0) * i) / n, L = Math.hypot(of1 - om, ym - yf), N = [0, (ym - yf) / L, (of1 - om) / L], S = (t) => [om + (of1 - om) * t, ym + (yf - ym) * t], bar = (a, b, r) => m.mesh.bar(f.at(...a), f.at(...b), r, paint, near ? 5 : 3);
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) m.flat(f, [[at(i), ...S((j + 1) / k)], [at(i + 1), ...S((j + 1) / k)], [at(i + 1), ...S(j / k)], [at(i), ...S(j / k)]], N, { ...glass, color: glass.color.map((v) => v * (fine ? 0.82 + 0.36 * chance(seed + i * 3.1 + j * 7.7) : 1)) });
  m.flat(f, [[u0, om, ym], [u1, om, ym], [u1, ob, yb], [u0, ob, yb]], [0, -(ym - yb), om - ob], paint); m.wall(f.back(0, 0), { u0: -u1, u1: -u0, o: -ob, y0: foot, top: [[-u1, yb], [-u0, yb]], look: paint }); m.wall(f, { u0, u1, o: of1, y0: foot, top: [[u0, yf], [u1, yf]], look: paint });
  for (const [u, s, look] of [[u0, -1, ends[0]], [u1, 1, ends[1]]]) m.flat(f, [[u, ob, foot], [u, of1, foot], [u, of1, yf], [u, om, ym], [u, ob, yb]], [s, 0, 0], look); if (!fine) return;
  for (let i = 0; i <= n; i++) bar([at(i), om, ym + 0.02], [at(i), of1, yf + 0.02], i % n ? 0.04 : 0.06); for (let j = 0; j <= k; j++) { const [o, y] = S(j / k); bar([u0, o, y + 0.03], [u1, o, y + 0.03], j % k ? 0.03 : 0.06); }
  const lights = Math.round((u1 - u0) / 0.42), w = (u1 - u0) / lights, h = yf - foot; for (let i = 0; i < lights; i++) m.flat(f, [[u0 + (i + 0.3) * w, of1 + 0.012, foot + h * 0.3], [u0 + (i + 0.72) * w, of1 + 0.012, foot + h * 0.3], [u0 + (i + 0.72) * w, of1 + 0.012, yf - 0.16], [u0 + (i + 0.3) * w, of1 + 0.012, yf - 0.16]], [0, 1, 0], { ...dark, color: dark.color.map((v) => v * (0.7 + 0.9 * chance(seed + i * 2.3))) }); m.box(f, u0, u1, of1, of1 + 0.05, foot + h * 0.24, foot + h * 0.3, paint, { under: true }); m.box(f, u0 - 0.04, u1 + 0.04, of1, of1 + 0.07, yf - 0.14, yf, paint, { under: true, back: true });
}

// A gabled garden room all of glass in a thin white frame, end on to the house and looked right through close to (Plains, P1681, P1660): its ridge runs out from the wall at `mid`, `half` wide to each side, its glass gable at `out`.
// foot; sill: the top of its low wall; eave; top: its ridge; posts: where the bars of its gable stand, as u; bays: how many panes along each side; spout: its gutters. clear: its glass from further off, pale, as one sees the wall behind it. The glass and bars of its roof are drawn from above only, as no one sees it from below.
export function gabledGlass(m, f, { mid, half, out, foot, sill, eave, top, posts = [], bays = 7, look = WHITE, wall = WALL, glass = gloss(0x9fb0b4, 'varnish'), spout = BLACK, clear = gloss(0xa3a894, 'varnish'), seed = 5 }) {
  const a = mid - half, b = mid + half, near = m.level > 2, k = (top - eave) / half, roof = (u) => top - Math.abs(u - mid) * k, bar = (p, q, r = 0.024, l = look) => m.mesh.bar(f.at(...p), f.at(...q), r, l, 4), sides = [[f.across(a, 0, -1), 0, out], [f.across(b, 0, 1), -out, 0]], over = 0.09;
  m.wall(f, { u0: a, u1: b, o: out, y0: foot, top: [[a, sill], [b, sill]], look: wall }); for (const [g, p, q] of sides) m.wall(g, { u0: p, u1: q, y0: foot, top: [[p, sill], [q, sill]], look: wall });
  for (const s of [-1, 1]) m.flat(f, [[mid, 0, top], [mid, out + over, top], [mid + s * (half + 0.06), out + over, eave - 0.06 * k], [mid + s * (half + 0.06), 0, eave - 0.06 * k]], [s * k, 0, 1], glass);
  if (!near) { glazing(m, f, out, { u0: a, u1: b, y0: sill, top: [[a, eave], [mid, top], [b, eave]], at: m.level > 1 ? posts : [], look, bare: true, seed, glass: clear }); for (const [g, p, q] of sides) glazing(m, g, 0, { u0: p, u1: q, y0: sill, top: [[p, eave], [q, eave]], at: m.level > 1 ? Array.from({ length: bays - 1 }, (_, i) => p + ((q - p) * (i + 1)) / bays) : [], look, bare: true, seed: seed + 1, glass: clear }); }
  else {
    const B = (g, p, q, c, d, y0, y1) => block(m, g, p, q, c, d, y0, y1, look, { c: 0.006, back: true }); B(f, a - 0.02, b + 0.02, out - 0.08, out + 0.04, sill - 0.05, sill + 0.03); for (const u of posts) bar([u, out - 0.02, sill], [u, out - 0.02, roof(u) - 0.02], Math.abs(u - mid) < 0.1 ? 0.034 : 0.022); for (const u of [a + 0.05, b - 0.05]) B(f, u - 0.05, u + 0.05, out - 0.1, out + 0.005, sill, eave + 0.02);
    for (const [g, p, q] of sides) { B(g, p, q, -0.08, 0.03, sill - 0.05, sill + 0.03); B(g, p, q, -0.06, 0.01, eave - 0.07, eave); for (let i = 1; i < bays; i++) { const u = p + ((q - p) * i) / bays; B(g, u - 0.025, u + 0.025, -0.05, 0.005, sill, eave - 0.05); } }
  }
  if (m.level > 1) { // bars up the roof, its ridge, white boards up the gable, black gutters that turn down at the front corners
    for (const s of [-1, 1]) { const e = mid + s * (half + 0.05), y = eave - 0.05 * k + 0.02; for (let i = 0; i < bays; i++) { const o = (out * i) / bays + 0.03; m.flat(f, [[mid, o - 0.03, top + 0.025], [mid, o + 0.03, top + 0.025], [e, o + 0.03, y + 0.012], [e, o - 0.03, y + 0.012]], [s * k, 0, 1], look); } const n = [[mid, top], [e + s * 0.03, y - 0.04]]; for (const [o, w] of [[out + over, 1], [out + over - 0.05, -1]]) m.flat(f, [[n[0][0], o, n[0][1] + 0.04], [n[1][0], o, n[1][1] + 0.04], [n[1][0], o, n[1][1] - 0.07], [n[0][0], o, n[0][1] - 0.09]], [0, w, 0], look); m.flat(f, [[mid, out + over + 0.001, top + 0.042], [e, out + over + 0.001, y + 0.042 - 0.04], [e, out + over - 0.06, y + 0.042 - 0.04], [mid, out + over - 0.06, top + 0.042]], [s * k, 0, 1], look);
      const g = s * 0.07; bar([e + g, 0, eave - 0.06], [e + g, out + over, eave - 0.06], 0.045, spout); bar([e + g * 0.4, out - 0.02, eave - 0.08], [e + g * 0.4, out - 0.02, foot], 0.032, spout); }
    bar([mid, 0, top + 0.035], [mid, out + over, top + 0.035], 0.04);
  }
}

// A door half of glass, looked right through like `clearLights` (the garden room on the west of Bryher, P38): panes between thin bars over one sunk panel with a letter slot, a handle at its left or, with `hand` 1, its right. u0..u1, y0..y1: the leaf with its frame; sill: where the glass begins; across, up: how many panes.
export function clearDoor(m, f, o, { u0, u1, y0, y1, sill, across = 2, up = 4, paint = WHITE, hand = -1, slot = true }) {
  const B = (a, b, c, d, p = -0.045, q = 0.005) => (m.level > 2 ? block(m, f, a, b, o + p, o + q, c, d, paint, { c: 0.005, back: true }) : m.box(f, a, b, o + p, o + q, c, d, paint, { back: true, under: true })), e = 0.05, a = u0 + e + 0.09, b = u1 - e - 0.09, t = y1 - e - 0.1;
  if (m.level < 2) { m.wall(f, { u0, u1, o, y0, top: [[u0, y1], [u1, y1]], look: paint }); return; }
  B(u0, u0 + e, y0, y1, -0.07, 0.015); B(u1 - e, u1, y0, y1, -0.07, 0.015); B(u0 + e, u1 - e, y1 - e, y1, -0.07, 0.015); B(u0 + e, a, y0, y1 - e); B(b, u1 - e, y0, y1 - e); B(a, b, t, y1 - e); B(a, b, sill - 0.1, sill); B(a, b, y0, y0 + 0.14); B(a, b, y0 + 0.14, sill - 0.1, -0.035, -0.008);
  for (let i = 1; i < across; i++) { const u = a + ((b - a) * i) / across; B(u - 0.012, u + 0.012, sill, t, -0.03, 0); } for (let j = 1; j < up; j++) { const y = sill + ((t - sill) * j) / up; B(a, b, y - 0.012, y + 0.012, -0.03, 0); }
  if (m.level < 3) return; const DIM = of('render', 0x2a2826), u = (hand < 0 ? u0 + e : u1 - e) - hand * 0.045; m.box(f, u - 0.012, u + 0.012, o + 0.005, o + 0.05, sill + 0.06, sill + 0.17, DIM, { under: true }); if (slot) m.box(f, (a + b) / 2 - 0.12, (a + b) / 2 + 0.12, o - 0.008, o + 0.012, sill - 0.17, sill - 0.12, DIM, { under: true });
}

const SLAB_LEAD = of('concrete', 0x6f6e71), SLAB_EDGE = of('concrete', 0x857f7a);
// A long canopy over the doors of a terrace: a thin slab that rises a little to the wall, its foot boarded flat (the pink terrace on the Strand, P131, P597). out: how far it stands from the wall at o = 0; low, top: heights of its foot and of its front edge; wall: where it meets the wall; ends: [left, right], whether it ends there or the next house carries it on.
export function slabCanopy(m, f, { u0, u1, out, low, top, wall = top + 0.2, look = SLAB_LEAD, edge = SLAB_EDGE, ends = [true, true] }) {
  const W = (l) => ({ ...l, whole: true }); m.flat(f, [[u0, 0, wall], [u1, 0, wall], [u1, out, top], [u0, out, top]], [0, 0.1, 1], W(look)); m.flat(f, [[u0, 0, low], [u1, 0, low], [u1, out, low], [u0, out, low]], [0, 0, -1], W(edge)); m.flat(f, [[u0, out, low], [u1, out, low], [u1, out, top], [u0, out, top]], [0, 1, 0], W(edge));
  if (m.level > 1) m.box(f, u0, u1, out - 0.02, out + 0.03, top - 0.05, top + 0.015, look, { under: true }); ends.forEach((e, i) => { if (e) m.flat(f, [[i ? u1 : u0, 0, low], [i ? u1 : u0, out, low], [i ? u1 : u0, out, top], [i ? u1 : u0, 0, wall]], [i ? 1 : -1, 0, 0], W(edge)); });
}
// A closed porch that two neighbours share under a canopy: a blind front of stone, and a door in each side, one for either house (the pink terrace on the Strand, P124, P597). u0, u1, out: its plan against the wall at o = 0; foot, head: heights of its walls; floor: what its doors stand on; stone: (frame, wall) => lays the front; side: what its sides are rendered in; doors: [left, right], each what a hole takes beside its place ({ leaf, paint, pane ... }), or null; at: [from, to], the doors' place out from the wall; high: their height.
export function sharedPorch(m, f, { u0, u1, out, foot, floor = foot, head, stone, side: look, doors, at: [a, b], high = 2.05 }) {
  stone(f, { u0, u1, o: out, y0: foot, top: [[u0, head], [u1, head]] });
  doors.forEach((door, i) => { const s = i ? 1 : -1, g = f.across(i ? u1 : u0, 0, s), run = s > 0 ? [-out, 0] : [0, out], hole = s > 0 ? [-b, -a] : [a, b]; m.wall(g, { u0: run[0], u1: run[1], y0: foot, top: [[run[0], head], [run[1], head]], look, holes: door ? [{ u0: hole[0], u1: hole[1], y0: floor + 0.08, y1: floor + 0.08 + high, style: 'door', sill: false, deep: 0.07, step: false, ...door }] : [] }); });
}

const BOARDED_LARCH = [0xb08a68, 0xa67f5e, 0xbd9878, 0x9a7455];
// The porch under the end of a gabled roof that runs on past the house's wall (Racket Town, P1282): boards under both slopes, a truss of sawn timber standing free in it (rafters, a tie beam with bolts, a king post), and broad boards up the gable's edge. mid, half: of the roof as it is seen from in front, out to its eaves; top: the roof's own line at the ridge; pitch: its fall a metre; o0: the wall; o1: the gable's edge; truss: { o, tie: the height of its tie beam's lower edge, king: where its post stands, in u }; drop: how far the boarding hangs below the roof's line; high: the edge boards; tones: of the boarding; wood: of truss and edge boards (hex); bracket: an iron strap at the top.
export function boardedGable(m, f, { mid, half, top, pitch, o0, o1, truss, drop = 0.24, high = 0.3, tones = BOARDED_LARCH, wood = [0xb89a7c, 0xae8f70, 0xc4a88b, 0xa68868], bracket = true, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, k = Math.hypot(1, pitch), y = (u) => top - pitch * Math.abs(u - mid), look = (i, way) => timber(f, wood[i % wood.length], way, i);
  for (const s of [-1, 1]) {
    const n = near ? Math.round((half * k) / 0.14) : 1, w = half / n; for (let i = 0; i < n; i++) { const a = mid + s * (i * w + (near ? 0.003 : 0)), b = mid + s * ((i + 1) * w - (near ? 0.003 : 0)), t = tones[Math.floor(chance(seed + i * 3.7 + s) * tones.length)]; m.flat(f, [[a, o0, y(a) - drop], [b, o0, y(b) - drop], [b, o1, y(b) - drop], [a, o1, y(a) - drop]], [0, 0, -1], { ...timber(f, t, 'o', i * 0.3), whole: true }); }
    if (near) m.flat(f, [[mid, o0, top - drop + 0.02], [mid + s * half, o0, y(mid + half) - drop + 0.02], [mid + s * half, o1, y(mid + half) - drop + 0.02], [mid, o1, top - drop + 0.02]], [0, 0, -1], of('boards', 0x3c2c20));
    const e = mid + s * half, band = (p, q, hi, lo, l) => { m.flat(f, [[mid, q, top - hi], [e, q, y(e) - hi], [e, q, y(e) - lo], [mid, q, top - lo]], [0, 1, 0], l); m.flat(f, [[mid, p, top - lo], [e, p, y(e) - lo], [e, q, y(e) - lo], [mid, q, top - lo]], [0, 0, -1], l); m.flat(f, [[mid, p, top - hi], [e, p, y(e) - hi], [e, p, y(e) - lo], [mid, p, top - lo]], [0, -1, 0], l); m.flat(f, [[e, p, y(e) - hi], [e, q, y(e) - hi], [e, q, y(e) - lo], [e, p, y(e) - lo]], [s, 0, 0], l); };
    band(o1 - 0.03, o1 + 0.012, 0.03, 0.03 + high, { ...look(s + 2, 'u'), whole: true }); if (fine) band(o1 + 0.01, o1 + 0.03, 0.0, 0.07, look(s + 4, 'u')); if (fine) band(truss.o - 0.06, truss.o + 0.06, drop, drop + 0.24, look(s + 3, 'u'));
  }
  if (!fine) { const h = (top - drop - truss.tie - 0.22) / pitch; m.flat(f, [[mid - h, truss.o, truss.tie], [mid + h, truss.o, truss.tie], [mid + h, truss.o, truss.tie + 0.26], [mid - h, truss.o, truss.tie + 0.26]], [0, 1, 0], look(1, 'u')); return; }
  const h = (top - drop - 0.16 - truss.tie - 0.11) / pitch, t = truss.o; post(m, f, mid - h, mid + h, t - 0.055, t + 0.065, truss.tie, truss.tie + 0.22, wood[1], 'u'); post(m, f, truss.king - 0.06, truss.king + 0.06, t - 0.05, t + 0.05, truss.tie + 0.22, top - drop - 0.2, wood[2], 'y');
  const steel = gloss(0xb9babb, 'grey'), bolt = (u, v) => m.mesh.bar(f.at(u, t + 0.06, v), f.at(u, t + 0.085, v), 0.02, steel, near ? 8 : 4); for (const [u, v] of [[mid + h - 0.3, truss.tie + 0.14], [mid + h - 0.12, truss.tie + 0.06], [mid - h + 0.3, truss.tie + 0.14], [mid - h + 0.12, truss.tie + 0.06], [truss.king, truss.tie + 0.08]]) bolt(u, v);
  if (bracket) m.box(f, mid - 0.025, mid + 0.025, o1, o1 + 0.045, top - 0.28, top - 0.02, gloss(0x24262a, 'black'), { under: true });
}

// A rail of planed timber along a deck with a saltire in every bay (Blockhouse Cottages, P1223): a broad flat board on square posts, and between each two posts a pair of thinner bars crossed. posts: [u, o] of each, in order; y: the deck; high: to the rail's top; tones: its wood.
export function crossRail(m, f, posts, y, { high = 1.05, tones = [0x9a6a52, 0x8d5f49, 0xa87760], post: w = 0.11 } = {}) {
  const h = w / 2, near = m.level > 2; for (let i = 0; i < posts.length; i++) {
    const [u, o] = posts[i]; if (m.level > 0.5) m.box(f, u - h, u + h, o - h, o + h, y - 0.02, y + high - 0.04, timber(f, tones[i % 3], 'y', i), { back: true }); if (!i) continue;
    const [p, q] = posts[i - 1], A = f.at(p, q, 0), B = f.at(u, o, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(u - p, o - q), R = timber(g, tones[(i + 1) % 3], 'u', i * 3); m.box(g, -h, L + h, -h - 0.015, h + 0.015, y + high - (m.level > 1 ? 0.045 : 0.16), y + high, { ...R, whole: true }, { under: true, back: true }); if (m.level < 1) continue;
    for (const [s, a, b] of [[1, y + 0.06, y + high - 0.06], [-1, y + high - 0.06, y + 0.06]]) { const d = 0.02 * s; if (near) m.mesh.bar(g.at(h, d, a), g.at(L - h, d, b), 0.026, timber(g, tones[(i + s + 3) % 3], 'u', i + s), 4); else for (const k of [1, -1]) m.flat(g, [[h, d, a - 0.03], [L - h, d, b - 0.03], [L - h, d, b + 0.03], [h, d, a + 0.03]], [0, k, 0], R); }
  }
}

const GLASS_EDGE = gloss(0x8fb9b4), CLAMP = gloss(0xa9adaf, 'grey');
// Sheets of glass standing free round a roof terrace, without posts or a rail (Blockhouse Cottages, P1324): only their edges and the steel clamps at their feet can be drawn. line: [u, o, foot, top] at each corner or joint; wide: about how long a sheet is.
export function freeGlass(m, f, line, { wide = 1.3 } = {}) {
  if (m.level < 2) return; for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], [g, L] = [new Frame(...xz(f, a[0], a[1]), xz(f, b[0], b[1])[0] - xz(f, a[0], a[1])[0], xz(f, b[0], b[1])[1] - xz(f, a[0], a[1])[1]), Math.hypot(b[0] - a[0], b[1] - a[1])], n = Math.max(1, Math.round(L / wide)), at = (t, k) => a[k] + (b[k] - a[k]) * t;
    for (let j = 0; j < n; j++) { const s = j / n + 0.012 / L, t = (j + 1) / n - 0.012 / L, P = [[s, 2], [t, 2], [t, 3], [s, 3]].map(([q, k]) => g.at(q * L, 0, at(q, k))); for (let k = 0; k < 4; k++) m.mesh.bar(P[k], P[(k + 1) % 4], k === 2 ? 0.009 : 0.006, GLASS_EDGE, 4); if (m.level > 2) for (const q of [0.22, 0.78]) { const v = s + (t - s) * q; m.box(g, v * L - 0.03, v * L + 0.03, -0.022, 0.022, at(v, 2) - 0.05, at(v, 2) + 0.05, CLAMP, { back: true }); } }
  }
}

const CAST_SLAB = of('concrete', 0x8d8678), GALVANISED_BALCONY = gloss(0x8b9296, 'grey', 150), WIRED_SHEET = of('concrete', 0x929a9a);
// A balcony of the 1960s: a cast slab built out from the wall at o from u0 to u1, its top at y, with a rail of flat steel round its three open sides. infill: 'bars', 'sheets' (ribbed grey sheets behind the rail) or 'boards' (painted solid, as some tenants do; `side` is then the look of its two ends). (The flats over the museum, P1568.)
export function slabBalcony(m, f, { u0, u1, o = 0, out = 0.5, y, high = 0.95, deep = 0.2, infill = 'bars', slab = CAST_SLAB, steel = GALVANISED_BALCONY, sheet = WIRED_SHEET, side = sheet }) {
  const some = m.level > 0.5, fine = m.level > 1, e = o + out, top = y + high; m.box(f, u0, u1, o, e, y - (some ? deep : 0.3), y, slab, { under: true });
  const solid = infill !== 'bars', g0 = y + (solid ? 0.04 : 0.1); if (!some) { const pale = { ...(solid ? sheet : steel), whole: true }; m.box(f, u0 + 0.02, u1 - 0.02, o, e - 0.02, y - 0.02, top, solid ? pale : { ...pale, color: pale.color.map((v) => v * 0.5 + 0.12) }); return; }
  const r = fine ? 0.02 : 0.035, B = (a, b, p, q, c, d, look) => m.box(f, a, b, p, q, c, d, look, { under: true, back: true }), bar = infill === 'bars' ? 0.115 : 0.9;
  for (const [a, b, p, q] of [[u0, u1, e - 2 * r, e], [u0, u0 + 2 * r, o, e], [u1 - 2 * r, u1, o, e]]) { B(a, b, p, q, top - 0.03, top, steel); if (fine) B(a, b, p + 0.012, q - 0.012, y + 0.07, y + 0.1, steel); }
  if (solid) { B(u0 + 0.01, u1 - 0.01, e - 0.05, e - 0.012, g0, top - 0.07, sheet); for (const [a, b] of [[u0 + 0.008, u0 + 0.03], [u1 - 0.03, u1 - 0.008]]) B(a, b, o, e - 0.05, g0, top - 0.07, side); }
  const along = (L) => { const n = Math.max(1, Math.round(L / (m.level > 2 ? bar : Math.max(bar, fine ? 0.2 : 0.3)))); return Array.from({ length: n + 1 }, (_, i) => i / n); }, t = fine ? 0.008 : 0.014, up = (u, p, k) => B(u - t * k, u + t * k, p - t * k, p + t * k, y, top - 0.03, steel);
  if (!fine && !solid) for (const k of [1, -1]) m.flat(f, [[u0, e - r, g0], [u1, e - r, g0], [u1, e - r, top], [u0, e - r, top]], [0, k, 0], { ...steel, whole: true, color: steel.color.map((v) => v * 0.45 + 0.17) }); // from some way off one pale sheet
  const W = u1 - u0 - 2 * r; if (infill !== 'boards') for (const k of along(W)) up(u0 + r + W * k, e - r, solid || k === 0 || k === 1 ? 2 : 1); if (!solid) for (const k of along(out).slice(0, -1)) for (const u of [u0 + r, u1 - r]) up(u, o + 0.02 + (out - r - 0.02) * k, 1);
  if (infill === 'sheets' && m.level > 2) for (let i = 1, n = Math.round(W / 0.09); i < n; i++) { const u = u0 + r + (W * i) / n; m.box(f, u - 0.012, u + 0.012, e - 0.014, e - 0.004, g0, top - 0.07, sheet); }
}

// A row of square posts of green oak going grey that carry a long roof over a terrace (the Island Hall, St Agnes): each stands clear of the floor on a short steel pin, and a deep beam runs along their heads. at: the u of each; o: their middle; floor; head: the beam's top; u0, u1: its ends; brace: the numbers of those with a brace up to the beam, and which way, as [number, 1 or -1]; size: of a post.
export function pinnedPosts(m, f, { at, o, floor, head, u0, u1, brace = [], size = 0.24, deep = 0.22, tones = [0x84786a, 0x776c60, 0x8d8172], beam = 0x5f5143, pin = 0.14 }) {
  const h = size / 2, B = { back: true, under: true }, low = head - deep; m.box(f, u0, u1, o - 0.1, o + 0.1, low, head, timber(f, beam, 'u', 3), B); if (m.level < 1) { for (const u of at) m.box(f, u - h, u + h, o - h, o + h, floor, low, timber(f, tones[0], 'y', u), B); return; }
  at.forEach((u, i) => { m.box(f, u - h, u + h, o - h, o + h, floor + (m.level > 2 ? pin : 0), low, timber(f, tones[i % tones.length], 'y', u), B); if (m.level > 2) m.mesh.bar(f.at(u, o, floor - 0.02), f.at(u, o, floor + pin + 0.03), 0.022, gloss(0x4b4f52, 'grey', 130), 8); });
  for (const [i, s] of brace) { const u = at[i] + s * h * 0.6, l = 0.62, p = [[u, low - l], [u, low - l + 0.17], [u + s * l, low + 0.01], [u + s * (l - 0.17), low + 0.01]].map(([a, y]) => [a, y]), q = [p[0], p[3], p[2], p[1]]; for (const d of [1, -1]) m.flat(f, q.map(([a, y]) => [a, o + d * 0.05, y]), [0, d, 0], timber(f, tones[1], 'y', 2)); for (const [a, b, n] of [[q[0], q[1], [s, 0, -1]], [q[3], q[2], [-s, 0, 1]]]) m.flat(f, [[a[0], o - 0.05, a[1]], [b[0], o - 0.05, b[1]], [b[0], o + 0.05, b[1]], [a[0], o + 0.05, a[1]]], n, timber(f, tones[1], 'y', 2)); }
}

const GABLE_GLASS = gloss(0xaebbb4, 'varnish');
const BANK_GLASS = [0x8d9da3, 0x87979d, 0x93a2a6, 0x829299].map((h) => gloss(h, 'varnish')), BANK_DARK = gloss(0x39464a, 'varnish'), BANK_FELT = of('concrete', 0xa3988a);
// A glasshouse built into a bank: one long slope of glass in white boards to the sun, its back a short blind slope down to the ground behind, and under its eave a strip of small upright lights on a stone wall (below Higher Town, St Martin's, P784, P224, P337). It runs along u from u0 to u1.
// ridge, front, back: [o, y] of its ridge, its eave and the foot of the blind slope; strip: [o, y], where the upright lights stand and how high their sill is; foot, rear: the ground before and behind it; stone(g, wall) lays the walls; cover: the blind slope's look; bays: how many strips of glass; slat: how wide a board between two is;
// vents: [from, to] in u of the flaps that stand open under the ridge; posts: where the strip has a broad post; pale: [from, to] of lights painted over; ends: [left, right], whether that gable is glazed.
export function bankGlasshouse(m, f, { u0, u1, ridge: [om, ym], front: [of1, yf], back: [ob, yb], strip: [os, ys], foot, rear, stone, cover = BANK_FELT, bays = 28, slat = 0.11, vents = [], posts = [], pale = [], ends = [true, true], paint = ARCH_WHITE, glass = BANK_GLASS, dark = BANK_DARK, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, L = Math.hypot(of1 - om, ym - yf), N = [0, (ym - yf) / L, (of1 - om) / L], P = (u, t, h = 0) => [u, om + (of1 - om) * t + N[1] * h, ym + (yf - ym) * t + N[2] * h], step = (u1 - u0) / bays, W = { ...paint, whole: true };
  const board = (a, b, s, t, h = 0.035) => { m.flat(f, [P(a, t, h), P(b, t, h), P(b, s, h), P(a, s, h)], N, W); if (near) { m.flat(f, [P(a, t), P(a, t, h), P(a, s, h), P(a, s)], [-1, 0, 0], paint); m.flat(f, [P(b, t), P(b, t, h), P(b, s, h), P(b, s)], [1, 0, 0], paint); m.flat(f, [P(a, t), P(b, t), P(b, t, h), P(a, t, h)], [0, 1, -0.6], paint); } };
  // the glass, in panes of slightly different tone that lap down the slope
  const look = (k) => glass[Math.floor(chance(seed + k) * glass.length)], rows = near ? 6 : 1, n = fine ? bays : 1, mixed = { ...glass[0], color: glass[0].color.map((v, i) => v * 0.55 + paint.color[i] * 0.45) };
  for (let i = 0; i < n; i++) for (let j = 0; j < (fine ? rows : 1); j++) { const a = u0 + ((u1 - u0) * i) / n, b = u0 + ((u1 - u0) * (i + 1)) / n; m.flat(f, [P(a, (j + 1) / rows), P(b, (j + 1) / rows), P(b, j / rows), P(a, j / rows)], N, fine ? look(i * 3.1 + j * 7.7) : mixed); }
  if (fine) for (let i = 1; i < bays; i++) board(u0 + i * step - slat / 2, u0 + i * step + slat / 2, 0, 1); board(u0 - 0.06, u0 + 0.12, 0, 1.02, 0.05); board(u1 - 0.12, u1 + 0.06, 0, 1.02, 0.05); board(u0, u1, 0, 0.28 / L, 0.045); board(u0, u1, 1 - 0.17 / L, 1.02, 0.045);
  // flaps hinged under the ridge, open at their foot over a dark slot
  for (const [a, b] of vents) { const t = 0.72 / L, lift = 0.24, Q = (u, s, h) => P(u, 0.3 / L + s * t, h); if (!fine) continue; m.flat(f, [Q(a, 1, 0.05), Q(b, 1, 0.05), Q(b, 0, 0.05), Q(a, 0, 0.05)], N, dark); const flap = (p, q, s, e, l, h = 0) => m.flat(f, [Q(p, e, 0.06 + lift * e + h), Q(q, e, 0.06 + lift * e + h), Q(q, s, 0.06 + lift * s + h), Q(p, s, 0.06 + lift * s + h)], N, l); flap(a, b, 0, 1, look(a)); flap(a, b, 0, 0.12, W, 0.006); flap(a, b, 0.85, 1, W, 0.006); for (const u of [a, (a + b) / 2 - 0.04, b - 0.08]) flap(u, u + 0.08, 0, 1, W, 0.01); m.flat(f, [Q(a, 1, 0.06 + lift - 0.05), Q(b, 1, 0.06 + lift - 0.05), Q(b, 1, 0.07 + lift), Q(a, 1, 0.07 + lift)], [0, 1, -0.5], W); m.flat(f, [Q(a, 1, 0.05), Q(b, 1, 0.05), Q(b, 1, lift), Q(a, 1, lift)], [0, 1, -0.5], dark); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [Q(u, 0, 0.05), Q(u, 1, 0.05), Q(u, 1, 0.06 + lift)], [s, 0, 0], dark); }
  // the strip of lights and the wall they stand on
  const head = yf - 0.05; stone(f, { u0, u1, o: os, y0: foot, top: [[u0, ys], [u1, ys]] }); m.flat(f, [[u0, os - 0.05, ys], [u1, os - 0.05, ys], [u1, os - 0.05, head], [u0, os - 0.05, head]], [0, 1, 0], dark);
  const box = (a, b, p, q, c, d, l = W) => m.box(f, a, b, p, q, c, d, l, { under: true, back: near }); box(u0 - 0.03, u1 + 0.03, os - 0.06, os + 0.06, ys - 0.05, ys + 0.03); box(u0, u1, os - 0.06, os + 0.02, head - 0.05, head + 0.04); m.flat(f, [[u0, os - 0.06, head], [u1, os - 0.06, head], [u1, of1, yf - 0.02], [u0, of1, yf - 0.02]], [0, 0.2, -1], W);
  if (fine) { for (let i = 0; i <= bays; i++) { const u = u0 + i * step, w = i % bays && !posts.some((p) => Math.abs(p - u) < step * 0.5) ? 0.032 : 0.08; box(Math.max(u0, u - w), Math.min(u1, u + w), os - 0.05, os, ys + 0.03, head - 0.05); } for (const [a, b] of pale) m.flat(f, [[a, os - 0.03, ys + 0.03], [b, os - 0.03, ys + 0.03], [b, os - 0.03, head - 0.05], [a, os - 0.03, head - 0.05]], [0, 1, 0], paint); }
  // the two gables: stone to the sill, glass between white bars up to the slope, and stone again behind the ridge
  const y = (o) => (o > om ? ym + ((yf - ym) * (o - om)) / (of1 - om) : ym + ((yb - ym) * (o - om)) / (ob - om)) - 0.05;
  for (const [i, [u, s]] of [[u0, -1], [u1, 1]].entries()) { const g = f.across(u, 0, s), k = s > 0 ? -1 : 1, wall = (a, b, top) => stone(g, { u0: Math.min(k * a, k * b), u1: Math.max(k * a, k * b), o: 0, y0: foot, top: top.map(([o, h]) => [k * o, h]).sort((p, q) => p[0] - q[0]) }); if (!ends[i]) { wall(ob, os, [[ob, y(ob)], [om, y(om)], [os, y(os)]]); continue; }
    wall(ob, om, [[ob, y(ob)], [om, y(om)]]); wall(om, os, [[om, ys], [os, ys]]); m.flat(f, [[u - s * 0.05, om, ys], [u - s * 0.05, os, ys], [u - s * 0.05, os, y(os)], [u - s * 0.05, om, y(om)]], [s, 0, 0], fine ? GABLE_GLASS : mixed);
    const bar = (o, p, c, d) => { m.flat(f, [[u, o, c], [u, p, c], [u, p, d(p)], [u, o, d(o)]], [s, 0, 0], W); if (near) for (const [e, w] of [[o, -1], [p, 1]]) m.flat(f, [[u, e, c], [u - s * 0.05, e, c], [u - s * 0.05, e, d(e)], [u, e, d(e)]], [0, w, 0], paint); }; if (!fine) continue;
    const many = Math.round((os - om) / 0.6); for (let j = 0; j <= many; j++) { const o = om + ((os - om) * j) / many, w = j % many ? 0.03 : 0.07; bar(Math.max(om, o - w), Math.min(os, o + w), ys, y); } bar(om, os, ys, () => ys + 0.08); m.flat(f, [[u + s * 0.005, om, y(om) - 0.14], [u + s * 0.005, os, y(os) - 0.14], [u + s * 0.005, os, y(os)], [u + s * 0.005, om, y(om)]], [s, 0, 0], W); }
  // behind: the blind slope and the low wall it comes down to
  m.flat(f, [[u0 - 0.08, om, ym + 0.02], [u1 + 0.08, om, ym + 0.02], [u1 + 0.08, ob - 0.12, yb - 0.01], [u0 - 0.08, ob - 0.12, yb - 0.01]], [0, yb - ym, om - ob], cover); m.flat(f, [[u0 - 0.08, ob - 0.12, yb - 0.13], [u1 + 0.08, ob - 0.12, yb - 0.13], [u1 + 0.08, ob - 0.12, yb - 0.01], [u0 - 0.08, ob - 0.12, yb - 0.01]], [0, -1, 0], W); if (fine) for (let i = 1; i < 9; i++) { const u = u0 + ((u1 - u0) * i) / 9; m.flat(f, [[u - 0.05, om, ym + 0.032], [u + 0.05, om, ym + 0.032], [u + 0.05, ob - 0.12, yb + 0.002], [u - 0.05, ob - 0.12, yb + 0.002]], [0, yb - ym, om - ob], { ...cover, color: cover.color.map((v) => v * 0.86) }); }
  stone(f.back(0, 0), { u0: -u1, u1: -u0, o: -ob, y0: rear, top: [[-u1, yb - 0.05], [-u0, yb - 0.05]] });
}

const HUT_BOARDS = [0x83716a, 0x92827b, 0x74645e, 0x9c8c85, 0x7f716b, 0xaa9b92, 0x6c5d57], HUT_POST = [0xa29a8b, 0x938a7c, 0xaea697], HUT_EDGE = of('boards', 0x6a6156), HUT_SHEET = of('sheet', 0x807870), HUT_DIM = of('boards', 0x4b3f39);
// A hut open along its front, under two slopes of wavy sheets: square timber posts on a concrete floor, the boards between them cut to a flat arch, upright boards up both gables and down the back, each gable open below an arch of its own at the front half (by the tennis court below Higher Town, St Martin's, P800).
// u0, u1: the gables; front, ridge, back: [o, y] of the eaves and the ridge; wall: [front, back], where posts and boards stand; floor, foot: the concrete's top and the ground; posts: middles of the front's posts in u; open: how far in from the front each gable is open, in o; arch: [at the posts, at the crown], heights of the arched edge; cover: the sheets; over: how far they run past the gables; wide: a board's width.
export function postedHut(m, f, { u0, u1, front: [oa, ya], ridge: [om, ym], back: [ob, yb], wall: [wf, wb], floor, foot, posts, open, arch: [spring, crown], cover = HUT_SHEET, tones = HUT_BOARDS, wood = HUT_POST, edge = HUT_EDGE, over = 0.24, wide = 0.13, post: thick = 0.13, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, y = (o) => (o > om ? ym + ((ya - ym) * (o - om)) / (oa - om) : ym + ((yb - ym) * (o - om)) / (ob - om)) - 0.07, h = thick / 2, bend = (t) => spring + (crown - spring) * (1 - (2 * t - 1) ** 2);
  // boards hung along a line from a to b (at: a place along it and how far out of it => [u, o]), from low(s) up to high(s), seen from both sides
  const hang = (at, a, b, low, high, out, k) => { const n = Math.max(near ? 2 : 4, Math.round((b - a) / (near ? wide : fine ? wide * 2 : 0.6))), w = (b - a) / n, gap = near ? 0.0035 : 0; for (let i = 0; i < n; i++) { const p = a + i * w + gap, q = a + (i + 1) * w - gap, d = near ? 0.006 * chance(seed + k + i) : 0, hex = tones[Math.floor(chance(seed + k + i * 3.7) * tones.length)], l = { ...(fine ? timber(f, hex, 'y', k + i * 0.41) : of('boards', tones[0])), whole: true }, v = 0.88 + 0.22 * chance(seed + k + i * 5.1), mean = lin(tones[1]), skin = { ...l, color: l.color.map((c, j) => (near ? c * v : c * 0.35 + mean[j] * 0.6)) }, dim = { ...l, color: l.color.map((c) => c * 0.62) }; for (const [e, s, t] of [[0.012 + d, 1, skin], [-0.012, -1, dim]]) m.flat(f, [[...at(p, e), low(p)], [...at(q, e), low(q)], [...at(q, e), high(q)], [...at(p, e), high(p)]], [out[0] * s, out[1] * s, 0], t); if (near) for (const [c, s] of [[p, -1], [q, 1]]) m.flat(f, [[...at(c, -0.012), low(c)], [...at(c, 0.012 + d), low(c)], [...at(c, 0.012 + d), high(c)], [...at(c, -0.012), high(c)]], [out[1] * s, out[0] * s, 0], dim); } };
  for (const [u, s, k] of [[u0, -1, 10], [u1, 1, 50]]) { const at = (o, e) => [u + s * e, o]; hang(at, wb, open, () => foot, y, [s, 0], k); hang(at, open, wf, (o) => bend((o - open) / (wf - open)), y, [s, 0], k + 20); }
  hang((u, e) => [u, wb - e], u0, u1, () => foot, () => y(wb), [0, -1], 90); for (let i = 1; i < posts.length; i++) { const [a, b] = [posts[i - 1], posts[i]]; hang((u, e) => [u, wf + e], a, b, (u) => bend((u - a) / (b - a)), () => y(wf), [0, 1], 130 + i * 9); }
  for (const [i, u] of posts.entries()) m.box(f, u - h, u + h, wf - 0.02 - thick, wf - 0.02, floor - 0.02, y(wf), { ...timber(f, wood[i % wood.length], 'y', i), whole: true }, { back: true, under: false }); m.box(f, u0 - 0.15, u1 + 0.15, wb - 0.1, wf + 0.14, foot - 0.3, floor, of('concrete', 0x6e6455), { back: true });
  // the sheets, what one sees of them from below, and boards up the gables with a thin edge of sheet over them
  for (const [o, v, k] of [[oa, ya, 1], [ob, yb, 2]]) { const s = Math.sign(o - om); corrugated(m, f, { u0: u0 - over, u1: u1 + over, o0: om, y0: ym, o1: o, y1: v }, cover, { pitch: 0.146, deep: 0.04, seed: seed + k, vary: 0.18, hollow: 0.3 }); m.flat(f, [[u0 - over, om, ym - 0.05], [u1 + over, om, ym - 0.05], [u1 + over, o, v - 0.05], [u0 - over, o, v - 0.05]], [0, 0, -1], HUT_DIM); for (const [u, w] of [[u0 - over, -1], [u1 + over, 1]]) for (const [p, q, t] of fine ? [[0, 0.16, 1], [0.16, 1, 0]] : [[0, 1, 0]]) { const E = (r) => [om + (o - om) * r, ym + (v - ym) * r], [a, b] = [E(p), E(q)], l = { ...edge, whole: true, color: edge.color.map((c, i) => c * (t ? [1.3, 1.24, 0.86][i] : 1)) }, deep = 0.22; m.flat(f, [[u, a[0], a[1] - deep], [u, b[0], b[1] - deep], [u, b[0], b[1] + 0.01], [u, a[0], a[1] + 0.01]], [w, 0, 0], l); if (fine) { m.flat(f, [[u - w * 0.03, a[0], a[1] - deep], [u - w * 0.03, b[0], b[1] - deep], [u - w * 0.03, b[0], b[1]], [u - w * 0.03, a[0], a[1]]], [-w, 0, 0], HUT_DIM); m.flat(f, [[u - w * 0.03, a[0], a[1] - deep], [u - w * 0.03, b[0], b[1] - deep], [u, b[0], b[1] - deep], [u, a[0], a[1] - deep]], [0, 0, -1], HUT_DIM); } }
    if (near) for (let i = 1, n = Math.round((u1 - u0) / 0.95); i < n; i++) { const u = u0 + ((u1 - u0) * i) / n; m.mesh.bar(f.at(u, om, ym - 0.12), f.at(u, s > 0 ? wf : wb, y(s > 0 ? wf : wb) - 0.05), 0.045, HUT_DIM, 4); } }
  if (fine) for (const [o, v] of [[oa, ya], [ob, yb]]) { const t = 0.2 / Math.abs(o - om), s = Math.sign(o - om); m.flat(f, [[u0 - over, om, ym + 0.065], [u1 + over, om, ym + 0.065], [u1 + over, om + (o - om) * t, ym + (v - ym) * t + 0.055], [u0 - over, om + (o - om) * t, ym + (v - ym) * t + 0.055]], [0, s * 0.5, 1], cover); }
}

const DARK_GLASS = { ...gloss(0x3c4a50, 'varnish'), whole: true };
// A glazed garden room whose far end is half round, in flat panes, under a roof of dark glass with a level ridge that fans out over the round end (the yellow house behind the Park, Hugh Town, P24, P102). It runs out from a wall at o, from u0 to u1, `out` to where the round end begins.
// foot, sill, head, top: heights of the ground, of the wall under the glass, of its eave and of its ridge; sides: how many panes the round end has; look: its frame; wall: what it stands on; roof: the roof's glass.
export function roundConservatory(m, f, { u0, u1, o = 0, out, foot, sill, head, top, sides = 6, look = gloss(0xf3f4f3), wall = of('render', 0xe2dccb), roof = DARK_GLASS }) {
  const r = (u1 - u0) / 2, mid = (u0 + u1) / 2, e = o + out, n = m.level > 1 ? sides : Math.min(sides, 4), arc = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [mid + r * Math.cos(a), e + r * Math.sin(a)]; }), plan = [[u0, o], ...arc, [u1, o]], H = [mid, e, top], n1 = top - head;
  for (let i = 1; i < plan.length; i++) {
    const [a, p] = plan[i - 1], [b, q] = plan[i], A = f.at(a, p, 0), B = f.at(b, q, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(b - a, q - p), k = Math.max(1, Math.round(L / 0.8)), line = [[0, head], [L, head]];
    m.wall(g, { u0: 0, u1: L, y0: foot, top: [[0, sill], [L, sill]], look: wall }); glazing(m, g, 0, { u0: 0, u1: L, y0: sill, top: line, at: Array.from({ length: k - 1 }, (_, j) => (L * (j + 1)) / k), rails: m.level > 1 ? [sill + (head - sill) * 0.72] : [], look, w: 0.07, seed: 50 + i });
    m.box(g, -0.02, L + 0.02, -0.02, 0.09, head - 0.02, head + 0.08, look, { under: true });
  }
  const eave = ([u, v]) => [u, v, head + 0.06], bar = (p, q, w = 0.016) => m.level > 2 && m.mesh.bar(f.at(...p), f.at(...q), w, look, 5);
  for (const [a, s] of [[u0, -1], [u1, 1]]) { m.flat(f, [[a, o, head + 0.06], [a, e, head + 0.06], H, [mid, o, top]], [s * n1, 0, r], roof); const k = Math.max(2, Math.round(out / 0.7)); for (let i = 0; i < k; i++) { const v = o + (out * i) / k; bar([a, v, head + 0.08], [mid, v, top + 0.02]); } }
  for (let i = 1; i < arc.length; i++) { const c = (Math.PI * (i - 0.5)) / n; m.flat(f, [eave(arc[i - 1]), eave(arc[i]), H], [-Math.cos(c) * n1, Math.sin(c) * n1, r], roof); } for (const p of arc) bar([...p, head + 0.08], [mid, e, top + 0.02]); bar([mid, o, top + 0.03], [mid, e, top + 0.03], 0.045);
}

// A Nissen hut (by Sunnyside, St Mary's, P85): a half-round roof of corrugated iron on two low walls, a rendered wall filling each end and standing a little out past the sheets. f: along the hut, its left side wall at o = mid + r as the frame looks; mid: the middle of its width; r: half its width; spring: the height at which the curve begins; foot: how low the walls go; ends: [what is in the end at u0, in the end at u1]: holes as `m.wall` has them, their u counted from the hut's middle to the right as each end is seen; tones: the sheets, as hex; look: the end walls; low: the side walls; out: how far the end walls stand past the sheets.
export function nissenHut(m, f, { u0, u1, mid, r, spring, foot, ends = [[], []], tones = NISSEN, look = of('render', 0xd0c9be), low = look, out = 0.1, seed = 1 }) {
  archedShelter(m, f, u0 + 0.05, u1 - 0.05, mid, spring, { r, high: r, tones, full: 1, pitch: 0.1, seed });
  for (const s of [1, -1]) m.box(f, u0, u1, Math.min(mid + s * (r + 0.05), mid + s * (r - 0.2)), Math.max(mid + s * (r + 0.05), mid + s * (r - 0.2)), foot, spring + 0.03, low, { back: true });
  const n = m.level > 2 ? 28 : m.level > 1 ? 16 : 8, R = r + out, arc = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [Math.cos(a) * R, spring + Math.sin(a) * R]; });
  for (const [u, way, holes] of [[u0, -1, ends[0]], [u1, 1, ends[1]]]) {
    const g = f.across(u, mid, way); m.wall(g, { u0: -R, u1: R, y0: foot, top: arc, look, holes });
    for (let i = 1; i <= n; i++) { const [a, p] = arc[i - 1], [b, q] = arc[i], c = (a + b) / 2, d = (p + q) / 2 - spring; m.flat(g, [[a, 0, p], [b, 0, q], [b, -0.22, q], [a, -0.22, p]], [c, 0, d], { ...look, whole: true }); }
    for (const s of [1, -1]) m.flat(g, [[s * R, 0, foot], [s * R, 0, spring], [s * R, -0.22, spring], [s * R, -0.22, foot]], [s, 0, 0], look);
  }
}
const NISSEN = [0x5a5257, 0x635a5c, 0x524a4e, 0x6a605c, 0x5f5651, 0x6f5c50];

// The open holes of `hutBay` in the end wall of a hut, for the `ends` of `nissenHut`: the two places over the boards and the round light at its head.
export const hutBayHoles = ({ half = 1.31, foot, sill, head, light }) => [[-half + 0.14, -0.12, sill, head], [0.12, half - 0.05, sill, head], [-half + 0.14, -half / 2, light[0], light[1] - 0.16], [-half / 2, half / 2, light[0], light[1]], [half / 2, half - 0.05, light[0], light[1] - 0.16]].map(([u0, u1, y0, y1]) => ({ u0, u1, y0: Math.max(foot, y0), y1, style: null, sill: false, deep: 0.02 }));
// The timber front let into the end of a half-round hut that has lost its glass (Bryher, P32): level boards up to the sill, two open places over them between posts, a beam, and the round head of the hut open over that. g: the frame of the end as one looks at it, u from the hut's middle;
// half: half its width; foot, sill, head: of the boards and of the open places; light: [foot, crown] of the round light; r, spring: the hut's own curve (with `out`), under which a rim closes the light; boards, posts, beam, rim: their looks; leaning: a pale sheet leaning inside the left one, or null.
export function hutBay(m, g, { half = 1.31, foot, sill, head, light, r, spring, boards = of('boards', 0x9a9482), posts = of('boards', 0xd8d2bd), beam = of('boards', 0xc2b083), rim = of('render', 0xd0c6a0), leaning = of('boards', 0xb9ae85), seed = 1 }) {
  if (m.level < 1) { m.box(g, -half, half, 0, 0.03, foot, sill, boards); return; }
  const fine = m.level > 1, high = 0.18, n = fine ? Math.round((sill - foot) / high) : 1, d = (sill - foot) / n;
  for (let i = 0; i < n; i++) m.box(g, -half, half, 0, 0.035 + 0.008 * chance(seed + i), foot + i * d + (fine ? 0.006 : 0), foot + (i + 1) * d, tint(boards, seed + i * 3.1, 0.22), { under: true });
  for (const [a, b] of [[-half, -half + 0.14], [-0.12, 0.12], [half - 0.06, half]]) m.box(g, a, b, -0.06, 0.05, sill, head, posts, { under: true, back: true });
  m.box(g, -half, half, -0.06, 0.06, head, light[0], beam, { under: true, back: true }); if (fine) m.box(g, -half, half, 0.06, 0.07, head, head + 0.07, { ...beam, color: beam.color.map((v) => v * 0.55) }, { under: true });
  const k = m.level > 2 ? 14 : 6, in2 = light[1] - spring - 0.06; for (let i = 0; i < k; i++) { const P = (t) => -half + 2 * half * t, [a, b] = [P(i / k), P((i + 1) / k)], y = (u, q) => spring + Math.sqrt(q * q - u * u); m.flat(g, [[a, 0.02, y(a, in2)], [b, 0.02, y(b, in2)], [b, 0.02, y(b, r)], [a, 0.02, y(a, r)]], [0, 1, 0], rim); }
  if (leaning && fine) m.flat(g, [[-half + 0.16, -0.35, sill], [-0.45, -0.35, sill], [-half + 0.3, -0.35, head - 0.05], [-half + 0.16, -0.35, head - 0.05]], [0, 1, 0], leaning);
}

// A small garden shed: level boards under two slopes of felt, pale boards up its gables and at its corners (beside the hut on Bryher, P32). f: along its front, which looks out at o = 0; u0, u1: its ends; deep: how far back it goes; ridge, eave: heights of the felt over its middle and at its walls;
// walls: { front, back, left, right }, the holes in each (u along the front, o at the ends, as `gabledBlock` has them); look: the boards, trim: gable boards and corners, null for none; felt: what lies on it.
export function feltShed(m, f, { u0, u1, deep, ridge, eave, foot, walls = {}, look = of('boards', 0x6b4b34), trim = of('boards', 0xa99a7c), felt = of('concrete', 0x77786a), over = 0.1, seed = 1 }) {
  const fall = (ridge - eave) / (deep / 2), e = 0.12, w = (holes = []) => ({ boards: { level: true, look, high: 0.135, vary: 0.2 }, look, holes: m.level > 0.5 ? holes : [] }), lay = (M, g, { u0: a, u1: b, top, foot: low }) => feltedSlope(M, g, [[a, ...top], [b, ...top], [b, ...low], [a, ...low]], { out: [0, Math.sign(low[0] - top[0])], look: felt, edge: look, deep: 0.09, thick: 0.02, sides: [false, false], under: look, seed: seed + low[0] });
  gabledBlock(m, f, { u0, u1, ridge: [-deep / 2, ridge], front: { o: 0, eave: [e, eave - e * fall] }, back: { o: -deep, eave: [-deep - e, eave - e * fall] }, foot, over: [over, over], cover: felt, lay, barge: { look: trim ?? look, high: 0.11 }, spout: null, seed, walls: { front: w(walls.front), back: w(walls.back), left: w(walls.left), right: w(walls.right) } });
  if (trim && m.level > 1) for (const u of [u0, u1]) for (const o of [0, -deep]) m.box(f, u - 0.035, u + 0.035, o - 0.035, o + 0.035, foot, eave - 0.06, trim, { back: true });
}

// A strip of old glass let into a half-round roof, along it, in a broad painted frame (the boat shed on Great Porth, P94). The roof is the circle round [o, y] of radius r; u0, u1: the frame's ends; from, to: where on the circle it starts and stops, in degrees from the side of less o over the top; bays: panes along it; rows: panes round it; rim: how broad the frame is; some panes have gone milky.
export function archedLights(m, f, { u0, u1, o, y, r, from, to, bays = 6, rows = 1, rim = 0.3, lift = 0.05, paint = gloss(0xcfc8bd), glass = gloss(0x3f4d57, 'varnish'), milky = gloss(0x93a0a8, 'varnish'), seed = 1 }) {
  const R = r + lift, rad = Math.PI / 180, e = rim / R / rad, P = (u, a, k = 0) => [u, o - Math.cos(a * rad) * (R + k), y + Math.sin(a * rad) * (R + k)], n = m.level > 2 ? 4 : 2, sheet = (a, b, p, q, look, k = 0, parts = n) => { for (let i = 0; i < parts; i++) { const s = p + ((q - p) * i) / parts, t = p + ((q - p) * (i + 1)) / parts, w = ((s + t) / 2) * rad; m.flat(f, [P(a, s, k), P(b, s, k), P(b, t, k), P(a, t, k)], [0, -Math.cos(w), Math.sin(w)], look); } };
  if (m.level < 2) { sheet(u0, u1, from, to, paint, 0.03, 2); sheet(u0 + rim, u1 - rim, from + e, to - e, glass, 0.08, 1); return; }
  for (const [a, b, p, q] of [[u0, u1, from, from + e], [u0, u1, to - e, to], [u0, u0 + rim, from + e, to - e], [u1 - rim, u1, from + e, to - e]]) sheet(a, b, p, q, paint, 0.03);
  for (const [a, t] of [[u0, -1], [u1, 1]]) for (let i = 0; i < n; i++) { const s = from + ((to - from) * i) / n, q = from + ((to - from) * (i + 1)) / n; m.flat(f, [P(a, s, -lift), P(a, q, -lift), P(a, q, 0.03), P(a, s, 0.03)], [t, 0, 0], paint); } // its edge, down to the sheets
  for (const [a, t] of [[from, -1], [to, 1]]) m.flat(f, [P(u0, a, -lift), P(u1, a, -lift), P(u1, a, 0.03), P(u0, a, 0.03)], [0, t * Math.sin(a * rad), t * Math.cos(a * rad)], paint);
  const A = u0 + rim, L = (u1 - u0 - 2 * rim) / bays, B = from + e, D = (to - from - 2 * e) / rows;
  for (let i = 0; i < bays; i++) for (let j = 0; j < rows; j++) sheet(A + i * L, A + (i + 1) * L, B + j * D, B + (j + 1) * D, chance(seed + i * 3.7 + j * 9.1) > 0.72 ? milky : glass, 0, 2);
  for (let i = 1; i < bays; i++) for (let k = 0; k < n; k++) m.mesh.bar(f.at(...P(A + i * L, B + ((to - e - B) * k) / n, 0.015)), f.at(...P(A + i * L, B + ((to - e - B) * (k + 1)) / n, 0.015)), 0.03, paint, 4);
  for (let j = 1; j < rows; j++) m.mesh.bar(f.at(...P(A, B + j * D, 0.015)), f.at(...P(u1 - rim, B + j * D, 0.015)), 0.03, paint, 4);
}

// A doorway in a wall between two painted posts on foot blocks, a flat hood over it carried by a curved bracket on each post (the Atlantic at Hugh Town, P315, P720). u0..u1: outside of the posts; y0: the ground, hood: its underside; deep: how far
// the hood stands out, post: how wide each post is, out: how far they do; leaf: the door between them.
export function consoledDoorway(m, f, { u0, u1, y0, hood, deep = 0.38, post = 0.3, out = 0.18, high = 0.2, lip = 0.16, look = BLACK, leaf = BLACK }) {
  m.box(f, u0 + post, u1 - post, 0, 0.03, y0, hood, leaf); m.box(f, u0 - lip, u1 + lip, 0, deep, hood, hood + high, look, { under: true }); if (m.level > 1) { m.box(f, u0 - lip - 0.03, u1 + lip + 0.03, 0, deep + 0.03, hood + high * 0.7, hood + high + 0.01, look, { under: true }); for (const s of [0, 1]) { const a = u0 + post + 0.06, b = u1 - post - 0.06, c = (a + b) / 2; for (const [p, q] of [[a, c - 0.04], [c + 0.04, b]]) m.box(f, p, q, 0.03, 0.045, s ? y0 + 1.05 : y0 + 0.2, s ? hood - 0.15 : y0 + 0.9, leaf, { under: true }); } }
  for (const a of [u0, u1 - post]) {
    const b = a + post; m.box(f, a, b, 0, out, y0, hood, look); if (m.level < 2) continue; m.box(f, a - 0.03, b + 0.03, 0, out + 0.04, y0, y0 + 0.3, look);
    const n = m.level > 2 ? 9 : 4, R = deep - 0.04 - out, D = 0.62, line = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [out + R * (0.5 - 0.5 * Math.cos(Math.PI * t)) * (1 - 0.18 * Math.sin(Math.PI * t)), hood - D + D * t]; }); // an S from the post out to the hood
    for (let i = 1; i <= n; i++) { const [p, y] = line[i - 1], [q, z] = line[i]; m.flat(f, [[a + 0.03, p, y], [b - 0.03, p, y], [b - 0.03, q, z], [a + 0.03, q, z]], [0, 1, -0.4], look); for (const [u, s] of [[a + 0.03, -1], [b - 0.03, 1]]) m.flat(f, [[u, out - 0.01, y], [u, p, y], [u, q, z], [u, out - 0.01, z]], [s, 0, 0], look); }
  }
}

const TARRED_WOOD = of('boards', 0x3b352e);
// A small boarded roadside shelter with a flat roof, its open face along u from 0 to `wide` and looking along +o, `deep` behind it (Old Town Road, P1696): a dark frame of posts and rails, old green boards along its top, below them a window without glass with notices pinned up inside it, pale
// sheets beside and under that, and level brown boards at the right. foot: the ground; head: [front, back], the heights of its roof. Its other three sides are plain dark boards.
export function boardedShelter(m, f, { wide = 2.15, deep = 2.1, foot, head: [front, back], post: POST = TARRED_WOOD, green = 0x4c4a2a, pale = [0xa39c8a, 0x8f8a7c], brown = [0x6e4f3c, 0x7a5a45, 0x634736], seed = 1 } = {}) {
  const both = { under: true, back: true }, e = 0.2, at = (o) => front + ((back - front) * -o) / deep, fine = m.level > 1, [a, b] = [foot + 0.98, foot + 1.66], mid = wide * 0.47, lid = (d, h) => [[-e, d], [wide + e, d], [wide + e, -deep - e], [-e, -deep - e]].map(([u, o]) => [u, o, at(Math.min(0, o)) + h]);
  m.flat(f, lid(e, 0.02), [0, 0, 1], of('concrete', 0x6b675e)); m.flat(f, lid(e, -0.1), [0, 0, -1], POST); m.box(f, -e, wide + e, e - 0.03, e, front - 0.13, front + 0.03, POST, both); m.box(f, -e, wide + e, -deep - e, -deep - e + 0.03, back - 0.13, back + 0.03, POST, both); for (const u of [-e, wide + e]) { const q = Math.sign(u); m.flat(f, [[u, e, front - 0.13], [u, -deep - e, back - 0.13], [u, -deep - e, back + 0.03], [u, e, front + 0.03]], [q, 0, 0], POST); }
  const side = of('boards', 0x4b443a); for (const [u, q] of [[0, -1], [wide, 1]]) for (const s of [1, -1]) m.flat(f, [[u - q * (s < 0 ? 0.05 : 0), 0, foot - 0.2], [u - q * (s < 0 ? 0.05 : 0), -deep, foot - 0.2], [u - q * (s < 0 ? 0.05 : 0), -deep, back - 0.08], [u - q * (s < 0 ? 0.05 : 0), 0, front - 0.08]], [q * s, 0, 0], side); m.box(f, 0, wide, -deep, -deep + 0.05, foot - 0.2, back - 0.08, side, both);
  m.box(f, 0.03, wide - 0.03, -0.04, 0, b, front - 0.1, of('boards', green), both); m.box(f, mid, wide - 0.03, -0.04, 0, a, b, of('render', pale[0]), both); m.box(f, 0.03, mid, -0.04, 0, foot + 0.1, a, of('render', pale[1]), both); m.box(f, mid, wide - 0.03, -0.04, 0, foot + 0.06, a, of('boards', brown[0]), both); if (!fine) return;
  for (const u of [0, mid, wide]) m.box(f, u - 0.045, u + 0.045, -0.05, 0.035, foot - 0.1, front - 0.08, POST, both); for (const y of [foot + 0.05, a, b]) m.box(f, 0, wide, -0.045, 0.03, y - 0.04, y + 0.04, POST, both);
  if (m.level < 3) { m.box(f, 0.4, 0.75, -0.16, -0.15, a + 0.14, a + 0.56, of('render', 0xe8e6de), both); return; }
  const n = 7, h = (a - foot - 0.13) / n; for (let i = 0; i < n; i++) m.box(f, mid + 0.045, wide - 0.045, 0, 0.014, foot + 0.09 + i * h + 0.006, foot + 0.09 + (i + 1) * h - 0.006, tint(of('boards', brown[i % 3]), seed + i), both); for (let i = 0; i < 4; i++) m.box(f, 0.045, wide - 0.045, 0, 0.01, b + 0.05 + i * 0.16, b + 0.2 + i * 0.16, tint(of('boards', green), seed + i * 3, 0.3), both);
  // the notices, on a board a little way in
  m.box(f, 0.34, mid - 0.06, -0.19, -0.17, a + 0.06, b - 0.05, of('boards', 0x54493c), both); for (const [u, y, w, t, c] of [[0.38, 0.14, 0.3, 0.42, 0xeceae2], [0.71, 0.3, 0.18, 0.25, 0xd9d6ca], [0.72, 0.1, 0.16, 0.16, 0xc9d2d6]]) m.box(f, u, u + w, -0.17, -0.165, a + y, a + y + t, of('render', c), both);
  m.box(f, 0.1, wide - 0.1, -deep + 0.1, -deep + 0.5, foot + 0.42, foot + 0.47, of('boards', 0x6a5a48), both);
}

const VERANDAH_BEAM = [0x8a7c6c, 0x7f7263, 0x95877a], VERANDAH_BOARDS = [0x7d6650, 0x6d5843, 0x8b735a, 0x5f4d3c, 0x786049];
// A long flat deck on iron columns before a wall at o, a walk under it and a terrace on top (the quay at Hugh Town, P717, P1137). posts: where its columns stand; floor: what they stand on, one height or a function of u; out: how far the deck comes out; line: how far out the columns; deck: its top; deep: the height of the boarded beam along its edge; brackets: where they hang on the wall.
export function columnVerandah(m, f, { u0, u1, o = 0, out, line = out - 0.16, posts, floor, deck, deep = 0.46, brackets = [], column = {}, top = of('concrete', 0x8d8a82), seed = 1 }) {
  const fine = m.level > 1, e = o + out, low = deck - deep, F = typeof floor === 'function' ? floor : () => floor, S = of('boards', VERANDAH_BOARDS[1]); if (!fine) { m.box(f, u0, u1, o, e, low, deck, { ...of('boards', VERANDAH_BEAM[0]), whole: true }, { under: true }); m.flat(f, [[u0, o, deck + 0.01], [u1, o, deck + 0.01], [u1, e, deck + 0.01], [u0, e, deck + 0.01]], [0, 0, 1], top); for (const u of posts) castColumn(m, f, u, o + line, F(u), low, column); return; }
  m.flat(f, [[u0, o, deck], [u1, o, deck], [u1, e, deck], [u0, e, deck]], [0, 0, 1], top);
  for (let i = 0, n = Math.ceil((u1 - u0) / 4.2), w = (u1 - u0) / n; i < n; i++) for (let k = 0; k < 2; k++) m.box(f, u0 + i * w + 0.002, u0 + (i + 1) * w - 0.002, e - 0.05 + k * 0.012, e + k * 0.012, low + (k * deep) / 2, low + ((k + 1) * deep) / 2 - 0.004, timber(f, VERANDAH_BEAM[(i * 2 + k) % 3], 'u', i * 1.7 + k), { under: true, back: true });
  for (const [u, s] of [[u0, -1], [u1, 1]]) m.box(f, Math.min(u, u - s * 0.05), Math.max(u, u - s * 0.05), o, e - 0.02, low, deck - 0.004, timber(f, VERANDAH_BEAM[1], 'o', u), { under: true, back: true });
  // the ceiling: boards along it, each a little lower or higher than the last, joined anywhere
  const c = low + 0.06, n = m.level > 2 ? Math.round((out - 0.05) / 0.125) : 1, d = (out - 0.05) / n; if (n > 1) m.flat(f, [[u0, o, c + 0.02], [u1, o, c + 0.02], [u1, e - 0.05, c + 0.02], [u0, e - 0.05, c + 0.02]], [0, 0, -1], of('boards', 0x2f261e));
  for (let j = 0; j < n; j++) for (let u = u0 + 0.05, k = 0; u < u1 - 0.05; k++) { const q = n > 1 ? Math.min(u1 - 0.05, u + 1.6 + 2.4 * chance(seed + j * 3.7 + k * 7.1)) : u1, a = o + j * d, y = c - 0.005 * chance(seed + j * 9.1 + k); m.flat(f, [[u, a + 0.003, y], [q - 0.003, a + 0.003, y], [q - 0.003, a + d - 0.003, y], [u, a + d - 0.003, y]], [0, 0, -1], n > 1 ? timber(f, VERANDAH_BOARDS[Math.floor(chance(seed + j * 5.3 + k * 2.9) * 5)], 'u', j * 0.61 + k) : S); u = q; }
  for (const u of posts) castColumn(m, f, u, o + line, F(u), low, column); for (const u of brackets) scallopBracket(m, f, u, o, c);
}

// A terrace's rail of thin upright bars with sheets of glass behind it taller than the rail, each in a slim painted frame, a post at every joint (the Harbourside, P1137). posts: where they stand along the line at o; y: the deck; high: of the glass; rail: of the bars; tall: [u, height] of posts that carry on up, for a string of lights.
export function screenedRail(m, f, o, posts, y, { high = 1.6, rail = 1.0, gap = 0.12, paint = gloss(0x7f9fce, 'blue'), bars = gloss(0xa9bfe2, 'blue'), tall = [], mast = gloss(0xd3d8de) } = {}) {
  const a = posts[0], b = posts[posts.length - 1], fine = m.level > 1; uprightBars(m, f, [[a, o], [b, o]], y, { high: rail, gap, look: bars }); if (!fine) { if (m.level > 0.5) m.box(f, a, b, o - 0.08, o - 0.04, y + high - 0.06, y + high, paint, { under: true, back: true }); return; }
  for (const u of posts) m.box(f, u - 0.028, u + 0.028, o - 0.1, o - 0.045, y, y + high, paint, { back: true });
  for (const [h0, h1] of [[0.06, 0.1], [high - 0.035, high]]) m.box(f, a, b, o - 0.085, o - 0.055, y + h0, y + h1, paint, { under: true, back: true });
  if (m.level > 2) for (let i = 1; i < posts.length; i++) for (const u of [posts[i - 1] + 0.05, posts[i] - 0.05]) m.box(f, u - 0.004, u + 0.004, o - 0.076, o - 0.068, y + 0.1, y + high - 0.035, gloss(0x9fb9c4), { back: true });
  for (const [u, h] of tall) m.mesh.bar(f.at(u - 0.06, o + 0.03, y), f.at(u - 0.06, o + 0.03, y + h), 0.025, mast, 6);
}

const DRIFTED = [0x8b8176, 0x7e756b, 0x988e82, 0x857a6d, 0x91887d], BALUSTER = gloss(0x8f9496, 'grey');
// A balcony of timber gone silver on the ends of its joists, over a deep beam (Gem, Sunbeam and Sophie, P1247, P1310, P1308): thin upright bars of steel before it, both its ends closed with upright boards. u0 to u1 along a wall at o, `out` deep; deck, rail: how high its floor and its rail are; beam: [its foot, its top], a little behind the edge and round both ends; posts: where its posts stand along the front, one at either end besides; joists: metres between them.
export function boardedBalcony(m, f, { u0, u1, o = 0, out = 1.4, deck, rail = deck + 1.1, beam = [deck - 0.48, deck - 0.14], posts = [], joists = 0.57, tones = DRIFTED, steel = BALUSTER, seed = 1 }) {
  const e = o + out, T = (i, way = 'u') => timber(f, tones[i % tones.length], way, seed + i * 0.37), B = (a, b, c, d, p, q, i = 0, way) => m.box(f, a, b, c, d, p, q, T(i, way), { under: true, back: true });
  if (m.level < 1) { B(u0, u1, o, e, beam[0], deck); for (const u of [u0, u1]) B(u - 0.05, u + 0.05, o, e, deck, rail, 1, 'y'); return; }
  if (m.level < 2) { B(u0, u1, o, e, beam[0], deck); B(u0, u1, e - 0.06, e, rail - 0.1, rail, 1); for (const u of [u0 + 0.05, u1 - 0.05]) B(u - 0.05, u + 0.05, o, e, deck, rail, 2, 'y'); for (const u of posts) B(u - 0.05, u + 0.05, e - 0.08, e, deck, rail, 1, 'y'); return; }
  const near = m.level > 2, n = near ? Math.round(out / 0.14) : 1; for (let i = 0; i < n; i++) B(u0 - 0.06, u1 + 0.06, o + ((out + 0.07) * i) / n, o + ((out + 0.07) * (i + 1)) / n - (near ? 0.005 : 0), deck - 0.035, deck, i); // the floor's boards run along the house
  const k = Math.round((u1 - u0) / joists); for (let i = 0; i <= k; i++) { const u = u0 + 0.04 + ((u1 - u0 - 0.08) * i) / k; B(u - 0.028, u + 0.028, o, e + 0.045, deck - 0.14, deck - 0.036, i); }
  B(u0 + 0.03, u1 - 0.03, e - 0.13, e - 0.06, beam[0], beam[1], 3); const h = (beam[1] - beam[0]) / 2; for (const [u, s] of [[u0, 1], [u1, -1]]) for (const j of [0, 1]) m.box(f, Math.min(u, u + s * 0.05), Math.max(u, u + s * 0.05), o, e - 0.07, beam[0] + j * h + 0.004, beam[0] + (j + 1) * h - 0.004, timber(f, tones[j + 1], 'o', seed + j), { under: true, back: true });
  for (const [i, u] of [u0 + 0.045, ...posts, u1 - 0.045].entries()) B(u - 0.045, u + 0.045, e - 0.075, e + 0.02, beam[0] + 0.05, rail - 0.03, i + 1, 'y'); B(u0 - 0.01, u1 + 0.01, e - 0.09, e + 0.035, rail - 0.03, rail + 0.012, 2);
  const c = Math.round((u1 - u0) / (near ? 0.115 : 0.23)); for (let i = 1; i < c; i++) { const u = u0 + ((u1 - u0) * i) / c; m.mesh.bar(f.at(u, e - 0.03, deck), f.at(u, e - 0.03, rail - 0.03), 0.007, steel, near ? 5 : 3); } B(u0, u1, e - 0.055, e - 0.005, deck + 0.05, deck + 0.075, 1);
  for (const [u, s] of [[u0, -1], [u1, 1]]) { B(Math.min(u, u - s * 0.05), Math.max(u, u - s * 0.05), o, e - 0.07, rail - 0.05, rail + 0.01, 3); const w = near ? 0.125 : out, N = Math.max(1, Math.round((out - 0.08) / w)), d = (out - 0.08) / N; for (let i = 0; i < N; i++) m.box(f, u - 0.014 + s * 0.006, u + 0.014 + s * 0.006, o + i * d, o + (i + 1) * d - (near ? 0.004 : 0), deck - 0.03, rail - 0.03, timber(f, tones[Math.floor(chance(seed + i * 2.3 + s) * tones.length)], 'y', seed + i), { under: true, back: true }); }
}

// An open porch whose gable grows out of the house's own roof and rests on a post at each corner, boards laid level in the gable over a beam (the boarded bungalow by Fraggle Rock, Bryher, P703). u: its middle; half: to the posts; out: to their faces; back: how far behind the wall its ridge runs into the roof; peak: its ridge; tip: [half, y] of its eaves;
// beam: [foot, head] of the beam on the posts; floor, foot: of its step; boards: a look for gable, posts and ceiling; barge: for the boards up the gable; cover, slates, crest: as for `gabledBlock`.
export function postedPorch(m, f, { u, half, out, back = 1.5, peak, tip, beam: [b0, b1], floor, foot, boards, barge = WHITE, spout = BLACK, cover = SLATES, slates, crest: tiles, step = of('concrete', 0xa39d92), post: w = 0.13, high = 0.16, seed = 1 }) {
  gabledCross(m, f, { way: 1, mid: u, half, from: -back, to: out, top: peak, eave: tip, over: 0.14, cover, slates, crest: tiles, foot: b0, spout, barge: { look: barge, high }, seed, walls: { end: { look: boards, foot: b0, boards: { level: true, look: boards, high: 0.2 } } } });
  m.box(f, u - half, u + half, out - w, out + 0.03, b0, b1, boards, { under: true, back: true }); for (const s of [-1, 1]) m.box(f, Math.min(u + s * half, u + s * (half - w)), Math.max(u + s * half, u + s * (half - w)), 0, out - w, b0, b1, boards, { under: true, back: true });
  m.flat(f, [[u - half, 0, b0 + 0.04], [u + half, 0, b0 + 0.04], [u + half, out, b0 + 0.04], [u - half, out, b0 + 0.04]], [0, 0, -1], boards);
  for (const s of [-1, 1]) m.box(f, Math.min(u + s * half, u + s * (half - w)), Math.max(u + s * half, u + s * (half - w)), out - w, out, floor, b0, { ...boards, whole: true }, { back: true });
  m.box(f, u - half - 0.1, u + half + 0.1, 0, out + 0.15, foot, floor, step, { back: true });
}

// A bank's porch: round columns on square granite blocks before flat ones on the wall, under a moulded head with a flat top (Lloyds at the bend of Hugh Street, P117, P191). posts: where its columns stand, `out` from the wall; steps: [from, to, how far past the outer columns each way, how far past them in front]; floor, base, head: where the blocks, the columns and the moulding begin; band: the moulding from its foot up, [how high, how far past the columns' middles, its look].
export function columnPorch(m, f, { posts, out, steps, floor, base, head, band, look, stone, foot = stone }) {
  const a = Math.min(...posts), b = Math.max(...posts), fine = m.level > 1;
  for (const [y0, y1, wide, deep] of steps) m.box(f, a - wide, b + wide, 0, out + deep, y0, y1, stone);
  for (const u of posts) {
    const [x, , z] = f.at(u, out, 0); m.box(f, u - 0.24, u + 0.24, out - 0.24, out + 0.24, floor, base, stone);
    m.mesh.lathe({ x, z, sides: m.level > 2 ? 28 : fine ? 12 : 6, rings: [[0.235, base], [0.235, base + 0.07], [0.205, base + 0.1], [0.215, base + 0.14], [0.172, base + 0.19], [0.168, base + 1.2], [0.143, head - 0.14], [0.165, head - 0.12], [0.165, head - 0.09], [0.225, head - 0.06], [0.225, head]], ...look });
    m.box(f, u - 0.19, u + 0.19, 0, 0.15, floor, base, foot); m.box(f, u - 0.17, u + 0.17, 0, 0.13, base, head - 0.12, look); m.box(f, u - 0.21, u + 0.21, 0, 0.17, base, base + 0.16, look); m.box(f, u - 0.2, u + 0.2, 0, 0.17, head - 0.12, head, look, { under: true });
    if (fine) for (const y of [base + 0.6, head - 0.3]) m.box(f, u - 0.185, u + 0.185, 0, 0.145, y, y + 0.035, look, { under: true });
  }
  let y = head; for (const [high, past, paint] of band) { m.box(f, a - past, b + past, 0, out + past, y, y + high, paint, { under: true }); y += high; }
}
