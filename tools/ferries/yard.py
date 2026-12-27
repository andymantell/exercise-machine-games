"""The boatyard: parts that every Scilly launch is built from, in Blender's Python (bpy, from pip).

Boat coordinates throughout: x to port, y up from the waterline, z forward from amidships, in metres. They are turned
into Blender's axes only when the mesh is made, so the exported glTF has its bow towards +Z and port at +X, as
docs/conventions.md asks. `s` runs along the hull, 0 at the transom and 1 at the stem.
"""
import math
from bisect import bisect_right
import bpy
from mathutils import Vector
from mathutils.geometry import tessellate_polygon

lerp = lambda a, b, t: a + (b - a) * t
V = lambda *a: Vector(a)


def curve(points):
    """Smooth curve through (s, value) points that never overshoots them (monotone cubic, Fritsch and Carlson)."""
    if not isinstance(points, (list, tuple)):
        return lambda s: points
    xs, ys = [p[0] for p in points], [p[1] for p in points]
    n = len(xs)
    d = [(ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]) for i in range(n - 1)]
    m = [d[0]] + [0 if d[i - 1] * d[i] <= 0 else 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]) for i in range(1, n - 1)] + [d[-1]]

    def f(s):
        i = min(max(bisect_right(xs, s) - 1, 0), n - 2)
        h = xs[i + 1] - xs[i]
        t = min(max((s - xs[i]) / h, 0), 1)
        return ((1 + 2 * t) * (1 - t) ** 2 * ys[i] + t * (1 - t) ** 2 * h * m[i]
                + t * t * (3 - 2 * t) * ys[i + 1] + t * t * (t - 1) * h * m[i + 1])
    return f


def srgb(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]


