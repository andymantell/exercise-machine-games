"""Parts for building ships in Blender (bpy, `pip install bpy`), in the game's own axes.

Everything here takes game coordinates: x to port, y up from the waterline, z towards the bow, in metres.
A Ship collects faces by material; `export` writes one mesh per material to a .glb.
"""
import math
import re
import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.geometry import tessellate_polygon

FONT_BOLD = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
FONT = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'


FLAT = re.compile(r'glass|band|trim|grille|lettering|logo_|light_|crest_|funnel_flag|dodger|streak')


def pchip(xs, ys):
    """Smooth curve through points that never overshoots them (Fritsch-Carlson)."""
    x, y = np.asarray(xs, float), np.asarray(ys, float)
    if len(x) == 2:
        return lambda q: np.interp(q, x, y)
    h, d = np.diff(x), np.diff(y) / np.diff(x)
    m = np.zeros_like(y)
    m[0], m[-1] = d[0], d[-1]
    for i in range(1, len(x) - 1):
        if d[i - 1] * d[i] > 0:
            w1, w2 = 2 * h[i] + h[i - 1], h[i] + 2 * h[i - 1]
            m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i])

    def f(q):
        q = np.clip(q, x[0], x[-1])
        i = np.clip(np.searchsorted(x, q) - 1, 0, len(x) - 2)
        t = (q - x[i]) / h[i]
        return ((1 + 2 * t) * (1 - t) ** 2 * y[i] + t * (1 - t) ** 2 * h[i] * m[i]
                + t * t * (3 - 2 * t) * y[i + 1] + t * t * (t - 1) * h[i] * m[i + 1])
    return f


