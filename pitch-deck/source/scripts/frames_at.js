// node frames_at.js <outDir> <slideIdx(1-based, incoming)> -> frames at 15..90% of that transition
const path = require('path'), fs = require('fs');
(async () => {
  const { chromium } = require('playwright');
  const [outDir, idx] = [process.argv[2], Number(process.argv[3])];
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('pageerror', (e) => console.error('page error:', e.message));
  await page.goto('file://' + path.join(outDir, 'index.html'));
  await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  const sg = (await page.evaluate(() => window.SCHEDULE))[idx - 1];
  const dir = path.join(outDir, 'seq'); fs.mkdirSync(dir, { recursive: true });
  for (const [k, f] of [0.15, 0.3, 0.45, 0.6, 0.75, 0.9].entries()) {
    await page.evaluate((t) => window.renderAt(t), sg.transStart + (sg.animStart - sg.transStart) * f);
    await page.screenshot({ path: path.join(dir, `s${idx}_${k}.jpg`), type: 'jpeg', quality: 80 });
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