class Mesh:
    """Collects faces by material. A material called '#rrggbb' is a small fitting: all of those share one material and
    carry their colour in the vertices, which keeps the draw calls down. Named materials can be repainted by a livery."""

    def __init__(self):
        self.v, self.f, self.m, self.smooth = [], [], [], []

    def add(self, verts, faces, mat, smooth=False):
        k = len(self.v)
        self.v += [Vector(p) for p in verts]
        for q in faces:
            self.f.append([k + i for i in q]); self.m.append(mat); self.smooth.append(smooth)

    def grid(self, rows, mat, facing=None, smooth=True, closed=False):
        """A surface through rows of points. `facing` says which way is outside at a point, so it is lit from there."""
        n = len(rows[0])
        verts = [p for r in rows for p in r]
        faces = []
        for i in range(len(rows) - 1):
            for j in range(n if closed else n - 1):
                a, b = i * n + j, i * n + (j + 1) % n
                faces.append([a, b, b + n, a + n])
        if facing:
            tot = 0
            for q in faces:
                a, b, c, d = [Vector(verts[i]) for i in q]
                nrm = (c - a).cross(d - b)
                tot += nrm.dot(Vector(facing((a + b + c + d) / 4)))
            if tot < 0:
                faces = [q[::-1] for q in faces]
        self.add(verts, faces, mat, smooth)

    def poly(self, loops, mat, facing=None):
        """A flat polygon with holes: loops[0] is the outline, the rest are holes."""
        verts = [Vector(p) for l in loops for p in l]
        tris = tessellate_polygon([[Vector(p) for p in l] for l in loops])
        faces = [list(t) for t in tris]
        out = []
        for q in faces:
            a, b, c = [verts[i] for i in q]
            nrm = (b - a).cross(c - a)
            if nrm.length < 1e-9: continue
            out.append(q[::-1] if facing is not None and nrm.dot(Vector(facing)) < 0 else q)
        self.add(verts, out, mat)

    def box(self, c, size, mat, turn=0, tilt=0, bevel=0.0):
        """A box about c, turned about y and then tilted about its own x."""
        x, y, z = [q / 2 for q in size]
        ct, st, cp, sp = math.cos(turn), math.sin(turn), math.cos(tilt), math.sin(tilt)

        def P(a, b, d):
            b, d = b * cp - d * sp, b * sp + d * cp
            return V(c[0] + a * ct + d * st, c[1] + b, c[2] - a * st + d * ct)
        b = min(bevel, x * 0.9, z * 0.9, y * 0.9)
        ring = lambda i, yy: [P(-x + i, yy, -z + i), P(x - i, yy, -z + i), P(x - i, yy, z - i), P(-x + i, yy, z - i)]
        rows = [ring(0, -y), ring(0, y - b)] + ([ring(b, y)] if b else [])
        if not b: rows = [ring(0, -y), ring(0, y)]
        verts = [p for r in rows for p in r]
        faces = [[3, 2, 1, 0][::-1]] + [[4 * (len(rows) - 1) + i for i in (3, 2, 1, 0)]]
        for r in range(len(rows) - 1):
            for i in range(4):
                a, d = r * 4 + i, r * 4 + (i + 1) % 4
                faces.append([a, a + 4, d + 4, d])
        self.add(verts, faces, mat)

    def tube(self, path, r, mat, n=8, caps=True, smooth=True, closed=False):
        """A round bar along a path. r may be a list, one radius to each point."""
        path = [Vector(p) for p in path]
        rows, up = [], None
        N = len(path)
        for i, p in enumerate(path):
            t = (path[(i + 1) % N] - path[i - 1]) if closed else (path[min(i + 1, N - 1)] - path[max(i - 1, 0)])
            t.normalize()
            if up is None: up = V(0, 1, 0) if abs(t.y) < 0.9 else V(1, 0, 0)
            a = t.cross(up).normalized(); up = a.cross(t).normalized()
            rr = r[i] if isinstance(r, (list, tuple)) else r
            rows.append([p + (a * math.cos(k * 2 * math.pi / n) + up * math.sin(k * 2 * math.pi / n)) * rr for k in range(n)])
        if closed: rows.append(rows[0])
        mid = path
        verts = [q for r_ in rows for q in r_]
        faces = [[i * n + j, i * n + n + j, i * n + n + (j + 1) % n, i * n + (j + 1) % n] for i in range(len(rows) - 1) for j in range(n)]
        self.add(verts, [q[::-1] for q in faces], mat, smooth)
        if caps and not closed:
            self.add(rows[0], [list(range(n))[::-1]], mat); self.add(rows[-1], [list(range(n))], mat)

    def sweep(self, sections, mat, smooth=False, caps=True):
        """A bar whose cross section is given at each station as a closed ring of points, clockwise seen from ahead."""
        cen = [sum(r, V(0, 0, 0)) / len(r) for r in sections]
        n = len(sections[0])
        verts = [p for r in sections for p in r]
        faces = [[i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j] for i in range(len(sections) - 1) for j in range(n)]
        tot = 0
        for k, q in enumerate(faces):
            a, b, c, d = [Vector(verts[i]) for i in q]
            i = k // n
            tot += (c - a).cross(d - b).dot((a + b + c + d) / 4 - (cen[i] + cen[i + 1]) / 2)
        if tot < 0: faces = [q[::-1] for q in faces]
        self.add(verts, faces, mat, smooth)
        if caps:
            for r, o in ((sections[0], cen[0] - cen[1]), (sections[-1], cen[-1] - cen[-2])):
                nrm = (Vector(r[1]) - Vector(r[0])).cross(Vector(r[2]) - Vector(r[1]))
                q = list(range(n))
                self.add(r, [q if nrm.dot(o) > 0 else q[::-1]], mat)

    def ball(self, c, r, mat, squash=1, n=12, m=8):
        rows = [[V(c[0] + r * math.sin(a) * math.cos(b), c[1] + r * squash * math.cos(a), c[2] + r * math.sin(a) * math.sin(b))
                 for b in [k * 2 * math.pi / n for k in range(n)]] for a in [math.pi * i / m for i in range(m + 1)]]
        c = Vector(c)
        self.grid(rows, mat, lambda p: p - c, True, True)


