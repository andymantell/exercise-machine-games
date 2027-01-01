"""Where the cattle, horses and seals are: python tools/animals/places.py DTM.tif DSM.tif features.json SURFACES   (the last from surface.cjs) -> src/scenery/made/herds.gen.js
For each herd the ground it may walk on, in 2 m cells: open ground of the right kind round a place they are known to graze, inside the hedges and walls, clear of what stands there and not steep.
For each place where seals are known to lie, single spots on the rocks as they are drawn: flat enough, between the tides, with deeper water close by.
What each place rests on, and what is judged: docs/animals.md."""
import sys, json, base64, os, numpy as np, tifffile
from PIL import Image, ImageDraw
from scipy import ndimage
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'); sys.path.insert(0, f'{ROOT}/tools/scenery'); from cover_grid import X0 as CX, Z0 as CZ, CELL, CLASSES
DTM, DSM = (tifffile.memmap(p) if False else tifffile.imread(p) for p in sys.argv[1:3]); F = json.load(open(sys.argv[3])); cover = np.array(Image.open(f'{ROOT}/public/scenery/cover.png')); X0 = Z0 = -10000; rng = np.random.default_rng(11)
hedges = np.fromfile(f'{ROOT}/public/scenery/hedges.bin', '<i2'); walls = json.load(open(f'{ROOT}/public/scenery/walls.json'))['walls']
GRASS, HEATH = ('grass', 'field', 'rough'), ('grass', 'field', 'rough', 'heath', 'dune')
# name, x, z, how far they may go, m; the ground they keep to; kind, how many, coats; the months they are there, if not all year
HERDS = [
    ('Bryher, west side', -2420, -5120, 130, HEATH, 'cow', 7, 'ruby', None), ('Bryher, Shipman Head Down', -2200, -5700, 170, HEATH, 'cow', 6, 'ruby', (11, 12, 1, 2, 3)),
    ("St Martin's, above Porth Seal", 2000, -6670, 150, HEATH, 'cow', 7, 'ruby', None), ("St Martin's, Churchtown Farm", 2743, -5678, 130, GRASS, 'cow', 6, 'ruby', None), ("St Martin's, Chapel Down", 4000, -5950, 170, HEATH, 'cow', 5, 'ruby', (9, 10, 11, 12, 1, 2)),
    ("St Mary's, Pendrethen", 2290, -2620, 220, HEATH, 'cow', 5, 'ruby', (11, 12, 1, 2)), ("St Mary's, Porth Hellick Down", 2806, -735, 170, HEATH, 'cow', 7, 'ruby', (11, 12, 1, 2)), ("St Mary's, Peninnis", 1130, 330, 170, HEATH, 'cow', 8, 'ruby', (3, 4, 5, 9, 10)), ("St Mary's, by Carn Morval", 790, -2220, 220, HEATH, 'cow', 5, 'ruby', (6, 7, 8)),
    ("St Mary's, Salakee Farm", 1990, -560, 120, GRASS, 'cow', 10, 'dexter', None), ("St Mary's, Salakee Farm, the house cows", 1830, -640, 90, GRASS, 'cow', 2, 'house', None),
    ('Tresco, above Appletree Bay', -1097, -4411, 190, GRASS, 'cow', 26, 'tresco', None), ('Tresco, south of the Great Pool', -494, -4394, 150, GRASS, 'cow', 18, 'tresco', None), ('Tresco, above New Grimsby', -1055, -5451, 150, GRASS, 'cow', 24, 'tresco', None), ('Tresco, in the middle', -636, -5352, 150, GRASS, 'cow', 18, 'tresco', None), ('Tresco, north of the Great Pool', -399, -4743, 150, GRASS, 'cow', 14, 'tresco', None),
    ('St Agnes, Troytown Farm', -2388, 2113, 130, GRASS, 'cow', 9, 'troytown', None), ('St Agnes, Wingletang Down', -1690, 2130, 190, HEATH, 'cow', 7, 'young', None), ('St Agnes, by Long Point', -2366, 2198, 130, HEATH, 'cow', 4, 'young', None),
    ("St Mary's Riding Centre, the near field", 2440, -1750, 100, GRASS, 'horse', 5, 'horse', None), ("St Mary's Riding Centre, the field by the road", 2480, -1910, 110, GRASS, 'horse', 4, 'horse', None), ('Tresco, by the Great Pool', -1053, -4708, 130, GRASS, 'horse', 2, 'horse', None),
]
# name, x, z, reach, how many: public photographs' places, and the islands Wikipedia and the Wildlife Trust name; numbers shared out from the counts of autumn 2016 (docs/animals.md)
SEALS = [
    ('Great Crebawethan', -6839, 2990, 130, 26), ('Rosevear, north end', -6123, 4020, 110, 14), ('Rosevean', -5946, 4379, 110, 16), ('Gorregan', -5183, 4397, 110, 14), ('Melledgan', -3864, 3601, 110, 24), ('the Western Rocks, east', -4160, 3250, 160, 6),
    ('Seal Rock', -4560, -4087, 120, 9), ('Black Rocks', -4039, -4613, 110, 3), ('Scilly Rock', -4080, -5650, 130, 6),
    ('West Withan', 2172, -7831, 120, 4), ('East Withan', 2734, -7537, 110, 3), ('Chimney Rocks', 4395, -5331, 110, 5),
    ('Menawethan, the rocks to the west', 5300, -3730, 130, 60), ('Little Innisvouls', 5500, -4230, 110, 34), ('Great Ganilly, East Porth', 4840, -4360, 110, 26), ('Great Ganilly, south', 4850, -4200, 90, 14), ('Little Ganilly', 3918, -4248, 120, 22), ('Great Arthur', 4190, -3560, 130, 30), ('Ragged Island', 4613, -3818, 120, 20),
    ("St Mary's, Newfoundland Point", 2790, -270, 100, 3), ("St Mary's, below Carn Morval", 620, -2060, 90, 1),
]
def near(x, z, r): return slice(int(z - r - Z0), int(z + r - Z0)), slice(int(x - r - X0), int(x + r - X0))
def classes(x, z, r): i = ((np.arange(int(z - r), int(z + r)) - CZ) // CELL).clip(0, cover.shape[0] - 1); j = ((np.arange(int(x - r), int(x + r)) - CX) // CELL).clip(0, cover.shape[1] - 1); return cover[np.ix_(i, j)]
herds, seals = [], []
lines = [(np.array(f['pts']), 1.6 if f['tags'].get('barrier') else 1.5) for f in F['lines'] if f['tags'].get('barrier') in ('hedge', 'wall', 'fence', 'ditch') or f['tags'].get('natural') in ('tree_row', 'cliff') or f['tags'].get('highway') in ('residential', 'unclassified', 'service', 'track', 'tertiary', 'living_street')]
i = 0
while i < len(hedges): n = int(hedges[i]); q = hedges[i + 1:i + 1 + n * 5].reshape(-1, 5); lines.append((q[:, :2] / 2, 1.5)); i += 1 + n * 5
for w in walls: lines.append((np.array(w[1:]).reshape(-1, 5)[:, :2] / 10, 1.4))
solid = [np.array(f['rings'][0]) for f in F['buildings']] + [np.array(f['rings'][0]) for f in F['areas'] if f['tags'].get('natural') == 'water' or f['tags'].get('leisure') in ('garden', 'pitch', 'playground', 'swimming_pool', 'golf_course') or f['tags'].get('landuse') in ('farmyard', 'residential', 'cemetery', 'vineyard', 'orchard', 'allotments', 'recreation_ground') or 'tourism' in f['tags']]
for name, x, z, r, kinds, kind, count, coat, months in HERDS:
    s = near(x, z, r); g = DTM[s].astype(float) / 100 - .29; up = (DSM[s].astype(float) - DTM[s]) / 100; k = classes(x, z, r); ok = np.isin(k, [CLASSES.index(c) for c in kinds]) & (g > 3.2) & (g < 100)
    dz, dx = np.gradient(ndimage.gaussian_filter(g, 1.5)); ok &= np.hypot(dx, dz) < .22; ok &= ~ndimage.binary_dilation(up > .55, iterations=2)
    im = Image.new('L', (2 * r * 2, 2 * r * 2)); d = ImageDraw.Draw(im); at = lambda p: [((a - x + r) * 2, (b - z + r) * 2) for a, b in p]
    for p, w in lines:
        if (abs(p - [x, z]) < r + 60).all(1).any(): d.line(at(p), 1, int(w * 4))
    for p in solid:
        if (abs(p - [x, z]) < r + 100).all(1).any(): d.polygon(at(p), 1, 1)
    ok &= ~ndimage.binary_dilation(np.array(im)[::2, ::2] > 0, iterations=1); ok = ndimage.binary_opening(ok, iterations=1)
    two = ok[:ok.shape[0] // 2 * 2, :ok.shape[1] // 2 * 2].reshape(ok.shape[0] // 2, 2, ok.shape[1] // 2, 2).all((1, 3)); part, n = ndimage.label(two); Y, X = np.indices(two.shape); far = np.hypot(X * 2 - r, Y * 2 - r); part[far > r] = 0; size = np.bincount(part.ravel(), minlength=n + 1); size[0] = 0
    # the field the place is in, or the nearest one with room for them
    need = min(max(count * 45, 200), 1500); best = min((q for q in range(1, n + 1) if size[q] >= need), key=lambda q: far[part == q].min() + 50 * np.exp(-size[q] / (count * 120)), default=0)
    if not best: print('NO ROOM', name, sorted(size)[-3:]); continue
    m = part == best; ys, xs = np.where(m); a, b, c, e = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1; m = m[a:b, c:e]
    herds.append(dict(name=name, kind=kind, n=count, coat=coat, months=months, x=int(x - r + c * 2), z=int(z - r + a * 2), w=int(m.shape[1]), h=int(m.shape[0]), ground=base64.b64encode(np.packbits(m.ravel(), bitorder='little').tobytes()).decode())); print(f'{name}: {m.sum() * 4} m2, {far[part == best].min():.0f} m from the place')
# Seals lie on the rocks as the game draws them (surface.cjs), boulders and all, with their length and breadth on one fair slope, and each has its way from there over the rocks to water that is deep at any tide.
import re, heapq; SURF = sys.argv[4]; C = .125
def way(S4, a, b):
    """The easiest way down: cells of half a metre from (a, b) to where the rock is under the lowest tide. Climbing is hard on a seal."""
    best = {(a, b): 0}; back = {}; todo = [(0, a, b)]
    while todo:
        c, i, j = heapq.heappop(todo)
        if c > best[i, j]: continue
        if S4[i, j] < -3.5:
            out = [(i, j)]
            while out[-1] in back: out.append(back[out[-1]])
            return out[::-1]
        for di in (-1, 0, 1):
            for dj in (-1, 0, 1):
                q, w = i + di, j + dj
                if (di or dj) and 0 <= q < S4.shape[0] and 0 <= w < S4.shape[1]:
                    up = S4[q, w] - S4[i, j]; e = c + .5 * np.hypot(di, dj) + 9 * max(0, up - .1) + 3 * max(0, -up - .45)
                    if e < best.get((q, w), 90): best[q, w] = e; back[q, w] = (i, j); heapq.heappush(todo, (e, q, w))
def spare(p):
    """Fewer points on a way, none of it more than 20 cm off."""
    p = np.array(p); a, b = p[0], p[-1]; d = b - a; t = np.clip((p - a) @ d / max(d @ d, 1e-9), 0, 1); off = np.linalg.norm(p - a - t[:, None] * d, axis=1); i = int(off.argmax())
    return [tuple(a), tuple(b)] if off[i] < .2 else spare(p[:i + 1])[:-1] + spare(p[i:])
L, W = np.meshgrid(np.linspace(-.95, .85, 10), np.linspace(-.24, .24, 4)); L, W = L.ravel(), W.ravel(); A = np.c_[L, W, np.ones(len(L))]; fit = np.linalg.pinv(A)
for name, x, z, r, count in SEALS:
    S = np.fromfile(f"{SURF}/{re.sub('[^A-Za-z]+', '-', name)}.f32", '<f4').reshape(r * 16, r * 16); low = ndimage.minimum_filter(S[::4, ::4], 37); S4 = S.reshape(r * 4, 4, r * 4, 4).mean((1, 3)); n = len(S)
    q = np.argwhere((S[::2, ::2] > -1.7) & (S[::2, ::2] < 2.2)) * 2; q = q[(q > 12).all(1) & (q < n - 12).all(1)]; q = q[low[q[:, 0] // 4, q[:, 1] // 4] < np.minimum(S[q[:, 0], q[:, 1]] - .5, -1.2)]; q = q[rng.permutation(len(q))[:60000]]; turn = rng.uniform(-np.pi, np.pi, len(q)); c, s_ = np.cos(turn)[:, None], np.sin(turn)[:, None]
    hx, hz = q[:, 1:] + (c * L - s_ * W) / C, q[:, :1] + (s_ * L + c * W) / C; H = ndimage.map_coordinates(S, [hz, hx], order=1, mode='nearest'); P = H @ fit.T; off = H - P @ A.T; bump, hole = off.max(1), -off.min(1); slope = np.hypot(P[:, 0], P[:, 1])
    ok = (bump < .11) & (hole < .22) & (slope < .36); y = P[:, 2] + bump * .5
    like = np.exp(-((y - .3) / .9) ** 2) * np.exp(-((bump + hole) / .12) ** 2) * (1.2 - slope * 2) * (1 + .8 * np.sign(P[:, 0]) * (slope > .08)); like[~ok] = 0; took, hub = [], []
    if ok.any():
        for _ in range(max(1, count // 7)): hub.append(q[rng.choice(len(q), p=like / like.sum())])
        like = like * sum(np.exp(-((q - h) ** 2).sum(1) * C * C / 2 / 7 ** 2) for h in hub) + like * .003
        for k in rng.choice(len(q), size=min(int((like > 0).sum()), count * 60), replace=False, p=like / like.sum()):
            px, pz = x - r + (q[k, 1] + .5) * C, z - r + (q[k, 0] + .5) * C
            if any(np.hypot(px - t[0], pz - t[1]) < 1.7 for t in took): continue
            w = way(S4, q[k, 0] // 4, q[k, 1] // 4)
            if not w: continue
            a, b = P[k, 0], P[k, 1]; co, si = np.cos(turn[k]), np.sin(turn[k]); took.append((px, pz, y[k], turn[k], a * co - b * si, a * si + b * co, [int(round(v * 100)) for q_ in spare([(0, 0, y[k])] + [(x - r + j * .5 + .25 - px, z - r + i * .5 + .25 - pz, S4[max(0, i - 1):i + 2, max(0, j - 1):j + 2].mean()) for i, j in w[2:]])[1:] for v in q_]))
            if len(took) == count: break
    print(f'{name}: {len(took)} of {count} spots, {ok.sum()} to choose from; ways {np.mean([len(t[6]) / 3 for t in took]) if took else 0:.0f} turns; {np.mean([t[2] for t in took]) if took else 0:.2f} m')
    deep = np.argwhere((S4 < -3.9) & (S4 > -14)); swim = []
    if len(deep) and took:
        c = np.array([t[:2] for t in took]); pts = [(x - r + b * .5, z - r + a * .5) for a, b in deep[rng.choice(len(deep), min(len(deep), 1500), replace=False)]]; dd = np.array([np.hypot(*(c - p).T).min() for p in pts])
        for q in np.argsort(np.abs(dd - 16) + rng.uniform(0, 14, len(dd))):
            if all(np.hypot(pts[q][0] - a, pts[q][1] - b) > 6 for a, b in swim): swim.append(pts[q])
            if len(swim) >= max(2, min(7, count // 3)): break
    seals.append(dict(name=name, x=x, z=z, r=r, spots=[[round(float(v), 2) for v in t[:6]] for t in took], ways=[t[6] for t in took], swim=[[int(a), int(b)] for a, b in swim]))
open(f'{ROOT}/src/scenery/made/herds.gen.js', 'w').write('// Made by tools/animals/places.py: do not change by hand. HERDS: the ground each may walk on, 2 m cells from x, z, a bit each. SEALS: spots are x, z, height, heading, slope east and south; ways: from each over the rocks to deep water, in cm east and south of it and the height there, three numbers a step; swim: where some keep to the water.\nexport const HERDS = [\n' + ''.join(f'  {json.dumps(h, separators=(",", ":"))},\n' for h in herds) + '];\nexport const SEALS = [\n' + ''.join(f'  {json.dumps(h, separators=(",", ":"))},\n' for h in seals) + '];\n')
