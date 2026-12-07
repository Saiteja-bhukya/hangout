// Part J checks on scene.json: titles, numbers vs brief, repeats across slides, density, hard rules, QR placement.
const fs = require('fs');
const sc = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const brief = fs.readFileSync(process.argv[3], 'utf8').replace(/\s+/g, ' ');
const first = Number(process.argv[4] || 1);
const txt = (e) => (typeof e.t === 'string' || typeof e.t === 'number' ? String(e.t) : Array.isArray(e.t) ? e.t.map((r) => r.t).join('') : '');
const walk = (els, f) => els.forEach((e) => { f(e); if (e.kids) walk(e.kids, f); });
const CORE = new Set(['₹200', '₹250', '₹116.67', '₹83.33', '27', '45']);
const seen = {};
console.log('TITLES');
sc.slides.forEach((s, k) => {
  const i = k + first;
  const t = s.els.find((e) => e.name === 'title');
  console.log(`  ${String(i).padStart(2)}. ${t ? txt(t).replace(/\n/g, ' ') : '(cover) ' + txt(s.els.find((e) => e.name === 'tagline') || {})}`);
});
const problems = [];
sc.slides.forEach((s, k) => {
  const i = k + first;
  const texts = [];
  walk(s.els, (e) => { if (e.k === 'text' || (e.t && e.k !== 'icon')) { if (/_d\d+$/.test(e.name)) return; if (/^!!(pgn|sec)$/.test(e.name)) return; texts.push([e.name, txt(e)]); } });
  // odometer values
  const odo = {};
  s.els.filter((e) => e.odo).forEach((e) => { const id = e.name.replace(/_d\d+$/, ''); const lines = String(e.t).split('\n'); odo[id] = (odo[id] || '') + lines[lines.length - 1]; });
  Object.entries(odo).forEach(([id, v]) => texts.push([id, v]));
  const all = texts.map((x) => x[1]).join(' \n ');
  // numbers on the slide
  const nums = new Set((all.match(/[₹¥~−-]?\d[\d,.]*(\s?(%|×|Cr|crore|bn|M|lakh|\+))?/g) || []).map((n) => n.trim()));
  nums.forEach((n) => {
    const bare = n.replace(/^[~−-]/, '').replace(/\s/g, ' ');
    const core = bare.replace(/[^\d.,₹¥]/g, '');
    if (!brief.includes(core.replace(/^₹/, '')) && !brief.includes(core)) problems.push(`slide ${i}: number "${n}" not found in brief`);
    if (/^\d{1,2}$/.test(core) && Number(core) <= 12) return; // small counts and dates
    if (/^(2025|2026|2027|2028|2022|2003)$/.test(core)) return;
    if (CORE.has(core)) return;
    (seen[core] = seen[core] || new Set()).add(i);
  });
  // density: words per text element (skip titles, notes, long-form statements flagged by name)
  texts.forEach(([nm, t]) => {
    if (nm === 'title' || /^(by|guides|stmt\d|hmwt)$/.test(nm)) return;
    t.split('\n').forEach((line) => { const w = line.trim().split(/\s+/).filter(Boolean).length; if (w > 12) problems.push(`slide ${i}: ${nm} has ${w} words: "${line.trim()}"`); });
  });
  // hard rules
  const low = (all + ' ' + s.notes).toLowerCase();
  [['wallet', /wallet/], ['validated', /validated/], ['signed', /\bsigned\b/], ['filed', /\bfiled\b/], ["india's first", /india.s first/], ['218', /\b218\b/], ['34 venues', /34 venues/], ['confetti', /confetti/], ['free land/rent', /land is free|rent (is )?paid/], ['8% commission', /\b8% (booking )?commission/], ['₹8,400', /8,400/], ['₹75 L', /75 l\b/]].forEach(([nm, re]) => { if (re.test(low)) problems.push(`slide ${i}: hard-rule word "${nm}"`); });
  const qr = s.els.filter((e) => /^qr_/.test(e.name) && !/_/.test(e.name.slice(3))).map((e) => e.name);
  if (qr.length) console.log(`QR slide ${i}: ${qr.join(', ')}`);
  if (!/Covers: /.test(s.notes)) problems.push(`slide ${i}: notes missing Covers`);
  const sents = s.notes.split('\n\n')[0].split(/(?<=[.!?])\s+(?=[A-Z"“])/).length;
  console.log(`notes ${i}: ${sents} sentences, ${s.notes.split('\n\n')[0].split(/\s+/).length} words`);
});
Object.entries(seen).forEach(([n, set]) => { if (set.size > 1) problems.push(`number ${n} appears on slides ${[...set].join(', ')}`); });
console.log(problems.length ? 'PROBLEMS\n  ' + problems.join('\n  ') : 'checks: no problems');
