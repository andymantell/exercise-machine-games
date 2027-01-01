// The Waiting Room by the quay, St Agnes, read from P90 (from over the quay to the north-east), P7 (from over the water to the north) and the laser survey: one white hut under a pale, lichened roof,
// which the map draws as three side by side (OpenStreetMap 234967159, where it is drawn, 1427611198 and 1427611197). Its north end is open under the gable: a room at the left, a way in at the right.
// W: its middle, u along the ridge to the north, o out to the east. Heights are metres over mean sea level. The colours are P90's: in P7 the whole north end lies in blue shade.
// Judged: the west and south sides, the door at the back of the open part, and how far that runs to the west, which bushes hide.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, of, outward } from '../kit/basics.js';
import { grow } from '../kit/planting.js';
import { laidUpBoat } from '../kit/quayside.js';
import { bargeBoard, slatePitch } from '../kit/roofs.js';
import { ridge } from '../kit.js';
import { uprightBoards } from '../kit/walls.js';

const W = new Frame(-1646.93, 1462.8, 0.1409, -0.99), N = 2.72, S = -2.78, E = 4.8, TOP = 11.32, EAVE = 9.4, EDGE = 4.98, K = (TOP - EAVE) / EDGE, FOOT = 5.9, ROOM = 1.4, IN = 1.25, CEIL = 9.3, box = edged(0.008);
const WALL = of('render', 0xe7e7e1), WHITE = gloss(0xeeeeea), DARK = of('boards', 0x4c5864), GABLE = [0x4f5b66, 0x47525d, 0x566370, 0x4b5761], SLATES = { thick: 0.014, slate: [0x958e82, 0x9b9387, 0x8e867b, 0xa1998d], growth: [0xaea797, 0xa49982, 0x857b6e] };
const light = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [] }, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.08, ajar: false, sill: false, ...more });

