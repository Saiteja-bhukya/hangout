// Build the Chronoscope Stage 1 deck: node deck.js <out.pptx> [lastBatch]
'use strict';
const fs = require('fs'), path = require('path');
const { write } = require('./pptx');
const { create } = require('./lib');
const OUT = process.argv[2] || 'out/chronoscope-stage1.pptx';
const LAST = Number(process.argv[3] || 3);
const L = create();
for (let b = 1; b <= LAST; b++) require(`./b${b}.js`)(L);
if (L.warn.length) { console.log('WARNINGS'); L.warn.forEach((w) => console.log('  ' + w)); }
(async () => {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(path.join(path.dirname(OUT), 'crops.json'), JSON.stringify(L.crops, null, 1));
  const missing = L.crops.filter((c) => !fs.existsSync(c.out)).length;
  if (missing) console.log(`${missing} crop(s) missing: run python3 -I crop.py out/crops.json, then build again`);
  const r = await write(L.deck, OUT, { title: 'Chronoscope · Thesis Stage 1' });
  const scene = L.deck.slides.map((s) => ({ els: s.els, fx: s.fx, transition: s.transition, hold: s.hold, bg: s.bg, notes: s.notes }));
  fs.writeFileSync(path.join(path.dirname(OUT), 'scene.json'), JSON.stringify({ W: 1920, H: 1080, C: L.C, slides: scene }, (k, v) => (k === 'buf' ? undefined : v)));
  console.log('wrote', OUT, L.deck.slides.length, 'slides', JSON.stringify(r));
})().catch((e) => { console.error(e); process.exit(1); });
