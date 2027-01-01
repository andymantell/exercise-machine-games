// Mumford's corner and the granite terrace that runs from it along Hugh Street to the post office, Hugh Town: one even front of nine houses (OpenStreetMap 992434200, ..198, ..197, ..195, ..192, ..191, ..189, 232699833, 992434187) and the flat-roofed part of the post office's own (992434183).
// Solved from P1134, P189 and P118 (1 to 2 px). T: u along Hugh Street from the corner towards the post office, o out to the street; P: u along the Parade front, up to the corner. Heights are above mean sea level.
// The backs, stacks and roofs are from P92, a far view from above, and the laser survey. Judged: the colour of the street doors, the small windows at the back, the white shop's wall left of the corner, of which the photographs show only the edge.
import { PAINTS, archDoor, archHoles, ashlar } from '../kit.js';
import { Frame, LOOK, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { built, gloss, of, paint } from '../kit/basics.js';
import { turnedPot } from '../kit/chimneys.js';
import { giveWay, nearPavement } from './hughpavements.js';
import { aerial, bentPipe, flagstaff, leafedNoticeCase } from '../kit/fittings.js';
import { lettering } from '../kit/lettering.js';
import { hopperPipe } from '../kit/metal.js';
import { halfColumn, roundedCorner } from '../kit/walls.js';

export const T = new Frame(251.2, -543.08, -0.7121, -0.7021), P = new Frame(248.87, -534.93, 0.7285, -0.6851);
const BEND = roundedCorner(P, T, 1.9), ROOF = 8.95, FOOT = 2.65;
const TONES = [0x928a7e, 0x978a7b, 0x8e8479, 0x9b8f7f, 0x8b8277, 0x978c7d, 0x928577, 0x938c82, 0x9c9081, 0x98897a].map(lin), FAR = paint(0x988e80, LAYER.squared), MORTAR = of('concrete', 0x6c6459), SMOOTH = of('concrete', 0x968a7e), SILL = of('concrete', 0x857b6e), LEDGE = of('concrete', 0x7e7769), FELT = of('concrete', 0x7f8180), COPE = of('concrete', 0x8d8475);
const WHITE = gloss(0xeceded), BLUE = gloss(0x202c6c, 'navy'), PIPE = gloss(0x1c1d1f, 'black'), DARK = of('render', 0x15171a), RENDER = of('render', 0xe4e2da), CREAM = of('render', 0xd6c8a8), DOOR = gloss(0x3b3028, 'brown'), CLAY = gloss(0x8f4a35, 'red', 200), STACK = paint(0x948a7c, LAYER.squared), SLATE = of('slate', 0x7a8288);
const FACE = { tones: TONES, look: FAR, mortar: MORTAR, high: [0.2905, 0.2905], long: [0.45, 0.95], joint: 0.008, vary: 0.14, skin: LAYER.concrete };
const SASH = { split: [], grid: [3, 4] }, WIDE = { split: [], grid: [4, 4] }, sash = (c, w, y0, y1, style, more) => ({ u0: c - w / 2, u1: c + w / 2, y0, y1, style, make: 'sash', ajar: false, deep: 0.11, sill: false, paint: WHITE, ...more });
const upper = (c) => sash(c, 0.9, 6.68, 8.18, SASH), lower = (c) => sash(c, 1.5, 3.98, 5.4, WIDE), arch = (c) => ({ u0: c - 0.45, u1: c + 0.45, spring: 5.33, foot: 3.3 });

// The street's wall between two places: courses, the band the parapet stands on, its coping; sills under the windows.
function face(m, f, u0, u1, holes, seed, arches = []) {
  const bare = [...holes, ...arches.flatMap(archHoles)], flat = (y) => [[u0, y], [u1, y]];
  ashlar(m, f, { u0, u1, y0: FOOT, top: flat(8.46), holes: bare }, { ...FACE, seed, low: 3.2 }); ashlar(m, f, { u0, u1, o: 0.035, y0: 8.46, top: flat(9.25) }, { ...FACE, high: [0.26, 0.265], seed: seed + 4 });
  if (m.level > 1) m.flat(f, [[u0, 0, 8.46], [u1, 0, 8.46], [u1, 0.045, 8.46], [u0, 0.045, 8.46]], [0, 0, -1], MORTAR); m.box(f, u0, u1, -0.3, 0.09, 9.25, 9.38, COPE, { under: true, back: true }); m.flat(f, [[u0, -0.28, ROOF - 0.1], [u1, -0.28, ROOF - 0.1], [u1, -0.28, 9.25], [u0, -0.28, 9.25]], [0, -1, 0], FAR);
  if (m.level > 1) for (const h of holes) if (h.make === 'sash') m.box(f, h.u0 - 0.28, h.u1 + 0.28, -0.1, 0.1, h.y0 - 0.1, h.y0, SILL, { under: true });
  arches.forEach((a, i) => archDoor(m, f, 0, { ...a, y0: 3.38, y1: 5.3, deep: 0.34, band: 0.19, out: 0.016, look: { ...SMOOTH, color: TONES[(seed + i * 3) % TONES.length] }, sill: SILL, paint: DOOR, kind: 'panel' }));
}
// A rendered or stone stack from the roof up, its slab, and red pots in a row along it.
function stack(m, f, u0, u1, o0, o1, top, look, pots, high = 0.5, r = 0.13) {
  m.box(f, u0, u1, o0, o1, ROOF - 0.4, top - 0.12, look, { back: true }); m.box(f, u0 - 0.07, u1 + 0.07, o0 - 0.07, o1 + 0.07, top - 0.12, top, look === STACK ? COPE : look, { back: true, under: true });
  for (const [u, o] of pots) turnedPot(m, f, u, o, m.level > 2 ? [[r * 1.1, top - 0.03], [r, top + 0.05], [r * 0.95, top + high * 0.3], [r * 1.12, top + high * 0.34], [r * 0.95, top + high * 0.38], [r * 0.92, top + high * 0.62], [r * 1.1, top + high * 0.66], [r * 0.92, top + high * 0.7], [r * 0.9, top + high * 0.9], [r * 1.15, top + high * 0.94], [r * 1.1, top + high], [r * 0.7, top + high], [0.01, top + high - 0.1]] : [[r, top - 0.03], [r, top + high], [0.01, top + high]], CLAY);
}

// One house of the terrace from u0 to u1. back: [[u0, u1, o, look], ...], how deep it is, stretch by stretch; rear: its small windows at the back [u, y0, y1, width]; wing: [u0, u1, o, [height at the house, at its far end], look], a lower part behind.
function house({ u0, u1, up, low, doors, back, rear = [], wing = [], seed, more }) {
  return built((m) => {
    face(m, T, u0, u1, [...up.map(upper), ...low.map(lower)], seed, doors.map(arch));
    const g = T.back(), ends = (u, s, o0, o1, y, look, foot = FOOT) => m.flat(T, [[u, o0, foot], [u, o1, foot], [u, o1, y], [u, o0, y]], [s, 0, 0], look);
    back.forEach(([a, b, o, look], i) => {
      const f = T.back(0, o), h = rear.filter(([u]) => u > a && u < b).map(([u, p, q, w = 0.8]) => ({ u0: -u - w / 2, u1: -u + w / 2, y0: p, y1: q, style: { split: [], grid: [2, 2] }, make: 'sash', deep: 0.1, ajar: false }));
      m.wall(f, { u0: -b, u1: -a, y0: FOOT, top: [[-b, 9.02], [-a, 9.02]], look, holes: h }); m.flat(T, [[a, o, ROOF + 0.05], [b, o, ROOF + 0.05], [b, -0.28, ROOF], [a, -0.28, ROOF]], [0, 0, 1], FELT); if (m.level > 1) m.box(T, a, b, o - 0.06, o + 0.2, 9.0, 9.07, COPE, { under: true, back: true });
      const p = back[i - 1]?.[2], q = back[i + 1]?.[2]; if (p !== undefined && p > o) ends(a, -1, o, p, 9.02, look); if (q !== undefined && q > o) ends(b, 1, o, q, 9.02, look);
    });
    ends(u0, -1, back[0][2], 0, 9.25, FAR); ends(u1, 1, back.at(-1)[2], 0, 9.25, FAR);
    for (const [a, b, o, [y, z], look, from] of wing) { const o1 = from, f = T.back(0, o); m.wall(f, { u0: -b, u1: -a, y0: FOOT, top: [[-b, z], [-a, z]], look, holes: [{ u0: -(a + b) / 2 - 0.5, u1: -(a + b) / 2 + 0.5, y0: 4.0, y1: 5.0, style: 'pair' }] }); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(T, [[u, o, FOOT], [u, o1, FOOT], [u, o1, y], [u, o, z]], [s, 0, 0], look); m.flat(T, [[a - 0.05, o - 0.12, z - 0.02], [b + 0.05, o - 0.12, z - 0.02], [b + 0.05, o1, y + 0.03], [a - 0.05, o1, y + 0.03]], [0, 0, 1], SLATE); }
    more?.(m, T, g);
  });
}
const plate = (m, u, y, look = WHITE, w = 0.2) => { if (m.level > 1) m.box(T, u - w / 2, u + w / 2, 0.01, 0.04, y - 0.07, y + 0.07, look, { under: true }); }, drain = (m, u) => hopperPipe(m, T, { u, y0: 3.3, y1: 9.2, look: PIPE });

const HOUSES = {
  992434198: house({ u0: 1.2, u1: 6.3, up: [2.3, 5.0], low: [5.05], doors: [2.3], back: [[1.2, 6.3, -8.2, RENDER]], rear: [[5.2, 6.9, 7.9]], seed: 2, more(m) { plate(m, 3.2, 4.68, SILL); stack(m, T, 2.05, 2.45, -1.0, -0.6, 9.5, STACK, [[2.25, -0.8]], 0.35, 0.09); aerial(m, T, 2.5, -2.4, ROOF, 1.5); } }),
  992434197: house({ u0: 6.3, u1: 12.0, up: [7.9, 10.15], low: [10.15], doors: [7.9], back: [[6.3, 8.1, -8.2, CREAM], [8.1, 12.0, -12.8, CREAM]], rear: [[10.6, 6.6, 7.7]], wing: [[9.3, 11.9, -21.2, [5.9, 5.2], RENDER, -12.8]], seed: 3, more(m) { plate(m, 8.95, 4.68, SILL); drain(m, 11.9); } }),
  992434195: house({ u0: 12.0, u1: 20.2, up: [14.25, 16.4, 18.45], low: [14.2, 18.4], doors: [16.35], back: [[12.0, 16.0, -8.1, CREAM], [16.0, 20.2, -4.2, STACK]], rear: [[14.6, 6.6, 7.8], [18.2, 6.6, 7.8]], wing: [[16.05, 20.1, -8.0, [6.3, 5.6], STACK, -4.2]], seed: 4, more(m) { plate(m, 17.05, 4.9); drain(m, 20.1); stack(m, T, 19.3, 20.1, -1.9, -1.0, 10.3, STACK, [[19.5, -1.45], [19.9, -1.45]], 0.45); } }),
  992434192: house({ u0: 20.2, u1: 27.2, up: [21.95, 23.9, 25.8], low: [21.95, 25.3], doors: [23.7], back: [[20.2, 27.2, -8.3, STACK]], rear: [[25.5, 6.6, 7.8], [23.0, 6.6, 7.8]], seed: 5, more(m) { nearPavement(m, T, 8, 10); } }),
  992434191: house({ u0: 27.2, u1: 32.3, up: [28.6, 30.95], low: [30.6], doors: [28.4], back: [[27.2, 32.3, -8.3, RENDER]], rear: [[30.7, 6.8, 7.8, 0.6], [28.6, 6.8, 7.8, 0.6]], wing: [[29.2, 32.25, -13.4, [6.4, 5.6], RENDER, -8.3]], seed: 6, more(m) { stack(m, T, 31.5, 32.25, -8.25, -7.2, 10.5, RENDER, [[31.87, -7.95], [31.87, -7.5]], 0.45); } }),
  992434189: house({ u0: 32.3, u1: 37.3, up: [34.0, 36.4], low: [33.8], doors: [36.3], back: [[32.3, 37.3, -8.3, RENDER]], rear: [[35.0, 6.8, 7.8, 0.6], [33.4, 6.8, 7.8, 0.6]], wing: [[32.35, 37.25, -13.5, [6.4, 5.6], RENDER, -8.3]], seed: 7, more(m) { stack(m, T, 32.4, 33.3, -1.7, -0.9, 10.35, RENDER, [[32.65, -1.3], [33.05, -1.3]], 0.4); aerial(m, T, 36.9, -3.2, ROOF, 1.8); } }),
  232699833: house({ u0: 37.3, u1: 45.2, up: [38.9, 41.0, 43.1], low: [38.6, 42.9], doors: [40.8], back: [[37.3, 41.0, -8.3, RENDER], [41.0, 44.0, -11.2, RENDER], [44.0, 45.2, -8.3, RENDER]], rear: [[39.4, 6.8, 7.8, 0.6], [43.2, 6.8, 7.8, 0.6]], wing: [[37.35, 40.9, -13.4, [6.4, 5.6], RENDER, -8.3], [40.9, 45.1, -24.1, [5.3, 5.3], RENDER, -11.2]], seed: 8, more(m) { nearPavement(m, T, 10, 13); plate(m, 41.55, 4.9); drain(m, 45.1); stack(m, T, 37.5, 38.2, -8.2, -7.3, 10.5, RENDER, [[37.85, -7.75]], 0.45); stack(m, T, 44.3, 45.15, -1.5, -0.6, 9.75, RENDER, [[44.5, -1.05], [44.95, -1.05]], 0.5, 0.19); } }),
  992434187: house({ u0: 45.2, u1: 53.4, up: [46.75, 48.9, 51.2], low: [46.65, 51.1], doors: [48.87], back: [[45.2, 53.4, -8.5, CREAM]], rear: [[52.3, 6.5, 7.7], [50.9, 6.5, 7.7], [48.7, 6.5, 7.7]], seed: 9, more(m) { plate(m, 49.7, 4.9); drain(m, 53.3); stack(m, T, 52.5, 53.3, -8.4, -7.5, 10.4, RENDER, [[52.9, -7.95]], 0.4); aerial(m, T, 47.7, -2.6, ROOF, 2.2); } }),
};
// The last house, joined to the post office: drawn with that one's own building.
export const lastHouse = house({ u0: 53.4, u1: 61.45, up: [55.05, 57.2, 59.4], low: [54.85, 59.25], doors: [57.2], back: [[53.4, 60.3, -8.8, RENDER], [60.3, 61.45, -5.0, RENDER]], rear: [[57.5, 6.4, 7.8, 0.9], [56.0, 6.4, 7.8, 0.9]], seed: 10, more(m) { nearPavement(m, T, 13, 17); stack(m, T, 53.9, 54.8, -1.6, -0.8, 9.9, RENDER, [[54.15, -1.2], [54.55, -1.2]], 0.4); } });

const AT = [6.05, 6.43, 6.74, 7.12, 7.37, 7.73, 8.02]; // where each letter begins, along the curve

function corner(m) {
  const fine = m.level > 1, near = m.level > 2, u0 = -1.1, u1 = BEND.after(1.2), shop = { split: [], grid: [5, 4], curtains: false }, glass = (a, b) => ({ u0: a, u1: b, y0: 3.81, y1: 5.76, style: shop, make: 'casement', ajar: false, deep: 0.1, sill: false, paint: WHITE }), win = [3.48, 5.5], side = [BEND.after(-2.02), BEND.after(-0.3)], door = { u0: 5.97, u1: 7.72, y0: 3.3, y1: 5.76, style: null, deep: 0.32, sill: false };
  BEND.draw(m, (w, f) => {
    const box = (...q) => w.box(f, ...q, { under: true });
    face(w, f, u0, u1, [sash(0.87, 0.84, 6.68, 8.18, SASH), sash(0.24, 0.82, 4.0, 5.41, SASH), sash(2.03, 0.82, 4.0, 5.41, SASH), sash(7.06, 0.94, 6.68, 8.18, { ...SASH, net: 'full' }), sash(BEND.after(-0.45), 0.9, 6.68, 8.18, SASH), glass(...win), glass(...side), door], 1);
    // the shop below: a plain frieze on columns, under a long ledge of stone that runs round the corner
    for (const [a, b] of [[2.95, 4.5], [4.5, 5.9], [5.9, 7.2], [7.2, 8.6], [8.6, 9.9], [9.9, BEND.after(1.0)]]) box(a + 0.003, b - 0.003, 0, 0.05, 5.78, 6.25, SMOOTH); box(2.72, BEND.after(1.05), 0, 0.3, 6.29, 6.42, LEDGE); box(2.8, BEND.after(1.0), 0, 0.2, 6.24, 6.29, LEDGE);
    halfColumn(w, f, 5.76, 0.2, 3.1, 5.78, SMOOTH); halfColumn(w, f, 8.05, 0.25, 3.1, 5.78, SMOOTH); for (const [a, b] of [[3.0, 3.44], [BEND.after(-0.22), BEND.after(0.1)]]) { box(a, b, 0, 0.07, 3.0, 5.62, SMOOTH); box(a - 0.05, b + 0.05, 0, 0.13, 5.62, 5.78, SMOOTH); }
    for (const [a, b] of [win, side]) { box(a - 0.05, b + 0.05, -0.05, 0.09, 3.74, 3.82, WHITE); if (near) for (let i = 0; i < 9; i++) { const c = (b - a) / 5, x = a + c * (i % 5) + 0.09; w.box(f, x, x + 0.2, -0.066, -0.062, i < 5 ? 3.94 : 4.42, i < 5 ? 4.24 : 4.72, of('render', [0xe6e6df, 0xd9d3a0, 0xcfd9e2, 0xe2d8c8][(i * 3) % 4])); } }
    // its blue doorway: a side light, a light over it, a glazed leaf that stands open
    const o = -0.3, { u0: a, u1: b } = door; w.flat(f, [[a, o - 0.02, 3.3], [b, o - 0.02, 3.3], [b, o - 0.02, 5.76], [a, o - 0.02, 5.76]], [0, 1, 0], DARK); for (const [p, q, y, z] of [[a, a + 0.1, 3.35, 5.76], [6.42, 6.53, 3.35, 5.76], [b - 0.2, b, 3.35, 5.76], [a, b, 5.66, 5.76], [a, b, 5.2, 5.32], [a + 0.1, 6.42, 3.35, 3.95]]) w.box(f, p, q, o - 0.02, o + 0.1, y, z, BLUE, { under: true });
    if (fine) { for (const u of [6.85, 7.2]) w.box(f, u - 0.015, u + 0.015, o - 0.01, o + 0.04, 5.32, 5.66, BLUE); w.box(f, 6.95, 7.5, o - 0.015, o + 0.01, 3.38, 3.98, BLUE); for (const u of [6.95, 7.43]) w.box(f, u, u + 0.07, o - 0.015, o + 0.01, 3.98, 5.2, BLUE); for (let i = 1; i < 4; i++) w.box(f, 7.02 + i * 0.105, 7.03 + i * 0.105, o - 0.015, o + 0.005, 3.98, 5.2, WHITE); for (let i = 1; i < 5; i++) w.box(f, 7.02, 7.43, o - 0.015, o + 0.005, 3.98 + i * 0.245, 3.99 + i * 0.245, WHITE); w.box(f, 6.16, 6.38, o - 0.01, o, 4.5, 4.8, of('render', 0xcfd8d4)); w.box(f, 6.16, 6.38, o - 0.01, o, 4.1, 4.4, of('render', 0xd8cf9c)); }
    box(a - 0.02, b + 0.06, -0.3, 0.22, 2.9, 3.34, SILL);
    if (fine) { // the name on its rail over the ledge, and a coat of arms in the parapet
      box(5.95, 8.45, 0.17, 0.25, 6.45, 6.49, WHITE); 'mumfordx'.slice(0, 7).split('').forEach((c, i) => { const wide = { m: 0.33, u: 0.26, f: 0.195, o: 0.305, r: 0.237, d: 0.27 }[c]; for (const [q, look] of [[0.2, SILL], [0.24, WHITE]]) lettering(w, f, `mumford ${c}`, { mid: AT[i] + wide / 2, o: q, y: 6.49, high: 0.32, wide, look }); });
      const c = 7.03, y = 9.0, R = 0.23, ring = (r, q, l, n = 14) => w.flat(f, Array.from({ length: n }, (_, i) => { const t = (2 * Math.PI * i) / n; return [c + r * Math.cos(t), q, y + r * Math.sin(t)]; }), [0, 1, 0], l); ring(R, 0.07, of('concrete', 0x5d554b)); ring(R * 0.8, 0.074, of('concrete', 0x8b8072)); w.flat(f, [[c - 0.1, 0.082, y + 0.1], [c - 0.1, 0.082, y - 0.02], [c, 0.082, y - 0.14], [c + 0.1, 0.082, y - 0.02], [c + 0.1, 0.082, y + 0.1]], [0, 1, 0], of('concrete', 0x5d554b));
    }
  });
  if (fine) { bentPipe(m, P, [[3.2, 0.07, 9.5], [3.2, 0.07, 6.5], [2.55, 0.07, 6.44], [2.55, 0.07, 5.98]], PIPE, 0.024); if (near) leafedNoticeCase(m, T, 0.7, 1.72, 4.22, 4.95, { leaves: 2, look: BLUE }); m.box(T, 0.28, 0.66, 0.01, 0.07, 4.1, 5.05, WHITE, { under: true }); }
  for (const [a, b, top] of [[-1.05, -0.4, 10.05], [3.25, 3.9, 10.12]]) { ashlar(m, P, { u0: a, u1: b, o: 0.05, y0: 9.1, top: [[a, top - 0.12], [b, top - 0.12]] }, { ...FACE, seed: 30 }); stack(m, P, a, b, -0.6, 0.045, top, STACK, [[(a + b) / 2, -0.28]], 0.85, 0.15); m.box(P, a + 0.06, b - 0.06, -0.54, 0.0, top, top + 0.07, COPE, { back: true }); } if (fine) turnedPot(m, P, 2.25, -1.1, [[0.12, ROOF], [0.11, 9.6], [0.13, 9.62], [0.13, 9.68], [0.01, 9.66]], CLAY);
  flagstaff(m, BEND.at(7.75, -0.7), 0, 0, ROOF, 12.7, { flag: [1.0, 0.55], turn: 0.5, r: 0.05 });
  // the roof behind the parapet, and the back; what is left of the corner is the white shop's
  const W = (u, o) => { const [x, , z] = P.at(u, o, 0), d = [x - T.x, z - T.z]; return [d[0] * T.t[0] + d[1] * T.t[1], d[0] * T.n[0] + d[1] * T.n[1]]; }, rim = [-1.1, 2, 5.4, 6.2, 7.0, 7.8, 8.6, BEND.after(0), u1].map((u) => { const g = BEND.at(u, -0.28); return [(g.x - T.x) * T.t[0] + (g.z - T.z) * T.t[1], (g.x - T.x) * T.n[0] + (g.z - T.z) * T.n[1]]; });
  const shopEnd = W(-2.95, 0), bend = [-1.9, -13.1], ringT = [...rim, [1.2, -8.2], [4.5, -8.2], [4.6, -13.0], bend, shopEnd, W(-1.1, 0)], mid = [-0.6, -7.5]; ringT.forEach((p, i) => { const q = ringT[(i + 1) % ringT.length]; m.flat(T, [[...mid, ROOF], [...p, ROOF], [...q, ROOF]], [0, 0, 1], FELT); });
  const plain = (p, q, look, holes = [], foot = FOOT, top = 9.02) => { const a = T.at(...p, 0), b = T.at(...q, 0), g = new Frame(a[0], a[2], b[0] - a[0], b[2] - a[2]), L = Math.hypot(b[0] - a[0], b[2] - a[2]); m.wall(g, { u0: 0, u1: L, y0: foot, top: [[0, top], [L, top]], look, holes }); };
  plain(bend, shopEnd, RENDER); 
  // the white shop next door, where it stands on this plot: a sash over a stone beam, and under that its glass front (P189)
  plain(shopEnd, W(-1.1, 0), RENDER, [sash(1.33, 0.56, 6.78, 7.92, SASH)], 6.5, 8.95); ashlar(m, P, { u0: -2.95, u1: -1.1, y0: 5.85, top: [[-2.95, 6.5], [-1.1, 6.5]] }, { ...FACE, seed: 40 }); m.flat(P, [[-2.95, 0, 5.85], [-1.1, 0, 5.85], [-1.1, -0.2, 5.85], [-2.95, -0.2, 5.85]], [0, 0, -1], SMOOTH); m.window(P, -0.15, { u0: -2.95, u1: -1.1, y0: 3.3, y1: 5.85, style: { split: [0.5], curtains: false }, make: 'casement', ajar: false, paint: WHITE }); m.box(P, -2.95, -1.1, -0.15, 0, FOOT, 3.3, SILL); m.box(P, -1.24, -1.1, -0.15, 0.02, 3.3, 5.85, WHITE);
  if (near) m.box(P, -1.98, -1.3, -0.08, -0.07, 3.75, 4.75, of('render', 0xd9dad6)); plain([4.6, -13.0], bend, RENDER, [{ u0: 2.4, u1: 3.4, y0: 6.6, y1: 7.7, style: 'pair' }]); plain([4.5, -8.2], [4.6, -13.0], RENDER); plain([1.2, 0], [1.2, -8.2], FAR, [], FOOT, 9.25); plain([1.2, -8.2], [4.5, -8.2], FAR); m.flat(P, [[-1.1, 0, FOOT], [-1.1, -0.3, FOOT], [-1.1, -0.3, 9.25], [-1.1, 0, 9.25]], [-1, 0, 0], FAR);
}

export const MUMFORDS = { 992434200: built(corner, (m) => { nearPavement(m, T, 0, 8); giveWay(m, T); }), ...HOUSES };
