"""Prepare the deck's raster images from the Thesis Review 1 PDF.

Usage: python3 -I prep_images.py <review1.pdf> <assets dir>
Needs pdfimages (Poppler), Pillow and numpy. Images are resampled (Lanczos with a light
unsharp mask); nothing is AI-upscaled, so no detail is invented in the microscope image
or the photos.
"""
import subprocess, sys, tempfile, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops

pdf, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
tmp = tempfile.mkdtemp()
subprocess.run(['pdfimages', '-png', pdf, os.path.join(tmp, 'im')], check=True)
I = lambda n: os.path.join(tmp, 'im-%03d.png' % n)

def up(im, size):
    return im.resize(size, Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.4, percent=55, threshold=2))

# fluorescence image (slide 3 of the PDF): trim border, square crop, 2x resample
f = Image.open(I(4)).convert('RGB'); w, h = f.size; f = f.crop((2, 2, w - 2, h - 2)); s = min(f.size)
f = f.crop(((f.size[0] - s) // 2, (f.size[1] - s) // 2, (f.size[0] - s) // 2 + s, (f.size[1] - s) // 2 + s))
up(f, (s * 2, s * 2)).save(os.path.join(out, 'fluor.png'))

# segmentation overlay for the report mock-up: threshold a smoothed green-dominance map
a = np.asarray(f).astype(int)
d = np.clip(a[..., 1] - np.maximum(a[..., 0], a[..., 2]), 0, 255).astype(np.uint8)
M = Image.fromarray(d).filter(ImageFilter.GaussianBlur(4)).point(lambda v: 255 if v > 9 else 0)
M = M.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(5))
gray = f.convert('L').convert('RGB'); gray = Image.blend(gray, Image.new('RGB', gray.size, (0, 0, 0)), 0.15)
ov = Image.composite(Image.blend(gray, Image.new('RGB', gray.size, (8, 228, 8)), 0.66), gray, M)
edge = ImageChops.subtract(M.filter(ImageFilter.MaxFilter(3)), M.filter(ImageFilter.MinFilter(3)))
ov = Image.composite(Image.new('RGB', gray.size, (255, 255, 255)), ov, edge.point(lambda v: 255 if v > 0 else 0))
up(ov, (s * 2, s * 2)).save(os.path.join(out, 'segment.png'))

# supervisor photos as circles
def circ(im, box, name):
    im = up(im.crop(box).convert('RGB'), (1000, 1000))
    mk = Image.new('L', (4000, 4000), 0); ImageDraw.Draw(mk).ellipse((0, 0, 3999, 3999), fill=255)
    im.putalpha(mk.resize((1000, 1000), Image.LANCZOS)); im.save(os.path.join(out, name))
circ(Image.open(I(18)), (0, 0, 345, 345), 'photo_rana.png')
circ(Image.open(I(15)), (0, 8, 200, 208), 'photo_soumya.png')

# IIT Hyderabad logo with its transparency mask
logo = Image.open(I(2)).convert('RGB'); logo.putalpha(Image.open(I(3)).convert('L'))
logo.save(os.path.join(out, 'iith_logo.png'))
print('done')
