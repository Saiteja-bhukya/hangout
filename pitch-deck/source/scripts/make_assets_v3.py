"""Black + cyan assets: glow orbs, vignette and light streaks. Usage: python make_assets_v3.py <buildDir>"""
import sys, os
import numpy as np
from PIL import Image
out = os.path.join(sys.argv[1], 'assets'); os.makedirs(out, exist_ok=True)
rgb = lambda h: tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

def orb(name, hex_, strength, size=900):
    r, g, b = rgb(hex_)
    yy, xx = np.mgrid[0:size, 0:size]
    c = (size - 1) / 2
    d = np.sqrt((xx - c) ** 2 + (yy - c) ** 2) / c
    a = np.clip(1 - d, 0, 1) ** 2.2 * strength
    im = np.zeros((size, size, 4), np.uint8)
    im[..., 0], im[..., 1], im[..., 2], im[..., 3] = r, g, b, (a * 255).astype(np.uint8)
    Image.fromarray(im, 'RGBA').save(os.path.join(out, f'orb_{name}.png'))

orb('cyan', '00E5FF', 0.55); orb('blue', '2F6BFF', 0.7); orb('teal', '0A8FA6', 0.6)

# Vignette: transparent centre, near-black edges (sits above the grid, below everything else).
W, H = 1920, 1080
yy, xx = np.mgrid[0:H, 0:W]
d = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
a = np.clip((d - 0.35) / 0.95, 0, 1) ** 1.4 * 0.92
v = np.zeros((H, W, 4), np.uint8); v[..., 0], v[..., 1], v[..., 2] = 5, 8, 10; v[..., 3] = (a * 255).astype(np.uint8)
Image.fromarray(v, 'RGBA').save(os.path.join(out, 'vignette.png'))

# Light streak: bright head on the left, long fading tail, soft glow across its thickness.
L, T = 1600, 40
x = np.arange(L) / L
along = np.clip(x / 0.015, 0, 1) * (1 - x) ** 1.8
yy = (np.arange(T) - (T - 1) / 2) / (T / 2)
core = np.exp(-(yy / 0.12) ** 2)
glow = np.exp(-(yy / 0.5) ** 2) * 0.45
across = np.clip(core + glow, 0, 1)
alpha = np.outer(across, along)
st = np.zeros((T, L, 4), np.uint8)
whiten = np.outer(core, np.clip(1 - x * 4, 0, 1))  # head and core run white-hot
cy = np.array(rgb('00E5FF'), float)
for k in range(3):
    st[..., k] = np.clip(cy[k] + (255 - cy[k]) * whiten, 0, 255).astype(np.uint8)
st[..., 3] = (np.clip(alpha, 0, 1) * 255).astype(np.uint8)
h = Image.fromarray(st, 'RGBA'); h.save(os.path.join(out, 'streak_h.png'))
h.rotate(-90, expand=True).save(os.path.join(out, 'streak_v.png'))  # head on top
print('ok', sorted(f for f in os.listdir(out) if f.endswith('.png')))
