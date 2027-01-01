"""The quays: a deck outline with a height at each corner, off the LiDAR, and what stands on its edges.

usage: quays.py DTM.tif OUT.json
Outlines are traced by eye on the LiDAR and OpenStreetMap; a strip is a centre line whose edges are found where the
surface drops away. Edges are named by the corner they start from: `parapet`, `rail`, `piles`, `batter` (a sloping face).
"""
import json
import sys

import numpy as np
import rasterio
from shapely.geometry import Polygon

DTM, OUT = sys.argv[1:3]
with rasterio.open(DTM) as r:
    A = r.read(1) / 100 - 0.29


def at(x, z, k=1):
    i, j = int(np.floor(x)) + 10000, int(np.floor(z)) + 10000
    return A[j - k:j + k + 1, i - k:i + k + 1]


def strip(line, step=4, reach=6, drop=0.45, tip=None):
    """The two edges of a narrow deck along a line, and its heights."""
    left, right, hl, hr = [], [], [], []
    pts = []
    for (x0, z0), (x1, z1) in zip(line, line[1:]):
        n = max(1, round(np.hypot(x1 - x0, z1 - z0) / step))
        pts += [(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n) for i in range(n)]
    pts.append(line[-1])
    P = np.array(pts)
    D = np.gradient(P, axis=0)
    D /= np.hypot(*D.T)[:, None]
    q = np.arange(-reach, reach + 0.1, 0.5)
    for (x, z), (dx, dz) in zip(P, D):
        h = np.array([at(x - dz * t, z + dx * t, 0)[0, 0] for t in q])
        mid = np.abs(q) <= 2.5
        c = int(np.argmax(np.where(mid, h, -99)))
        top = np.median(h[max(0, c - 1):c + 2])
        a = b = c
        while a > 0 and h[a - 1] > top - drop:
            a -= 1
        while b < len(q) - 1 and h[b + 1] > top - drop:
            b += 1
        left.append(q[a] - 0.25), right.append(q[b] + 0.25), hl.append(top)
    med = lambda v: np.array([np.median(v[max(0, i - 2):i + 3]) for i in range(len(v))])
    left, right, h = med(left), med(right), med(hl)
    N = np.stack([-D[:, 1], D[:, 0]], 1)
    L, R = P + N * left[:, None], P + N * right[:, None]
    ring = np.concatenate([L, R[::-1]])
    return ring, np.concatenate([h, h[::-1]])


