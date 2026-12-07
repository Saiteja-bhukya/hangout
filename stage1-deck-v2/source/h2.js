// HANGOUT · M.Tech Thesis Stage 1 presentation, v2. One spec drives the PowerPoint file, the preview video and the PDF.
//   node h2.js <out.pptx> <clipsDir> [parts...]
'use strict';
const fs = require('fs'), path = require('path');
const { write } = require('./pptx');
const lib = require('./h2lib');

const OUT = process.argv[2] || path.join(__dirname, 'out', 'hangout-stage1.pptx');
const CLIPS = process.argv[3] || path.join(__dirname, 'out_clips');
const parts = process.argv.slice(4).length ? process.argv.slice(4) : ['b1a', 'b1b'];
const L = lib.create(CLIPS);
for (const p of parts) if (fs.existsSync(path.join(__dirname, p + '.js'))) require('./' + p)(L);

// preview dwell: every entrance finished (and the clip played) + a beat to read
for (const s of L.deck.slides) {
  let end = 0;
  for (const f of s.fx) {
    let e = f.delay + f.dur;
    if (f.fx === 'play') { const v = s.els.find((x) => x.name === f.name); e = f.delay + (v ? v.dur : 0); }
    end = Math.max(end, e);
  }
  s.hold = Math.max(end + 2600, 4200);
}
if (L.warn.length) console.log('WARN\n' + L.warn.join('\n'));
(async () => {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const r = await write(L.deck, OUT, { title: 'HANGOUT: M.Tech Thesis Stage 1' });
  const scene = L.deck.slides.map((s) => ({ els: s.els, fx: s.fx, transition: s.transition, hold: s.hold, bg: s.bg, notes: s.notes }));
  fs.writeFileSync(path.join(path.dirname(OUT), 'scene.json'), JSON.stringify({ W: 1920, H: 1080, C: lib.C, slides: scene }, (k, v) => (k === 'buf' ? undefined : v)));
  const total = L.deck.slides.reduce((a, s) => a + (s.transition.dur || 900) + s.hold, 0);
  console.log('wrote', OUT, r, L.deck.slides.length, 'slides, preview', (total / 1000).toFixed(1), 's');
})().catch((e) => { console.error(e); process.exit(1); });
