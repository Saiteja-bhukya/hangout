// Batch 3 · slides 30–46 (v5 numbering, with the two HANGOUT vs District slides): testing now, prepaid and weekday demand, the wider environment (three slides), the industry,
// the open challenge, why people stay home, the competition, why we win, our strengths, how it earns, the ₹200 hour,
// the business model and how value is delivered.
'use strict';
module.exports = (L) => {
  const { C, CYG, INKG, add, fx, text, badge, title, eyebrow, chrome, label, source, notes } = L;
  const rise = (names, d, dur = 700, dy = 24, dx) => names.forEach((n) => fx(n, 'rise', d, dur, dx !== undefined ? { dy, dx } : { dy }));
  const nLines = (t, sz, f, w) => {
    let n = 0;
    String(t).split('\n').forEach((para) => {
      let line = '';
      n++;
      para.split(' ').forEach((wd) => {
        const tryL = line ? line + ' ' + wd : wd;
        if (L.tw(tryL, sz, f) > w && line) { n++; line = wd; } else line = tryL;
      });
    });
    return n;
  };
  const maxLines = (name, t, sz, f, w, max) => { const n = nLines(t, sz, f, w); if (n > max) L.warn.push(`slide ${L.SI}: ${name} wraps to ${n} lines (max ${max}): ${t}`); return n; };
  const line = (n, x1, y1, x2, y2, d, dir, o = {}) => { const { dur, ...st } = o; add(Object.assign({ k: 'line', name: n, x1, y1, x2, y2, c: C.cy, w: 3 }, st)); fx(n, 'wipe', d, dur || 350, { dir }); return n; };
  const head = (name, x, y, ang, s, fill, d) => {
    const P = [[0, 0], [-s, -s * 0.62], [-s, s * 0.62]].map(([a, b]) => [x + a * Math.cos(ang) - b * Math.sin(ang), y + a * Math.sin(ang) + b * Math.cos(ang)]);
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    const ox = Math.min(...xs) - 2, oy = Math.min(...ys) - 2, w = Math.max(...xs) - ox + 2, h = Math.max(...ys) - oy + 2;
    add({ k: 'path', name, x: ox, y: oy, w, h, geom: 'custom', vb: [w, h], paths: [{ d: `M${(P[0][0] - ox).toFixed(1)} ${(P[0][1] - oy).toFixed(1)} L${(P[1][0] - ox).toFixed(1)} ${(P[1][1] - oy).toFixed(1)} L${(P[2][0] - ox).toFixed(1)} ${(P[2][1] - oy).toFixed(1)} Z` }], fill, line: null });
    if (d !== undefined) fx(name, 'fade', d, 300);
  };
  const pill = (name, t, x, y, w, h, style) => {
    const S = { solid: { fill: CYG, c: C.white }, tint: { fill: C.cyl, c: C.cyt }, grey: { fill: 'EEF2F6', c: C.mute }, deep: { fill: C.deep, c: C.white }, line: { fill: C.white, c: C.cyt, line: { c: C.cy, w: 1.5, dash: 'dash' } } }[style];
    add({ k: 'rect', name, x, y, w, h, r: h / 2, fill: S.fill, line: S.line, t, f: 'bold', sz: 15, ls: 0.1, c: S.c, align: 'c', va: 'm' });
    return name;
  };
  // NEW (v5): District purple, only on the open challenge and the two HANGOUT vs District slides
  const DP = '6C2BD9', DPl = 'F3EEFD', DPl2 = 'E4D8FB';
  // blockArc angles: degrees clockwise from 12 o'clock
  const ang = (a) => ((((270 + a) % 360) + 360) % 360) * 60000;
  // a donut whose segments all sweep in together
  const donut = (id, cx, cy, R, segs, d, t = 0.16) => {
    let a = 0;
    segs.forEach(([v, col], i) => {
      const a0 = a + 0.6, a1 = a + v * 3.6 - 0.6;
      a += v * 3.6;
      add({ k: 'rect', name: `${id}${i}`, x: cx - R, y: cy - R, w: 2 * R, h: 2 * R, geom: 'blockArc', adj: { adj1: ang(a0), adj2: ang(a1), adj3: Math.round(t * 100000) }, fill: col, donut: { a0, a1, t } });
      fx(`${id}${i}`, 'wheel', d, 1300);
    });
  };

  // =====================================================================
  // 31 · TESTING NOW
  L.slide({
    hold: 7400,
    notes: notes(`Three beliefs were less urgent, H5, H9 and H8, and they already show positive early signals. In our surveys, game elements and rewards ranked high, as slides 21 and 23 showed, which supports H5 and H9, while venue sign-ups are now testing H8, the network effect among venues. All three will face one live test at the fest in January, which I detail in the plan ahead. Before that, Survey 2 also asked whether people would buy hours in advance.`, 'validation in progress'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · TESTING NOW');
  title(['The remaining beliefs show positive early', 'signals and face a live test in January.'], { w: 1680 });
  {
    [['clipboard-list', 'solid', 'H5 AND H9', 'Early survey signals', 'Game elements and rewards ranked high (slides 21 and 23)', C.cyt], ['store', 'deep', 'H8', 'Venue sign-ups', 'Testing the network effect among venues', C.deep]].forEach(([ic, st, lb, h, d, col], i) => {
      const x = 120 + i * 860, y = 410, t0 = 300 + i * 450;
      add({ k: 'rect', name: `tc${i}`, x, y, w: 820, h: 172, r: 26, fill: C.surf });
      badge(`tb${i}`, ic, x + 32, y + 46, 80, st);
      label(`tl${i}`, lb, x + 140, y + 32, 400, { c: col });
      text(`th${i}`, h, x + 140, y + 62, 640, 44, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
      maxLines(`td${i}`, d, 22, 'body', 640, 1);
      text(`td${i}`, d, x + 140, y + 108, 660, 36, { sz: 22, lh: 1.3 });
      rise([`tc${i}`], t0, 650, 24); [`tb${i}`, `tb${i}_i`].forEach((n) => fx(n, 'pop', t0 + 150, 450)); rise([`tl${i}`, `th${i}`, `td${i}`], t0 + 220, 600, 16);
    });
    add({ k: 'rect', name: 'lv', x: 120, y: 608, w: 1680, h: 300, r: 28, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'card' });
    rise(['lv'], 1400, 750, 30);
    const HY = 758;
    [['H5', C.cyl, C.cyt], ['H9', C.cyl, C.cyt], ['H8', 'E7F0F8', C.deep]].forEach(([t, bg, col], i) => {
      const y = 650 + i * 80, t0 = 1700 + i * 160;
      add({ k: 'line', name: `lc${i}`, x1: 300, y1: y + 28, x2: 556, y2: HY, c: col === C.deep ? C.deep : C.cy, w: 2.5 });
      add({ k: 'rect', name: `lh${i}`, x: 176, y, w: 124, h: 56, r: 28, fill: bg, t, f: 'bold', sz: 24, c: col, align: 'c', va: 'm' });
      fx(`lh${i}`, 'pop', t0, 400); fx(`lc${i}`, 'wipe', t0 + 200, 450, { dir: 'left' });
    });
    badge('lvb', 'flag', 556, HY - 44, 88, 'solid');
    label('lvl', 'ALL THREE · LIVE TEST', 690, 690, 600, { c: C.cyt });
    text('lvt', 'The live test at the fest', 688, 718, 1060, 70, { f: 'disp', sz: 54, c: C.ink, va: 'm', lh: 1.1, ls: -0.02 });
    text('lvd', [{ t: 'Detailed in the plan ahead  ' }, { t: '→', c: C.cy, f: 'semi' }], 690, 792, 900, 40, { sz: 26, c: C.body, va: 'm', lh: 1.2 });
    ['lvb', 'lvb_i'].forEach((n) => fx(n, 'pop', 2500, 450));
    ['lvb', 'lvb_i'].forEach((n) => fx(n, 'shake', 3000, 650)); // the flag waves once
    fx('lvl', 'fade', 2600, 400); fx('lvt', 'rise', 2650, 600, { dy: 16 }); fx('lvd', 'fade', 2850, 450);
  }

  // =====================================================================
  // 32 · PREPAID PACKS AND WEEKDAY VISITS
  L.slide({
    hold: 8200,
    notes: notes(`Survey 2 tested the two habits the model depends on: buying hours in advance and going out on weekdays. Offered five hours of play for 30% less, used within 45 days, 38% said yes and 50% said maybe, if the venue is near, so 88% are open, while 51% would sometimes visit right after college or work and 18% often. This supports bulk-bought hours, nearby-first venues and weekday Adrenals bonuses. Next, the wider environment, starting with policy and the economy.`, 'viability testing (prepaid demand, weekday demand)'),
  });
  chrome();
  eyebrow('JULY–DECEMBER 2026 · SURVEY 2');
  title(['Prepaid packs and weekday visits are', 'welcome, if the place is near.'], { w: 1680 });
  {
    // left: the prepaid offer
    text('pql', '5 HOURS OF PLAY FOR 30% LESS, USE WITHIN 45 DAYS, SHAREABLE WITH FRIENDS', 122, 398, 780, 60, { f: 'bold', sz: 17, ls: 0.14, c: C.cyt, lh: 1.4 });
    fx('pql', 'fade', 250, 400);
    const cx = 290, cy = 650, R = 150;
    const segs = [[38, C.cy, 'Yes'], [50, C.sky, 'Maybe, if near me'], [12, C.grey2, 'No']];
    donut('pd', cx, cy, R, segs, 400);
    const pc = L.counter('pc', '88%', cx, cy - 50, 68, { d: 500, dur: 1100, align: 'c', c: C.ink });
    text('pct', 'open', cx - 100, cy + 34, 200, 30, { sz: 19, c: C.mute, align: 'c', va: 'm', lh: 1.1 });
    fx('pct', 'fade', pc.end - 300, 400);
    segs.forEach(([v, col, t], i) => {
      const y = 584 + i * 58;
      add({ k: 'oval', name: `pg${i}`, x: 500, y: y + 9, w: 18, h: 18, fill: col, line: i === 2 ? { c: C.grey, w: 1.5 } : null });
      text(`pgt${i}`, [{ t: `${v}%  `, f: 'semi', c: C.ink }, { t, c: C.body }], 532, y, 380, 36, { sz: 23, va: 'm', lh: 1.1 });
      fx(`pg${i}`, 'pop', 1500 + i * 150, 350); fx(`pgt${i}`, 'fade', 1550 + i * 150, 400);
    });
    // right: a weekday visit, one stacked bar
    label('wql', 'A WEEKDAY VISIT, RIGHT AFTER COLLEGE OR WORK', 1022, 398, 778, { c: C.cyt, va: 't' });
    fx('wql', 'fade', 1900, 400);
    const BX = 1020, BW = 780, BY = 560, BH = 72, GAP = 6;
    const parts = [[18, C.cyd, C.white, 'Often'], [51, C.cy, C.white, 'Sometimes'], [15, C.sky, C.ink, 'Only with a weekday discount'], [15, C.grey2, C.body, 'Would rather go home']];
    const unit = (BW - GAP * (parts.length - 1)) / parts.reduce((a, p) => a + p[0], 0);
    let x = BX;
    parts.forEach(([v, col, tc, t], i) => {
      const w = v * unit, t0 = 2100 + i * 480;
      add({ k: 'rect', name: `wb${i}`, x, y: BY, w, h: BH, r: 14, fill: col, t: `${v}%`, f: 'semi', sz: 24, c: tc, align: 'c', va: 'm' });
      fx(`wb${i}`, 'wipe', t0, 450, { dir: 'left' });
      const lx = BX + (i % 2) * 400, ly = 666 + Math.floor(i / 2) * 54;
      add({ k: 'oval', name: `wg${i}`, x: lx, y: ly + 9, w: 18, h: 18, fill: col, line: i === 3 ? { c: C.grey, w: 1.5 } : null });
      text(`wgt${i}`, t, lx + 32, ly, 360, 36, { sz: 22, c: C.body, va: 'm', lh: 1.1 });
      fx(`wg${i}`, 'pop', t0 + 300, 350); fx(`wgt${i}`, 'fade', t0 + 330, 400);
      x += w + GAP;
    });
    // what it supports
    add({ k: 'rect', name: 'pcb', x: 120, y: 836, w: 1680, h: 110, r: 24, fill: INKG, sh: 'card' });
    badge('pcbi', 'sparkles', 152, 861, 60, 'solid');
    text('pcbt', 'This supports bulk-bought hours and the weekday plan: nearby-first venues and weekday Adrenals bonuses.', 236, 836, 1530, 110, { f: 'semi', sz: 24, c: C.white, va: 'm', lh: 1.3 });
    rise(['pcb'], 4300, 700, 40); ['pcbi', 'pcbi_i'].forEach((n) => fx(n, 'pop', 4550, 400)); fx('pcbt', 'rise', 4550, 600, { dy: 16 });
    source('psrc', 'Source: Survey 2, n = 217', 122, 964, 600, 4800);
  }

  // =====================================================================
  // 33–35 · THE WIDER ENVIRONMENT (two factors per slide, same layout)
  const PEST = ['P', 'E', 'S', 'T', 'L', 'E'];
  const pest = (pair, cols) => {
    PEST.forEach((ch, i) => {
      const on = i === pair * 2 || i === pair * 2 + 1;
      add({ k: 'oval', name: `!!pe${i}`, x: 1520 + i * 48, y: 156, w: 40, h: 40, fill: C.white, line: { c: C.line, w: 2 }, t: on ? '' : ch, f: 'bold', sz: 17, c: C.faint, align: 'c', va: 'm' });
      fx(`!!pe${i}`, 'fade', 150, 400);
      if (on) {
        add({ k: 'oval', name: `peon${i}`, x: 1520 + i * 48, y: 156, w: 40, h: 40, fill: CYG, t: ch, f: 'bold', sz: 17, c: C.white, align: 'c', va: 'm' });
        fx(`peon${i}`, 'pop', 400 + (i % 2) * 150, 450); // the two letters light up
      }
    });
    cols.forEach((col, k) => {
      const x = 120 + k * 860, t0 = 600 + k * 2400, id = k ? 'B' : 'A';
      add({ k: 'oval', name: `!!hb${id}`, x, y: 408, w: 56, h: 56, fill: CYG, sh: 'glow', t: col.ch, f: 'disp', sz: 28, c: C.white, align: 'c', va: 'm' });
      text(`hn${id}`, col.name, x + 76, 408, 600, 56, { f: 'semi', sz: 32, c: C.ink, va: 'm', lh: 1.1 });
      fx(`!!hb${id}`, 'pop', t0, 450); fx(`hn${id}`, 'rise', t0 + 80, 550, { dy: 12 });
      col.facts.forEach(([t, src], i) => {
        const y = 488 + i * 94, d0 = t0 + 300 + i * 380, dx = i % 2 ? 44 : -44; // rows enter alternately from the left and the right
        if (i) { add({ k: 'line', name: `fl${id}${i}`, x1: x, y1: y - 12, x2: x + 820, y2: y - 12, c: C.line, w: 1.5 }); fx(`fl${id}${i}`, 'wipe', d0 - 80, 450, { dir: 'left' }); }
        const n = maxLines(`ft${id}${i}`, t, 22, 'semi', 806, 2);
        text(`ft${id}${i}`, t, x, y, 820, n * 29 + 4, { f: 'semi', sz: 22, c: C.ink, lh: 1.3 });
        fx(`ft${id}${i}`, 'rise', d0, 550, { dy: 0, dx });
        if (src) {
          maxLines(`fs${id}${i}`, src, 17, 'body', 806, 1);
          text(`fs${id}${i}`, src, x, y + n * 29 + 6, 820, 26, { sz: 17, c: C.mute, lh: 1.2 });
          fx(`fs${id}${i}`, 'rise', d0 + 100, 550, { dy: 0, dx });
        }
      });
      const m0 = t0 + 300 + col.facts.length * 380 + 150;
      add({ k: 'rect', name: `!!mean${id}`, x, y: 870, w: 820, h: 120, r: 24, fill: INKG, sh: 'card' });
      label(`ml${id}`, 'WHAT IT MEANS FOR HANGOUT', x + 32, 888, 600, { c: C.sky });
      maxLines(`mt${id}`, col.means, 24, 'semi', 750, 2);
      text(`mt${id}`, col.means, x + 32, 920, 760, 62, { f: 'semi', sz: 24, c: C.white, lh: 1.25 });
      rise([`!!mean${id}`], m0, 650, 40); rise([`ml${id}`, `mt${id}`], m0 + 200, 600, 14);
    });
  };

  // 33 · POLICY AND THE ECONOMY
  L.slide({
    hold: 10400,
    notes: notes(`Beyond our own data, the wider environment also favours HANGOUT. On the political side, Startup India and DPIIT support new ventures, the 2025 Online Gaming Act promotes e-sports and social games, game-zone fire checks tightened after the Rajkot fire, and IAAPI is lobbying to cut GST on admission from 18% to 5%. On the economic side, admission stays at 18% under GST 2.0, India's 377 million Gen Z drive about 860 billion dollars of spending, amusement spend is up 30 to 40% on pre-COVID, and prepaid packages are up to a quarter of sales in some centres. So verified venues and the below-walk-in hour both win; next, the social and technological factors.`, 'PESTLE (political, economic)'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · THE WIDER ENVIRONMENT');
  title(['Policy and the economy both favour an', 'organised, verified outing platform.'], { w: 1680 });
  pest(0, [
    { ch: 'P', name: 'Political', means: 'Verified venues sell, social play fits policy, and a GST cut lowers prices', facts: [
      ['Startup India and DPIIT support new ventures', null],
      ['A 2025 law promotes e-sports and online social games', 'Promotion and Regulation of Online Gaming Act · 22 August 2025'],
      ['After the Rajkot fire, game-zone fire checks have tightened', 'May 2024: 27 deaths · Telangana and Maharashtra step up checks'],
      ['IAAPI is lobbying to cut GST on admission from 18% to 5%', 'September 2026']] },
    { ch: 'E', name: 'Economic', means: 'Spend is rising and prepaid is normal, so the below-walk-in hour wins', facts: [
      ['GST 2.0 set two main rates, 5% and 18%, but admission stays 18%', 'From 22 September 2025'],
      ['India’s 377 million Gen Z drive about US$860 bn of spending', 'Snap–BCG · out-of-home entertainment among the strongest categories'],
      ['Amusement spend is up 30–40% on pre-COVID', 'ANAROCK'],
      ['Prepaid packages are up to 25% of sales in some centres', 'ANAROCK']] },
  ]);

  // 34 · SOCIETY AND TECHNOLOGY
  L.slide({
    hold: 10000,
    notes: notes(`The social and technological factors point the same way. Ticketed live events grew from 19,000 in 2022 to 34,000 in 2025, experiences bring longer-lasting happiness than possessions, and 80% of parents worry about gaming addiction, so HANGOUT is presented as hanging out with friends, physical and off the screen. On technology, UPI processed a record 24.51 billion transactions in August 2026 and crossed 800 million a day in September, QR check-in and phone-first payment are normal, and attractions software abroad already gives owners plain-language AI assistants. So HANGOUT uses instant UPI, QR passes, a phone-only console and an Ask assistant; next, the rules and the climate.`, 'PESTLE (social, technological)'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · THE WIDER ENVIRONMENT');
  title(['Young customers want shared experiences,', 'and the payment rails are ready.'], { w: 1680 });
  pest(1, [
    { ch: 'S', name: 'Social', means: 'Present HANGOUT as hanging out with friends, physical and off the screen', facts: [
      ['Ticketed live events grew from 19,000 to 34,000 a year', '2022 to 2025 · District, “Touching Grass”, February 2026'],
      ['Experiences bring longer-lasting happiness than possessions', 'Van Boven & Gilovich, 2003'],
      ['80% of parents worry about gaming addiction', 'Baatu survey']] },
    { ch: 'T', name: 'Technological', means: 'Instant UPI, QR passes, a phone-only console and an ‘Ask’ assistant', facts: [
      ['UPI processed a record 24.51 billion transactions in a month', 'August 2026 · NPCI'],
      ['Daily UPI transactions crossed 800 million', 'September 2026 · NPCI'],
      ['QR check-in and phone-first payment are normal', null],
      ['Attractions software abroad ships plain-language AI assistants for owners', null]] },
  ]);

  // 35 · THE RULES AND THE CLIMATE
  L.slide({
    hold: 10400,
    notes: notes(`But the rules and the climate also shape how HANGOUT is built. The DPDP Act needs consent for location and activity data, money games are banned so Adrenals stay non-cash and closed-loop, the e-commerce rules require all-in prices and a grievance officer, and venues need a fire NOC and Hyderabad's fire-safety certificate. On the environment, hot summers and the monsoon push leisure indoors, leisure is only 7.4% of trips and most people stay within 30 minutes, arcade electronics fall under the e-waste rules, and filling empty weekday hours uses capacity that already exists. So HANGOUT is consent-first, weather-aware and nearby-first; next, the forces inside the industry itself.`, 'PESTLE (legal, environmental)'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · THE WIDER ENVIRONMENT');
  title(['The rules and the climate shape', 'how HANGOUT is built.'], { w: 1680 });
  pest(2, [
    { ch: 'L', name: 'Legal', means: 'Consent-first design, no money gaming, non-cash rewards, licences on venue pages', facts: [
      ['The DPDP Act 2023 requires consent for location and activity data', 'Rules notified 14 November 2025 · duties phased over 18 months'],
      ['Money games are banned, so Adrenals stay non-cash and closed-loop', 'Online Gaming Act 2025 · in-app rewards stay outside RBI prepaid rules'],
      ['E-commerce rules require all-in prices and a grievance officer', 'Consumer Protection (E-Commerce) Rules 2020'],
      ['Venues need a fire NOC and Hyderabad’s fire-safety certificate', null]] },
    { ch: 'E', name: 'Environmental', means: 'Weather-aware, nearby-first picks; ride credit eases travel; venues used better', facts: [
      ['Hot summers and the monsoon push Hyderabad’s leisure indoors', null],
      ['Leisure is only 7.4% of trips, and most people stay within 30 minutes', 'NHTS 2025–26'],
      ['Arcade electronics fall under India’s e-waste rules', null],
      ['Filling empty weekday hours uses capacity that already exists', null]] },
  ]);

  // =====================================================================
  // 36 · THE INDUSTRY (five cards in a cross, arrows into the centre)
  L.slide({
    hold: 8800,
    notes: notes(`With the environment in favour, how attractive is the industry itself? Rivalry is high as booking apps compete on 25 to 50% discounts, buyers switch easily, and substitutes like simply not going out are the strongest force, while new entrants and suppliers are medium. A plain aggregator is unattractive, but fragmented independent venues with weak personalisation are attractive, exactly where HANGOUT plays, because big platforms chase movies, concerts and sports. Which brings me to an open challenge.`, 'Porter’s five forces'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · THE INDUSTRY');
  title(['Rivalry, buyers and substitutes are strong;', 'fragmented independent venues are the opening.'], { w: 1680 });
  {
    const card = (id, x, y, w, h, nm, lvl, ev, d, from, o = {}) => {
      add({ k: 'rect', name: id, x, y, w, h, r: 24, fill: C.white, line: o.line || { c: C.line, w: 1.5 }, sh: o.sh || 'soft' });
      const stack = !!o.stack, evY = stack ? y + 104 : y + 62;
      text(id + 'n', nm, x + 24, y + 18, stack ? w - 48 : w - 150, 34, { f: 'semi', sz: 23, c: C.ink, va: 'm', lh: 1.15 });
      pill(id + 'p', lvl, stack ? x + 24 : x + w - 120, stack ? y + 60 : y + 20, 98, 30, lvl === 'HIGH' ? 'solid' : 'tint');
      maxLines(id + 'e', ev, 19, 'body', w - 52, stack ? 4 : 3);
      text(id + 'e', ev, x + 24, evY, w - 36, h - (evY - y) - 8, { sz: 19, lh: 1.35 });
      fx(id, 'rise', d, 650, from); fx(id + 'n', 'fade', d + 150, 400); fx(id + 'e', 'fade', d + 300, 450);
      return id + 'p';
    };
    const pills = [];
    pills.push(card('fc', 450, 584, 400, 170, 'Rivalry', 'HIGH', 'The booking apps compete on 25–50% discounts', 300, { dy: 0 }, { line: { c: C.cy, w: 2.5 }, sh: 'card' }));
    pills.push(card('ft', 450, 404, 400, 150, 'New entrants', 'MEDIUM', 'Network effects are forming; barriers rise once supply and user histories lock in', 900, { dy: -40 }));
    pills.push(card('fl', 120, 544, 300, 250, 'Suppliers (venues)', 'MEDIUM', 'High for chains, low for fragmented independents (the wedge)', 1250, { dy: 0, dx: -50 }, { stack: true }));
    pills.push(card('fr', 880, 544, 300, 250, 'Buyers', 'HIGH', 'About 8 in 10 young Indians switch for a better option', 1600, { dy: 0, dx: 50 }, { stack: true }));
    pills.push(card('fb', 450, 784, 400, 170, 'Substitutes', 'HIGH', 'Maps, Instagram, walk-ins, or just not going out', 1950, { dy: 40 }));
    pill('fbs', 'STRONGEST', 450 + 400 - 154, 784 + 170 - 46, 130, 30, 'deep');
    fx('fc', 'scale', 300, 650, { from: 0.9 });
    // arrows into the centre
    const arr = (id, x1, y1, x2, y2, a, d) => {
      add({ k: 'line', name: id, x1, y1, x2, y2, c: C.grey, w: 3 });
      fx(id, 'wipe', d, 300, { dir: a === 0 ? 'left' : a === Math.PI ? 'right' : a > 0 ? 'up' : 'down' });
      head(id + 'h', x2, y2, a, 13, C.grey, d + 260);
    };
    arr('at', 650, 556, 650, 578, Math.PI / 2, 2400); arr('al', 422, 669, 444, 669, 0, 2520); arr('ar', 878, 669, 856, 669, Math.PI, 2640); arr('ab', 650, 782, 650, 760, -Math.PI / 2, 2760);
    // the strength pills fill
    pills.forEach((p, i) => fx(p, 'pop', 3100 + i * 120, 400));
    fx('fbs', 'pop', 3750, 400);
    // verdict
    add({ k: 'rect', name: 'vp', x: 1240, y: 404, w: 560, h: 586, r: 28, fill: C.surf });
    label('vl', 'VERDICT', 1276, 436, 300, { c: C.cyt });
    rise(['vp'], 4000, 700, 26); fx('vl', 'fade', 4200, 400);
    add({ k: 'oval', name: 'v1b', x: 1276, y: 490, w: 48, h: 48, fill: 'EEF2F6' });
    add({ k: 'icon', name: 'v1i', x: 1288, y: 502, s: 24, icon: 'x', c: C.mute, sw: 2.6 });
    text('v1t', [{ t: 'As a plain aggregator\n', f: 'semi', sz: 26, c: C.ink }, { t: 'Unattractive', sz: 24, c: C.body }], 1342, 484, 430, 96, { lh: 1.35 });
    fx('v1b', 'pop', 4400, 400); fx('v1i', 'pop', 4440, 400); fx('v1t', 'rise', 4500, 550, { dy: 14 });
    add({ k: 'rect', name: 'v2', x: 1260, y: 600, w: 520, h: 236, r: 24, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'card' });
    badge('v2b', 'check', 1290, 630, 48, 'solid');
    text('v2t', [{ t: 'In fragmented independent supply and weak personalisation\n', f: 'semi', sz: 26, c: C.ink }, { t: 'Attractive, and exactly where HANGOUT plays', sz: 23, c: C.cyt, f: 'semi' }], 1356, 626, 404, 200, { lh: 1.32, pGap: 10 });
    rise(['v2'], 4900, 650, 22); fx('v2b', 'pop', 5050, 400); fx('v2b_i', 'pop', 5090, 400); fx('v2t', 'rise', 5150, 600, { dy: 14 });
    maxLines('vn', 'Big platforms chase movies, concerts and sports, so independents stay underserved.', 19, 'body', 488, 2);
    text('vn', 'Big platforms chase movies, concerts and sports, so independents stay underserved.', 1276, 858, 496, 56, { sz: 19, c: C.body, lh: 1.38 });
    fx('vn', 'fade', 5500, 500);
    source('vsrc', 'Strength ratings from my Review I analysis.', 1276, 944, 500, 5700);
  }

  // =====================================================================
  // 37 · AN OPEN CHALLENGE (full-bleed statement)
  L.slide({
    hold: 5600,
    notes: notes(`Here is that open challenge: show me one activity zone in Hyderabad advertising itself with a District link, and I will drop this thesis. A listing brings bookings, not loyalty. So how does District's model differ from ours?`, 'competitor analysis (opening)'),
  });
  {
    add({ k: 'rect', name: 'bgd', x: 0, y: 0, w: 1920, h: 1080, fill: DP }); // v5: District purple
    fx('bgd', 'fade', 0, 700);
    // the page chrome, in its light-on-dark colours
    const SI = L.SI;
    add({ k: 'text', name: '!!logo', x: 120, y: 50, w: 300, h: 52, t: [{ t: 'hangout' }, { t: '.', c: C.white }], f: 'disp', sz: 36, ls: -0.02, c: C.white, va: 'm' });
    add({ k: 'rect', name: '!!rail0', x: 1620, y: 74, w: 180, h: 4, r: 2, fill: '8F62E6' });
    add({ k: 'rect', name: '!!rail1', x: 1620, y: 74, w: Math.max(6, 180 * (SI - 1) / (L.N - 1)), h: 4, r: 2, fill: C.white });
    add({ k: 'text', name: '!!pgn', x: 1440, y: 60, w: 160, h: 32, t: [{ t: String(SI).padStart(2, '0'), c: C.white }, { t: ` / ${L.N}`, c: C.white }], f: 'semi', sz: 19, align: 'r', va: 'm' });
    eyebrow('AN OPEN CHALLENGE', C.white, 122, 330, 500);
    // the headline types in phrase by phrase
    const SZ = 86, LS = -0.025, LH = 94, X = 118, Y = 378;
    const lines = [[['Show me one activity zone in Hyderabad']], [['advertising itself'], ['with a District link,', true]], [['and I will drop this thesis.']]];
    let k = 0, accent = null;
    lines.forEach((ph, li) => {
      let x = X;
      ph.forEach(([p, acc]) => {
        const w = Math.ceil(L.tw(p, SZ, 'disp', LS) * 1.01) + 6;
        if (x + w > 1810) L.warn.push(`slide ${L.SI}: challenge line ${li} too wide`);
        add({ k: 'text', name: `title_p${k}`, x, y: Y + li * LH, w, h: LH, t: p, f: 'disp', sz: SZ, ls: LS, lh: 1.08, c: C.white, va: 't' }); // v5: the District phrase stays white (bold display)
        fx(`title_p${k}`, 'rise', 700 + k * 420, 550, { dy: 20 });
        if (acc) accent = `title_p${k}`;
        x += w + 10;
        k++;
      });
    });
    const tK = 700 + k * 420 + 300;
    fx(accent, 'pulse', tK, 800, { by: 1.04, n: 1 }); // glows once
    text('ocm', 'Some venues are listed on District, but none we visited promotes it to its own customers. A listing brings bookings, not loyalty, and it costs commission.', 122, 698, 1480, 110, { sz: 28, c: C.white, lh: 1.45 });
    fx('ocm', 'fade', tK + 1300, 800);
    source('ocf', 'Observation from 51 venue interviews, August–December 2026.', 122, 960, 1200, tK + 1700, { c: C.white });
  }

  // =====================================================================
  // NEW (v5) A · HANGOUT VS DISTRICT: THE MODEL (head-to-head; District in purple, HANGOUT in the accent)
  L.slide({
    hold: 7600,
    notes: notes(`District is a strong platform with a different model, and here is how the two compare, from what owners told me in my venue interviews. District focuses on high-revenue movies, concerts and sports and earns a commission on every booking, so the venue carries the risk and unsold hours stay unsold. HANGOUT focuses on activity venues and the whole outing, buys hours upfront with 0% commission, and gives the venue cash upfront, weekday demand and a venue console. District onboards venues and HANGOUT backs them, but could District simply copy this?`, 'competitor analysis (business model)'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · HANGOUT VS DISTRICT');
  title(['District onboards venues; HANGOUT backs them.'], { w: 1680 });
  {
    const DX = 480, CW = 630, VX = DX + CW + 30, HX = VX + 30, PY = 324, RY = 412, RH = 108, PB = RY + 4 * RH;
    // the two columns
    add({ k: 'rect', name: 'vdp', x: DX, y: PY, w: CW, h: PB - PY + 12, r: 26, fill: DPl });
    add({ k: 'rect', name: 'vhp', x: HX, y: PY, w: CW, h: PB - PY + 12, r: 26, fill: C.cyl });
    rise(['vdp'], 250, 750, 0, -60); rise(['vhp'], 250, 750, 0, 60);
    add({ k: 'text', name: 'vdh', x: DX + 32, y: PY + 14, w: CW - 64, h: 60, t: 'District', f: 'disp', sz: 40, ls: -0.02, c: DP, va: 'm' });
    add({ k: 'text', name: 'vhh', x: HX + 32, y: PY + 14, w: CW - 64, h: 60, t: [{ t: 'hangout', c: C.cyd }, { t: '.', c: C.cy }], f: 'disp', sz: 40, ls: -0.02, c: C.cyd, va: 'm' });
    fx('vdh', 'rise', 400, 800, { dy: 0, dx: -140 }); fx('vhh', 'rise', 400, 800, { dy: 0, dx: 140 }); // the headers slide in from opposite sides
    // the thin VS divider
    add({ k: 'line', name: 'vsl', x1: VX, y1: PY + 8, x2: VX, y2: PB + 4, c: C.grey, w: 1.5 });
    fx('vsl', 'wipe', 500, 700, { dir: 'down' });
    add({ k: 'oval', name: 'vsb', x: VX - 26, y: PY + 18, w: 52, h: 52, fill: C.white, line: { c: C.grey2, w: 1.5 }, sh: 'soft', t: 'VS', f: 'bold', sz: 16, ls: 0.06, c: C.ink, align: 'c', va: 'm' });
    fx('vsb', 'pop', 800, 450);
    const rows = [
      ['crosshair', 'FOCUS', 'High-revenue movies, concerts and sports', 'Activity venues and the whole outing'],
      ['indian-rupee', 'HOW IT EARNS', 'Commission on every booking', 'Buys hours upfront, 0% commission'],
      ['shield-alert', 'WHO CARRIES\nTHE RISK', 'The venue (unsold hours stay unsold)', 'HANGOUT, by buying hours in bulk'],
      ['store', 'WHAT THE\nVENUE GETS', 'A listing, then little care', 'Cash upfront, weekday demand\nand a venue console'],
    ];
    rows.forEach(([ic, lb, d, h], r) => {
      const y = RY + r * RH, t0 = 1100 + r * 700;
      add({ k: 'line', name: `vrl${r}`, x1: 120, y1: y, x2: DX - 24, y2: y, c: C.line, w: 1.5 });
      add({ k: 'line', name: `vdl${r}`, x1: DX + 24, y1: y, x2: DX + CW - 24, y2: y, c: C.white, w: 2 });
      add({ k: 'line', name: `vhl${r}`, x1: HX + 24, y1: y, x2: HX + CW - 24, y2: y, c: C.white, w: 2 });
      badge(`vrb${r}`, ic, 120, y + (RH - 48) / 2, 48, 'grey');
      text(`vrt${r}`, lb, 184, y, 270, RH, { f: 'bold', sz: 17, ls: 0.14, c: C.mute, va: 'm', lh: 1.3 });
      maxLines(`vdc${r}`, d, 22, 'semi', CW - 72, 2); maxLines(`vhc${r}`, h, 22, 'semi', CW - 72, 2);
      add({ k: 'rect', name: `vdm${r}`, x: DX + 32, y: y + RH / 2 - 14, w: 5, h: 28, r: 2.5, fill: DP });
      add({ k: 'rect', name: `vhm${r}`, x: HX + 32, y: y + RH / 2 - 14, w: 5, h: 28, r: 2.5, fill: C.cy });
      text(`vdc${r}`, d, DX + 54, y, CW - 80, RH, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.3 });
      text(`vhc${r}`, h, HX + 54, y, CW - 80, RH, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.3 });
      [`vrl${r}`, `vdl${r}`, `vhl${r}`].forEach((n) => fx(n, 'fade', t0, 400));
      rise([`vrb${r}`, `vrb${r}_i`, `vrt${r}`], t0, 550, 16);
      rise([`vdm${r}`, `vdc${r}`], t0 + 150, 600, 0, -36); // the District cell first
      rise([`vhm${r}`, `vhc${r}`], t0 + 450, 600, 0, 36); // then the HANGOUT cell
    });
    // the split bottom bar wipes in last
    const BY = 892;
    add({ k: 'rect', name: 'vbd', x: 120, y: BY, w: VX - 120 + 26, h: 84, r: 22, fill: DP, t: 'District is a plain booking app.', f: 'semi', sz: 26, c: C.white, align: 'c', va: 'm' });
    add({ k: 'rect', name: 'vbh', x: VX, y: BY, w: 1800 - VX, h: 84, r: 22, fill: CYG, t: 'HANGOUT takes the venue’s risk.', f: 'semi', sz: 26, c: C.white, align: 'c', va: 'm' });
    const tB = 1100 + 4 * 700 + 300, wB = (VX - 120 + 26) / 1680 * 1100;
    fx('vbd', 'wipe', tB, Math.round(wB), { dir: 'left' }); fx('vbh', 'wipe', tB + Math.round(wB) - 30, Math.round(1100 - wB), { dir: 'left' });
  }

  // =====================================================================
  // NEW (v5) B · HANGOUT VS DISTRICT: TIME TO COPY (where booking apps stop; where HANGOUT keeps going)
  L.slide({
    hold: 9000,
    notes: notes(`District can copy a feature, but not an experience that takes months to build. Booking apps stop at find, book, pay and done, with nothing after the visit: plain booking with no experience, activities that feel the same on every visit, unlike movies, and venues inventing recharge cards to fix it themselves. HANGOUT keeps going, from planning together to playing, earning XP and levelling up, so people come back, and building those levels, missions and a reward economy venue by venue takes months, while our users build histories they won't leave behind. District sells a ticket and HANGOUT builds a habit, yet the biggest rival is not an app at all.`, 'competitor mistakes, defensibility, time-to-copy'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · HANGOUT VS DISTRICT');
  title(['District can copy a feature, not an experience', 'that takes months to build.'], { w: 1680 });
  {
    const PY = 404, PH = 366, LX = 120, RX = 980, PW = 820, FY = 520;
    add({ k: 'rect', name: 'lp', x: LX, y: PY, w: PW, h: PH, r: 28, fill: DPl });
    add({ k: 'rect', name: 'rp', x: RX, y: PY, w: PW, h: PH, r: 28, fill: C.cyl });
    rise(['lp'], 250, 750, 0, -50); rise(['rp'], 400, 750, 0, 50);
    label('lpl', 'WHERE BOOKING APPS STOP', LX + 32, PY + 24, 600, { c: DP }); fx('lpl', 'fade', 450, 400);
    label('rpl', 'WHERE HANGOUT KEEPS GOING', RX + 32, PY + 24, 600, { c: C.cyt }); fx('rpl', 'fade', 600, 400);
    // left: the flow draws and stops at Done
    const lf = [['search', 'Find'], ['ticket', 'Book'], ['indian-rupee', 'Pay'], ['check', 'Done']];
    lf.forEach(([ic, t], i) => {
      const cx = LX + 62 + i * 140, t0 = 700 + i * 380;
      if (i) { add({ k: 'line', name: `lfl${i}`, x1: cx - 140 + 32, y1: FY, x2: cx - 32, y2: FY, c: DP, w: 3 }); fx(`lfl${i}`, 'wipe', t0 - 260, 240, { dir: 'left' }); }
      add({ k: 'oval', name: `lfn${i}`, x: cx - 26, y: FY - 26, w: 52, h: 52, fill: DP });
      add({ k: 'icon', name: `lfi${i}`, x: cx - 12, y: FY - 12, s: 24, icon: ic, c: C.white, sw: 2.2 });
      text(`lft${i}`, t, cx - 70, FY + 34, 140, 30, { f: 'semi', sz: 19, c: C.ink, align: 'c', va: 'm', lh: 1.1 });
      fx(`lfn${i}`, 'pop', t0, 450); fx(`lfi${i}`, 'pop', t0 + 50, 450); fx(`lft${i}`, 'fade', t0 + 100, 400);
    });
    const xD = LX + 62 + 3 * 140, tD = 700 + 3 * 380;
    add({ k: 'line', name: 'lfx', x1: xD + 34, y1: FY, x2: xD + 64, y2: FY, c: C.faint, w: 2, dash: 'dash' });
    add({ k: 'rect', name: 'lfg', x: xD + 70, y: FY - 21, w: 222, h: 42, r: 21, fill: 'EEF2F6', line: { c: C.faint, w: 1.5, dash: 'dash' }, t: 'nothing after the visit', f: 'semi', sz: 17, c: C.mute, align: 'c', va: 'm' });
    add({ k: 'rect', name: 'lfp', x: xD + 70, y: FY - 21, w: 222, h: 42, r: 21, fill: C.white, line: { c: DP, w: 1.5 }, t: 'nothing after the visit', f: 'semi', sz: 17, c: DP, align: 'c', va: 'm' });
    fx('lfx', 'fade', tD + 350, 300); fx('lfg', 'fade', tD + 400, 300); fx('lfp', 'pop', tD + 400, 450);
    fx('lfp', 'out', tD + 1150, 700); // the tag greys out
    // left: three icon rows
    const lr = [['circle-alert', 'The main mistake is plain booking with no experience'],
      ['copy', 'Activities feel the same on every visit, unlike movies, which are new\nevery time (the missing X factor, shown earlier)'],
      ['credit-card', 'Venues invented recharge cards to fix this themselves']];
    let ly = 598;
    lr.forEach(([ic, t], i) => {
      const n = nLines(t, 18, 'body', 690), h = n > 1 ? 54 : 40, t0 = tD + 500 + i * 160;
      add({ k: 'oval', name: `lrb${i}`, x: LX + 32, y: ly + (h - 40) / 2, w: 40, h: 40, fill: C.white });
      add({ k: 'icon', name: `lrb${i}_i`, x: LX + 42, y: ly + (h - 40) / 2 + 10, s: 20, icon: ic, c: DP, sw: 2.2 });
      text(`lrt${i}`, t, LX + 88, ly, 700, h, { sz: 18, c: C.ink, va: 'm', lh: 1.3 });
      rise([`lrb${i}`, `lrb${i}_i`, `lrt${i}`], t0, 550, 0, -30);
      ly += h + 12;
    });
    // right: the same flow, continued round a loop back to the start
    const TY = FY, BY = FY + 172, R = (BY - TY) / 2, SA = RX + 50 + R, SB = RX + PW - 50 - R, RT = 2900;
    const top = [['search', 'Find'], ['users', 'Plan together'], ['ticket', 'Book'], ['gamepad-2', 'Play']];
    const bot = [['zap', 'Earn XP'], ['trending-up', 'Level up'], ['repeat', 'Come back']];
    const tTop = 1100, tArc = 380, tBot = 1000;
    add({ k: 'line', name: 'rtt', x1: SA, y1: TY, x2: SB, y2: TY, c: C.cy, w: 3 });
    fx('rtt', 'wipe', RT + 100, tTop, { dir: 'left' });
    add({ k: 'path', name: 'rtr', x: SB, y: TY - 1.5, w: R + 1.5, h: 2 * R + 3, geom: 'custom', vb: [R + 1.5, 2 * R + 3], paths: [{ d: `M0 1.5A${R} ${R} 0 0 1 0 ${2 * R + 1.5}`, fill: false }], fill: null, line: { c: C.cy, w: 3 } });
    fx('rtr', 'wipe', RT + 100 + tTop, tArc, { dir: 'down' });
    head('rtrh', SB + R, TY + R + 8, Math.PI / 2, 13, C.cy, RT + 100 + tTop + tArc / 2);
    add({ k: 'line', name: 'rtb', x1: SB, y1: BY, x2: SA, y2: BY, c: C.cy, w: 3 });
    fx('rtb', 'wipe', RT + 100 + tTop + tArc, tBot, { dir: 'right' });
    add({ k: 'path', name: 'rtl', x: SA - R - 1.5, y: TY - 1.5, w: R + 1.5, h: 2 * R + 3, geom: 'custom', vb: [R + 1.5, 2 * R + 3], paths: [{ d: `M${R + 1.5} ${2 * R + 1.5}A${R} ${R} 0 0 1 ${R + 1.5} 1.5`, fill: false }], fill: null, line: { c: C.cy, w: 3 } });
    const tL = RT + 100 + tTop + tArc + tBot;
    fx('rtl', 'wipe', tL, tArc, { dir: 'up' });
    head('rtlh', SA - R, TY + R - 8, -Math.PI / 2, 13, C.cy, tL + tArc / 2);
    const node = (id, ic, t, cx, cy, t0, below) => {
      add({ k: 'oval', name: `${id}n`, x: cx - 25, y: cy - 25, w: 50, h: 50, fill: CYG });
      add({ k: 'icon', name: `${id}i`, x: cx - 12, y: cy - 12, s: 24, icon: ic, c: C.white, sw: 2.2 });
      text(`${id}t`, t, cx - 80, below ? cy + 32 : cy - 62, 160, 30, { f: 'semi', sz: 18, c: C.ink, align: 'c', va: 'm', lh: 1.1 });
      fx(`${id}n`, 'pop', t0, 450); fx(`${id}i`, 'pop', t0 + 50, 450); fx(`${id}t`, 'fade', t0 + 100, 400);
    };
    // the glow ring that closes the loop sits under the first node
    add({ k: 'oval', name: 'rgl', x: SA - 34, y: TY - 34, w: 68, h: 68, fill: C.white, line: { c: C.cy, w: 3 }, sh: 'glow' });
    top.forEach(([ic, t], i) => { const cx = SA + (i * (SB - SA)) / 3; node(`rf${i}`, ic, t, cx, TY, i ? RT + 100 + ((cx - SA) / (SB - SA)) * tTop - 80 : RT, true); });
    bot.forEach(([ic, t], i) => { const cx = SB - ((i + 1) * (SB - SA)) / 4; node(`rb${i}`, ic, t, cx, BY, RT + 100 + tTop + tArc + ((SB - cx) / (SB - SA)) * tBot - 80, false); });
    fx('rgl', 'pop', tL + tArc + 50, 600); fx('rgl', 'pulse', tL + tArc + 700, 900, { by: 1.12, n: 1 }); // closes with a glow
    // why it can't be copied quickly
    const tS = tL + tArc + 900, SY = 790;
    add({ k: 'rect', name: 'cs', x: 120, y: SY, w: 1680, h: 96, r: 22, fill: C.surf });
    badge('csb', 'hourglass', 148, SY + 22, 52, 'solid');
    text('csl', 'WHY IT CAN’T BE\nCOPIED QUICKLY', 222, SY, 240, 96, { f: 'bold', sz: 17, ls: 0.14, c: C.cyt, va: 'm', lh: 1.3 });
    const cst = 'Levels and XP for every user at every venue mean game rules, venue missions and a reward economy, built venue by venue.\nThat takes months, and every month HANGOUT’s users build up histories they won’t leave behind.';
    maxLines('cst', cst, 19, 'body', 1300, 2);
    text('cst', cst, 470, SY, 1310, 96, { sz: 19, c: C.ink, va: 'm', lh: 1.38 });
    rise(['cs', 'csb', 'csb_i', 'csl', 'cst'], tS, 700, 40); // the strip slides up
    add({ k: 'text', name: 'cl', x: 118, y: 908, w: 1680, h: 70, t: [{ t: 'District sells a ticket. ', c: DP }, { t: 'HANGOUT builds a habit.', c: C.cyd }], f: 'disp', sz: 52, ls: -0.025, c: C.ink, va: 'm', lh: 1.1 });
    fx('cl', 'fade', tS + 700, 900);
  }

  // =====================================================================
  // 38 · WHY PEOPLE STAY HOME (each reason meets its answer)
  L.slide({
    hold: 8000,
    notes: notes(`The real rival is not an app; it is the sofa. In Survey 2, people stay home mainly because the venue is too far, 53%, or they have no time, 50%, and every reason, down to simply preferring home, has a HANGOUT answer, from nearby-first picks and ride credit to rewards that pull people out. Other substitutes include OTT, malls and movies, about three hours for ₹300 against thirty minutes of play. Next, how the booking apps compare.`, 'substitute analysis'),
  });
  chrome();
  eyebrow('JULY–DECEMBER 2026 · WHY PEOPLE STAY HOME');
  title(['The real rival is the sofa, and we', 'know why people stay home.']);
  {
    label('wl', 'WHY PEOPLE DON’T GO OUT MORE', 122, 398, 700, { c: C.cyt });
    label('al', 'HANGOUT’S ANSWER', 1172, 398, 600, { c: C.cyt });
    fx('wl', 'fade', 250, 400); fx('al', 'fade', 350, 400);
    const rows = [['Too far or traffic', 53, 'map-pin', 'Nearby-first and ride credit'], ['No time', 50, 'clock', 'Short slots near college and office'], ['Too costly', 39, 'indian-rupee', 'Below-walk-in price'],
      ['Don’t know good places', 38, 'compass', 'Discovery feed'], ['Waiting or crowds', 36, 'activity', 'Crowd level before leaving'], ['No one to go with', 33, 'users', 'Invite friends and group challenges'], ['Prefer staying home', 20, 'flask-round', 'Rewards that pull people out']];
    const TX = 430, TW = 440, MAX = 60, CX = 1170, CWd = 630;
    rows.forEach(([t, v, ic, a], i) => {
      const yc = 466 + i * 60, t0 = 600 + i * 470, fw = (TW * v) / MAX, vx = TX + fw + 12, vw = Math.ceil(L.tw(`${v}%`, 21, 'semi')) + 4;
      text(`wt${i}`, t, 120, yc - 22, 300, 44, { sz: 21, c: C.ink, va: 'm', lh: 1.1 });
      add({ k: 'rect', name: `wf${i}`, x: TX, y: yc - 7, w: fw, h: 14, r: 7, fill: i === 0 ? CYG : C.cy });
      text(`wv${i}`, `${v}%`, vx, yc - 18, vw + 6, 36, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.1 });
      line(`wc${i}`, vx + vw + 14, yc, CX - 4, yc, t0 + 560, 'left', { dur: 300, w: 2 });
      add({ k: 'rect', name: `cm${i}`, x: CX, y: yc - 22, w: CWd, h: 44, r: 22, fill: C.white, line: { c: C.line, w: 1.5 } });
      add({ k: 'rect', name: `ca${i}`, x: CX, y: yc - 22, w: CWd, h: 44, r: 22, fill: C.cyl, line: { c: C.cy, w: 2 } });
      add({ k: 'icon', name: `cai${i}`, x: CX + 20, y: yc - 11, s: 22, icon: ic, c: C.cyd, sw: 2.2 });
      text(`cat${i}`, a, CX + 54, yc - 22, CWd - 70, 44, { f: 'semi', sz: 20, c: C.cyt, va: 'm', lh: 1.1 });
      fx(`wt${i}`, 'fade', t0, 400); fx(`wf${i}`, 'wipe', t0 + 80, 480, { dir: 'left' }); fx(`wv${i}`, 'fade', t0 + 480, 300);
      fx(`cm${i}`, 'fade', 450, 400);
      fx(`ca${i}`, 'fade', t0 + 840, 350); fx(`cai${i}`, 'pop', t0 + 880, 380); fx(`cat${i}`, 'fade', t0 + 880, 380);
    });
    const tS = 600 + rows.length * 470 + 600;
    add({ k: 'rect', name: 'os', x: 120, y: 878, w: 1680, h: 78, r: 20, fill: C.surf });
    add({ k: 'icon', name: 'osi', x: 148, y: 897, s: 40, icon: 'sofa', c: C.cyd, sw: 2 });
    const ost = 'Other substitutes: movies (about 3 hours for ₹300 vs about 30 minutes of play, from our interviews), OTT and mobile games, malls and cafés, walking in.';
    maxLines('ost', ost, 19, 'body', 1560, 2);
    text('ost', [{ t: 'Other substitutes: ', f: 'semi', c: C.ink }, { t: ost.slice(19) }], 210, 878, 1570, 78, { sz: 19, c: C.body, va: 'm', lh: 1.32 });
    rise(['os', 'osi', 'ost'], tS, 650, 20);
    source('wsrc', 'Source: Survey 2, n = 217', 122, 970, 600, tS + 300);
  }

  // =====================================================================
  // 39 · THE COMPETITION (reference comparison matrix)
  L.slide({
    hold: 8600,
    notes: notes(`Beyond the sofa, the booking apps show the same gap. District, BookMyShow, Swiggy Scenes and Playo are large, yet each sells a ticket or a slot, and none shows the live crowd, plans the whole outing with a group split, rewards the ride and food, or pays venues upfront. So what keeps any of them from copying us?`, 'competitor analysis'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · THE COMPETITION');
  title(['District and the booking apps sell tickets; none', 'plans the whole outing or cares for the venue.'], { w: 1680 });
  {
    const cols = ['hangout', 'Staying home', 'Walking in', 'District', 'BookMyShow', 'Swiggy Scenes', 'Playo'];
    const rows = ['Activity venues', 'Live crowd and wait', 'Whole-outing planner with group split', 'Rewards for ride and food', 'Venue paid upfront, no commission'];
    const V = [['y', 'y', 'y', 'y', 'y'], ['n', 'n', 'n', 'n', 'n'], ['y', 'n', 'n', 'n', ['p', 'paid on the day']],
      [['p', 'some listed'], 'n', 'n', 'n', 'n'], [['p', 'some listed'], 'n', 'n', 'n', 'n'], [['p', 'events only'], 'n', 'n', 'n', 'n'], [['p', 'sports only'], 'n', 'n', 'n', 'n']];
    const x0 = 450, cw = 140, ry = (r) => 470 + r * 82, rh = 82, HT = 396;
    add({ k: 'rect', name: 'hcol', x: x0 + 8, y: HT - 6, w: cw - 16, h: ry(5) - HT + 14, r: 26, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'card' });
    fx('hcol', 'rise', 300, 750, { dy: 30 });
    add({ k: 'rect', name: 'scol', x: x0 + cw + 8, y: HT - 6, w: cw - 16, h: ry(5) - HT + 14, r: 26, fill: null, line: { c: C.faint, w: 2, dash: 'dash' } });
    fx('scol', 'fade', 500, 500);
    text('why', 'People stay home for two reasons: travel, and time versus money.', 120, HT, 316, 70, { f: 'semi', sz: 18, c: C.ink, lh: 1.3, va: 'm' });
    fx('why', 'fade', 900, 500);
    cols.forEach((c, i) => {
      const t = i === 0 ? [{ t: 'hangout' }, { t: '.', c: C.cy }] : i === 1 ? [{ t: 'Staying home\n', f: 'semi', sz: 17, c: C.ink }, { t: 'STRONGEST RIVAL', f: 'bold', sz: 10.5, ls: 0.08, c: C.cyt }] : c;
      text(`ch${i}`, t, x0 + i * cw + 4, HT, cw - 8, 70, { f: i === 0 ? 'disp' : 'semi', sz: i === 0 ? 28 : 18, c: i === 0 ? C.ink : C.mute, align: 'c', va: 'm', lh: 1.2 });
      fx(`ch${i}`, 'rise', 400 + i * 100, 500, { dy: -24 }); // the headers drop in
    });
    rows.forEach((h, r) => {
      add({ k: 'line', name: `hl${r}`, x1: 120, y1: ry(r), x2: 1430, y2: ry(r), c: C.line, w: 1.5 });
      fx(`hl${r}`, 'wipe', 500 + r * 100, 700, { dir: 'left' });
      maxLines(`rl${r}`, h, 21, 'semi', 312, 2);
      text(`rl${r}`, h, 120, ry(r), 320, rh, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.25 });
      fx(`rl${r}`, 'rise', 700 + r * 160, 600, { dy: 18 });
      cols.forEach((c, i) => {
        const v = V[i][r], cx = x0 + i * cw + cw / 2, cyy = ry(r) + rh / 2, id = `mk${r}_${i}`;
        const t0 = i === 0 ? 1100 + r * 180 : 2100 + r * 90 + i * 40;
        if (v === 'y') {
          const dd = i === 0 ? 44 : 36;
          add({ k: 'oval', name: id, x: cx - dd / 2, y: cyy - dd / 2, w: dd, h: dd, fill: i === 0 ? CYG : C.grey2, sh: i === 0 ? 'glow' : undefined });
          add({ k: 'icon', name: id + 'i', x: cx - dd * 0.27, y: cyy - dd * 0.27, s: dd * 0.54, icon: 'check', c: i === 0 ? C.white : C.body, sw: 3 });
          fx(id, 'pop', t0, 480); fx(id + 'i', 'pop', t0 + 60, 480);
        } else if (v === 'n') {
          add({ k: 'rect', name: id, x: cx - 12, y: cyy - 1.5, w: 24, h: 3, r: 1.5, fill: C.faint });
          fx(id, 'fade', t0, 400);
        } else {
          add({ k: 'path', name: id, x: cx - 16, y: cyy - 27, w: 32, h: 32, geom: 'custom', vb: [32, 32], paths: [{ d: 'M16 2A14 14 0 1 1 16 30A14 14 0 1 1 16 2Z', fill: false }, { d: 'M16 2A14 14 0 0 0 16 30Z', stroke: false }], fill: C.mute, line: { c: C.mute, w: 2.5 } });
          text(id + 't', v[1], cx - cw / 2, cyy + 8, cw, 26, { sz: 15, c: C.mute, align: 'c', lh: 1.2 });
          fx(id, 'pop', t0, 450); fx(id + 't', 'fade', t0 + 80, 400);
        }
      });
    });
    add({ k: 'line', name: 'hl5', x1: 120, y1: ry(5), x2: 1430, y2: ry(5), c: C.line, w: 1.5 });
    fx('hl5', 'wipe', 1000, 700, { dir: 'left' });
    // legend and the booking apps' scale
    add({ k: 'oval', name: 'lg0', x: 122, y: 902, w: 16, h: 16, fill: C.grey2 });
    text('lg0t', 'Yes', 146, 894, 70, 32, { sz: 16, c: C.mute, va: 'm', lh: 1.1 });
    add({ k: 'path', name: 'lg1', x: 206, y: 902, w: 16, h: 16, geom: 'custom', vb: [16, 16], paths: [{ d: 'M8 1A7 7 0 1 1 8 15A7 7 0 1 1 8 1Z', fill: false }, { d: 'M8 1A7 7 0 0 0 8 15Z', stroke: false }], fill: C.mute, line: { c: C.mute, w: 1.6 } });
    text('lg1t', 'Partly', 230, 894, 90, 32, { sz: 16, c: C.mute, va: 'm', lh: 1.1 });
    add({ k: 'rect', name: 'lg2', x: 122, y: 944, w: 16, h: 3, r: 1.5, fill: C.faint });
    text('lg2t', 'No, or not public (Dec 2026)', 146, 930, 300, 32, { sz: 16, c: C.mute, va: 'm', lh: 1.1 });
    ['lg0', 'lg0t', 'lg1', 'lg1t', 'lg2', 'lg2t'].forEach((n) => fx(n, 'fade', 3100, 400));
    label('fl', 'THEIR SCALE', x0 + 2 * cw, 896, cw - 8, { align: 'r', sz: 15 });
    fx('fl', 'fade', 3100, 400);
    [[3, '₹3,259 Cr', 'orders, Jul–Sep 2026, +58%'], [4, '₹1,869 Cr', 'income, FY25'], [5, '₹1,529 Cr', 'Dineout + Scenes order value, Apr–Jun 2026'], [6, '5M+', 'players, sports only']].forEach(([i, n, s], k) => {
      const x = x0 + i * cw;
      maxLines(`fn${k}`, s, 14, 'body', cw - 12, 3);
      text(`fn${k}`, [{ t: n + '\n', f: 'semi', sz: 19, c: C.ink }, { t: s, sz: 14, c: C.mute }], x + 4, 892, cw - 8, 110, { align: 'c', lh: 1.25 });
      fx(`fn${k}`, 'rise', 3250 + k * 150, 500, { dy: 12 });
    });
  }

  // =====================================================================
  // 40 · WHY WE WIN (positioning map; what is hard to copy)
  L.slide({
    hold: 8400,
    notes: notes(`Any rival could copy our features, but none can copy what sits underneath them. On this map, the booking apps cluster at ticket-only and commission, while HANGOUT alone owns the whole outing and pays venues upfront. What is hard to copy is the owners' trust, earned visit by visit, taking the venue's risk by buying hours upfront, users' saved scores and memories, and, once registered, the designs of the game look. Next, the strengths that make this buildable.`, 'positioning, defensibility'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · WHY WE WIN');
  title(['Features can be copied; trust, risk-taking', 'and memories cannot.'], { w: 1680 });
  {
    const X0 = 200, X1 = 1060, Y0 = 448, Y1 = 880, mx = (X0 + X1) / 2, my = (Y0 + Y1) / 2;
    add({ k: 'rect', name: 'pmq', x: mx, y: Y0, w: X1 - mx, h: my - Y0, r: 0, fill: C.cyl });
    add({ k: 'line', name: 'pmx', x1: X0, y1: my, x2: X1, y2: my, c: C.grey, w: 2 });
    add({ k: 'line', name: 'pmy', x1: mx, y1: Y0, x2: mx, y2: Y1, c: C.grey, w: 2 });
    fx('pmx', 'wipe', 300, 700, { dir: 'left' }); fx('pmy', 'wipe', 300, 700, { dir: 'down' }); fx('pmq', 'fade', 900, 600);
    head('pmxh', X1 + 8, my, 0, 14, C.grey, 950); head('pmyh', mx, Y0 - 8, -Math.PI / 2, 14, C.grey, 950);
    text('ax1', 'Ticket or slot only', X0, my + 12, 300, 30, { f: 'semi', sz: 19, c: C.mute, lh: 1.1 });
    text('ax2', 'Whole outing', X1 - 300, my + 12, 300, 30, { f: 'semi', sz: 19, c: C.cyt, align: 'r', lh: 1.1 });
    text('ay1', 'Venues paid upfront', mx + 16, Y0 - 14, 300, 30, { f: 'semi', sz: 19, c: C.cyt, lh: 1.1 });
    text('ay2', 'Venues pay commission', mx + 16, Y1 - 28, 300, 30, { f: 'semi', sz: 19, c: C.mute, lh: 1.1 });
    ['ax1', 'ax2', 'ay1', 'ay2'].forEach((n) => fx(n, 'fade', 1000, 450));
    const apps = [['Playo', 250, 742], ['Swiggy Scenes', 300, 806], ['District', 470, 752], ['BookMyShow', 380, 856]];
    apps.forEach(([n, x, y], i) => {
      add({ k: 'oval', name: `ap${i}`, x: x - 13, y: y - 13, w: 26, h: 26, fill: '9AA8B7' });
      text(`apt${i}`, n, x + 22, y - 16, 220, 32, { f: 'semi', sz: 20, c: C.body, va: 'm', lh: 1.1 });
      fx(`ap${i}`, 'rise', 1400 + i * 180, 550, { dy: -60 }); fx(`apt${i}`, 'fade', 1500 + i * 180, 420); // the dots fall into place
    });
    add({ k: 'oval', name: 'hg', x: 930 - 32, y: 540 - 32, w: 64, h: 64, fill: CYG, sh: 'glow' });
    add({ k: 'text', name: 'hgt', x: 640, y: 512, w: 250, h: 56, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 36, ls: -0.02, c: C.ink, align: 'r', va: 'm' });
    fx('hg', 'rise', 2300, 1100, { dy: 260, dx: -320 }); fx('hg', 'pulse', 3500, 900, { by: 1.1, n: 1 }); fx('hgt', 'rise', 3300, 600, { dy: 14 });
    source('pms', 'Placement is qualitative, from public information, December 2026.', 120, 914, 940, 3600);
    // what is hard to copy
    label('hcl', 'HARD TO COPY', 1182, 398, 600, { c: C.cyt });
    fx('hcl', 'fade', 3700, 400);
    ['Venue owners’ trust, earned visit by visit', 'Taking the venue’s risk by buying hours upfront', 'Users’ saved scores and memories', 'Registered designs of the game look'].forEach((t, i) => {
      const y = 440 + i * 100, t0 = 3900 + i * 300;
      add({ k: 'rect', name: `sh${i}`, x: 1180, y, w: 620, h: 86, r: 22, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(`shb${i}`, 'shield-check', 1204, y + 17, 52, i === 0 ? 'solid' : 'tint');
      maxLines(`sht${i}`, t, 21, 'semi', 506, 1);
      text(`sht${i}`, t, 1272, y, 520, 86, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.2 });
      rise([`sh${i}`], t0, 600, 30); [`shb${i}`, `shb${i}_i`].forEach((n) => fx(n, 'pop', t0 + 150, 400)); fx(`sht${i}`, 'fade', t0 + 200, 400);
    });
    add({ k: 'rect', name: 'pl', x: 1180, y: 852, w: 620, h: 138, r: 24, fill: INKG, sh: 'card' });
    text('plt', 'Booking apps stop at the ticket.\nHANGOUT owns the whole outing.', 1214, 852, 570, 138, { f: 'semi', sz: 27, c: C.white, va: 'm', lh: 1.32 });
    rise(['pl'], 5300, 650, 26); fx('plt', 'rise', 5450, 600, { dy: 14 });
  }

  // =====================================================================
  // 41 · OUR STRENGTHS
  L.slide({
    hold: 7600,
    notes: notes(`Building it needs the right founder and the right support. I studied computer science and build and design the app myself, I have field access through the interviews and agreed venues, I built a community through the meetup that started HANGOUT, and the model is one owners accept, all backed by the IITH faculty guides, E-Cell, incubator and IP cell. The strategy is focused differentiation for friend groups, with a cost edge for venues. Next, how HANGOUT earns its money.`, 'competencies, firm positioning'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · OUR STRENGTHS');
  title(['Founder skills, field access and the IIT Hyderabad', 'ecosystem make this buildable.'], { w: 1680 });
  {
    const cards = [['code', 'Tech and design in-house', 'B.Tech in Computer Science; I build and design the app'], ['map-pin', 'Field access', 'The interviews and agreed venues shown earlier'],
      ['users', 'Community-building', 'The meetup that started HANGOUT, organised myself'], ['handshake', 'A model owners accept', 'Hours bought upfront, with no commission']];
    cards.forEach(([ic, h, d], i) => {
      const c = i % 2, r = Math.floor(i / 2), x = 120 + c * 482, y = 410 + r * 206, id = `cp${i}`;
      add({ k: 'rect', name: id, x, y, w: 462, h: 190, r: 24, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(id + 'b', ic, x + 26, y + 26, 56, i === 0 ? 'solid' : 'tint');
      text(id + 'h', h, x + 26, y + 94, 410, 34, { f: 'semi', sz: 24, c: C.ink, va: 'm', lh: 1.2 });
      maxLines(id + 'd', d, 19, 'body', 404, 2);
      text(id + 'd', d, x + 26, y + 130, 410, 56, { sz: 19, lh: 1.35 });
      rise([id], 300 + i * 220, 650, 22); [id + 'b', id + 'b_i'].forEach((n) => fx(n, 'pop', 420 + i * 220, 400)); rise([id + 'h', id + 'd'], 460 + i * 220, 550, 12);
    });
    add({ k: 'rect', name: 'eco', x: 120, y: 836, w: 944, h: 154, r: 24, fill: C.cyl });
    badge('ecob', 'building-2', 148, 883, 60, 'ring');
    text('ecot', [{ t: 'Backed by the IITH ecosystem\n', f: 'semi', sz: 24, c: C.ink }, { t: 'Faculty guides, the E-Cell, the incubator and the IP cell', sz: 20, c: C.body }], 232, 856, 800, 114, { va: 'm', lh: 1.4 });
    rise(['eco'], 1300, 650, 22); ['ecob', 'ecob_i'].forEach((n) => fx(n, 'pop', 1450, 400)); fx('ecot', 'fade', 1500, 500);
    // firm positioning: the grid draws, then the chosen cell fills and glows
    const GX = 1250, GY = 478, CWd = 270, CH = 192, G = 8;
    label('gsl', 'FIRM POSITIONING', 1122, 408, 400, { c: C.cyt }); fx('gsl', 'fade', 1800, 400);
    text('gc0', 'Lower cost', GX, 440, CWd, 30, { f: 'semi', sz: 18, c: C.mute, align: 'c', va: 'm', lh: 1.1 });
    text('gc1', 'Differentiation', GX + CWd + G, 440, CWd, 30, { f: 'semi', sz: 18, c: C.mute, align: 'c', va: 'm', lh: 1.1 });
    text('gr0', 'Broad\nmarket', 1110, GY + CH / 2 - 26, 126, 56, { f: 'semi', sz: 18, c: C.mute, align: 'r', lh: 1.2 });
    text('gr1', 'Focused\nsegment', 1110, GY + CH + G + CH / 2 - 26, 126, 56, { f: 'semi', sz: 18, c: C.mute, align: 'r', lh: 1.2 });
    ['gc0', 'gc1', 'gr0', 'gr1'].forEach((n) => fx(n, 'fade', 1900, 400));
    [['Cost leadership', 0, 0], ['Differentiation', 1, 0], ['Cost focus', 0, 1], ['Focused differentiation', 1, 1]].forEach(([t, c, r], i) => {
      const x = GX + c * (CWd + G), y = GY + r * (CH + G);
      add({ k: 'rect', name: `gq${i}`, x, y, w: CWd, h: CH, r: 20, fill: C.surf, line: { c: C.line, w: 1.5 }, t: c === 1 && r === 1 ? '' : t, f: 'semi', sz: 20, c: C.mute, align: 'c', va: 'm' });
      fx(`gq${i}`, 'scale', 2000 + i * 120, 500, { from: 0.94 });
    });
    const hx = GX + CWd + G, hy = GY + CH + G;
    add({ k: 'rect', name: 'gqh', x: hx, y: hy, w: CWd, h: CH, r: 20, fill: CYG, sh: 'glow' });
    fx('gqh', 'wipe', 2700, 650, { dir: 'down' }); fx('gqh', 'pulse', 3500, 800, { by: 1.04, n: 1 });
    text('gqt', [{ t: 'Focused\ndifferentiation\n', f: 'semi', sz: 22, c: C.white }, { t: 'HANGOUT', f: 'bold', sz: 16, ls: 0.14, c: C.cyl }], hx + 24, hy + 24, CWd - 48, CH - 48, { va: 'm', lh: 1.25, pGap: 6 });
    fx('gqt', 'fade', 3100, 400);
    text('gsv', 'Focused differentiation, with a cost edge for venues.', 1122, 896, 678, 90, { f: 'semi', sz: 22, c: C.ink, lh: 1.35 });
    fx('gsv', 'rise', 3600, 600, { dy: 14 });
  }

  // =====================================================================
  // 42 · HOW IT EARNS (four options; resale chosen)
  L.slide({
    hold: 8400,
    notes: notes(`To earn, the model has to suit venue owners first. We compared commission, a priority line, a console subscription and resale on venue acceptance, customer price and cash timing, and as one owner told us, "By charging commission, no arcade zone owner is happy." So commission was dropped, the priority line stays as the venue's offer, the subscription comes later, and resale was chosen: HANGOUT buys hours upfront and sells them at ₹200 against the ₹250 walk-in. Next, what one ₹200 hour creates.`, 'revenue model options'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · HOW IT EARNS');
  title(['Owners reject commission, so HANGOUT', 'buys their hours upfront.'], { w: 1680 });
  {
    const OX = (j) => 370 + j * 236, OW = 210, CS = 800, CJ = 620;
    add({ k: 'rect', name: 'hc', x: OX(3) - 8, y: 400, w: OW + 16, h: 520, r: 26, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'glow' });
    const tB = CS + 3 * CJ + 500;
    fx('hc', 'wipe', tB, 700, { dir: 'up' }); // the resale border draws and glows
    const opts = [['percent', 'Commission'], ['zap', 'Priority line'], ['monitor-smartphone', 'Console subscription'], ['repeat', 'Resale']];
    const rows = [['Venue acceptance', ['Low: owners reject commission', 'High: no cash cost to the venue', 'Medium: a monthly fee', 'High: paid upfront, no commission']],
      ['Customer price', ['Walk-in price', 'Walk-in price', 'Walk-in price', '₹200 an hour vs ₹250 walk-in']],
      ['Cash timing', ['Venue paid later, minus a cut', 'No cash to HANGOUT', 'Monthly, from venues', 'Venue paid upfront']]];
    rows.forEach(([lb], r) => {
      const y = 508 + r * 104;
      add({ k: 'line', name: `tl${r}`, x1: 120, y1: y, x2: OX(3) - 12, y2: y, c: C.line, w: 1.5 });
      text(`tr${r}`, lb, 120, y, 240, 104, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.2 });
      fx(`tl${r}`, 'wipe', 300 + r * 120, 500, { dir: 'left' }); fx(`tr${r}`, 'fade', 400 + r * 120, 400);
    });
    add({ k: 'line', name: 'tl3', x1: 120, y1: 820, x2: OX(3) - 12, y2: 820, c: C.line, w: 1.5 }); fx('tl3', 'wipe', 660, 500, { dir: 'left' });
    text('tr3', 'Decision', 120, 820, 240, 96, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.2 }); fx('tr3', 'fade', 760, 400);
    const dec = [['Dropped', 'grey'], ['Kept as the venue’s offer', 'tint'], ['Later add-on', 'tint'], ['Chosen', 'solid']];
    // the columns reveal from left to right
    opts.forEach(([ic, n], j) => {
      const t0 = CS + j * CJ;
      badge(`ob${j}`, ic, OX(j) + OW / 2 - 24, 412, 48, j === 3 ? 'solid' : 'grey');
      text(`on${j}`, n, OX(j), 464, OW, 30, { f: 'semi', sz: 20, c: C.ink, align: 'c', va: 'm', lh: 1.1 });
      [`ob${j}`, `ob${j}_i`].forEach((x) => fx(x, 'pop', t0, 400)); fx(`on${j}`, 'fade', t0 + 40, 400);
      rows.forEach(([, cells], r) => {
        const c = cells[j], y = 508 + r * 104;
        maxLines(`tc${r}${j}`, c, 19, j === 3 ? 'semi' : 'body', OW - 16, 3);
        text(`tc${r}${j}`, c, OX(j) - 4, y, OW + 8, 104, { f: j === 3 ? 'semi' : 'body', sz: 19, c: j === 3 ? C.ink : C.body, align: 'c', va: 'm', lh: 1.3 });
        fx(`tc${r}${j}`, 'fade', t0 + 150 + r * 110, 400);
      });
      const [t, s] = dec[j], w = j === 1 ? 210 : 150;
      add({ k: 'rect', name: `dc${j}`, x: OX(j) + (OW - w) / 2, y: 848, w, h: 40, r: 20, fill: { grey: 'EEF2F6', tint: C.cyl, solid: CYG }[s], t, f: 'semi', sz: j === 1 ? 16 : 17, c: { grey: C.mute, tint: C.cyt, solid: C.white }[s], align: 'c', va: 'm' });
      fx(`dc${j}`, 'pop', j === 3 ? tB + 750 : t0 + 500, j === 3 ? 500 : 420); // "Chosen" stamps in last
    });
    // the owner's words slide in from the right
    const tQ = tB + 1300;
    add({ k: 'rect', name: 'q', x: 1360, y: 400, w: 440, h: 590, r: 28, fill: INKG, sh: 'card' });
    add({ k: 'icon', name: 'qi', x: 1400, y: 448, s: 56, icon: 'quote', c: C.sky, sw: 2 });
    text('qt', '“By charging commission, no arcade zone owner is happy.”', 1400, 540, 370, 340, { f: 'semi', sz: 40, c: C.white, lh: 1.28 });
    text('qs', 'A venue owner, in our interviews.', 1400, 920, 370, 30, { sz: 19, c: C.faint, va: 'm' });
    rise(['q', 'qi', 'qt', 'qs'], tQ, 750, 0, 80);
  }

  // =====================================================================
  // 43 · THE ₹200 HOUR (reference money-split flow)
  L.slide({
    hold: 8600,
    notes: notes(`Resale makes every ₹200 hour work for all three parties. The customer saves ₹50 against the ₹250 walk-in price, the venue receives ₹116.67 upfront for an hour that would often sit empty, and HANGOUT keeps ₹83.33 to fund Adrenals for the ride and food, and its margin. On one Bounsee P5 pack, 45 hours bought upfront for ₹5,250 sell for ₹9,000, a ₹3,750 spread, and the pack breaks even at hour 27 of 45. Next, the full business model built around this hour.`, 'value creation and capture, unit economics'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · THE ₹200 HOUR');
  title(['Every ₹200 hour creates value', 'for all three parties.']);
  {
    add({ k: 'rect', name: 'fa', x: 120, y: 470, w: 300, h: 170, r: 28, fill: INKG, t: [{ t: '₹200\n', f: 'disp', sz: 54, c: C.white }, { t: 'the customer pays an hour', sz: 19, c: C.faint }], f: 'body', sz: 19, align: 'c', va: 'm', lh: 1.15 });
    fx('fa', 'scale', 300, 700, { from: 0.9 });
    text('fat', [{ t: 'CUSTOMER\n', f: 'bold', sz: 17, ls: 0.14, c: C.cyt }, { t: 'Saves ₹50 against the ₹250 walk-in price', f: 'semi', sz: 20, c: C.ink }], 124, 660, 300, 90, { lh: 1.35 });
    fx('fat', 'rise', 700, 600, { dy: 16 });
    // two bands flow out: muted to the venue, accent to HANGOUT
    add({ k: 'path', name: 'bandv', x: 420, y: 410, w: 680, h: 320, geom: 'custom', vb: [680, 320], paths: [{ d: 'M0 60 C340 60 340 10 680 10 L680 140 C340 140 340 159 0 159 Z' }], fill: { lin: 0, stops: [[0, 'C9D4DE'], [1, 'E4EBF2']] }, line: null });
    add({ k: 'path', name: 'bandh', x: 420, y: 410, w: 680, h: 320, geom: 'custom', vb: [680, 320], paths: [{ d: 'M0 159 C340 159 340 206 680 206 L680 306 C340 306 340 230 0 230 Z' }], fill: { lin: 0, stops: [[0, '7FDBF5'], [1, C.cy]] }, line: null });
    fx('bandv', 'wipe', 900, 1100, { dir: 'left' }); fx('bandh', 'wipe', 1050, 1100, { dir: 'left' });
    add({ k: 'rect', name: 'fb', x: 1100, y: 410, w: 360, h: 140, r: 24, fill: C.deep });
    add({ k: 'rect', name: 'fc', x: 1100, y: 600, w: 360, h: 132, r: 24, fill: C.cy, sh: 'glow' });
    fx('fb', 'rise', 1800, 700, { dy: 20 }); fx('fc', 'pop', 2000, 600);
    // the two card numbers tick up frame by frame: two stacked panels cannot both use rolling strips,
    // since each would sit under the other's mask column. Only the last frame stays; check.js skips the rest.
    const tick = (id, val, x, y, w, h, sz, col, d, dur, K = 14) => {
      for (let i = 1; i <= K; i++) {
        const v = i === K ? val : val * (1 - Math.pow(1 - i / K, 3)), n = `${id}${i === K ? '' : '_k' + i}`;
        add(Object.assign({ k: 'text', name: n, x, y, w, h, t: `₹${v.toFixed(2)}`, f: 'disp', sz, ls: -0.02, c: col, align: 'c', va: 'm', lh: 1.1 }, i === K ? {} : { odo: { tick: 1 } }));
        fx(n, 'fade', i === 1 ? d : d + (dur * (i - 1)) / K, i === 1 ? 250 : 1);
        if (i < K) fx(n, 'out', d + (dur * i) / K, 1);
      }
      return { end: d + dur };
    };
    const cb = tick('fbn', 116.67, 1110, 422, 340, 64, 48, C.white, 2400, 1000);
    const cc = tick('fcn', 83.33, 1110, 608, 340, 64, 48, C.white, 2700, 1000);
    text('fbs', 'paid upfront to the venue', 1110, 492, 340, 30, { sz: 19, c: C.cyl2, align: 'c', va: 'm', lh: 1.1 });
    text('fcs', 'kept by HANGOUT', 1110, 678, 340, 30, { sz: 19, c: C.white, align: 'c', va: 'm', lh: 1.1 });
    fx('fbs', 'fade', 2300, 400); fx('fcs', 'fade', 2400, 400);
    text('fbt', [{ t: 'VENUE\n', f: 'bold', sz: 17, ls: 0.14, c: C.deep }, { t: 'Cash upfront for hours that would sit empty', f: 'semi', sz: 20, c: C.ink }], 1496, 420, 304, 120, { lh: 1.35 });
    text('fct', [{ t: 'HANGOUT\n', f: 'bold', sz: 17, ls: 0.14, c: C.cyt }, { t: 'Funds Adrenals for the ride and food, and the margin', f: 'semi', sz: 20, c: C.ink }], 1496, 606, 304, 120, { lh: 1.35 });
    fx('fbt', 'rise', Math.max(cb.end, 2900) - 300, 600, { dy: 16 }); fx('fct', 'rise', Math.max(cc.end, 3000) - 200, 600, { dy: 16 });
    // one pack: 45 hour blocks; break-even after hour 27, then the rest turn accent
    const X0 = 120, P = 37, CW = 32, Y = 840, n = 45, be = 27, tP = 3600;
    label('pkl', 'ONE PACK · BOUNSEE P5 · 45 HOURS', 122, 790, 700); fx('pkl', 'fade', tP - 100, 400);
    for (let i = 0; i < n; i++) {
      add({ k: 'rect', name: `pc${i}`, x: X0 + i * P, y: Y, w: CW, h: 52, r: 8, fill: C.grey2 });
      fx(`pc${i}`, 'pop', tP + i * 32, 300);
    }
    const mx = X0 + be * P - 2.5, tM = tP + be * 32 + 120;
    add({ k: 'line', name: 'pbm', x1: mx, y1: 822, x2: mx, y2: 908, c: C.ink, w: 3 });
    label('pbl', 'BREAK-EVEN · HOUR 27 OF 45', mx - 200, 790, 400, { c: C.ink, align: 'c' });
    fx('pbm', 'rise', tM, 450, { dy: -30 }); fx('pbl', 'fade', tM + 100, 400);
    const tA = tP + n * 32 + 250;
    for (let i = be; i < n; i++) {
      add({ k: 'rect', name: `pa${i}`, x: X0 + i * P, y: Y, w: CW, h: 52, r: 8, fill: CYG });
      fx(`pa${i}`, 'fade', tA + (i - be) * 45, 300);
    }
    const tC = tA + (n - be) * 45 + 200;
    text('pk1', [{ t: '₹5,250', f: 'semi', c: C.ink }, { t: ' paid upfront, valid six months, recovered by hour 27', c: C.body }], 120, 918, 960, 34, { sz: 21, va: 'm', lh: 1.2 });
    text('pk2', [{ t: '₹9,000', f: 'semi', c: C.ink }, { t: ' when all 45 sell: a ', c: C.body }, { t: '₹3,750', f: 'semi', c: C.cyt }, { t: ' spread', c: C.body }], mx + 20, 918, 1800 - mx - 20, 34, { sz: 21, va: 'm', lh: 1.2 });
    fx('pk1', 'rise', tM + 300, 600, { dy: 14 }); fx('pk2', 'rise', tC, 600, { dy: 14 });
  }

  // =====================================================================
  // 44 · THE BUSINESS MODEL (all nine blocks, in storytelling order)
  L.slide({
    hold: 8400,
    notes: notes(`This hour sits at the heart of the business model. Friend groups of students and young professionals are the customers and independent venues the supply, reached through the app, venue QR, fests and invites, and kept through missions, leaderboards and memories. Revenue is the resale spread now, with subscriptions and promoted listings later, resting on prepaid hour stock and agreed pilot venues, while the costs are hours, rewards, hosting, events and IP filings. Next, which parts of the chain HANGOUT runs itself.`, 'business model canvas'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · THE BUSINESS MODEL');
  title(['The business runs on bulk-bought hours', 'resold below walk-in price.'], { w: 1680 });
  {
    const CX = (i) => 120 + i * 338, CW = 328, Y0 = 404, YH = 372, HH = 181;
    const blk = (id, icon, lb, items, x, y, w, h, d, o = {}) => {
      add({ k: 'rect', name: id, x, y, w, h, r: 20, fill: o.fill || C.surf, line: o.line });
      add({ k: 'rect', name: id + 'g', x, y, w, h, r: 20, fill: null, line: { c: C.cy, w: 2.5 }, sh: 'glow' });
      add({ k: 'icon', name: id + 'i', x: x + 20, y: y + 18, s: 22, icon, c: o.col || C.cyd, sw: 2.2 });
      label(id + 'l', lb, x + 52, y + 15, w - 64, { sz: 15, c: o.col || C.cyt });
      fx(id, 'fade', d, 500); fx(id + 'i', 'pop', d + 100, 380); fx(id + 'l', 'fade', d + 100, 380);
      fx(id + 'g', 'fade', d + 150, 300); fx(id + 'g', 'out', d + 900, 400); // a brief glow as it is spoken
      let yy = y + 58;
      items.forEach((t, k) => {
        const hi = Array.isArray(t), s = hi ? t[0] : t, iw = (o.iw || w) - 60;
        const n = maxLines(`${id}t${k}`, s, 19, hi ? 'semi' : 'body', iw - 6, 3);
        add({ k: 'oval', name: `${id}m${k}`, x: x + 22, y: yy + 9, w: 8, h: 8, fill: hi ? C.cy : C.faint });
        text(`${id}t${k}`, s, x + 40, yy, iw, n * 25 + 4, { f: hi ? 'semi' : 'body', sz: 19, c: hi ? C.cyt : C.ink, lh: 1.3 });
        fx(`${id}m${k}`, 'fade', d + 200 + k * 90, 350); fx(`${id}t${k}`, 'fade', d + 220 + k * 90, 400);
        yy += n * 25 + 14;
      });
      if (yy > y + h + 4) L.warn.push(`slide ${L.SI}: block ${id} overflows (${Math.round(yy - y)} > ${h})`);
    };
    blk('bs', 'users', 'CUSTOMER SEGMENTS', ['Friend groups of students and young professionals', 'Independent venues, as supply'], CX(4), Y0, CW, YH, 300);
    blk('bv', 'sparkles', 'VALUE PROPOSITIONS', [['Customers: the whole outing, cheaper and rewarded'], ['Venues: weekdays filled, paid upfront']], CX(2), Y0, CW, YH, 800, { fill: C.cyl, line: { c: C.cyl2, w: 2 } });
    blk('bc', 'send', 'CHANNELS', ['App and venue QR', 'Campus fests', 'Friend invites'], CX(3), Y0 + HH + 10, CW, HH, 1300);
    blk('br', 'heart', 'CUSTOMER RELATIONSHIPS', ['Missions', 'Skill leaderboards', 'Memories'], CX(3), Y0, CW, HH, 1800);
    blk('bm', 'banknote', 'REVENUE STREAMS', [['Now: the resale spread on prepaid hours'], 'Later: console subscription, promoted listings, insights'], 965, 786, 835, 204, 2300, { iw: 760 });
    blk('bk', 'boxes', 'KEY RESOURCES', [['Prepaid hour stock'], 'App and design', 'Venue relationships'], CX(1), Y0 + HH + 10, CW, HH, 2800);
    blk('ba', 'list-checks', 'KEY ACTIVITIES', [['Buy hours in bulk'], 'Price and resell', 'Run the app and rewards'], CX(1), Y0, CW, HH, 3300);
    blk('bp', 'handshake', 'KEY PARTNERS', ['Agreed pilot venues', 'IITH ecosystem', 'Payment gateway and a ride partner, pitch planned'], CX(0), Y0, CW, YH, 3800);
    blk('bx', 'receipt', 'COST STRUCTURE', ['Hours bought upfront, and rewards', 'Hosting and events', 'IP filings'], 120, 786, 835, 204, 4300, { iw: 760 });
  }

  // =====================================================================
  // 45 · HOW VALUE IS DELIVERED (value chain; in-house and partners)
  L.slide({
    hold: 8200,
    notes: notes(`To deliver that model, HANGOUT runs the core of the value chain itself. All five primary activities, from sourcing hours and pricing them to planning, check-in and reward, are in-house, supported by technology, people, procurement and infrastructure. Product, app and design, venue onboarding and pricing, and community and brand stay in-house, while partners handle payments and hosting, legal, CA and IP filings, and fest equipment and rides. Next, how we reach the first customers.`, 'value chain, in-house vs outsourced activities'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · HOW VALUE IS DELIVERED');
  title(['HANGOUT runs the core of the chain', 'and partners for the rest.'], { w: 1680 });
  {
    const X0 = 120, X1 = 1060, TIP = 1180;
    label('sl', 'SUPPORT ACTIVITIES', 122, 404, 500); fx('sl', 'fade', 250, 400);
    [['cpu', 'Technology', 'Customer app, venue console and rewards'], ['users', 'People', 'Founder-led tech, design and community'], ['package', 'Procurement', 'Prepaid venue hours, bought in bulk'], ['landmark', 'Infrastructure', 'IITH incubator, legal, finance and IP']].forEach(([ic, h, d], i) => {
      const y = 440 + i * 70, n = `sb${i}`;
      add({ k: 'rect', name: n, x: X0, y, w: X1 - X0, h: 58, r: 14, fill: C.surf });
      add({ k: 'icon', name: n + 'i', x: X0 + 20, y: y + 17, s: 24, icon: ic, c: C.cyd, sw: 2.2 });
      text(n + 'h', h, X0 + 58, y, 220, 58, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.1 });
      text(n + 'd', d, X0 + 290, y, 640, 58, { sz: 19, c: C.body, va: 'm', lh: 1.1 });
      rise([n, n + 'i', n + 'h', n + 'd'], 350 + i * 180, 550, 0, -50);
    });
    label('pl', 'PRIMARY ACTIVITIES · ALL IN-HOUSE', 122, 738, 600, { c: C.cyt }); fx('pl', 'fade', 1200, 400);
    const pr = ['Source hours', 'Price and list', 'Plan and book', 'Check in', 'Reward and return'];
    const cw = (X1 - X0 + 4 * 6) / 5, nt = 34, cy0 = 776, ch = 214;
    pr.forEach((t, i) => {
      const w = cw, n = `pc${i}`, xs = X0 + i * (cw - 6);
      const d = i === 0 ? `M0 0 L${w - nt} 0 L${w} ${ch / 2} L${w - nt} ${ch} L0 ${ch} Z` : `M0 0 L${w - nt} 0 L${w} ${ch / 2} L${w - nt} ${ch} L0 ${ch} L${nt} ${ch / 2} Z`;
      add({ k: 'path', name: n, x: xs, y: cy0, w, h: ch, geom: 'custom', vb: [w, ch], paths: [{ d }], fill: i % 2 ? { lin: 45, stops: [[0, '1CC2EE'], [1, '0089C2']] } : CYG, line: null });
      text(n + 't', t, xs + (i ? nt + 4 : 14), cy0, w - nt - (i ? nt + 8 : 18), ch, { f: 'semi', sz: 22, c: C.white, align: 'c', va: 'm', lh: 1.2 });
      rise([n, n + 't'], 1350 + i * 260, 500, 0, -70); // like a conveyor
    });
    add({ k: 'path', name: 'mg', x: X1 + 8, y: 440, w: TIP - X1 - 8, h: cy0 + ch - 440, geom: 'custom', vb: [TIP - X1 - 8, cy0 + ch - 440], paths: [{ d: `M0 0 L${TIP - X1 - 8} ${(cy0 + ch - 440) / 2} L0 ${cy0 + ch - 440} Z` }], fill: C.cyl2, line: null });
    text('mgt', 'Margin', X1 + 14, 440 + (cy0 + ch - 440) / 2 - 16, 90, 32, { f: 'semi', sz: 17, c: C.cyt, va: 'm', lh: 1.1 });
    fx('mg', 'wipe', 2800, 600, { dir: 'left' }); fx('mgt', 'fade', 3100, 400);
    const side = (id, lb, col, st, items, y, h, d, o) => {
      add({ k: 'rect', name: id, x: 1240, y, w: 560, h, r: 28, fill: o.fill, line: o.line, sh: o.sh });
      label(id + 'l', lb, 1276, y + 26, 480, { c: col });
      rise([id], d, 650, 26); fx(id + 'l', 'fade', d + 150, 400);
      items.forEach(([ic, t], i) => {
        const yy = y + 72 + i * 70;
        badge(`${id}b${i}`, ic, 1276, yy, 52, st);
        text(`${id}t${i}`, t, 1346, yy - 4, 430, 60, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.2 });
        [`${id}b${i}`, `${id}b${i}_i`].forEach((n) => fx(n, 'pop', d + 250 + i * 160, 400)); fx(`${id}t${i}`, 'fade', d + 300 + i * 160, 400);
      });
    };
    side('ih', 'IN-HOUSE', C.cyt, 'solid', [['code', 'Product, app and design'], ['store', 'Venue onboarding and pricing'], ['heart', 'Community and brand']], 404, 290, 3400, { fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'card' });
    side('pt', 'PARTNERS', C.mute, 'grey', [['credit-card', 'Payments and hosting'], ['scale', 'Legal, CA and IP filings'], ['truck', 'Fest equipment and rides']], 712, 278, 4300, { fill: C.surf });
  }
};
