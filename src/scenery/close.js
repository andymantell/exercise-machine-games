// The things modelled in Blender (tools/close): each with real thickness, scanned surfaces and its own pictures. A light version made from the same model
// stands there on every machine. When the eye comes near, one that has power to spare changes to the full one, and an ordinary one to a middle one that has the same
// surfaces in smaller pictures (tools/close/mid.mjs).
//
// createClose(ctx, heightAt) resolves to { group, stands, update(camera), settle(camera) }. stands: the ground each covers, for the grass to keep off, unless it is `grown`: then grass comes up through it.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { SKY_GLSL } from '../sea/sky.js';
import RESTS from './made/rests.gen.js';
import EARTHCLIFFS from './made/earthcliffs.gen.js';

// name, where its origin stands (the stern of a boat, a gable of the hut), where it points from +x towards +z. y: its ground, when that is levelled or known from the 1 m survey,
// with rise and lean, how much it climbs forward and to its right (m a metre); else it is laid on the land as known when the game starts, 8 m cells, which only suits level places. since: the first year it could be there. lit: 'always' for one whose lamp is on all night: whatever of it is made of the material named glass glows (app/lamps.js has the light that falls round it, by `lights`). pale: the share of light the ground round it sends back, where that is sand or concrete.
// Read off the photograph from Cruthers Hill, the place of each found by meeting its pixels with the ground: good to about half a metre across the view and a metre along it.
const KAYAKS = [ // colour, the middle of it, which way it points, and how steeply it is stood on end
  [0xf0bd1c, 2993.2, -5270.4, 1.33],
  [0x2f69ad, 2992.5, -5270.3, 1.2],
  [0x9ed65a, 2990.9, -5270.7, 1.16],
  [0x2f9fc8, 2990.4, -5269.2, 1.1],
  [0x8cc6ea, 2989.4, -5268.6, 1.16],
  [0xf4f4f0, 3002.3, -5274.7, 1.0],
  [0xecdfc0, 3000.3, -5273.5, 1.17],
  [0xd84a78, 3030.9, -5238.4, 0.3],
  [0xd84a78, 3031.3, -5239.2, 0.35],
  [0x8cc6ea, 3031.4, -5241.2, 0.4],
  [0x2f9fc8, 3032.0, -5242.0, 0.35],
  [0xee5a28, 3045.6, -5252.4, 1.0],
  [0xee5a28, 3046.2, -5252.8, 1.03],
  [0xee5a28, 3046.8, -5253.2, 1.06],
  [0xee5a28, 3047.5, -5253.7, 1.09],
  [0xee5a28, 3048.1, -5254.1, 1.12],
  [0xee5a28, 3048.7, -5254.5, 1.15],
  [0x2f69ad, 357.6, -580.6, -1.0], // two on the beach below the Karma hotel
  [0xf0bd1c, 356.8, -580.4, -1.0],
];
// Small boats drawn up on Town Beach, where the photograph P24 had them, and two on Par Beach (P224), to a metre or two; the boats themselves are typical ones. The middle of each and which way it points; a punt's paint and length.
const TENDERS = [[372.4, -583.9, -1.9], [369, -582.6, -1.2], [364.8, -581.9, -2], [362.4, -581, -1.3], [335.7, -579.4, -1.5], [330.8, -579.9, -0.6], [312.6, -583.2, -1.6], [297.8, -584.3, -1.5], [268.8, -592, -1.7]];
const PUNTS = [[0xeeeeea, 370.7, -583.4, -2.6, 2.8], [0x3f8f92, 367.4, -582.4, -1.5, 2.6], [0x3f8f92, 351.5, -578.6, 0.3, 2.5], [0xe6dcc0, 341.8, -578.7, -1.7, 2.7], [0x3a6ea5, 323.9, -580.4, 0.1, 3], [0x2f6b4a, 317.2, -581, -1.2, 2.9], [0xa83228, 290, -586.2, 0.3, 2.6], [0xeeeeea, 283.8, -586.8, -1, 3], [0xeeeeea, 402.4, -592.1, -2.4, 3.1], [0xeeeeea, 378.1, -585.4, -2.5, 3.4], [0xeeeeea, 375.5, -595.8, -1.6, 3.2], [0xe6dcc0, 408.7, -597.2, -2.4, 2.9], [0xeeeeea, 424.1, -598.5, -2.6, 3.2], [0xeeeeea, 427.5, -600, -2.6, 3.2], [0xeeeeea, 3028.9, -5232.2, 1, 3.1], [0xeeeeea, 3029.8, -5234.4, 1.2, 2.9]];
// Boats laid up beside the toilet block at St Martin's campsite, solved from one photograph of about 2010, those farthest back to a metre or two: name, x, z of the stern, which way it points, its length, its paint or its cover's.
const LAID = [['cloaked', 1954.28, -6030.0, 1.44, 4.3, 0x24527f], ['cloaked', 1957.2, -6029.0, 1.55, 4.3, 0x26397c], ['cloaked', 1959.9, -6028.7, 1.39, 4.3, 0xd8d2bf], ['cloaked', 1962.99, -6026.9, 1.23, 4.3, 0x4a7fc0], ['cloaked', 1960.6, -6016.9, 3.1, 4.3, 0x4f8f78], ['rowdinghy', 1948.33, -6033.9, 2.61, 3.2],
  ['upturned', 1964.5, -6019.6, 2.3, 3.9, 0xe8c81e], ['upturned', 1957.2, -6023.4, 1.85, 3.9, 0xe6e6e2], ['upturned', 1969.5, -6017.6, 0.1, 3.9, 0xb0484a], ['drawnpunt', 1953.2, -6030.9, -0.68, 3.4, 0x1f6fb2], ['covered', 1968.7, -6024.1, -0.42, 4.2], ['white', 1971.5, -6020.6, 0.15, 4.4], ['trailer', 1960.9, -6033.2, 2.8, 4.2]];
// Boats drawn up across the sand along the foot of the dune below the campsite, laid out as in one photograph looking along them, whose camera is judged from the boats' own lengths: name, the middle of each, which way it points, its length, its sail's colour.
// The Laser with her sail up stands nearer the water, as in another. Kayaks between them: colour, middle, which way each points.
const BEACHED = [
  ['lasersail', 1959.5, -5943.4, -1.3, 4.23], ['laserlaid', 2019.3, -5947.6, 1.62, 4.23], ['board', 2015.6, -5948.1, -1.5, 3.4, 0xe9e6dc], ['furled', 2011.2, -5949.7, 1.5, 3.4, 0x7a3a94], ['furled', 2004.0, -5946.9, 1.72, 3.4, 0xb9d4e6], ['board', 2006.0, -5948.8, 1.45, 3.4, 0x2f9fc8], ['furled', 2000.0, -5950.5, 1.6, 3.4, 0x3f9fd8], ['furled', 1997.5, -5949.2, 1.5, 3.4, 0xc42a2c], ['laserlaid', 1993.0, -5949.0, 1.66, 4.23], ['furled', 1988.5, -5951.2, 1.55, 3.4, 0xd8402e], ['board', 1969.0, -5947.3, 1.7, 3.4, 0x3a6ea5], ['laserlaid', 1965.0, -5945.8, 1.5, 4.23], ['furled', 1961.0, -5946.2, 1.6, 3.4, 0xd9d4c4], ['furled', 1956.0, -5948.5, 1.48, 3.4, 0x2f69ad],
];
const BESIDE = [[0xe2391f, 2014.1, -5948.7, 1.7], [0x2f69ad, 2009.7, -5949.7, 1.52], [0x58b83a, 2008.4, -5950.9, 1.35], [0xf0a81c, 2002.0, -5950.7, 1.63], [0xf0a81c, 1996.2, -5952.4, 1.5], [0xf0bd1c, 2000.8, -5949.0, 1.68], [0xee7a28, 1994.6, -5953.0, 1.4], [0x8cc6ea, 1972.5, -5946.8, 1.58], [0xf4f4f0, 1970.8, -5945.0, 1.72], [0xf0bd1c, 1952.0, -5948.3, 1.5], [0xee5a28, 1950.8, -5949.9, 1.55]];
// Low cliffs of orange earth, unbroken along the edges that tools/scilly/earth.py finds in the laser survey: lengths of 10 m, lapped, each bent along the edge and drawn up to its height there (bend).
const LAP = 7.6, CLIFF = Object.values(EARTHCLIFFS).flatMap((line) => { const n = Math.ceil((line.length - 9) / LAP); return Array.from({ length: n + 1 }, (_, i) => { const from = 4.5 + ((line.length - 10) * i) / n, [x, z, y] = line[Math.round(from)]; return { name: i % 2 ? 'earthcliff2' : 'earthcliff', x, z, turn: 0, y, bend: { line, from, high: 3.9 } }; }); });
// Boats laid up along the hedge at the end of the cricket field by Par Beach, in the order P807 (2012) has them, on the grass with their bows to the field, two under green netting at the near end left out; the yellow one by the north wall and the one beyond the pavilion are off the aerial photograph P54 (2016): name, the stern of each, which way it points, its length, its paint or its cover's, how far it is chocked up, its size.
const PARKED = [['cloaked', 3034.68, -5308.30, -0.62, 6.2, 0x7ba4d8, -0.1, 1.5], ['cloaked', 3033.41, -5310.29, -0.68, 6.4, 0x1f5fd0, -0.1, 1.62], ['laidpilothouse', 3032.15, -5313.73, -0.5, 4.9, 0xf0efe9, 0.25, 0.8], ['trailer', 3030.61, -5316.80, -0.55, 4.2], ['laidcuddy', 3030.02, -5320.75, -0.5, 5.2, 0x1c2740, 0.35, 1.15],
  ['cloaked', 3024.00, -5328.32, -0.35, 3.4, 0x6f7f92, 0, 0.8], ['clinker', 3066.7, -5377.9, -0.44, 3.5, undefined, 0, 0.72], ['cloaked', 3003.3, -5357.6, -0.8, 5.5, 0x1f8ae0, 0, 1.28]];
