// The white house below Buzza Tower, on the hill's north side: a low rendered house under slates with red tiles along its ridges, two gabled dormers to each side, a wing to the north and a lower block at its east end.
// Read from P472 (a long lens from the north-east) and P131 (from the Strand), solved together with the laser survey; P1610 shows a south dormer and the mast past the tower, P127 the west side from far off. Heights are metres over mean sea level.
// Frame: u along the south wall from the west, o out to the south, so what the photographs show is mostly behind: the walls to the north are at o -8.7 and -12.
// Judged: the whole south side below the eaves, which its hedge hides in every photograph (windows like those to the north, a door between), the east end, what stands under the north wall behind the bushes, and the small west window.
import { Frame } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { built, gloss, of, xz } from '../kit/basics.js';
import { bargeLine, crest, eaveBoards, hippedRoof, slatedDormer } from '../kit/roofs.js';
import { downpipe, steelFlue } from '../kit/fittings.js';
import { paintedBoards } from '../kit/walls.js';

const F = new Frame(661.02, -400.059, 15.475, -1.652), W = 0.548, UW = 4.446, E1 = 13.567, E2 = 15.552, S = 0.457, N = -8.695, N2 = -6.591, NW = -11.971, EAVE = 30.057, MID = (W + UW) / 2, LOW = 24.6;
const CREAM = of('render', 0xefe9dc), WHITE = gloss(0xf3f2ee), BLUE = of('boards', 0x4b5460), RED = of('concrete', 0x84604a), LEAD = gloss(0xc9ccca), SILL = of('concrete', 0x77797a), BAND = of('render', 0x8f959b), SHADE = of('concrete', 0x3a3a39), TILE = { slate: [0x65676a, 0x6e6f71, 0x5c5e62, 0x757473], growth: [0x857c68, 0x78715f], wide: 0.3, gauge: 0.22 };
const light = (split, vent) => ({ style: { split: [split], vent: [vent, 0] }, paint: WHITE, deep: 0.1, sill: false, frame: 0.06 }), sill = (m, g, h) => { if (m.level > 1) m.box(g, h.u0 - 0.08, h.u1 + 0.08, -0.05, 0.08, h.y0 - 0.1, h.y0, SILL, { under: true }); };
const side = (m, g, wall, holes = []) => { m.wall(g, { look: CREAM, holes, ...wall }); for (const h of holes) if (h.style !== 'door') sill(m, g, h); }, flat = (u0, u1, y = EAVE) => [[u0, y], [u1, y]];

