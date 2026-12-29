// The beaches and bays by name, in game metres (east, south). Names and places are OpenStreetMap's (ODbL), its doubles left out, except
// Par Beach, which is what Scilly calls the west end of Higher Town Bay. A beach that is missing or in the wrong place can be put right here.
export const BEACHES = [
  // St Mary's
  ['Town Beach', 355, -656], ['Porthcressa Beach', 373, -402], ['Little Porth', 213, -409], ['Arlo Porth', 145, -755], ['Porth Mellon', 819, -795], ["Thomas' Porth", 856, -1066], ['Porthloo Beach', 841, -1340],
  ['Halangy Porth', 896, -2485], ["Toll's Porth", 851, -2298], ['Pendrathen', 1354, -2834], ['Little Porth', 1922, -2896], ['Block House Bay', 2389, -2561], ['Watermill Cove', 2437, -2288], ['North Pelistry', 2868, -2021], ['Pelistry Beach', 2828, -1920],
  ["Gilbert's Porth", 2841, -1737], ['Porth Wreck', 2983, -956], ['Porth Hellick', 2532, -685], ['Porth Loggos', 2659, -257], ['Church Porth', 2357, 4], ['Porth Minick', 1606, -117], ['Old Town Beach', 1310, -155], ['Stony Porth', 715, 186],
  // St Martin's and White Island
  ['Par Beach', 3250, -5325], ['Higher Town Bay', 3600, -5310], ["Lawrence's Bay", 2315, -5640], ['Porth Seal', 1810, -6680], ['Porth Morran', 2290, -7280], ['Little Bay', 2444, -6651], ['Great Bay', 2604, -6336], ["St Martin's Bay", 2823, -6400], ["Bull's Porth", 3483, -6013], ['Perpitch', 4043, -5412],
  // Tresco, Tean and St Helen's
  ['Cradle Porth', -24, -5318], ["Cook's Porth", -173, -5480], ['Green Porth', -473, -5529], ['Raven Porth', -642, -5730], ['Gimble Porth', -992, -6193], ['Castle Porth', -1721, -5934], ['Rushy Porth', 118, -5053], ['Pentle Bay', 300, -4400],
  ['Bathinghouse Porth', -553, -3673], ['Appletree Bay', -989, -3801], ['Coal Porth', -496, -6430], ['West Porth', 667, -6426],
  // Bryher and Samson
  ['Kitchen Porth', -1930, -5482], ['Popplestones', -2563, -5084], ['Great Par', -2440, -4543], ['Stoneship Porth', -2823, -4396], ['Stoney Porth', -2492, -4167], ['Rushy Bay', -2343, -4122], ['Green Bay', -1836, -4683], ['Hell Bay', -2474, -5873], ['West Porth', -2441, -2854], ['East Porth', -1951, -2755],
  // St Agnes, Gugh and Annet
  ['Gugh Bar', -1318, 1677], ['Porth Conger', -1457, 1480], ['Porth Killier', -1891, 1370], ['Porth Coose', -2277, 1403], ['Periglis Beach', -2294, 1575], ['Blanket Bay', -2321, 1640], ["St Warna's Cove", -2086, 2146], ['Porth Askin', -1793, 2632], ['Beady Pool', -1631, 2616], ['Wingletang Bay', -1455, 2634], ['Cove Vean', -1533, 1932], ['The Cove', -1326, 1889], ['Dropnose Porth', -725, 1734],
  ['North West Porth', -4146, 1148], ['West Porth', -3756, 1456], ['North East Porth', -3830, 954],
  // The Eastern Isles
  ['Ganilly Bar', 3900, -4500], ['West Porth', 4649, -4332], ['Arthur Porth', 4165, -3764],
];

// The islands: [name, x, z, size], 1 for the five people live on, 2 for the larger of the rest, 3 for small ones. The place is about the middle.
export const ISLANDS = [
  ["St Mary's", 1700, -1500, 1], ['Tresco', -650, -4650, 1], ["St Martin's", 2700, -5850, 1], ['Bryher', -2175, -5000, 1], ['St Agnes', -2023, 2028, 1],
  ['Gugh', -858, 1750, 2], ['Samson', -2307, -2500, 2], ['Annet', -3813, 1377, 2], ["St Helen's", 116, -7157, 2], ['Teän', 765, -6457, 2], ['White Island', 2350, -7600, 2], ['Great Ganilly', 4739, -4341, 2], ['Round Island', 203, -7682, 2],
  ['Northwethel', -478, -6386, 3], ['Gweal', -3383, -5168, 3], ['Puffin Island', -1866, -3386, 3], ['Pernagie Isle', 1724, -7462, 3], ['Plumb Island', 1797, -7067, 3], ['Pednbrose', 1017, -6865, 3], ["Guther's Island", 1863, -4416, 3], ["Toll's Island", 3061, -1916, 3], ["Taylor's Island", 566, -1485, 3], ['Newford Island', 672, -1230, 3], ['Burnt Island', -2604, 1420, 3],
  ['Nornour', 4454, -4856, 3], ['Great Innisvouls', 5350, -4039, 3], ['Little Innisvouls', 5555, -4223, 3], ['Menawethan', 5462, -3600, 3], ['Little Arthur', 4127, -3951, 3], ['Little Ganilly', 3918, -4248, 3], ['Great Ganinick', 3259, -3894, 3], ['Little Ganinick', 3448, -3620, 3], ['English Island', 3901, -4984, 3], ['Hanjague', 5773, -5085, 3], ['Ragged Island', 4613, -3818, 3],
  ['Mincarlo', -4651, -2960, 3], ['Illiswilgig', -4150, -3886, 3], ['Maiden Bower', -5043, -4436, 3], ['Castle Bryher', -3649, -3999, 3], ['Scilly Rock', -4080, -5692, 3], ['Melledgan', -3864, 3601, 3], ['Gorregan', -5183, 4397, 3], ['Rosevean', -5946, 4379, 3], ['Rosevear', -6123, 4067, 3], ['Great Crebawethan', -6839, 2990, 3], ['Bishop Rock', -9297, 3565, 3],
];
