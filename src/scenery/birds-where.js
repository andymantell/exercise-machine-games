// Which birds are where on Scilly, how many, and when. Plain data. What is counted and what is judged: docs/birds.md.
//
// Two kinds of place. ROCKS: islands and rocks with their breeding pairs in 2023, where birds stand on what is drawn there: public/scenery/perches.json, made by tools/birds/perches.cjs. SHORES: beaches,
// where they stand and feed along the water's edge wherever the tide has it. The quays and roofs are in TOWN, on perches too.
export const ORDER = ['herring', 'lesser', 'blackback', 'shag', 'oystercatcher', 'turnstone'];

// [name, x, z, reach in m, pairs of herring, lesser black-backed and great black-backed gulls and of shags], the Isles of Scilly Wildlife Trust's survey of 2023, its table 1. Places off OpenStreetMap.
export const ROCKS = [
  ['Annet', -3878, 1359, 500, 5, 5, 151, 53], ['Gugh', -1041, 1749, 480, 40, 464, 7, 0], ['Rosevear', -6131, 4046, 109, 2, 1, 63, 116], ['Gorregan', -5212, 4397, 95, 1, 0, 1, 17], ['Melledgan', -3846, 3623, 121, 1, 0, 17, 100], ['Great Crebawethan', -6847, 2968, 54, 0, 0, 2, 0],
  ['Mincarlo', -4632, -2915, 140, 3, 2, 29, 36], ['Illiswilgig', -4152, -3915, 104, 0, 0, 9, 28], ['Castle Bryher', -3665, -3979, 42, 0, 0, 2, 9], ['Scilly Rock', -4018, -5556, 163, 0, 0, 0, 20], ['Gweal', -3340, -5137, 184, 15, 12, 26, 51], ['Shipman Head', -2596, -6373, 234, 3, 13, 4, 11],
  ['Men-a-vaur', -637, -7471, 103, 0, 0, 0, 1], ['Round Island', 197, -7682, 150, 1, 6, 13, 9], ["St Helen's", 40, -7015, 300, 3, 30, 1, 7], ['Northwethel', -488, -6345, 174, 19, 38, 12, 0], ["Foreman's Island", 17, -6073, 60, 7, 10, 3, 0],
  ['Teän', 827, -6430, 420, 14, 15, 3, 0], ['Pednbrose', 1051, -6846, 91, 4, 1, 12, 0], ["White Island, St Martin's", 2410, -7428, 380, 5, 109, 3, 0], ['Pernagie Island', 1730, -7489, 100, 1, 1, 1, 0], ["Guther's Island", 1866, -4438, 60, 5, 1, 12, 7],
  ['Great Ganinick', 3281, -3855, 92, 5, 18, 0, 5], ['Little Ganinick', 3439, -3612, 90, 0, 1, 16, 14], ['Little Ganilly', 3886, -4181, 120, 9, 42, 17, 4], ['Great Ganilly', 4747, -4357, 400, 17, 91, 38, 41], ['Nornour', 4447, -4822, 103, 1, 1, 4, 0], ['The Arthurs', 4250, -3800, 330, 16, 24, 28, 9],
  ['Ragged Island', 4620, -3822, 87, 0, 0, 20, 22], ['Menawethan', 5473, -3643, 122, 0, 0, 48, 4], ['Great Innisvouls', 5342, -4093, 113, 0, 0, 28, 45], ['Little Innisvouls', 5549, -4215, 87, 0, 1, 4, 0], ['Hanjague', 5760, -5067, 41, 0, 1, 0, 0],
  ['Samson', -2293, -2762, 560, 67, 161, 9, 25], ['White Island, Samson', -2907, -2638, 92, 3, 6, 16, 5], ['Puffin Island', -1848, -3416, 63, 3, 0, 1, 0], ["St Martin's Daymark", 4040, -6070, 300, 6, 1, 4, 0], ["Plumb Island, St Martin's", 1790, -7057, 64, 3, 0, 0, 0],
  // Rocks inside the islands, where no pairs were counted: resting places only, judged
  ["Taylor's Island", 567, -1504, 73, 2, 0, 1, 4], ['Newford Island', 682, -1204, 60, 3, 0, 1, 3], ["Toll's Island", 3057, -1958, 130, 3, 0, 1, 3], ['Burnt Island', -2584, 1409, 94, 3, 0, 2, 3], ['Green Island, Samson', -1623, -2529, 50, 3, 0, 2, 3], ['Hangman Island', -1868, -5653, 36, 2, 0, 1, 3],
  ['Creeb', 634, -2402, 15, 1, 0, 1, 4], ['Nut Rock', -1092, -2478, 9, 1, 0, 1, 4], ['Great Minalto', -2992, -1715, 32, 1, 0, 2, 6], ['The Haycocks', -4055, 883, 70, 0, 0, 4, 8], ['The Wras, Peninnis', 224, 306, 25, 1, 0, 1, 5], ['Carrickstarne', 1427, 653, 16, 1, 0, 1, 4], ['Cow and Calf', -1549, 1182, 17, 2, 0, 1, 3],
];