# What stands where. walls: granite or concrete. Years are given where a source gives them (docs/scenery.md).
# St Mary's Quay, [x, z, height]: near runs from the old quay's slanted end (traced on the survey again for P1161) round to the long arm, then the arm's head before and since 2015, and far back along the land side.
# deck: brown and grey paving blocks (P109, P228); close to, they are laid one by one by made/quaypaving.js.
# far: where the sea wall stands on it (made/quayseawall.js) the heights are the road's beside the wall, not the wall's top; drawn: the edges whose walls are made there.
# walk: places inside it with heights of their own, or the deck before the Harbourside stands 0.2 m too high.
near = [(239.1, -730.9, 3.65), (239.1, -732.5, 3.65), (236.6, -734.1, 3.65), (234.2, -735.9, 3.65), (231.0, -737.8, 3.65), (227.0, -739.0, 3.62), (221.0, -739.9, 3.6), (211.0, -740.6, 3.58), (196.0, -741.7, 3.57), (194.2, -743.2, 3.58), (193.8, -760.0, 3.69), (196.0, -795.0, 3.64), (200.2, -822.0, 3.59), (208.7, -848.0, 3.64), (224.6, -897.0, 3.82), (225.6, -902.9, 4.11), (228.6, -904.2, 4.08)]
old_head = [(272.4, -962.4, 4.19), (262.0, -971.5, 3.74)]
new_head = [(287.4, -982.5, 3.62), (286.17, -983.52, 3.65), (285.43, -982.63, 3.65), (281.11, -986.2, 3.74), (281.85, -987.08, 3.74), (276.5, -991.5, 3.86), (275.5, -989.0, 3.83)] # let in for the steps down its end (P1118)
far = [(242.5, -941.0, 4.23), (221.1, -926.6, 4.25), (196.2, -912.1, 4.3), (187.3, -908.1, 4.3), (168.0, -899.0, 4.5), (161.0, -890.0, 4.5), (160.5, -873.0, 4.31), (178.5, -865.5, 4.05), (192.5, -829.0, 3.7), (189.5, -812.0, 3.68), (187.2, -790.0, 3.68), (185.5, -746.0, 3.66), (178.0, -741.0, 3.64), (160.0, -729.0, 3.64), (136.5, -708.8, 3.73), (139.0, -707.0, 3.73), (163.0, -726.5, 3.72), (175.0, -734.0, 4.05), (183.0, -736.5, 3.67), (193.0, -735.5, 3.58), (205.0, -735.1, 3.57), (217.0, -734.5, 3.57), (223.0, -733.1, 3.57), (229.0, -730.2, 3.57), (233.6, -727.8, 3.58), (235.8, -726.9, 3.58), (237.3, -727.8, 3.6), (238.6, -729.1, 3.62)]
walk = [[201.9, -854.0, 3.72], [205.4, -864.4, 3.81], [209.2, -875.8, 3.91], [213.1, -887.2, 4.01], [216.9, -898.5, 4.11], [219.4, -906.1, 4.18], [204.6, -853.1, 3.67], [208.1, -863.5, 3.76], [212.0, -874.9, 3.86], [215.8, -886.2, 3.96], [219.6, -897.6, 4.06], [222.2, -905.2, 4.13]]
def st_marys(head, piles, drawn, **more):
    ring, a = near + head + far, len(near) + len(head) # a: where far begins, by the landward end of the quay's head
    return dict(name="St Mary's Quay", walls="granite", paint=0x68625e, parapet=[a + 6], batter=[a + 6], rail=[10, 11, 12, *range(a + 19, len(ring))], piles=piles, upright=[0, 1, 2, 3, 4, 5, 6, 7], drawn=[*drawn, *range(a - 1, a + 3), *range(a + 7, a + 14)], inner=walk, ring=[(x, z) for x, z, _ in ring], deck=[y for _, _, y in ring], **more)
