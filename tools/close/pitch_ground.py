# The ground under the wicket on the cricket field by Par Beach, every half metre along its right edge, middle and left edge: python tools/close/pitch_ground.py DTM.tif (1 m heights, cm) -> /tmp/close/wicket_ground.json. pitch.py reads it.
import json, sys, numpy as np, rasterio
A, B, MEAN = (3106.17, -5359.75), (3080.84, -5346.71), 29  # its ends (P807, P809 and P54); cm from the survey's zero to mean sea level
g = (rasterio.open(sys.argv[1]).read(1).astype(float) - MEAN) / 100
def at(x, z): x, z = x + 10000 - 0.5, z + 10000 - 0.5; i, j = int(x), int(z); a, b = x - i, z - j; return (g[j, i] * (1 - a) + g[j, i + 1] * a) * (1 - b) + (g[j + 1, i] * (1 - a) + g[j + 1, i + 1] * a) * b
d = np.subtract(B, A) / np.hypot(*np.subtract(B, A)); left = (d[1], -d[0])  # pitch.py's +y
rows = []
for y in (-1.4, 0, 1.4):
    h = np.array([at(A[0] + (B[0] - A[0]) * t + left[0] * y, A[1] + (B[1] - A[1]) * t + left[1] * y) for t in np.linspace(0, 1, 60)]); rows.append(np.convolve(np.pad(h, 1, 'edge'), np.ones(3) / 3, 'valid').round(3).tolist())
json.dump(rows, open('/tmp/close/wicket_ground.json', 'w'))
