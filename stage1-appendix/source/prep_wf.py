# Make the 14 phone views for A4 and A5 from Wireframes.pdf.
#   python3 -I appx/prep_wf.py <Wireframes.pdf>
# Each wireframe page is a full scroll capture, 390 pt wide and 844 to 2179 pt tall. A phone shows
# 390 x 844 pt, so each view is the top of the screen plus its bottom bar (the nav bar or main button),
# exactly as the screen looks when it opens; screens with no bar keep their home-indicator strip.
import os, subprocess, sys, glob, tempfile
from PIL import Image
WF = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'wf')
PAGES = (7, 13, 19, 21, 28, 29, 31, 39, 41, 42, 62, 65, 71, 77)
VH = 1688                      # 844 pt at 144 dpi (2 px per pt)
FOOT = {7: 168, 19: 204, 28: 204, 29: 204, 31: 204, 39: 204, 41: 204}   # bar heights, from the line above each bar
HOME = 68                      # the home-indicator strip (34 pt)
os.makedirs(OUT, exist_ok=True)
tmp = tempfile.mkdtemp()
for p in PAGES:
    subprocess.run(['pdftoppm', '-f', str(p), '-l', str(p), '-r', '144', '-gray', '-png', WF, f'{tmp}/p{p}'], check=True, stderr=subprocess.DEVNULL)
    im = Image.open(glob.glob(f'{tmp}/p{p}-*.png')[0]).convert('L')
    W, H = im.size
    fb = FOOT.get(p, HOME)
    if H <= VH:
        v = im
    else:
        v = Image.new('L', (W, VH), 255)
        v.paste(im.crop((0, 0, W, VH - fb)), (0, 0))
        v.paste(im.crop((0, H - fb, W, H)), (0, VH - fb))
    v.save(f'{OUT}/p{p}.png', optimize=True)
    print(f'p{p}: {H // 2} pt tall -> top {(VH - fb) // 2} pt + bottom {fb // 2} pt')
