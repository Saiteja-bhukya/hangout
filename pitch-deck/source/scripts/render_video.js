// Drive the scene player frame by frame and encode an MP4, or save stills for checking.
//   node render_video.js page   <scene.json> <outDir>                    -> writes outDir/index.html
//   node render_video.js stills <outDir> <t1,t2,...|ends>                -> PNGs of chosen moments
//   node render_video.js video  <outDir> <out.mp4> [fps]                 -> full video
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { once } = require('events');

const [mode, a1, a2, a3] = process.argv.slice(2);

function writePage(sceneFile, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const player = fs.readFileSync(path.join(__dirname, 'video', 'player.js'), 'utf8');
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
html,body{margin:0;padding:0;background:#000;overflow:hidden}
#stage{position:relative;width:1920px;height:1080px;overflow:hidden}
.slide{position:absolute;inset:0;display:none}
.obj{position:absolute;transform-origin:center center}
.obj>svg{position:absolute;left:0;top:0;overflow:visible}
.obj>img{display:block;width:100%;height:100%}
.txt{position:absolute;inset:0;display:flex;flex-direction:column;white-space:pre-wrap;line-height:normal}
#veil{position:absolute;inset:0;background:#000;pointer-events:none;z-index:10}
</style></head><body><div id="stage"><div id="veil"></div></div>
<script>window.DECK=${fs.readFileSync(sceneFile, 'utf8')};</script>
<script>${player}</script></body></html>`;
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  console.log('page written', path.join(outDir, 'index.html'));
}

async function openPage(outDir) {
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => { console.error('page error:', e.message); process.exitCode = 1; });
  await page.goto('file://' + path.join(outDir, 'index.html'));
  await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  return { browser, page };
}

(async () => {
  if (mode === 'page') return writePage(a1, a2);
  const outDir = a1;
  const { browser, page } = await openPage(outDir);
  const total = await page.evaluate(() => window.TOTAL);
  const sched = await page.evaluate(() => window.SCHEDULE);
  console.log(`total ${total.toFixed(1)} s over ${sched.length} slides`);
  if (mode === 'stills') {
    // "ends": the moment just before each slide's transition out (everything revealed)
    const times = a2 === 'ends' ? sched.map((s) => s.end - 0.05) : a2.split(',').map(Number);
    const dir = path.join(outDir, 'stills'); fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < times.length; i++) {
      await page.evaluate((t) => window.renderAt(t), times[i]);
      const f = path.join(dir, `still-${String(i + 1).padStart(2, '0')}.jpg`);
      await page.screenshot({ path: f, type: 'jpeg', quality: 85 });
    }
    console.log('stills in', dir);
  } else if (mode === 'video') {
    const out = a2, fps = Number(a3 || 30), n = Math.ceil(total * fps);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const t0 = Date.now();
    for (let f = 0; f < n; f++) {
      await page.evaluate((t) => window.renderAt(t), f / fps);
      const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
      if (!ff.stdin.write(buf)) await once(ff.stdin, 'drain');
      if (f % 300 === 0) console.log(`frame ${f}/${n} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
    }
    ff.stdin.end();
    const [code] = await once(ff, 'close');
    console.log('ffmpeg exit', code, '->', out);
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
