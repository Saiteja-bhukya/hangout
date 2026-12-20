import sys, glob, io
from PIL import Image
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader

src, out = sys.argv[1], sys.argv[2]
title = sys.argv[3] if len(sys.argv) > 3 else 'HANGOUT: M.Tech Stage 1 presentation'
first, last = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (1, 99)
files = [f for f in sorted(glob.glob(f'{src}/slide-*.png')) if first <= int(f.rsplit('-', 1)[1][:-4]) <= last]
c = canvas.Canvas(out, pagesize=(960, 540))
c.setTitle(title)
c.setAuthor(sys.argv[6] if len(sys.argv) > 6 else '')
for f in files:
    im = Image.open(f).convert('RGB')
    buf = io.BytesIO()
    im.save(buf, 'JPEG', quality=92, optimize=True)
    buf.seek(0)
    c.drawImage(ImageReader(buf), 0, 0, 960, 540)
    c.showPage()
c.save()
print(out, len(files), 'pages')