class Ship:
    def __init__(self, name, detail=0):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        self.name, self.detail = name, detail  # detail 0 = close to, 1 = far off
        self.mats, self.parts = {}, {}
        self.tree = None
        self.skins = {}  # material -> fn(point, normal, face centre) giving its place in the ship's wear picture (wear.py)
        self.end = None  # z to look from when laying things on an end wall that has something in front of it

    # --- materials and raw faces -------------------------------------------------------------------------------
    def material(self, name, rgb, rough=0.5, metal=0.0, two_sided=False):
        """rgb is sRGB hex, as in a livery's `colours`."""
        self.mats[name] = (rgb, rough, metal, two_sided)

    def add(self, mat, verts, faces, smooth=False):
        assert mat in self.mats, mat
        vs, fs, sm = self.parts.setdefault(mat, ([], [], []))
        o = len(vs)
        vs.extend(tuple(map(float, v)) for v in verts)
        fs.extend(tuple(i + o for i in f) for f in faces)
        sm.extend([smooth] * len(faces))

    def poly(self, mat, pts):
        self.add(mat, pts, [tuple(range(len(pts)))])

    def both(self, fn):
        """Run fn(side) for port (+1) and starboard (-1)."""
        fn(1), fn(-1)

    # --- solids ------------------------------------------------------------------------------------------------
    def box(self, mat, x0, x1, y0, y1, z0, z1, bottom=True):
        x0, x1 = sorted((x0, x1)); y0, y1 = sorted((y0, y1)); z0, z1 = sorted((z0, z1))
        v = [(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]
        f = [(0, 1, 3, 2), (4, 6, 7, 5), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)] + ([(0, 4, 5, 1)] if bottom else [])
        self.add(mat, v, f)

    def beam(self, mat, a, b, w, h=None):
        """A square bar from a to b."""
        a, b, h = Vector(a), Vector(b), h or w
        d = (b - a).normalized()
        up = Vector((0, 1, 0)) if abs(d.y) < 0.95 else Vector((0, 0, 1))
        s = d.cross(up).normalized() * w / 2
        u = s.cross(d).normalized() * h / 2
        v = [p + i * s + j * u for p in (a, b) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        self.add(mat, v, [(4, 5, 1, 0), (5, 6, 2, 1), (6, 7, 3, 2), (7, 4, 0, 3), (0, 1, 2, 3), (7, 6, 5, 4)])

    def tube(self, mat, a, b, r0, r1=None, n=10, caps=True):
        a, b, r1 = Vector(a), Vector(b), r0 if r1 is None else r1
        d = (b - a).normalized()
        s = d.cross(Vector((0, 1, 0)) if abs(d.y) < 0.95 else Vector((0, 0, 1))).normalized()
        u = s.cross(d)
        v = []
        for p, r in ((a, r0), (b, r1)):
            v += [p + (s * math.cos(t) + u * math.sin(t)) * r for t in (2 * math.pi * i / n for i in range(n))]
        self.add(mat, v, [(n + i, n + (i + 1) % n, (i + 1) % n, i) for i in range(n)], True)
        if caps:
            self.add(mat, v[:n], [tuple(range(n))])
            self.add(mat, v[n:], [tuple(reversed(range(n)))])

    def ball(self, mat, c, r, n=10, m=6, y0=-90):
        rx, ry, rz = r if isinstance(r, tuple) else (r, r, r)
        v, f = [], []
        for j in range(m + 1):
            a = math.radians(y0 + (90 - y0) * j / m)
            for i in range(n):
                t = 2 * math.pi * i / n
                v.append((c[0] + rx * math.cos(a) * math.cos(t), c[1] + ry * math.sin(a), c[2] + rz * math.cos(a) * math.sin(t)))
        for j in range(m):
            for i in range(n):
                k = (i + 1) % n
                f.append((j * n + i, (j + 1) * n + i, (j + 1) * n + k, j * n + k))
        self.add(mat, v, f, True)

    def lifebuoy(self, side, edge, y, z, gap, r=.3, w=.06):
        """A lifebuoy hung flat inside a rail or bulwark whose inner face stands edge(z) from the centre line, clear of it by `gap`.

        The side of a ship curves in towards her ends, so the ring is turned to lie along it and stood off its middle:
        one hung square to the ship pokes through (Andy's comment of 2026-12-29)."""
        a, b = z - r - w, z + r + w
        d = math.atan2(edge(b) - edge(a), b - a)  # how the side runs here
        # the nearest the side comes to the straight line through its two ends
        bow = max(0, max(edge(a) + (edge(b) - edge(a)) * k / 8 - edge(a + (b - a) * k / 8) for k in range(9)))
        o = gap + w + bow
        self.ring('orange', (side * (edge(z) - o * math.cos(d)), y, z + o * math.sin(d)), r, w, turn=side * d)

    def ring(self, mat, c, r, w, axis='x', n=14, m=6, turn=0.0):
        """A lifebuoy: ring of radius r, thickness w, facing along the axis; `turn` swings an 'x' one about the upright."""
        v, f = [], []
        co, si = math.cos(turn), math.sin(turn)
        for i in range(n):
            t = 2 * math.pi * i / n
            for j in range(m):
                p = 2 * math.pi * j / m
                q, o = r + w * math.cos(p), w * math.sin(p)
                a, b = q * math.cos(t), q * math.sin(t)
                v.append((c[0] + o * co + b * si, c[1] + a, c[2] + b * co - o * si) if axis == 'x' else (c[0] + b, c[1] + a, c[2] + o))
        for i in range(n):
            for j in range(m):
                f.append(((i + 1) % n * m + j, (i + 1) % n * m + (j + 1) % m, i * m + (j + 1) % m, i * m + j))
        self.add(mat, v, f if axis == 'x' else [q[::-1] for q in f], True)

    def prism(self, mat, outline, y0, y1, top=None, side=True):
        """Upright walls and a roof over a plan outline of (x, z) points; y0, y1 may be a function of z."""
        fy = lambda y, z: y(z) if callable(y) else y
        outline = turned(outline, -1)
        n = len(outline)
        lo, hi = [(x, fy(y0, z), z) for x, z in outline], [(x, fy(y1, z), z) for x, z in outline]
        if side:
            self.add(mat, lo + hi, [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)])
        if top:
            self.poly(top, hi)

    def slab(self, mat, outline, y0, y1, top=None):
        self.prism(mat, outline, y0, y1, top or mat)
        self.poly(mat, [(x, y0, z) for x, z in turned(outline, 1)])

    def plate(self, mat, side_xy, x0, x1):
        """A solid cut from a side profile of (z, y) points, from x0 to x1."""
        side_xy, (x0, x1) = turned(side_xy, 1), sorted((x0, x1))
        n = len(side_xy)
        v = [(x, y, z) for x in (x0, x1) for z, y in side_xy]
        self.add(mat, v, [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))]
                 + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)])

    # --- hull -------------------------------------------------------------------------------------------------
    def hull(self, lines, nz=64, bow=1.7, mats=None, default='hull', transom=True, stern=1.0):
        """Loft a hull through lines that each run from stern to stem.

        lines: [{ 'pts': [(z, y, half breadth), ...], 'n': rows up to the next line, 'sharp': bool }], keel first.
        mats: function (y, z) -> material for a face. Returns the grid of port side points.
        """
        s = np.linspace(0, 1, nz)
        s = s ** stern / (s ** stern + (1 - s ** stern) ** bow) if stern > 1 else 1 - (1 - s) ** bow  # closer stations at the ends
        curves = []
        for l in lines:
            p = np.array(l['pts'], float)
            z = p[0, 0] + s * (p[-1, 0] - p[0, 0])
            curves.append(np.stack([pchip(p[:, 0], p[:, 2])(z), pchip(p[:, 0], p[:, 1])(z), z], 1))
        rows = [curves[0]]
        for seg in self._runs(lines):
            k = np.arange(len(seg), dtype=float)
            stack = np.stack([curves[i] for i in seg])
            for a in range(len(seg) - 1):
                n = lines[seg[a]].get('n', 3)
                for t in np.linspace(0, 1, n + 1)[1:]:
                    q = a + t
                    if len(seg) == 2:
                        rows.append(stack[0] * (1 - t) + stack[1] * t)
                    else:
                        row = np.empty_like(stack[0])
                        for c in range(3):
                            for i in range(nz):
                                row[i, c] = pchip(k, stack[:, i, c])(q)
                        rows.append(row)
        g = np.stack(rows)  # rows, stations, xyz
        self.grid = g
        R, N = g.shape[:2]
        for side in (1, -1):
            byMat = {}
            for r in range(R - 1):
                for i in range(N - 1):
                    f = (r * N + i, r * N + i + 1, (r + 1) * N + i + 1, (r + 1) * N + i)
                    c = (g[r, i] + g[r + 1, i + 1]) / 2
                    byMat.setdefault(mats(c[1], c[2], r) if mats else default, []).append(f[::-1] if side > 0 else f)
            v = g.reshape(-1, 3) * (side, 1, 1)
            for m, f in byMat.items():
                self.add(m, v, f, True)
        if transom:
            for r in range(R - 1):
                a, b = g[r, 0], g[r + 1, 0]
                if abs(a[1] - b[1]) < 1e-4:
                    continue
                m = mats((a[1] + b[1]) / 2, a[2], r) if mats else default
                self.add(m, [a, b, b * (-1, 1, 1), a * (-1, 1, 1)], [(3, 2, 1, 0)])
        return g

    @staticmethod
    def _runs(lines):
        runs, cur = [], [0]
        for i in range(1, len(lines)):
            cur.append(i)
            if lines[i].get('sharp') or i == len(lines) - 1:
                runs.append(cur)
                cur = [i]
        return runs

    # --- things laid on a surface ------------------------------------------------------------------------------
    def freeze(self, *mats):
        """Make the surface that decals are laid on, from everything built so far in these materials."""
        V, F = [], []
        for m in mats or list(self.parts):
            vs, fs, _ = self.parts[m]
            o = len(V)
            V += vs
            F += [tuple(i + o for i in f) for f in fs]
        self.tree = BVHTree.FromPolygons(V, F)

    def on(self, side, z, y, lift, axis='x'):
        """The point on the ship's side (or end, axis 'z' with z read as x) at this height, lifted off the plating."""
        if axis == 'x':
            o, d = Vector((side * 20, y, z)), Vector((-side, 0, 0))
        else:
            o, d = Vector((z, y, side * 60 if self.end is None else self.end)), Vector((0, 0, -side))
        hit, nor, *_ = self.tree.ray_cast(o, d)
        if hit is None:
            return None
        if nor.dot(d) > 0:
            nor = -nor
        return hit + nor * lift

    def patch(self, mat, side, pts, lift=0.02, step=1.0, axis='x', y_off=None):
        """Lay a convex outline of (z, y) points on the side, cut into strips so it follows the plating."""
        zs = [p[0] for p in pts]
        cuts = np.linspace(min(zs), max(zs), max(1, math.ceil((max(zs) - min(zs)) / step)) + 1)
        for a, b in zip(cuts[:-1], cuts[1:]):
            q = clip(clip(pts, lambda p: p[0] - a), lambda p: b - p[0])
            if len(q) < 3:
                continue
            v = [self.on(side, z, y, lift, axis) for z, y in q]
            if any(p is None for p in v):
                continue
            # face outwards
            n = (v[1] - v[0]).cross(v[-1] - v[0])
            for k in range(2, len(v) - 1):
                n += (v[k] - v[0]).cross(v[k + 1] - v[0])
            out = Vector((side, 0, 0)) if axis == 'x' else Vector((0, 0, side))
            self.add(mat, v if n.dot(out) > 0 else v[::-1], [tuple(range(len(v)))])

    def wall(self, mat, zs, y0, y1, h0, h1, t=0.08, cap=None):
        """A thin upright strip of plating on both sides that follows the ship's outline: a bulwark or the side of a house.

        y0, y1 are its lower and upper edges and h0, h1 the half breadths there, each a function of z.
        """
        for side in (1, -1):
            v = [((side * max(0, h0(z)), y0(z), z), (side * max(0, h1(z)), y1(z), z),
                  (side * max(0, h1(z) - t), y1(z), z), (side * max(0, h0(z) - t), y0(z), z)) for z in zs]
            for a, b in zip(v[:-1], v[1:]):
                for k in range(3):
                    f = [a[k], b[k], b[k + 1], a[k + 1]]
                    self.add(cap if cap and k == 1 else mat, f, [(3, 2, 1, 0) if side > 0 else (0, 1, 2, 3)], k != 1)

    def outline(self, mat, side, pts, w=0.05, lift=0.02, step=0.6):
        """The edge of a convex outline as a line w wide: a door shut flush in the plating, or a ring."""
        n = len(pts)
        cz, cy = sum(p[0] for p in pts) / n, sum(p[1] for p in pts) / n
        if n == 4:
            inner = [(p[0] - math.copysign(w, p[0] - cz), p[1] - math.copysign(w, p[1] - cy)) for p in pts]
        else:
            inner = [(p[0] - (p[0] - cz) * w / math.dist(p, (cz, cy)), p[1] - (p[1] - cy) * w / math.dist(p, (cz, cy))) for p in pts]
        for i in range(n):
            j = (i + 1) % n
            self.patch(mat, side, [pts[i], pts[j], inner[j], inner[i]], lift, step)

    def shape(self, mat, side, pts, lift=0.03, size=0.5):
        """Lay any outline of (z, y) points, hollows and all, on the side."""
        flat = [Vector((z, y, 0)) for z, y in pts]
        todo = [[flat[i] for i in t] for t in tessellate_polygon([flat])]
        while todo:
            a, b, c = t = todo.pop()
            e = [(a - b).length, (b - c).length, (c - a).length]
            if max(e) > size:  # halve the longest edge, so the shape follows the plating
                i = e.index(max(e))
                p, q, r = t[i], t[(i + 1) % 3], t[(i + 2) % 3]
                m = (p + q) / 2
                todo += [[p, m, r], [m, q, r]]
                continue
            v = [self.on(side, p.x, p.y, lift) for p in t]
            if None not in v:
                n = (v[1] - v[0]).cross(v[2] - v[0])
                self.add(mat, v if n.x * side > 0 else v[::-1], [(0, 1, 2)])

    def window(self, side, z, y, w, h, r=0.12, frame=0.0, mat='glass', frame_mat='trim', lift=0.02, axis='x', step=9):
        """A window centred at z, y with rounded corners, and a frame round it."""
        if frame and not self.detail:
            self.patch(frame_mat, side, rounded(z, y, w + 2 * frame, h + 2 * frame, r + frame), lift, step, axis)
            lift += 0.012
        self.patch(mat, side, rounded(z, y, w, h, r, 1 if self.detail else 3), lift, step, axis)

    def text(self, mat, words, side, z, y, size, font=FONT_BOLD, lift=0.02, axis='x', slant=0.0, width=1.0, rise=0.0):
        """Lettering on the side, centred at z, y. size is the height of a capital. Reads left to right from outside."""
        cu = bpy.data.curves.new('t', 'FONT')
        cu.body, cu.align_x, cu.resolution_u = words, 'CENTER', 1 if self.detail else 3
        cu.font = bpy.data.fonts.load(font, check_existing=True)
        cu.size = size / 0.729 if 'Liberation' in font else size / 0.7
        ob = bpy.data.objects.new('t', cu)
        bpy.context.collection.objects.link(ob)
        me = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        # seen from port (+x) with the bow to the left, reading runs towards -z; from starboard towards +z
        along = (-1 if side > 0 else 1) if axis == 'x' else (1 if side > 0 else -1)
        vs = []
        for v in me.vertices:
            u, w = (v.co.x + slant * v.co.y) * width, v.co.y - size / 2
            p = self.on(side, z + along * u, y + w + rise * along * u, lift, axis)
            vs.append(p if p is not None else Vector((0, 0, 0)))
        fs = []
        for f in me.polygons:
            f = tuple(f.vertices)
            n = (vs[f[1]] - vs[f[0]]).cross(vs[f[2]] - vs[f[0]])
            out = n.x * side if axis == 'x' else n.z * side
            fs.append(f if out > 0 else f[::-1])
        self.add(mat, vs, fs)
        bpy.data.objects.remove(ob)

    # --- deck fittings -----------------------------------------------------------------------------------------
    def rail(self, pts, h=1.1, bars=3, gap=1.6, mat='rail', w=0.045, close=False, pickets=0):
        """Guard rails along a line of (x, y, z) points at deck level."""
        pts = [Vector(p) for p in pts] + ([Vector(pts[0])] if close else [])
        if self.detail:
            bars, gap, w, pickets = min(bars, 2), gap * 2, w * 1.6, 0
        up = Vector((0, 1, 0))
        for a, b in zip(pts[:-1], pts[1:]):
            L = (b - a).length
            if L < 0.05:
                continue
            for k in range(bars):
                y = h * (k + 1) / bars
                self._bar(mat, a + up * y, b + up * y, w if k == bars - 1 else w * 0.75)
            n = max(1, round(L / gap))
            for i in range(n + (b == pts[-1])):
                p = a.lerp(b, i / n)
                self._bar(mat, p, p + up * h, w)
            if pickets:
                m = int(L / pickets)
                for i in range(1, m):
                    p = a.lerp(b, i / m)
                    self._bar(mat, p + up * 0.08, p + up * h, 0.016)

    def _bar(self, mat, a, b, w):
        """A three sided bar with open ends: the cheapest thing that still reads as a rail."""
        d = (b - a).normalized()
        s = d.cross(Vector((0, 1, 0)) if abs(d.y) < 0.9 else Vector((1, 0, 0))).normalized() * w / 2
        u = s.cross(d).normalized() * w / 2
        o = [s * 1.1 - u * 0.65, u * 1.25, -s * 1.1 - u * 0.65]
        self.add(mat, [a + k for k in o] + [b + k for k in o], [(3, 4, 1, 0), (4, 5, 2, 1), (5, 3, 0, 2)], True)

    def stairs(self, a, b, w, mat='rail', tread='trim', n=9):
        """A ladder of n treads from a (foot) to b (head), w wide across x."""
        a, b = Vector(a), Vector(b)
        for s in (-1, 1):
            o = Vector((s * w / 2, 0, 0))
            self.beam(mat, a + o, b + o, 0.05, 0.22)
            if not self.detail:
                up = Vector((0, 0.95, 0))
                self._bar(mat, a + o + up, b + o + up, 0.045)
                for t in (0.02, 0.5, 0.98):
                    p = a.lerp(b, t) + o
                    self._bar(mat, p, p + up, 0.04)
        if not self.detail:
            for i in range(1, n + 1):
                p = a.lerp(b, i / (n + 1))
                self.box(tread, p.x - w / 2, p.x + w / 2, p.y - 0.02, p.y + 0.02, p.z - 0.12, p.z + 0.12)

    def raft(self, x, y, z, L=1.5, r=0.36, mat='white', along='z', cradle='rail'):
        """An inflatable life raft in its canister."""
        d = Vector((0, 0, L / 2)) if along == 'z' else Vector((L / 2, 0, 0))
        c = Vector((x, y + r + 0.12, z))
        self.tube(mat, c - d, c + d, r, n=8 if self.detail else 14)
        if not self.detail:
            for t in (-0.55, 0, 0.55):
                self.tube(cradle, c + d * t - d * 0.03, c + d * t + d * 0.03, r + 0.015, n=14, caps=False)
            for t in (-0.6, 0.6):
                p = c + d * t
                self.box(cradle, p.x - 0.3, p.x + 0.3, y, y + 0.2, p.z - 0.04, p.z + 0.04)

    def bench(self, x0, x1, y, z, mat='seat', back=1):
        """A slatted deck bench across the ship, its back towards -z when back is 1."""
        self.box(mat, x0, x1, y + 0.40, y + 0.45, z - 0.2, z + 0.2)
        self.box(mat, x0, x1, y + 0.52, y + 0.86, z - back * 0.24, z - back * 0.2)
        if not self.detail:
            for x in np.linspace(x0 + 0.15, x1 - 0.15, max(2, round((x1 - x0) / 1.2) + 1)):
                self.box(mat, x - 0.03, x + 0.03, y, y + 0.42, z - 0.18, z + 0.18)

    def slatted(self, a, b, y, face, wood='slat', iron='rail'):
        """A deck bench of dark slats on white iron frames, from (x, z) to (x, z); face is the (x, z) way it looks."""
        a, b, f = Vector((a[0], 0, a[1])), Vector((b[0], 0, b[1])), Vector((face[0], 0, face[1])).normalized()
        up = Vector((0, 1, 0))
        slat = lambda out, h, w, t: self.beam(wood, a + f * out + up * (y + h), b + f * out + up * (y + h), w, t)
        if self.detail:
            slat(0, 0.44, 0.42, 0.04)
            slat(-0.24, 0.72, 0.04, 0.3)
            return
        for i in range(5):
            slat(-0.17 + i * 0.09, 0.44 + 0.006 * abs(i - 2), 0.07, 0.03)
        for i in range(3):
            slat(-0.225 - i * 0.022, 0.6 + i * 0.12, 0.028, 0.085)
        n = max(2, round((b - a).length / 1.3) + 1)
        for i in range(n):
            p = a.lerp(b, (0.12 + (n - 1.24) * i / (n - 1)) / (n - 1)) + up * y
            q = lambda out, h: p + f * out + up * h
            for u, v in ((q(0.17, 0), q(0.13, 0.41)), (q(-0.2, 0), q(-0.16, 0.41)), (q(-0.2, 0.41), q(0.2, 0.41)), (q(-0.19, 0.41), q(-0.285, 0.9))):
                self.beam(iron, u, v, 0.045)

    def bitts(self, x, y, z, along='z', mat='black', s=1.0):
        d = (0, 0.32 * s) if along == 'z' else (0.32 * s, 0)
        self.box(mat, x - 0.18 * s - d[0], x + 0.18 * s + d[0], y, y + 0.07, z - 0.18 * s - d[1], z + 0.18 * s + d[1])
        for k in (-1, 1):
            p = (x + k * d[0], y, z + k * d[1])
            self.tube(mat, p, (p[0], y + 0.55 * s, p[2]), 0.12 * s, n=8)

    def vent(self, x, y, z, h=1.0, r=0.12, mat='white', face=1):
        """A gooseneck ventilator."""
        self.tube(mat, (x, y, z), (x, y + h, z), r, n=8)
        self.tube(mat, (x, y + h - r, z), (x, y + h - r, z + face * r * 3), r * 1.05, n=8)

    # --- finishing --------------------------------------------------------------------------------------------
    def meshes(self, ao=True, samples=24):
        """Turn what was built into Blender objects, with soft shade in the corners as vertex colour."""
        objs = []
        for mat, (vs, fs, sm) in self.parts.items():
            me = bpy.data.meshes.new(f'{self.name}_{mat}')
            # Blender is z up and faces -y: game (x, y, z) is Blender (x, -z, y)
            me.from_pydata([(x, -z, y) for x, y, z in vs], [], fs)
            me.polygons.foreach_set('use_smooth', sm)
            rgb, rough, metal, two = self.mats[mat]
            m = bpy.data.materials.new(mat)
            m.use_nodes = True
            b = m.node_tree.nodes['Principled BSDF']
            b.inputs['Base Color'].default_value = (*srgb(rgb), 1)
            b.inputs['Roughness'].default_value = rough
            b.inputs['Metallic'].default_value = metal
            m.use_backface_culling = not two
            me.materials.append(m)
            ob = bpy.data.objects.new(f'{self.name}_{mat}', me)
            bpy.context.collection.objects.link(ob)
            weld(me)
            if mat in self.skins:
                uv = me.uv_layers.new(name='wear')
                for p in me.polygons:
                    n = p.normal
                    for li in p.loop_indices:
                        c = me.vertices[me.loops[li].vertex_index].co
                        uv.data[li].uv = self.skins[mat]((c.x, c.z, -c.y), (n.x, n.z, -n.y), (p.center.x, p.center.z, -p.center.y))
            me.set_sharp_from_angle(angle=math.radians(32))
            objs.append(ob)
        if ao:
            self._shade(objs, samples)
        return objs

    def _shade(self, objs, samples, reach=3.0):
        """Ambient occlusion by casting rays from each corner, stored as vertex colour."""
        V, F = [], []
        for ob in objs:
            if FLAT.match(ob.data.materials[0].name):
                continue  # laid on the plating: it would black out the plate's corners just behind it
            o = len(V)
            V += [v.co.copy() for v in ob.data.vertices]
            F += [tuple(i + o for i in p.vertices) for p in ob.data.polygons]
        tree = BVHTree.FromPolygons(V, F)
        rng = np.random.default_rng(3)
        d = rng.normal(size=(samples, 3))
        d = [Vector(v / np.linalg.norm(v)) for v in d]
        for ob in objs:
            me = ob.data
            col = me.color_attributes.new('Color', 'BYTE_COLOR', 'CORNER')
            seen, out = {}, np.ones(len(me.loops) * 4, np.float32)
            for p in me.polygons:
                n = p.normal
                for li in p.loop_indices:
                    vi = me.loops[li].vertex_index
                    key = (vi, round(n.x, 1), round(n.y, 1), round(n.z, 1))
                    if key not in seen:
                        # start a little inside the face, so an edge shared with a wall is not judged from inside it
                        o = me.vertices[vi].co.lerp(p.center, min(0.3, 0.15 / max(0.15, (p.center - me.vertices[vi].co).length))) + n * 0.03
                        open_, tot = 0.0, 0.0
                        for v in d:
                            w = v.dot(n)
                            if w < 0:
                                v, w = -v, -w
                            tot += w
                            hit = tree.ray_cast(o, v, reach)
                            open_ += w if hit[0] is None else w * min(1, hit[3] / reach) ** 0.8
                        seen[key] = 0.35 + 0.65 * open_ / tot
                    out[li * 4:li * 4 + 3] = seen[key]
            col.data.foreach_set('color', out)

    def tris(self):
        return sum(len(f) - 2 for _, fs, _ in self.parts.values() for f in fs)