class Hull:
    """A round-bilge hull. The tables (points along s) are:
    sheer   height of the gunwale            strake  height of the line under the top strake
    deck    half breadth at the gunwale      bilge   half breadth of the bilge control point
    by      its height                       bottom  underside of the body, above the keel
    rise    how far the garboard lifts       flat    how much of the breadth is flat floor
    """
    FORM = dict(  # an open launch, as fractions of the half beam and of the draught of the body
        deck=[(0, .80), (.12, .90), (.3, .985), (.48, 1), (.65, .955), (.8, .78), (.9, .52), (.96, .27), (1, .03)],
        bilge=[(0, .70), (.12, .82), (.3, .93), (.48, .95), (.65, .83), (.8, .54), (.9, .28), (.96, .13), (1, .03)],
        bottom=[(0, .12), (.15, .62), (.3, .92), (.5, 1), (.7, 1), (.9, .98), (1, .92)],
        by=[(0, .22), (.15, .05), (.3, -.04), (.5, -.05), (.7, .06), (.85, .28), (1, .5)],
        rise=[(0, .05), (.3, .05), (.5, .07), (.7, .16), (.85, .30), (1, .36)],
        flat=[(0, .80), (.3, .86), (.5, .88), (.7, .72), (.85, .52), (1, .5)])

    def __init__(self, length, beam, body, sheer, strake=None, rake=.15, foot=.5, transom=.25, form=None, stem=.045):
        self.L, self.B = length, beam
        F = {**self.FORM, **(form or {})}
        h = beam / 2
        sc = lambda t, k: curve([(a, b * k) for a, b in t])
        self.deck, self.bilge = sc(F['deck'], h), sc(F['bilge'], h)
        self.bottom = sc(F['bottom'], -body)
        self.by, self.rise, self.flat = curve(F['by']), curve(F['rise']), curve(F['flat'])
        self.sheer = curve(sheer)
        self.strake = curve(strake) if strake else (lambda s: self.sheer(s) - .16)
        self.rake, self.foot, self.trake, self.stem = rake, foot, transom, stem

    def z(self, s, y):
        top, bot = self.sheer(1), self.bottom(1)
        h = min(max((y - bot) / (top - bot), 0), 1)
        fore = self.L / 2 - self.rake * (1 - h) ** 1.2
        if h < .4: fore -= self.foot * (1 - math.sqrt(max(0, 1 - ((.4 - h) / .4) ** 2)))
        aft = -self.L / 2 + self.trake * (1 - min(max(y / self.sheer(0), -.4), 1.1))
        return lerp(aft, fore, s)

    def half(self, s):
        """The section at s as a dense list of (x, y), keel to gunwale."""
        kx = self.stem
        b, g, yb, ys = max(self.bilge(s), kx), max(self.deck(s), kx), self.bottom(s), self.sheer(s)
        p = [(kx, yb), (max(kx, b * self.flat(s)), yb + self.rise(s)), (b * 1.03, self.by(s)), (g, ys)]
        out = []
        for i in range(49):
            t = i / 48
            w = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3]
            out.append((sum(a * q[0] for a, q in zip(w, p)), sum(a * q[1] for a, q in zip(w, p))))
        return out

    def x(self, s, y):
        h = self.half(s)
        for (x0, y0), (x1, y1) in zip(h, h[1:]):
            if y <= y1: return lerp(x0, x1, min(max((y - y0) / max(y1 - y0, 1e-6), 0), 1))
        return h[-1][0]

    def at(self, s, y, side=1, out=0.0):
        """The point of the skin at s and height y, pushed out along its normal."""
        p = V(self.x(s, y), y, self.z(s, y))
        if out:
            e = 1e-3
            a = V(self.x(min(s + e, 1), y), y, self.z(min(s + e, 1), y)) - V(self.x(max(s - e, 0), y), y, self.z(max(s - e, 0), y))
            b = V(self.x(s, y + e), y + e, self.z(s, y + e)) - V(self.x(s, y - e), y - e, self.z(s, y - e))
            n = b.cross(a) if b.cross(a).x > 0 else a.cross(b)
            p += n.normalized() * out
        return V(p.x * side, p.y, p.z)

    def s_of(self, z, y=None):
        lo, hi = 0, 1
        for _ in range(30):
            m = (lo + hi) / 2
            if self.z(m, self.sheer(m) if y is None else y) < z: lo = m
            else: hi = m
        return (lo + hi) / 2

    def skin(self, M, boot=.12, bands=None, n=44):
        """The outside. Paint changes exactly on its lines: bottom, boot top, topsides, top strake."""
        S = [(i / n) for i in range(n + 1)]
        S = [s + .035 * math.sin(2 * math.pi * s) * -.6 for s in S]
        bt = boot if callable(boot) else (lambda s: boot + .05 * s ** 4)
        lines = [('antifoul', lambda s: self.bottom(s), lambda s: max(.0, self.bottom(s) + .01), 7),
                 ('boot', lambda s: max(.0, self.bottom(s) + .01), bt, 1),
                 ('hull', bt, lambda s: min(self.strake(s), self.sheer(s) - .012), 6),
                 ('topstrake', lambda s: min(self.strake(s), self.sheer(s) - .012), self.sheer, 2)]
        for mat, lo, hi, k in lines:
            for side in (1, -1):
                rows = []
                for s in S:
                    a, b = lo(s), max(hi(s), lo(s) + .004)
                    if mat == 'antifoul':  # follow the turn of the bilge, not equal steps of height
                        h = [q for q in self.half(s) if q[1] < b] + [(self.x(s, b), b)]
                        d = [0]
                        for q0, q1 in zip(h, h[1:]): d.append(d[-1] + math.dist(q0, q1))
                        row = []
                        for j in range(k + 1):
                            t = d[-1] * j / k
                            i = min(bisect_right(d, t), len(d) - 1)
                            f = (t - d[i - 1]) / max(d[i] - d[i - 1], 1e-9)
                            x, y = lerp(h[i - 1][0], h[i][0], f), lerp(h[i - 1][1], h[i][1], f)
                            row.append(V(side * x, y, self.z(s, y)))
                    else:
                        row = [self.at(s, lerp(a, b, j / k), side) for j in range(k + 1)]
                    rows.append(row)
                M.grid(rows, mat, lambda p, side=side: V(side, -.15, 0))
            # The transom, in the same bands
            a, b = lo(0), max(hi(0), lo(0) + .004)
            rows = [[self.at(0, lerp(a, b, j / k), 1).lerp(self.at(0, lerp(a, b, j / k), -1), i / 6) for i in range(7)] for j in range(k + 1)]
            M.grid(rows, 'transom' if mat == 'hull' and self.wood_transom else mat, lambda p: V(0, 0, -1), False)
        # Keel and stem
        ks, D = [i / 16 for i in range(17)], self.keel
        w = self.stem
        sec = []
        for s in ks:
            s = .08 + .92 * s
            yb = self.bottom(s) + .04
            yk = -D * (1 - max(0, (s - .8) / .2) ** 2 * .25) if s < .999 else self.bottom(1) - .02
            z = self.z(s, self.bottom(s))
            sec.append([V(w, yb, z), V(w * .8, min(yk, yb - .02), z), V(-w * .8, min(yk, yb - .02), z), V(-w, yb, z)])
        M.sweep(sec, 'antifoul')
        top = self.sheer(1) + self.stemhead
        ys = [self.bottom(1) + (top - self.bottom(1)) * i / 14 for i in range(15)]
        sec = [[V(w, y, self.z(1, y) - .06), V(w * .7, y, self.z(1, y) + .05), V(-w * .7, y, self.z(1, y) + .05), V(-w, y, self.z(1, y) - .06)] for y in ys]
        M.sweep([r for r, y in zip(sec, ys) if y <= .1] or sec[:2], 'antifoul')
        M.sweep([r for r, y in zip(sec, ys) if y > -.05], 'stem')

    wood_transom, keel, stemhead = False, .8, .08

    def inside(self, M, s0, s1, sole, mat='inside', th=.07, planks=0, ribs=0, n=26):
        """The inside of the topsides between two bulkheads, down to the sole. `planks` lays that many strips of
        ceiling with gaps; `ribs` stands frames that far apart."""
        S = [lerp(s0, s1, i / n) for i in range(n + 1)]
        top = lambda s: self.sheer(s) - .03
        P = lambda s, y, side, t=th: V(side * max(.02, self.x(s, y) - t), y, self.z(s, y))
        for side in (1, -1):
            M.grid([[P(s, lerp(sole, top(s), j / 4), side) for j in range(5)] for s in S], mat if not planks else 'gap', lambda p, k=side: V(-k, 0, 0))
            for k in range(planks):
                a, b = (k + .06) / planks, (k + .94) / planks
                M.grid([[P(s, lerp(sole, top(s), q), side, th + .02) for q in (a, b)] for s in S], mat, lambda p, k=side: V(-k, 0, 0))
            if ribs:
                z = self.z(s0, .5) + .3
                while z < self.z(s1, .5) - .1:
                    s = self.s_of(z, .5)
                    d = .022
                    ys = [lerp(sole, top(s), j / 4) for j in range(5)]
                    M.sweep([[P(s, y, side, th - .01) + V(0, 0, -d), P(s, y, side, th + .035) + V(0, 0, -d),
                              P(s, y, side, th + .035) + V(0, 0, d), P(s, y, side, th - .01) + V(0, 0, d)] for y in ys], mat)
                    z += ribs

    def floor(self, M, s0, s1, y, mat, inset=.07, n=18, camber=0, drop=None):
        """A deck or sole at height y, or `drop` below the gunwale."""
        rows = []
        for i in range(n + 1):
            s = lerp(s0, s1, i / n)
            yy = self.sheer(s) - drop if drop is not None else y
            w = max(self.x(s, yy) - inset, .01)
            z = self.z(s, yy)
            rows.append([V(w * u, yy + camber * (1 - u * u), z) for u in (-1, -.66, -.33, 0, .33, .66, 1)])
        M.grid(rows, mat, lambda p: V(0, 1, 0))

    def bulkhead(self, M, s, y0, y1, mat, face, inset=.07, holes=()):
        n = 8
        side = [V(max(self.x(s, lerp(y0, y1, i / n)) - inset, .02), lerp(y0, y1, i / n), 0) for i in range(n + 1)]
        z = self.z(s, (y0 + y1) / 2)
        loop = [V(p.x, p.y, z) for p in side] + [V(-p.x, p.y, z) for p in side[::-1]]
        M.poly([loop, *[[V(a, b, z) for a, b in h] for h in holes]], mat, V(0, 0, face))

    def bar(self, M, mat, h=None, s0=0, s1=1, size=(.05, .06), out=0.0, inner=0.0, n=60, round_=False, transom=False):
        """A moulding round the outside at height h(s): rubbing strakes, and the capping of the gunwale (inner > 0
        carries it in over the frames)."""
        h = h or self.sheer
        t, w = size
        S = [lerp(s0, s1, i / n) for i in range(n + 1)]
        for side in (1, -1):
            sec = []
            for s in S:
                y = h(s)
                p = self.at(s, min(y, self.sheer(s)), 1)
                e = self.at(s, min(y, self.sheer(s)), 1, .1) - p
                e.y = 0
                e = e.normalized() if e.length > 1e-6 else V(1, 0, 0)
                a, b = p + e * (t + out), p - e * (inner if inner else .01)
                b.x = max(b.x, .0); a.x = max(a.x, .0)
                if round_:
                    r = [b + V(0, -w / 2, 0), p + e * t * .75 + V(0, -w * .42, 0), a, p + e * t * .75 + V(0, w * .42, 0), b + V(0, w / 2, 0)]
                else:
                    r = [b + V(0, -w / 2, 0), a + V(0, -w / 2, 0), a + V(0, w * .3, 0), a - e * .012 + V(0, w / 2, 0), b + V(0, w / 2, 0)]
                sec.append([V(q.x * side, q.y, q.z) for q in r])
            M.sweep(sec, mat, smooth=round_)
        if transom:
            p, q = self.at(0, h(0), 1), self.at(0, h(0), -1)
            M.box((0, h(0), p.z + (inner - t) / 2), (abs(p.x - q.x) + 2 * t, w, inner + t), mat)

    def text(self, M, words, s, y, size, mat, font, side=1, spacing=1.0, follow=None, shear=0.0):
        """Letters laid on the skin. s and y are the middle of the word; `follow` keeps them parallel to a line."""
        shape = letters(words, font, size, spacing, shear)
        w = max(p[0] for p in shape[0]) - min(p[0] for p in shape[0])
        x0 = min(p[0] for p in shape[0]) + w / 2
        z0 = self.z(s, y)
        verts = []
        for u, v in shape[0]:
            z = z0 + (x0 - u) * side * (1 if side == 1 else 1)
            z = z0 - (u - x0) * side
            ss = self.s_of(z, y)
            yy = y + v - size * .35 + ((follow(ss) - follow(s)) if follow else 0)
            verts.append(self.at(self.s_of(z, yy), yy, side, .006))
        faces = [q if side == 1 else q for q in shape[1]]
        fix = []
        for q in faces:
            a, b, c = verts[q[0]], verts[q[1]], verts[q[2]]
            fix.append(q if (b - a).cross(c - a).x * side > 0 else q[::-1])
        M.add(verts, fix, mat)