QUAYS = [
    st_marys(old_head, [16, 17], [], to=2015),
    st_marys(new_head, [16], range(17, 23), since=2015),
    dict(name="Higher Town Quay", walls="concrete", ring=[(3041, -5138.5), (3084.5, -5152), (3088, -5146), (3080, -5141.5), (3062, -5128), (3049, -5124.5), (3036, -5126.5)],
         parapet=[1], piles=[2, 3]),
    # Straight-edged and ribbed, as two photographs show it (P859, P863); its line, slope and length are the laser survey's, and its width between that and the photographs'.
    # clear: how much lower the tide's weed and stain lie on it than on other quays. ribs: from and to along it, m between grooves, and where the ribs change their slant. across: its two edges are joined point by point, so that nothing creases it.
    dict(name="Lower Town Quay", walls="concrete", deck=[2.98, 2.73, 2.11, 1.5, 0.86, 0.14, -0.6, -0.92, -0.93, -1.0, -1.0, -0.93, -0.92, -0.6, 0.14, 0.86, 1.5, 2.11, 2.73, 2.98], colour=0xc9c1b2, clear=2.0, ribs=dict(along=[1456, -6181.8, 1390, -6210], apart=0.17, turn=42.5, slant=[18, -12.7]),
         # m along it of the irons let into its side (P859, P78, P779); its end steps in on that side (P779)
         irons=[0.9, 5, 11, 16.5, 22, 28.8, 35.6, 41.9, 48.2, 54.5, 60.8, 68.3],
         ring=[(1455.7, -6181.1), (1448.4, -6183.5), (1441.4, -6186.5), (1434.3, -6189.5), (1427.0, -6192.6), (1414.0, -6198.1), (1400.7, -6203.8), (1391.57, -6207.76), (1391.68, -6208.28), (1389.7, -6209.12), (1390.45, -6211.63), (1392.62, -6210.73), (1392.8, -6210.65), (1402.0, -6206.7), (1415.3, -6201.0), (1428.3, -6195.5), (1435.5, -6192.4), (1442.6, -6189.4), (1449.7, -6186.3), (1456.5, -6183.3)]),
    dict(name="Head of the Lower Town slip", walls="concrete", colour=0xc9c1b2, clear=2.0, ring=[(1455.7, -6181.1), (1461, -6178), (1467, -6175.3), (1475, -6174.6), (1481, -6177), (1481, -6180), (1469, -6180), (1464, -6182), (1456.5, -6184.2)],
         deck=[2.98, 3.75, 4.7, 5.7, 6.2, 6.2, 5.2, 4.2, 2.98]),
    dict(name="New Grimsby Quay", walls="granite", ring=[(-1289, -5296), (-1287.5, -5285), (-1283, -5270), (-1273, -5250), (-1265.5, -5236), (-1264, -5229), (-1267.5, -5227.5), (-1272, -5240), (-1280, -5249), (-1285, -5258), (-1292, -5272), (-1297, -5277), (-1300, -5294)],
         rail=[6, 7, 8], galvanised=True, deck=0x8a8175),
    dict(name="Old Grimsby Quay", walls="concrete", line=[(-630, -5621), (-616, -5631), (-590, -5650), (-582.5, -5654), (-577, -5650), (-557.5, -5663.4)]),
    dict(name="Carn Near Quay", walls="concrete", line=[(-701, -3378), (-699.5, -3362), (-696, -3352), (-683, -3340.7), (-672, -3329), (-663.5, -3314)]),
    # Its south end goes on past the quay hut, as P139, P138 and P273 show; the land sides of it follow the kerb before the hut. Heights there from the photographs, where the survey smooths the edge.
    dict(name="Church Quay, Bryher", walls="concrete", ring=[(-1899, -4914), (-1868.8, -4938.2), (-1870.8, -4942.6), (-1882, -4935.8), (-1911.5, -4916.8), (-1914.3, -4914.2), (-1916.5, -4910.7), (-1917.8, -4907), (-1920.1, -4905.3), (-1921.2, -4899.6), (-1920.1, -4895.1), (-1918.6, -4893), (-1915.8, -4895.7), (-1915.4, -4897.8), (-1914.8, -4900.4), (-1913.6, -4904.7), (-1912.8, -4907.9), (-1911.1, -4910.7), (-1906.1, -4912.4)], rail=[2],
         deck=[3.71, 1.83, 1.74, 2.88, 3.45, 3.54, 3.66, 3.73, 3.84, 4, 4.16, 4.3, 4.25, 4.06, 3.96, 3.8, 3.73, 3.66, 3.55]),
    # The same pale ribbed concrete as Lower Town Quay, as Andy knows it; P152 shows the pale head of it. The ribs' slant and spacing are that quay's.
    dict(name="Anneka's Quay, Bryher", since=1990, walls="concrete", colour=0xc9c1b2, clear=2.0, ribs=dict(along=[-1759.0, -5237.0, -1696.2, -5266.0], apart=0.17, turn=31, slant=[18, -12.7]), line=[(-1759, -5237), (-1728.4, -5251.2), (-1696, -5265.4)]),
    dict(name="St Agnes Quay", walls="concrete", line=[(-1626, 1441), (-1588.3, 1432.1), (-1564, 1426)]),
    # The slip of the lifeboat station at Carn Thomas: its broad granite head and the solid concrete below (P458, P459, P128); the slab further down stands on piers (lifeboatSlip in quays.js)
    dict(name="Lifeboat slip's head, St Mary's", since=1899, walls="granite", ring=[(589.9, -767.8), (585.2, -772.5), (590.3, -777.5), (594.9, -772.8)],
         deck=[5.93, 5.2, 5.2, 5.93]),
    dict(name="Lifeboat slip, St Mary's", since=1899, walls="concrete", across=True, ring=[(586.2, -773.3), (583.1, -776.3), (580.1, -779.4), (577.0, -782.5), (580.4, -785.9), (583.5, -782.7), (586.5, -779.7), (589.5, -776.6)],
         deck=[5.21, 4.67, 4.13, 3.58, 3.58, 4.13, 4.67, 5.21]),
    # The Flying Boat station's slip at New Grimsby, and the yard of brick at its head (P1210, P1222, P1228); its line and slope from the survey, and on under water at the same slope, which is judged.
    dict(name="Flying Boat slip, New Grimsby", walls="concrete", colour=0xb8a893, clear=1.4, across=True, ring=[(-1068.4, -4975.0), (-1074.7, -4977.1), (-1083.2, -4980.1), (-1091.7, -4983.1), (-1101.1, -4986.4), (-1112.4, -4990.3), (-1114.1, -4985.6), (-1102.8, -4981.6), (-1093.3, -4978.3), (-1084.8, -4975.4), (-1076.3, -4972.4), (-1071.1, -4970.6)],
         deck=[4.36, 3.5, 2.5, 1.45, 0.28, -1.1, -1.1, 0.28, 1.45, 2.5, 3.5, 4.27]),
    dict(name="Flying Boat yard, New Grimsby", walls="concrete", colour=0x75564b, clear=2.5, ring=[(-1051.0, -4969.0), (-1057.6, -4971.3), (-1065.2, -4974.0), (-1068.4, -4975.1), (-1071.4, -4969.7), (-1067.2, -4968.3), (-1059.6, -4965.6), (-1053.0, -4963.3)],
         deck=[5.26, 5.07, 4.72, 4.38, 4.27, 4.72, 5.07, 5.26]),
]

