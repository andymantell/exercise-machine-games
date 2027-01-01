// The old low barn past the west end of the long white house by Signal Rock, Higher Town, St Martin's: brown stone under red clay tiles, the nearer two thirds a step higher than the rest, and a flat-roofed store built on behind.
// Read from P54 (2016) and P337 (1995), both from the air, laid on the laser survey of 2023, which alone gives the step in the ridge and the store's size (photo-tools/house).
// u runs along the side that looks south-west over the lane, from its north-west end; o out towards the lane. Metres over mean sea.
// Judged, not seen: every opening (a pixel is 20 to 30 cm here, and shrubs and shadow hide the walls), so only one boarded door to the yard is drawn.
import { Frame } from '../parts.js';
import { lichen, pantiles } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { flatRoom } from '../kit/porches.js';
import { gabledBlock, jambStones } from '../kit/walls.js';

const S = new Frame(2916.2, -5497.2, 0.735, 0.678), R = -2.06, STEP = 4.5;
const GRANITE = { tones: hexes([0xa08a76, 0x937e6b, 0xad9783, 0x877462]), look: of('coursed', 0x9a8673), mortar: of('concrete', 0xa3907c), high: [0.16, 0.34], long: [0.2, 0.62], rag: 0.04, joint: 0.016, swell: 0, rough: 0.012, split: 0.3, vary: 0.2 }, STONE = { stone: GRANITE, look: GRANITE.look, block: of('concrete', 0xa08f7e) };
const TILE = of('pantile', 0x9a5a45), LIME = of('limewash', 0xe4e0d6), BLUE = gloss(0x4f5d60, 'blue');
const lay = (m, f, { u0, u1, top, foot, seed }) => pantiles(m, f, { u0, u1, top, foot, clay: [0xa15b45, 0x96523e, 0xaa664e, 0x8a4d3b], growth: [0xa67a58, 0x937052, 0xb08a68], grown: lichen({ ridge: 0.2, all: 0.07, long: u1 - u0, seed }), under: 0x54291d, seed });

function barn(m) {
  const door = [{ u0: 9.3, u1: 10.3, y0: 31.6, y1: 33.4, style: 'door', leaf: 'boards', paint: BLUE, frame: BLUE, deep: 0.15, sill: false, step: false }], roof = { cover: TILE, crest: of('pantile', 0xa8644a), spout: null, lay, foot: 31.0 };
  const part = (u0, u1, top, more) => gabledBlock(m, S, { ...roof, u0, u1, ridge: [R, top], front: { o: -0.08, eave: [0.08, top - 1.35] }, back: { o: -4.04, eave: [-4.2, top - 1.35] }, ...more });
  part(0, STEP, 34.66, { over: [0.06, 0], seed: 3, walls: { front: STONE, back: STONE, left: STONE } });
  part(STEP, 12.2, 35.02, { over: [0.05, 0.06], seed: 9, walls: { front: { ...STONE, holes: door, blocks: jambStones(door) }, back: STONE, left: { ...STONE, foot: 33.0 }, right: STONE } });
}
const store = (m) => flatRoom(m, S, -0.25, 2.6, 4.0, 7.3, 31.2, 33.5, LIME, [], [], of('concrete', 0x77736c));
export const SIGNAL_ROCK_BARN = { 233563882: built(barn, store) };
