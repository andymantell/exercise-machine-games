"""An animal's model for the game: python build.py cow   -> OUT/cow.npz and its picture, for pack.mjs.
The skin is cut to size in several levels from one fine one; its picture holds the small bumps and the lie of the hair, read straight off the shape (sculpt.py), on half a body: the other half wears it turned over."""
import sys, os, ctypes, importlib, json, time, numpy as np, xatlas
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from PIL import Image; from scipy.ndimage import map_coordinates, gaussian_filter, distance_transform_edt; from scipy.spatial import cKDTree
OUT = os.environ.get('OUT', '/tmp/an'); os.makedirs(OUT, exist_ok=True); name = sys.argv[1]; SIZE = int(os.environ.get('SIZE', 2048)); CELL = {'cow': .0075, 'horse': .0075, 'seal': .006}[name]; LEVELS = {'cow': [9000, 3400, 1100, 220], 'horse': [9000, 3400, 1100, 220], 'seal': [6500, 2400, 700, 150]}[name]  # triangles in half a body
A = importlib.import_module(name); B = A.make(); bones = list(A.JOINTS); t0 = time.time(); say = lambda *a: print(f'{time.time() - t0:5.1f} s', *a, flush=True)
kept = f'{OUT}/{name}-skin.npz'  # the slow part; remade when the shape changes
if os.path.exists(kept) and os.path.getmtime(kept) > max(os.path.getmtime(f'{os.path.dirname(os.path.abspath(__file__))}/{f}.py') for f in (name, 'sculpt')): v, t, n = (np.load(kept)[k] for k in 'vtn')
else:
    v, t = B.half(*A.BOX, CELL); v[:, 2] = np.where(v[:, 2] < CELL * .6, 0, v[:, 2]); t = t[(v[t][:, :, 2] > 0).any(1)]
    area = np.linalg.norm(np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]), axis=1); t = t[area > 1e-10]
    # only what hangs together with the body
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    c = connected_components(coo_matrix((np.ones(len(t) * 2), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (len(v), len(v))), directed=False)[1]; t = t[c[t[:, 0]] == np.bincount(c[t[:, 0]]).argmax()]
    keep = np.unique(t); back = np.zeros(len(v), int); back[keep] = np.arange(len(keep)); v, t = v[keep].astype(np.float32), back[t]; n = B.normal(v, .003); n[v[:, 2] == 0, 2] = 0; n /= np.linalg.norm(n, axis=1)[:, None]
    np.savez(kept, v=v, t=t, n=n)
say(len(v), 'points', len(t), 'triangles')
# more triangles where it matters: the head and feet count for more
W, M = B.hold(v, bones); say('bones'); scale = np.ones(len(v))
for i, b in enumerate(bones):
    if b in ('head', 'jaw', 'earL', 'finL', 'hindL'): scale += W[:, i] * 2.0
from meshoptimizer._loader import lib
def shrink(t, v, at, weight, want, error, options):
    """meshopt_simplifyWithAttributes, called by hand, as the Python wrapper leaves out the types."""
    t, v, at = np.ascontiguousarray(t, np.uint32).ravel(), np.ascontiguousarray(v, np.float32), np.ascontiguousarray(at, np.float32); out = np.zeros(len(t), np.uint32); w = np.full(at.shape[1], weight, np.float32); P = ctypes.c_void_p; z = ctypes.c_size_t
    f = lib.meshopt_simplifyWithAttributes; f.restype = z; f.argtypes = [P, P, z, P, z, z, P, z, P, z, P, z, ctypes.c_float, ctypes.c_uint, P]
    k = f(out.ctypes.data, t.ctypes.data, len(t), v.ctypes.data, len(v), v.strides[0], at.ctypes.data, at.strides[0], w.ctypes.data, len(w), None, want * 3, error, options, None); return out[:k].reshape(-1, 3).astype(int)
few = np.random.default_rng(1).normal(size=(len(bones), 9)) / 3  # the bones' shares boiled down to nine numbers: meshoptimizer takes no more than sixteen
def simplify(v, n, t, want, w):
    return shrink(t, v, np.c_[n * .35 * w[:, None], W @ few * .25], .05, want, .5, 1)  # 1: the cut down the middle stays put
# the finest level, then its map, then the rest out of it
t1 = simplify(v, n, t, LEVELS[0], scale); use, t1 = np.unique(t1, return_inverse=True); t1 = t1.reshape(-1, 3); v1 = v[use]; say('finest', len(v1), len(t1))
at = xatlas.Atlas(); at.add_mesh(v1, t1.astype(np.uint32), n[use].astype(np.float32)); co = xatlas.ChartOptions(); co.max_iterations = 3; co.normal_deviation_weight = 1.2; co.max_cost = 6; po = xatlas.PackOptions(); po.padding = 6; po.resolution = SIZE; po.bilinear = True; at.generate(co, po); of, ti, uv = at[0]; say('map', at.chart_count, 'pieces', round(at.utilization, 2), 'full')
ti = ti.astype(int); P, N = v1[of], n[use][of]
# which point of the skin each dot of the picture is
def spread(ti, uv, size):
    """For every dot: its triangle and where in it."""
    tri = np.full((size, size), -1, np.int32); bar = np.zeros((size, size, 3), np.float32); q = uv[ti] * size - .5
    for k, (a, b, c) in enumerate(q):
        x0, y0 = np.floor(np.minimum(np.minimum(a, b), c)).astype(int); x1, y1 = np.ceil(np.maximum(np.maximum(a, b), c)).astype(int); x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, size - 1), min(y1, size - 1)
        X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
        if abs(d) < 1e-9: continue
        u = ((X - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (Y - a[1])) / d; w = ((b[0] - a[0]) * (Y - a[1]) - (X - a[0]) * (b[1] - a[1])) / d; i = (u > -.02) & (w > -.02) & (u + w < 1.02); tri[Y[i], X[i]] = k; bar[Y[i], X[i]] = np.stack([1 - u - w, u, w], -1)[i]
    return tri, bar
tri, bar = spread(ti, uv, SIZE); on = tri >= 0; k = ti[tri[on]]; w = bar[on][:, :, None]; p = (P[k] * w).sum(1); smooth = (N[k] * w).sum(1); smooth /= np.linalg.norm(smooth, axis=1)[:, None]; say(len(p), 'dots')
true = np.empty_like(p); [true.__setitem__(slice(i, i + 200000), B.normal(B.settle(p[i:i + 200000].astype(float), 1), .0012)) for i in range(0, len(p), 200000)]; say('bumps')
# The lie of the hair: back along the body, down the legs and the face; drawn as noise smeared along it
Wp = W[use][of]; Wp = (Wp[k] * w).sum(1); Mp = {m: ((M[m][use][of])[k] * w[:, :, 0]).sum(1) for m in M}; legs = Wp[:, [i for i, b in enumerate(bones) if b.startswith(('fore', 'knee', 'foot', 'hock', 'hoof', 'tail'))]].sum(1); head = Mp.get('face', np.zeros(len(p)))
way = np.array([-1, -.35, 0]) * (1 - np.clip(legs + head, 0, 1))[:, None] + np.array([-.1, -1, 0]) * legs[:, None] + np.array([-.55, .75, .2]) * head[:, None]; way += .25 * np.sin(p[:, [1, 2, 0]] * 9 + 1); way -= true * (way * true).sum(1)[:, None]; way /= np.linalg.norm(way, axis=1)[:, None] + 1e-6
rng = np.random.default_rng(4); noise = rng.random((128,) * 3).astype(np.float32)
def grain(q, size): return map_coordinates(noise, (q / size).T, order=1, mode='grid-wrap')
def smear(size, long, n=9): return sum(grain(p + way * (long * (i / (n - 1) - .5)), size) for i in range(n)) / n
fine, locks = smear(.0016, .016), smear(.006, .045); locks += .5 * smear(.014, .07); f = lambda a: (a - a.mean()) / a.std()
bare = np.clip(Mp.get('wet', 0) + Mp.get('horn', 0) + Mp.get('muzzle', 0) * .75 + Mp.get('bare', 0) * .8 + Mp.get('fin', 0) * .35, 0, 1); hair = (f(fine) * .6 + f(locks) * .7) * (1 - bare); pores = f(grain(p, .0035) + grain(p, .0018)) * bare * .35 * (1 - np.clip(Mp.get('eye', 0) * 3, 0, 1)); say('hair')
# how high the hair stands there, and its slope across the picture
tall = np.zeros((SIZE, SIZE), np.float32); tall[on] = (hair + pores) * {'cow': 1.0, 'horse': .55, 'seal': .5}[name]
e1, e2 = P[ti[:, 1]] - P[ti[:, 0]], P[ti[:, 2]] - P[ti[:, 0]]; d1, d2 = uv[ti[:, 1]] - uv[ti[:, 0]], uv[ti[:, 2]] - uv[ti[:, 0]]; det = d1[:, 0] * d2[:, 1] - d2[:, 0] * d1[:, 1]; det = np.where(np.abs(det) < 1e-12, 1e-12, det)
T = (e1 * d2[:, 1:] - e2 * d1[:, 1:]) / det[:, None]; B_ = (e2 * d1[:, :1] - e1 * d2[:, :1]) / det[:, None]; dot = np.linalg.norm(T, axis=1).mean() / SIZE; say(f'{dot * 1000:.2f} mm a dot')
hole = ~on; near = distance_transform_edt(hole, return_distances=False, return_indices=True); tall = tall[near[0], near[1]]; gy, gx = np.gradient(tall); depth = .00045 / dot  # m a hair's shade stands for
Tt, Bt = T[tri[on]], B_[tri[on]]; Tt = Tt - smooth * (Tt * smooth).sum(1)[:, None]; Tt /= np.linalg.norm(Tt, axis=1)[:, None]; hand = np.sign((np.cross(smooth, Tt) * Bt).sum(1))[:, None]; Bt = np.cross(smooth, Tt) * hand
nx, ny, nz = (true * Tt).sum(1), (true * Bt).sum(1), np.maximum((true * smooth).sum(1), .15); nx = nx / nz - gx[on] * depth; ny = ny / nz - gy[on] * depth; l = np.sqrt(nx * nx + ny * ny + 1)
pic = np.zeros((SIZE, SIZE, 3), np.float32); pic[on] = np.stack([nx / l * .5 + .5, ny / l * .5 + .5, np.clip(.5 + (hair * .11 + pores * .1), 0, 1)], 1); pic = pic[near[0], near[1]]
Image.fromarray((np.clip(pic, 0, 1) * 255 + .5).astype(np.uint8)).save(f'{OUT}/{name}.png')
# Shade where it is hollow: how much of the sky each point sees past its own body, with the ground below
def open_sky(q, m, rays=40):
    g = rng.normal(size=(rays, 3)); g /= np.linalg.norm(g, axis=1)[:, None]; seen = np.zeros(len(q)); all_ = np.zeros(len(q))
    for d in g:
        d = np.where((m @ d)[:, None] < 0, -d, d) if False else np.tile(d, (len(q), 1)); c = (m * d).sum(1); i = np.where(c > .05)[0]; clear = np.ones(len(i), bool); x = q[i] + m[i] * .008
        for s in (.02, .05, .1, .17, .28, .45): clear &= B.field(x + d[i] * s, False) > 0
        seen[i] += c[i] * clear; all_[i] += c[i]
    return seen / np.maximum(all_, 1e-6)
levels = []; shade = open_sky(P.astype(float), N); say('shade'); WN = W[use][of]
four = np.argsort(-WN, 1)[:, :4]; fw = np.take_along_axis(WN, four, 1); fw /= fw.sum(1)[:, None]
m = {k: M[k][use][of] for k in M}; zero = np.zeros(len(P))
# the other levels: the second keeps the picture's seams; the last two wear no picture, so theirs are sewn up
first = np.zeros(len(v1), int); first[of[::-1]] = np.arange(len(of))[::-1]
marks = np.stack([M[k][use] if k in M else np.zeros(len(use)) for k in ('muzzle', 'horn', 'bare')], 1)  # so that no colour is spread over a wide triangle
# only the second keeps to the edge down the middle as it is: held to that, a plain one has nothing left for the legs
for want in LEVELS: levels.append(ti if want == LEVELS[0] else shrink(ti, P, np.c_[N * .3, WN @ few * .2], .04, want, .9, 1) if want > 2000 else first[shrink(t1, v1, np.c_[n[use] * .3, W[use] @ few * .2, marks * .5], .04, want, .9, 0)]); say('level', len(levels[-1]))
np.savez(f'{OUT}/{name}.npz', P=P, N=N, uv=uv, four=four, fw=fw, shade=shade, **{f'level{i}': l for i, l in enumerate(levels)}, **{f'm_{k}': m.get(k, zero) for k in ('face', 'muzzle', 'horn', 'wet', 'eye', 'bare', 'rim', 'fin')})
json.dump({'bones': bones, 'joints': {b: [q, list(map(float, at))] for b, (q, at) in A.JOINTS.items()}}, open(f'{OUT}/{name}.json', 'w')); say('done')
