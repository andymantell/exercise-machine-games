// The inter-island ferries and the smaller launches that follow the races, with the years each was working in Scilly.
// What is known, from where, and what is not: docs/ferries.md. Fields: ../schema.js. Models: public/models/ferries/,
// built by tools/ferries/. The people aboard: ./passengers.js.
const glb = (name) => `models/ferries/${name}.glb`;
const SMBA = 'https://en.wikipedia.org/wiki/St_Mary%27s_Boatmen%27s_Association';
const HISTORY = 'https://www.scillyboating.co.uk/history';
const SIMPLON = 'https://www.simplonpc.co.uk/Scilly2008.html';
const NHS = (n) => `https://www.nationalhistoricships.org.uk/register/${n}`;
const RACE = (id) => `https://www.cornishmemory.com/item/CPGA_${id}`; // dated race photographs
const K50 = 'https://www.seaboats.eu/KingFisher/K50.html';
const STM = "St Mary's";

const ferry = (id, name, built, builder, island, from, to, dims, model, liveries, sources, estimated, notes) => ({
  id, name, kind: 'ferry', built, builder, island, service: [{ from, to }], dims, model: { url: glb(model) },
  liveries: liveries.map(([f, t, title, file]) => ({ from: f, to: t, name: title, ...(file && { url: glb(file) }) })), sources, estimated, notes,
});
// Where people sit aboard Spirit of St Agnes, as in a photograph of May 2019: along the stern facing forward, on the lockers down each side, against the cabin, and on their
// feet in the porch and forward of the cabin. [x, y, z, facing, standing]
const SPIRIT = { helm: [0.45, 1.85, 0.5, 0, 1], seats: [
  ...[-1.95, -1.4, -0.85, -0.3, 0.3, 0.85, 1.4, 1.95].map((x) => [x, 1.28, -6.36, 0, 0]),
  ...[1, -1].flatMap((s) => [-5.6, -5.05, -4.55].map((z) => [2.5 * s, 1.28, z, -1.57 * s, 0])), ...[0, 0.5, 0.95].map((x) => [x, 1.26, -3.6, Math.PI, 0]),
  ...[[1.3, -4.6, 2.6], [-0.4, -4.9, 1.2], [-1.2, -4.2, -2.2], [1.5, 1.6, 0.2], [0.6, 1.9, -0.3], [1.9, 2.4, 0.9]].map(([x, z, a]) => [x, 0.84, z, a, 1]),
] };
// Voyager's: on the slatted benches down the middle and along the sides of her after deck, across the stern, on the cabin's roof, and standing by the cabin door
const VOYAGER = { helm: [0, 1.88, 2.7, 0, 1], seats: [
  ...[0.85, 0.4, -0.4, -0.85].flatMap((x) => [2.75, 3.4, 4.05, 4.7].map((at) => [x, 1.33, at - 8.45, Math.abs(x) > 0.6 ? Math.sign(x) * 1.57 : -Math.sign(x) * 1.57, 0])),
  ...[1, -1].flatMap((s) => [1.4, 2.1, 2.8, 3.5, 4.2, 4.9].map((at) => [2.12 * s, 1.33, at - 8.45, -1.57 * s, 0])),
  ...[[1.9, 5.9, 2.8], [-1.9, 7.2, 0.3], [0.9, 5.2, -1.2], [-1.6, 5.3, 1.9], [1.95, 9.2, 0.2]].map(([x, at, a]) => [x, 0.88, at - 8.45, a, 1]),
] };
// Enterprise's: on the benches down each side of her well and the engine box amidships, and standing under the canvas and at the stern (judged: no photograph looks into her)
const ENTERPRISE = { helm: [-0.73, 0.27, 0.67, 0, 1], seats: [
  ...[1, -1].flatMap((s) => [0.85, 1.4, 1.95, 2.5, 3.05, 3.6, 4.15, 4.6].map((at) => [(at < 1.8 ? 1.34 : 1.45) * s, 0.66, at - 5.45, -1.57 * s, 0])),
  ...[2.6, 3.15, 3.7].flatMap((at) => [0.27, -0.27].map((x) => [x, 0.75, at - 5.45, Math.sign(x) * 1.57, 0])),
  ...[[0.63, 5.7, 2.9], [0.2, 5.1, 0.4], [0.9, 5.0, -1.9], [-0.5, 1.4, 0.1]].map(([x, at, a]) => [x, 0.27, at - 5.45, a, 1]),
] };
// Cyclone's: ten blue shells on the boxes down her middle, facing out, and two facing forward behind the cabin
const CYCLONE = { helm: [0.6, 0.35, 1.25, 0, 1], seats: [
  ...[1, -1].flatMap((s) => [1.31, 2.16, 2.63, 3.10, 3.57].map((at) => [0.42 * s, 0.89, at - 5.6, 1.57 * s, 0])), ...[1, -1].map((s) => [0.32 * s, 0.67, -1.5, 0, 0]),
] };
// Lightning's: ten on the pads down each side of the box in her well, facing out, and two behind the cabin; the helmsman stands at the wheel
const LIGHTNING = { helm: [0.6, 0.35, 1.25, 0, 1], seats: [
  ...[1, -1].flatMap((s) => [1.12, 1.62, 2.37, 2.86, 3.42].map((at) => [0.42 * s, 0.965, at - 5.6, 1.57 * s, 0])), ...[1, -1].map((s) => [0.34 * s, 0.71, 4.13 - 5.6, 0, 0]),
] };
// Faldore's: on the benches round her well, facing in, and on the engine box, facing out; the helmsman stands at the wheel, on her port side
const FALDORE = { helm: [0.62, 0.24, 1.98, 0, 1], seats: [
  ...[1, -1].flatMap((s) => [0.95, 1.5, 2.05, 2.6, 3.15, 3.7, 4.25, 4.75].map((at) => [1.4 * s, 0.685, at - 5.75, -1.57 * s, 0])), ...[0.75, 0.2, -0.35, -0.85].map((x) => [x, 0.685, 0.16 - 5.75, 0, 0]),
  ...[2.85, 3.4, 3.95].flatMap((at) => [0.27, -0.27].map((x) => [x, 0.765, at - 5.75, Math.sign(x) * 1.57, 0])), ...[[-0.3, 6.6, 0.2], [0.3, 5.5, 2.6], [-0.75, 5.0, -1.2]].map(([x, at, a]) => [x, 0.24, at - 5.75, a, 1]),
] };
// Blue Hunter's: on the seats round her after deck, facing in, two on their feet by her doors, and the helmsman inside. A dozen passengers at the most
const HUNTER = { helm: [-0.5, 0.5, -0.45, 0, 1], seats: [
  ...[0.8, 0.27, -0.27, -0.8].map((x) => [x, 0.945, 0.33 - 5.05, 0, 0]), ...[1, -1].flatMap((s) => [0.85, 1.4].map((at) => [1.1 * s, 0.945, at - 5.05, -1.57 * s, 0])), ...[[0.3, 1.5, 0.4], [-0.3, 1.7, -2.4]].map(([x, at, a]) => [x, 0.5, at - 5.05, a, 1]),
] };
// Crusader's: on the slatted benches round her well, facing in, one on the engine box and two standing; the helmsman at the wheel, on her port side. A dozen passengers at the most
const CRUSADER = { helm: [0.6, 0.22, 0.42, 0, 1], seats: [
  ...[[1, 0.8], [1, 1.4], [1, 2.55], [-1, 0.95], [-1, 1.95], [-1, 2.5]].map(([s, at]) => [(at < 1.2 ? 0.77 : 0.88) * s, 0.69, at - 4.7, -1.57 * s, 0]), [0.2, 0.69, 0.5 - 4.7, 0, 0], [-0.1, 0.75, 2.5 - 4.7, Math.PI, 0], ...[[0.5, 1.9, -2.2], [0.1, 3.95, 0.3]].map(([x, at, a]) => [x, 0.22, at - 4.7, a, 1]),
] };
// Calypso II's: on the bench down each side of her well, four standing at either end of the engine box; the helmsman inside at the wheel. A dozen passengers
const CALYPSO = { helm: [0.5, 0.22, 4.55 - 4.7, 0, 1], seats: [
  ...[1, -1].flatMap((s) => [0.8, 1.35, 1.9, 2.45].map((at) => [0.92 * s, 0.68, at - 4.7, -1.57 * s, 0])), ...[[0.35, 1.12, 0.2], [-0.33, 1.15, -0.3], [0.1, 2.95, 0.1], [-0.45, 2.9, 0.6]].map(([x, at, a]) => [x, 0.22, at - 4.7, a, 1]),
] };
// Sea Quest's: on the benches down each side of her well and across its after end, looking in and down at the glass; the helmsman at the wheel. A dozen passengers
const SEAQUEST = { helm: [0.38, 0.2, 0.3, 0, 1], seats: [
  ...[1, -1].flatMap((s) => [0.95, 1.4, 1.85, 2.3].map((at) => [1.17 * s, 0.645, at - 4.57, -1.57 * s, 0])), ...[0.75, 0.25, -0.25, -0.75].map((x) => [x, 0.645, 0.47 - 4.57, 0, 0]),
] };
// Sapphire's: on the slatted benches down her sides and across her stern, facing in; round the rafts and lockers down the middle, facing out; on the engine box; the helmsman
// on his feet in the wheelhouse. Ninety passengers is what she may carry
const SAPPHIRE = { helm: [-0.45, 1.12, 11.45 - 7.5, 0, 1], seats: [
  ...[1, -1].flatMap((s) => [0.95, 1.45, 1.95, 2.45, 2.95, 3.45, 3.95, 4.45, 4.95, 5.4, 7.15, 7.65, 8.15, 8.65, 9.15, 9.65, 10.1].map((at) => [(at < 1.2 ? 1.98 : at < 9 ? 2.07 : 2.0) * s, 1.28, at - 7.5, -1.57 * s, 0])),
  ...[-1.4, -0.9, -0.4, 0.5, 1.0, 1.5].map((x) => [x, 1.28, 0.5 - 7.5, 0, 0]),
  ...[[2.32, 3.58], [4.1, 5.15], [6.55, 7.62]].flatMap(([a, b]) => [0.63, 0.12, -0.42].flatMap((x) => [[x, 1.395, a + 0.2 - 7.5, Math.PI, 0], [x, 1.395, b - 0.2 - 7.5, 0, 0]])),
  ...[1.7, 5.74].flatMap((at) => [-0.85, -0.3, 0.3, 0.85].map((x) => [x, 1.43, at - 7.5, at < 3 ? 0 : Math.PI, 0])), ...[7.95, 8.5, 9.05].flatMap((at) => [[1.0, 1.41, at - 7.5, 1.57, 0], [-0.57, 1.41, at - 7.5, -1.57, 0]]),
] };
// Britannia's: on her two thwarts, facing either way, along the seats down each side forward of the second, on the slatted one between them and round the engine's casing; the helmsman on his feet at the cuddy's bulkhead.
// As seen in photographs of July 2008, where people sat on all of these but the casing
const BRITANNIA = { helm: [0.36, 0.52, 11.25 - 7.165, 0, 1], seats: [
  ...[-1.05, 0.65, 1.1].map((x) => [x, 1.02, 4.38 - 7.165, 0, 0]), ...[-1.2, -0.7, -0.2, 0.3].map((x) => [x, 1.02, 7.82 - 7.165, Math.PI, 0]),
  ...[1, -1].flatMap((s) => [8.7, 9.2, 9.7, 10.2, 10.7].filter((at) => s < 0 || at < 10.6).map((at) => [(at < 10 ? 1.33 : 1.22) * s, 1.02, at - 7.165, -1.5 * s, 0])), ...[8.45, 9.0, 9.5].flatMap((at) => [[0.24, 1.02, at - 7.165, 1.57, 0], [-0.4, 1.02, at - 7.165, -1.57, 0]]),
  ...[3.0, 3.5, 4.0, 4.9, 5.4, 5.85].flatMap((at) => [[0.06, 1.042, at - 7.165, 1.57, 0], [at < 4.5 ? -0.66 : -0.48, 1.042, at - 7.165, -1.57, 0]]),
] };
// Surprise's: on the benches down each side, facing in, on under the roof; on her two thwarts, round the engine's box and the locker, facing out; the helmsman on his feet at the wheel. As seen in 2016, when the box before the after thwart
// had the place of the slatted seat of 2008, so nobody sits there. The accident report says she may carry 72
const SURPRISE = { helm: [0.22, 0.72, 10.6 - 7.145, 0, 1], seats: [
  ...[1, -1].flatMap((s) => [[1.6, 1.33], [2.1, 1.42], [2.6, 1.50], [3.1, 1.57], [3.6, 1.58], [4.4, 1.58], [4.9, 1.58], [5.4, 1.58], [5.9, 1.58], [6.7, 1.58], [7.2, 1.58], [7.7, 1.58], [8.7, 1.55], [9.2, 1.49], [9.7, 1.42]].map(([at, y]) => [y * s, 0.68, at - 7.145, -1.57 * s, 0])),
  ...[-1.0, -0.5, 0.5, 1.0].map((x) => [x, 0.72, 3.99 - 7.145, 0, 0]), ...[-1.05, -0.35, 0.3, 1.0].map((x) => [x, 0.72, 8.24 - 7.145, Math.PI, 0]),
  ...[5.85, 6.35, 6.85, 7.25].flatMap((at) => [1, -1].map((s) => [0.42 * s, 0.815, at - 7.145, 1.57 * s, 0])), ...[8.75, 9.25, 9.8].flatMap((at) => [1, -1].map((s) => [0.28 * s, 1.0, at - 7.145, 1.57 * s, 0])),
] };
// Firethorn's: on the benches round her after deck and on the hatch in the middle of it; in the cabin, down each side facing in and back to back in the middle; before the cabin, and down each side of the bow. The skipper sits at the wheel.
// The benches in the cabin, and most of the after deck, are judged
const FIRETHORN = { helm: [0, 2.72, 7.56 - 9, 0, 0], seats: [
  ...[1, -1].flatMap((s) => [[1.44, 2.1], [1.94, 2.17], [2.43, 2.22], [2.93, 2.27], [3.42, 2.31], [3.92, 2.34], [4.42, 2.37]].map(([at, y]) => [y * s, 1.42, at - 9, -1.57 * s, 0])),
  ...[2.6, 3.25, 3.9].flatMap((at) => [1, -1].map((s) => [0.48 * s, 1.34, at - 9, 1.57 * s, 0])), ...[-1.05, 1.05].map((x) => [x, 1.42, 5.85 - 9, Math.PI, 0]),
  ...[9.6, 10.15, 10.7, 11.25, 11.8, 12.35, 12.9].flatMap((at) => [1, -1].flatMap((s) => [[(1.62 - (at - 8.2) * 0.075 - 0.34) * s, 1.17, at - 9, -1.57 * s, 0], [0.24 * s, 1.17, at - 9, 1.57 * s, 0]])),
  ...[-0.75, -0.25, 0.3, 0.8].map((x) => [x, 1.42, 14.03 - 9, 0, 0]), ...[1, -1].flatMap((s) => [[14.75, 1.4, -1.2], [15.25, 1.17, -1.1], [15.7, 0.92, -1.0]].map(([at, y, turn]) => [y * s, 1.42, at - 9, turn * s, 0])),
] };
// Swordfish II's: on the slatted benches down each side, facing in, on her thwarts, round the engine's casing and, while she was open, on the broad slatted seat aft of it; from 1992 inside the cabin and on the bench on top of it too, but not
// under the ladder. The helmsman on his feet at the wheel behind the screen. She carried seventy-two
const SWORDFISH = (cabin) => ({ helm: [0.3, 0.3, 10.72 - 6.86, 0, 1], seats: [
  ...[1, -1].flatMap((s) => [[1.2, 1.12], [1.7, 1.18], [2.65, 1.26], [3.15, 1.3], [3.65, 1.32], [4.15, 1.35], [4.65, 1.37], [5.15, 1.38], [6.3, 1.4], [6.8, 1.41], [7.3, 1.41], [8.4, 1.37], [8.9, 1.34], [9.4, 1.31], [9.9, 1.26]]
    .filter(([at]) => !cabin || at > (s > 0 ? 6 : 6.5)).map(([at, y]) => [y * s, 0.72, at - 6.86, -1.57 * s, 0])),
  ...[...(cabin ? [] : [2.26]), 5.78, 7.92].flatMap((at) => [-0.95, -0.4, 0.2, 0.8].filter((x) => !cabin || at > 6 || x > -0.7).map((x) => [x, 0.765, at - 6.86, at > 7 ? Math.PI : 0, 0])),
  ...[6.65, 7.2].flatMap((at) => [[0.5, 0.86, at - 6.86, 1.57, 0], [-0.64, 0.86, at - 6.86, -1.57, 0]]),
  ...(cabin ? [1.6, 2.1, 2.6, 3.1, 3.6, 4.1].flatMap((at) => [1, -1].map((s) => [(1.03 + (at - 1.6) * 0.07) * s, 0.765, at - 6.86, -1.57 * s, 0])) : [3.55, 4.05, 4.55].flatMap((at) => [[0.24, 0.72, at - 6.86, 1.57, 0], [-0.27, 0.72, at - 6.86, -1.57, 0]])),
  ...(cabin ? [2.05, 2.55, 3.05, 3.5].flatMap((at) => [[0.6, 2.8, at - 6.86, 1.57, 0], [0.2, 2.8, at - 6.86, -1.57, 0]]) : []),
] });
// Pegasus's: on the six seats of the frame abaft the cabin, back to back and facing outboard, and in the cabin facing forward, where the seats are judged; two on their feet behind the cabin, as in the photograph; the pilot's man at the wheel to port
const PEGASUS = { helm: [0.62, 0.92, 7.12 - 5.71, 0, 0], seats: [
  ...[2.49, 3.01, 3.53].flatMap((at) => [1, -1].map((s) => [0.36 * s, 0.95, at - 5.71, 1.57 * s, 0])), ...[5.54, 6.06, 6.58].flatMap((at) => [1, -1].map((s) => [0.66 * s, 0.92, at - 5.71, 0, 0])), [-0.62, 0.92, 7.12 - 5.71, 0, 0],
  ...[1, -1].map((s) => [0.75 * s, 0.19, 4.5 - 5.71, 0.4 * s, 1]),
] };
// The fishing boats': only their fisherman, on a seat at the wheel, and a second on the other side (judged)
const FISHER = (floor, at, half, x) => ({ helm: [-x, floor + 0.46, at - half, 0, 0], seats: [[x, floor + 0.46, at - half, 0, 0]] });
// Osprey's: on the benches down each side of her well and across her stern, facing in, and on the boxes down the middle, facing out; a few standing, some under the roof behind the wheelhouse; the helmsman at the wheel inside.
// The benches are judged. She may carry ninety-three
const OSPREY = { helm: [-0.45, 1.37, 11.1 - 7.4, 0, 1], seats: [
  ...[1, -1].flatMap((s) => [0.95, 1.4, 1.85, 2.3, 2.75, 3.2, 3.65, 4.1, 4.55, 5.0, 5.45].map((at) => [2.0 * s, 1.375, at - 7.4, -1.57 * s, 0])),
  ...[-1.35, -0.9, -0.45, 0, 0.45, 0.9, 1.35].map((x) => [x, 1.375, 0.52 - 7.4, 0, 0]),
  ...[1.75, 2.2, 2.65, 3.15, 4.35, 4.85, 5.35, 5.85, 6.35].flatMap((at) => [1, -1].map((s) => [0.33 * s, 1.393, at - 7.4, 1.57 * s, 0])),
  ...[[1.1, 6.9, 0.3], [-1.2, 6.6, 2.8], [0.2, 7.2, -0.4], [1.3, 6.2, 1.9], [-1.15, 3.8, 0.8], [1.2, 3.85, -1.2], [-0.1, 1.15, 2.6], [-1.7, 7.0, -0.9], [1.65, 8.4, 1.4], [-1.65, 9.3, -1.6]].map(([x, at, a]) => [x, at > 7.6 ? 1.355 : 0.965, at - 7.4, a, 1]),
] };
// Meridian's: on the benches down each side of her well and across her stern, facing in, and on the boxes down the middle, facing out; up the ladder on the planks each side of the deck over her wheelhouse, looking in,
// and a few on their feet there and in the well; the helmsman at the wheel inside. The benches in the well are judged. She may carry a hundred
const MERIDIAN = { helm: [-0.45, 1.285, 11.1 - 7.4, 0, 1], seats: [
  ...[1, -1].flatMap((s) => [0.95, 1.4, 1.85, 2.3, 2.75, 3.2, 3.65, 4.1, 4.55].map((at) => [2.0 * s, 1.29, at - 7.4, -1.57 * s, 0])),
  ...[-1.35, -0.9, -0.45, 0, 0.45, 0.9, 1.35].map((x) => [x, 1.29, 0.52 - 7.4, 0, 0]),
  ...[1.6, 2.1, 2.6, 3.7, 4.2, 4.7].flatMap((at) => [1, -1].map((s) => [0.33 * s, 1.308, at - 7.4, 1.57 * s, 0])),
  ...[6.55, 7.0, 7.75, 8.2, 8.65, 9.1].flatMap((at) => [1, -1].map((s) => [1.17 * s, 3.745, at - 7.4, -1.57 * s, 0])),
  ...[[0.3, 7.6, 0.3], [-0.35, 8.8, -0.6]].map(([x, at, a]) => [x, 3.32, at - 7.4, a, 1]), ...[[1.1, 5.4, 0.3], [-1.2, 3.1, 2.8], [0.1, 1.05, 2.6], [1.15, 3.1, -1.2]].map(([x, at, a]) => [x, 0.88, at - 7.4, a, 1]),
] };
// Kingfisher's: on the benches down each side of her well and across its after end, facing in, on the engine's box, facing out, and a few standing at the rail; the helmsman in the wheelhouse.
// The benches and the box are judged. She may carry eighty
const KINGFISHER = { helm: [-0.42, 1.34, 11.2 - 7.4, 0, 1], seats: [
  ...[1, -1].flatMap((s) => [1.75, 2.25, 2.75, 3.25, 3.75, 4.25, 4.75, 5.25, 5.75, 6.25, 6.75, 7.25, 7.75, 8.25, 8.75, 9.25].map((at) => [(at < 2 ? 1.72 : 1.8) * s, 1.16, at - 7.4, -1.57 * s, 0])),
  ...[-1.05, -0.55, 0, 0.55, 1.05].map((x) => [x, 1.16, 1.1 - 7.4, 0, 0]), ...[6.2, 6.8, 7.4, 7.95].flatMap((at) => [1, -1].map((s) => [0.42 * s, 1.165, at - 7.4, 1.57 * s, 0])),
  ...[[0.4, 9.1, 0.2], [-0.5, 9.4, 2.6], [0.9, 3.6, 1.4], [-0.7, 2.6, -1.3], [0.2, 4.6, 0.5], [-0.3, 3.4, 2.2]].map(([x, at, a]) => [x, 0.74, at - 7.4, a, 1]),
] };
// Golden Spray's: on the side benches of her open well, facing in, on the boxes down the middle, facing out, and on the thwarts, facing forward; the helmsman stands behind the screen.
// All of it is in photographs of her empty. She may carry seventy-two
const GOLDENSPRAY = { helm: [0.76, 0.22, 10.62 - 6.86, 0, 1], seats: [
  ...[[1.6, 1.12], [2.1, 1.22], [2.6, 1.3], [3.1, 1.36], [4.3, 1.45], [4.8, 1.46], [5.3, 1.46], [5.8, 1.46], [6.3, 1.45], [7.6, 1.4], [8.1, 1.36], [8.6, 1.31], [9.1, 1.24]]
    .flatMap(([at, x]) => [1, -1].filter((s) => s > 0 || (at !== 4.3 && at !== 7.6)).map((s) => [x * s, 0.5 + 0.026 * (at - 1.6), at - 6.86, -1.57 * s, 0])),
  ...[2.2, 2.75, 4.25, 4.8, 5.3, 6.0, 8.4, 9.0].flatMap((at) => [1, -1].map((s) => [0.2 * s, at < 7 ? 0.55 : 0.66, at - 6.86, 1.57 * s, 0])),
  ...[[3.7, 0.56, 1.25], [7.0, 0.65, 0.95], [9.9, 0.73, 0.95]].flatMap(([at, y, w]) => [-w, w].map((x) => [x, y, at - 6.86, 0, 0])),
] };
// Seahorse's: on the benches down both sides of her well and across the stern, facing in, and a few standing at the rail of the deck behind the wheelhouse; the helmsman stands at the wheel. No photograph looks
// down into the well, so the places are judged. Those in the saloon can't be seen from outside
const SEAHORSE = { helm: [-0.3, 3.2, 8.93 - 8.84, 0, 1], seats: [
  ...[[1.0, 1.82], [1.5, 1.86], [2.0, 1.9], [2.5, 1.93], [3.0, 1.96], [3.5, 1.99], [4.0, 2.01], [4.5, 2.03], [5.0, 2.05], [6.0, 2.09], [6.6, 2.11]].flatMap(([at, x]) => [1, -1].map((s) => [x * s, 1.09, at - 8.84, -1.57 * s, 0])),
  ...[-1.35, -0.8, 0.75, 1.3].map((x) => [x, 1.09, 0.38 - 8.84, 0, 0]),
  ...[5.7, 6.4].map((at) => [-0.85, 2.36, at - 8.84, 1.57, 1]),
] };
// Guiding Star's: on the benches down both sides of her well, facing in, along the slatted seat down the middle, facing out, round the engine box and across the stern; the helmsman stands at the wheel, a little to
// starboard, as in 2008. The benches are as seen from above with her empty; how high they are is judged
const GUIDINGSTAR = { helm: [-0.5, 0.3, 11.95 - 7.62, 0, 1], seats: [
  ...[1.7, 2.25, 2.8, 3.35, 3.9, 4.45, 5.0, 5.55, 6.1, 7.2, 7.75, 8.3, 8.85, 9.4, 9.95].flatMap((at) => [1, -1].map((s) => [(1.3 - 0.018 * (at - 7) ** 2) * s, 0.42, at - 7.62, -1.57 * s, 0])),
  ...[7.8, 8.35, 8.9, 9.45, 10.0].flatMap((at) => [1, -1].map((s) => [0.3 * s, 0.42, at - 7.62, 1.57 * s, 0])),
  ...[-0.35, 0.35].map((x) => [x, 0.76, 6.1 - 7.62, Math.PI, 0]),
  ...[-0.55, 0, 0.55].map((x) => [x, 0.43, 1.05 - 7.62, 0, 0]),
] };
// Sea King's: on the benches down both sides of her well, facing in, along the seat down the middle aft, facing out, on the lids of her engine boxes and of the box forward of them, on the thwart and across the
// stern, as people sat in 2008; the helmsman stands at the wheel, to port. How high the benches are is judged
const SEAKING = { helm: [0.52, 0.14, 13.25 - 8.685, 0, 1], seats: [
  ...[2.7, 3.25, 3.8, 4.35, 4.9, 5.45, 6.0, 6.55, 7.1, 7.65, 9.6, 10.15, 10.7, 11.25, 11.8, 12.35, 12.9].flatMap((at) => [1, -1].map((s) => [(1.53 - 0.0105 * Math.abs(at - 9.8) ** 2) * s, 0.53, at - 8.685, -1.57 * s, 0])),
  ...[2.7, 3.3, 3.9, 4.5].flatMap((at) => [1, -1].map((s) => [-0.05 + 0.2 * s, 0.58, at - 8.685, 1.57 * s, 0])),
  ...[-0.66, 0.3, 0.8].map((x) => [x, 0.875, 6.3 - 8.685, Math.PI, 0]), ...[-0.85, -0.45].map((x) => [x, 0.875, 7.8 - 8.685, 0, 0]), ...[1.2, -1.2].map((x) => [x, 0.58, 8.4 - 8.685, 0, 0]),
  ...[9.2, 9.8, 10.4].map((at) => [0.25, 0.72, at - 8.685, 1.57, 0]), ...[-0.85, 0.8].map((x) => [x, 0.58, 1.9 - 8.685, 0, 0]),
] };
// The brown Commodore's: on the benches down both sides of her well, facing in, and down the middle, facing out; the helmsman stands at the wheel, to starboard. The benches are judged from how high people sat in the 1990s
const COMMODORE = { helm: [-0.62, 0.26, 9.45 - 6.24, 0, 1], seats: [
  ...[1.6, 2.15, 2.7, 3.25, 3.8, 4.35, 4.9, 5.45, 6.0, 6.55, 7.1, 7.6].flatMap((at) => [1, -1].map((s) => [(1.45 - 0.016 * (at - 3.8) ** 2) * s, 0.65, at - 6.24, -1.57 * s, 0])),
  ...[3.6, 4.2, 4.8, 5.4, 6.0, 6.6].flatMap((at) => [1, -1].map((s) => [0.26 * s, 0.65, at - 6.24, 1.57 * s, 0])),
] };
const D = (length, beam, draught) => ({ length, beam, draught });

