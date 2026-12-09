// Build the Stage 1 deck (v3) from the batch specs.
//   node deck.js <out.pptx> <clipsDir> [lastBatch]
'use strict';
const fs = require('fs'), path = require('path');
const { write } = require('./pptx');
const { create } = require('./lib');
const OUT = process.argv[2] || 'out/hangout-stage1.pptx';
const CLIPS = process.argv[3] || path.join(__dirname, 'out_clips');
const LAST = Number(process.argv[4] || 1);
const L = create(CLIPS);
for (let b = 1; b <= LAST; b++) require(`./b${b}.js`)(L);
if (L.warn.length) { console.log('WARNINGS'); L.warn.forEach((w) => console.log('  ' + w)); }
(async () => {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const r = await write(L.deck, OUT, { title: 'HANGOUT: A Gamified Ecosystem for Real-World Entertainment (M.Tech Stage 1)' });
  const scene = L.deck.slides.map((s) => ({ els: s.els, fx: s.fx, transition: s.transition, hold: s.hold, bg: s.bg, notes: s.notes }));
  fs.writeFileSync(path.join(path.dirname(OUT), 'scene.json'), JSON.stringify({ W: 1920, H: 1080, C: L.C, slides: scene }, (k, v) => (k === 'buf' ? undefined : v)));
  console.log('wrote', OUT, L.deck.slides.length, 'slides', r || '');
})().catch((e) => { console.error(e); process.exit(1); });
