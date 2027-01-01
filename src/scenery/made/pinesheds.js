// The sheds on the bank behind Middle Town's glasshouse, St Martin's, under the pines: the long one of silver boards, the low one with a white glazed front below it, and what is left of a third, sunk in bracken.
// Read from P714 and P755 (from the yard, looking north), solved together with the glasshouse and the laser survey; P37 from the air for the long shed's roof.
// B is the long shed's south wall, G the glazed one's, H the sunk one's: u from the west end as the yard sees it, o out of it. Heights are metres over mean sea.
// Judged: every side but the south ones, which are all that any photograph shows; the glazed shed's roof; all of the sunk one but the curved sheet that stands out of the bracken, and the survey's height for it.
import { Frame } from '../parts.js';
import { chance } from '../kit.js';
import { built, edged, gloss, of } from '../kit/basics.js';
import { oldSheets } from '../kit/roofs.js';
import { endWall, uprightBoards } from '../kit/walls.js';
import { lightStrip } from '../kit/windows.js';

const SILVER = [0x85878b, 0x797b80, 0x929396, 0x706f74, 0x808085, 0x9a9a9a], GREEN = [0x7f8456, 0x8d9068, 0x6f774a, 0x989a80], BOARDS = of('boards', 0x838489), DARK = of('boards', 0x3a3735), WHITE = gloss(0xe6e7e4), EDGE = of('sheet', 0x3f3f40), box = edged(0.006);
const FURRED = [0x5c5b50, 0x535449, 0x656152, 0x4d4f45];

const B = new Frame(2105.88, -6183.17, 0.99891, 0.04653), S = { L: 6.88, d: -9.2, low: 18.71, high: 19.54, foot: 14.4 }, rise = (S.high - S.low) / S.L;
function boarded(m) {
  const near = m.level > 2, fine = m.level > 1, top = [[0, S.low], [S.L, S.high]], R = B.back(0, 0), y = (u) => S.low + rise * u;
  uprightBoards(m, B, { u0: 0.12, u1: S.L, y0: S.foot, top: [[0.12, y(0.12)], [S.L, S.high]], tones: SILVER, look: BOARDS, wide: 0.17, seed: 3 }); uprightBoards(m, B, { u0: 0, u1: 0.12, y0: S.foot, top: [[0, S.low], [0.12, y(0.12)]], tones: GREEN, look: of('boards', 0x7f8456), wide: 0.12, seed: 5 });
  const side = (tones, seed) => (g, w) => uprightBoards(m, g, { ...w, tones, look: BOARDS, wide: 0.17, seed }); endWall(m, B, 0, -1, [[S.d, S.low], [0, S.low]], side([...SILVER.slice(0, 4), GREEN[1]], 11), S.foot); endWall(m, B, S.L, 1, [[S.d, S.high], [0, S.high]], side(SILVER, 13), S.foot);
  uprightBoards(m, R, { u0: -S.L, u1: 0, o: -S.d, y0: S.foot, top: [[-S.L, S.high], [0, S.low]], tones: SILVER, look: BOARDS, wide: 0.17, seed: 17 });
  if (fine) for (const [u, w] of [[1.52, 0.1], [2.18, 0.07], [2.62, 0.09], [3.08, 0.06], [4.4, 0.08], [5.9, 0.07], [6.6, 0.1]]) box(m, B, u, u + w, 0.0, 0.035, S.foot, y(u) - 0.03, of('boards', [0xa9a8a5, 0x989899][Math.round(u * 10) % 2])); // paler battens where boards meet
  // one slope of dark corrugated sheets up to the east, and past the top the last sheets bent down over the edge
  const G = B.across(0, 0, -1), waves = near ? { pitch: 0.146, deep: 0.045 } : {}; oldSheets(m, G, { u0: S.d - 0.12, u1: 0.13, rows: [[-S.L - 0.06, S.high + 0.05], [-3.4, y(3.4) + 0.04], [0.14, y(-0.14) + 0.04]], tones: FURRED, wide: 1.0, seed: 7 }, waves);
  const bend = [[S.L + 0.05, S.high + 0.06], [S.L + 0.2, S.high - 0.02], [S.L + 0.3, S.high - 0.2], [S.L + 0.34, S.high - 0.5]]; for (let i = 1; i < bend.length; i++) { const [[a, p], [b, q]] = [bend[i - 1], bend[i]]; for (const s of [1, -1]) m.flat(B, [[a, 0.13, p], [b, 0.13, q], [b, S.d - 0.12, q], [a, S.d - 0.12, p]], [s * (p - q + 0.05), 0, s * (b - a)], EDGE); }
  m.flat(B, [[-0.14, 0.135, y(-0.14) - 0.02], [S.L + 0.06, 0.135, S.high - 0.01], [S.L + 0.06, 0.135, S.high + 0.06], [-0.14, 0.135, y(-0.14) + 0.06]], [0, 1, 0], EDGE);
  if (near) for (const [q, w, h, o] of [[1.2, 0.5, 0.07, -0.3], [2.1, 0.7, 0.05, -0.5], [0.6, 0.5, 0.05, -0.4]]) for (let i = 0; i < 90; i++) { const c = (k) => chance(i * 3.7 + k * 5.1 + q), u = q + (c(1) - 0.5) * w * 2, v = o + (c(2) - 0.5) * 0.9, a = c(3) * 6.28, l = 0.06 + 0.05 * c(4), P = (t, e) => [u + Math.cos(a) * t - Math.sin(a) * e, v + Math.sin(a) * t + Math.cos(a) * e, y(u) + 0.09 + h * c(5)]; m.flat(B, [P(-l, -0.004), P(l, -0.004), P(l, 0.004), P(-l, 0.004)], [0, 0, 1], of('render', [0x8a5236, 0x9b6344, 0x74432c][i % 3])); } // pine needles lying on it
  if (near) { const q = [[5.5, 0.02, 18.95], [5.54, 0.03, 18.7], [5.62, 0.03, 18.55], [5.7, 0.035, 18.62]]; for (let i = 1; i < q.length; i++) m.mesh.bar(B.at(...q[i - 1]), B.at(...q[i]), 0.014, i < 3 ? DARK : gloss(0x3f8fb0), 5); } // a scrap of rope on a nail
}

