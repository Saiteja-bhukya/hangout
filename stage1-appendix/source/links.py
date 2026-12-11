# Finish the appendix PDF: scale its pages to the deck's 960 x 540 pt, draw the information-architecture
# pieces from the original vector HANGOUT_IA.pdf, add a clickable link over every source URL, set metadata.
#   python3 -I appx/links.py <scene.json> <in.pdf> <out.pdf> "<title>" "<author>" [<HANGOUT_IA.pdf>]
# Scene boxes are in 1920 x 1080 units, so x 0.5 on the page.
#
# IA pieces: each is a rectangle of an IA page (pt, top-left origin) drawn into a box on a slide. A piece
# becomes a small form XObject that holds only the drawing groups and the text lines that fall in its
# rectangle (so every task's text is in the PDF once, and stays searchable), clipped to the rectangle by
# the form's bounding box. The groups themselves are the original objects, shared by all pieces.
import json, os, sys
from pypdf import PdfReader, PdfWriter
from pypdf.generic import (ArrayObject, ContentStream, DecodedStreamObject, DictionaryObject, FloatObject,
                           NameObject, NumberObject, TextStringObject)

scene_f, src, out, title, author = sys.argv[1:6]
ia_f = sys.argv[6] if len(sys.argv) > 6 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ia', 'HANGOUT_IA.pdf')
scene = json.load(open(scene_f, encoding='utf-8'))
r = PdfReader(src)
w = PdfWriter(clone_from=r)


def mul(a, b):  # PDF matrices [a b c d e f], a then b
    return [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2],
            a[2] * b[1] + a[3] * b[3], a[4] * b[0] + a[5] * b[2] + b[4], a[4] * b[1] + a[5] * b[3] + b[5]]


def apply(m, x, y):
    return m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]