// By the Flying Boat slip at New Grimsby: inflatables and a kayak along the foot of the trunks and at the slip's head (P1228), more beside the yard (P1210), two paddle boards under the boulders (P1222). The stern of each, as in LAID.
const FLYING_BOATS = [['inflatable', -1079.66, -4966.92, 0.44, 2.3], ['inflatable', -1080.27, -4964.85, 0.22, 2.3], ['kayak', -1081.23, -4963.89, 0.79, 3.4, 0x5fd02c], ['inflatable', -1081.73, -4961.00, 0.29, 2.3], ['inflatable', -1082.90, -4956.41, -0.89, 2.3], ['inflatable', -1083.74, -4952.66, 2.41, 2.3, 0x3c5a44],
  ['inflatable', -1068.89, -4974.62, 0.59, 2.3], ['kayak', -1061.75, -4973.15, 0.22, 3.4, 0x39b3ad], ['inflatable', -1059.27, -4971.19, 0.04, 2.3], ['inflatable', -1056.81, -4970.49, 0.44, 2.3], ['board', -1063.52, -5002.47, 1.96, 3.2, 0xc8323a], ['board', -1064.63, -4999.56, 2.03, 3.2, 0xf0efe9]];
// Along the head of the stone bank by the old slip at New Grimsby: kayaks and a board left on the turf (P164; P91 has an orange one there too). The stern of each, as in LAID.
const SLIP_BANK = [['kayak', -1102.83, -5204.52, 1.75, 3.4, 0xc23a33], ['kayak', -1102.06, -5204.77, 1.72, 3.4, 0x9c2f38], ['kayak', -1103.84, -5201.05, 1.8, 3.4, 0xe8e9e6], ['kayak', -1103.09, -5201.21, 1.7, 3.4, 0xe3ab2c], ['board', -1102.35, -5201.36, 1.78, 3.2, 0x7fb2dc], ['kayak', -1104.32, -5197.68, 1.72, 3.4, 0xe0b030], ['kayak', -1103.57, -5197.84, 1.8, 3.4, 0xe2512c]];
// The red kayak left on the concrete ramp beside the Customs slip, Hugh Town (P1191).
const CUSTOMS_KAYAK = { name: 'kayak', x: 193.78, z: -654.23, turn: 1.284, y: 2.17, tint: 0xb3202c, long: 3.3, pale: 0.35 };
// On the sand before the boat sheds at Porthmellon as P456 and P457 have them (August 2015), sterns to the sea: the hire kayaks and boards heaped at the foot of the dune, covered dinghies to each side; what has a mast gets it in made/porthmellonsheds.js. The stern of each, as in LAID; the last: how far it is off the ground, on those below.
const PORTHMELLON = [
  ['kayak', 828.06, -755.35, 1.08, 3.4, 0x24272b], ['kayak', 828.64, -755.74, 1.03, 3.4, 0xc8202c], ['kayak', 829.23, -756.14, 1.08, 3.4, 0xee7a28], ['kayak', 829.68, -756.68, 1.13, 3.4, 0x1c9a86], ['kayak', 830.13, -757.22, 1.08, 3.4, 0x6cae34],
  ['kayak', 830.59, -757.77, 1.03, 3.4, 0xc8202c], ['kayak', 829.86, -756.03, 1.13, 3.4, 0xe2391f, 0.36], ['kayak', 830.68, -756.77, 1.05, 3.4, 0x2a98cc, 0.38], ['board', 830.99, -758.67, 1.03, 3.4, 0xefeade], ['board', 831.44, -759.21, 1.05, 3.4, 0xefeade],
  ['board', 831.89, -759.75, 1.03, 3.4, 0xe9e6dc], ['board', 831.65, -759.27, 1.08, 3.4, 0xefeade, 0.16], ['cloaked', 832.74, -761.20, 1.03, 5.0, 0x26397c], ['cloaked', 834.03, -762.90, 1.05, 4.8, 0x2c4286], ['drawnpunt', 835.25, -764.54, 0.98, 3.6, 0xe6dcc0],
  ['cloaked', 837.86, -767.17, -0.47, 4.5, 0x22356f], ['board', 837.39, -769.03, -0.36, 3.0, 0x35b0c4], ['rowdinghy', 826.24, -754.38, 1.11, 4.2, undefined], ['cloaked', 821.63, -752.91, 0.94, 4.6, 0xa52a34], ['board', 819.59, -748.91, 3.02, 3.0, 0xf0efe9],
  ['cloaked', 797.98, -723.45, 0.89, 5.0, 0x1f5fb0], ['cloaked', 792.79, -718.90, 0.79, 4.6, 0x7a3026], ['cloaked', 790.98, -716.73, 0.89, 4.6, 0x2f9a80], ['cloaked', 786.71, -713.40, 0.86, 4.8, 0x1f4fa8], ['cloaked', 784.56, -711.60, 0.89, 4.5, 0x2a62b8],
];
// Small boats laid up on the green above the slip at Old Town, St Mary's (P1115, 2024): each one's stern, as in LAID. Their places are crossed with the older P240 and P536, which have others in the same row.
const OLD_TOWN_GREEN = [['upturned', 1379.6, -177.9, -0.75, 3.6, 0x8d8672], ['upturned', 1379.9, -175.8, -0.7, 3.4, 0xe4e6e4], ['upturned', 1380.3, -173.6, -0.72, 3.7, 0xf0f1ef], ['cloaked', 1383.0, -172.2, -0.8, 4.3, 0x1c2a56], ['cloaked', 1382.2, -168.6, -0.85, 4.4, 0xa8262c], ['upturned', 1382.0, -165.2, -0.9, 3.4, 0xd9d5c6], ['drawnpunt', 1384.2, -163.9, -0.9, 3.3, 0xe6e2d4]];
// Further along the same strip, by the lane: kayaks side by side with their noses to it, an inflatable and small boats among them (P1684, 2018), three of them upside down. The stern of each.
const OLD_TOWN_QUAY = [{ name: 'kayak', x: 1387.36, z: -145.81, turn: -0.6, long: 3.3, tint: 0x1b9be0, pale: 0.35, over: 0.43 }, { name: 'kayak', x: 1387.31, z: -146.86, turn: -0.6, long: 3.3, tint: 0xee6a22, pale: 0.35, over: 0.43 }, { name: 'kayak', x: 1387.13, z: -147.89, turn: -0.51, long: 3.4, tint: 0xd02f3a, pale: 0.35, over: 0.43 }, { name: 'kayak', x: 1386.44, z: -149.34, turn: -0.8, long: 3.3, tint: 0xf08a24, pale: 0.35 }, { name: 'inflatable', x: 1388.0, z: -151.7, turn: 2.55, long: 2.6, drab: 0x6b7380 }, { name: 'drawnpunt', x: 1387.3, z: -153.2, turn: 2.55, long: 2.9, dye: 0xe9e7df, pale: 0.35, size: 0.68 }];
const BLUE = 0x2272b4, ORANGE = 0xee7a3c, RED = 0xd4574e, PALE = 0xf2ece0, RUSTY = 0xa07a62;
const GEAR = [ // fishing gear behind the boats, solved from the same photograph: name, x, z, which way it points, how far off the ground, its size, its colour
  ['block', 2996.3, -5248.95, 0.12], ['block', 2996.25, -5248.28, 0.16, -0.08], ['block', 2996.05, -5247.58, 0.14, -0.05], ['block', 2997.35, -5247.75, 0.95, -0.12, 1, RUSTY], ['block', 2997.98, -5246.87, 0.95, -0.12, 1, RUSTY],
  ['pot', 2996.75, -5248.3, 1.3, 0.52], ['pot', 2997.75, -5246.5, 1.45], ['pot', 2997.95, -5246.35, 1.7, 0.4], ['pot', 2997.95, -5248.75, 1.2], ['pot', 2998.5, -5248.7, 1.35], ['pot', 2998.25, -5248.6, 1.1, 0.41], ['pot', 2998.3, -5247.85, 1.0], ['pot', 2998.95, -5247.8, 1.25],
  ['pot', 2998.6, -5247.75, 1.3, 0.41], ['pot', 2998.6, -5248.0, 1.1, 0.82], ['pot', 2998.9, -5247.0, 0.9], ['pot', 2999.4, -5246.95, 1.1], ['pot', 2999.1, -5246.9, 1.5, 0.41], ['pot', 2999.3, -5246.2, 0.6],
  ['tub', 2998.25, -5245.1, 1.72, 0, 1, BLUE], ['tub', 2999.3, -5245.0, 1.4, 0, 1, BLUE], ['bucket', 2999.95, -5245.75, 0.4], ['bucket', 2999.1, -5244.25, 1.2], ['bucket', 3000.1, -5239.6, 0.2, 0, 1.1], ['trough', 2999.5, -5242.75, 1.5], ['sacks', 2998.95, -5240.6, 1.5],
  ['coil', 2998.85, -5243.6, 0.3, 0, 1.15], ['coil', 3000.9, -5241.75, 1.9], ['coil', 2999.6, -5243.6, 2.4, 0, 0.8],
  ['buoy', 2999.1, -5244.35, 0.8, 0.3, 1.2, RED], ['buoy', 2999.45, -5244.05, 2.2, 0, 1.25, RED], ['buoy', 2999.95, -5244.6, 4, 0, 1.2, PALE], ['buoy', 2997.45, -5243.15, 1, 0, 1, PALE], ['buoy', 2998.0, -5243.75, 3, 0, 1, ORANGE], ['buoy', 2997.75, -5243.45, 5, 0, 0.8, RED], ['buoy', 2996.9, -5248.3, 2.6, 0.95, 0.7, 0xf4a21c],
  ['buoy', 3000.2, -5243.5, 0.4, 0, 0.8, ORANGE], ['buoy', 3000.5, -5243.9, 2, 0, 0.7, PALE], ['buoy', 2996.0, -5249.6, 1.4, 0, 0.8, ORANGE], ['buoy', 3001.8, -5237.7, 0.9, 0, 1.2, 0xf0562c],
  ['baulk', 3001.84, -5250.42, 1.74, 0, 0.82], ['baulk', 3001.74, -5246.33, 0.755, 0, 1.12], ['baulk', 3001.6, -5246.0, 0.72, 0, 0.9], ['baulk', 3001.34, -5243.39, 2.2, 0, 0.55], ['canoe', 3000.6, -5241.75, 0.23, 0.05, 1, 0x3a9cd6], ['punt', 3003.2, -5240.35, 1.888],
  ['axle', 3023.0, -5267.4, 0.5],
  ['ivy', 3017.38, -5255.72, 0.5386, 0, 0.62], ['ivy', 3020.39, -5253.92, 0.5386, 0, 0.55], ['ivy', 3021.85, -5253.05, 0.5386, 0, 0.66], ['ivy', 3022.79, -5252.49, 0.5386, 0, 0.5], ['ivy', 3023.82, -5251.87, 0.5386, 0, 0.68], ['ivy', 3019.54, -5259.61, 2.1094, 0, 0.95], ['can', 3018.5, -5259.5, 0.9, 0, 1, 0xdc9a88], // round the stone shed: along its foot from the hill, on its landward end and the can from the photograph of Dolphin coming out
];
const HEAPS = [ // fishing gear stacked either side of the gap in the dunes below St Martin's campsite, read off a photograph with the old Zetor between them: where a heap lies, its ground, how much that climbs ahead and to its right; and in it each thing's name, how far ahead and to the right its middle is, which way it points from there, how far off the ground, its size, its colour
  [2037.24, -5959.22, -1.405, 6.82, 0.17, -0.09, [
    ['pot', 0.66, 0.44, 1.52, 0, 1.25], ['pot', 0.61, 0.45, 1.60, 0.53, 1.25], ['pot', 0.64, -0.44, 1.58, 0, 1.25], ['pot', 0.64, -0.47, 1.53, 0.53, 1.25], ['pot', -0.00, 0.49, 1.60, 0, 1.25], ['pot', 0.03, 0.44, 1.58, 0.53, 1.25],
    ['pot', -0.00, -0.44, 1.52, 0, 1.25], ['pot', -0.03, -0.46, 1.55, 0.53, 1.25], ['pot', -0.64, 0.45, 1.57, 0, 1.25], ['pot', -0.63, 0.50, 1.51, 0.53, 1.25], ['pot', -0.64, -0.43, 1.57, 0, 1.25], ['pot', -0.60, -0.47, 1.53, 0.53, 1.25],
    ['pot', -0.35, 0.10, 1.82, 1.06, 1.2], ['hank', 0.96, 0.58, 1.67, 0.17, 1], ['hank', 0.98, -0.00, 1.47, 0.2, 1], ['hank', 0.96, -0.62, 1.62, 0.16, 1], ['hank', 0.20, 0.97, 3.14, 0.17, 1], ['coil', 0.30, -0.45, 0.60, 1.04, 1.1],
    ['coil', 0.55, 0.25, 2.10, 1.04, 0.9], ['portbuoy', 1.21, 0.28, 0.90, 0.03, 0.73, 0xf2607a], ['portbuoy', 1.06, 0.15, 2.60, 0.62, 0.85, 0xf0452e], ['buoy', 0.80, 0.38, 1.00, 1.03, 0.72, 0xf0452e], ['buoy', 1.08, -0.62, 2.20, 0.36, 0.95, 0xf2607a], ['buoy', 1.03, -0.14, 0.40, 0.47, 0.6, 0xe8dcb4],
    ['buoy', 1.11, -0.32, 2.00, 0.62, 0.42, 0xf2607a], ['buoy', 1.17, -0.24, 1.20, 0.36, 0.42, 0x4f9c86], ['buoy', 1.25, -0.50, 0.30, 0.03, 0.6, 0xe3a81c], ['buoy', 0.98, 0.58, 2.90, 0.7, 0.55, 0xc9b98c], ['buoy', 0.99, 0.44, 0.50, 0.42, 0.4, 0xe8dcb4], ['buoy', 1.13, -0.80, 1.50, 0.1, 0.45, 0xe8dcb4],
  ]],
  [2040.83, -5958.82, -1.405, 6.825, 0.2, 0.06, [
    ['portbuoy', 0.72, -0.30, 2.30, 0, 0.8, 0xf0452e], ['portbuoy', 0.05, 0.45, 0.50, 0.22, 0.72, 0xf2607a], ['buoy', -0.45, 0.25, 2.60, 0.05, 0.75, 0xf2607a], ['buoy', -0.05, -0.05, 0.90, 0, 0.75, 0xe8dcb4], ['buoy', -0.60, -0.15, 3.60, 0, 0.7, 0xf2607a], ['buoy', -0.25, -0.25, 1.60, 0, 0.5, 0xf2607a],
    ['buoy', -0.10, 0.25, 4.20, 0.02, 0.45, 0x4f9c86], ['buoy', -0.35, 0.05, 5.20, 0.2, 0.42, 0xc9b98c], ['buoy', 0.15, 0.20, 0.20, 0, 0.4, 0xc9b98c], ['buoy', 0.50, 0.15, 3.00, 0, 0.38, 0xe8dcb4], ['buoy', -0.75, 0.10, 2.20, 0, 0.42, 0xe8dcb4], ['buoy', 0.25, 0.70, 1.90, 0, 0.5, 0x4f9c86],
    ['coil', -0.15, 0.50, 1.00, 0, 1.1],
  ]],
  [2043.01, -5958.56, -1.405, 6.915, 0.21, 0, [
    ['pot', 0.37, -0.42, 1.60, 0, 1.25], ['pot', 0.37, -0.42, 1.61, 0.53, 1.25], ['pot', 0.34, 0.50, 1.63, 0, 1.25], ['pot', 0.33, 0.51, 1.60, 0.53, 1.25], ['pot', -0.28, -0.40, 1.57, 0, 1.25], ['pot', -0.25, -0.40, 1.61, 0.53, 1.25],
    ['pot', -0.29, 0.51, 1.62, 0, 1.25], ['pot', -0.28, 0.53, 1.62, 0.53, 1.25], ['hank', 0.68, -0.60, 1.57, 0.17, 1], ['hank', 0.68, -0.10, 1.47, 0.13, 1], ['hank', 0.10, -0.87, 0.00, 0.17, 1], ['coil', 0.00, -0.30, 0.40, 1.04, 1.1],
  ]],
];
const heap = ([x, z, turn, y, rise, lean, things]) => things.map(([name, a, b, t, up, size, tint]) => {
  const c = Math.cos(turn), s = Math.sin(turn), off = name === 'pot' ? 0.36 * size : 0; a -= Math.cos(t) * off; b -= Math.sin(t) * off; // a pot's own origin is at its end
  return { name, x: x + c * a - s * b, z: z + s * a + c * b, turn: turn + t, y: y + rise * a + lean * b, rise: rise * Math.cos(t) + lean * Math.sin(t), lean: lean * Math.cos(t) - rise * Math.sin(t), up, size, tint, long: 0, pale: /buoy/.test(name) ? 1 : 0.4 }; // the sun shines through a float as well
});
// Long grass up round the wheels of what nobody has moved for years, and along the hedge side of it: [whose, how far forward of its origin, to its right, size].
const DEAD = { fergie: [1923.4, -6124.6, -1.62], tealcart: [1923.55, -6121.44, -1.62], redcart: [1924.2, -6107, 1.6] };
const RANK = [
  ['fergie', 0.62, 0.72, 0.9], ['fergie', -0.6, 0.6, 1.05], ['fergie', 0.12, 0.88, 0.7], ['fergie', 0.55, -0.66, 1.1], ['fergie', -0.62, -0.62, 1], ['fergie', 2.12, 0.62, 0.8], ['fergie', 1.45, 0.7, 0.75], ['fergie', 2.1, -0.6, 1], ['fergie', 1.42, -0.62, 1], ['fergie', 0.9, 0.05, 0.8], ['fergie', 1.7, 0.1, 0.9], ['fergie', 0.35, -0.95, 1.1],
  ['tealcart', 0.38, 0.86, 0.85], ['tealcart', -0.4, 0.9, 1], ['tealcart', 0.4, -0.9, 1.1], ['tealcart', -0.38, -0.86, 1.1], ['tealcart', 1.85, -0.12, 0.9], ['tealcart', -1.3, 0.55, 0.8], ['tealcart', -1.35, -0.6, 1], ['tealcart', 0.9, 0.3, 0.85], ['tealcart', -0.8, -0.95, 1.1],
  ['redcart', -1.15, 0.5, 1], ['redcart', -1.2, 0.1, 0.9], ['redcart', -1.15, -0.4, 1.05], ['redcart', -0.35, 0.85, 1.05], ['redcart', 0.42, 0.88, 1], ['redcart', -0.33, -0.86, 0.85], ['redcart', 0.4, -0.85, 0.95], ['redcart', -0.9, 0.85, 1.1], ['redcart', 1.4, 0.2, 1.1], ['redcart', 1.0, 0.8, 1.15], ['redcart', -1.3, -0.75, 0.8],
];
// After a change here run `node tools/close/rest.mjs`, which works out how each lies on the 1 m ground: that has not loaded when they are placed.
// The low wall of boulders round the camping field: along the foot of the bank on its west side, from two old photographs, and from the stone shelter up to the road, from two of the 2010s.
const WALLS = [[1898.31, -6022.4, -1.566, 3.46, 0.013], [1898.33, -6026.19, -1.566, 3.49, 0.007], [1898.35, -6029.98, -1.566, 3.52, 0.005], [1898.37, -6033.77, -1.566, 3.54, 0.008], [1898.39, -6037.56, -1.566, 3.64, 0.042], [1898.58, -6041.35, -1.472, 3.88, 0.085], [1898.98, -6045.12, -1.457, 4.31, 0.142], [1978.57, -6076.46, -1.97, 3.62, -0.03], [1977.01, -6080.43, -1.922, 3.31, -0.116], [1975.56, -6084.44, -1.911, 3.08, 0.01], [1974.17, -6088.48, -1.893, 2.86, -0.113],
  [1896.75, -6052.2, -2.034, 5.6, 0.125], [1895.68, -6055.76, -1.686, 5.12, -0.384], [1895.39, -6059.52, -1.613, 3.54, -0.32], [1895.23, -6063.32, -1.614, 2.86, -0.08], [1895.06, -6067.12, -1.616, 2.69, -0.038], [1894.89, -6070.91, -1.616, 2.46, -0.121], [1894.65, -6074.7, -1.652, 2.05, -0.034], [1894.25, -6078.48, -1.7, 2.08, 0.022], [1893.76, -6082.25, -1.7, 2.17, 0.041], [1893.28, -6086.02, -1.696, 2.3, 0.01], [1892.8, -6089.79, -1.695, 2.41, 0.072], [1892.33, -6093.56, -1.695, 2.68, 0.043], [1891.9, -6097.33, -1.671, 2.85, 0.043], [1891.56, -6101.11, -1.654, 2.97, 0.039], // and on along the bank and the main field (P817, P987)
  [2098.1, -6148.45, 0.964, 11.54, 0.021], [2100.15, -6145.5, 0.964, 11.63, 0.029],
  [2070.75, -6188.36, 0.872, 8.97, -0.034, 0.85], [2072.86, -6185.84, 0.872, 8.87, 0.005], [2075.3, -6182.94, 0.872, 9.14, 0.16], [2077.73, -6180.03, 0.893, 10.15, 0.076], [2080.11, -6177.08, 0.893, 10.31, 0.022], // the garden wall of the slate house at Middle Town; its first three stretches are lower, for P748 looks over them on to the lawn
  [1981.65, -6041.4, 1.074, 4.75, -0.118, 0.72], [1983.0, -6039.25, 0.936, 4.53, -0.018, 0.62], [1984.35, -6037.15, 1.056, 4.56, 0.119, 0.7], [1985.6, -6034.9, 1.071, 4.74, -0.088, 0.66], // on the sandy bank by the toilet block (P785)
  [1935.9, -6188.28, -0.27, 9.35, -0.012, 1, 'lanewall'], [1939.65, -6189.33, -0.27, 9.29, -0.018, 1, 'lanewall2'], [1943.2, -6190.6, -0.36, 9.22, -0.011, 1, 'lanewall'], // by the lane east of the campsite's entrance, upright on its green verge (P721)
  [1819.95, -6153.50, -3.089, 9, 0, 0.78, 'lanewall'], [1816.0, -6153.72, -3.089, 9, 0, 0.78, 'lanewall2'], [1812.25, -6153.92, -3.089, 9, 0, 0.78, 'lanewall'], [1808.5, -6154.12, -3.089, 9, 0, 0.78, 'lanewall2'], [1804.75, -6154.32, -3.089, 9, 0, 0.78, 'lanewall'],
  [3028.17, -5321.26, -2.070, 3.80, 0.019, 1.2], [3025.92, -5325.39, -2.070, 3.95, 0.036, 1.2], [3023.67, -5329.52, -2.070, 4.24, 0.049, 1.2], [3022.89, -5343.83, -0.888, 4.27, 0.071, 1.2], [3025.86, -5347.47, -0.888, 4.52, -0.046, 1.2], [3028.82, -5351.12, -0.888, 4.41, 0.010, 1.2], [3031.79, -5354.77, -0.888, 4.41, -0.036, 1.2], [3034.76, -5358.41, -0.888, 4.34, 0.013, 1.2], // along the hedge behind the goal, and up the field's north side behind the store (P807, P808)
]; // and along the lane's edge below the hedge by the Old Stable (P730, P851)
// The tents on St Martin's campsite in its season: where they stand from the campsite's video, seen from the air, and from the hill (P817, P987): a ring along the wall, the bank and the hedges,
// often touching, with the middle open, mostly white, cream, grey and blue. An old frame tent and two ridge tents are where photographs of the 1990s have them. [name, x, z, the way in, cloth, second colour, size]
const TENTS = [
  ['tentframe', 1900.6, -6097.0, 0.2, 0xe6e7e3, 0x3a72b4], ['tenttunnel', 1900.8, -6090.8, 0.1, 0x1f2f5c, 0xb9c0c3], ['tentframe', 1901.2, -6084.9, -0.1, 0xe9dfc4, 0xe6e7e3, 0.95], ['tentdome', 1902.0, -6080.0, -0.4, 0xb9c0c3, 0x1f2f5c, 1.1],
  ['tenttunnel', 1906.6, -6098.9, 1.5, 0xb9c0c3, 0x1f2f5c, 0.95], ['tentframe', 1912.4, -6098.3, 1.6, 0xe9dfc4, 0xc3a878, 0.95], ['tentdome', 1917.2, -6098.0, 1.4, 0x93ad88, 0x4a5f4a, 1.1], ['tentdome', 1907.0, -6078.8, -1.2, 0x3a72b4, 0xe6e7e3, 1.1],
  ['tentframe', 1912.0, -6079.3, -1.55, 0xe6e7e3, 0x1f2f5c], ['tenttunnel', 1917.6, -6079.0, -1.6, 0x3a72b4, 0x86add0, 0.95], ['tenttunnel', 1922.0, -6079.6, -1.5, 0xb9c0c3, 0x1f2f5c, 0.9], ['tentdome', 1926.2, -6079.4, -1.7, 0xa8261f, 0x4a1a1c],
  ['tentframe', 1932.6, -6079.8, -1.6, 0xe9dfc4, 0x3a72b4], ['tenttunnel', 1938.4, -6079.6, -1.55, 0x1f2f5c, 0x86add0, 0.95], ['tentdome', 1942.2, -6080.4, -1.4, 0xe6e7e3, 0xb9c0c3, 1.15], ['tentframe', 1947.6, -6080.2, -1.6, 0xe6e7e3, 0xb9c0c3, 0.95],
  ['tenttunnel', 1953.0, -6080.6, -1.75, 0x86add0, 0x1f2f5c], ['tentridge', 1957.0, -6081.2, -1.7, 0xc3a878, 0], ['tentframe', 1961.6, -6082.4, -1.9, 0xb9c0c3, 0x3a72b4, 0.95], ['tenttunnel', 1968.2, -6086.6, 2.95, 0xe6e7e3, 0x3a72b4, 0.95],
  ['tentframe', 1966.2, -6091.6, 2.8, 0xe9dfc4, 0xe6e7e3], ['tentframe', 1964.0, -6097.4, 2.8, 0x3a72b4, 0xe6e7e3], ['tentdome', 1962.2, -6102.2, 2.7, 0x93ad88, 0xb9c0c3, 1.1], ['tentframe', 1960.6, -6107.3, 2.75, 0xe6e7e3, 0x86add0],
  ['tenttunnel', 1958.6, -6112.3, 2.75, 0x1f2f5c, 0x3a72b4, 0.95], ['tentframe', 1957.2, -6117.4, 2.8, 0xe9dfc4, 0xc3a878], ['tenttunnel', 1955.2, -6122.0, 2.75, 0xb9c0c3, 0x93ad88, 0.95], ['tentframe', 1953.4, -6127.3, 2.75, 0xe6e7e3, 0x1f2f5c],
  ['tentbell', 1946.6, -6138.6, 1.9, 0, 0, 0.95], ['tenttunnel', 1950.8, -6133.6, 2.5, 0x86add0, 0xe6e7e3, 0.9], ['tentdome', 1941.8, -6137.0, 1.5, 0x1f2f5c, 0xb9c0c3, 1.1], ['tentframe', 1940.6, -6129.8, 1.0, 0xe9dfc4, 0x3a72b4, 0.95],
  ['tentframe', 1914.2, -6032.0, 0.25, 0xe6e7e3, 0x1f2f5c], ['tentridge', 1920.8, -6036.0, 0.1, 0xc3a878, 0], ['tentridge', 1903.4, -6045.4, 0.5, 0xe3d9bd, 0], ['tentdome', 1906.0, -6025.6, 0.6, 0xd8772a, 0x4a4f52, 0.95],
  ['tentdome', 1934.6, -6047.6, 1.4, 0x93ad88, 0xb8bdb2, 1.05], ['tentframe', 1931.4, -6025.6, -1.5, 0xe9dfc4, 0x3a72b4, 0.95], ['tentbell', 1922.6, -6049.0, 1.8, 0, 0, 0.9], ['tenttunnel', 1939.0, -6027.8, -1.9, 0xe6e7e3, 0xb9c0c3, 0.95],
  ['tentframe', 1908.6, -6047.2, 1.0, 0xe9dfc4, 0xe6e7e3, 0.9],
  ['windbreak', 1906.2, -6093.2, 1.2], ['windbreak', 1919.2, -6029.2, 1.5], ['windbreak', 1943.6, -6085.2, 0.1], ['campkit', 1949.0, -6128.8, 2.9], ['campkit', 1956.2, -6106.0, 2.4], ['campkit', 1959.6, -6096.4, 3.4], ['campkit', 1905.6, -6087.4, 0.7], ['campkit', 1919.4, -6032.4, 0.6], ['campkit', 1935.6, -6085.0, 1.2], ['campkit', 1914.4, -6084.2, 0.3], ['campkit', 1927.8, -6029.4, 2.6],
];
// The same at Troy Town, St Agnes: where P98 has them from the air, and the white bell tent with two others by the bank from P1648.
const TROYTOWN_TENTS = [
  ['tentbell', -2480.6, 1897.2, 1.5, 0, 0], ['tentbell', -2472.4, 1893.0, 1.5, 0, 0], ['tentbell', -2465.3, 1886.6, 1.6, 0, 0, 0.95], ['tentbell', -2460.0, 1900.4, 1, 0, 0], ['tentbell', -2487.2, 1904.8, 1.4, 0, 0], ['tentbell', -2499.7, 1916.1, 1.2, 0, 0, 1.05], ['tentbell', -2503.6, 1928.9, 0.8, 0, 0, 0.9], ['tenttunnel', -2505.0, 1938.9, 0.9, 0x1f4f9e, 0x3a72b4, 1.1], ['tentdome', -2508.8, 1934.0, 0.5, 0xa8261f, 0x4a1a1c, 1.1], ['tentdome', -2511.6, 1925.9, 0.6, 0x4a6a5a, 0x93ad88], ['tenttunnel', -2493.1, 1914.4, 1, 0x6b7458, 0x4a5238], ['tenttunnel', -2491.4, 1905.1, 1.2, 0x2c3a4c, 0x5c6a78, 1.05], ['tentridge', -2482.3, 1911.4, 1, 0xc8602a, 0, 0.9], ['tentdome', -2472.7, 1904.2, 1.1, 0x5a4438, 0x8a6f5a], ['tentframe', -2454.1, 1893.9, 2, 0xe6e7e3, 0xb9c0c3], ['tenttunnel', -2447.2, 1889.6, 2.1, 0xb9c0c3, 0x86add0, 0.95], ['tentframe', -2442.2, 1883.1, 2, 0xe9dfc4, 0x3a72b4], ['tenttunnel', -2434.1, 1880.4, 2, 0x4a5f4a, 0x93ad88], ['tentframe', -2426.4, 1875.6, 2.1, 0xe6e7e3, 0xe6e7e3, 1.05], ['tenttunnel', -2421.4, 1869.0, 2.1, 0x93ad88, 0x4a5f4a], ['tentframe', -2410.3, 1871.7, 2, 0xe6e7e3, 0x3a72b4, 1.1], ['tentframe', -2403.9, 1865.2, 2, 0xf0efe9, 0xb9c0c3, 1.1], ['tentdome', -2457.2, 1914.7, 0.4, 0x3a72b4, 0xb9c0c3], ['tenttunnel', -2394.9, 1867.0, 1.8, 0x3a72b4, 0x86add0], ['tenttunnel', -2410.7, 1861.7, 2, 0x3a72b4, 0x86add0], ['tentdome', -2449.5, 1917.4, -0.4, 0xa8261f, 0x4a1a1c], ['tentbell', -2380.4, 1838.7, 2.2, 0, 0], ['tenttunnel', -2383.7, 1836.2, 2.4, 0x6f7068, 0x8d8f88], ['tenttunnel', -2381.2, 1832.9, 2.3, 0x4a5238, 0x5c6446],
];
// Round the old lifeboat station, St Agnes, as P485 has them; the orange buoys from P1092. The big boat under netting, the tyres and the trestles are in made/lifeboatstation.js.
const PERIGLIS = [
  { name: 'cloaked', x: -2275.1, z: 1680.9, turn: 0.245, y: 5.72, long: 4.3, dye: 0x8b8a84, size: 1, pale: 0.35 },
  { name: 'upturned', x: -2269.9, z: 1677.2, turn: -0.35, long: 2.9, dye: 0xe6e6e2, pale: 0.35 },
  { name: 'cloaked', x: -2266.2, z: 1674.7, turn: -0.2, long: 4.3, dye: 0x4a6286, pale: 0.35 },
  { name: 'kayak', x: -2269.03, z: 1677.87, turn: -0.314, tint: 0xb03030, long: 3.4, pale: 0.35 },
  { name: 'pot', x: -2272.07, z: 1679.84, turn: 1.2, y: 5.73, size: 1 },
  { name: 'pot', x: -2272.83, z: 1680.08, turn: 1.4, y: 5.71, size: 1 },
  { name: 'pot', x: -2272.43, z: 1680.01, turn: 1.0, y: 6.12, size: 1 },
  { name: 'coil', x: -2275.25, z: 1680.8, turn: 0.4, y: 6.03, size: 1.2 },
  { name: 'coil', x: -2275.22, z: 1680.81, turn: 2.0, y: 6.1, size: 1 },
  { name: 'buoy', x: -2271.12, z: 1686.94, turn: 0.5, y: 5.7, size: 1, tint: 0xe8502a, pale: 1 },
  { name: 'buoy', x: -2271.5, z: 1687.38, turn: 2, y: 5.7, size: 0.9, tint: 0xd83a2a, pale: 1 },
  { name: 'buoy', x: -2271.75, z: 1686.94, turn: 4, y: 5.7, size: 0.8, tint: 0xe8502a, pale: 1 },
];
export const pitched = (date) => { const d = (date ?? '').slice(5); return d >= '04-01' && d <= '09-30'; }; // the season is judged: about Easter to the end of September
export const PLACES = [
  { name: 'hut', x: 3010.6, z: -5271.5, turn: Math.atan2(-2.6, 5), y: 5.5, long: 5.64 },
  { name: 'stoneshed', x: 3018.45, z: -5257.7, turn: 0.5386, y: 7.15, long: 9.55 },
  { name: 'boardsheds', x: 3023.5, z: -5262.9, turn: 0.765, y: 7.25, long: 10.4 },
  { name: 'workboat', x: 3004.6, z: -5252.5, turn: -2.92, long: 6.6 },
  { name: 'clinker', x: 2998.6, z: -5264.6, turn: -1.5, long: 5 },
  { name: 'white', x: 2995.5, z: -5256.0, turn: 2.88, long: 4.4 },
  { name: 'covered', x: 3000.4, z: -5271.3, turn: 1.0, long: 4.2 },
  { name: 'cradle', x: 3001.0, z: -5257.65, turn: -2.86, long: 7.4 },
  { name: 'cart', x: 3010.4, z: -5264.0, turn: -2.33, long: 2.4 },
  { name: 'trailer', x: 2997.4, z: -5266.5, turn: -2.4, long: 4.2 },
  { name: 'trolley', x: 3011.0, z: -5259.65, turn: 0.895, long: 1.6 }, // the gigs' launching trolley, where it stood when Andy photographed it (P784)
  { name: 'inflatable', x: 3007.5, z: -5247.05, turn: 3.03, long: 2.3 },
  { name: 'skip', x: 3003.85, z: -5236.73, turn: 2.552, y: 6.58, long: 1 },
  ...GEAR.map(([name, x, z, turn, up = 0, size = 1, tint]) => ({ name, x, z, turn, up, size, tint, long: { baulk: 3.3, canoe: 4.1 }[name] ?? 0 })),
  ...[...KAYAKS, ...BESIDE.map((k) => [...k, 0, 0.6])].map(([tint, x, z, turn, end = 0, pale]) => ({ name: 'kayak', tint, end, pale, turn, long: 3.4, x: x - Math.cos(turn) * Math.cos(end) * 1.7, z: z - Math.sin(turn) * Math.cos(end) * 1.7 })),
  ...TENDERS.map(([x, z, turn]) => ({ name: 'tender', turn, long: 3, pale: 0.35, x: x - Math.cos(turn) * 1.5, z: z - Math.sin(turn) * 1.5 })),
  ...[...LAID, ...PARKED, ...OLD_TOWN_GREEN].map(([name, x, z, turn, long, dye, up, size]) => ({ name, x, z, turn, long, dye, pale: 0.35, ...(name === 'drawnpunt' ? { size: long / 4.25 } : {}), ...(size && { up, size }) })),
  ...BEACHED.map(([name, x, z, turn, long, dye]) => ({ name, turn, long, dye, pale: 0.35, x: x - Math.cos(turn) * long / 2, z: z - Math.sin(turn) * long / 2 })),
  ...PORTHMELLON.map(([name, x, z, turn, long, dye, up = 0]) => ({ name, x, z, turn, long, up, dye, tint: name === 'kayak' ? dye : undefined, pale: 0.35, ...(name === 'drawnpunt' ? { size: long / 4.25 } : name === 'rowdinghy' ? { size: long / 3.2 } : {}) })),
  CUSTOMS_KAYAK,
  ...[...FLYING_BOATS, ...SLIP_BANK].map(([name, x, z, turn, long, tint]) => ({ name, x, z, turn, long, ...(name === 'inflatable' ? { drab: tint ?? 0xc4c6c4 } : { tint, dye: tint, pale: 0.35 }) })),
  ...CLIFF, ...OLD_TOWN_QUAY,
  { name: 'lumber', x: 1951.0, z: -6026.4, turn: 1.2 }, { name: 'groundsheet', x: 1954.6, z: -6034.1, turn: 0.5, size: 1.35 }, { name: 'kayak', tint: 0x4f8fd8, x: 1966.0, z: -6030.2, turn: 0.4, long: 3.4 },
  { name: 'trough', x: 1947.4, z: -6035.3, turn: 1.9, size: 0.55, tint: 0x2f9a74, pale: 0.9 }, { name: 'buoy', x: 1946.7, z: -6037.1, turn: 0.4, size: 0.5, tint: 0xff5a1e, pale: 1 }, { name: 'can', x: 1945.5, z: -6036.2, turn: 0.9, size: 0.6, tint: 0xd8342a, pale: 0.9 }, { name: 'can', x: 1946.5, z: -6035.6, turn: 2.1, size: 0.6, tint: 0x2f9a4a, pale: 0.9 }, { name: 'coil', x: 1946.8, z: -6034.4, turn: 0.2, size: 1.1 },
  { name: 'kayak', tint: 0x35b4e0, x: 1467.0, z: -6155.6, turn: 1.925, long: 3.4, over: 0.43, pale: 0.35 }, { name: 'kayak', tint: 0x1c5fc6, x: 1468.0, z: -6155.0, turn: 2.05, long: 3.4, over: 0.43, pale: 0.35 }, // laid upside down on the turf above Lower Town Quay (P297)
  { name: 'kayak', tint: 0xd8483a, x: 921.47, z: -1058.55, turn: -0.637, y: 9.1, long: 4.6, over: 0.43, pale: 0.3 }, // before the store on the lane behind Porthloo, St Mary's (P1657)
  { name: 'kayak', tint: 0xd98a90, x: -1591.40, z: 1533.35, turn: 3.1416, y: 7.27, long: 3.4, over: 0.43, pale: 0.35 },
  { name: 'kayak', tint: 0x3fb8a0, x: -1593.49, z: 1533.69, turn: 3.094, long: 3.4, over: 0.43, pale: 0.35 },
  { name: 'kayak', tint: 0x3fb8a0, x: -1592.34, z: 1535.80, turn: -2.470, long: 3.4, over: 0.43, pale: 0.35 }, // laid upside down on the rough grass below the store by the Turk's Head (P1095)
  ...PUNTS.map(([dye, x, z, turn, long]) => ({ name: 'drawnpunt', dye, turn, long, size: long / 4.25, pale: 0.35, x: x - Math.cos(turn) * long / 2, z: z - Math.sin(turn) * long / 2 })),
  // The old Zetor, in front of the barn by the road where the campsite's owners kept other things (Andy's own point on the map), and the campsite's Ford 1920 with its trailer at the
  // landward end of Lower Town Quay, clear of spring tides (docs/tractors.md). Their origins are under their (back) axles.
  // St Martin's campsite: its board of before 2014 and the boulders along the drive, solved from two photographs; the toilet block, from two more and the laser survey.
  { name: 'pavilion', x: 3024.5, z: -5334.9, turn: -2.06, y: 4.33 }, // the cricket field by Par Beach, as in P807 (2012)
  { name: 'wicket', x: 3106.17, z: -5359.75, turn: 2.666, y: 0 }, // its heights are its own
  { name: 'goal', x: 3034.8, z: -5333.2, turn: -1.926 }, { name: 'nets', x: 3022.5, z: -5346.2, turn: -0.888, grown: true }, { name: 'scorebox', x: 3026.4, z: -5344.43, turn: -1.8 }, { name: 'plank', x: 3027.8, z: -5346.0, turn: -1.13 },
  { name: 'campsign', x: 1921.789, z: -6175.022, turn: 1.877, y: 8.33 },
  { name: 'smallsign', x: 1917.2, z: -6162.4, turn: 3.31, y: 7.31 },
  { name: 'edging', x: 1919.8, z: -6175, turn: 0, y: 8.5 },
  { name: 'toilets', x: 1980.28, z: -6026.8, turn: -0.1627, y: 3.456 },
  { name: 'zetor', x: 2046.35, z: -6193.8, turn: Math.PI, y: 8.845, rise: -0.045, lean: 0.08 },
  // The stone shelter at the edge of the lower field, the red hut by the toilet block, and the bench and the end of old wall between them, from five photographs and the laser survey.
  { name: 'shelter', x: 1977.6, z: -6071.5, turn: -0.045, y: 3.78 },
  { name: 'redhut', x: 1976.98, z: -6044.63, turn: -0.165, y: 4.0 },
  { name: 'bench', x: 1977.5, z: -6061.4, turn: 0.12, y: 5.0 },
  { name: 'bench', x: 1456.4, z: -6115.7, turn: -2.65, pale: 0.35 }, // by the path above the beach south of Lower Town Quay (P70); its make is the campsite one's
  { name: 'stub', x: 1974.0, z: -6059.6, turn: 0.1, y: 5.12 },
  // The long barn the Zetor stands in front of, and what is kept along its wall (judged: the photographs show it only from far off).
  { name: 'packshed', x: 2035.0, z: -6191.2, turn: 0, y: 8.55 },
  { name: 'clutter', x: 2035.4, z: -6191.45, turn: 0, y: 8.6 },
  // Middle Town: the big boarded shed, the white glasshouse with the slate store and granite house behind it, and the telephone box, its door to the north.
  { name: 'glassshed', x: 2054.75, z: -6218.2, turn: 1.2986, y: 10.2 },
  { name: 'lanestore', x: 2079.9, z: -6187.3, turn: 1.0884, y: 9.9 }, // and the old store across the lane
  { name: 'oldstable', x: 1821.7, z: -6153.8, turn: 0, y: 8.0 }, // the Old Stable by the lane near the campsite
  { name: 'slatehouse', x: 2078.5, z: -6161.4, turn: 0, y: 8.7 }, // the slate house below them, as it was in 1993
  { name: 'longbarn', x: 2090.4, z: -6155.6, turn: 1.1866, y: 10 }, // the long slate barn beside the lane, with its white wing
  { name: 'glasshouse', x: 2096.21, z: -6163.84, turn: 1.3245, y: 12.2 },
  { name: 'k6', x: 3023.14, z: -5540.15, turn: -0.487, y: 27.8, lit: 'always' }, // Higher Town, St Martin's, by the slate house (P710, P831; the map has it 2.5 m to the east)
  { name: 'k6', x: 2096.25, z: -6152.6, turn: -1.83, y: 11.75, lit: 'always' },
  { name: 'k6', x: -1897.68, z: 1847.53, turn: 3.25, y: 23.94, lit: 'always' }, // Middle Town, St Agnes (P1638, P1665; the height survey has it 2 m from the map's place)
  { name: 'k6', x: -1944.4, z: -5405.35, turn: -0.37, y: 5.3, lit: 'always' }, // Bryher's, on the grass above Fraggle Rock (P269; the laser survey has its roof on the same spot)
  { name: 'k6', x: 321.11, z: -539.42, turn: -0.405, y: 4.45 }, // in the front garden of Evergreen Cottage, Hugh Town (P1406; made/evergreen.js)
  { name: 'gatepost', x: 2096.6, z: -6150.75, turn: 0.964, y: 11.5 },
  { name: 'windtree', x: 2096.9, z: -6155.6, turn: 0, y: 12.2, grown: true },
  ...WALLS.map(([x, z, turn, y, rise, size, name], i) => ({ name: name ?? (i % 2 ? 'fieldwall2' : 'fieldwall'), x, z, turn, y, rise, ...(size && { size }) })),
  { name: 'barn', x: 1899.73, z: -6175.67, turn: -0.2714, y: 9.65 }, // the stone barn and boarded shed by the road, from one photograph and the laser survey
  { name: 'ford', x: 1458.38, z: -6181.27, turn: 0.342, y: 3.317, rise: 0.145, lean: -0.032, pale: 0.3, since: 1987 },
  { name: 'bagtrailer', x: 1455.2, z: -6182.4, turn: 0.342, y: 2.956, rise: 0.096, lean: -0.027, pale: 0.3, since: 1987 },
  { name: 'bags', x: 1455.2, z: -6182.4, turn: 0.342, y: 2.956, rise: 0.096, lean: -0.027, pale: 0.3, since: 1987 },
  // The campsite's Fordson Super Dexta with her trailer full of campers' bags, on Higher Town Quay as in a photograph of 2011, heading for the campsite. Just where on the quay is judged.
  { name: 'dexta', x: 3058, z: -5138.3, turn: 2.805, y: 3.451, rise: 0.0434, lean: 0 },
  ...['dextacart', 'dextabags'].map((name) => ({ name, x: 3061.342, z: -5139.022, turn: 2.929, y: 3.296, rise: 0.041, lean: 0 })),
  // The Kawasaki Mule ambulances of 2026, one to each off island, outside the emergency station it is kept at: St Martin's, St Agnes, Tresco, Bryher (docs/mule.md). Just where each
  // stands in its yard, and which way it faces, is judged.
  ...[[2779.2, -5735.8, 2.786, 29.252, -0.017, 0.010], [-1857, 1780.2, 0.384, 14.819, 0.041, 0.026], [-1082, -5310.95, 2.239, 5.824, -0.014, 0.008], [-2116.9, -4965.3, -1.5708, 19.297, -0.040, -0.036]].map(([x, z, turn, y, rise, lean]) => ({ name: 'mule', x, z, turn, y, rise, lean, since: 2026 })),
  // The dead grey Ferguson half way down the campsite's path, in the grass on its west side, with the tall trailer still behind her and the low red one by the
  // hedge further down. Nobody has moved them for years, so grass grows round and under them, long where the wheels keep the mower off.
  ...Object.entries(DEAD).map(([name, [x, z, turn]]) => ({ name, x, z, turn, grown: true, ...{ fergie: { y: 3.89, rise: 0.04, lean: -0.025 }, tealcart: { y: 3.7, rise: 0.058, lean: 0 }, redcart: { y: 2.98, rise: 0.15, lean: -0.03 } }[name] })),
  ...RANK.map(([whose, a, b, size], i) => { const [x, z, t] = DEAD[whose], c = Math.cos(t), k = Math.sin(t); return { name: 'tussock', x: x + c * a - k * b, z: z + k * a + c * b, turn: i * 2.4, long: 0, size, grown: true }; }),
  ...HEAPS.flatMap(heap),
  ...PERIGLIS,
  ...[...TENTS, ...TROYTOWN_TENTS].map(([name, x, z, turn, dye, trim, size = 1]) => ({ name, x, z, turn, size, flat: name === 'campkit' || name === 'windbreak' ? 0.8 : 1.6, summer: true, grown: true, ...(dye ? { dye, trim: trim || dye } : {}), pale: 0.3 })),
];
const SEEN = 2500, SMALL = 350, REACH = 90, FINE = 1.3; // m: how far the light one is drawn, and of small gear; and the full one, at detail 1; the least detail that gets full ones at all
const MIDDLE = 60, BY = 28, LEAST = 0.7; // m: how far the middle one is drawn, and of small gear, at detail 1; the least detail that gets it
const base = import.meta.env?.BASE_URL ?? './';

