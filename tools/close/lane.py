# By the lane at Middle Town, St Martin's: the rough granite gatepost beside the telephone box, with the stones that have rolled up against it (gatepost), and the
# old tree the wind has spread flat behind the box (windtree; windtreefar is the same with fewer, bigger leaves, for afar). x points east and y north, the foot is 0.
# From five photographs; the crown's size from the laser survey too. What kind of tree it is, is not known: dark evergreen leaves, pale lichened bark, dead twigs to windward.
from building import *
import looks as L
from shelter import lump, gaps

def gatepost():
    m = Model('gatepost'); r = random.Random(4); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=9, use_grid_fill=True)
    from mathutils import noise
    for v in bm.verts:
        x, y, z = v.co * 2; k = (1 - 0.3 * abs(x * y) ** 3) * (1 - 0.16 * max(0, z) ** 6) * (1.06 - 0.09 * z); p = V((x * 0.2 * k, y * 0.15 * k, 0.45 + z * 0.85)); n = noise.noise_vector(p * 3.1 + V((3, 1, 7))) * 0.045 + noise.noise_vector(p * 9 + V((1, 5, 2))) * 0.014; v.co = p + n
    bmesh.ops.smooth_vert(bm, verts=bm.verts, factor=0.4, use_axis_x=True, use_axis_y=True, use_axis_z=True); m.take(bm, 'pale', smooth=True)
    for x, y, z, s in ((0.42, -0.02, 0.12, 0.2), (0.3, 0.16, 0.1, 0.15), (0.75, 0.06, 0.13, 0.24), (0.6, -0.2, 0.09, 0.15), (0.55, 0.06, 0.31, 0.16), (0.36, 0.04, 0.31, 0.11), (1.08, -0.02, 0.12, 0.21), (0.05, -0.3, 0.06, 0.13)): lump(m, r, (x, y, z), (s * 1.1, s * 0.9, s * 0.75))
    def pale(p):  # granite under grey-white lichen
        g = L.granite(p); l = p.ramp(p.m('ADD', p.noise(9, 9, 0.76), p.m('MULTIPLY', p.noise(2.3, 3), 0.35)), 0.6, 0.74); return p.mix(p.m('MULTIPLY', l, 0.75), g[0], p.mix(p.noise(25, 5), (0.36, 0.36, 0.31), (0.52, 0.52, 0.46))), 0.95, 0.0, p.m('ADD', g[3], p.m('MULTIPLY', l, 0.002))
    return m.done({'pale': pale, 'granite': L.granite})