_letters = {}


def letters(words, font, size, spacing=1.0, shear=0.0):
    """A word as flat triangles: ([(x, y)], [faces])."""
    key = (words, font, size, spacing, shear)
    if key not in _letters:
        c = bpy.data.curves.new('t', 'FONT')
        c.body, c.size, c.space_character, c.shear = words, size, spacing, shear
        c.font = bpy.data.fonts.load(font, check_existing=True)
        c.resolution_u = 2
        o = bpy.data.objects.new('t', c)
        bpy.context.scene.collection.objects.link(o)
        bpy.context.view_layer.update()
        m = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        _letters[key] = ([(v.co.x, v.co.y) for v in m.vertices], [list(p.vertices) for p in m.polygons])
        bpy.data.objects.remove(o)
    return _letters[key]


def flat_text(M, words, size, mat, font, origin, right, up, spacing=1.0, shear=0.0):
    """A word on a flat board: centred on origin, reading along `right`."""
    vs, fs = letters(words, font, size, spacing, shear)
    x0 = (max(p[0] for p in vs) + min(p[0] for p in vs)) / 2
    r, u, o = Vector(right).normalized(), Vector(up).normalized(), Vector(origin)
    n = r.cross(u)
    verts = [o + r * (a - x0) + u * (b - size * .35) + n * .006 for a, b in vs]
    M.add(verts, [q if (verts[q[1]] - verts[q[0]]).cross(verts[q[2]] - verts[q[0]]).dot(n) > 0 else q[::-1] for q in fs], mat)


