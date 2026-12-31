// Stretches of shore where photographs show what the 1 m survey and the 4 m map of kinds cannot: which metres are clean sand, and where green weed grows. Metres of the game's world.
//   clear   sand: no rock, stones or beds of weed, whatever the survey has. tools/scilly/build_close.py reads this too, so what follows "default" is plain JSON
//   stones  single stones on it: x, z, half length, half width, half height, turn
//   lines   wrack lying on it: from x, z to x, z, and how wide
//   mat     green weed, thick, over low stones
//   strewn  low stones and brown wrack
// blocks.js fills them. Lower Town Quay: P4 from straight above, P72 from the hill, P78 off the water, P859 along the deck; the weed is also in P860 (1993) and P1002.
export default [{
  "clear": [[1397, -6209], [1397, -6212], [1402, -6214], [1408, -6210], [1412, -6208.3], [1416, -6206.3], [1421, -6204], [1428, -6201], [1435, -6198], [1441, -6196], [1446, -6193.5], [1450, -6193], [1454, -6195], [1457, -6200], [1457.5, -6203], [1461, -6202], [1461, -6185], [1456.5, -6183.3], [1442.6, -6189.4], [1428.3, -6195.5], [1415.3, -6201]],
  "stones": [[1448.4, -6190.3, 1.45, 0.85, 0.5, 0.2]],
  "lines": [[1417.8, -6202.2, 1419, -6204.6, 0.3], [1419.8, -6201.3, 1421, -6203.6, 0.35], [1420.9, -6200.9, 1421.9, -6202.6, 0.25], [1416.4, -6203.4, 1417.2, -6205, 0.2], [1404, -6209.2, 1408.5, -6208.2, 0.9], [1410, -6206, 1411.6, -6206.9, 0.35], [1424.2, -6199.2, 1425.3, -6201.4, 0.3]],
  "mat": [[1424, -6193.9], [1434.3, -6189.5], [1441.4, -6186.5], [1448.4, -6183.5], [1451.4, -6182.3], [1449.5, -6180.6], [1446, -6179.3], [1442.5, -6177.8], [1438.8, -6180], [1437, -6184], [1435, -6187.4], [1424, -6192.6]],
  "strewn": [[1442.5, -6177.8], [1446, -6179.3], [1450, -6180.8], [1453, -6179.6], [1452, -6177], [1447, -6174.5], [1442, -6171.5], [1437, -6167], [1434.5, -6167], [1437, -6171.5], [1440, -6176]]
}];
