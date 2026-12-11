// Render motion clips frame by frame (deterministic), then encode MP4s for PowerPoint.
//   node render_clips.js <outDir> [clipId ...] [--fps 60] [--still t] [--sheet]
// For each clip: <outDir>/<id>/f00000.jpg ..., poster.png (first frame), final.png (last frame), <id>.mp4
const fs = require('fs'), path = require('path');
const { spawnSync } = require('child_process');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const outDir = args[0];
const opt = (k, d) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : d; };
const fps = Number(opt('--fps', 60));
const still = opt('--still', null);
const ids = args.slice(1).filter((a, i, arr) => !a.startsWith('--') && !(arr[i - 1] || '').startsWith('--'));
const DIR = path.join(__dirname, 'clips');
// 4K-equivalent render scale per clip (clip CSS px -> output px)
const ICON_DIR = path.join(path.dirname(require.resolve('lucide-static/package.json')), 'icons');
const SCALE = { cover: 2, coverloop: 2, default: 2 };

function page(files) {
  const src = files.map((f) => fs.readFileSync(path.join(DIR, f), 'utf8')).join('\n;\n');
  const names = new Set();
  for (const m of src.matchAll(/icon\('([a-z0-9-]+)'/g)) names.add(m[1]);
  for (const m of src.matchAll(/'([a-z][a-z0-9-]+)'/g)) names.add(m[1]);
  const icons = {};
  for (const n of names) {
    const f = path.join(ICON_DIR, n + '.svg');
    if (fs.existsSync(f)) icons[n] = fs.readFileSync(f, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/\s*class="[^"]*"/, '').trim();
  }
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${fs.readFileSync(path.join(DIR, 'app.css'), 'utf8')}</style></head>
<body><div id="root"></div><script>window.ICONS=${JSON.stringify(icons)};window.CLIPS={};</script>
<script>${fs.readFileSync(path.join(DIR, 'runtime.js'), 'utf8')}\n${src}</script></body></html>`;
}

(async () => {
  const html = page(['shared.js', 'chat_solve.js', 'screens.js', 'cover.js'].filter((f) => fs.existsSync(path.join(DIR, f))));
  fs.mkdirSync(outDir, { recursive: true });
  const htmlFile = path.join(outDir, 'clips.html');
  fs.writeFileSync(htmlFile, html);
  const browser = await chromium.launch();
  const meta = fs.existsSync(path.join(outDir, 'clips.json')) ? JSON.parse(fs.readFileSync(path.join(outDir, 'clips.json'), 'utf8')) : {};
  const probe = await browser.newPage();
  probe.on('pageerror', (e) => console.error('page error:', e.message));
  await probe.goto('file://' + htmlFile);
  const all = await probe.evaluate(() => Object.fromEntries(Object.entries(window.CLIPS).map(([k, v]) => [k, { w: v.w, h: v.h, dur: v.dur }])));
  await probe.close();
  const list = ids.length ? ids : Object.keys(all);
  for (const id of list) {
    const c = all[id];
    if (!c) { console.error('no clip', id); continue; }
    const scale = SCALE[id] || SCALE.default;
    const pg = await browser.newPage({ viewport: { width: c.w, height: c.h }, deviceScaleFactor: scale });
    pg.on('pageerror', (e) => console.error(id, 'page error:', e.message));
    await pg.goto('file://' + htmlFile);
    await pg.evaluate(async ({ id, w, h }) => {
      await document.fonts.ready;
      const root = document.getElementById('root');
      root.style.width = w + 'px'; root.style.height = h + 'px';
      window.CUR = window.CLIPS[id];
      window.CUR.build(root);
      window.CUR.seek(0);
    }, { id, w: c.w, h: c.h });
    const dir = path.join(outDir, id);
    fs.mkdirSync(dir, { recursive: true });
    if (still !== null) {
      const times = still.split(',').map(Number);
      for (const tm of times) {
        await pg.evaluate((tt) => window.CUR.seek(tt), tm);
        await pg.screenshot({ path: path.join(dir, `still_${tm}.png`) });
      }
      console.log(id, 'stills', times.join(','));
      await pg.close();
      continue;
    }
    const n = Math.round((c.dur / 1000) * fps) + 1;
    const t0 = Date.now();
    for (let f = 0; f < n; f++) {
      await pg.evaluate((tt) => window.CUR.seek(tt), (f * 1000) / fps);
      const file = path.join(dir, `f${String(f).padStart(5, '0')}.jpg`);
      await pg.screenshot({ path: file, type: 'jpeg', quality: 95 });
      if (f === 0) await pg.screenshot({ path: path.join(dir, 'poster.png') });
      if (f === n - 1) await pg.screenshot({ path: path.join(dir, 'final.png') });
    }
    await pg.close();
    const mp4 = path.join(outDir, `${id}.mp4`);
    const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(dir, 'f%05d.jpg'),
      '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '15', '-profile:v', 'high', '-level', '5.1',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', '-an', mp4], { stdio: 'inherit' });
    if (r.status !== 0) throw new Error('ffmpeg failed for ' + id);
    meta[id] = { w: c.w, h: c.h, dur: c.dur, fps, frames: n, scale, mp4: path.basename(mp4) };
    console.log(`${id}: ${n} frames @${c.w * scale}x${c.h * scale} in ${((Date.now() - t0) / 1000).toFixed(0)} s, ${(fs.statSync(mp4).size / 1e6).toFixed(2)} MB`);
  }
  fs.writeFileSync(path.join(outDir, 'clips.json'), JSON.stringify(meta, null, 1));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
