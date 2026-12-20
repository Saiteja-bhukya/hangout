// Render the deck preview from scene.json:
//   node render_preview.js <scene.json> <clipsDir> <out> [--fps 30] [--workers 4] [--scale 2]
//        [--stills t1,t2,...]   global times (ms) -> PNGs in <out>/
//        [--ends]               final state of every slide -> <out>/slide-NN.png
//        [--range a,b]          only frames a..b (debug)
const fs = require('fs'), path = require('path');
const { spawn, spawnSync } = require('child_process');
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const [sceneFile, clipsDir, out] = args;
const opt = (k, d) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : d; };
const fps = Number(opt('--fps', 30)), workers = Number(opt('--workers', 4)), scale = Number(opt('--scale', 2));
const scene = JSON.parse(fs.readFileSync(sceneFile, 'utf8'));
const clipMeta = JSON.parse(fs.readFileSync(path.join(clipsDir, 'clips.json'), 'utf8'));
const ICON_DIR = path.join(path.dirname(require.resolve('lucide-static/package.json')), 'icons');

function pageHTML() {
  const names = new Set();
  const walk = (els) => els.forEach((e) => { if (e.k === 'icon') names.add(e.icon); if (e.kids) walk(e.kids); });
  scene.slides.forEach((s) => walk(s.els));
  const icons = {};
  for (const n of names) icons[n] = fs.readFileSync(path.join(ICON_DIR, n + '.svg'), 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/\s*class="[^"]*"/, '').trim();
  const css = `html,body{margin:0;padding:0;background:#fff}
  #stage{position:relative;width:1920px;height:1080px;overflow:hidden;background:#fff;-webkit-font-smoothing:antialiased;font-feature-settings:'cv11','ss01'}
  .slide{position:absolute;left:0;top:0;width:1920px;height:1080px}
  .el{position:absolute;box-sizing:border-box}
  .shape{position:absolute;box-sizing:border-box}
  .twrap{position:absolute;inset:0}
  .tx{position:absolute;inset:0;display:flex;flex-direction:column}
  .media{position:absolute;inset:0;width:100%;height:100%;display:block}`;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div id="stage"></div>
<script>window.SCENE=${JSON.stringify(scene)};window.CLIPMETA=${JSON.stringify(clipMeta)};window.CLIPDIR=${JSON.stringify(path.resolve(clipsDir))};window.ICONS=${JSON.stringify(icons)};</script>
<script>${fs.readFileSync(path.join(__dirname, 'player.js'), 'utf8')}</script></body></html>`;
}

async function openPage(browser, htmlFile) {
  const pg = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: scale });
  pg.on('pageerror', (e) => console.error('page error:', e.message));
  pg.on('console', (m) => { if (m.type() === 'error') console.error('console:', m.text()); });
  await pg.goto('file://' + htmlFile);
  await pg.evaluate(() => document.fonts.ready);
  return pg;
}

(async () => {
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  const htmlFile = path.join(path.dirname(path.resolve(sceneFile)), 'preview.html');
  fs.writeFileSync(htmlFile, pageHTML());
  const stills = opt('--stills', null), ends = args.includes('--ends');
  if (stills || ends) {
    fs.mkdirSync(out, { recursive: true });
    const browser = await chromium.launch();
    const pg = await openPage(browser, htmlFile);
    const n = await pg.evaluate(() => window.PLAYER.TL.length);
    const list = stills ? stills.split(',').map((t) => [Number(t), `t${t}.png`]) : [];
    if (ends) for (let i = 0; i < n; i++) list.push([await pg.evaluate((k) => window.PLAYER.slideEnd(k), i), `slide-${String(i + 1).padStart(2, '0')}.png`]);
    for (const [t, f] of list) {
      await pg.evaluate((tt) => window.PLAYER.renderAt(tt), t);
      await pg.screenshot({ path: path.join(out, f), clip: { x: 0, y: 0, width: 1920, height: 1080 } });
    }
    console.log('stills', list.length);
    await browser.close();
    return;
  }
  // video: split frames across workers, each pipes JPEGs into its own encoder, then concat
  const probeB = await chromium.launch();
  const probe = await openPage(probeB, htmlFile);
  const total = await probe.evaluate(() => window.PLAYER.TOTAL);
  await probeB.close();
  let nF = Math.floor((total / 1000) * fps);
  let f0 = 0;
  const rg = opt('--range', null);
  if (rg) { [f0, nF] = rg.split(',').map(Number); }
  const per = Math.ceil((nF - f0) / workers);
  const tmp = path.join(path.dirname(path.resolve(out)), 'segs');
  fs.mkdirSync(tmp, { recursive: true });
  const t0 = Date.now();
  let done = 0;
  const jobs = Array.from({ length: workers }, (_, w) => (async () => {
    const a = f0 + w * per, b = Math.min(nF, a + per);
    if (a >= b) return null;
    const segFile = path.join(tmp, `seg${w}.mp4`);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
      '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16',
      '-profile:v', 'high', '-level', '5.2', '-g', String(fps * 2), '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-threads', '2', segFile], { stdio: ['pipe', 'inherit', 'inherit'] });
    const browser = await chromium.launch();
    const pg = await openPage(browser, htmlFile);
    for (let f = a; f < b; f++) {
      await pg.evaluate((tt) => window.PLAYER.renderAt(tt), (f * 1000) / fps);
      const buf = await pg.screenshot({ type: 'jpeg', quality: 94, clip: { x: 0, y: 0, width: 1920, height: 1080 } });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      done++;
      if (done % 150 === 0) console.log(`${done}/${nF - f0} frames, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    ff.stdin.end();
    await new Promise((r) => ff.on('close', r));
    await browser.close();
    return segFile;
  })());
  const segs = (await Promise.all(jobs)).filter(Boolean);
  const list = path.join(tmp, 'list.txt');
  fs.writeFileSync(list, segs.map((s) => `file '${s}'`).join('\n'));
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-movflags', '+faststart', out], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error('concat failed');
  console.log(`video ${out}: ${nF - f0} frames @${1920 * scale}x${1080 * scale}, ${((Date.now() - t0) / 1000).toFixed(0)} s, ${(fs.statSync(out).size / 1e6).toFixed(1)} MB`);
})().catch((e) => { console.error(e); process.exit(1); });
