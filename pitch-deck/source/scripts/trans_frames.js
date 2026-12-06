// Capture frames at 25/50/75% through every transition: node trans_frames.js <outDir>
const path = require('path'), fs = require('fs');
(async () => {
  const { chromium } = require('playwright');
  const outDir = process.argv[2];
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.error('page error:', e.message));
  await page.goto('file://' + path.join(outDir, 'index.html'));
  await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  const sched = await page.evaluate(() => window.SCHEDULE);
  console.log('total', (await page.evaluate(() => window.TOTAL)).toFixed(1), 's; starts', sched.map((s) => s.transStart.toFixed(2)).join(' '));
  const dir = path.join(outDir, 'trans'); fs.mkdirSync(dir, { recursive: true });
  for (let i = 1; i < sched.length; i++) {
    const a = sched[i].transStart, b = sched[i].animStart;
    for (const [k, f] of [0.25, 0.5, 0.75].entries()) {
      await page.evaluate((t) => window.renderAt(t), a + (b - a) * f);
      await page.screenshot({ path: path.join(dir, `t${String(i).padStart(2, '0')}_${k}.jpg`), type: 'jpeg', quality: 80, clip: { x: 0, y: 0, width: 1920, height: 1080 } });
    }
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
