# Parts for buildings that any model here can use: rubble walls laid stone by stone, corrugated roofs, boards, doors. A wall is given by a foot,
# the way it runs and the way it faces; s runs along it and z up.
import random
from kit import *


class Wall:
    def __init__(s, m, foot, along, out, seed=1): s.m, s.o, s.u, s.n, s.r = m, V(foot), V(along).normalized(), V(out).normalized(), random.Random(seed)
    def at(s, a, z, off=0.0): return s.o + s.u * a + V((0, 0, z)) + s.n * off
    def plate(s, shape, back, front, mat, round=0.004): s.m.slab([s.at(a, z, back) for a, z in shape], s.n * (front - back), mat, round)  # shape: (s, z) corners

    # Stones fitted together in a region with no hollow corners, on a bed of mortar. size: middling stone, wide and high (m).
    def rubble(s, region, size=(0.36, 0.25), mat='granite', bed='mortar', proud=(0.006, 0.036), gap=0.006, wild=(0.48, 0.48, 0.09), flush=0.0, worn=0.0):  # worn: field stones with their corners gone, shrunk by about this share of themselves into the pointing. flush: how far the pointing stands out over the stones' edges. wild: how far stones stray along and up from even courses, and how they differ in size
        s.plate([(p[0] + (0.002 if p[0] == min(q[0] for q in region) else -0.002 if p[0] == max(q[0] for q in region) else 0), p[1]) for p in region], -0.25, flush, bed, 0); r = s.r; area = sum(p[0] * q[1] - q[0] * p[1] for p, q in zip(region, region[1:] + region[:1])); region = region if area > 0 else region[::-1]
        if FLAT[0]: return
        lo, hi = [min(p[i] for p in region) for i in (0, 1)], [max(p[i] for p in region) for i in (0, 1)]; seeds, z, row = [], lo[1] + size[1] * 0.4, 0
        while z < hi[1] + size[1] * 0.4:
            a = lo[0] + size[0] * (0.25 + 0.5 * (row % 2) * 0.9)
            while a < hi[0] + size[0] * 0.4: seeds.append((a + r.uniform(-wild[0], wild[0]) * size[0], (z + r.uniform(-wild[1], wild[1]) * size[1]) * size[0] / size[1], r.uniform(-wild[2], wild[2]))); a += size[0]
            z += size[1]; row += 1
        k = size[0] / size[1]
        def cut(poly, nx, nz, d):  # keeps where nx * a + nz * z <= d
            out = []
            for p, q in zip(poly, poly[1:] + poly[:1]):
                e, f = nx * p[0] + nz * p[1] - d, nx * q[0] + nz * q[1] - d
                if e <= 0: out.append(p)
                if (e < 0) != (f < 0) and abs(e - f) > 1e-9: t = e / (e - f); out.append((p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t))
            return out
        for i, (a, b, w) in enumerate(seeds):
            poly = region
            for p, q in zip(region, region[1:] + region[:1]): l = math.hypot(q[0] - p[0], q[1] - p[1]) or 1; nx, nz = (q[1] - p[1]) / l, -(q[0] - p[0]) / l; poly = cut(poly, nx, nz, nx * p[0] + nz * p[1] - gap * 0.5)
            for j, (c, d, v) in enumerate(seeds):
                if j == i or abs(c - a) > 3 * size[0] or abs(d - b) > 3 * size[0] or len(poly) < 3: continue
                nx, nz = c - a, (d - b) * k; l = math.hypot(nx, nz); mid = ((c * c + d * d - a * a - b * b) / 2 + (w - v) * size[0]) / l; poly = cut(poly, nx / l, nz / l, mid - gap * r.uniform(0.3, 2.2))
            if worn and len(poly) > 2:
                e, f, g = sum(p[0] for p in poly) / len(poly), sum(p[1] for p in poly) / len(poly), 1 - worn * r.uniform(0.35, 1.5); poly = [(e + (p[0] - e) * g + r.uniform(-0.012, 0.012), f + (p[1] - f) * g + r.uniform(-0.012, 0.012)) for p in poly]
                poly = [(p[0] * t + q[0] * (1 - t) + r.uniform(-0.01, 0.01), p[1] * t + q[1] * (1 - t) + r.uniform(-0.01, 0.01)) for p, q in zip(poly, poly[1:] + poly[:1]) for t in (0.82, 0.5, 0.18)]
            tidy = []
            for p in poly:
                if not tidy or math.hypot(p[0] - tidy[-1][0], p[1] - tidy[-1][1]) > 0.025: tidy.append(p)
            if len(tidy) > 2 and math.hypot(tidy[0][0] - tidy[-1][0], tidy[0][1] - tidy[-1][1]) < 0.025: tidy.pop()
            if len(tidy) < 3: continue
            wide = max(p[0] for p in tidy) - min(p[0] for p in tidy); high = max(p[1] for p in tidy) - min(p[1] for p in tidy)
            if min(wide, high) < 0.05: continue
            tx, tz, h = r.uniform(-0.05, 0.05), r.uniform(-0.06, 0.06), r.uniform(*proud); cx, cz = sum(p[0] for p in tidy) / len(tidy), sum(p[1] for p in tidy) / len(tidy)
            bm = bmesh.new(); back = [bm.verts.new(s.at(x, y, -0.03)) for x, y in tidy]; front = [bm.verts.new(s.at(cx + (x - cx) * 0.94, cz + (y - cz) * 0.94, max(0.004, h + (x - cx) * tx + (y - cz) * tz))) for x, y in tidy]; top = bm.verts.new(s.at(cx, cz, h + 0.012)); n = len(tidy)
            for q in range(n): bm.faces.new((back[q], back[(q + 1) % n], front[(q + 1) % n], front[q])); bm.faces.new((front[q], front[(q + 1) % n], top))
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            if sum(f.normal.dot(s.n) for f in bm.faces) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
            bmesh.ops.bevel(bm, geom=[e for e in bm.edges if e.calc_face_angle(0) > 0.6], offset=min(0.016, min(wide, high) * 0.2), segments=2, profile=0.6, affect='EDGES', clamp_overlap=True); s.m.take(bm, mat, smooth=True)

    # A wall of rough blocks, squared more or less and laid level, with small ones pinned into what is left between them; all of a piece round its openings. outline: no hollow
    # corners; holes: (a0, a1, z0, z1). size: the biggest stones, cell: the smallest. ends: which ends are corners of the building (-1, 1), where big stones lie long and short by turns.
    def blocks(s, outline, holes=(), size=(0.62, 0.34), cell=0.075, mat='granite', bed='mortar', joint=0.018, proud=(0.002, 0.022), flush=0.014, ends=(), thick=0.25, small=0.75, rag=0.0):  # rag: how far the stones' outlines wander, in cells; with it they are low and ragged, set in mortar spread over their edges (see ragged, and looks.pointed for what they wear). small: how many of the stones are small ones packed between the big
        r = s.r; lo, hi = [min(p[i] for p in outline) for i in (0, 1)], [max(p[i] for p in outline) for i in (0, 1)]; cuts = sorted({lo[0], hi[0], *[c for h in holes for c in h[:2] if lo[0] < c < hi[0]]}); s.m.sheets = sheet = getattr(s.m, 'sheets', -1) + 2
        for a, b in zip(cuts, cuts[1:]):  # the bed, in upright strips
            z = lo[1]
            for q0, q1 in sorted((h[2], h[3]) for h in holes if h[0] < (a + b) / 2 < h[1]) + [(hi[1] + 1, 0)]:
                box = [(a, z), (b, z), (b, q0), (a, q0)]
                for c, d in zip(outline, outline[1:] + outline[:1]): box = clip(box, c, d) if len(box) > 2 else box
                box = [p for i, p in enumerate(box) if math.hypot(p[0] - box[i - 1][0], p[1] - box[i - 1][1]) > 1e-4]; z = q1
                if len(box) > 2:
                    s.plate(box, -thick, flush, bed, 0)
                    if rag and not FLAT[0]: mark(s.m.parts[-1], sheet + 1, s.o, s.u, 0.6, s.n)
        if FLAT[0]: return
        nx, nz = math.ceil((hi[0] - lo[0]) / cell), math.ceil((hi[1] - lo[1]) / cell); cx, cz = (hi[0] - lo[0]) / nx, (hi[1] - lo[1]) / nz; free = [[not any(h[0] - 0.01 < lo[0] + (i + 0.5) * cx < h[1] + 0.01 and h[2] - 0.01 < lo[1] + (j + 0.5) * cz < h[3] + 0.01 for h in holes) for i in range(nx)] for j in range(nz)]
        if rag:  # the corners of the cells, pushed about; straight along the openings and up the ends
            ph = [r.uniform(0, 6.283) for _ in range(6)]; sway = lambda x, y, k: 0.5 * math.sin(4.1 * x + 6.3 * y + ph[k]) + 0.5 * math.sin(9.7 * x - 12.1 * y + ph[k + 2]); net = {}; far = flush + 0.006; edge = [(x - far if -1 in ends and x < lo[0] + 0.01 else x + far if 1 in ends and x > hi[0] - 0.01 else x, y) for x, y in outline]  # the corner stones reach out to the other wall's face
            for j in range(nz + 1):
                for i in range(nx + 1):
                    x, y = lo[0] + i * cx, lo[1] + j * cz; near = [free[b][a] for a in (i - 1, i) for b in (j - 1, j) if 0 <= a < nx and 0 <= b < nz]; k = rag if all(near) else 0.0
                    net[i, j] = (x + (k * cx * (0.35 * sway(x, y, 0) + r.uniform(-0.65, 0.65)) if 0 < i < nx else -far if i == 0 and -1 in ends else far if i == nx and 1 in ends else 0.0), y + k * cz * (0.8 * sway(x, y, 1) + r.uniform(-0.5, 0.5)))
        def lay(i, j, w, h):
            w, h = min(w, nx - i), min(h, nz - j); k = 0
            while k < w and free[j][i + k]: k += 1
            w = k; h = min(h, max(1, round(w * 0.9))); t = 1
            while t < h and all(free[j + t][i:i + w]): t += 1
            for y in range(t): free[j + y][i:i + w] = [False] * w
            if rag: s.ragged(sheet, net, rag, i, j, w, t, joint, edge, mat, flush, proud)
            else: stone(lo[0] + i * cx, lo[0] + (i + w) * cx, lo[1] + j * cz, lo[1] + (j + t) * cz)
        def stone(a0, a1, z0, z1):
            w, h = a1 - a0, z1 - z0; g = joint * r.uniform(0.5, 1.3) / 2; e = min(w, h); f = lambda k: g + r.uniform(0.0, k) * e; poly = []
            for (x, y), (u, v) in (((a0, z0), (1, 1)), ((a1, z0), (-1, 1)), ((a1, z1), (-1, -1)), ((a0, z1), (1, -1))):
                p, q, k = f(0.07), f(0.07), e * r.uniform(0.05, 0.24); c = [(x + u * p, y + v * (q + k * r.uniform(0.5, 1.1))), (x + u * (p + k), y + v * q)]; poly += c if u * v > 0 else c[::-1]
                if u * v > 0 and w > 0.3: poly.append((a0 + w * r.uniform(0.4, 0.6), y + v * f(0.07)))
                if u * v < 0 and h > 0.2: poly.append((x + u * f(0.07), (z0 + z1) / 2))
            for c, d in zip(outline, outline[1:] + outline[:1]): poly = clip(poly, c, d) if len(poly) > 2 else poly
            poly = [p for i, p in enumerate(poly) if math.hypot(p[0] - poly[i - 1][0], p[1] - poly[i - 1][1]) > 0.012]
            if len(poly) < 3 or min(max(p[k] for p in poly) - min(p[k] for p in poly) for k in (0, 1)) < 0.03: return
            s.face(poly, mat, r.uniform(*proud))
        for q in ends:  # the corner stones first
            j, k = 0, r.randint(0, 1)
            while j < nz: w, h = round((size[0] if k else size[0] * 0.55) * r.uniform(0.85, 1.05) / cell), round(size[1] * r.uniform(0.7, 1.0) / cell); i = 0 if q < 0 else nx - w; lay(i, j, w, h) if all(free[j][i:i + w]) else None; j += h; k = 1 - k
        for j in range(nz):
            for i in range(nx):
                if not free[j][i]: continue
                big = r.random() ** small; w = 2 + big * (size[0] / cell - 2) * r.uniform(0.6, 1.0); h = max(1, min(size[1] / cell, w * r.uniform(0.4, 0.75))); lay(i, j, max(1, round(w)), max(1, round(h)))

    def ragged(s, sheet, net, rag, i, j, w, h, joint, outline, mat, flush, proud):  # one stone of a pointed wall: its outline follows the cells' corners, its edge lies under the mortar, its face stands a little proud
        r = s.r; e = min(w, h); g = lambda: joint * r.uniform(0.3, 1.5) / 2; ring = [(i + a, j, 0, 1) for a in range(w)] + [(i + w, j + b, -1, 0) for b in range(h)] + [(i + w - a, j + h, 0, -1) for a in range(w)] + [(i, j + h - b, 1, 0) for b in range(h)]; poly = []; n = len(ring)
        cell = abs(net[i + 1, j][0] - net[i, j][0]); cx, cz = [sum(net[q[0], q[1]][k] for q in ring) / n for k in (0, 1)]
        for k, (a, b, u, v) in enumerate(ring):
            x, y = net[a, b]; corner = a in (i, i + w) and b in (j, j + h)
            if corner: q = r.uniform(0.05, 0.3) * min(e, 3) * cell * min(1, 0.35 + rag); l = max(1e-6, math.hypot(cx - x, cz - y)); q = min(q, l * 0.3); poly.append((x + (cx - x) / l * q, y + (cz - y) / l * q))
            elif n < 9 or r.random() < 0.75: poly.append((x + u * g(), y + v * g()))
        for c, d in zip(outline, outline[1:] + outline[:1]): poly = clip(poly, c, d) if len(poly) > 2 else poly
        poly = [p for k, p in enumerate(poly) if math.hypot(p[0] - poly[k - 1][0], p[1] - poly[k - 1][1]) > 0.012]
        if len(poly) < 3 or min(max(p[k] for p in poly) - min(p[k] for p in poly) for k in (0, 1)) < 0.03: return
        n = len(poly); cx, cz = [sum(p[k] for p in poly) / n for k in (0, 1)]; tall = r.uniform(*proud); tx, tz = r.uniform(-0.05, 0.05), r.uniform(-0.06, 0.06); bm = bmesh.new(); edge = bm.verts.layers.float.new('edge')
        def put(d, z, k, wob):
            out = []
            for x, y in poly: l = max(1e-6, math.hypot(cx - x, cz - y)); q = min(d * r.uniform(0.7, 1.3), l * 0.55 * min(1.0, d / 0.03)); q = q if d > 0 else 0; X, Y = x + (cx - x) / l * q, y + (cz - y) / l * q; t = bm.verts.new(s.at(X, Y, flush + z + ((X - cx) * tx + (Y - cz) * tz) * k + r.uniform(-wob, wob))); t[edge] = k; out.append(t)
            return out
        a, b, c = put(0.0, -0.005, 0.0, 0.001), put(0.016, tall * 0.6, 0.45, 0.0015), put(0.045, tall, 1.0, 0.002); top = bm.verts.new(s.at(cx, cz, flush + tall + r.uniform(-0.002, 0.004))); top[edge] = 1.0
        for p, q in ((a, b), (b, c)):
            for k in range(n): bm.faces.new((p[k], p[(k + 1) % n], q[(k + 1) % n], q[k]))
        for k in range(n): bm.faces.new((c[k], c[(k + 1) % n], top))
        if sum(f.normal.dot(s.n) * f.calc_area() for f in (bm.normal_update(), bm.faces)[1]) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
        s.m.take(bm, mat, smooth=True); mark(s.m.parts[-1], sheet, s.o, s.u)

    def face(s, poly, mat, h):  # one stone: rough at the front, its edges knocked off
        r = s.r; cx, cz = sum(p[0] for p in poly) / len(poly), sum(p[1] for p in poly) / len(poly); wide = max(p[0] for p in poly) - min(p[0] for p in poly); high = max(p[1] for p in poly) - min(p[1] for p in poly); tx, tz = r.uniform(-0.04, 0.04), r.uniform(-0.05, 0.05)
        bm = bmesh.new(); n = len(poly); put = lambda k, d: [bm.verts.new(s.at(cx + (x - cx) * k, cz + (y - cz) * k, max(0.003, d + (x - cx) * tx + (y - cz) * tz + r.uniform(-0.003, 0.003)))) for x, y in poly]
        back = [bm.verts.new(s.at(x, y, -0.03)) for x, y in poly]; edge, ring, top = put(0.985, h), put(0.74, h + 0.004 + r.uniform(0.0, 0.008) * min(1, high / 0.3)), bm.verts.new(s.at(cx, cz, h + 0.004 + r.uniform(0.0, 0.01) * min(1, high / 0.3)))
        for a, b in ((back, edge), (edge, ring)):
            for q in range(n): bm.faces.new((a[q], a[(q + 1) % n], b[(q + 1) % n], b[q]))
        for q in range(n): bm.faces.new((ring[q], ring[(q + 1) % n], top))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        if sum(f.normal.dot(s.n) for f in bm.faces) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
        bmesh.ops.bevel(bm, geom=[e for e in bm.edges if e.calc_face_angle(0) > 0.8], offset=min(0.012, min(wide, high) * 0.15), segments=2, profile=0.6, affect='EDGES', clamp_overlap=True); s.m.take(bm, mat, smooth=True)

    def boards(s, a0, a1, foot, top, mat, w=0.14, thick=0.02, off=0.0, gap=0.004, step=0.0):  # upright boards; foot and top are heights or functions of s. step: how far every other board stands out over its neighbours, which it laps
        k = 0; f, g = (foot if callable(foot) else lambda a: foot), (top if callable(top) else lambda a: top); a = a0
        while a < a1 - 0.02:
            q = min(a1, a + w * s.r.uniform(0.94, 1.06)); q = a1 if a1 - q < 0.05 else q; proud = step and k % 2; k += 1; b, c = a + gap / 2 - (0.02 if proud else 0), q - gap / 2 + (0.02 if proud else 0); lift = off + s.r.uniform(0, 0.005) + (step if proud else 0); peak = [(p, g(p)) for p in (0.0,) if b < p < c]
            s.plate([(b, f(b)), (c, f(c)), (c, g(c))] + peak + [(b, g(b))], lift, lift + thick, mat, 0.003); a = q

    def lap(s, a, b, z0, z1, off=0.0, mat='red', w=0.139):  # level boards, each lapped over the one below
        h = z0
        while h < z1 - 0.01: t = min(h + w - 0.004, z1); s.m.slab([s.at(a, h, off), s.at(b, h, off), s.at(b, t, off - 0.008), s.at(a, t, off - 0.008)], s.n * 0.02, mat, 0.003); h += w

    def slanted(s, a0, a1, z0, z1, lean, mat, w=0.12, thick=0.02, off=0.0):  # boards laid at a slant across a leaf. lean: how far they go along for each metre up
        box, l = [(a0, z0), (a1, z0), (a1, z1), (a0, z1)], math.hypot(1, lean); step = w * l; k = math.floor((a0 - max(0, lean * (z1 - z0))) / step) * step - step
        while k < a1 - min(0, lean * (z1 - z0)) + step:
            q = [(k + 0.003, z0), (k + step - 0.003, z0), (k + step - 0.003 + lean * (z1 - z0), z1), (k + 0.003 + lean * (z1 - z0), z1)]; k += step
            for c, d in zip(box, box[1:] + box[:1]): q = clip(q, c, d) if len(q) > 2 else q
            q = [p for i, p in enumerate(q) if math.hypot(p[0] - q[i - 1][0], p[1] - q[i - 1][1]) > 0.005]
            if len(q) > 2: lift = off + s.r.uniform(0, 0.003); s.plate(q, lift, lift + thick, mat, 0.002)

    def light(s, a0, a1, z0, z1, bar, mat, off=0.0, thick=0.045, glass='pane', bars=(), open=0.0, seal=None):  # one light of a window: a sash of bars `bar` wide round its glass. bars: glazing bars, as shares across. open: hung at the top and pushed out so far (m) at the foot
        out = lambda z: off + open * (z1 - z) / (z1 - z0); P = lambda a, z, o=0.0: s.at(a, z, out(z) + o); u, v = bar / (a1 - a0), bar / (z1 - z0)
        s.m.pane([P(a0, z0), P(a1, z0), P(a1, z1), P(a0, z1)], (u, 1 - u, v * 1.15, 1 - v), thick, mat, 0.004, glass, seal)
        for b in bars: a = a0 + (a1 - a0) * b; s.m.slab([P(a - 0.011, z0 + bar), P(a + 0.011, z0 + bar), P(a + 0.011, z1 - bar), P(a - 0.011, z1 - bar)], s.n * -thick * 0.6, mat, 0.003)

    def strap(s, e, z, way, long, mat='galv', off=0.0, high=0.045):  # a gate hinge: a plate on the post, a long strap on the leaf. way: 1 if the leaf lies further along
        q = lambda c: c if way > 0 else [(2 * e - a, h) for a, h in c][::-1]; s.plate(q([(e + 0.015, z - high / 2), (e + long, z - high / 2.6), (e + long, z + high / 2.6), (e + 0.015, z + high / 2)]), off, off + 0.006, mat, 0.002); s.plate(q([(e - 0.055, z - 0.085), (e - 0.012, z - 0.085), (e - 0.012, z + 0.085), (e - 0.055, z + 0.085)]), off, off + 0.005, mat, 0.002)
        s.m.tube([s.at(e, z - 0.06, off + 0.01), s.at(e, z + 0.06, off + 0.01)], 0.011, mat, 10)
        for k in (0.2, 0.45, 0.7, 0.93): s.m.turned([(0, 0.012), (0.005, 0.011), (0.008, 0.0)], s.at(e + way * long * k, z, off + 0.006), s.n, mat, 8)

    def door(s, a0, a1, z0, z1, mat, hinge=None, iron='rust', w=0.13, off=0.02, sheet=False):  # one leaf: boards, or a single sheet; hinge: the side it hangs on (-1 or 1), with long strap hinges
        if sheet: s.plate([(a0, z0), (a1, z0), (a1, z1), (a0, z1)], off, off + 0.02, mat)
        else: s.boards(a0, a1, z0, z1, mat, w, 0.022, off)
        if hinge:
            for z in (z0 + (z1 - z0) * 0.16, z1 - (z1 - z0) * 0.14):
                e = a0 if hinge < 0 else a1; long = min(0.55, (a1 - a0) * 0.7); t = e - hinge * long
                s.plate([(e, z - 0.028), (t, z - 0.012), (t, z + 0.012), (e, z + 0.028)][::(1 if hinge < 0 else -1)], off + 0.026, off + 0.034, iron, 0.002); s.m.tube([s.at(e, z - 0.05, off + 0.035), s.at(e, z + 0.05, off + 0.035)], 0.012, iron, 8)
                for k in (0.15, 0.5, 0.85): s.m.turned([(0, 0.011), (0.006, 0.009), (0.008, 0.0)], s.at(e - hinge * long * k, z, off + 0.034), s.n, iron, 8)


