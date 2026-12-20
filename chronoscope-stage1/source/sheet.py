import sys, glob
from PIL import Image
src, out, a, b = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
files = [f'{src}/slide-{i:02d}.png' for i in range(a, b + 1)]
ims = [Image.open(f) for f in files]
w, h = 960, 540; cols = 2
rows = (len(ims) + cols - 1) // cols
S = Image.new('RGB', (cols * w + (cols + 1) * 8, rows * h + (rows + 1) * 8), (120, 120, 120))
for i, im in enumerate(ims):
    im = im.convert('RGB').resize((w, h), Image.LANCZOS)
    S.paste(im, (8 + (i % cols) * (w + 8), 8 + (i // cols) * (h + 8)))
S.save(out)