// How it lies: ends and sides on the ground beneath.
export function lay({ x, z, turn, y, long, flat, end = 0, up: lift = 0, size = 1, rise = 0, lean = 0, over = 0 }, heightAt) { // over: how high it is, when it lies upside down
  const u = new THREE.Vector3(Math.cos(turn), 0, Math.sin(turn)), v = new THREE.Vector3(-u.z, 0, u.x), at = new THREE.Vector3(x, y ?? 0, z);
  u.y = rise; v.y = lean;
  if (flat) { // pitched on the grass: along the slope beneath it, both ways
    const h = (a, b) => heightAt(x + u.x * a + v.x * b, z + u.z * a + v.z * b), [e, w, s, n] = [h(flat, 0), h(-flat, 0), h(0, flat), h(0, -flat)]; u.y = (e - w) / (2 * flat); v.y = (s - n) / (2 * flat); at.y = (e + w + s + n) / 4;
  } else if (y === undefined && !long) at.y = heightAt(x, z); // small things stand upright
  else if (y === undefined) {
    const h = (a, b) => heightAt(x + u.x * a + v.x * b, z + u.z * a + v.z * b), a0 = long * 0.12, a1 = long * 0.78, w = 0.9, aft = (h(a0, w) + h(a0, -w)) / 2, fore = (h(a1, w) + h(a1, -w)) / 2;
    u.y = (fore - aft) / (a1 - a0); v.y = (h(a0, w) + h(a1, w) - h(a0, -w) - h(a1, -w)) / (4 * w); at.y = aft - u.y * a0;
  }
  u.normalize(); const up = new THREE.Vector3().crossVectors(v, u).normalize(); v.crossVectors(u, up); if (end) { const w = u.clone(); u.multiplyScalar(Math.cos(end)).addScaledVector(up, Math.sin(end)); up.multiplyScalar(Math.cos(end)).addScaledVector(w, -Math.sin(end)); }
  if (over) { at.addScaledVector(up, over); up.negate(); v.negate(); }
  at.y += lift; return new THREE.Matrix4().makeBasis(u, up, v).setPosition(at).scale(new THREE.Vector3(size, size, size));
}

