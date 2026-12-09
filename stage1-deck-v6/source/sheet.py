import sys, glob
from PIL import Image
files = sys.argv[3:] if len(sys.argv) > 3 else sorted(glob.glob(sys.argv[1] + '/slide-*.png'))
cols, W, H = 2, 960, 540
rows = (len(files) + cols - 1) // cols
im = Image.new('RGB', (cols * W + (cols - 1) * 8, rows * H + (rows - 1) * 8), (200, 205, 210))
for k, f in enumerate(files):
    t = Image.open(f).convert('RGB').resize((W, H), Image.LANCZOS)
    im.paste(t, ((k % cols) * (W + 8), (k // cols) * (H + 8)))
im.save(sys.argv[2])
