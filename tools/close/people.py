"""The kayakers: python people.py MAKEHUMAN SYSTEM OUT NAME... Writes OUT/person-NAME.gltf and its pictures for people.mjs to pack.

Each is one body from MakeHuman's CC0 base mesh and shapes (heads.py), with skin, eyes and hair made here (faces.py), a shirt draped as cloth and a buoyancy aid (bodies.py),
and few enough bones for src/scenery/paddler.js to pose. The eyebrows are Mindfront's, CC0. PACKS, beside MAKEHUMAN's folder, has the eyebrows. See docs/kayakers.md."""
import sys, os, json, time
import numpy as np
from PIL import Image
import heads as H
from heads import Part, EYE, person, worn, BASE_UV, BASE_F, OUT
import faces as F, bodies as B, pose as X
from scipy.ndimage import gaussian_filter as blur
from faces import smooth, lin, srgb, unit
PACKS = os.path.join(os.path.dirname(H.MH.rstrip('/')), '..', 'packs')
AT_REST = {'eye-left-closure': 0.2, 'eye-right-closure': 0.2, 'mouth-corner-puller': 0.3, 'mouth-compression': 0.0}
PEOPLE = {  # nobody in particular. old: 0 is 25 years, 1 is 90; back, thin, grey: how far the hair has gone that way
    'cap': dict(sex='male', old=0.22, tone='#d19f82', tint='#2e2018', iris='#5b4630', brow='05', hair='crop', long=0.026, locks=16000, face=AT_REST, freckles=0.5, beard=0.5, hat='cap', cloth='#1d2840', top='#4a4d53', legs='#22242a', vest='#25272b', web='#4a4c50',
                shape={'head/head-oval': 0.4, 'chin/chin-width-incr': 0.1, 'nose/nose-scale-vert-incr': 0.1}),
    'shades': dict(sex='male', old=0.52, tone='#d39c80', tint='#66625d', iris='#66727a', brow='05', brows='#6b655e', hair='crop', long=0.0105, locks=22000, back=1.0, thin=0.72, grey=0.6, roots=0.8, face=AT_REST, freckles=0.8, beard=0.35, shades=True, collar=True,
                   top='#202125', arms='#202125', legs='#1b1c1f', vest='#66766a', web='#1d1e21', straps='#26282b', shape={'head/head-square': 0.25, 'head/head-fat-incr': 0.15, 'nose/nose-scale-horiz-incr': 0.1}),
    'wetsuit': dict(sex='female', old=0.12, tone='#dbaa90', tint='#4a3020', iris='#6a6348', top='#2b5a93', arms='#1d2f52', legs='#17181c', vest='#2b2d33', web='#d9a92a', brow='02', hair='ponytail', face=AT_REST, freckles=0.7,
                    shape={'head/head-oval': 0.45, 'chin/chin-width-decr': 0.3, '*eyes/{}-eye-scale-incr': 0.15, 'nose/nose-scale-horiz-decr': 0.1, 'mouth/mouth-lowerlip-volume-incr': 0.15}),
    'whitehat': dict(sex='female', old=0.14, tone='#d8a68c', tint='#3d2a1f', iris='#5a4029', brow='01', hair='bob', face=AT_REST, freckles=0.6, hat='brim', cloth='#e6e3da', top='#3fa6b4', legs='#1b2440', vest='#2360a5', web='#1d1f24',
                     shape={'head/head-round': 0.35, 'mouth/mouth-scale-horiz-incr': 0.1, 'nose/nose-scale-vert-decr': 0.15}),
    'greenhat': dict(sex='female', old=0.58, tone='#d8a28a', tint='#8a7a68', iris='#6d7a80', brow='01', brows='#7a6a58', hair='bob', long=0.09, grey=0.5, face=AT_REST, freckles=0.8, hat='floppy', cloth='#7d8b78', top='#54708a', legs='#23262e', vest='#2a3a55', web='#8f979c',
                     shape={'head/head-round': 0.2, 'chin/chin-prominent-incr': 0.1}),
}
def webp(im, path, q=88): im.save(path, quality=q, exact=True)

def joined(parts):  # parts that share their pictures, as one
    out = {}
    for q in parts: out.setdefault(id(q.picture), []).append(q)
    for g in out.values():
        o = Part.__new__(Part); o.name, o.look, o.picture = g[0].name, g[0].look, g[0].picture; o.p, o.uv, o.w = (np.vstack([getattr(q, k) for q in g]) for k in ('p', 'uv', 'w')); off = np.cumsum([0] + [len(q.p) for q in g]); o.i = np.vstack([q.i + a for q, a in zip(g, off)]); n = np.vstack([q.normals() for q in g]); o.normals = lambda n=n: n
        o.shade = np.ones(1); o.tint = np.vstack([q.shade[:, None] * (t if np.ndim(t := getattr(q, 'tint', np.ones(1))) == 2 else np.reshape(t, (-1, 1)) * np.ones(3)) for q in g]); yield o