// [name, x, z, reach, what of: birds there at any season, by kind]. Herring gulls: about 50 frequent Hugh Town, and 18 pairs nest there. Turnstones have their best winter place on St Mary's Quay. The shares are judged.
export const TOWN = [
  ["St Mary's Quay", 235, -850, 150, { herring: 16, blackback: 1, turnstone: 18 }, 'quay'], ['Hugh Town roofs', 330, -610, 190, { herring: 22 }, 'roof'], ['Hugh Town roofs, east', 640, -640, 190, { herring: 10 }, 'roof'],
  ['Higher Town Quay', 3064, -5144, 40, { herring: 4, turnstone: 5 }, 'quay'], ['Lower Town Quay', 1424, -6196, 45, { herring: 4, turnstone: 3 }, 'quay'], ['New Grimsby Quay', -1290, -5290, 45, { herring: 5, turnstone: 4 }, 'quay'], ['Old Grimsby Quay', -610, -5640, 40, { herring: 3, turnstone: 4 }, 'quay'],
  ['Carn Near Quay', -700, -3350, 40, { herring: 4, turnstone: 3 }, 'quay'], ['Church Quay', -1885, -4925, 35, { herring: 4, turnstone: 2 }, 'quay'], ["Anneka's Quay", -1730, -5250, 45, { herring: 4, turnstone: 2 }, 'quay'], ['St Agnes Quay', -1610, 1430, 40, { herring: 4, turnstone: 5 }, 'quay'],
];

// Counted over the shore in winter, by island: oystercatchers and turnstones January 1998, gulls January 1997 (Lock 1999). St Martin's turnstones are of 1997, as 1998 has none. Teän and St Helen's gulls were not counted apart.
export const WINTER = {
  mary: { oystercatcher: 144, turnstone: 120, herring: 392, blackback: 84 }, agnes: { oystercatcher: 132, turnstone: 50, herring: 104, blackback: 38 }, samson: { oystercatcher: 95, turnstone: 3, herring: 352, blackback: 158 }, bryher: { oystercatcher: 64, turnstone: 9, herring: 443, blackback: 185 },
  tresco: { oystercatcher: 159, turnstone: 75, herring: 366, blackback: 186 }, tean: { oystercatcher: 54, turnstone: 4, herring: 40, blackback: 10 }, martins: { oystercatcher: 106, turnstone: 45, herring: 108, blackback: 30 },
};
// [name, island, x, z, share of its island's birds]. Where on each island they are is judged, from the best places Lock names (docs/birds.md).
export const SHORES = [
  ['Porth Mellon', 'mary', 797, -794, 1], ["Thomas' Porth", 'mary', 853, -1066, 1], ['Porthloo', 'mary', 815, -1333, 1], ['Town Beach', 'mary', 375, -655, 1], ['Porthcressa', 'mary', 377, -383, 1], ['Old Town', 'mary', 1261, -123, 1], ['Porth Hellick', 'mary', 2506, -671, 1.5], ['Pelistry', 'mary', 2842, -1941, 1], ['Watermill', 'mary', 2437, -2288, 1], ['Pendrathen', 'mary', 1354, -2834, 1], ['Halangy Porth', 'mary', 888, -2487, 1],
  ['Periglis', 'agnes', -2300, 1556, 2], ['Porth Killier', 'agnes', -1891, 1370, 1.5], ['Porth Conger', 'agnes', -1457, 1480, 1], ['Gugh Bar', 'agnes', -1316, 1664, 1], ['Cove Vean', 'agnes', -1528, 1943, 0.7], ['Beady Pool', 'agnes', -1632, 2615, 0.8],
  ['Pentle Bay', 'tresco', 260, -4440, 2], ['Pentle Bay, south', 'tresco', 178, -4257, 1.5], ['Rushy Porth', 'tresco', 149, -5049, 1.5], ['Appletree Bay', 'tresco', -989, -3801, 1], ['Green Porth', 'tresco', -471, -5529, 1], ['New Grimsby', 'tresco', -1715, -5938, 0.7], ['Bathinghouse Porth', 'tresco', -555, -3650, 1],
  ['Green Bay', 'bryher', -1836, -4683, 2], ['Great Porth', 'bryher', -2479, -4528, 1], ['Rushy Bay', 'bryher', -2364, -4113, 1], ['Kitchen Porth', 'bryher', -1929, -5486, 0.8], ['Popplestones', 'bryher', -2572, -5102, 0.8],
  ['East Porth', 'samson', -1951, -2755, 2], ['West Porth', 'samson', -2441, -2854, 1], ['West Porth, Teän', 'tean', 667, -6426, 1], ['East Porth, Teän', 'tean', 1030, -6330, 1],
  ['Par Beach', 'martins', 3352, -5180, 1], ["Lawrence's Bay", 'martins', 2315, -5571, 1.5], ['Campsite beach', 'martins', 1984, -5950, 1], ['Great Bay', 'martins', 2604, -6336, 1], ["St Martin's Bay", 'martins', 2823, -6537, 1], ['Little Bay', 'martins', 2444, -6651, 0.8], ['Perpitch', 'martins', 4043, -5412, 0.7],
];

