"""Puts an animal's parts in one file for the game: python pack.py cow horse seal   -> public/models/animals/NAME.bin and NAME.webp (docs/animals.md says how it is laid out)."""
import sys, os, json, struct, zlib, numpy as np
from PIL import Image
OUT = os.environ.get('OUT', '/tmp/an'); TO = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/models/animals'); os.makedirs(TO, exist_ok=True)
for name in sys.argv[1:]:
    d, h, info = np.load(f'{OUT}/{name}.npz'), np.load(f'{OUT}/{name}-hair.npz'), json.load(open(f'{OUT}/{name}.json')); blob = b''; head = {'bones': info['bones'], 'joints': info['joints'], 'sets': {}}
    def put(a): global blob; blob += b'\0' * (-len(blob) % 4); at = len(blob); blob += a.tobytes(); return at
    lo, hi = d['P'].min(0), d['P'].max(0)
    for k in '01':
        if len(h['P' + k]): lo, hi = np.minimum(lo, h['P' + k].min(0)), np.maximum(hi, h['P' + k].max(0))
    size = float((hi - lo).max()); head['lo'], head['size'] = lo.tolist(), size; u8 = lambda a: (np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)
    def shares(w): w = np.floor(w * 255 + .5).astype(int); w[:, 0] += 255 - w.sum(1); return w.astype(np.uint8)
    def put_set(key, P, N, uv, J, W, m1, m2, tris):
        o = np.zeros(len(P)); q = ((P - lo) / size * 65535 + .5).astype(np.uint16)
        head['sets'][key] = {'n': len(P), 'position': put(np.c_[q, o].astype(np.uint16)), 'normal': put((np.c_[N, o] * 127).round().astype(np.int8)), 'uv': put(uv), 'joint': put(J.astype(np.uint8)), 'weight': put(shares(W)), 'mark1': put(u8(m1)), 'mark2': put(u8(m2)), 'levels': [[put(t.astype(np.uint16)), t.size] for t in tris]}
    m = lambda k: d['m_' + k]
    def order(ts):
        """Points in the order they are first used, so the plain levels can be drawn from the front of the list."""
        seen = np.concatenate([t.ravel() for t in ts[::-1]]); _, first = np.unique(seen, return_index=True); o = seen[np.sort(first)]; to = np.zeros(len(d['P']), int); to[o] = np.arange(len(o)); return o, [to[t] for t in ts]
    o, ts = order([d[f'level{i}'] for i in range(4)]); m1 = np.c_[m('face'), m('muzzle'), m('horn'), m('wet')]; m2 = np.c_[m('eye'), np.maximum(m('bare'), m('fin')), np.zeros(len(m1)), d['shade']]; uv = (np.clip(d['uv'], 0, 1) * 65535 + .5).astype(np.uint16)
    put_set('half', d['P'][o], d['N'][o], uv[o], d['four'][o], d['fw'][o], m1[o], m2[o], ts)
    for k in '01':
        n = len(h['P' + k])
        if n: z = np.zeros(n); put_set('hair' + k, h['P' + k], h['N' + k], (h['U' + k] / 8 * 65535).clip(0, 65535).astype(np.uint16), h['J' + k], h['W' + k], np.c_[z, z, z, z], np.c_[z, z, z + 1, h['S' + k]], [h['T' + k]])
    j = json.dumps(head, separators=(',', ':')).encode(); j += b' ' * (-(len(j) + 4) % 4); raw = struct.pack('<I', len(j)) + j + blob; open(f'{TO}/{name}.bin', 'wb').write(raw)
    im = Image.open(f'{OUT}/{name}.png'); im.save(f'{TO}/{name}.webp', quality=86, method=6); im.resize((im.width // 2,) * 2, Image.BOX).save(f'{TO}/{name}-lite.webp', quality=84, method=6)
    print(name, len(raw) // 1024, 'KB,', len(zlib.compress(raw)) // 1024, 'KB squeezed;', *(f'{f}: {os.path.getsize(f"{TO}/{f}") // 1024} KB' for f in (f'{name}.webp', f'{name}-lite.webp')))
