// Draws the deck's art as SVG/HTML and rasterises it with Chromium at high density.
// Icons: 512 px transparent PNGs (black line art, placed on green circles in the deck).
// Helix: cover/closing illustration. Report: output mock-up for the solution slide.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const A = path.resolve(__dirname, 'assets');
const GREEN = '#08E408';
fs.mkdirSync(A + '/icons', { recursive: true });

const ICONS = {
  eye: '<path d="M4 24c5-8.5 12-13 20-13s15 4.5 20 13c-5 8.5-12 13-20 13S9 32.5 4 24z"/><circle cx="24" cy="24" r="6"/>',
  opinions: '<path d="M7 5h16a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H14l-6 5v-5H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4z"/><path d="M9.5 14l3.5 3.5 6.5-6.5"/>' +
    '<path d="M25 25h16a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-1v5l-6-5h-9a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z"/><path d="M30 30l6 6M36 30l-6 6"/>',
  scale: '<path d="M24 9v31M15 41h18M8 17L40 11"/><circle cx="24" cy="8" r="1.8" fill="#000"/>' +
    '<path d="M8 17l-5 11M8 17l5 11M2 28h12a6 6 0 0 1-12 0z"/><path d="M40 11l-5 11M40 11l5 11M34 22h12a6 6 0 0 1-12 0z"/>',
  hourglass: '<path d="M12 5h24M12 43h24"/><path d="M15 5c0 9 9 12 9 19s-9 10-9 19M33 5c0 9-9 12-9 19s9 10 9 19"/><path d="M18.5 40.5L24 35l5.5 5.5z" fill="#000"/>',
  nodata: '<path d="M6 5v37h37"/><rect x="12" y="26" width="6" height="12" stroke-dasharray="2.6 2.6"/><rect x="22" y="16" width="6" height="22" stroke-dasharray="2.6 2.6"/><rect x="32" y="21" width="6" height="17" stroke-dasharray="2.6 2.6"/>',
  question: '<circle cx="24" cy="24" r="19"/><path d="M18.5 18.5a5.5 5.5 0 1 1 7.7 5c-1.6.8-2.2 1.8-2.2 3.5v1.5"/><circle cx="24" cy="34.5" r="1.7" fill="#000" stroke="none"/>',
  detect: '<path d="M5 15V5h10M33 5h10v10M43 33v10H33M15 43H5V33"/><path d="M11 24c3.5-5.5 8-8.5 13-8.5s9.5 3 13 8.5c-3.5 5.5-8 8.5-13 8.5S14.5 29.5 11 24z"/><circle cx="24" cy="24" r="4"/>',
  university: '<path d="M5 17L24 7l19 10z"/><path d="M7 21h34M11 24v11M19 24v11M29 24v11M37 24v11M7 38h34M4 42h40"/>',
  flask: '<path d="M18 5h12M21 5v13L9.4 38.6A3.4 3.4 0 0 0 12.4 43.5h23.2a3.4 3.4 0 0 0 3-4.9L27 18V5"/><path d="M14.5 31h19"/><circle cx="21" cy="37" r="1.6"/><circle cx="27.5" cy="35" r="1.2"/>',
  clipboard: '<path d="M16 9h-5a3 3 0 0 0-3 3v29a3 3 0 0 0 3 3h26a3 3 0 0 0 3-3V12a3 3 0 0 0-3-3h-5"/><rect x="16" y="5" width="16" height="8" rx="2"/><path d="M14 24l3 3 5-5M26 25h9M14 35l3 3 5-5M26 36h9"/>',
  target: '<circle cx="24" cy="24" r="19"/><circle cx="24" cy="24" r="11.5"/><circle cx="24" cy="24" r="4" fill="#000"/>',
  branch: '<circle cx="9" cy="24" r="4.5"/><circle cx="39" cy="9" r="4.5"/><circle cx="39" cy="24" r="4.5"/><circle cx="39" cy="39" r="4.5"/><path d="M13.5 24h21M13 22l22-11M13 26l22 11"/>',
  stopwatch: '<circle cx="24" cy="27" r="16"/><path d="M19 5h10M24 5v6M36.5 13.5l3-3M24 27v-9M24 27l6.5 4"/>',
  users: '<circle cx="18" cy="15" r="6.5"/><path d="M5 41v-3a11 11 0 0 1 11-11h4a11 11 0 0 1 11 11v3"/><circle cx="34" cy="13" r="5"/><path d="M33 23h2a9 9 0 0 1 9 9v3"/>',
  survey: '<rect x="8" y="4" width="32" height="40" rx="3"/><circle cx="16" cy="15" r="2.8" fill="#000"/><circle cx="16" cy="24" r="2.8"/><circle cx="16" cy="33" r="2.8"/><path d="M23 15h11M23 24h11M23 33h8"/>',
  images: '<path d="M12 11V8a2 2 0 0 1 2-2h28a2 2 0 0 1 2 2v22a2 2 0 0 1-2 2h-4"/><rect x="4" y="12" width="34" height="30" rx="2"/><path d="M5 37l9-9 8 8 5-5 10 10"/><circle cx="28" cy="21" r="3"/>',
  tag: '<path d="M6 8v13.2a3 3 0 0 0 .9 2.1l17.6 17.6a3 3 0 0 0 4.2 0l11.2-11.2a3 3 0 0 0 0-4.2L22.3 7.9A3 3 0 0 0 20.2 7H7a1 1 0 0 0-1 1z"/><circle cx="14" cy="15" r="3"/>',
  gauge: '<path d="M7 35a17 17 0 1 1 34 0"/><path d="M24 35l9-11"/><circle cx="24" cy="35" r="2.6" fill="#000"/><path d="M24 14v3.5M11.6 19.6l2.5 2.5M36.4 19.6l-2.5 2.5M7 41h34"/>',
  key: '<circle cx="15" cy="24" r="8.5"/><circle cx="15" cy="24" r="2.5"/><path d="M23.5 24H44M37 24v7M43 24v5"/>',
  shield: '<path d="M24 4l16 6v12c0 10.5-6.8 17.8-16 22C14.8 39.8 8 32.5 8 22V10z"/><path d="M17 24l5 5 9-10"/>',
  rocket: '<path d="M24 4c7 5 10 12 10 20l-4 10H18l-4-10c0-8 3-15 10-20z"/><circle cx="24" cy="19" r="3.5"/><path d="M14 24l-6 6v8l8-4M34 24l6 6v8l-8-4M21 38v6M27 38v5"/>',
  microscope: '<path d="M18 6l8 4-7 14-8-4z"/><path d="M15 24l-2 4M24 12a13 13 0 0 1 4 24"/><path d="M8 43h32M14 36h14M28 43v-7"/>',
};

