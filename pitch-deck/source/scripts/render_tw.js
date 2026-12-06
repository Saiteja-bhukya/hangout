// Compile each screen's inline Tailwind config locally, then screenshot at 390x844 @2x.
// Usage: node render_tw.js <workDir> <outDir> <name=/abs/code.html> ...
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
(async () => {
  const [work, outDir, ...pairs] = process.argv.slice(2);
  fs.mkdirSync(work, { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.route(/cdn\.tailwindcss\.com/, r => r.fulfill({ status: 200, contentType: 'application/javascript', body: 'window.tailwind={};' }));
  for (const p of pairs) {
    const [name, file] = p.split('=');
    const html = fs.readFileSync(file, 'utf8');
    const m = html.match(/tailwind\.config\s*=\s*(\{[\s\S]*?\});?\s*<\/script>/);
    if (!m) { console.log('no config', name); continue; }
    const cfg = path.join(work, name + '.config.js');
    fs.writeFileSync(cfg, `const c = ${m[1]};\nc.content = [${JSON.stringify(file)}];\nmodule.exports = c;\n`);
    const inp = path.join(work, 'in.css'); fs.writeFileSync(inp, '@tailwind base;@tailwind components;@tailwind utilities;');
    const out = path.join(work, name + '.css');
    execFileSync(path.join(__dirname, '..', 'node_modules', '.bin', 'tailwindcss'), ['-c', cfg, '-i', inp, '-o', out], { stdio: 'pipe' });
    const page = await ctx.newPage();
    await page.goto('file://' + file, { waitUntil: 'networkidle', timeout: 30000 }).catch(e => console.log('goto warn', name, e.message));
    await page.addStyleTag({ content: fs.readFileSync(out, 'utf8') });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(outDir, name + '.png'), clip: { x: 0, y: 0, width: 390, height: 844 } });
    console.log('rendered', name, getComputedStyleNote = await page.evaluate(() => getComputedStyle(document.body).fontFamily));
    await page.close();
  }
  await browser.close();
})();