function hut(m) {
  const f = W, some = m.level > 0.5, fine = m.level > 1, P = f.back(0, 0), y = (o) => TOP - K * Math.abs(o) - 0.06, line = [[-E, y(E)], [0, TOP - 0.06], [E, y(E)]], { g, s } = outward(f, N, 1), at = (a, b) => [s * a, s * b].sort((p, q) => p - q);
  m.wall(f, { u0: S, u1: N, o: E, y0: FOOT, top: [[S, y(E)], [N, y(E)]], look: WALL, holes: some ? [light(-2.5, -1.62, 7.85, 9.0), light(0.05, 1.0, 7.85, 9.0), light(1.4, 2.3, 7.85, 9.0)] : [] });
  m.wall(P, { u0: -N, u1: -S, o: E, y0: FOOT, top: [[-N, y(E)], [-S, y(E)]], look: WALL }); const q = outward(f, S, -1); m.wall(q.g, { u0: -E, u1: E, y0: FOOT, top: line, look: WALL });
  // the north end: the room's wall with its wide window, the gable boarded above, and the open part under it
  const [a, b] = at(ROOM, E), [c, d] = at(-E, ROOM), [w0, w1] = at(2.0, 4.0); m.wall(g, { u0: a, u1: b, y0: FOOT, top: [[a, CEIL], [b, CEIL]], look: WALL, holes: some ? [light(w0, w1, 8.1, 9.1, { style: { split: [], grid: [1, 2] } })] : [] });
  const cut = [[-E, CEIL - 0.06], [E, CEIL - 0.06]], flat = [[-E, 0, CEIL - 0.06], [E, 0, CEIL - 0.06], [E, 0, y(E)], [0, 0, TOP - 0.06], [-E, 0, y(E)]]; if (fine) uprightBoards(m, g, { u0: -E, u1: E, o: 0.012, y0: cut[0][1], top: line, tones: GABLE, look: DARK, wide: 0.16, seed: 3, from: 2 }); m.flat(g, flat, [0, 1, 0], DARK); m.flat(g, flat.map(([u, , h]) => [u, -0.05, h]), [0, -1, 0], DARK);
  const back = outward(f, IN, 1).g, [e0, e1] = at(-3.7, -2.8); m.wall(back, { u0: c, u1: d, y0: FOOT, top: [[c, CEIL], [d, CEIL]], look: WALL, holes: some ? [{ u0: e0, u1: e1, y0: 7.12, y1: 9.1, style: 'door', leaf: 'boards', paint: gloss(0xb9bfc0, 'grey'), frame: WHITE, sill: false, step: false, deep: 0.08 }] : [] });
  m.wall(new Frame(f.at(0, ROOM, 0)[0], f.at(0, ROOM, 0)[2], -f.t[0], -f.t[1]), { u0: -N, u1: -IN, y0: FOOT, top: [[-N, CEIL], [-IN, CEIL]], look: WALL }); m.flat(f, [[IN, -E, CEIL - 0.02], [N, -E, CEIL - 0.02], [N, ROOM, CEIL - 0.02], [IN, ROOM, CEIL - 0.02]], [0, 0, -1], DARK);
  m.flat(f, [[IN, -E + 0.02, 7.1], [N, -E + 0.02, 7.1], [N, ROOM, 7.08], [IN, ROOM, 7.08]], [0, 0, 1], of('concrete', 0xb4aea0)); m.wall(g, { u0: c, u1: d, y0: FOOT, top: [[c, 7.08], [d, 7.08]], look: of('concrete', 0xa8a294) });
  m.flat(f, [[IN, -E + 0.03, FOOT], [N, -E + 0.03, FOOT], [N, -E + 0.03, CEIL], [IN, -E + 0.03, CEIL]], [0, 1, 0], WALL); if (fine) box(m, g, Math.min(s * (ROOM + 0.02), s * (ROOM - 0.1)), Math.max(s * (ROOM + 0.02), s * (ROOM - 0.1)), -0.1, 0.02, 7, CEIL, WHITE);
  // the roof
  for (const w of [1, -1]) slatePitch(m, f, { u0: S - 0.12, u1: N + 0.14, top: [0, TOP], foot: [w * EDGE, EAVE], kind: SLATES, grown: lichen({ ridge: 0.4, all: 0.22, seed: 4 + w }), seed: 8 + w, wide: 0.42, gauge: 0.3, fascia: WHITE, high: 0.15, spout: WHITE, trough: w > 0 });
  ridge(m, f, S - 0.12, N + 0.14, 0, TOP + 0.05, K, of('concrete', 0xa09a8c), { r: 0.1, long: 0.5 }); for (const [u, w] of [[S - 0.13, -1], [N + 0.15, 1]]) for (const o of [EDGE, -EDGE]) bargeBoard(m, f, [u, 0, TOP + 0.03], [u, o, EAVE + 0.03], [w, 0], WHITE, 0.17);
}

// What lies round it: an open boat along the east wall, a small white one on the grass by the concrete
function boats(m) {
  if (m.level < 1) { m.box(W, -4, 1.6, 5.25, 6.85, 6.4, 7.45, of('render', 0xb5ad98), { back: true }); m.box(W, 7.1, 8.7, 6.6, 8.0, 6.4, 7.0, of('render', 0xe0e0dc), { back: true }); return; } laidUpBoat(m, W, -1.2, 6.05, 6.62, { long: 5.9, beam: 1.7, deep: 0.62, turn: 0.04, look: of('render', 0xd9d4c4), inside: of('render', 0x8f958f), rail: of('boards', 0xb59a52), seed: 4 }); laidUpBoat(m, W, 7.9, 7.3, 6.55, { long: 2.4, beam: 1.4, deep: 0.5, turn: 2.2, look: of('render', 0xe9e9e6), inside: of('render', 0x5d6468), seed: 9 });
}

export const AGNES_WAITING_ROOM = { 234967159: built(hut, boats, (m) => grow(m, 'agneswaitingroom')), 1427611198: built(), 1427611197: built() };
