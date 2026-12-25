# Saves a sheet with 256 colours. The palette is picked from the flat colours the sheet really uses,
# so brand pink stays exactly #FF385C and an orange juice pack does not turn red.
#   python3 -I shrink.py <in.png> <out.png>
import sys
from PIL import Image

im = Image.open(sys.argv[1]).convert("RGB")
counts = sorted(im.getcolors(1 << 24), reverse=True)
for step in (14, 10, 7, 4, 0):
    picked = []
    for n, c in counts[:40000]:
        if all((c[0] - p[0]) ** 2 + (c[1] - p[1]) ** 2 + (c[2] - p[2]) ** 2 > step * step for p in picked):
            picked.append(c)
            if len(picked) == 256:
                break
    if len(picked) == 256 or step == 0:
        break
pal = Image.new("P", (1, 1))
flat = [v for c in picked for v in c]
pal.putpalette(flat + flat[:3] * (256 - len(picked)))
im.quantize(palette=pal, dither=Image.Dither.NONE).save(sys.argv[2], optimize=True)