class IASource:
    """One page of HANGOUT_IA.pdf, split into drawing groups (with bounding boxes) and text lines."""

    def __init__(self, reader, n):
        pg = reader.pages[n - 1]
        self.reader, self.H = reader, float(pg.mediabox.height)
        pres = pg['/Resources'].get_object()
        x1 = pres['/XObject']['/X1'].get_object()  # the drawing (boxes, lines), under the frame's mask
        xres = x1['/Resources'].get_object()
        self.bbcache = {}
        self.groups = []  # (ops, bbox or None)
        for ops in self.blocks(self.no_white(ContentStream(x1, reader).operations)):
            self.groups.append((ops, self.bbox(ops, [1, 0, 0, 1, 0, 0], xres)))
        # the groups the drawing calls (box fills and the text as outlines), also without their white fills
        groups = DictionaryObject()
        for name, ref in xres['/XObject'].items():
            xo = ref.get_object()
            st = DecodedStreamObject()
            cs = ContentStream(None, reader)
            cs.operations = self.no_white(ContentStream(xo, reader).operations)
            st.set_data(cs.get_data())
            for key, v in xo.items():
                if key not in ('/Length', '/Filter', '/DecodeParms'):
                    st[NameObject(key)] = v.clone(w)
            groups[NameObject(name)] = w._add_object(st.flate_encode())
        self.texts = []  # (ops, anchor) for each text line block on the page
        for ops in self.blocks(ContentStream(pg.get_contents(), reader).operations):
            if not any(op == b'BT' for _, op in ops):
                continue
            ctm = [1, 0, 0, 1, 0, 0]
            for a, op in ops:
                if op == b'cm':
                    ctm = mul([float(v) for v in a], ctm)
                    break
            # marked-content tags point into the source's structure tree; drop them
            ops = [(a, op) for a, op in ops if op not in (b'BDC', b'BMC', b'EMC')]
            # the visible text is the drawing's outlines; this text layer is for search only, so set it
            # invisible (render mode 3) in case a viewer draws its empty Type 3 glyphs with a stand-in font
            i = next(j for j, (_, op) in enumerate(ops) if op == b'BT')
            ops.insert(i + 1, ([NumberObject(3)], b'Tr'))
            self.texts.append((ops, apply(ctm, 0, 0)))
        # resources for the pieces: the drawing's groups and masks, the page's fonts and colour space
        res = DictionaryObject({
            NameObject('/XObject'): groups, NameObject('/ExtGState'): xres['/ExtGState'].clone(w),
            NameObject('/ColorSpace'): pres['/ColorSpace'].clone(w), NameObject('/Font'): pres['/Font'].clone(w),
        })
        self.res = w._add_object(res)

    @staticmethod
    def no_white(ops):
        """Drop white fills (the frame's background and each box's fill: white on a white page). Where
        pieces meet, a white fill under a border would show through the edge of the clip as a faint seam."""
        PAINT = {b'f', b'F', b'f*', b'B', b'B*', b'b', b'b*', b'S', b's', b'n'}
        PATH = {b'm', b'l', b'c', b'v', b'y', b're', b'h', b'W', b'W*'}
        out, path, fill, stack = [], [], None, []
        for a, op in ops:
            if op in PATH:
                path.append((a, op))
                continue
            if op in PAINT:
                white = fill is not None and all(float(v) >= 0.999 for v in fill)
                if op in (b'f', b'F', b'f*') and white and not any(o in (b'W', b'W*') for _, o in path):
                    path = []
                    continue
                out += path + [(a, op)]
                path = []
                continue
            if op == b'q':
                stack.append(fill)
            elif op == b'Q':
                fill = stack.pop()
            elif op in (b'scn', b'sc', b'rg'):
                fill = list(a)
            elif op == b'g':
                fill = [a[0]] * 3
            out.append((a, op))
        return out

    @staticmethod
    def blocks(ops):
        """Top-level q ... Q blocks (and any lone operators) of a content stream."""
        out, cur, depth = [], [], 0
        for a, op in ops:
            if op == b'q':
                depth += 1
            cur.append((a, op))
            if op == b'Q':
                depth -= 1
            if depth == 0:
                out.append(cur)
                cur = []
        if cur:
            out.append(cur)
        return out

    def bbox(self, ops, ctm, res):
        """Bounding box (x0, y0, x1, y1, PDF units) of everything an operator list paints."""
        stack, box = [], [None]

        def grow(x, y):
            b = box[0]
            box[0] = [x, y, x, y] if b is None else [min(b[0], x), min(b[1], y), max(b[2], x), max(b[3], y)]

        for a, op in ops:
            if op == b'q':
                stack.append(ctm)
            elif op == b'Q':
                ctm = stack.pop()
            elif op == b'cm':
                ctm = mul([float(v) for v in a], ctm)
            elif op in (b'm', b'l'):
                grow(*apply(ctm, float(a[0]), float(a[1])))
            elif op == b'c':
                for i in (0, 2, 4):
                    grow(*apply(ctm, float(a[i]), float(a[i + 1])))
            elif op in (b'v', b'y'):
                for i in (0, 2):
                    grow(*apply(ctm, float(a[i]), float(a[i + 1])))
            elif op == b're':
                x, y, ww, hh = (float(v) for v in a)
                for px, py in ((x, y), (x + ww, y), (x, y + hh), (x + ww, y + hh)):
                    grow(*apply(ctm, px, py))
            elif op == b'Do':
                xo = res['/XObject'][a[0]].get_object()
                key = id(xo)
                if key not in self.bbcache:
                    m = [float(v) for v in xo.get('/Matrix', [1, 0, 0, 1, 0, 0])]
                    self.bbcache[key] = self.bbox(ContentStream(xo, self.reader).operations, m, xo['/Resources'].get_object())
                b = self.bbcache[key]
                if b:
                    for px, py in ((b[0], b[1]), (b[2], b[1]), (b[0], b[3]), (b[2], b[3])):
                        grow(*apply(ctm, px, py))
        return box[0]

    def piece(self, rect):
        """A form XObject that draws the rectangle [x0, y0, x1, y1] (pt, top-left origin) of this page."""
        x0, y0, x1, y1 = rect
        bx = [x0, self.H - y1, x1, self.H - y0]  # the same rectangle in PDF units
        hit = lambda b: b is None or not (b[2] < bx[0] or b[0] > bx[2] or b[3] < bx[1] or b[1] > bx[3])
        ops = [([NameObject('/C1')], b'CS'), ([NameObject('/C1')], b'cs')]
        for g, b in self.groups:
            if hit(b):
                ops += g
        n_text = 0
        for t, (ax, ay) in self.texts:  # a text line belongs to the piece its frame's corner falls in
            if bx[0] - 0.5 <= ax <= bx[2] + 0.5 and bx[1] - 0.5 <= ay <= bx[3] + 0.5:
                ops += t
                n_text += 1
        cs = ContentStream(None, self.reader)
        cs.operations = ops
        st = DecodedStreamObject()
        st.set_data(cs.get_data())
        st.update({NameObject('/Type'): NameObject('/XObject'), NameObject('/Subtype'): NameObject('/Form'),
                   NameObject('/BBox'): ArrayObject([FloatObject(round(v, 3)) for v in bx]), NameObject('/Resources'): self.res})
        st = st.flate_encode()
        return w._add_object(st), bx, n_text


