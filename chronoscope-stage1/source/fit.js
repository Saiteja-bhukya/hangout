// Fit report: text that overflows its box, text boxes whose rendered text collides, elements off the canvas.
//   node fit.js <preview.html>
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto('file://' + process.argv[2]);
  await pg.evaluate(() => document.fonts.ready);
  const n = await pg.evaluate(() => window.PLAYER.TL.length);
  let issues = 0;
  for (let i = 0; i < n; i++) {
    await pg.evaluate((k) => window.PLAYER.renderAt(window.PLAYER.slideEnd(k)), i);
    const r = await pg.evaluate((k) => {
      const root = document.querySelectorAll('.slide')[k], out = [], boxes = [];
      for (const el of root.querySelectorAll('[data-n]')) {
        const tx = el.querySelector(':scope > .tx, :scope .tx');
        const nm = el.dataset.n;
        if (/_d\d+$|_m[tb]\w*$/.test(nm)) continue; // odometer strips and masks
        const er = el.getBoundingClientRect();
        if (er.width && (er.right > 1921 || er.bottom > 1081 || er.left < -1 || er.top < -1) && !/^vid_|glow/.test(nm)) out.push(`off-canvas ${nm} ${Math.round(er.left)},${Math.round(er.top)} ${Math.round(er.right)},${Math.round(er.bottom)}`);
        if (!tx) continue;
        const rects = [];
        const tw = document.createTreeWalker(tx, NodeFilter.SHOW_TEXT);
        for (let t = tw.nextNode(); t; t = tw.nextNode()) {
          if (!t.textContent.trim() || t.textContent === '\u200b') continue;
          const rg = document.createRange(); rg.selectNodeContents(t);
          for (const q of rg.getClientRects()) if (q.width > 0.5) rects.push(q);
        }
        if (!rects.length) continue;
        const u = rects.reduce((a, q) => ({ l: Math.min(a.l, q.left), t: Math.min(a.t, q.top), r: Math.max(a.r, q.right), b: Math.max(a.b, q.bottom) }), { l: 1e9, t: 1e9, r: -1e9, b: -1e9 });
        const pad = 3;
        if (u.r > er.right + pad || u.l < er.left - pad || u.b > er.bottom + 10) out.push(`overflow ${nm}: text ${Math.round(u.l)},${Math.round(u.t)}–${Math.round(u.r)},${Math.round(u.b)} box ${Math.round(er.left)},${Math.round(er.top)}–${Math.round(er.right)},${Math.round(er.bottom)}`);
        boxes.push({ nm, rects });
      }
      // collisions between rendered text lines of different elements
      for (let a = 0; a < boxes.length; a++) for (let c = a + 1; c < boxes.length; c++) {
        const A = boxes[a], B = boxes[c];
        if (A.nm.split('_')[0] === B.nm.split('_')[0] && /_[fs]\d+$/.test(A.nm) && /_[fs]\d+$/.test(B.nm)) continue;
        let hit = false;
        for (const p of A.rects) for (const q of B.rects) {
          const ox = Math.min(p.right, q.right) - Math.max(p.left, q.left), oy = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top);
          if (ox > 2 && oy > 4) hit = true;
        }
        if (hit) out.push(`text collision ${A.nm} × ${B.nm}`);
      }
      return out;
    }, i);
    if (r.length) { issues += r.length; console.log(`slide ${i + 1}:`); r.forEach((x) => console.log('  ' + x)); }
  }
  console.log(issues ? `${issues} issue(s)` : 'fit: no issues');
  await b.close();
})();
