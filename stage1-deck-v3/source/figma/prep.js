// scene.json -> compact per-slide payloads for the Figma renderer (final state of each slide)
const fs = require('fs'), path = require('path');
const sc = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const r1 = (v) => (Math.abs(v) >= 10 ? Math.round(v * 10) / 10 : Math.round(v * 1000) / 1000);
const ICON_DIR = path.join(path.dirname(require.resolve('lucide-static/package.json')), 'icons');
const FIRST = Number(process.argv[4] || 1);
const NM = ['Cover', 'One evening', 'Roadmap', 'Origin', 'Cinema trend', 'Market context', 'India vs abroad', 'Venue weekdays', 'Problem statement', 'Opportunity', 'Research design', 'Customer findings', 'Venue findings', 'Empathy maps', 'Problem tree', 'Personas', 'Journey today', 'Ideation', 'Solution concept', 'Segmentation', 'Positioning', 'Market size', 'Competition', 'Go-to-market', 'Value proposition', 'Customer canvas', 'Venue canvas', 'Hypotheses', 'Results', 'What changed', 'Testing now', 'Political and economic', 'Social and technological', 'Legal and environmental', 'Five forces', 'Revenue options', 'Business model', 'Value chain', 'Value capture', 'Competencies', 'Costs', 'Cash flow', 'Funding', 'System', 'Customer app', 'Venue console', 'First venues', 'Build path', 'IP', 'Live test', 'Registration', 'Partner and investor', 'Documentary', 'Case study', 'Closing'];
const out = [];
sc.slides.forEach((s, i) => {
  const icons = new Set();
  const conv = (e) => {
    if (/_m[tb]$/.test(e.name)) return null; // odometer masks
    const o = {};
    for (const [k, v] of Object.entries(e)) {
      if (['alt', 'mp4', 'poster', 'dur', 'odo', 'adj'].includes(k)) continue;
      o[k] = typeof v === 'number' ? r1(v) : v;
    }
    if (e.odo) { // static final digit
      const lines = String(e.t).split('\n');
      o.t = lines[lines.length - 1]; o.y = r1(e.y + e.odo.k * e.odo.L); o.h = e.odo.L;
    }
    if (e.k === 'icon') icons.add(e.icon);
    if (e.k === 'video') { o.k = 'img'; o.img = e.clip; }
    if (e.k === 'pic') { o.k = 'img'; o.img = path.basename(path.dirname(e.src)); delete o.src; }
    if (e.kids) o.kids = e.kids.map(conv).filter(Boolean);
    return o;
  };
  const els = s.els.map(conv).filter(Boolean);
  const ic = {};
  for (const n of icons) ic[n] = fs.readFileSync(path.join(ICON_DIR, n + '.svg'), 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/<svg[^>]*>/, '').replace('</svg>', '').replace(/\s+/g, ' ').trim();
  out.push({ i: i + FIRST, nm: NM[i + FIRST - 1] || 'Slide', els, ic });
});
fs.writeFileSync(process.argv[3], JSON.stringify(out));
out.forEach((p) => console.log(p.i, JSON.stringify(p).length));
