import sys, glob
from PIL import Image
files = sorted(glob.glob(sys.argv[1] + '/slide-*.png'))
cols, W, H, g = 8, 384, 216, 8
rows = (len(files) + cols - 1) // cols
sh = Image.new('RGB', (cols * (W + g) + g, rows * (H + g) + g), (200, 205, 212))
for i, f in enumerate(files):
    im = Image.open(f).convert('RGB').resize((W, H), Image.LANCZOS)
    sh.paste(im, (g + (i % cols) * (W + g), g + (i // cols) * (H + g)))
sh.save(sys.argv[2])
print(len(files))
