# Measure the IA tree from a 288-dpi render (4 px per pt): stage header boxes, task boxes, the account row.
import sys, json
from PIL import Image
import numpy as np
Image.MAX_IMAGE_PIXELS = None
S = 4
def runs(v, minlen=1):
    out = []; i = 0; n = len(v)
    while i < n:
        if v[i]:
            j = i
            while j < n and v[j]: j += 1
            if j - i >= minlen: out.append((i, j))
            i = j
        else: i += 1
    return out
def geom(path, ncol):
    a = np.asarray(Image.open(path).convert('L')).astype(int)
    H, W = a.shape
    dark = a < 110
    cols = []
    for c in range(ncol):
        x0 = int((49 + 236 * c) * S)
        # header: dark border runs along the row through the header's middle
        hy = int(268 * S)
        r = runs(dark[hy, x0 - 4 * S: x0 + 236 * S])
        hx0 = (x0 - 4 * S + r[0][0]) / S
        # right border: last run before the next column's left border
        rr = [q for q in r if (x0 - 4 * S + q[0]) / S < hx0 + 228]
        hx1 = (x0 - 4 * S + rr[-1][1]) / S
        # header top/bottom along a column a little inside the left border
        vx = int((hx0 + 12) * S)
        vr = runs(dark[int(230 * S):int(300 * S), vx])
        hy0 = (230 * S + vr[0][0]) / S; hy1 = (230 * S + vr[-1][1]) / S
        # task boxes: the left border of the boxes is the darkest vertical line just right of the header's left edge
        best = None
        for x in range(int((hx0 + 8) * S), int((hx0 + 22) * S)):
            cnt = dark[int(300 * S):, x].sum()
            if best is None or cnt > best[1]: best = (x, cnt)
        bx = best[0]
        boxes = []
        for (s0, s1) in runs(dark[:, bx], 6 * S):
            if s0 < 295 * S: continue
            # extend over the rounded corners: find the top and bottom border rows a little inside the box
            # the top and bottom borders, a little inside the box: the dark runs nearest the ends of the left border
            ix = bx + 8 * S
            rs = [(q0 + s0 - 8 * S, q1 + s0 - 8 * S) for q0, q1 in runs(dark[s0 - 8 * S: s1 + 8 * S, ix])]
            tr = min(rs, key=lambda q: abs(q[0] - (s0 - 3 * S))); br = min(rs, key=lambda q: abs(q[1] - (s1 + 3 * S)))
            top = tr[0] / S; bot = br[1] / S
            boxes.append((round(top, 2), round(bot, 2)))
        # the box's right border
        my = int((boxes[0][0] + boxes[0][1]) / 2 * S)
        rb = runs(dark[my, bx: int((hx1 + 2) * S)])
        bx1 = (bx + rb[-1][1]) / S
        cols.append({'c': c, 'hdr': [hx0, hy0, hx1, hy1], 'box_x': [bx / S, bx1], 'boxes': boxes})
    bottom = max(c['boxes'][-1][1] for c in cols)
    # account row: everything inked below the columns, inside the frame
    reg = a[int((bottom + 8) * S): H - 20 * S, 20 * S: W - 20 * S] < 200
    ys = np.where(reg.any(axis=1))[0]; xs = np.where(reg.any(axis=0))[0]
    acc = [(20 * S + xs.min()) / S, (bottom + 8) + ys.min() / S, (20 * S + xs.max() + 1) / S, (bottom + 8) + (ys.max() + 1) / S]
    return {'size': [W / S, H / S], 'cols': cols, 'account': acc}
out = {}
for name, n in [('p1', 10), ('p2', 11)]:
    g = geom(f'iasrc/{name}_288.png', n)
    out[name] = g
    print(name, g['size'], 'account', g['account'], 'tasks', sum(len(c['boxes']) for c in g['cols']))
    for c in g['cols']:
        print('  ', c['c'], 'hdr', c['hdr'], 'box_x', c['box_x'], 'n', len(c['boxes']), c['boxes'][0], c['boxes'][-1])
json.dump(out, open('ia/geom.json', 'w'), indent=1)