function house(m) {
  const f = F, near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, north = f.back(0, N), wingN = f.back(0, NW), wingE = f.across(UW, 0, 1), west = f.across(W, 0, -1);
  // the north wall on its first floor, standing out over the shade beneath
  side(m, north, { u0: -E1, u1: -UW, y0: 27.65, top: flat(-E1, -UW) }, [{ u0: -6.65, u1: -4.92, y0: 28.35, y1: 29.8, ...light(0.29, 0.76) }, { u0: -10.62, u1: -8.88, y0: 28.35, y1: 29.8, ...light(0.27, 0.76) }, { u0: -12.25, u1: -11.8, y0: 28.88, y1: 29.75, style: 'tall', paint: WHITE, deep: 0.1, sill: false }]);
  m.flat(f, [[UW, N, 27.65], [E1, N, 27.65], [E1, N + 1.6, 27.65], [UW, N + 1.6, 27.65]], [0, 0, -1], SHADE); m.wall(f.back(0, N + 1.6), { u0: -E1, u1: -UW, y0: LOW, top: flat(-E1, -UW, 27.65), look: SHADE }); m.box(f, UW, E1, N + 0.05, N + 0.25, LOW, 26.75, CREAM, { back: true });
  // the wing
  side(m, wingN, { u0: -UW, u1: -W, y0: LOW, top: [[-UW, EAVE], [-MID, 31.43], [-W, EAVE]] }, [{ u0: -3.7, u1: -1.5, y0: 28.45, y1: 29.8, ...light(0.23, 0.76) }, { u0: -3.0, u1: -1.9, y0: 25.75, y1: 27.55, style: { split: [0.5], vent: [0.83, 0.83] }, paint: WHITE, deep: 0.1, sill: false }]);
  if (some) { const b = (u0, u1, y0, y1, l, o = 0.03) => m.box(wingN, u0, u1, 0, o, y0, y1, l, { under: true }); b(-3.2, -3.0, 25.75, 27.75, BAND, 0.02); b(-1.9, -1.65, 25.75, 27.75, BAND, 0.02); b(-3.0, -1.9, 27.55, 27.75, BAND, 0.02); b(-UW, -W, 27.8, 27.88, CREAM, 0.035); }
  paintedBoards(m, wingN, 0.012, -UW + 0.02, -W - 0.02, 30.03, 31.44, BLUE, [], [[-UW + 0.02, 30.04], [-MID, 31.44], [-W - 0.02, 30.04]]);
  side(m, wingE, { u0: -N - 1.6, u1: -NW, y0: LOW, top: flat(-N - 1.6, -NW) }, [{ u0: 9.05, u1: 11.15, y0: 28.45, y1: 29.85, ...light(0.38, 0.76) }, { u0: 10.2, u1: 11.1, y0: 25.75, y1: 27.6, style: 'door', leaf: 'plank', paint: gloss(0x4a4d4c), frame: gloss(0x4a4d4c), deep: 0.25, sill: false, step: false }]);
  side(m, west, { u0: NW, u1: S, y0: LOW, top: flat(NW, S) }, [{ u0: -10.6, u1: -9.2, y0: 27.95, y1: 29.85, style: 'door', leaf: 'glazed', leaves: 2, paint: WHITE, deep: 0.12, sill: false, step: false }, { u0: -5.2, u1: -4.4, y0: 28.8, y1: 29.75, style: 'tall', paint: WHITE, deep: 0.1, sill: false }]);
  if (some) { m.box(f, W - 1.1, W, -10.9, -8.9, LOW, 27.93, of('concrete', 0x9a968d)); }
  // the south wall, and the lower block's three sides
  side(m, new Frame(...xz(f, 0, S), ...f.t), { u0: W, u1: E2, y0: 27, top: flat(W, E2) }, [{ u0: 2.2, u1: 3.95, y0: 28.75, y1: 29.8, ...light(0.29, 0.76) }, { u0: 6.2, u1: 7.1, y0: 27.98, y1: 29.85, style: 'door', leaf: 'half', paint: WHITE, deep: 0.12, sill: false }, { u0: 9.1, u1: 10.85, y0: 28.75, y1: 29.8, ...light(0.29, 0.76) }]);
  side(m, f.across(E2, 0, 1), { u0: -S, u1: -N2, y0: LOW, top: flat(-S, -N2) }); side(m, f.back(0, N2), { u0: -E2, u1: -E1 + 0.05, y0: LOW, top: flat(-E2, -E1 + 0.05) }); side(m, f.across(E1, 0, 1), { u0: -N2 - 0.05, u1: -N, y0: 27.65, top: flat(-N2 - 0.05, -N) });

  // roofs: the main one hipped at both ends, the block's running into it, the wing's too
  const grown = lichen({ ridge: 0.3, all: 0.06, seed: 4 }), roof = { ...TILE, grown, over: 0.15, eave: EAVE, fascia: WHITE };
  hippedRoof(m, f, { ...roof, u0: W, u1: E1, o0: S, o1: N, R: [[4.264, -4.12], [9.269, -4.12]], top: 33.12, hips: RED, seed: 3 });
  const B = (N2 + S) / 2; hippedRoof(m, f, { ...roof, u0: E1 + 0.15, u1: E2, o0: S, o1: N2, R: [[10.1, B], [12.242, B]], top: 32.492, sides: ['front', 'right', 'back'], hips: (name, k) => (name === 'front' && !k ? null : name === 'back' && k ? LEAD : RED), seed: 9 });
  const run = 1.949 + 0.15, slope = (31.488 - EAVE) / 1.949, foot = EAVE - 0.15 * slope, hang = Math.hypot(run, 31.488 - foot);
  for (const [way, s] of [[-1, 1], [1, -1]]) { const g = f.across(MID, 0, way), end = (v) => -6.4 - (2.3 * v) / hang, out = NW - 0.15; slated(m, g, { left: (v) => (s > 0 ? out : -end(v)), right: (v) => (s > 0 ? end(v) : -out), top: [0, 31.488], foot: [run, foot], ...TILE, grown, seed: 14 + s }); const a = s > 0 ? out : 8.8, b = s > 0 ? -8.5 : -out; eaveBoards(m, g, a, b, run, foot, { look: WHITE, spout: WHITE }); if (some) m.flat(g, [[a, 0, 31.44], [b, 0, 31.44], [b, run, foot - 0.04], [a, run, foot - 0.04]], [0, -slope, -1], WHITE); }
  bargeLine(m, wingN, [[-MID - run, foot + 0.04], [-MID, 31.53], [-MID + run, foot + 0.04]], 0.16, 0.18, WHITE); crest(m, f, [MID, NW - 0.15, 31.52], [MID, -6.5, 31.52], RED, 0.085); if (fine) m.mesh.bar(f.at(UW + 0.1, N - 0.1, EAVE), f.at(MID, -6.5, 31.49), 0.05, LEAD, 5);
  // the dormers, a pair to each side
  for (const [g, s, face] of [[f.back(0, 0), -1, 7.534], [f, 1, -0.7]]) for (const d of [8.95, 4.974]) slatedDormer(m, g, { mid: s * d, half: 0.95, face, back: s < 0 ? 4.25 : -3.95, foot: s < 0 ? 30.7 : 30.7, eave: 32.35, top: 33.02, win: { half: 0.6, y0: 31.1, y1: 32.33 }, clad: BLUE, cheeks: of('slate', 0x6f6860), slates: { ...TILE, grown }, board: WHITE, ridge: RED, seed: 20 + d });
  // pipes, a flue behind the ridge, and the mast with its long white whip
  downpipe(m, north, -7.3, 0, 27.7, 29.85, WHITE); if (fine) { steelFlue(m, f, 10.9, -1.6, 31.9, 32.75); const at = (y) => f.at(4.95, -0.95, y); m.mesh.bar(at(30.9), at(34.4), 0.022, gloss(0x4b4f52, 'black'), near ? 8 : 4); m.mesh.bar(at(34.4), at(36.5), 0.011, WHITE, near ? 6 : 3); }
}
export const BELOW_BUZZA_TOWER = { 233003455: built(house) };