def export(path, objs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_yup=True, export_apply=True,
                              export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_texcoords=any(o.data.uv_layers for o in objs), export_animations=False)


def weld(me, dist=1e-4):
    import bmesh
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=dist)
    bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=dist)
    bm.to_mesh(me)
    bm.free()


def srgb(h):
    c = [int(h.lstrip('#')[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]


def clip(pts, f):
    out = []
    for i, p in enumerate(pts):
        q = pts[(i + 1) % len(pts)]
        a, b = f(p), f(q)
        if a >= -1e-9:
            out.append(p)
        if (a > 1e-9 and b < -1e-9) or (a < -1e-9 and b > 1e-9):
            t = a / (a - b)
            out.append((p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])))
    return out


def rounded(z, y, w, h, r, n=3):
    r = min(r, w / 2, h / 2)
    out = []
    for cz, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n)
            out.append((z + cz + r * math.cos(a), y + cy + r * math.sin(a)))
    return out


def circle(z, y, r, n=12):
    return [(z + r * math.cos(2 * math.pi * i / n), y + r * math.sin(2 * math.pi * i / n)) for i in range(n)]


def turned(pts, way):
    """The outline running anticlockwise (way 1) or clockwise (-1) in its own two axes."""
    a = sum(p[0] * q[1] - q[0] * p[1] for p, q in zip(pts, list(pts[1:]) + [pts[0]]))
    return list(pts) if a * way > 0 else list(pts)[::-1]


def rounder(pts, n=4, corner=50):
    """Round an outline's gentle bends (a curve through its points), leaving corners sharper than `corner` degrees alone."""
    m, out = len(pts), []
    P = [Vector(p) for p in pts]
    sharp = [math.degrees((P[i] - P[i - 1]).angle(P[(i + 1) % m] - P[i])) > corner for i in range(m)]
    for i in range(m):
        a, b = P[i], P[(i + 1) % m]
        ta = (b - a) if sharp[i] else (b - P[i - 1]) / 2
        tb = (b - a) if sharp[(i + 1) % m] else (P[(i + 2) % m] - a) / 2
        for t in (j / n for j in range(n)):
            out.append(tuple((2 * t**3 - 3 * t**2 + 1) * a + (t**3 - 2 * t**2 + t) * ta + (3 * t**2 - 2 * t**3) * b + (t**3 - t**2) * tb))
    return out