// A straight length of something bent along a line on the ground, [x, z, foot, top] a metre apart with the sea on its right hand. The model runs along x with its back to +z; its height,
// `high`, is drawn out to reach from the foot to the top. The middle of it is `from` metres along. What comes back stands about x, y, z.
export function bend(scene, { x, y, z, bend: { line, from, high } }) {
  const to = new THREE.Group(), p = new THREE.Vector3(), n = new THREE.Vector3(), turned = new THREE.Matrix3(), last = line.length - 1;
  const at = (s) => { const i = Math.min(last - 1, Math.max(0, Math.floor(s))), t = s - i, a = line[i], b = line[i + 1]; return a.map((v, k) => v + (b[k] - v) * (k < 2 ? t : Math.min(1, Math.max(0, t)))); }; // it goes straight on past an end
  scene.updateMatrixWorld(true);
  scene.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.clone(), P = g.attributes.position, M = g.attributes.normal, pos = new Float32Array(P.count * 3), nor = new Float32Array(P.count * 3); turned.getNormalMatrix(o.matrixWorld);
    for (let i = 0; i < P.count; i++) {
      p.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld); const s = from - p.x, [cx, cz, foot, top] = at(s), a = at(s - 0.6), b = at(s + 0.6), l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, tall = (top - foot) / high;
      pos[i * 3] = cx + dz * p.z - x; pos[i * 3 + 1] = foot + (p.y > 0 ? p.y * tall : p.y) - y; pos[i * 3 + 2] = cz - dx * p.z - z;
      if (M) { n.fromBufferAttribute(M, i).applyMatrix3(turned); n.y /= tall; n.normalize(); nor[i * 3] = -dx * n.x + dz * n.z; nor[i * 3 + 1] = n.y; nor[i * 3 + 2] = -dz * n.x - dx * n.z; }
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); if (M) g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.deleteAttribute('tangent'); g.computeBoundingBox(); g.computeBoundingSphere();
    const m = new THREE.Mesh(g, o.material); m.castShadow = o.castShadow; m.receiveShadow = o.receiveShadow; to.add(m);
  });
  return to;
}