function iconSvg(body, px) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 48 48" fill="none" stroke="#000" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

// ---------- helix ----------
function helixSvg(W, H, opts = {}) {
  const { top = [W * 0.62, -260], bot = [W * 0.40, H + 260], amp = W * 0.2, period = 1500, rungStep = 150, hi = [11, 15] } = opts;
  const ax = [bot[0] - top[0], bot[1] - top[1]];
  const L = Math.hypot(ax[0], ax[1]);
  const u = [ax[0] / L, ax[1] / L];
  const n = [-u[1], u[0]];
  const P = (t, k) => {
    const ph = (2 * Math.PI * t) / period + k * Math.PI;
    const s = Math.sin(ph);
    return { x: top[0] + u[0] * t + n[0] * amp * s, y: top[1] + u[1] * t + n[1] * amp * s, z: Math.cos(ph) };
  };
  const seg = { front: [], back: [] };
  for (const k of [0, 1]) {
    let cur = null, side = null;
    for (let t = 0; t <= L; t += 6) {
      const p = P(t, k);
      const s = p.z >= 0 ? 'front' : 'back';
      if (s !== side) { if (cur) { cur.push(p); seg[side].push(cur); } cur = cur ? [cur[cur.length - 1]] : []; side = s; }
      cur.push(p);
    }
    seg[side].push(cur);
  }
  const pl = (pts) => 'M' + pts.map((p) => p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join('L');
  // pick the run of four rungs nearest the target height with the longest total length
  const list = [];
  for (let t = rungStep / 2; t < L; t += rungStep) { const a = P(t, 0), b = P(t, 1); list.push({ len: Math.hypot(a.x - b.x, a.y - b.y), y: (a.y + b.y) / 2 }); }
  let best = null;
  for (let s = 0; s + 3 < list.length; s++) {
    const yc = (list[s].y + list[s + 3].y) / 2;
    if (Math.abs(yc - H * (opts.at || 0.42)) > H * 0.09) continue;
    const sum = list.slice(s, s + 4).reduce((q, r) => q + r.len, 0);
    if (!best || sum > best.sum) best = { s, sum };
  }
  const range = best ? [best.s, best.s + 3] : hi;
  let rungs = '', glow = '', hiPts = [];
  let i = 0;
  for (let t = rungStep / 2; t < L; t += rungStep, i++) {
    const a = P(t, 0), b = P(t, 1);
    const on = i >= range[0] && i <= range[1];
    const line = `<path d="M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}"/>`;
    if (on) { glow += line; hiPts.push(a, b); } else rungs += line;
  }
  const bx = { x0: Math.min(...hiPts.map((p) => p.x)), x1: Math.max(...hiPts.map((p) => p.x)), y0: Math.min(...hiPts.map((p) => p.y)), y1: Math.max(...hiPts.map((p) => p.y)) };
  const pad = 70, c = 130;
  const X0 = bx.x0 - pad, X1 = bx.x1 + pad, Y0 = bx.y0 - pad, Y1 = bx.y1 + pad;
  const br = `M${X0} ${Y0 + c}V${Y0}H${X0 + c}M${X1 - c} ${Y0}H${X1}V${Y0 + c}M${X1} ${Y1 - c}V${Y1}H${X1 - c}M${X0 + c} ${Y1}H${X0}V${Y1 - c}`;
  return {
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs><filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter></defs>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    ${seg.back.map((s) => `<path d="${pl(s)}" stroke="#C9CCC9" stroke-width="11"/>`).join('')}
    <g stroke="#B3B7B3" stroke-width="9">${rungs}</g>
    <g stroke="${GREEN}" stroke-width="34" opacity="0.55" filter="url(#g)">${glow}</g>
    <g stroke="${GREEN}" stroke-width="17">${glow}</g>
    ${seg.front.map((s) => `<path d="${pl(s)}" stroke="#000" stroke-width="16"/>`).join('')}
    <path d="${br}" stroke="#000" stroke-width="10" stroke-linecap="square"/>
  </g></svg>`,
    box: { X0, X1, Y0, Y1 },
  };
}

// ---------- report mock-up ----------
function reportHtml(segUri) {
  const bars = [46, 72, 58, 88, 64, 96, 78];
  return `<!doctype html><html><head><style>
  html,body{margin:0;background:transparent}
  .card{position:absolute;left:60px;top:40px;width:840px;height:1060px;background:#fff;border-radius:22px;
    box-shadow:0 18px 50px rgba(0,0,0,.14),0 2px 6px rgba(0,0,0,.08);border:2px solid #E3E5E3;overflow:hidden}
  .hd{position:absolute;left:44px;top:42px;right:44px;height:44px;display:flex;align-items:center;gap:16px}
  .sq{width:26px;height:26px;border-radius:6px;background:${GREEN}}
  .b{border-radius:6px;background:#111}
  .g{border-radius:6px;background:#CDD1CD}
  .img{position:absolute;left:44px;top:120px;width:430px;height:430px;border-radius:12px;overflow:hidden}
  .img img{width:100%;height:100%;display:block}
  .kpis{position:absolute;left:500px;top:120px;width:296px;display:flex;flex-direction:column;gap:18px}
  .kpi{height:131px;border-radius:12px;background:#F2F4F2;position:relative}
  .kpi .l{position:absolute;left:22px;top:26px;width:120px;height:12px}
  .kpi .v{position:absolute;left:22px;top:58px;width:170px;height:36px;border-radius:8px}
  .kpi .dot{position:absolute;right:22px;top:22px;width:18px;height:18px;border-radius:50%;background:${GREEN}}
  .chart{position:absolute;left:44px;top:590px;width:752px;height:270px;border-radius:12px;background:#F7F8F7}
  .bars{position:absolute;left:40px;right:40px;bottom:46px;height:180px;display:flex;align-items:flex-end;gap:26px;border-bottom:3px solid #111}
  .bars div{flex:1;background:${GREEN};border-radius:6px 6px 0 0}
  .ticks{position:absolute;left:40px;right:40px;bottom:20px;display:flex;gap:26px}
  .ticks div{flex:1;height:8px;border-radius:4px;background:#CDD1CD}
  .lines{position:absolute;left:44px;top:892px;right:44px}
  .lines div{height:14px;border-radius:7px;background:#DADDDA;margin-bottom:20px}
  </style></head><body>
  <div class="card">
    <div class="hd"><div class="sq"></div><div class="b" style="width:300px;height:18px"></div><div style="flex:1"></div><div class="g" style="width:120px;height:14px"></div></div>
    <div class="img"><img src="${segUri}"></div>
    <div class="kpis">${[0, 1, 2].map(() => '<div class="kpi"><div class="g l"></div><div class="b v"></div><div class="dot"></div></div>').join('')}</div>
    <div class="chart"><div class="bars">${bars.map((h) => `<div style="height:${h}%"></div>`).join('')}</div><div class="ticks">${bars.map(() => '<div></div>').join('')}</div></div>
    <div class="lines"><div style="width:96%"></div><div style="width:88%"></div><div style="width:62%"></div></div>
  </div></body></html>`;
}

(async () => {
  const browser = await chromium.launch();
  // icons
  const p = await browser.newPage({ viewport: { width: 512, height: 512 } });
  for (const [k, body] of Object.entries(ICONS)) {
    await p.setContent(`<html><body style="margin:0;background:transparent">${iconSvg(body, 512)}</body></html>`);
    await p.screenshot({ path: `${A}/icons/${k}.png`, omitBackground: true, clip: { x: 0, y: 0, width: 512, height: 512 } });
  }
  // contact sheet of icons for checking
  const names = Object.keys(ICONS);
  const sheet = await browser.newPage({ viewport: { width: 1200, height: 140 * Math.ceil(names.length / 8) } });
  await sheet.setContent(`<html><body style="margin:0;background:#fff;display:flex;flex-wrap:wrap;font:13px Arial">${names
    .map((k) => `<div style="width:150px;height:140px;text-align:center"><div style="width:96px;height:96px;border-radius:50%;background:${GREEN};margin:8px auto 4px;display:flex;align-items:center;justify-content:center">${iconSvg(ICONS[k], 58)}</div>${k}</div>`)
    .join('')}</body></html>`);
  await sheet.screenshot({ path: path.join(require('os').tmpdir(), 'icon-sheet.png') });
  // helix for the cover (portrait) and closing slide
  for (const [name, W, H, o] of [
    ['helix_cover', 2880, 4320, { hi: [12, 16] }],
  ]) {
    const { svg, box } = helixSvg(W, H, o);
    fs.writeFileSync(`${A}/${name}.svg`, svg);
    const hp = await browser.newPage({ viewport: { width: W, height: H } });
    await hp.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
    await hp.screenshot({ path: `${A}/${name}.png`, omitBackground: true });
    fs.writeFileSync(`${A}/${name}.json`, JSON.stringify({ W, H, box }));
    await hp.close();
  }
  // report mock-up
  const seg = 'data:image/png;base64,' + fs.readFileSync(`${A}/segment.png`).toString('base64');
  const rp = await browser.newPage({ viewport: { width: 960, height: 1200 }, deviceScaleFactor: 2.5 });
  await rp.setContent(reportHtml(seg));
  await rp.waitForTimeout(200);
  await rp.screenshot({ path: `${A}/report.png`, omitBackground: true });
  await browser.close();
  console.log('icons', names.length, 'done');
})();
