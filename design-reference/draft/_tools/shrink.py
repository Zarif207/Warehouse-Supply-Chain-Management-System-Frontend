# Saves a sheet with 256 colours. The palette is picked from the flat colours the sheet really uses,
# so brand pink stays exactly #FF385C and an orange juice pack does not turn red.
#   python3 -I shrink.py <in.png> <out.png>
import sys
import numpy as np
from PIL import Image

im = Image.open(sys.argv[1]).convert("RGB")
counts = sorted(im.getcolors(1 << 24), reverse=True)
for step in (14, 10, 7, 4, 0):
    picked = [c for _, c in counts[:70]]
    for n, c in counts[70:40000]:
        if all((c[0] - p[0]) ** 2 + (c[1] - p[1]) ** 2 + (c[2] - p[2]) ** 2 > step * step for p in picked):
            picked.append(c)
            if len(picked) == 256:
                break
    if len(picked) == 256 or step == 0:
        break
# Pillow maps to a given palette by rough cells, which tints white. Map every colour exactly instead.
px = np.asarray(im, dtype=np.uint32)
key = (px[..., 0] << 16) | (px[..., 1] << 8) | px[..., 2]
used, back = np.unique(key, return_inverse=True)
rgb = np.stack([used >> 16, used >> 8 & 255, used & 255], 1).astype(np.int32)
near = np.concatenate([((part[:, None] - np.array(picked, dtype=np.int32)[None]) ** 2).sum(2).argmin(1) for part in np.array_split(rgb, max(1, len(rgb) // 4000))])
out = Image.fromarray(near[back].reshape(key.shape).astype(np.uint8), "P")
out.putpalette([v for c in picked for v in c])
out.save(sys.argv[2], optimize=True)