export const restKey = (p) => `${p.name} ${p.x.toFixed(2)} ${p.z.toFixed(2)}${p.up ? ` ${p.up}` : ''}`;

// The ground a thing covers: the middle of its box, which way it points, and half its length and width: { x, z, u: [x, z], a, b }, m.
export function stand(matrix, box) {
  const c = box.getCenter(new THREE.Vector3()).applyMatrix4(matrix), e = matrix.elements, l = Math.hypot(e[0], e[2]) || 1, s = box.getSize(new THREE.Vector3());
  return { x: c.x, z: c.z, u: [e[0] / l, e[2] / l], a: (s.x * l + s.y * Math.hypot(e[4], e[6])) / 2, b: (s.z * l) / 2 };
}
// How far x, z is from the nearest of them: m, 0 on one.
export function offStands(stands, x, z) {
  let best = Infinity;
  for (const s of stands) { const dx = x - s.x, dz = z - s.z, p = Math.abs(dx * s.u[0] + dz * s.u[1]) - s.a, q = Math.abs(dz * s.u[0] - dx * s.u[1]) - s.b; best = Math.min(best, Math.hypot(Math.max(0, p), Math.max(0, q))); }
  return best;
}

// Smooth things mirror the sky that is there (sea/sky.js), and the ground below it.
export function mirror(m, env, bright = 0) { // bright: light thrown up on it by bright ground, as a share of what falls there. All ground is taken to throw up a fifth (sea/sky.js): this adds the rest
  const pale = Math.max(0, bright - 0.2);
  if (pale) m.customProgramCacheKey = () => `mirror ${pale}`;
  m.onBeforeCompile = (s) => {
    if (!env.sky) return;
    Object.assign(s.uniforms, env.sky); if (pale) for (const k of ['uSunDir', 'uSunColor', 'uSkyHorizon', 'uSkyTop']) s.uniforms[k] = env.uniforms[k];
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${SKY_GLSL}${pale ? 'uniform vec3 uSunDir, uSunColor, uSkyHorizon, uSkyTop;' : ''}`).replace('#include <lights_fragment_end>', `
      { vec3 rv = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix); rv = normalize(mix(rv, inverseTransformDirection(normal, viewMatrix), material.roughness * material.roughness));
        float lod = 1.0 + 7.0 * sqrt(material.roughness), soft = 0.03 + 0.5 * material.roughness;
        vec3 low = skyLod(vec3(rv.x, 0.03, rv.z), 6.0) * vec3(0.30, 0.27, 0.20), seen = mix(low, skyLod(normalize(vec3(rv.x, max(rv.y, 0.02), rv.z)), lod), smoothstep(-soft, soft, rv.y));
        radiance += seen;${pale ? `
        reflectedLight.indirectDiffuse += BRDF_Lambert(material.diffuseColor) * ${pale.toFixed(2)} * (0.5 - 0.5 * inverseTransformDirection(normal, viewMatrix).y) * (uSunColor * max(uSunDir.y, 0.0) * 0.7 + 3.14 * mix(uSkyHorizon, uSkyTop, 0.5));` : ''} }
      #include <lights_fragment_end>`);
  };
  return m;
}

