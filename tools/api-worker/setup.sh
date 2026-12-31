#!/bin/bash
# Gets a fresh cloud machine ready to run API jobs: the libraries, the worker's own user, and the height survey in the form the photo tools read.
set -e
cd "$(dirname "$0")/../.."
export PIP_ROOT_USER_ACTION=ignore
pip install -q anthropic numpy scipy opencv-python-headless numba rasterio pillow shapely contourpy bpy 2>&1 | grep -v WARNING || true
[ -d node_modules ] || npm ci --silent
id apiworker >/dev/null 2>&1 || useradd --system --no-create-home --shell /bin/bash apiworker
mkdir -p /home/apiworker/survey /var/lib/apiworker/images
chmod 700 /var/lib/apiworker
python3 - <<'P'
import os, numpy as np, rasterio
for n in 'ds', 'dt':
    p = f'/home/apiworker/survey/{n}.npy'
    if not os.path.exists(p):
        a = rasterio.open(f'/mnt/project-files/scilly-data/lidar/{n}m_1m_cm.tif').read(1).astype(np.float32) / 100 - .29
        a[~(a > 0)] = 0
        np.save(p + '.part.npy', a)
        os.replace(p + '.part.npy', p)
P
echo ready