def write(name, parts, fit):
    blob, views, acc, prims, mats, tex, images, seen = b'', [], [], [], [], [], [], {}
    def put(a, kind, ct, target):
        nonlocal blob; a = np.ascontiguousarray(a); views.append(dict(buffer=0, byteOffset=len(blob), byteLength=a.nbytes, target=target)); d = dict(bufferView=len(views) - 1, componentType=ct, count=len(a) if kind != 'SCALAR' else a.size, type=kind)
        if kind == 'VEC3' and target == 34962: d.update(min=a.min(0).tolist(), max=a.max(0).tolist())
        acc.append(d); blob += a.tobytes() + b'\0' * (-a.nbytes % 4); return len(acc) - 1
    def pic(im, tag):
        if id(im) in seen: return seen[id(im)]
        f = f'person-{name}-{tag}.png'; im.save(f'{OUT}/{f}'); small = 4 if tag.endswith('-r') else 1; [im.resize((max(4, im.size[0] // small // k), max(4, im.size[1] // small // k)), Image.LANCZOS).save(f'{OUT}/{f[:-4]}{end}.webp', quality=86, exact=True) for k, end in ((1, ''), (4, '-lite'))]; images.append(dict(uri=f, name=tag)); tex.append(dict(source=len(images) - 1)); seen[id(im)] = dict(index=len(tex) - 1); return seen[id(im)]
    f4 = lambda a: np.asarray(a, dtype='<f4')
    for k, q in enumerate(joined(parts)):
        m = dict(name=q.name, pbrMetallicRoughness=dict(baseColorTexture=pic(q.picture, q.name), metallicFactor=0, roughnessFactor=q.look.get('rough', 0.6)), doubleSided=q.name != 'skin')
        if q.look.get('relief'): m['normalTexture'] = pic(q.look['relief'], q.name + '-n')
        if q.look.get('rough_map'): m['pbrMetallicRoughness'].update(metallicRoughnessTexture=pic(q.look['rough_map'], q.name + '-r'), roughnessFactor=1)
        if q.look.get('soft'): m.update(alphaMode='MASK', alphaCutoff=q.look['soft'])
        mats.append(m); uv = np.stack([q.uv[:, 0], 1 - q.uv[:, 1]], 1); c = np.clip(q.tint, 0, 1); o = np.argsort(-q.w, 1)[:, :4]; w = np.take_along_axis(q.w, o, 1); w /= w.sum(1, keepdims=True)
        prims.append(dict(material=k, indices=put(q.i.astype('<u4').ravel(), 'SCALAR', 5125, 34963), attributes=dict(POSITION=put(f4(q.p), 'VEC3', 5126, 34962), NORMAL=put(f4(q.normals()), 'VEC3', 5126, 34962), TEXCOORD_0=put(f4(uv), 'VEC2', 5126, 34962), COLOR_0=put(f4(c), 'VEC3', 5126, 34962), JOINTS_0=put(o.astype('u1'), 'VEC4', 5121, 34962), WEIGHTS_0=put(f4(w), 'VEC4', 5126, 34962))))
    open(f'{OUT}/person-{name}.bin', 'wb').write(blob)
    json.dump(dict(asset=dict(version='2.0'), scene=0, scenes=[dict(nodes=[0])], nodes=[dict(mesh=0, name=name)], meshes=[dict(name=name, primitives=prims, extras=fit)], materials=mats, textures=tex, images=images, accessors=acc, bufferViews=views, buffers=[dict(uri=f'person-{name}.bin', byteLength=len(blob))]), open(f'{OUT}/person-{name}.gltf', 'w'))

def moved(name): # how far each point goes for a target
    import gzip; m = np.zeros(len(H.BASE))
    for l in gzip.open(f'{H.MH}/targets/{name}.target.gz', 'rt'):
        p = l.split()
        if len(p) == 4 and p[0] != '#': m[int(p[0])] = np.linalg.norm([float(x) for x in p[1:]])
    return m / m.max()

RIG = f'{H.MH}/rigs/standard/weights.default.json'; GROUPS = {}
for l in open(f'{H.MH}/3dobjs/base.obj'):
    p = l.split()
    if p and p[0] == 'g': GROUPS[p[1]] = on = set()
    elif p and p[0] == 'f': on.update(int(c.split('/')[0]) - 1 for c in p[1:])


def packed(uv, faces, head, wide=2048, tall=2560):  # the skin's picture: the head in the lower 2048, the hands and arms in the strip over it, all their pieces upright
    up = {}; out = uv.copy()
    def root(a):
        while up.setdefault(a, a) != a: a = up[a]
        return a
    for c in faces:
        for _, t in c[1:]: up[root(t)] = root(c[0][1])
    bits = {}
    for c in faces: bits.setdefault(root(c[0][1]), set()).update(t for _, t in c)
    main = max(bits, key=lambda k: sum(1 for t in bits[k])) if head is None else root(head)
    for k, ts in sorted(bits.items(), key=lambda b: -np.ptp(uv[list(b[1])], 0).max()):
        ts = np.array(sorted(ts)); q = uv[ts]; lo, d = q.min(0), np.ptp(q, 0)
        if k == main: out[ts] = ((q - lo) / d * 2036 + 6) / [wide, tall]; continue
        if d[1] > d[0]: q = np.stack([q[:, 1], -q[:, 0]], 1); lo, d = q.min(0), np.ptp(q, 0)
        big = min(1000 / d[0], 240 / d[1], 1150); w, h = d * big
        spot = next(((i, s) for i, s in enumerate(SHELF) if s + w + 8 <= wide), None); i, s = spot; SHELF[i] = s + w + 8; out[ts] = ((q - lo) * big + [s, 2052 + i * 252]) / [wide, tall]
    return out


def clipped(part, h, at, above):  # the part of a surface where h is over `at` (or under it), cut clean through its triangles. Also, for each point, the two it lies between and how far along
    a, b, t = list(range(len(part.p))), list(range(len(part.p))), [0.0] * len(part.p); new, tri = {}, []; s = h - at if above else at - h
    def edge(i, j):
        k = (min(i, j), max(i, j))
        if k not in new: new[k] = len(a); a.append(k[0]); b.append(k[1]); t.append(s[k[0]] / (s[k[0]] - s[k[1]]))
        return new[k]
    for f in part.i.tolist():
        c = []
        for i, j in zip(f, f[1:] + f[:1]):
            if s[i] >= 0: c.append(i)
            if (s[i] >= 0) != (s[j] >= 0): c.append(edge(i, j))
        tri += [[c[0], c[k], c[k + 1]] for k in range(1, len(c) - 1)]
    a, b, t = np.array(a), np.array(b), np.array(t); tri = np.array(tri); on = np.unique(tri); to = np.full(len(a), -1); to[on] = np.arange(len(on)); a, b, t = a[on], b[on], t[on]
    o = Part.__new__(Part); o.name, o.picture, o.look = part.name, part.picture, part.look; o.p, o.uv = (x[a] * (1 - t[:, None]) + x[b] * t[:, None] for x in (part.p, part.uv)); o.i = to[tri]; o.src = np.arange(len(a)); o.shade = np.ones(len(a)); return o, (a, b, t)


def make(name):
    global SHELF; SHELF = [6, 6]; t0 = time.time(); say = lambda w: print(f'{time.time() - t0:.0f}s {w}', flush=True); K = None
    s = PEOPLE[name]; s['shape'] = {k: v for a, v in s['shape'].items() for k in ([a[1:].format('l'), a[1:].format('r')] if a[0] == '*' else [a])}
    body = person(s); K = 17.8 / np.ptp(body[:13380, 1]); eyes = worn('eyes/low-poly', body)[0]; mid = [eyes[eyes[:, 0] * k > 0].mean(0) for k in (-1, 1)]; at = (mid[0] + mid[1]) / 2; place = lambda v: (v - at) * 0.1 + EYE; q = place(body); rad = 0.01466; mid = [np.array([*place(m)[:2], place(eyes)[:, 2].max() - rad - 0.0004]) for m in mid]
    lips = np.clip(moved('mouth/mouth-upperlip-volume-incr') * 1.6, 0, 1); lips = np.maximum(lips, np.clip(moved('mouth/mouth-lowerlip-volume-incr') * 1.6, 0, 1))
    ears = np.maximum(*(moved(f'ears/{s}-ear-wing-incr') for s in 'lr')); ears = (ears > 0.05).astype(float)
    b = B.Body(q, BASE_F, lambda n: q[sorted(GROUPS[n])].mean(0), RIG, bool(s.get('arms'))); nose = np.argmax(np.where(np.abs(q[:, 0]) < 0.01, q[:, 2], -1) * (np.abs(q[:, 1] - EYE[1]) < 0.06) * np.isin(np.arange(len(q)), [a for c in b.skin for a, _ in c]))
    v, vt, f, E = F.rounded(b.v, BASE_UV, b.skin, np.hstack([lips[:, None], ears[:, None], b.w])); E[:, 2:] /= E[:, 2:].sum(1, keepdims=True); face = np.argmin(((v - b.v[nose]) ** 2).sum(1)); vt = packed(vt, f, next(t for c in f for a, t in c if a == face)); skin = Part('skin', v, vt, f, None, rough=0.55); skin.w = E[skin.src, 2:]; say(f'skin {len(skin.i)}')
    sp = F.spread(skin, (2560, 2048), E[skin.src, :2]); d = f'{PACKS}/eyebrows01_cc0/eyebrows/mindfront_eyebrows_{s["brow"]}'; bv, bvt, bf, _ = worn(d, body); bv = place(bv); brow = F.front(bv, bf, sp)
    line = F.hairline(sp[..., :3], EYE, s.get('back', 0), sp[..., 7]); scalp = smooth(-1.0, 1.8, line + 0.7 * F.grain(sp[..., :3], 0.003, 21)); mouth = v[E[:, 0] > 0.5].mean(0)
    c, h = F.paint(sp, s, mid, EYE, mouth, np.clip(sp[..., 6], 0, 1), scalp, brow); skin.picture = Image.fromarray((srgb(c) * 255).round().astype('uint8')); skin.look['relief'] = F.relief(h, sp, None)
    r = 0.56 - 0.12 * np.clip(sp[..., 6], 0, 1) + 0.03 * F.grain(sp[..., :3], 0.004, 31); skin.look['rough_map'] = Image.fromarray(np.dstack([np.full_like(r, 255), np.clip(r, 0, 1) * 255, np.zeros_like(r)]).astype('uint8')); say('paint')
    look = F.iris(s['iris']); parts = [skin] + [F.eyeball(e, rad, Part, look, (0.06, -0.03)) for e in mid] + [F.lashes(v, None, mid, Part, '#0c0806' if s['sex'] == 'female' else '#1c120c', rad, 1.0 if s['sex'] == 'female' else 0.6)]
    tc = skin.p[skin.i].mean(1); hair = F.Hair(skin, smooth(-1.3, 1.0, F.hairline(tc, EYE, s.get('back', 0), E[skin.src, 1][skin.i].max(1))), s); crown = Part.__new__(Part); up = (skin.p[:, 1] > EYE[1] - 0.06) & (skin.w[:, 2] > 0.5); crown.p = skin.p[up]; hat = H.Hat(s['hat'], crown) if s.get('hat') else None
    getattr(F, s['hair'])(hair, EYE, hat and hat.band)
    if hat: hair.ribbons = [(hat.within(l, 0.86), *rest) for l, *rest in hair.ribbons]
    k, a = F.locks(); parts.append(hair.part(Part, s['tint'], F.coloured(s['tint'], k, a))); say(f'hair {len(hair.ribbons)}')
    if hat:  # its crown and its brim side by side on one picture
        bits = hat.parts(s['cloth']); pics = list({id(q.picture): q.picture for q in bits}.values()); im = Image.new('RGB', (512 * len(pics), 512)); [im.paste(x, (512 * i, 0)) for i, x in enumerate(pics)]
        for q in bits: i = [x is q.picture for x in pics].index(True); q.uv = np.stack([(i + np.clip(q.uv[:, 0], 0.01, 0.99)) / len(pics), q.uv[:, 1]], 1); q.picture = im; parts.append(q)
    if s.get('shades'):
        bits = H.shades(mid, crown)
        for q in bits: q.picture, q.look = bits[0].picture, dict(rough=0.12)
        parts += bits
    # Clothes. One picture, a weave; the colours are the points' own
    weave, knit = cloth(); dress = dict(rough=0.92, relief=knit); sv, sf, bands = b.shirt(bool(s.get('collar'))); vest = b.vest(); O = b.at['torso']; pose = X.hold(b.at, b.grip, b.little, O + [0, 0.33, 0.37], np.array([1, 0, 0.0]), 0.33)
    top = b.bottom + 0.0; high = max(x[..., 1].max() for k, x in vest if k == 'foam')
    sw = np.hstack([b.w, b.along[:, None], b.over[:, None]]); v, vt, f, E = F.rounded(sv, BASE_UV, sf, sw); W = E[:, :-2] / E[:, :-2].sum(1, keepdims=True); along, over = E[:, -2], E[:, -1]
    def held(p):  # by the foam, the cuffs and the neckband
        trunk = W[:, 0]; k = smooth(0.35, 0.8, trunk) * smooth(high + 0.02, high - 0.05, p[:, 1]); k = np.maximum(k, smooth(-0.045, -0.018, over) * (along < 0.2)); return np.maximum(k, smooth(b.end - 0.10, b.end - 0.04, along))
    v = b.drape(v, f, W, pose, held); say('draped'); col = lin(s['top']) * np.ones((len(v), 3)); arms = lin(s.get('arms', s['top'])); whole = Part('cloth', v, vt * 26, f, weave, **dress); nor = np.zeros_like(v); nor[whole.src] = whole.normals()
    for sleeve in (False, True):  # the sleeves are sewn on, in another colour
        q, k = clipped(whole, along[whole.src], 0.24, sleeve); mix = lambda x: x[k[0]] * (1 - k[2][:, None]) + x[k[1]] * k[2][:, None]; q.w = mix(W[whole.src]); q.tint = (arms if sleeve else col[0]) * np.ones((len(q.p), 3)); n = unit(mix(nor[whole.src])); q.normals = lambda n=n: n; parts.append(q)
    def sheet(rows, w, colour, scale=26):
        g = H.grid(list(rows), 'cloth', weave, close=False, **dress); n = rows.shape[1]; step = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(rows[len(rows) // 2], axis=0), axis=1))]), np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(rows[:, n // 2], axis=0), axis=1))]); i, j = g.src // n, g.src % n; g.uv = np.stack([step[0][j], step[1][i]], 1) * scale; g.w = w(i, j); g.tint = np.ones((len(g.p), 3)) * lin(colour); parts.append(g)
    for rows, ww in bands: neck = abs(rows[..., 1].mean() - b.collar[1]) < 0.06 and abs(rows[..., 0].mean()) < 0.03; sheet(rows, lambda i, j: ww[i, j], s.get('arms', s['top']))
    for kind, rows in vest: sheet(rows, lambda i, j: np.tile(b.w0, (len(i), 1)), dict(web=s['web'], foam=s['vest'], strap=s.get('straps', s['vest']))[kind])
    lv, lf, shoe = b.legs(); v, vt, f, E = F.rounded(lv, BASE_UV, lf, np.hstack([b.w, shoe[:, None]])); q = Part('legs', v, vt * 26, f, weave.copy(), **dress); q.w = E[q.src, :-1]; q.w /= q.w.sum(1, keepdims=True); k = smooth(0.45, 0.55, E[q.src, -1])[:, None]; q.tint = lin(s['legs']) * (1 - k) + lin('#1c1d20') * k; legs = q
    for q in parts:
        if not hasattr(q, 'w'): q.w = np.tile(np.eye(len(B.BONES))[2], (len(q.p), 1))
    H.occlude(parts); legs.shade[:] = 0.8; parts.append(legs); say('shade')
    for q in parts: q.p = (q.p - O - [0, -0.03, 0]) * K; n = q.normals(); q.normals = lambda n=n: n
    to = lambda p: ((p - O - [0, -0.03, 0]) * K).round(5).tolist(); fit = dict(bones=B.BONES, at={k: to(p) for k, p in b.at.items()}, grip={k: to(p) for k, p in b.grip.items()}, little={k: p.round(5).tolist() for k, p in b.little.items()})
    write(name, parts, fit); print([(x.name, len(x.i)) for x in parts if x.name != 'cloth'], 'cloth', sum(len(x.i) for x in parts if x.name == 'cloth'))


def cloth(n=512):  # a fine weave, and its relief
    y, x = np.mgrid[0:n, 0:n] / n; rng = np.random.default_rng(4); t = 2 * np.pi * 64; k = np.sin(x * t) * np.sin(y * t); slub = blur(rng.standard_normal((n, n)), (0.6, 14), mode='wrap') + blur(rng.standard_normal((n, n)), (14, 0.6), mode='wrap'); slub /= slub.std(); wide = blur(rng.standard_normal((n, n)), 40, mode='wrap'); wide /= wide.std()
    c = np.clip(0.86 + 0.06 * k + 0.035 * slub + 0.03 * wide, 0, 1); h = 0.5 * k + 0.12 * slub; g = np.stack([-(np.roll(h, -1, 1) - np.roll(h, 1, 1)), np.roll(h, -1, 0) - np.roll(h, 1, 0), np.ones_like(h) * 3], -1); g /= np.linalg.norm(g, axis=-1, keepdims=True)
    return Image.fromarray((srgb(c)[..., None].repeat(3, 2) * 255).astype('uint8')), Image.fromarray(((g * 0.5 + 0.5) * 255).astype('uint8'))


if __name__ == '__main__':
    for n in sys.argv[4:]: make(n)
