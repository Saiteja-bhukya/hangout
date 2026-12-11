# Draw a soft shadow as a PNG with transparency: a rounded rectangle blurred like a CSS box-shadow.
#   python3 -I appx/shadow.py <out.png> <w> <h> <radius> <blur> <alpha> <hex colour>
# The PNG is (w + 2 pad) x (h + 2 pad) px at 2x, pad = 1.5 x blur. A picture with transparency looks
# the same in every PDF viewer, where a printed CSS shadow is drawn differently by some of them.
import sys
from PIL import Image, ImageDraw, ImageFilter
out, w, h, r, blur, a, col = sys.argv[1], *map(float, sys.argv[2:7]), sys.argv[7]
S, pad = 2, 1.5 * blur
W, H = round((w + 2 * pad) * S), round((h + 2 * pad) * S)
m = Image.new('L', (W, H), 0)
ImageDraw.Draw(m).rounded_rectangle([pad * S, pad * S, (pad + w) * S, (pad + h) * S], radius=r * S, fill=255)
m = m.filter(ImageFilter.GaussianBlur(radius=blur / 2 * S))  # CSS blur radius = 2 sigma
m = m.point(lambda v: round(v * a))
c = tuple(int(col[i:i + 2], 16) for i in (0, 2, 4))
img = Image.new('RGBA', (W, H), c + (0,))
img.putalpha(m)
img.save(out, optimize=True)
print('shadow', out, W, H)
