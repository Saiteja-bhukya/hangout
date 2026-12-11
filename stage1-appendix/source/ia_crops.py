# Cut the preview images for the IA pages from a 288-dpi render of HANGOUT_IA.pdf.
#   python3 -I appx/ia_crops.py <pieces.json>
# Each piece is a rectangle of an IA page (pt, top-left origin) drawn into a box on a slide (px).
# These PNGs are for the on-screen previews only: the PDF draws the same rectangles from the
# original vector page (appx/links.py), so the IA stays sharp at any zoom.
import json, os, subprocess, sys
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
S = 4  # px per pt in the render
pieces = json.load(open(sys.argv[1], encoding='utf-8'))
pages = {}
def render(n):
    f = os.path.join(HERE, 'iasrc', f'p{n}_288.png')
    if not os.path.exists(f):
        os.makedirs(os.path.dirname(f), exist_ok=True)
        subprocess.run(['pdftocairo', '-png', '-r', '288', '-gray', '-f', str(n), '-l', str(n), '-singlefile',
                        os.path.join(HERE, 'ia', 'HANGOUT_IA.pdf'), f[:-4]], check=True)
    return Image.open(f).convert('L')
for p in pieces:
    if p['page'] not in pages: pages[p['page']] = render(p['page'])
    x0, y0, x1, y1 = p['src']
    im = pages[p['page']].crop((round(x0 * S), round(y0 * S), round(x1 * S), round(y1 * S)))
    im = im.resize((max(1, round(p['w'] * 2)), max(1, round(p['h'] * 2))), Image.LANCZOS)
    os.makedirs(os.path.dirname(p['png']), exist_ok=True)
    im.save(p['png'], optimize=True)
print('ia crops', len(pieces))
