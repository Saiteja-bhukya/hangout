// HANGOUT · M.Tech Thesis Stage 1 presentation (28 slides + appendix).
// One spec drives the PowerPoint file, the preview video and the Figma frames.
//   node stage1.js <out.pptx> <clipsDir>
'use strict';
const fs = require('fs'), path = require('path');
const { write } = require('./pptx');
const lib = require('./s1lib');

const OUT = process.argv[2] || path.join(__dirname, 'stage1.pptx');
const CLIPS = process.argv[3] || path.join(__dirname, 'out_clips');
const L = lib.create(CLIPS);
const parts = ['./stage1_a', './stage1_b', './stage1_c'].filter((p) => fs.existsSync(path.join(__dirname, p + '.js')));
for (const p of parts) require(p)(L);

// preview dwell: every entrance finished (and the clip played) + a beat to read
for (const s of L.deck.slides) {
  let end = 0;
  for (const f of s.fx) {
    if (f.fx === 'spin' || f.fx === 'pulse') continue;
    let e = f.delay + f.dur;
    if (f.fx === 'play') { const v = s.els.find((x) => x.name === f.name); e = f.delay + (v ? v.dur : 0); }
    end = Math.max(end, e);
  }
  s.hold = Math.max(s.hold && s.hold !== 4000 ? s.hold : 0, end + 2200, 4500);
}
(async () => {
  const r = await write(L.deck, OUT, { title: 'HANGOUT · M.Tech Thesis Stage 1' });
  const scene = L.deck.slides.map((s) => ({ els: s.els, fx: s.fx, transition: s.transition, hold: s.hold, bg: s.bg, notes: s.notes }));
  fs.writeFileSync(path.join(path.dirname(OUT), 'scene.json'), JSON.stringify({ W: 1920, H: 1080, C: lib.C, slides: scene }, (k, v) => (k === 'buf' ? undefined : v)));
  const total = L.deck.slides.reduce((a, s) => a + (s.transition.dur || 900) + s.hold, 0);
  console.log('wrote', OUT, r, 'preview', (total / 1000).toFixed(1), 's');
})().catch((e) => { console.error(e); process.exit(1); });