// By month from January. At a colony: birds ashore for each breeding pair. Drone counts give 1.43 birds ashore a pair in the breeding season (Corregidor-Castro and others 2022, in the survey's appendix 3); the rest is judged from what the county's bird book says of each.
// On the shore: a share of the winter's count; oystercatchers breed here in 105 pairs, so about a third of the winter's birds.
export const ASHORE = {
  herring: [0.6, 0.8, 1.2, 1.43, 1.43, 1.43, 1.2, 0.9, 0.6, 0.6, 0.6, 0.6], lesser: [0.01, 0.1, 0.8, 1.3, 1.43, 1.43, 1.2, 0.6, 0.15, 0.05, 0.02, 0.01], blackback: [0.7, 0.9, 1.3, 1.43, 1.43, 1.43, 1.2, 0.9, 0.7, 0.7, 0.7, 0.7], shag: [0.7, 0.8, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.8, 0.7, 0.7, 0.7],
};
export const SHORE = {
  herring: [1, 1, 0.7, 0.4, 0.35, 0.35, 0.45, 0.7, 0.9, 1, 1, 1], blackback: [1, 0.9, 0.5, 0.3, 0.3, 0.3, 0.4, 0.8, 1, 1, 1, 1], oystercatcher: [1, 1, 0.7, 0.35, 0.3, 0.3, 0.4, 0.75, 1, 1, 1, 1], turnstone: [1, 1, 1, 0.9, 0.35, 0.04, 0.1, 0.7, 1, 1, 1, 1],
};
export const TOWNS = { herring: [0.8, 0.9, 1, 1.1, 1.2, 1.2, 1.2, 1.2, 1, 0.8, 0.8, 0.8], blackback: SHORE.blackback, turnstone: SHORE.turnstone };

// Birds of each kind at a place in a month (0 to 11), in ORDER.
const row = (f) => ORDER.map((k) => Math.round(f(k) ?? 0));
export const atRocks = (r, month) => row((k) => { const i = ORDER.indexOf(k); return i < 4 ? r[4 + i] * ASHORE[k][month] : 0; });
export const atTown = (t, month) => row((k) => (t[4][k] ?? 0) * (TOWNS[k]?.[month] ?? 0));
const shares = {}; for (const [, island, , , s] of SHORES) shares[island] = (shares[island] ?? 0) + s;
export const atShore = (s, month) => row((k) => ((WINTER[s[1]][k] ?? 0) * s[4]) / shares[s[1]] * (SHORE[k]?.[month] ?? 0));