export const FERRIES = [
  // --- St Martin's
  ferry('commodore', 'Commodore', 1930, 'Francis Maynard, Chiswick', "St Martin's", 1976, 1991, D(16.46, 4.75, 1.07), 'commodore',
    [[1976, 1991, 'blue, white band, white wheelhouse']],
    [NHS(543), 'https://www.adls.org.uk/new-britannic', 'https://en.wikipedia.org/wiki/Tresco_Boat_Services'], ['liveries', 'service'],
    'New Britannic of Ramsgate, a Dunkirk Little Ship, renamed for Scilly. Drawn from a photograph Andy found, with her name on the wheelhouse. Her name passed to a second boat: see commodore-brown.'),
  { ...ferry('enterprise', 'Enterprise', 1986, null, "St Martin's", 1993, null, D(10.9, 3.7, 0.73), 'enterprise', [],
    [SIMPLON, 'https://www.ios-wildlifetrust.org.uk/st-agnes-boating', 'https://www.geograph.org.uk/photo/6141571', 'https://www.geograph.org.uk/photo/3241664', 'https://www.vesselfinder.com/vessels/details/235050799'],
    ['dims', 'liveries', 'service.1.to', 'model: what is under water, and inside her'],
    "St Martin's until 2007, then St Agnes, as Enterprise of St Agnes; 66 passengers. Measured off two photographs solved together, of November 2012 and May 2019. They give her shape; her size is from ship trackers, which have 10 m by 4 m in whole metres, and could be 5 % out. At St Martin's she was blue and brown, as Andy remembers her: with no photograph of her then, she is painted like the brown Commodore, as Andy asked."),
    model: { url: 'models/close/enterprise-lite.glb', fine: 'models/close/enterprise.glb' }, seats: ENTERPRISE, service: [{ from: 1993, to: 2007 }, { from: 2008, to: null, island: 'St Agnes' }], liveries: [
      { from: 1993, to: 2007, name: 'blue, white band, red line, brown wood', url: 'models/close/enterprise-martins-lite.glb', fine: 'models/close/enterprise-martins.glb' },
      { from: 2008, to: 2015, name: 'white, brown wood, blue canvas', url: 'models/close/enterprise-blue-lite.glb', fine: 'models/close/enterprise-blue.glb' },
      { from: 2016, to: null, name: 'white, brown wood, white canvas edged in orange' }] },
  { ...ferry('commodore-brown', 'Commodore', null, null, "St Martin's", 1992, 1999, D(12.48, 3.6, 0.95), 'commodore-brown', [],
    [RACE('PUDDI_018'), RACE('PUDDI_201'), RACE('DPEARCE_029'), 'http://scillywebcam.blogspot.com/2010/07/blog-post_27.html'], ['dims', 'service', 'model: her width, the benches and floor, inside her wheelhouse, and what is under water'],
    "The later Commodore, named by Andy and by a Scilly blog that met her at Falmouth in 2010. At the races in 1994 and in other 1990s photographs. Drawn from four photographs solved together; her length is judged from the gigs beside her. Her years are set to follow New Britannic's."),
    model: { url: 'models/close/commodore-brown-lite.glb', fine: 'models/close/commodore-brown.glb' }, seats: COMMODORE, liveries: [{ from: 1992, to: 1999, name: 'blue, white band, varnished wheelhouse' }] },
  { ...ferry('voyager', "Voyager of St Martin's", 1996, null, "St Martin's", 1996, null, D(16.9, 5.5, 1.1), 'voyager', [],
    ['https://www.geograph.org.uk/photo/5441087', 'https://www.geograph.org.uk/photo/5446180', 'https://www.flickr.com/photos/jhluxton/40766411973/', SIMPLON],
    ['dims', 'service.0.to', 'liveries.0.from', 'liveries.0.to', 'liveries.1.from', 'model: what is under water, and inside her cabin'],
    'Measured off four photographs solved together: June 2014 (Andy), June 2017 and October 2002. No published size found. Navy in 2002 and 2014, a lighter blue by June 2017.'),
    model: { url: 'models/close/voyager-lite.glb', fine: 'models/close/voyager.glb' }, seats: VOYAGER, liveries: [
      { from: 1996, to: 2016, name: 'navy, white houses, red strake', url: 'models/close/voyager-navy-lite.glb', fine: 'models/close/voyager-navy.glb' },
      { from: 2017, to: null, name: 'mid blue, white houses, red strake' }] },

  // --- Tresco and Bryher
  { ...ferry('cyclone', 'Cyclone', 2003, 'Mainstay Marine', 'Tresco', 2003, null, D(11.2, 3.9, 0.5), 'cyclone', [],
    ['https://www.findafishingboat.com/cyclone/ad-135471', 'https://www.rib.net/forum/f21/commercially-coded-mainstay-marine-ribworker-for-sale-90632.html', 'https://www.geograph.org.uk/photo/3734605', 'https://www.geograph.org.uk/photo/1766306'],
    ['service', 'liveries: when her lettering changed', 'model: what is under water, inside her cabin, and her seats before 2016'],
    'A jet boat, one of a pair with Hurricane, for 12 passengers. To 2015 as photographed in 2007 and 2013; her tubes were renewed in December 2015, and from then she is drawn as in July 2023, when she was for sale. Whether she has left the islands is not known.'),
    model: { url: 'models/close/cyclone-lite.glb', fine: 'models/close/cyclone.glb' }, seats: CYCLONE, liveries: [
      { from: 2003, to: 2015, name: 'yellow cabin, navy tubes with yellow bars, Bryher Boat Services', url: 'models/close/cyclone-old-lite.glb', fine: 'models/close/cyclone-old.glb' },
      { from: 2016, to: null, name: 'yellow cabin, blue and black tubes, Tresco Boat Services' }] },
  { ...ferry('hurricane', 'Hurricane', 2003, 'Mainstay Marine', 'Bryher', 2008, null, D(11.2, 3.9, 0.5), 'hurricane', [[2008, null, 'yellow cabin, sky blue and black tubes, Bryher Boat Services']],
    ['https://www.geograph.org.uk/photo/2173736', 'https://www.geograph.org.uk/photo/2168754', 'https://www.geograph.org.uk/photo/3442219', SIMPLON, 'https://www.rib.net/forum/f21/commercially-coded-mainstay-marine-ribworker-for-sale-90632.html'],
    ['built', 'service', 'liveries', 'dims: taken as Cyclone\'s, which fits', 'model: what is under water, inside her cabin, her seats and her stern'],
    'Cyclone\'s sister, "nearly identical in age and specification" to their seller. She came from the Boatmen\'s Association on St Mary\'s, where she was Wizard, by July 2008. Drawn as photographed in October 2010 and April 2013; how she looked before and after is not known.'),
    model: { url: 'models/close/hurricane-lite.glb', fine: 'models/close/hurricane.glb' }, seats: CYCLONE },
  { ...ferry('lightning', 'Lightning', null, 'Mainstay Marine', "St Martin's", 2008, null, D(11.2, 3.9, 0.5), 'lightning', [[2008, null, 'orange cabin with a green band, green and black tubes']],
    ['https://www.flickr.com/photos/sh_johnson1980/23482975371/', 'https://www.flickr.com/photos/108060546@N06/10760289514/', 'https://www.flickr.com/photos/seaslater/6198706820/', SIMPLON],
    ['builder: from her likeness to Cyclone and Hurricane', 'service', 'liveries: the same in 2010, 2013 and 2015; before and after is not known', "dims: taken as Cyclone's, which fits", 'model: what is under water, inside her cabin, its back, and her stern'],
    "St Martin's Boat Services' jet boat, on the same hull as Hurricane. Drawn as photographed in June 2010, November 2013 and October 2015."),
    model: { url: 'models/close/lightning-lite.glb', fine: 'models/close/lightning.glb' }, seats: LIGHTNING },
  { ...ferry('faldore', 'Faldore', 1981, 'Aquastar, Guernsey', 'Tresco', 2021, null, D(11.58, 3.95, 0.75), 'faldore', [[2021, null, 'blue, white house, black rubbers']],
    ['https://www.findafishingboat.com/faldore/ad-132970', SIMPLON],
    ['service.0.from', 'service.0.to', 'dims.draught: the hull alone, without her keel', 'model: what is under water, her starboard side and her cuddy'],
    'An Aquastar 38 for 50 passengers, Bryher\'s Faldore II in 2008 and Tresco Boat Services\' Faldore when she was for sale after her refit of 2021. The advert says 3.59 m in beam and 1.80 m in draught; she measures 3.95 m over her rubbers. No photograph of her before the refit has been found, so she is here from 2021.'),
    model: { url: 'models/close/faldore-lite.glb', fine: 'models/close/faldore.glb' }, seats: FALDORE },

  // --- St Mary's, the small boats that sail for themselves
  { ...ferry('bluehunter', 'Blue Hunter', null, 'Aquastar, Guernsey', STM, 2008, null, D(10.05, 3.43, 0.62), 'bluehunter', [[2008, null, 'navy, cream topsides, blue canvas']],
    ['https://www.geograph.org.uk/photo/2379731', 'https://www.geograph.org.uk/photo/2379732', 'https://www.flickr.com/photos/13706945@N00/6339441858/', 'https://www.flickr.com/photos/25529468@N00/4781200690/', SIMPLON, 'https://torbay.boatshed.com/aquastar_ocean_ranger_33-boat-202055.html'],
    ['built', 'builder: from her looks', 'service', 'dims: an Aquastar 33\'s, which her proportions match; draught is the hull alone, without her keel', 'model: inside her and what is under water'],
    'Paul Osborne\'s boat for day trips, evening trips and private hire, for 12 passengers. Known from July 2008 to April 2011, and drawn as in April 2011. When she came and went is not known.'),
    model: { url: 'models/close/bluehunter-lite.glb', fine: 'models/close/bluehunter.glb' }, seats: HUNTER },
  { ...ferry('crusader', 'Crusader', null, 'Mitchell Mouldings, Essex', STM, 2008, null, D(9.45, 3.1, 0.91), 'crusader', [[2008, null, 'dark blue, white house, blue canvas']],
    ['https://www.flickr.com/photos/waterford_man/3869583779/', 'https://www.flickr.com/photos/waterford_man/5579439103/', 'https://www.flickr.com/photos/waterford_man/5616753280/', 'https://www.flickr.com/photos/8225010@N03/5766032658/', SIMPLON, 'https://www.liverpool.ac.uk/~cmi/boat/mitchell.html', 'https://visitislesofscilly.com/experience/things-to-do/crusader-island-boat-trips-p3488553'],
    ['built', 'service.0.from', 'dims.draught: as deep as she floats in 2009', 'liveries: how she looked after 2010', 'model: inside her, and her stern'],
    'A Mitchell 31 Mk II for 12 passengers, run by Paul Hicks in July 2008 and still taking trips in 2024. Drawn from the maker\'s scale drawing and four photographs. The maker\'s brochure gives her beam as 3.35 m, but its drawing and the photographs both make it 3.1 m.'),
    model: { url: 'models/close/crusader-lite.glb', fine: 'models/close/crusader.glb' }, seats: CRUSADER },

  { ...ferry('calypso', 'Calypso II', null, 'Mitchell Mouldings, Essex', STM, 2008, null, D(9.45, 3.1, 0.91), 'calypso', [[2008, null, 'black, white line, blue below, white house']],
    ['https://www.mummytravels.com/calypso-boat-trip-around-the-isles-of-scilly', 'https://www.flickr.com/photos/108060546@N06/10823083133/', SIMPLON, 'https://www.liverpool.ac.uk/~cmi/boat/mitchell.html'],
    ['built', 'service.0.from', 'dims.beam: 3.1 m, as her sister boat Crusader', 'dims.draught', 'liveries: before 2013 and after 2015', 'model: her well, inside her, her stern and her port side'],
    'A Mitchell 31 Mk III for 12 passengers, run by Tim Fortey in July 2008. Drawn from two photographs of her, of 2013 and 2015, and two of another boat of the same make.'),
    model: { url: 'models/close/calypso-lite.glb', fine: 'models/close/calypso.glb' }, seats: CALYPSO },

  // Sea Quest, whose passengers look at the bottom through her glass
  { ...ferry('seaquest', 'Sea Quest', null, null, STM, 2008, null, D(9.14, 3.4, 0.7), 'seaquest', [[2008, null, '']],
    ['https://seaquestscilly.co.uk/about', 'https://www.islesofscilly-travel.co.uk/experiences/sea-quest/', 'https://www.flickr.com/photos/13706945@N00/6339534382/', SIMPLON],
    ['built', 'service.0.from', 'dims.beam: 3.4 m, read from photographs to about 10 cm', 'dims.draught', 'liveries: the year her lettering changed', 'model: inside her, and her stern with the new lettering'],
    'The glass-bottomed boat, 30 feet long and for 12 passengers, run by Alfred Hicks in July 2008. Her own website says she has taken people out for over 20 years.'),
    liveries: [
      { from: 2008, to: 2024, name: 'black, pale blue lettering, dolphins', url: 'models/close/seaquest-old-lite.glb', fine: 'models/close/seaquest-old.glb' },
      { from: 2025, to: null, name: 'black, plain white lettering', url: 'models/close/seaquest-lite.glb', fine: 'models/close/seaquest.glb' },
    ],
    model: { url: 'models/close/seaquest-lite.glb', fine: 'models/close/seaquest.glb' }, seats: SEAQUEST },

  // --- St Mary's Boatmen's Association, wooden launches
  { ...ferry('guiding-star', 'Guiding Star', 1933, 'Percy Mitchell, Portmellon', STM, 1963, null, D(15.24, 3.6, 0.92), 'guiding-star', [], [NHS(324), SMBA, SIMPLON],
    ['liveries.0', 'liveries.1.from', 'dims.beam: 3.6 m over her rubbing strakes, read from photographs', 'model: her stern, the forward end of her well, inside her cabin and what is under water'],
    'The oldest of the launches, for 72 passengers. Drawn as in July 2008 from six photographs of that day, solved together. The register gives her beam as 3.32 m; she measures 3.4 m at the waterline and 3.6 m over her rubbing strakes. How she looked before is not known in any detail.'),
    model: { url: 'models/close/guidingstar-lite.glb', fine: 'models/close/guidingstar.glb' }, seats: GUIDINGSTAR, liveries: [
      { from: 1963, to: 1999, name: 'white, open', url: glb('guiding-star-1963') },
      { from: 2000, to: null, name: 'blue, white band' }] },
  { ...ferry('britannia', 'Britannia', 1944, 'for the Admiralty', STM, 1966, null, D(14.33, 3.9, 1.0), 'britannia', [], [SMBA, HISTORY, SIMPLON],
    ['liveries.0', 'liveries.1.from', 'dims.beam: 3.9 m over her strakes, read from photographs', 'model: her seats aft, her wheel, what is under water, and all her fittings before 2000'],
    'Drawn as in July 2008 from five photographs solved together. Her draught is from the marks painted on her: 0.7 m at the bow and 1.0 m at the stern. No photograph found shows her before 2000: the plain blue with a red line is a guess.'),
    model: { url: 'models/close/britannia-lite.glb', fine: 'models/close/britannia.glb' }, seats: BRITANNIA, liveries: [
      { from: 1966, to: 1999, name: 'blue, red line', url: 'models/close/britannia-old-lite.glb', fine: 'models/close/britannia-old.glb' },
      { from: 2000, to: null, name: 'blue, white band, red line' }] },
  { ...ferry('surprise', 'Surprise', 1949, null, STM, 1965, null, D(14.29, 4.28, 0.74), 'surprise', [],
    ['https://assets.publishing.service.gov.uk/media/595352efed915d0baf000074/MAIBInvReport14_2017.pdf', RACE('PUDDI_104'), RACE('HITCH_009'), SIMPLON], ['dims.beam: 4.28 m over her rubber, read from photographs', 'liveries.0', 'liveries.1.from', 'liveries.2.from', 'liveries.3.from: the year she changed hands', 'model: the wheelhouse inside as it was in 2008, the well before 2016, what is under water'],
    'The accident report says built 1949 at Chichester; National Historic Ships says 1945 at Christchurch. Drawn as in July 2008 from four photographs, and as repainted by 2016 from two in the report, all solved together.'),
    model: { url: 'models/close/surprise-late-lite.glb', fine: 'models/close/surprise-late.glb' }, seats: SURPRISE, liveries: [
      { from: 1965, to: 1987, name: 'red, white band', url: glb('surprise-1966') }, { from: 1988, to: 2002, name: 'bright red, pale blue rail', url: glb('surprise-1990s') },
      { from: 2003, to: 2010, name: 'red, light blue rail', url: 'models/close/surprise-2008-lite.glb', fine: 'models/close/surprise-2008.glb' },
      { from: 2011, to: null, name: 'dark red, navy rail' }] },
  { ...ferry('sea-king', 'Sea King', 1947, 'Mashford, Cremyll', STM, 1963, null, D(17.37, 4.0, 1.0), 'sea-king', [], [SMBA, HISTORY, SIMPLON],
    ['liveries', 'dims.draught', 'dims.beam: 4.0 m over her rubbing strakes, read from photographs', 'model: her starboard side aft, her wheel, what is under her foredeck and under water'],
    'The longest of the open launches. Drawn as in July 2008 from five photographs solved together. How she looked in earlier years is not known.'),
    model: { url: 'models/close/seaking-lite.glb', fine: 'models/close/seaking.glb' }, seats: SEAKING, liveries: [{ from: 1963, to: null, name: 'red, blue deck' }] },
  { ...ferry('golden-spray', 'Golden Spray', 1947, 'Margate', STM, null, null, D(13.72, 3.75, 0.7), 'golden-spray', [],
    [SMBA, HISTORY, RACE('PUDDI_195'), SIMPLON], ['dims.draught', 'service', 'liveries.0.from', 'liveries.1.from', 'model: before 2000 a simple shape; after, what is under water and under her foredeck'],
    'Came to the Isles of Scilly Steamship Company first, and to the St Mary\'s boatmen in about 1968. Roy Duncan\'s boat in July 2008, for 72 passengers. Drawn from six photographs solved together; the pale blue is from the 1990s.'),
    model: { url: 'models/close/goldenspray-lite.glb', fine: 'models/close/goldenspray.glb' }, seats: GOLDENSPRAY, liveries: [
      { from: null, to: 1999, name: 'pale blue all over', url: glb('golden-spray-1990s') }, { from: 2000, to: null, name: 'white, pale blue lines' }] },
  { ...ferry('swordfish-ii', 'Swordfish II', null, 'liberty boat of HMS Woolwich', STM, 1962, 1997, D(13.72, 3.5, 0.72), 'swordfish-ii', [],
    ['https://www.scillyoldboatman.uk/', 'https://www.flickr.com/photos/jhluxton/39987162843/', SMBA], ['dims.draught', 'model: her bottom, the inside and after end of the cabin, what is under her foredeck', 'liveries.0.from: no picture of the 1960s in colour'],
    'Bought from the Navy in about 1960 and converted over the winter of 1961 to 1962, for 72 passengers. A cabin with a deck on top was built over the winter of 1991 to 1992. Drawn from six photographs solved together.'),
    model: { url: 'models/close/swordfish-open-lite.glb', fine: 'models/close/swordfish-open.glb' }, seats: SWORDFISH(false), liveries: [
      { from: 1962, to: 1991, name: 'blue, white band, red rail, open' }, { from: 1992, to: null, name: 'blue, white band, red rail, cabin aft', url: 'models/close/swordfish-cabin-lite.glb', fine: 'models/close/swordfish-cabin.glb', seats: SWORDFISH(true) }] },
  ferry('lily-of-laguna', 'Lily of Laguna', 1927, null, STM, 1958, 2000, D(13.7, 3.9, 0.95), 'lily-of-laguna',
    [[1958, 1979, 'white over rust red'], [1980, 2000, 'pale green, white bow', 'lily-of-laguna-1990s']], [SMBA, HISTORY, RACE('PUDDI_192'), RACE('PUDDI_256')], ['dims', 'liveries.0.to', 'liveries.1.from']),
  ferry('southern-queen', 'Southern Queen', 1926, 'Short Brothers', STM, 1962, 1995, D(15.53, 3.66, 1.0), 'southern-queen', [[1962, 1995, 'green, estimated']],
    [NHS(328), SMBA], ['dims.draught', 'liveries', 'model'], 'A Dunkirk Little Ship. No picture of her at work in Scilly found: the hull is her registered size, the rest is a guess.'),
  ferry('kingsley-ii', 'Kingsley II', 1934, null, STM, 1972, 2003, D(15.24, 3.6, 0.9), 'kingsley-ii', [[1972, 2003, 'white, red line, blue rail']],
    [SMBA, HISTORY, RACE('PUDDI_154'), RACE('PUDDI_098'), RACE('PUDDI_210')], ['dims.beam', 'dims.draught', 'service'], 'Drawn as in 1997, open. Another photograph from the 1990s shows her with a white wheelhouse.'),
  ferry('buccaneer', 'Buccaneer', null, null, STM, 1977, 2003, D(13.7, 3.6, 0.9), 'buccaneer', [[1977, 2003, 'pale green, red bottom']],
    [HISTORY, RACE('PUDDI_127'), RACE('PUDDI_203')], ['dims'], 'Working before 1977 too, on her own account.'),
  ferry('black-swan', 'Black Swan', 1944, null, STM, 1986, 2003, D(13.72, 3.81, 1.07), 'black-swan', [[1986, 2003, 'cream, dark blue lines']],
    [SMBA, HISTORY], ['liveries', 'service'], 'Once Queen of Helford. The Association also mentions a Black Swan in about 1968.'),
  ferry('nemo', 'Nemo', null, null, STM, 1957, 1965, D(11.6, 3.3, 0.85), 'nemo', [[1957, 1965, 'white, black band']], [HISTORY, 'Colour postcard of the Old Quay, about 1960'], ['dims']),
  ferry('gondolier', 'Gondolier', null, null, STM, null, 1968, D(14.6, 4.0, 1.0), 'gondolier', [[null, 1968, 'grey blue, varnished']], [HISTORY, 'Colour postcard of the Old Quay, about 1960'], ['dims', 'service.0.from']),

  // --- St Agnes. In full detail, by tools/close/spirit.py, so with a light file and a fine one
  { ...ferry('spirit-of-st-agnes', 'Spirit of St Agnes', 1994, 'Souter Shipyard, Cowes', 'St Agnes', 1994, null, D(13.41, 5.79, 1.0), 'spirit', [[1994, null, 'blue, grey band, white upperworks']],
    ['https://www.vesselfinder.com/vessels/details/9112210', 'https://www.britishmarine.co.uk/resources/member-features/member-feature-remote-connected',
      'https://www.geograph.org.uk/photo/3093886', 'https://www.geograph.org.uk/photo/3442232', 'https://www.geograph.org.uk/photo/3451714', 'https://www.geograph.org.uk/photo/6140099',
      'https://www.flickr.com/photos/jhluxton/55215266906/', 'https://www.flickr.com/photos/jhluxton/55238193745/', 'https://www.flickr.com/photos/jhluxton/47679862562/', 'https://www.flickr.com/photos/nickkaye/7902906602/'],
    ['mass', 'service.0.to', 'liveries.0.from', 'model: what is under water, and inside her porch'],
    'A steel catamaran, 44 ft. Drawn as in photographs of April 2026; in 2003 and 2012 her hulls were a darker blue and the fenders round her bows were fatter, and in 2011 to 2019 her life raft was on the cabin roof. Her draught is read off the marks on her side.'),
  model: { url: 'models/close/spirit-lite.glb', fine: 'models/close/spirit.glb' }, mass: 20000, seats: SPIRIT },

  // --- The fleet of today
  { ...ferry('kingfisher', "Kingfisher of St Mary's", 1995, 'Kingfisher Boats (K50)', STM, 1995, null, D(14.94, 4.95, 1.0), 'kingfisher', [[1995, null, 'two blues, orange roof']],
    [SMBA, K50, SIMPLON, RACE('PUDDI_028')], ['dims.draught', 'liveries: how she looked before and after 2008', 'model: the benches in her well, what is under water, and inside her wheelhouse'],
    'Alec Hicks\'s boat in July 2008, for 80 passengers. Drawn from four photographs of that month solved together.'),
    model: { url: 'models/close/kingfisher-lite.glb', fine: 'models/close/kingfisher.glb' }, seats: KINGFISHER },
  { ...ferry('seahorse', 'Seahorse', 1997, "Peter Martin, St Mary's", STM, 1997, null, D(17.68, 5.1, 1.2), 'seahorse', [[1997, null, 'red, white upperworks']],
    [SMBA, SIMPLON], ['dims.draught', 'liveries: how she looked before and after 2008', 'model: her starboard side where it could differ, the benches and floor of her well, the stairs, the inside of her saloon and wheelhouse, what is under water'],
    'The boatmen\'s all-weather boat, of wood, Stephen Hicks\'s in July 2008, for 100 passengers. Drawn from five photographs of 2007 and 2008 solved together.'),
    model: { url: 'models/close/seahorse-lite.glb', fine: 'models/close/seahorse.glb' }, seats: SEAHORSE },
  { ...ferry('sapphire', 'Sapphire', 2000, 'Kingfisher Boats (K50)', STM, 2000, null, D(15.0, 4.95, 1.0), 'sapphire', [[2000, null, 'dark blue, varnished rail']], [SMBA, K50, SIMPLON], ['dims.draught', 'model: what is under water, and inside her wheelhouse'],
    'Joe Pender\'s boat in July 2008, for 90 passengers. Drawn from five photographs of that month solved together; how she looked before and after is not checked.'),
    model: { url: 'models/close/sapphire-lite.glb', fine: 'models/close/sapphire.glb' }, seats: SAPPHIRE },
  { ...ferry('osprey', "Osprey of St Mary's", 2003, 'Kingfisher Boats (K50)', STM, 2003, null, D(15.0, 4.95, 1.05), 'osprey', [[2003, null, 'dark blue, white band']],
    [SMBA, K50, SIMPLON], ['dims.draught', 'liveries: how she looked before and after 2008', 'model: the benches in her well, the back and inside of her wheelhouse, the deck of her flying bridge, what is under water'],
    'Andy Howells\'s boat in July 2008, for 93 passengers. Drawn from four photographs of that month solved together.'),
    model: { url: 'models/close/osprey-lite.glb', fine: 'models/close/osprey.glb' }, seats: OSPREY },
  { ...ferry('meridian', 'Meridian', 2003, 'Kingfisher Boats (K50)', STM, 2003, null, D(15.0, 4.95, 1.05), 'meridian', [[2003, null, 'green']],
    [SMBA, K50, SIMPLON, RACE('GAGE_221')], ['dims.draught', 'liveries: how she looked before and after 2008', 'model: the benches in her well, the back and inside of her wheelhouse, the console and ladder of the deck above, what is under water'],
    'Jeremy Phillips\'s boat in July 2008, for 100 passengers. Drawn from two photographs of that month and an older one, solved together.'),
    model: { url: 'models/close/meridian-lite.glb', fine: 'models/close/meridian.glb' }, seats: MERIDIAN },
  { ...ferry('firethorn', 'Firethorn of Bryher', 1991, 'Chapman and Hewitt, Wadebridge', 'Bryher', 1991, null, D(18.0, 5.6, 1.3), 'firethorn', [],
    ['https://www.vesselfinder.com/vessels/details/235003726', 'https://www.geograph.org.uk/photo/3446754', 'https://www.geograph.org.uk/photo/1968528', 'https://www.flickr.com/photos/traumahawk/20786996320/'],
    ['dims.draught', 'service', 'liveries.0.from: the light blue is seen from 2005', 'liveries.2.from: seen in 2022, dark blue in October 2015', 'model: her cabin and wheelhouse inside, much of her after deck, what is under water'],
    'A steel boat. Drawn from eight photographs of 2010 to 2022 solved together.'),
    model: { url: 'models/close/firethorn-late-lite.glb', fine: 'models/close/firethorn-late.glb' }, seats: FIRETHORN, liveries: [
      { from: 1991, to: 2009, name: 'light blue', url: 'models/close/firethorn-early-lite.glb', fine: 'models/close/firethorn-early.glb' },
      { from: 2010, to: 2018, name: 'dark blue', url: 'models/close/firethorn-2012-lite.glb', fine: 'models/close/firethorn-2012.glb' },
      { from: 2019, to: null, name: 'bright blue, blue band over the screens' }] },

  // --- Smaller launches that came to watch
  { ...ferry('pegasus', 'Pegasus', 2007, 'Mustang Marine (Ocean Dynamics)', STM, 2007, 2025, D(11.5, 3.81, 0.65), 'pegasus', [[2007, 2025, 'black, orange cabin']],
    ['https://maritimejournal.com/news101/vessel-build-and-maintenance/vessel-launch/pegasus_flies_in_poseidons_isles_of_scilly', 'https://www.flickr.com/photos/108060546@N06/10760289514/', 'https://workboat365.com/duchy-of-cornwall-invests-in-new-pilot-vessel-for-isles-of-scilly/', SIMPLON],
    ['her name: the photograph shows "ST .MARY\'S HARBOUR" and "PILOTS" only', 'liveries', 'service.to: her successor John Guy was due late in 2025', 'model: her starboard side, the back and inside of the cabin, her stern, what is under water'],
    "The harbour's pilot boat, a RIBworker like Cyclone and Hurricane. Drawn from one photograph of her port side. She lies at her mooring whatever year the race is."), kind: 'work',
    model: { url: 'models/close/pegasus-lite.glb', fine: 'models/close/pegasus.glb' }, seats: PEGASUS },
  { ...ferry('gallos', "Gallos", 2005, null, STM, 2005, null, D(7.36, 3.14, 0.62), 'gallos', [[2005, null, 'blue and white, tan sail']],
    ['https://www.flickr.com/photos/95392666@N00/5731772992/', 'https://www.flickr.com/photos/jeremy73/5522982061/', 'https://www.gov.uk/government/statistical-data-sets/uk-fishing-vessel-lists'],
    ['dims.beam: measured from the photographs', 'dims.draught', 'model: her starboard side, the back of the cabin, the deck, her stern, what is under water'],
    "Fishing boat SC177. Drawn from two photographs of the spring of 2011. She lies at her mooring whatever year the race is."), kind: 'work',
    model: { url: 'models/close/gallos-lite.glb', fine: 'models/close/gallos.glb' }, seats: FISHER(0.33, 5.0, 3.68, 0.45) },
  { ...ferry('karenza', "Our Karenza", 2002, null, null, 2002, null, D(6.16, 2.52, 0.5), 'karenza', [[2002, null, 'turquoise, cream roof']],
    ['https://www.flickr.com/photos/quartley/2172863647/', 'https://www.gov.uk/government/statistical-data-sets/uk-fishing-vessel-lists'],
    ['dims.beam: measured from the photograph', 'dims.draught', 'island: seen at New Grimsby, Tresco', 'model: her port side, the back of the cabin, the deck, her stern, what is under water'],
    "Fishing boat PZ35; her roof has Karenza on it. Drawn from one photograph of September 2006. She lies at her mooring whatever year the race is."), kind: 'work',
    model: { url: 'models/close/karenza-lite.glb', fine: 'models/close/karenza.glb' }, seats: FISHER(0.3, 4.72, 3.08, 0.3) },
  { ...ferry('sc169', "SC169 (name not read)", null, null, null, 2006, null, D(9.0, 3.63, 0.95), 'sc169', [[2006, null, 'turquoise, yellow roof']],
    ['https://www.flickr.com/photos/quartley/2172863647/'],
    ['dims: her stern is hidden in the photograph', 'service', 'island: seen at New Grimsby, Tresco', 'model: her port side, stern, the back of the cabin, the deck, what is under water'],
    "A fishing boat. The name on her roof cannot be read. Drawn from one photograph of September 2006. She lies at her mooring whatever year the race is."), kind: 'work',
    model: { url: 'models/close/sc169-lite.glb', fine: 'models/close/sc169.glb' }, seats: FISHER(0.95, 7.0, 4.5, 0.45) },
  { ...ferry('green-ketch', "Green ketch (name not known)", null, null, null, 2012, null, D(18.4, 5.0, 1.9), 'greenketch', [[2012, null, 'green over red, bare wood above']],
    ['https://www.flickr.com/photos/nickkaye/7902907540'],
    ['dims.length: from the size of her lifebuoy, good to about 1 m', 'dims.beam', 'dims.draught', 'service', 'model: her starboard side, the ends of the wheelhouse, the deck, how round her bow and stern are, what is under water'],
    "An old wooden motor sailer, perhaps a visitor: she flew a small Spanish flag at her main mast and the red ensign at her stern. Drawn from one photograph of July 2012. She lies at her mooring whatever year the race is."), kind: 'work',
    model: { url: 'models/close/greenketch-lite.glb', fine: 'models/close/greenketch.glb' }, seats: { helm: [0, 1.95, 1.35 - 9.2, 0, 1], seats: [[1.5, 1.95, 6.9 - 9.2, 1.57, 1], [-1.4, 2.0, 9.0 - 9.2, -1.57, 1]] } },
  { ...ferry('springfield', 'Springfield', null, null, null, 1990, 1999, D(9.0, 3.0, 0.8), 'springfield', [[1990, 1999, 'white, green lines']],
    [RACE('PUDDI_148'), RACE('PUDDI_157')], ['dims', 'service'], 'Known only from photographs of the 1990s, where her name can be read.'), kind: 'pleasure' },
  { ...ferry('pale-blue-launch', 'Pale blue launch (name not known)', null, null, null, 1997, 1999, D(14.0, 4.1, 0.95), 'pale-blue-launch', [[1997, 1999, 'pale blue, white wheelhouse']],
    [RACE('PUDDI_097'), RACE('PUDDI_252')], ['dims', 'service'], 'At the races in 1997. Her name board cannot be read in the photographs.'), kind: 'pleasure' },
];