# Corrugated cement sheets on a pitched roof along x: Big Six's waves, 146 mm apart and 54 mm deep, in two courses, each sheet lapped over the next.
def corrugated(m, x0, x1, half, eave, ridge, over=0.2, verge=0.2, mat='sheeting', cap='ridge', edge='trim', seed=3, y=0.0, sides=(-1, 1)):
    r, P, fall = random.Random(seed), 0.146, math.hypot(half, ridge - eave); A, B = x0 - verge, x1 + verge; n = int(round((B - A) / P * 8))
    for q in sides:
        d = V((0, q * half, eave - ridge)).normalized(); up = V((0, q * -d.z, abs(d.y))).normalized(); o = V((0, y, ridge + 0.02)); at = lambda x, u, h: V((x, 0, 0)) + o + d * u + up * h; long = fall + over; lap = long * 0.52
        for c, (u0, u1, lift) in enumerate(((lap - 0.12, long, 0.0), (0.02, lap, 0.012))):
            sag = [r.uniform(-0.006, 0.006) for _ in range(40)]; rows = []
            for k in range(7):
                u = u0 + (u1 - u0) * k / 6; row = []
                for i in range(n + 1): x = A + (B - A) * i / n; s = int((x - A) / (P * 7)); f = (x - A) / (P * 7) - s; row.append(at(x, u + (sag[s] * 2 if k == 6 else 0), 0.027 + 0.027 * math.cos((x - A) / P * 2 * math.pi) + lift + sag[s] * 0.5 + 0.007 * f + 0.004 * math.sin(u * 2.1 + x * 0.7)))
                rows.append(row)
            m.sheet(rows, mat, 0.007, smooth=True, flip=q < 0)
            for i in range(int((B - A) / (P * 3))):  # the bolts, each with its cap, on the crests
                p = at(A + P * (3 * i + 1), u1 - 0.09 if c else u0 + (u1 - u0) * 0.8, 0.056 + lift); m.turned([(0, 0.016), (0.008, 0.014), (0.014, 0.004)], p, up, 'bolt', 8)
        for x, s in ((A, -1), (B, 1)):  # the edges: a flat angle over the last wave
            m.slab([at(x + s * 0.012, -0.01, 0.062), at(x - s * 0.15, -0.01, 0.062), at(x - s * 0.15, long + 0.01, 0.062), at(x + s * 0.012, long + 0.01, 0.062)], up * 0.011, edge, 0.004); m.slab([at(x + s * 0.012, -0.01, -0.07), at(x + s * 0.012, long + 0.01, -0.07), at(x + s * 0.012, long + 0.01, 0.07), at(x + s * 0.012, -0.01, 0.07)], (s * 0.011, 0, 0), edge, 0.004)
        for x in np.arange(x0 + 0.25, x1, 0.9): m.beam(at(x, fall - 0.5, -0.06), at(x, long - 0.06, -0.06), 0.06, 0.1, 'rafter', up=up)
        m.beam(at(x0 - 0.05, long - 0.16, -0.012), at(x1 + 0.05, long - 0.16, -0.012), 0.08, 0.035, 'rafter', up=up)
    pieces = max(1, round((B - A) / 1.15)); step = (B - A) / pieces
    for k in range(pieces):  # the ridge: a roll with two wings, each piece lapped over the last
        a, b, h = A + k * step - 0.01, A + (k + 1) * step + 0.05, 0.004 + 0.010 * (k % 2); t = r.uniform(-0.006, 0.006); rows = []
        for x in (a, b):
            ring = []
            for e in (-1, 1):
                d = V((0, e * half, eave - ridge)).normalized(); up = V((0, e * -d.z, abs(d.y))).normalized(); side = [V((x, y, ridge + 0.02 + t)) + d * u + up * (0.066 + h) for u in (0.24, 0.045)]; ring += side if e < 0 else side[::-1]
                if e < 0: ring += [V((x, y + 0.055 * math.sin(w), ridge + 0.115 + h + t + 0.05 * math.cos(w))) for w in np.linspace(-1.5, 1.5, 9)]
            rows.append(ring)
        m.sheet(rows, cap, 0.012, smooth=True)
    for x, s in ((A, 1), (B, -1)): m.turned([(0.0, 0.05), (0.03, 0.05)], (x + s * 0.02, y, ridge + 0.105), (s, 0, 0), cap, 16); m.box(sorted((x + s * 0.02, x + s * 0.05)), (y - 0.05, y + 0.05), (ridge - 0.12, ridge + 0.1), cap, 0)


