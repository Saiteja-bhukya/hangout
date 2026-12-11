# Add a clickable link over every source URL in the appendix PDF, and set its metadata.
#   python3 -I appx/links.py <scene.json> <in.pdf> <out.pdf> "<title>" "<author>"
# Pages are scaled to 960 x 540 pt; link boxes come from the scene (1920 x 1080 units), so x 0.5.
import json, sys
from pypdf import PdfReader, PdfWriter
from pypdf.generic import ArrayObject, DictionaryObject, FloatObject, NameObject, NumberObject, TextStringObject

scene_f, src, out, title, author = sys.argv[1:6]
scene = json.load(open(scene_f, encoding='utf-8'))
r = PdfReader(src)
w = PdfWriter(clone_from=r)
n = 0
for i, (page, s) in enumerate(zip(w.pages, scene['slides'])):
    # Chromium prints 1920 x 1080 px as 1440 x 810 pt; scale every page to the deck's 960 x 540 pt
    f = 960 / float(page.mediabox.width)
    if abs(f - 1) > 1e-6:
        page.scale_by(f)
    W, H = float(page.mediabox.width), float(page.mediabox.height)
    assert abs(W - 960) < 0.01 and abs(H - 540) < 0.01, (W, H)
    k = W / scene['W']
    for l in s.get('links', []):
        x0, y0 = l['x'] * k, H - (l['y'] + l['h']) * k
        x1, y1 = (l['x'] + l['w']) * k, H - l['y'] * k
        a = DictionaryObject({
            NameObject('/Type'): NameObject('/Annot'), NameObject('/Subtype'): NameObject('/Link'),
            NameObject('/Rect'): ArrayObject([FloatObject(round(v, 2)) for v in (x0, y0, x1, y1)]),
            NameObject('/Border'): ArrayObject([NumberObject(0), NumberObject(0), NumberObject(0)]),
            NameObject('/A'): DictionaryObject({NameObject('/S'): NameObject('/URI'), NameObject('/URI'): TextStringObject(l['href'])}),
        })
        w.add_annotation(page_number=i, annotation=a)
        n += 1
w.add_metadata({'/Title': title, '/Author': author})
with open(out, 'wb') as f:
    w.write(f)
print(out, len(w.pages), 'pages,', n, 'links')