# Houses -------------------------------------------------------------------------------------------------------------

def rounded(points, r, n=3):
    """A polygon in (u, v) metres with its corners rounded."""
    out = []
    N = len(points)
    for i in range(N):
        a, p, b = [Vector(q) for q in (points[i - 1], points[i], points[(i + 1) % N])]
        da, db = (a - p), (b - p)
        k = min(r, da.length * .45, db.length * .45)
        if k < 1e-3: out.append(tuple(p)); continue
        p0, p1 = p + da.normalized() * k, p + db.normalized() * k
        for j in range(n + 1):
            t = j / n
            q = p0 * (1 - t) ** 2 + p * 2 * t * (1 - t) + p1 * t * t
            out.append(tuple(q))
    return out


def wall(M, quad, windows, mat='cabin', inner=None, th=.045, trim=None, glass='glass', outline=None, r=.06):
    """One wall of a house. quad: four corners seen from outside, bottom left, bottom right, top right, top left.
    windows: polygons in metres from the bottom left, u along and v up; ('open', polygon) leaves one unglazed."""
    a, b, c, d = [Vector(p) for p in quad]
    w = ((b - a).length + (c - d).length) / 2
    h = ((d - a).length + (c - b).length) / 2
    P = lambda u, v: a.lerp(b, u / w).lerp(d.lerp(c, u / w), v / h)
    n = (b - a).cross(d - a).normalized()
    outer = outline or [(0, 0), (w, 0), (w, h), (0, h)]
    holes, glazed = [], []
    for q in windows:
        op = q[0] == 'open'
        poly = rounded(q[1] if op else q, r)
        holes.append(poly); glazed.append(not op)
    M.poly([[P(*p) for p in outer]] + [[P(*p) for p in q] for q in holes], mat, n)
    M.poly([[P(*p) - n * th for p in outer]] + [[P(*p) - n * th for p in q] for q in holes], inner or mat, -n)
    M.grid([[P(*p), P(*p) - n * th] for p in outer + outer[:1]], mat, None, False)
    k = len(M.f)
    for poly, g in zip(holes, glazed):
        cen = sum((P(*p) for p in poly), V(0, 0, 0)) / len(poly)
        M.grid([[P(*p) - n * .001, P(*p) - n * th] for p in poly + poly[:1]], trim or mat, lambda p, c=cen: c - p, False)
        if trim:
            mid = Vector((sum(p[0] for p in poly) / len(poly), sum(p[1] for p in poly) / len(poly)))
            big = [tuple(Vector(p) + (Vector(p) - mid).normalized() * .035) for p in poly]
            M.grid([[P(*p) + n * .012, P(*q) + n * .012] for p, q in zip(poly + poly[:1], big + big[:1])], trim, lambda p: n, False)
            M.grid([[P(*q) + n * .012, P(*q)] for q in big + big[:1]], trim, lambda p, c=cen: p - c, False)
        if g: M.poly([[P(*p) - n * th * .5 for p in poly]], glass, n)
    return P, n, w, h


