"""what.py NO [OUT.jpg]: what the survey says is in a photo, seen from its view in v<NO>.json.
Draws the outline of every building in sight, hidden parts left out, on the photo, with the last six figures of its id, and beside it the survey
from the same place. Writes what<NO>.json: each building's id, how many pixels of it show (photo at 960 wide), how far it is, and x, y, a point
well inside it as fractions of the photo. The outlines are where the VIEW puts the buildings: if they are off the photo's buildings, the view is out."""
import json, sys, cv2, numpy as np
import pk, th

COLOURS = [(0, 0, 255), (0, 230, 255), (255, 120, 0), (0, 255, 0), (255, 0, 255), (255, 255, 0)]


def what(n, out=None, reach=4000, least=12, near=2.0):
    pk.NEAR[n] = near
    sheet = pk.draw(n)
    P = np.load(f'{WHERE}/P{n}.npy')
    h, w = P.shape[:2]
    e = json.load(open(f'v{n}.json'))['view']['eye']
    R = int(reach)
    ids = np.zeros((2 * R, 2 * R), np.int32)
    names = [None]
    for i in th.M:
        q = np.array(th.g(i)['r'][0], float).reshape(-1, 2) / 10
        a = q - [e[0] - R, e[2] - R]
        if (a.max(0) < 0).any() or (a.min(0) >= 2 * R).any():
            continue
        names.append(i)
        cv2.fillPoly(ids, [np.round(a).astype(np.int32)], len(names) - 1)
        cv2.polylines(ids, [np.round(a).astype(np.int32)], True, len(names) - 1, 1)
    ok = np.isfinite(P[..., 0])
    X, Z = np.nan_to_num(P[..., 0] - e[0] + R, nan=-1), np.nan_to_num(P[..., 2] - e[2] + R, nan=-1)
    ok &= (X >= 0) & (Z >= 0) & (X < 2 * R) & (Z < 2 * R)
    m = np.zeros((h, w), np.int32)
    m[ok] = ids[Z[ok].astype(int), X[ok].astype(int)]
    photo = sheet[:, :w].copy()
    found = []
    for j, c in zip(*np.unique(m[m > 0], return_counts=True)):
        if c < least:
            continue
        one = (m == j).astype(np.uint8)
        deep = cv2.distanceTransform(cv2.copyMakeBorder(one, 1, 1, 1, 1, cv2.BORDER_CONSTANT), cv2.DIST_L2, 3)[1:-1, 1:-1]
        y, x = np.unravel_index(deep.argmax(), deep.shape)
        t = th.g(names[j])
        p = P[y, x]
        found.append(dict(id=t['i'], name=t.get('n') or t.get('name') or '', pixels=int(c), away=round(float(np.hypot(p[0] - e[0], p[2] - e[2]))),
                          x=round((x + .5) / w, 4), y=round((y + .5) / h, 4)))
        col = COLOURS[len(found) % 6]
        cs, _ = cv2.findContours(one, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        cv2.drawContours(photo, cs, -1, col, 1)
        at = (int(x) - 16, max(10, int(y)))
        cv2.putText(photo, str(t['i'])[-6:], at, 0, .36, (0, 0, 0), 3, cv2.LINE_AA)
        cv2.putText(photo, str(t['i'])[-6:], at, 0, .36, col, 1, cv2.LINE_AA)
    found.sort(key=lambda f: -f['pixels'])
    json.dump(found, open(f'what{n}.json', 'w'), indent=0)
    if out:
        cv2.imwrite(out, np.hstack([photo, sheet[:, w:]]), [cv2.IMWRITE_JPEG_QUALITY, 90])
    return found


import os
WHERE = os.path.dirname(os.path.abspath(__file__))
if __name__ == '__main__':
    n = int(sys.argv[1])
    for f in what(n, sys.argv[2] if len(sys.argv) > 2 else None)[:60]:
        print(f['id'], f['name'], f"{f['pixels']}px {f['away']}m at {f['x']},{f['y']}")
