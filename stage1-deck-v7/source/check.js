// Part 6 checks on scene.json: headlines, framework/section words on slides, repeated statistics, hard rules, samples.
//   node check.js out/scene.json [firstSlideNo]
const fs = require('fs');
const sc = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const first = Number(process.argv[3] || 1);
const txt = (e) => (typeof e.t === 'string' || typeof e.t === 'number' ? String(e.t) : Array.isArray(e.t) ? e.t.map((r) => r.t).join('') : '');
const walk = (els, f) => els.forEach((e) => { f(e); if (e.kids) walk(e.kids, f); });
// numbers allowed on several slides (Part 3)
const CORE = new Set(['₹200', '₹250', '₹116.67', '₹83.33', '27', '45', '200', '250', '116.67', '83.33']);
const seen = {}, problems = [], samples = [];
const PHONE_SLIDES = new Set([2, 50, 51]); // v6 numbering
console.log('HEADLINES');
sc.slides.forEach((s, k) => {
  const i = k + first, t = s.els.find((e) => e.name === 'title');
  const ph = s.els.filter((e) => /^title_p\d+$/.test(e.name)).sort((a, b) => a.y - b.y || a.x - b.x);
  const h = t ? txt(t).replace(/\n/g, ' ') : ph.length ? ph.map(txt).join(' ').replace(/\s+/g, ' ') : '(cover) ' + txt(s.els.find((e) => e.name === 'tagline') || {});
  console.log(`  ${String(i).padStart(2)}. ${h}`);
});
console.log('EYEBROWS');
sc.slides.forEach((s, k) => { const e = s.els.find((x) => x.name === 'eyebrow'); console.log(`  ${String(k + first).padStart(2)}. ${e ? txt(e) : '-'}`); });
sc.slides.forEach((s, k) => {
  const i = k + first, texts = [], cnt = {};
  walk(s.els, (e) => {
    if (e.odo) return; // rolling strips
    if (e.cnt) { (cnt[e.cnt] = cnt[e.cnt] || []).push(e); return; }
    if (e.k === 'text' || (e.t && e.k !== 'icon')) { if (/^!!pgn$/.test(e.name)) return; texts.push([e.name, txt(e)]); }
  });
  Object.entries(cnt).forEach(([id, arr]) => texts.push([id, arr.sort((a, b) => a.x - b.x).map((e) => e.t).join('')]));
  const all = texts.map((x) => x[1]).join(' \n ');
  // framework and section names must not appear on slides
  const FW = /empathy map|value proposition|business model|canvas|pestle|five forces|porter|\bTAM\b|\bSAM\b|\bSOM\b|persona|journey map|problem tree|five whys|\bswot\b|design thinking|need.want.demand|value chain|unit economics|section|chapter|stage 2|proof of concept/i;
  // 'Academic Section' is the name of an IITH office (slide 57), not a deck section
  texts.forEach(([nm, t]) => { if (FW.test(t.replace(/academic section/gi, '')) && !(i === 1 && /STAGE 1/.test(t))) problems.push(`slide ${i}: framework/section word in ${nm}: "${t.match(FW)[0]}"`); });
  // statistics: one slide each (core unit numbers excepted)
  const nums = new Set((all.match(/[₹¥~−]?\d[\d,.]*(\s?(%|×|Cr|crore|bn|M|lakh|\+))?/g) || []).map((n) => n.trim()));
  nums.forEach((n) => {
    const core = n.replace(/^[~−]/, '').replace(/[^\d.,₹¥%×+]/g, '').replace(/[.,]$/, '');
    const bare = core.replace(/[%×+]/g, '');
    if (/^\d{1,2}$/.test(bare) && Number(bare) <= 12 && !/%/.test(core)) return; // small counts, ordinals, months
    if (/^(2025|2026|2027|2028|2022|2003|2024|2023)$/.test(bare)) return;
    if (CORE.has(bare) || CORE.has(core)) return;
    (seen[core] = seen[core] || new Set()).add(i);
  });
  // density: words per text line
  texts.forEach(([nm, t]) => {
    if (nm === 'title' || /^title_p\d+$/.test(nm) || /^(by|guides)$/.test(nm)) return;
    t.split('\n').forEach((ln) => { const w = ln.trim().split(/\s+/).filter(Boolean).length; if (w > 14) problems.push(`slide ${i}: ${nm} has ${w} words: "${ln.trim()}"`); });
  });
  // hard rules (slides and notes)
  const low = (all + ' ' + s.notes).toLowerCase();
  [['wallet', /wallet/], ['coins', /\bcoins?\b/], ['validated', /validated/], ['filed', /\bfiled\b/], ["india's first", /india.s first/], ['confetti', /confetti/],
   ['free', /\bfree\b/], ['rent', /\brent\b/], ['8% commission', /\b8% (booking )?commission/], ['₹8,400', /8,400/], ['₹75 L', /75 ?l\b/], ['Pattnaik', /pattnaik/], ['case study', /case.study/], ['QR code', /qr code/]].forEach(([nm, re]) => { if (re.test(low)) problems.push(`slide ${i}: hard-rule word "${nm}"`); });
  if (/jayshree/i.test(all + s.notes) && !/Jayshree Patnaik/.test(all + s.notes)) problems.push(`slide ${i}: guide name spelling`);
  // phones only on 2, 50, 51; v7: no captions anywhere
  // v6: "signed" is allowed for the two 4M Game Zone venues; a separate check keeps it off Bounsee and Hotel The Palace
  if (/(bounsee|palace)[^.;]{0,25}\bsigned\b/i.test(all + ' ' + s.notes)) problems.push(`slide ${i}: "signed" near Bounsee or Hotel The Palace`);
  const phones = s.els.filter((e) => /_body$/.test(e.name)).length;
  if (phones && !PHONE_SLIDES.has(i)) problems.push(`slide ${i}: phone mockup on a slide other than 2, 50, 51`);
  if (texts.some(([, t]) => /illustrative/i.test(t))) problems.push(`slide ${i}: an "Illustrative" caption remains`);
  if (s.els.some((e) => /^qr_/.test(e.name) || e.icon === 'qr-code')) problems.push(`slide ${i}: QR code`);
  // research counts
  const rc = (all.match(/\b(\d+)\s*(responses|valid responses|interviews|data points)/gi) || []);
  rc.forEach((m) => { const n = Number(m.match(/\d+/)[0]); if (![56, 217, 33, 51, 357].includes(n)) problems.push(`slide ${i}: research count ${m}`); });
  // samples
  // v7: no "sample" tag, badge or label on any slide; notes list assumptions under "Assumptions:"
  const tags = s.els.filter((e) => /\bsample\b/i.test(txt(e))).length;
  const sv = (s.notes.match(/Assumptions: (.*)$/m) || [])[1];
  if (sv) samples.push(`slide ${i}: ${sv}`);
  if (tags) problems.push(`slide ${i}: ${tags} element(s) still say "sample"`);
  if (/Sample values:/.test(s.notes)) problems.push(`slide ${i}: notes still say "Sample values:"`);
  if (!/Covers: /.test(s.notes)) problems.push(`slide ${i}: notes missing Covers`);
  const say = s.notes.split('\n\n')[0];
  const sents = say.replace(/\b(Dr|Mr|Ms|Mrs|St|vs)\./g, '$1').split(/(?<=[.!?])\s+(?=[A-Z0-9"“₹])/).length, words = say.split(/\s+/).length;
  console.log(`notes ${i}: ${sents} sentences, ${words} words (~${Math.round(words / 2.5)} s)`);
});
Object.entries(seen).forEach(([n, set]) => { if (set.size > 1) problems.push(`number ${n} appears on slides ${[...set].join(', ')}`); });
console.log('ASSUMPTIONS\n  ' + (samples.join('\n  ') || 'none'));
console.log(problems.length ? 'PROBLEMS\n  ' + problems.join('\n  ') : 'checks: no problems');