def rect(u0, v0, u1, v1): return [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]


def slab(M, outline, y0, y1, mat, edge=None, camber=0.0, under=None):
    """A flat roof over an outline of (x, z) points given anticlockwise from above, with its middle lifted."""
    cen = V(sum(p[0] for p in outline) / len(outline), 0, sum(p[1] for p in outline) / len(outline))
    half = max(abs(p[0]) for p in outline)
    top = lambda x: y1 + camber * (1 - (x / half) ** 2)
    n = len(outline)
    ring = [V(x, y1, z) for x, z in outline]
    inner = [cen + (V(x, 0, z) - cen) * .5 for x, z in outline]
    inner = [V(p.x, top(p.x), p.z) for p in inner]
    M.grid([ring + ring[:1], inner + inner[:1]], mat, lambda p: V(0, 1, 0))
    M.poly([inner], mat, V(0, 1, 0))
    M.poly([[V(x, y0, z) for x, z in outline]], under or mat, V(0, -1, 0))
    M.grid([[V(x, y0, z), V(x, y1, z)] for x, z in outline + outline[:1]], edge or mat, lambda p: p - cen, False)


def grow(outline, d):
    """Push a convex (x, z) outline out by d."""
    cx, cz = sum(p[0] for p in outline) / len(outline), sum(p[1] for p in outline) / len(outline)
    return [(x + math.copysign(d, x - cx) if abs(x - cx) > .05 else x, z + math.copysign(d, z - cz)) for x, z in outline]


