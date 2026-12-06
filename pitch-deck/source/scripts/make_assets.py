"""Glow orbs + phone screens with rounded corners. Usage: python make_assets.py <buildDir>"""
import sys, os
from PIL import Image, ImageDraw, ImageFilter
b = sys.argv[1]
out = os.path.join(b, 'assets'); os.makedirs(out, exist_ok=True)

def orb(name, hex_, size=900, strength=0.85):
    r, g, bl = int(hex_[0:2], 16), int(hex_[2:4], 16), int(hex_[4:6], 16)
    im = Image.new('RGBA', (size, size), (r, g, bl, 0))
    px = im.load(); c = (size - 1) / 2
    for y in range(size):
        for x in range(size):
            d = ((x - c) ** 2 + (y - c) ** 2) ** 0.5 / c
            if d < 1:
                a = (1 - d) ** 2.2 * strength
                px[x, y] = (r, g, bl, int(a * 255))
    im.save(os.path.join(out, f'orb_{name}.png'))

orb('coral', 'FF5A36'); orb('violet', '8B6CFF'); orb('sun', 'FFC23D', strength=0.7)

# Screens: round the corners so they sit inside a rounded phone frame.
sdir = os.path.join(out, 'screens'); rdir = os.path.join(out, 'screens_round'); os.makedirs(rdir, exist_ok=True)
for f in os.listdir(sdir):
    im = Image.open(os.path.join(sdir, f)).convert('RGBA')
    w, h = im.size
    rad = int(w * 0.11)
    scale = 4
    mask = Image.new('L', (w * scale, h * scale), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w * scale - 1, h * scale - 1), radius=rad * scale, fill=255)
    mask = mask.resize((w, h), Image.LANCZOS)
    im.putalpha(mask)
    im.save(os.path.join(rdir, f))
print('ok', sorted(os.listdir(out)), sorted(os.listdir(rdir)))