// A model whose paint differs from one to the next has its hull in pure green (and a moored boat's float in pure magenta), 0.7 of each. How much of either is in a colour is how much of the paint goes there.
export const DYE = /* glsl */`vec3 dyed( vec3 k, vec3 hull, vec3 buoy ) {
  float a = clamp( ( k.g - max( k.r, k.b ) ) / 0.7, 0.0, 1.0 ), b = clamp( ( min( k.r, k.b ) - k.g ) / 0.7, 0.0, 1.0 );
  return max( k - 0.7 * vec3( b, a, b ), 0.0 ) + a * hull + b * buoy; }`;
function painted(m, hex, second = 0) {
  const old = m.onBeforeCompile, uHull = { value: new THREE.Color(hex) }, uTrim = { value: new THREE.Color(second) }, was = m.customProgramCacheKey();
  m.customProgramCacheKey = () => `painted ${was}`;
  m.onBeforeCompile = (s, r) => { old.call(m, s, r); s.uniforms.uHull = uHull; s.uniforms.uTrim = uTrim; s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform vec3 uHull, uTrim;\n${DYE}`).replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = dyed( diffuseColor.rgb, uHull, uTrim );'); };
  return m;
}

// One whose own colours are not wanted: their light and shade, on this paint instead.
function drab(m, hex) {
  const old = m.onBeforeCompile, uDrab = { value: new THREE.Color(hex) }, was = m.customProgramCacheKey();
  m.customProgramCacheKey = () => `drab ${was}`;
  m.onBeforeCompile = (s, r) => { old.call(m, s, r); s.uniforms.uDrab = uDrab; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uDrab;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = max( diffuseColor.r, max( diffuseColor.g, diffuseColor.b ) ) * uDrab;'); };
  return m;
}

export async function createClose(ctx, heightAt) {
  const group = new THREE.Group(), loader = new GLTFLoader(), files = new Map(); group.name = 'close';
  loader.setMeshoptDecoder(MeshoptDecoder);
  const load = (name) => {
    if (!files.has(name)) files.set(name, loader.loadAsync(`${base}models/close/${name}.glb`).then((g) => {
      g.scene.traverse((o) => { if (!o.isMesh) return; o.castShadow = o.receiveShadow = !o.material.transparent; mirror(o.material, ctx.env); for (const t of [o.material.map, o.material.normalMap, o.material.roughnessMap]) if (t) t.anisotropy = 8; });
      return g.scene;
    }));
    return files.get(name);
  };
  const lit = new Map(), glowing = (m) => { if (!lit.has(m)) { const g = mirror(m.clone(), ctx.env); g.emissive.setRGB(1, 0.86, 0.62); g.emissiveIntensity = 0; lit.set(m, g); } return lit.get(m); };
  const tints = new Map(), dyed = (m, { tint, pale, dye, trim, drab: grey }) => { const k = `${m.uuid} ${tint} ${pale} ${dye} ${trim} ${grey}`; if (!tints.has(k)) { const d = mirror(m.clone(), ctx.env, pale); if (tint !== undefined) d.color.multiply(new THREE.Color(tint)); if (dye !== undefined) painted(d, dye, trim); if (grey !== undefined) drab(d, grey); tints.set(k, d); } return tints.get(k); }; // one white model in many colours
  const place = (scene, matrix, p) => { const o = p.bend ? bend(scene, p) : scene.clone(); if (p.tint !== undefined || p.pale || p.drab) o.traverse((k) => { if (k.isMesh) k.material = dyed(k.material, p); }); if (p.lit) o.traverse((k) => { if (k.isMesh && k.material.name === 'glass') k.material = glowing(k.material); }); o.matrix.copy(matrix); o.matrixAutoUpdate = false; o.updateMatrixWorld(true); o.traverse((k) => { k.matrixAutoUpdate = false; }); o.updateMatrixWorld = () => {}; group.add(o); return o; };
  const one = async (p) => {
    const rest = RESTS[restKey(p)], matrix = rest ? new THREE.Matrix4().fromArray(rest) : lay(p, heightAt);
    try { const s = await load(`${p.name}-lite`), lite = place(s, matrix, p); return { ...p, matrix, box: p.bend ? lite.children.reduce((b, m) => b.union(m.geometry.boundingBox), new THREE.Box3()) : new THREE.Box3().setFromObject(s), lite, mid: null, full: null, asked: {} }; } catch (e) { console.warn(`${p.name}: no model, so it is left out`, e); return null; } // the game goes on without it
  };
  const things = (await Promise.all(PLACES.map(one))).filter(Boolean);
  let date; const update = (camera, day = date) => {
    date = day;
    const finer = ctx.detail?.finer ?? 1, waits = []; for (const m of lit.values()) m.emissiveIntensity = 0.5 * ctx.env.uniforms.uNight.value;
    for (const t of things) {
      const d = Math.hypot(camera.position.x - t.x, camera.position.y - t.matrix.elements[13], camera.position.z - t.z), here = (ctx.year ?? 9999) >= (t.since ?? 0) && (!t.summer || pitched(date));
      const want = !here || finer < LEAST ? null : finer >= FINE ? (d < REACH * finer ? 'full' : null) : d < ((t.size && t.dye === undefined && t.name !== 'tentbell') || t.tint !== undefined ? BY : MIDDLE) * finer ? 'mid' : null;
      if (want && !t[want]) waits.push(t.asked[want] ??= load(want === 'full' ? t.name : `${t.name}-mid`).then((s) => { t[want] = place(s, t.matrix, t); t[want].visible = false; }, (e) => { console.warn(`${t.name}: the ${want} model did not load`, e); }));
      const show = want && t[want] ? want : null;
      for (const k of ['mid', 'full']) if (t[k]) t[k].visible = k === show;
      t.lite.visible = here && d < (t.size && t.dye === undefined && t.name !== 'tentbell' ? SMALL : SEEN) && !show;
    }
    return waits;
  };
  const stands = things.map((t) => ({ ...stand(t.matrix, t.box), grown: t.grown }));
  const lights = PLACES.filter((p) => p.lit).flatMap((p) => [0, 1, 2, 3].flatMap((i) => { const a = p.turn + i * Math.PI / 2, c = Math.cos(a), s = Math.sin(a); return [p.x + c * 0.5, p.y + 1.3, p.z + s * 0.5, c, s, 0.6, 1.5, 0, 1.3]; })); // as windows.js has them
  return { group, stands, lights, update, settle: async (camera) => { await Promise.all(update(camera)); update(camera); } };
}