ia_reader, ia_src, n_pieces, n_text = None, {}, 0, 0
n = 0
for i, (page, s) in enumerate(zip(w.pages, scene['slides'])):
    # Chromium prints 1920 x 1080 px as 1440 x 810 pt; scale every page to the deck's 960 x 540 pt
    f = 960 / float(page.mediabox.width)
    if abs(f - 1) > 1e-6:
        page.scale_by(f)
    W, H = float(page.mediabox.width), float(page.mediabox.height)
    assert abs(W - 960) < 0.01 and abs(H - 540) < 0.01, (W, H)
    k = W / scene['W']
    # IA pieces, drawn over the page in scene order
    vec = [e for e in s['els'] if e.get('vec')]
    if vec:
        if ia_reader is None:
            ia_reader = PdfReader(ia_f)
        res = page['/Resources'].get_object()
        if '/XObject' not in res:
            res[NameObject('/XObject')] = DictionaryObject()
        xd = res['/XObject'].get_object()
        draw = []
        for j, e in enumerate(vec):
            pn = e['vec']['page']
            if pn not in ia_src:
                ia_src[pn] = IASource(ia_reader, pn)
            ref, bx, nt = ia_src[pn].piece(e['vec']['src'])
            name = f'/IA{i + 1}_{j + 1}'
            xd[NameObject(name)] = ref
            x0, y0, x1, y1 = e['vec']['src']
            sx, sy = e['w'] / (x1 - x0), e['h'] / (y1 - y0)  # scene px per IA pt
            # IA PDF point (u, v) -> page: x = k(X + (u - x0) sx), y = H - k(Y + (Hs - v - y0) sy)
            Hs = ia_src[pn].H
            cm = [k * sx, 0, 0, k * sy, k * (e['x'] - x0 * sx), H - k * (e['y'] + (Hs - y0) * sy)]
            draw.append('q {} cm {} Do Q'.format(' '.join(f'{v:.6f}' for v in cm), name))
            n_pieces += 1
            n_text += nt
        old = page.get_contents().get_data()
        st = DecodedStreamObject()
        st.set_data(b'q\n' + old + b'\nQ\n' + '\n'.join(draw).encode() + b'\n')
        page.replace_contents(st.flate_encode())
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
w.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)
with open(out, 'wb') as fo:
    w.write(fo)
print(out, len(w.pages), 'pages,', n, 'links,', n_pieces, 'IA pieces,', n_text, 'IA text lines')
