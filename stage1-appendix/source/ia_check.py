# Check that every text line of the IA tree is drawn exactly once in the appendix, and list any that are not.
import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pypdf import PdfReader
from pypdf.generic import ContentStream
scene = json.load(open(sys.argv[1], encoding='utf-8'))
r = PdfReader(sys.argv[2])
def mul(a, b):
    return [a[0]*b[0]+a[1]*b[2], a[0]*b[1]+a[1]*b[3], a[2]*b[0]+a[3]*b[2], a[2]*b[1]+a[3]*b[3], a[4]*b[0]+a[5]*b[2]+b[4], a[4]*b[1]+a[5]*b[3]+b[5]]
pieces = [e['vec'] for s in scene['slides'] for e in s['els'] if e.get('vec')]
for pn in (1, 2):
    pg = r.pages[pn - 1]; H = float(pg.mediabox.height)
    ops = ContentStream(pg.get_contents(), r).operations
    # text blocks: anchor = translation of the first cm in each top-level block holding BT
    blocks, cur, d = [], [], 0
    for a, op in ops:
        if op == b'q': d += 1
        cur.append((a, op))
        if op == b'Q': d -= 1
        if d == 0: blocks.append(cur); cur = []
    texts = []
    for b in blocks:
        if not any(op == b'BT' for _, op in b): continue
        cm = next([float(v) for v in a] for a, op in b if op == b'cm')
        texts.append((cm[4], H - cm[5]))
    tree = [t for t in texts if t[1] > 245]
    cnt = []
    for (x, y) in tree:
        n = sum(1 for p in pieces if p['page'] == pn and p['src'][0] - 0.5 <= x <= p['src'][2] + 0.5 and p['src'][1] - 0.5 <= y <= p['src'][3] + 0.5)
        cnt.append(n)
    bad = [(t, n) for t, n in zip(tree, cnt) if n != 1]
    print(f'page {pn}: {len(texts)} text blocks, {len(tree)} in the tree, drawn once: {cnt.count(1)}, problems: {bad[:10]}')