# ---- slate roofs, gutters
def clip(poly, a, b):  # keeps what lies left of the line from a to b
    out, d = [], lambda p: (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
    for p, q in zip(poly, poly[1:] + poly[:1]):
        e, f = d(p), d(q)
        if e >= -1e-9: out.append(p)
        if (e > 1e-9 and f < -1e-9) or (e < -1e-9 and f > 1e-9): t = e / (e - f); out.append((p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t))
    return out

def slates(m, at, n, shapes, seed, long, gauge=0.232, wide=0.31):  # slates in courses down a slope, each showing `gauge` of its length and `wide` across. at(a, u): a point, a along the eaves and u down from the ridge; shapes: convex outlines in (a, u), running anticlockwise
    r, GAUGE, WIDE = random.Random(seed), gauge, wide; k = 0; far = max(6.2, *(abs(p[0]) for s in shapes for p in s)); far = 6.2 + WIDE * math.ceil((far - 6.2) / WIDE - 1e-6)
    if FLAT[0]: [m.slab([at(q[0], q[1]) + n * 0.012 for q in s], n * 0.004, 'slate', 0) for s in shapes]; return
    while k * GAUGE < long:
        u1 = long - k * GAUGE + 0.012; u0 = u1 - GAUGE - 0.06; a = -far + (k % 2) * WIDE / 2; k += 1
        while a < far:
            b = a + WIDE; cut, slip, tilt = r.uniform(0.001, 0.0035), r.uniform(-0.006, 0.006), r.uniform(-0.0015, 0.0015)
            for s in shapes:
                p = [(a + cut, u0), (b - cut, u0), (b - cut, u1 + slip + tilt * 2), (a + cut, u1 + slip - tilt * 2)]
                for c, d in zip(s, s[1:] + s[:1]):
                    p = clip(p, c, d) if len(p) > 2 else p
                if len(p) < 3 or max(q[0] for q in p) - min(q[0] for q in p) < 0.015 or max(q[1] for q in p) - min(q[1] for q in p) < 0.02: continue
                tidy = [q for i, q in enumerate(p) if math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) > 0.004]
                if len(tidy) > 2: m.slab([at(q[0], q[1]) + n * (0.004 + 0.011 * (q[1] - u0) / (GAUGE + 0.06)) for q in tidy], n * 0.006, 'slate', 0)
            a = b

