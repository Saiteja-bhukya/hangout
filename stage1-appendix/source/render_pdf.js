// Print the appendix scene to a static 16:9 PDF (scaled to the deck's 960 × 540 pt by appx/links.py).
//   node appx/render_pdf.js <scene.json> <out.pdf> "<title>"
// Each page is drawn by the deck's own player in its final state, copied into a print layout and
// printed by Chromium, so text stays as text (searchable, sharp at any zoom); appx/links.py then adds
// a clickable link over every source URL. Nothing moves: there is no animation or transition in a PDF.
'use strict';
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const [sceneFile, out, docTitle] = process.argv.slice(2);
const scene = JSON.parse(fs.readFileSync(sceneFile, 'utf8'));
// IA pieces are drawn into the PDF from the original vector file by appx/links.py, not printed as PNGs
scene.slides.forEach((s) => { s.els = s.els.filter((e) => !e.vec); });
const clipsDir = path.join(__dirname, '..', 'out_clips');
const clipMeta = JSON.parse(fs.readFileSync(path.join(clipsDir, 'clips.json'), 'utf8'));
const ICON_DIR = path.join(path.dirname(require.resolve('lucide-static/package.json')), 'icons');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const names = new Set();
const walk = (els) => els.forEach((e) => { if (e.k === 'icon') names.add(e.icon); if (e.kids) walk(e.kids); });
scene.slides.forEach((s) => walk(s.els));
const icons = {};
for (const n of names) icons[n] = fs.readFileSync(path.join(ICON_DIR, n + '.svg'), 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/\s*class="[^"]*"/, '').trim();
// same stage CSS as the deck preview; each page prints at its native 1920 × 1080 px and appx/links.py
// then scales the PDF pages to 960 × 540 pt, the deck PDF's page size
// print with TrueType copies of the deck's Inter fonts (appx/otf2ttf.py): Chromium embeds the CFF
// originals as Type 3 fonts with an upside-down font box, which some PDF viewers clip or drop
const FONTS = path.join(__dirname, 'fonts');
const face = (fam, wt, file) => `@font-face{font-family:'${fam}';font-weight:${wt};font-style:normal;src:url('file://${path.join(FONTS, file)}') format('truetype')}`;
const fontCSS = [face('Inter', 400, 'Inter-Regular.ttf'), face('Inter', 600, 'Inter-SemiBold.ttf'), face('Inter', 700, 'Inter-Bold.ttf'), face('Inter Display', 700, 'InterDisplay-Bold.ttf')].join('\n');
const css = `${fontCSS}
@page{size:1920px 1080px;margin:0}
html,body{margin:0;padding:0;background:#fff}
#stage,.stagec{position:relative;width:1920px;height:1080px;overflow:hidden;background:#fff;-webkit-font-smoothing:antialiased;font-feature-settings:'cv11','ss01'}
.pg{position:relative;width:1920px;height:1080px;overflow:hidden;break-after:page}
.pg:last-child{break-after:auto}
.pg .stagec{position:absolute;left:0;top:0}
.slide{position:absolute;left:0;top:0;width:1920px;height:1080px}
.el{position:absolute;box-sizing:border-box}
.shape{position:absolute;box-sizing:border-box}
.twrap{position:absolute;inset:0}
.tx{position:absolute;inset:0;display:flex;flex-direction:column}
.media{position:absolute;inset:0;width:100%;height:100%;display:block}
a.lk{position:absolute;display:block;z-index:50}`;
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(docTitle)}</title><style>${css}</style></head><body><div id="stage"></div><div id="pages"></div>
<script>window.SCENE=${JSON.stringify(scene)};window.CLIPMETA=${JSON.stringify(clipMeta)};window.CLIPDIR=${JSON.stringify(path.resolve(clipsDir))};window.ICONS=${JSON.stringify(icons)};</script>
<script>${fs.readFileSync(path.join(__dirname, '..', 'player', 'player.js'), 'utf8')}</script></body></html>`;

(async () => {
  const htmlFile = path.join(path.dirname(path.resolve(sceneFile)), 'print.html');
  fs.writeFileSync(htmlFile, html);
  const browser = await chromium.launch();
  const pg = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  pg.on('pageerror', (e) => console.error('page error:', e.message));
  await pg.goto('file://' + htmlFile);
  await pg.evaluate(async () => { await Promise.all([['400', 'Inter'], ['600', 'Inter'], ['700', 'Inter'], ['700', 'Inter Display']].map(([w, f]) => document.fonts.load(`${w} 20px '${f}'`))); await document.fonts.ready; });
  const loaded = await pg.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight}`));
  if (loaded.length < 4) throw new Error('TrueType fonts not loaded: ' + loaded.join(', '));
  const n = await pg.evaluate(() => {
    const P = window.PLAYER, S = window.SCENE, pages = document.getElementById('pages'), stage = document.getElementById('stage');
    for (let k = 0; k < P.TL.length; k++) {
      P.renderAt(P.slideEnd(k));
      const c = stage.cloneNode(true);
      c.removeAttribute('id');
      c.className = 'stagec';
      // links are added to the finished PDF by appx/links.py, from the same boxes (Chromium drops some anchors)
      const wrap = document.createElement('div');
      wrap.className = 'pg';
      wrap.appendChild(c);
      pages.appendChild(wrap);
    }
    stage.style.display = 'none';
    return P.TL.length;
  });
  await pg.evaluate(async () => { await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; })))); await document.fonts.ready; });
  await pg.emulateMedia({ media: 'screen' });
  await pg.pdf({ path: out, preferCSSPageSize: true, printBackground: true, displayHeaderFooter: false, tagged: true });
  await browser.close();
  console.log('pdf', out, n, 'pages');
})().catch((e) => { console.error(e); process.exit(1); });