// A low shed boarded in the same grey, its front to the yard all glass in white frames, rising with the bank.
const G = new Frame(2105.68, -6177.15, 0.9985, 0.0547), W = { L: 3.15, d: -4.4, low: 16.5, high: 16.95, foot: 13.9, sill: 15.55 };
function glazed(m) {
  const y = (u) => W.low + ((W.high - W.low) * u) / W.L, fine = m.level > 1, near = m.level > 2, side = (seed) => (g, w) => uprightBoards(m, g, { ...w, tones: [...SILVER.slice(1, 4), GREEN[2]], look: BOARDS, wide: 0.13, seed });
  // the glass is drawn in a frame that climbs with the roof
  const T = { x: G.x, z: G.z, t: G.t, n: G.n, at: (u, o, h) => G.at(u, o, h + y(u) - W.low), across: (...q) => G.across(...q) }, panes = [[0.09, 0.62], [0.68, 1.2], [1.26, 1.78], [1.84, 2.34], [2.4, 2.9]];
  lightStrip(m, T, 0, { u0: 0, u1: W.L, y0: W.sill, y1: W.low - 0.03, panes, look: WHITE, slab: WHITE, rail: 0.07, seed: 4 }); uprightBoards(m, G, { u0: 0, u1: W.L, o: -0.01, y0: W.foot, top: [[0, W.sill], [W.L, W.sill + W.high - W.low]], tones: SILVER, look: BOARDS, wide: 0.13, seed: 9 });
  endWall(m, G, 0, -1, [[W.d, W.low], [0, W.low]], side(21), W.foot); endWall(m, G, W.L, 1, [[W.d, W.high], [0, W.high]], side(23), W.foot); uprightBoards(m, G.back(0, 0), { u0: -W.L, u1: 0, o: -W.d, y0: W.foot, top: [[-W.L, W.high], [0, W.low]], tones: SILVER, look: BOARDS, seed: 25 });
  const A = G.across(0, 0, -1); oldSheets(m, A, { u0: W.d - 0.08, u1: 0.1, rows: [[-W.L - 0.08, W.high + 0.02], [0.1, W.low - 0.005]], tones: FURRED, wide: 0.9, seed: 15 }, near ? { pitch: 0.1, deep: 0.03 } : {}); if (fine) m.flat(G, [[0, 0.02, W.low - 0.05], [W.L, 0.02, W.high - 0.05], [W.L, 0.02, W.high + 0.01], [0, 0.02, W.low + 0.01]], [0, 1, 0], WHITE);
}

// What the survey has as a roof a metre over the ground: sheets laid flat on a low frame, sunk in the bracken, and one bent sheet on top whose rounded back shows.
const H = new Frame(2105.05, -6170.55, 0.9995, 0.03), K = { L: 2.65, d: -4.2, foot: 14.1, top: 15.3, a: 1.3, b: 2.35, back: -2.3, rise: 0.62 };
function sunk(m) {
  const n = m.level > 2 ? 10 : m.level > 1 ? 6 : 4, w = (K.b - K.a) / 2, arc = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [K.a + w + w * Math.cos(a), K.top + K.rise * Math.sin(a) ** 0.8]; }), SHEET = [0x55585b, 0x4c4f52, 0x5e6164].map((h) => of('sheet', h)), PALE = of('sheet', 0xaeb2b1);
  m.box(H, 0, K.L, K.d, 0, K.foot, K.top, DARK, { back: true }); const A = H.across(0, 0, -1); oldSheets(m, A, { u0: K.d - 0.06, u1: 0.06, rows: [[-K.L - 0.06, K.top + 0.06], [0.06, K.top + 0.02]], tones: FURRED, wide: 0.9, seed: 31 }, {});
  for (let i = 1; i < arc.length; i++) { const [[a, p], [b, q]] = [arc[i - 1], arc[i]]; m.flat(H, [[a, -0.15, p], [b, -0.15, q], [b, K.back, q - 0.1], [a, K.back, p - 0.1]], [p - q, 0, b - a], SHEET[i % 3]); m.flat(H, [[a, -0.14, p - 0.045], [b, -0.14, q - 0.045], [b, -0.14, q + 0.01], [a, -0.14, p + 0.01]], [0, 1, 0], PALE); }
  m.wall(H, { u0: K.a, u1: K.b, o: -0.16, y0: K.top, top: arc.map(([u, y]) => [u, y - 0.03]), look: DARK }); m.wall(H.back(0, 0), { u0: -K.b, u1: -K.a, o: -K.back - 0.02, y0: K.top, top: arc.map(([u, y]) => [-u, y - 0.13]).reverse(), look: DARK });
}

export const PINE_SHEDS = { 233562821: built(boarded), 1329040014: built(glazed), 1329040013: built(sunk) };
