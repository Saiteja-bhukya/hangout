"""Cover-crop (or contain) each requested image to its frame's aspect: python3 -I crop.py out/crops.json"""
import json, os, sys
from PIL import Image
for c in json.load(open(sys.argv[1])):
    im = Image.open(c['src']).convert('RGBA' if c['src'].endswith('.png') else 'RGB')
    W, H = im.size; a = c['w'] / c['h']
    if c.get('contain'):
        k = min(c['w'] * 2 / W, c['h'] * 2 / H)
        im2 = im.resize((max(1, round(W * k)), max(1, round(H * k))), Image.LANCZOS) if k < 1 else im
        canvas = Image.new('RGBA', (max(im2.size[0], round(im2.size[1] * a)), max(im2.size[1], round(im2.size[0] / a))), (255, 255, 255, 0))
        canvas.paste(im2, ((canvas.size[0] - im2.size[0]) // 2, (canvas.size[1] - im2.size[1]) // 2))
        out = canvas
    else:
        if W / H > a: cw, ch = round(H * a), H
        else: cw, ch = W, round(W / a)
        x0 = round((W - cw) * c['fx']); y0 = round((H - ch) * c['fy'])
        out = im.crop((x0, y0, x0 + cw, y0 + ch))
        if out.size[0] > c['w'] * 2.2: out = out.resize((round(c['w'] * 2.2), round(c['w'] * 2.2 / a)), Image.LANCZOS)
    os.makedirs(os.path.dirname(c['out']), exist_ok=True)
    out.save(c['out'])
print('cropped', len(json.load(open(sys.argv[1]))))