out = []
for q in QUAYS:
    if "line" in q:
        ring, h = strip(q.pop("line"))
        # A strip has a corner every few metres; drop those that change nothing.
        keep = [i for i in range(len(ring)) if i in (0, len(ring) - 1, len(ring) // 2, len(ring) // 2 - 1) or
                Polygon([ring[i - 1], ring[i], ring[(i + 1) % len(ring)]]).area > 0.35 or abs(h[i] * 2 - h[i - 1] - h[(i + 1) % len(ring)]) > 0.12]
        ring, h = ring[keep], h[keep]
    else:
        ring = np.array(q.pop("ring"), float)
        inside = Polygon(ring).buffer(-1.6)
        c = np.array([inside.exterior.coords[int(np.argmin([np.hypot(x - px, z - pz) for px, pz in inside.exterior.coords]))] for x, z in ring]) if inside.geom_type == "Polygon" and not inside.is_empty else ring
        h = np.minimum([np.percentile(at(x, z, 2), 80) for x, z in c], q.pop("most", 9))
        if q.pop("flat", False):
            h[:] = np.median(h)
    h = np.array(q.pop("deck") if isinstance(q.get("deck"), list) else h, float)  # heights given by hand, where a deck runs on from another
    if "paint" in q: q["deck"] = q.pop("paint")
    poly = Polygon(ring)
    assert poly.is_valid, q["name"]
    q["ring"] = [[round(float(x), 1), round(float(z), 1), round(float(y), 2)] for (x, z), y in zip(ring, h)]
    out.append(q)
    print(f'{q["name"]:32s} {poly.area:6.0f} m2  deck {h.min():.1f} to {h.max():.1f} m, {len(ring)} corners')
json.dump({"source": "Traced from Environment Agency LiDAR (OGL v3) and OpenStreetMap (ODbL).", "quays": out}, open(OUT, "w"), separators=(",", ":"))