# Fittings -----------------------------------------------------------------------------------------------------------
WHITE, BLACK, STEEL, RUBBER, ROPE = '#f1efe8', '#17191b', '#a9afb3', '#26282a', '#b8a67e'


def post(M, p, h, r, mat, square=True, cap=None):
    x, y, z = p
    if square: M.box((x, y + h / 2, z), (r * 2, h, r * 2), mat, bevel=.015)
    else: M.tube([(x, y, z), (x, y + h, z)], r, mat)
    if cap: M.box((x, y + h, z), (r * 2.3, .03, r * 2.3), cap, bevel=.01)


def lifebuoy(M, c, axis='y', r=.29, tilt=0, base='#e8743a', band=WHITE):
    n, m, rt = 20, 7, .055
    rows, cols = [], []
    for i in range(n + 1):
        a = 2 * math.pi * i / n
        row = []
        for j in range(m):
            b = 2 * math.pi * j / m
            q = V((r + rt * math.cos(b)) * math.cos(a), rt * math.sin(b), (r + rt * math.cos(b)) * math.sin(a))
            if axis == 'x': q = V(q.y, q.x, q.z)
            if axis == 'z': q = V(q.x, q.z, q.y)
            row.append(q + Vector(c))
        rows.append(row)
    for i in range(n):
        cen = lambda p, a=2 * math.pi * (i + .5) / n: p - (Vector(c) + (V(r * math.cos(a), 0, r * math.sin(a)) if axis == 'y' else V(0, r * math.cos(a), r * math.sin(a)) if axis == 'x' else V(r * math.cos(a), r * math.sin(a), 0)))
        M.grid(rows[i:i + 2], band if i % 5 == 0 else base, cen, True, True)


def liferaft(M, c, length=1.25, r=.31, deck=None):
    x, y, z = c
    n = 16
    prof = [(-.5, .55), (-.485, .86), (-.44, 1), (-.02, 1), (-.015, 1.06), (.015, 1.06), (.02, 1), (.44, 1), (.485, .86), (.5, .55)]
    rows = [[V(x + a * length, y + k * r * math.cos(2 * math.pi * i / n), z + k * r * math.sin(2 * math.pi * i / n)) for i in range(n)] for a, k in prof]
    M.grid(rows, WHITE, lambda p: p - V(x, y, z), True, True)
    for e, s in ((0, -1), (-1, 1)): M.poly([rows[e]], WHITE, V(s, 0, 0))
    for a in (-.3, -.14, .14, .3):
        M.tube([V(x + a * length, y + (r + .006) * math.cos(t), z + (r + .006) * math.sin(t)) for t in [2 * math.pi * i / n for i in range(n)]], .012, '#d9d6cc' if abs(a) < .2 else '#8d2f27', 4, closed=True)
    for a in (-.32, .32): M.box((x + a * length, y - r - .02, z), (.07, .14, r * 1.9), STEEL)
    if deck is not None:
        for a in (-.32, .32):
            for b in (-1, 1): M.tube([(x + a * length, y - r - .05, z + b * r * .85), (x + a * length, deck, z + b * r * .85)], .018, STEEL, 6)


def fender(M, H, s, side, r, colour, drop=.34, top=None):
    """A balloon fender hung over the side on its lanyard."""
    y = H.sheer(s) - drop
    p = H.at(s, y, side, r * .98)
    M.ball(p, r, colour, 1.12, 10, 7)
    M.box((p.x, p.y + r * 1.15, p.z), (.05, .07, .05), '#2b4f9b' if colour == WHITE else colour)
    q = H.at(s, H.sheer(s), side, .05)
    M.tube([p + V(0, r * 1.15, 0), V(q.x, q.y + .035, q.z), V(q.x - side * .16, q.y + .035, q.z)], .008, ROPE, 4, False)


def sausage(M, H, s, side, colour, drop=.35, length=.62, r=.1):
    p = H.at(s, H.sheer(s) - drop, side, r)
    M.tube([p + V(0, -length / 2, 0), p + V(0, -length / 2 + .06, 0), p + V(0, length / 2 - .06, 0), p + V(0, length / 2, 0)], [r * .4, r, r, r * .4], colour, 10)
    q = H.at(s, H.sheer(s), side, .05)
    M.tube([p + V(0, length / 2, 0), V(q.x, q.y + .035, q.z), V(q.x - side * .16, q.y + .035, q.z)], .008, ROPE, 4, False)


