import sys, glob, io
from PIL import Image
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader

src, out = sys.argv[1], sys.argv[2]
files = sorted(glob.glob(f'{src}/slide-*.png'))
c = canvas.Canvas(out, pagesize=(960, 540))
c.setTitle('HANGOUT: M.Tech Stage 1 presentation (batch 1, slides 1-13)')
c.setAuthor('Sai Teja Bhukya')
for f in files:
    im = Image.open(f).convert('RGB')
    buf = io.BytesIO()
    im.save(buf, 'JPEG', quality=92, optimize=True)
    buf.seek(0)
    c.drawImage(ImageReader(buf), 0, 0, 960, 540)
    c.showPage()
c.save()
print(out, len(files), 'pages')
