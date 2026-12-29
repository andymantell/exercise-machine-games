"""How a kayaker holds the paddle, as src/scenery/paddler.js has it, for draping the shirt (bodies.py) and for looking. All in the body's own lengths."""
import numpy as np
unit = lambda v: np.asarray(v, float) / np.linalg.norm(v)
def frame(a, b): a = unit(a); b = np.asarray(b, float); b = unit(b - a * (b @ a)); return np.stack([a, b, np.cross(a, b)], 1)
def turned(a, b, c, d): return frame(c, d) @ frame(a, b).T  # the turn that takes direction a to c, and b as near as may be to d
def swing(a, b): a, b = unit(a), unit(b); v, c = np.cross(a, b), a @ b; x = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + x + x @ x / (1 + c)
def about(axis, t): a = unit(axis); x = np.array([[0, -a[2], a[1]], [a[2], 0, -a[0]], [-a[1], a[0], 0]]); return np.eye(3) + np.sin(t) * x + (1 - np.cos(t)) * x @ x
def part(r, k):  # a share of a turn
    t = np.arccos(np.clip((np.trace(r) - 1) / 2, -1, 1)); return np.eye(3) if t < 1e-6 else about(np.array([r[2, 1] - r[1, 2], r[0, 2] - r[2, 0], r[1, 0] - r[0, 1]]), t * k)
def twist(r, axis):  # how far a turn goes round an axis
    a = unit(axis); s = unit(np.cross(a, [0.31, 0.9, 0.3])); q = r @ s; q = q - a * (q @ a); return np.arctan2(np.cross(s, q) @ a, s @ q)


def hold(at, grip, little, mid, along, reach, lean=0.12):
    """Turns and places of every bone with the hands on a shaft through mid along `along`, each `reach` out from it: {bone: (turn, joint at rest, joint posed)}"""
    I = np.eye(3); T = about([1, 0, 0], lean); O = at['torso']; go = lambda p: T @ (p - O) + O; out = {'torso': (T, O, O), 'neck': (part(T, 0.5), at['neck'], go(at['neck']))}; out['head'] = (I, at['head'], part(T, 0.5) @ (at['head'] - at['neck']) + go(at['neck']))
    for s, k in (('L', 1), ('R', -1)):
        a, b, c = at[f'upper{s}'], at[f'fore{s}'], at[f'hand{s}']; la, lb = np.linalg.norm(b - a), np.linalg.norm(c - b); sh = go(a); g = mid + unit(along) * k * reach; x = unit(along) * k; y = g - sh - [0, 0.1, 0]
        for _ in range(4):
            y = unit(y - x * (y @ x)); H = turned(little[s], c - grip[s], x, -y); w = g - H @ (grip[s] - c); d = w - sh; l = min(np.linalg.norm(d), (la + lb) * 0.995); d = unit(d); q = (l * l + la * la - lb * lb) / (2 * l); hint = np.array([k * 0.6, -1, -0.25]); hint = unit(hint - d * (hint @ d)); e = sh + d * q + hint * np.sqrt(max(0, la * la - q * q)); y = w - e
        F0, F1 = c - b, w - e; hr, hp = np.cross(b - a, c - b), np.cross(e - sh, w - e); arm = turned(b - a, hr, e - sh, hp); fore = turned(F0, hr, F1, hp); up = T @ swing(b - a, T.T @ (e - sh)); tw = twist(H @ fore.T, F1)
        out.update({f'sho{s}': (T @ part(T.T @ up, 0.5), a, sh), f'upper{s}': (up, a, sh), f'arm{s}': (arm, a, sh), f'fore{s}': (fore, b, e), f'turn{s}': (about(F1, tw / 2) @ fore, b, e), f'hand{s}': (H, c, w)})
        a, b, c = at[f'thigh{s}'], at[f'shin{s}'], at[f'foot{s}']; la, lb = np.linalg.norm(b - a), np.linalg.norm(c - b); hip = a; toe = O + [k * 0.16, -0.02, 0.86]; d = toe - hip; l = min(np.linalg.norm(d), (la + lb) * 0.995); d = unit(d); q = (l * l + la * la - lb * lb) / (2 * l); hint = np.array([k * 0.12, 1, 0]); hint = unit(hint - d * (hint @ d)); knee = hip + d * q + hint * np.sqrt(max(0, la * la - q * q)); X = np.array([1.0, 0, 0])
        out.update({f'thigh{s}': (turned(b - a, X, knee - hip, X), a, hip), f'shin{s}': (turned(c - b, X, toe - knee, X), b, knee), f'foot{s}': (about(X, -0.95), c, toe)})
    return out


def skinned(v, w, bones, pose, back=False):
    M = np.zeros((len(bones), 3, 4))
    for i, b in enumerate(bones): r, rest, now = pose[b]; M[i, :, :3] = r; M[i, :, 3] = now - r @ rest
    m = np.einsum('ij,jkl->ikl', w, M)
    return np.einsum('ikl,il->ik', np.linalg.inv(m[:, :, :3]), v - m[:, :, 3]) if back else np.einsum('ikl,il->ik', m[:, :, :3], v) + m[:, :, 3]
