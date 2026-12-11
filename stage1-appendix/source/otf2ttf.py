# Convert the deck's Inter fonts (OpenType/CFF) to TrueType outlines for printing the appendix.
#   python3 -I appx/otf2ttf.py <out dir> <font.otf> ...
# Chromium embeds CFF fonts in a PDF as Type 3 fonts with an upside-down font box, which some PDF
# viewers clip or drop. TrueType fonts are embedded as standard CID fonts that every viewer reads.
# Same glyphs (curves converted within 1 font unit of 2048), same widths, kerning and features.
import os, sys
from fontTools.ttLib import TTFont, newTable
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.ttGlyphPen import TTGlyphPen

def convert(src, dst, max_err=1.0):
    f = TTFont(src)
    assert f.sfntVersion == 'OTTO' and 'CFF ' in f, src
    order = f.getGlyphOrder()
    gs = f.getGlyphSet()
    glyphs = {}
    for name in order:
        pen = TTGlyphPen(gs)
        gs[name].draw(Cu2QuPen(pen, max_err, reverse_direction=True))
        glyphs[name] = pen.glyph()
    f['loca'] = newTable('loca')
    f['glyf'] = glyf = newTable('glyf')
    glyf.glyphOrder = order
    glyf.glyphs = glyphs
    del f['CFF ']
    if 'VORG' in f:
        del f['VORG']
    glyf.compile(f)
    for name in order:  # left side bearings follow the new outlines
        adv, _ = f['hmtx'].metrics[name]
        g = glyf[name]
        f['hmtx'].metrics[name] = (adv, g.xMin if hasattr(g, 'xMin') else 0)
    maxp = f['maxp'] = newTable('maxp')
    maxp.tableVersion = 0x00010000
    for k in ('maxZones', 'maxTwilightPoints', 'maxStorage', 'maxFunctionDefs', 'maxInstructionDefs',
              'maxStackElements', 'maxSizeOfInstructions', 'maxComponentElements'):
        setattr(maxp, k, 1 if k == 'maxZones' else 0)
    post = f['post']
    post.formatType = 2.0
    post.extraNames = []
    post.mapping = {}
    post.glyphOrder = order
    f['head'].indexToLocFormat = 0
    f.sfntVersion = '\x00\x01\x00\x00'
    f.save(dst)
    # recompile once more so maxp and head bounds are computed from the saved glyf table
    g = TTFont(dst); g.save(dst)

out = sys.argv[1]
os.makedirs(out, exist_ok=True)
for src in sys.argv[2:]:
    dst = os.path.join(out, os.path.splitext(os.path.basename(src))[0] + '.ttf')
    convert(src, dst)
    print('font', dst)