def tyre(M, H, s, side, r=.27):
    p = H.at(s, H.sheer(s) - .38, side, .09)
    M.tube([p + V(0, r * .72 * math.cos(a), r * .72 * math.sin(a)) for a in [2 * math.pi * i / 14 for i in range(14)]], r * .3, RUBBER, 7, closed=True)
    q = H.at(s, H.sheer(s), side, .05)
    M.tube([p + V(0, r * .7, 0), V(q.x, q.y + .035, q.z)], .012, ROPE, 4, False)


def ensign_colour(u, v):
    """The red ensign, u from hoist to fly and v up, both 0 to 1."""
    red, white, blue = '#b3202c', '#eeebe4', '#1c2f6b'
    if u > .5 or v < .5: return red
    x, y = (u / .5 - .5) * 2, ((v - .5) / .5 - .5)  # the canton, twice as wide as high
    if abs(x) < .1 or abs(y) < .1: return red
    if abs(x) < .1667 or abs(y) < .1667: return white
    d = abs(abs(y) - abs(x) / 2) * .894
    return red if d < .034 else white if d < .1 else blue


def ensign(M, p, h=1.15, fly=.95, hoist=.52, lean=.18, staff='#d9d2c0', cloth=None):
    """Staff and a red ensign streaming aft. The cloth goes in its own mesh so the game can wave it."""
    x, y, z = p
    top = V(x, y + h, z - lean)
    M.tube([p, top], [.02, .014], staff, 6)
    M.ball(top, .028, staff, 1, 6, 4)
    F = cloth if cloth is not None else M
    nu, nv = 12, 5
    down = (V(*p) - top).normalized()
    P = lambda i, j: top + down * (.03 + hoist * (1 - j / nv)) + V(.06 * math.sin(i / nu * 7) * (i / nu), -.16 * (i / nu) ** 1.6, -fly * i / nu * .95)
    F.uv = []
    for i in range(nu):
        for j in range(nv):
            q = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
            F.add([P(*a) for a in q], [[0, 1, 2, 3]], 'cloth', True)
            F.uv.append([(a / nu, b / nv) for a, b in q])


def rope_coil(M, c, r=.22, turns=3):
    x, y, z = c
    M.tube([V(x + (r - .02 * k) * math.cos(a), y + .02 + .012 * k, z + (r - .02 * k) * math.sin(a)) for k in range(turns) for a in [2 * math.pi * i / 12 for i in range(12)]], .015, ROPE, 5)


def radar(M, c, r=.28):
    x, y, z = c
    M.tube([(x, y - .09, z), (x, y - .07, z), (x, y + .07, z), (x, y + .09, z)], [r * .9, r, r, r * .88], WHITE, 18)


def aerial(M, p, h=2.2, lean=(0, 0)):
    M.tube([p, (p[0] + lean[0], p[1] + h, p[2] + lean[1])], [.012, .004], WHITE, 5)


def bench(M, a, b, depth, y, sole, mat, seats=None, face=1, slat=0, pitch=.47, front=True):
    """A bench along the line a to b (x, z), its seat running `depth` to the side `face` (+1 = to port or ahead)."""
    (x0, z0), (x1, z1) = a, b
    d = V(x1 - x0, 0, z1 - z0); L = d.length; d.normalize()
    n = V(d.z, 0, -d.x) * face
    A, B = V(x0, y, z0), V(x1, y, z1)
    if slat:
        for k in range(slat):
            p, q = (k + .08) / slat * depth, (k + .92) / slat * depth
            c = (A + B) / 2 + n * (p + q) / 2
            M.box((c.x, y - .015, c.z), (q - p, .03, L), mat, math.atan2(d.x, d.z))
    else:
        c = (A + B) / 2 + n * depth / 2
        M.box((c.x, y - .02, c.z), (depth, .04, L), mat, math.atan2(d.x, d.z), bevel=.008)
    if front:
        c = (A + B) / 2 + n * (depth - .05)
        M.box((c.x, (y - .04 + sole) / 2, c.z), (.025, y - .04 - sole, L), front if isinstance(front, str) else 'inside', math.atan2(d.x, d.z))
    if seats is not None:
        k = max(1, int(L / pitch))
        for i in range(k):
            c = A.lerp(B, (i + .5) / k) + n * depth * .45
            seats.append([c.x, y, c.z, math.atan2(n.x, n.z), 0])


def standing(seats, places):
    for x, y, z, yaw in places: seats.append([x, y, z, yaw, 1])