def gutter(m, a, b, out, drop=0.0):  # half round, black, on brackets
    a, b, o = V(a), V(b), V(out); z = V((0, 0, 1)); rows = [[p + o * (0.055 + 0.055 * math.sin(t)) - z * (0.05 * math.cos(t) + 0.0) for t in np.linspace(-1.55, 1.55, 10)] for p in (a, b)]; m.sheet(rows, 'black', 0.004, smooth=True)
    for p in (a, b): m.slab([p + o * (0.055 + 0.055 * math.sin(t)) - z * 0.05 * math.cos(t) for t in np.linspace(-1.55, 1.55, 10)], (b - a).normalized() * (0.006 if p is a else -0.006), 'black', 0)
    n = max(1, int((b - a).length / 0.8))
    for k in range(n + 1): p = a.lerp(b, (k + 0.1) / (n + 0.2)); m.tube([p + o * (0.055 + 0.062 * math.sin(t)) - z * 0.057 * math.cos(t) for t in np.linspace(-1.55, 1.55, 8)], 0.006, 'black', 6)

def pipe(m, path, clips=()):
    m.tube(path, 0.034, 'black', 14)
    for z in clips: p = V((path[-2][0], path[-2][1], z)); m.tube([p - V((0, 0, 0.03)), p + V((0, 0, 0.03))], 0.042, 'black', 14)