def windtree(name='windtree', far=False):
    m = Model(name); r = random.Random(19); C, RX, RY = V((-1.7, 0.1, 3.0)), 3.7, 3.3
    # what the branches grow towards: a wide low umbrella, thicker in the middle, ragged, higher at the back
    goals = []
    while len(goals) < 2600:
        a = r.uniform(0, 6.283); q = r.uniform(0, 1) ** 0.5; edge = 1 + 0.16 * math.sin(a * 3 + 1) + 0.1 * math.sin(a * 7 + 2); x, y = q * RX * edge * math.cos(a), q * RY * edge * math.sin(a); top = 2.05 * (1 - q ** 2.4) ** 0.6 + 0.12 * math.sin(x * 2.1) * math.cos(y * 2.7); z = top - r.uniform(0, 1) ** 1.7 * (0.9 + 0.5 * (1 - q)); goals.append(C + V((x, y, max(z, -0.75 + 0.25 * math.sin(a * 5)))))
    nodes = [V((0.12, 0, -0.35)), V((0.08, 0, 0.0)), V((0.0, 0.02, 0.3)), V((-0.07, 0.03, 0.6)), V((-0.14, 0.02, 0.85))]; up = [-1, 0, 1, 2, 3]; D = 0.13
    for turn, rise, n in ((2.5, 0.75, 13), (4.0, 0.62, 12), (0.7, 1.1, 11), (3.3, 1.0, 14), (5.6, 0.9, 9)):  # the great limbs, dividing low down
        at = 4; d = V((math.cos(turn), math.sin(turn), rise)).normalized()
        for k in range(n): d = (d + V((r.uniform(-0.25, 0.25) - 0.03, r.uniform(-0.25, 0.25), r.uniform(-0.16, 0.2)))).normalized(); nodes.append(nodes[at] + d * D); up.append(at); at = len(nodes) - 1
    for step in range(110):
        P = np.array(nodes); pull = {}
        for g in goals: d = np.linalg.norm(P - np.array(g), axis=1); i = int(d.argmin()); (pull.setdefault(i, []).append((g - nodes[i]).normalized()) if d[i] < 2.6 else None)
        if not pull: break
        for i, ds in pull.items():
            d = sum(ds, V((0, 0, 0))) + V((r.uniform(-0.25, 0.25), r.uniform(-0.25, 0.25), r.uniform(-0.2, 0.2))); 
            if d.length > 0.05: nodes.append(nodes[i] + d.normalized() * D); up.append(i)
        P = np.array(nodes); goals = [g for g in goals if np.linalg.norm(P - np.array(g), axis=1).min() > 0.15]
        if not goals: break
    kids = [[] for _ in nodes]; [kids[p].append(i) for i, p in enumerate(up) if p >= 0]; area = [0.0] * len(nodes)
    for i in range(len(nodes) - 1, -1, -1): area[i] = 0.0055 ** 2.15 if not kids[i] else sum(area[k] for k in kids[i])
    rad = [min(0.21, a ** (1 / 2.15)) for a in area]; rad[0] *= 1.35; rad[1] *= 1.18
    def run(i, j):  # one branch, from node i on through the thickest child each time
        path, w = [nodes[i], nodes[j]], [min(rad[i], rad[j] * 1.25), rad[j]]
        while kids[j]:
            big = max(kids[j], key=lambda k: rad[k])
            for k in kids[j]:
                if k != big: run(j, k)
            j = big; path.append(nodes[j]); w.append(rad[j])
        for k in range(1, len(path) - 1): path[k] = path[k] * 0.5 + (path[k - 1] + path[k + 1]) * 0.25
        w[-1] = 0.003; t = max(w)
        if far and t < 0.02: return
        m.tube(path, w, 'bark', 12 if t > 0.08 else 7 if t > 0.03 else 4)
    run(0, 1)
    # ---- leaves: rosettes about the ends of the twigs, thin on the side the wind comes from
    tips = [i for i in range(len(nodes)) if rad[i] < 0.0125 and nodes[i].z > 1.5]; bm = bmesh.new(); each, size = (4, 2.0) if far else (15, 1.0)
    for i in tips:
        c = nodes[i]; bare = c.x > 0.6 and r.random() < 0.55
        for k in range(0 if bare else each):
            a = r.uniform(0, 6.283); o = V((math.cos(a), math.sin(a), r.uniform(-0.25, 0.95))).normalized(); b = c + V((r.gauss(0, 0.075), r.gauss(0, 0.075), r.gauss(0.02, 0.05))); l = r.uniform(0.1, 0.18) * size; s = o.cross(V((0, 0, 1)) + V((r.uniform(-0.5, 0.5), r.uniform(-0.5, 0.5), 0))).normalized() * l * 0.23; n = o.cross(s).normalized()
            p = [b, b + o * l * 0.5 - s + n * l * 0.05, b + o * l, b + o * l * 0.5 + s + n * l * 0.05]; v = [bm.verts.new(q) for q in p]
            if n.z < 0: v = v[::-1]
            bm.faces.new((v[0], v[1], v[2])); bm.faces.new((v[0], v[2], v[3]))
    m.take(bm, 'leaf', smooth=True); print(len(nodes), 'nodes', len(tips), 'tips')
    def bark(p):  # smooth grey-brown, blotched with pale lichen, green in the forks
        n = p.noise(4, 9, 0.75); l = p.ramp(p.noise(7, 9, 0.76, (1, 1, 0.6), shift=3), 0.5, 0.6); c = p.mix(n, (0.085, 0.07, 0.05), (0.19, 0.165, 0.125)); c = p.mix(p.m('MULTIPLY', l, 0.7), c, (0.36, 0.36, 0.3)); return p.mix(p.m('MULTIPLY', p.ramp(p.noise(2, 5), 0.5, 0.75), 0.35), c, (0.1, 0.115, 0.045)), 0.95, 0.0, p.m('MULTIPLY', p.noise(22, 7, 0.75, (1, 1, 0.25)), 0.006)
    leaf = lambda p: (p.mix(p.ramp(L.own(p), 0.86, 1.0), p.mix(L.own(p), (0.015, 0.027, 0.009), (0.038, 0.057, 0.018)), (0.085, 0.09, 0.024)), 0.78, 0.0, 0.0)
    return m.done({'bark': bark, 'leaf': leaf})
def windtreefar(): return windtree('windtreefar', True)

if __name__ == '__main__':
    n = next(a for a in sys.argv if a in ('gatepost', 'windtree', 'windtreefar')); o = globals()[n]()
    if 'look' in sys.argv: eye, to, lens = {'gatepost': ((-1.2, -3.2, 1.4), (0.4, 0, 0.5), 50)}.get(n, ((1.5, -9.5, 2.0), (-1.4, 0, 2.6), 32)); picture(o, f'/tmp/s/{n}.png', eye, to, lens, 1000, 700)
    else: bake(o, int(os.environ.get('SIZE', 2048)))