def hiptiles(m, a, b, r, mat='hip', each=0.42, half=0.125):  # round-backed tiles along a ridge or a hip, each lapped over the last; r: a Random
    a, b = V(a), V(b); long = (b - a).length; n = max(1, round(long / each)); d = (b - a) / long; side = d.cross(V((0, 0, 1))).normalized(); up = side.cross(d).normalized()
    for k in range(n):
        h = 0.012 * (k % 2) + r.uniform(-0.004, 0.004); m.sheet([[a + d * (long * (k + s) / n) + side * half * math.sin(t) + up * (half * 0.7 * math.cos(t) - 0.02 + h + (0.012 if s > 0.5 else 0)) for t in np.linspace(-1.75, 1.75, 11)] for s in (-0.02, 1.05)], mat, 0.014, smooth=True)

def pantiles(m, at, n, a0, a1, long, seed, mat='tile', wide=0.332, gauge=0.32):  # concrete double-roll tiles down a slope: two rolls and two flat pans to a tile, each course lapped over the one below. at(a, u) as for slates
    if FLAT[0]: m.slab([at(a, u) + n * 0.03 for a, u in ((a0, 0.0), (a1, 0.0), (a1, long + 0.03), (a0, long + 0.03))], n * 0.006, mat, 0); return
    r = random.Random(seed); rows, count = max(1, round(long / gauge)), max(1, round((a1 - a0) / wide)); g, w = long / rows, (a1 - a0) / count
    wave = lambda t: 0.034 * max(0.0, math.cos((t * 2 % 1 - 0.5) * math.pi / 0.62)) ** 0.8 if abs(t * 2 % 1 - 0.5) < 0.31 else 0.0
    steps = [0.0, 0.09, 0.12, 0.16, 0.2, 0.25, 0.3, 0.34, 0.38, 0.41, 0.5, 0.59, 0.62, 0.66, 0.7, 0.75, 0.8, 0.84, 0.88, 0.91, 1.0]
    for k in range(rows):
        for i in range(count):
            t0, slip = r.uniform(-0.002, 0.002), r.uniform(-0.004, 0.004); line = lambda u, h: [at(a0 + (i + t) * w, u + slip) + n * (wave(t) + h + t0 + 0.003 * t) for t in steps]
            u0, u1 = k * g - 0.04, (k + 1) * g + 0.03; m.sheet([line(u0, 0.004), line(u1 - 0.004, 0.026), line(u1, 0.021)], mat, 0.014, smooth=True)
