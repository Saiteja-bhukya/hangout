// Batch 3 · slides 26–38: value proposition canvases, hypothesis testing, external environment, industry, revenue model, business model, value chain.
'use strict';
module.exports = (L) => {
  const { C, CYG, INKG, add, fx, text, badge, title, eyebrow, chrome, label, notes } = L;
  const rise = (names, d, dur = 700, dy = 24) => names.forEach((n) => fx(n, 'rise', d, dur, { dy }));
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

  // ---------------------------------------------------------------------
  // value proposition canvas geometry shared by 26 and 27 (bands: gains / pains / jobs)
  const TOP = 448, AE = 644, BE = 840, BOT = 994;
  const rowsAt = (y0) => [0, 1, 2, 3].map((i) => y0 + i * 36);
  const listRows = (id, items, x, w, y0, mk, d0, step = 160) => {
    items.forEach((t, i) => {
      const y = y0 + i * 36;
      add({ k: 'oval', name: `${id}m${i}`, x: x + 36, y: y + 11, w: 10, h: 10, fill: mk });
      maxLines(`${id}t${i}`, t, 20, 'body', w - 104, 1);
      text(`${id}t${i}`, t, x + 60, y, w - 96, 32, { sz: 20, c: C.ink, va: 'm', lh: 1.2 });
      fx(`${id}m${i}`, 'pop', d0 + i * step, 350); fx(`${id}t${i}`, 'fade', d0 + 40 + i * step, 450);
    });
  };
  const panel = (name, x, w, fill, d, line) => {
    add({ k: 'rect', name, x, y: TOP, w, h: BOT - TOP, r: 28, fill, line, sh: line ? 'soft' : undefined });
    add({ k: 'line', name: name.replace('!!', '') + 'd1', x1: x + 28, y1: AE, x2: x + w - 28, y2: AE, c: C.line, w: 2 });
    add({ k: 'line', name: name.replace('!!', '') + 'd2', x1: x + 28, y1: BE, x2: x + w - 28, y2: BE, c: C.line, w: 2 });
    rise([name], d, 750, 30);
    fx(name.replace('!!', '') + 'd1', 'wipe', d + 300, 500, { dir: 'left' }); fx(name.replace('!!', '') + 'd2', 'wipe', d + 300, 500, { dir: 'left' });
  };
  const hdr = (id, icon, t, x, col, d) => {
    add({ k: 'icon', name: id + 'i', x, y: 410, s: 24, icon, c: col, sw: 2.4 });
    label(id, t, x + 34, 408, 700, { c: col });
    fx(id + 'i', 'pop', d, 400); fx(id, 'fade', d, 400);
  };
  const matchLines = (id, x1, x2, col, d0) => {
    rowsAt(690).forEach((y, i) => {
      const cy = y + 16;
      add({ k: 'line', name: `${id}l${i}`, x1: x1 + 6, y1: cy, x2: x2 - 6, y2: cy, c: col, w: 2.5 });
      add({ k: 'oval', name: `${id}a${i}`, x: x1 - 6, y: cy - 6, w: 12, h: 12, fill: col });
      add({ k: 'oval', name: `${id}b${i}`, x: x2 - 6, y: cy - 6, w: 12, h: 12, fill: col });
      fx(`${id}a${i}`, 'pop', d0 + i * 220, 300); fx(`${id}l${i}`, 'wipe', d0 + 80 + i * 220, 450, { dir: 'left' }); fx(`${id}b${i}`, 'pop', d0 + 450 + i * 220, 300);
    });
  };

  // =====================================================================
  // 26 · CUSTOMER VALUE PROPOSITION CANVAS (journey row 3 of 3)
  L.slide({
    hold: 9200,
    notes: notes(`And the statement only holds if it fits what customers need, so this canvas sets the customer profile beside what HANGOUT offers. Friend groups want to plan an outing, try something new nearby, stay in budget and make memories, and their pains are hidden places, queues, slow group decisions and poor value per minute. Each pain has a matching reliever: one app for every venue, the crowd level before leaving, invite–vote–split and a below-walk-in price, while Adrenals, mission-based levels, skill leaderboards and saved memories create the gains across all six steps of the outing. Next, the same canvas for venues.`, 'value proposition canvas (customer), gamification design'),
  });
  chrome();
  eyebrow('VALUE PROPOSITION · CUSTOMERS');
  title(['For customers, every major pain', 'has a matching reliever.'], { w: 1680 });
  {
    const LX = 120, LW = 780, RX = 1020, RW = 780;
    // customer profile first
    panel('!!prof', RX, RW, C.white, 300, { c: C.line, w: 1.5 });
    hdr('hr', 'circle', 'CUSTOMER PROFILE · FRIEND GROUPS', RX + 2, C.cyt, 300);
    label('rg', 'GAINS', RX + 36, TOP + 10, 400); fx('rg', 'fade', 600, 400);
    listRows('rg', ['Know the crowd before leaving', 'Easy split', 'Save money', 'Scores to show off'], RX, RW, 494, C.faint, 700, 140);
    label('rp', 'PAINS', RX + 36, AE + 10, 400); fx('rp', 'fade', 1400, 400);
    listRows('rp', ['Hidden places', 'Queues', 'Slow group decisions', 'Poor value per minute'], RX, RW, 690, C.mute, 1500, 140);
    label('rj', 'CUSTOMER JOBS', RX + 36, BE + 10, 400); fx('rj', 'fade', 2200, 400);
    [['Plan an outing with friends', 'Try something new nearby'], ['Stay in budget', 'Make memories']].forEach((row, r) => row.forEach((t, c) => {
      const n = `rj${r}${c}`, x = RX + c * 372, y = 890 + r * 44;
      add({ k: 'oval', name: n + 'm', x: x + 36, y: y + 11, w: 10, h: 10, fill: C.faint });
      text(n, t, x + 60, y, 320, 32, { sz: 20, c: C.ink, va: 'm', lh: 1.2 });
      fx(n + 'm', 'pop', 2300 + (r * 2 + c) * 140, 350); fx(n, 'fade', 2340 + (r * 2 + c) * 140, 450);
    }));
    // value map
    panel('!!vmap', LX, LW, C.surf, 2900);
    hdr('hl', 'square', 'VALUE MAP · WHAT HANGOUT OFFERS', LX + 2, C.cyt, 2900);
    label('lg', 'GAIN CREATORS', LX + 36, TOP + 10, 400, { c: C.cyt }); fx('lg', 'fade', 3200, 400);
    listRows('lg', ['Adrenals for the ride and food', 'Mission-based levels and skill leaderboards', 'Saved scores and memories', 'Two looks in one app'], LX, LW, 494, C.cy, 3300, 140);
    label('lp', 'PAIN RELIEVERS', LX + 36, AE + 10, 400, { c: C.cyt }); fx('lp', 'fade', 4000, 400);
    listRows('lp', ['One app for every venue', 'Crowd level before leaving', 'Invite, vote, split', 'Below-walk-in price'], LX, LW, 690, C.cy, 4100, 140);
    label('lj', 'PRODUCTS AND SERVICES · THE HANGOUT APP', LX + 36, BE + 10, 700, { c: C.cyt }); fx('lj', 'fade', 4800, 400);
    const st = [['compass', 'Discover'], ['activity', 'Check live'], ['route', 'Plan'], ['users', 'Decide\ntogether'], ['qr-code', 'Book &\ncheck in'], ['trophy', 'Earn & relive']];
    const nx = (i) => LX + 96 + i * 118, cy = 910;
    add({ k: 'rect', name: '!!rail_b', x: nx(0), y: cy - 1.5, w: nx(5) - nx(0), h: 3, r: 1.5, fill: C.cyl2 });
    fx('!!rail_b', 'wipe', 4900, 700, { dir: 'left' });
    st.forEach(([ic, h], i) => {
      add({ k: 'oval', name: `!!node${i}`, x: nx(i) - 24, y: cy - 24, w: 48, h: 48, fill: C.cyl, line: { c: C.cyl2, w: 2 } });
      add({ k: 'icon', name: `!!nic${i}`, x: nx(i) - 11, y: cy - 11, s: 22, icon: ic, c: C.cyd, sw: 2.2 });
      text(`jn${i}`, h, nx(i) - 58, cy + 30, 116, 44, { f: 'semi', sz: 15, c: C.ink, align: 'c', lh: 1.15 });
      fx(`!!node${i}`, 'pop', 5000 + i * 110, 400); fx(`!!nic${i}`, 'pop', 5040 + i * 110, 400); fx(`jn${i}`, 'fade', 5080 + i * 110, 400);
    });
    // the fit: every pain meets its reliever
    matchLines('mt', LX + LW - 24, RX + 24, C.cy, 6000);
  }

  // =====================================================================
  // 27 · VENUE VALUE PROPOSITION CANVAS (reference partner-app grid style)
  L.slide({
    hold: 9200,
    notes: notes(`But a marketplace needs both sides, so here is the same canvas for venue owners. Their jobs are filling weekday slots, managing the queue, winning repeat customers and running staff, and their pains are the weekday slump, commission, notebook queues and no customer data. HANGOUT answers with hours bought upfront, zero commission, a digital queue and walk-ins routed to the app, and adds weekday offers, priority-line customers, insights for their venue only and staff roles. The code in the corner opens every venue we interviewed; next, we test whether these promises rest on real needs.`, 'value proposition canvas (venue)'),
  });
  chrome();
  eyebrow('VALUE PROPOSITION · VENUES');
  title(['For venues, HANGOUT fills weekdays', 'and pays upfront.'], { w: 1680 });
  {
    const LX = 120, LW = 860, RX = 1040, RW = 560;
    panel('!!prof', RX, RW, C.white, 300, { c: C.line, w: 1.5 });
    hdr('hr', 'circle', 'VENUE PROFILE · INDEPENDENT VENUES', RX + 2, C.deep, 300);
    label('rg', 'GAINS', RX + 36, TOP + 10, 400); fx('rg', 'fade', 600, 400);
    listRows('rg', ['Upfront cash', 'Steady footfall', 'Visibility', 'Simple tools'], RX, RW, 494, C.faint, 700, 140);
    label('rp', 'PAINS', RX + 36, AE + 10, 400); fx('rp', 'fade', 1400, 400);
    listRows('rp', ['Weekday slump', 'Commission', 'Notebook queues', 'No customer data'], RX, RW, 690, C.mute, 1500, 140);
    label('rj', 'VENUE JOBS', RX + 36, BE + 10, 400); fx('rj', 'fade', 2200, 400);
    [['Fill weekday slots', 'Manage the queue'], ['Win repeat customers', 'Run staff']].forEach((row, r) => row.forEach((t, c) => {
      const n = `rj${r}${c}`, x = RX + c * 262, y = 890 + r * 44;
      add({ k: 'oval', name: n + 'm', x: x + 36, y: y + 11, w: 10, h: 10, fill: C.faint });
      text(n, t, x + 60, y, 210, 32, { sz: 20, c: C.ink, va: 'm', lh: 1.2 });
      fx(n + 'm', 'pop', 2300 + (r * 2 + c) * 140, 350); fx(n, 'fade', 2340 + (r * 2 + c) * 140, 450);
    }));
    panel('!!vmap', LX, LW, C.surf, 2900);
    hdr('hl', 'square', 'VALUE MAP · WHAT HANGOUT OFFERS', LX + 2, C.deep, 2900);
    label('lg', 'GAIN CREATORS', LX + 36, TOP + 10, 400, { c: C.deep }); fx('lg', 'fade', 3200, 400);
    [['calendar-check', 'Weekday offers'], ['zap', 'Priority-line customers'], ['chart-no-axes-combined', 'Insights for their venue only'], ['user-cog', 'Staff roles']].forEach(([ic, t], i) => {
      const x = LX + 36 + (i % 2) * 402, y = 490 + Math.floor(i / 2) * 72, n = `gt${i}`;
      add({ k: 'rect', name: n, x, y, w: 386, h: 60, r: 16, fill: C.white, line: { c: C.line, w: 1.5 } });
      badge(n + 'b', ic, x + 12, y + 10, 40, 'deept');
      text(n + 't', t, x + 64, y, 310, 60, { f: 'semi', sz: 20, c: C.ink, va: 'm', lh: 1.2 });
      rise([n, n + 'b', n + 'b_i', n + 't'], 3300 + i * 150, 550, 16);
    });
    label('lp', 'PAIN RELIEVERS', LX + 36, AE + 10, 400, { c: C.deep }); fx('lp', 'fade', 4000, 400);
    listRows('lp', ['Hours bought upfront', '0% commission', 'Digital queue', 'Walk-ins routed to the app'], LX, LW, 690, C.deep, 4100, 140);
    label('lj', 'PRODUCTS AND SERVICES', LX + 36, BE + 10, 500, { c: C.deep }); fx('lj', 'fade', 4800, 400);
    [['hand-coins', 'Prepaid-hour purchase'], ['store', 'Listing'], ['smartphone', 'Venue console']].forEach(([ic, t], i) => {
      const x = LX + 36 + i * 268, y = 884, n = `pt${i}`;
      add({ k: 'rect', name: n, x, y, w: 252, h: 92, r: 18, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(n + 'b', ic, x + 16, y + 22, 48, 'deep');
      text(n + 't', t, x + 76, y, 166, 92, { f: 'semi', sz: 20, c: C.ink, va: 'm', lh: 1.2 });
      rise([n, n + 'b', n + 'b_i', n + 't'], 4900 + i * 160, 600, 18);
    });
    matchLines('mt', LX + LW - 20, RX + 20, C.deep, 5800);
    L.qr('venues', { d: 7000 });
  }

  // =====================================================================
  // 28 · HYPOTHESES AND PRIORITISATION (first slide of Hypotheses)
  L.slide({
    hold: 8600,
    notes: notes(`The value proposition section set out what HANGOUT promises each side, and therefore the next question is whether those promises rest on real needs. We framed nine hypotheses across desirability, feasibility and viability, and placed them on an urgent–important matrix. The six urgent and important ones, H1 to H4, H6 and H7, were tested first, while H5, H8 and H9, important but less urgent, are being tested now. Next, the results of the six completed tests.`, 'hypotheses, desirability–feasibility–viability, prioritisation'),
  });
  chrome();
  eyebrow('HYPOTHESES · PRIORITISATION');
  title(['Nine hypotheses were prioritised by urgency and', 'importance, and tested in that order.'], { w: 1680 });
  {
    const tested = new Set([1, 2, 3, 4, 6, 7]);
    const H = { 1: 'Discovery is hard', 2: 'Crowd and wait information matters', 3: 'Group planning is hard', 4: 'People rarely return to booking apps', 5: 'Gamification raises outings', 9: 'A game-style app is preferred', 6: 'Venues collaborate if footfall rises', 7: 'Venues prefer engagement tools to ads', 8: 'Network effect among venues' };
    const item = (h, x, y, d) => {
      const n = `h${h}`, ok = tested.has(h);
      pill(n + 'c', `H${h}`, x, y + 14, 60, 36, ok ? 'solid' : 'line');
      maxLines(n + 't', H[h], 20, 'semi', 296, 2);
      text(n + 't', H[h], x + 76, y, 312, 64, { f: 'semi', sz: 20, c: C.ink, va: 'm', lh: 1.25 });
      fx(n + 'c', 'pop', d, 400); fx(n + 't', 'fade', d + 60, 450);
    };
    label('gd', 'DESIRABILITY', 122, 408, 400, { c: C.cyt }); fx('gd', 'fade', 250, 400);
    [1, 2, 3].forEach((h, i) => item(h, 120, 444 + i * 76, 400 + i * 150));
    [4, 5, 9].forEach((h, i) => item(h, 520, 444 + i * 76, 850 + i * 150));
    label('gf', 'FEASIBILITY', 122, 690, 300, { c: C.cyt }); fx('gf', 'fade', 1300, 400);
    item(6, 120, 724, 1400);
    label('gv', 'VIABILITY', 522, 690, 300, { c: C.cyt }); fx('gv', 'fade', 1600, 400);
    item(7, 520, 724, 1700); item(8, 520, 800, 1850);
    // legend
    pill('lg1', 'H', 122, 930, 44, 28, 'solid'); text('lg1t', 'Tested and confirmed', 176, 928, 260, 32, { sz: 18, c: C.body, va: 'm', lh: 1.1 });
    pill('lg2', 'H', 420, 930, 44, 28, 'line'); text('lg2t', 'Testing now', 474, 928, 200, 32, { sz: 18, c: C.body, va: 'm', lh: 1.1 });
    ['lg1', 'lg1t', 'lg2', 'lg2t'].forEach((n) => fx(n, 'fade', 2100, 450));
    // urgent–important matrix
    const X0 = 1064, Y0 = 440, QW = 354, QH = 232, G = 8;
    const q = [['qtl', X0, Y0, C.surf, null], ['qtr', X0 + QW + G, Y0, C.cyl, { c: C.cy, w: 2 }], ['qbl', X0, Y0 + QH + G, C.surf, null], ['qbr', X0 + QW + G, Y0 + QH + G, C.surf, null]];
    q.forEach(([n, x, y, f, ln], i) => { add({ k: 'rect', name: n, x, y, w: QW, h: QH, r: 20, fill: f, line: ln }); fx(n, 'scale', 2400 + i * 80, 600, { from: 0.94 }); });
    add({ k: 'line', name: 'ay', x1: 1036, y1: Y0 + 2 * QH + G, x2: 1036, y2: Y0 + 12, c: C.grey, w: 2.5 });
    add({ k: 'line', name: 'ax', x1: X0, y1: 952, x2: X0 + 2 * QW + G - 12, y2: 952, c: C.grey, w: 2.5 });
    fx('ay', 'wipe', 2300, 600, { dir: 'up' }); fx('ax', 'wipe', 2300, 600, { dir: 'left' });
    head('ayh', 1036, Y0 + 2, -Math.PI / 2, 14, C.grey, 2800); head('axh', X0 + 2 * QW + G - 2, 952, 0, 14, C.grey, 2800);
    text('ayl', 'More\nimportant', 900, Y0 - 4, 120, 56, { f: 'semi', sz: 18, c: C.mute, align: 'r', lh: 1.2 });
    text('axl', 'More urgent', X0 + 2 * QW + G - 260, 962, 240, 30, { f: 'semi', sz: 18, c: C.mute, align: 'r', va: 'm', lh: 1.1 });
    fx('ayl', 'fade', 2800, 400); fx('axl', 'fade', 2800, 400);
    label('qtrl', 'URGENT AND IMPORTANT', X0 + QW + G + 24, Y0 + 18, 320, { c: C.cyt });
    label('qtll', 'IMPORTANT, LESS URGENT', X0 + 24, Y0 + 18, 320);
    label('qbrl', 'URGENT, LESS IMPORTANT', X0 + QW + G + 24, Y0 + QH + G + 18, 320, { c: C.faint });
    label('qbll', 'NEITHER', X0 + 24, Y0 + QH + G + 18, 320, { c: C.faint });
    ['qtrl', 'qtll', 'qbrl', 'qbll'].forEach((n) => fx(n, 'fade', 2900, 400));
    [1, 2, 3, 4, 6, 7].forEach((h, i) => {
      const x = X0 + QW + G + 28 + (i % 3) * 106, y = Y0 + 50 + Math.floor(i / 3) * 66, n = `mq${h}`;
      add({ k: 'oval', name: n, x, y, w: 58, h: 58, fill: CYG, sh: 'glow', t: `H${h}`, f: 'disp', sz: 21, c: C.white, align: 'c', va: 'm' });
      fx(n, 'pop', 3200 + i * 160, 450);
    });
    [5, 8, 9].forEach((h, i) => {
      const x = X0 + 28 + i * 106, y = Y0 + 83, n = `mq${h}`;
      add({ k: 'oval', name: n, x, y, w: 58, h: 58, fill: C.white, line: { c: C.cy, w: 2, dash: 'dash' }, t: `H${h}`, f: 'disp', sz: 21, c: C.cyt, align: 'c', va: 'm' });
      fx(n, 'pop', 4300 + i * 160, 450);
    });
    add({ k: 'icon', name: 'qtri', x: X0 + QW + G + 26, y: Y0 + QH - 40, s: 22, icon: 'circle-check', c: C.cyd, sw: 2.2 });
    text('qtrs', 'Tested and confirmed', X0 + QW + G + 56, Y0 + QH - 44, 280, 30, { f: 'semi', sz: 18, c: C.cyt, va: 'm', lh: 1.1 });
    add({ k: 'icon', name: 'qtli', x: X0 + 26, y: Y0 + QH - 40, s: 22, icon: 'hourglass', c: C.mute, sw: 2.2 });
    text('qtls', 'Testing now', X0 + 56, Y0 + QH - 44, 280, 30, { f: 'semi', sz: 18, c: C.mute, va: 'm', lh: 1.1 });
    ['qtri', 'qtrs'].forEach((n) => fx(n, 'fade', 4100, 400)); ['qtli', 'qtls'].forEach((n) => fx(n, 'fade', 4900, 400));
  }

  // =====================================================================
  // 29 · RESULTS (5 columns; two groups of at most 4 rows)
  L.slide({
    hold: 8600,
    notes: notes(`And all six urgent and important hypotheses are confirmed. The first survey confirmed that discovery is hard, that crowd and wait information matters and that group planning is hard, as the findings on slide 12 showed, and the second survey showed that most people open a booking app only when they need to book. The venue interviews showed that venues will collaborate if footfall rises and prefer engagement tools to ads. Next, how each of these results changed the concept.`, 'discovery experiments, results', ['H4, H6 and H7 results: wording shown until the exported shares arrive']),
  });
  chrome();
  eyebrow('HYPOTHESES · RESULTS');
  title(['All urgent and important hypotheses are', 'confirmed by survey and venue evidence.'], { w: 1680 });
  {
    const COLS = [['HYPOTHESIS', 120, 380], ['EXPERIMENT', 524, 230], ['MEASURE', 776, 360], ['RESULT', 1160, 450], ['STATUS', 1636, 164]];
    COLS.forEach(([t, x, w], i) => { label(`ch${i}`, t, x + 2, 408, w); fx(`ch${i}`, 'fade', 250 + i * 70, 400); });
    add({ k: 'line', name: 'hl', x1: 120, y1: 442, x2: 1800, y2: 442, c: C.grey2, w: 2 });
    fx('hl', 'wipe', 300, 700, { dir: 'left' });
    const R = [
      [1, 'Discovery is hard', 'First survey', 'Missed a place for not knowing it', 'Most had missed one (slide 12)', false],
      [2, 'Crowd and wait information matters', 'First survey', 'Longest wait people will accept', 'Most accept only a short wait (slide 12)', false],
      [3, 'Group planning is hard', 'First survey', 'Planning difficulty rating', 'Rated hard by most respondents (slide 12)', false],
      [4, 'People rarely return to booking apps', 'Second survey', 'Open a booking app only to book', 'Most open one only to book', true],
      [6, 'Venues collaborate if footfall rises', 'Venue interviews', 'Willing to share slots if footfall rises', 'Most venues are willing', true],
      [7, 'Venues prefer engagement tools to ads', 'Venue interviews', 'Prefer engagement tools to ads', 'Most venues prefer tools', true]];
    label('g1', 'CUSTOMERS · SURVEYS', 122, 452, 400, { c: C.cyt }); fx('g1', 'fade', 500, 400);
    label('g2', 'VENUES · INTERVIEWS', 122, 790, 400, { c: C.deep }); fx('g2', 'fade', 2500, 400);
    R.forEach(([h, hy, ex, me, re, sm], i) => {
      const venue = h >= 6, y = venue ? 822 + (i - 4) * 76 : 484 + i * 74, t0 = 650 + i * 360 + (venue ? 300 : 0);
      if (i !== 0 && i !== 4) { add({ k: 'line', name: `rl${i}`, x1: 120, y1: y, x2: 1800, y2: y, c: C.line, w: 1.5 }); fx(`rl${i}`, 'wipe', t0 - 100, 500, { dir: 'left' }); }
      pill(`rc${i}`, `H${h}`, 120, y + 20, 56, 32, venue ? 'deep' : 'solid');
      maxLines(`rh${i}`, hy, 20, 'semi', 300, 2);
      text(`rh${i}`, hy, 190, y + 4, 316, 66, { f: 'semi', sz: 20, c: C.ink, va: 'm', lh: 1.25 });
      text(`re${i}`, ex, 526, y + 4, 230, 66, { sz: 20, va: 'm', lh: 1.25 });
      maxLines(`rm${i}`, me, 20, 'body', 352, 2);
      text(`rm${i}`, me, 778, y + 4, 360, 66, { sz: 20, va: 'm', lh: 1.25 });
      maxLines(`rr${i}`, re, 20, 'semi', 360, 2);
      text(`rr${i}`, re, 1162, y + 4, sm ? 360 : 450, 66, { f: 'semi', sz: 20, c: C.ink, va: 'm', lh: 1.25 });
      if (sm) L.sample(`rs${i}`, 1162 + Math.ceil(Math.min(360, L.tw(re, 20, 'semi'))) + 14, y + 23, t0 + 500);
      add({ k: 'rect', name: `st${i}`, x: 1636, y: y + 18, w: 160, h: 36, r: 18, fill: CYG, line: null });
      add({ k: 'icon', name: `sti${i}`, x: 1652, y: y + 26, s: 20, icon: 'check', c: C.white, sw: 3 });
      text(`stt${i}`, 'Confirmed', 1678, y + 18, 110, 36, { f: 'semi', sz: 18, c: C.white, va: 'm', lh: 1.1 });
      fx(`rc${i}`, 'pop', t0, 400); ['rh', 're', 'rm', 'rr'].forEach((p, k) => fx(`${p}${i}`, 'fade', t0 + 60 + k * 90, 450));
      [`st${i}`, `sti${i}`, `stt${i}`].forEach((n) => fx(n, 'pop', t0 + 520, 420));
    });
  }

  // =====================================================================
  // 30 · BUILD–MEASURE–LEARN: BEFORE → AFTER
  L.slide({
    hold: 8000,
    notes: notes(`Therefore the concept did not stay still: each result changed it. Commission became resale once owners rejected commission, gamification moved from the headline to a hypothesis under test, and the broad gamer audience narrowed to students and young professionals in friend groups. The camera patent idea became design registration, Coins became Adrenals, and three user types became two. Next, the three hypotheses still being tested.`, 'build–measure–learn, iteration'),
  });
  chrome();
  eyebrow('HYPOTHESES · WHAT CHANGED');
  title(['Each result changed the concept.'], { w: 1680 });
  {
    const P = [['REVENUE', 'Commission', 'Resale of prepaid hours'], ['GAMIFICATION', 'Gamification as the headline', 'Gamification as a tested hypothesis'],
      ['TARGET', 'A broad gamer audience', 'Students and young professionals in friend groups'], ['IP', 'A camera patent idea', 'Design registration'],
      ['REWARDS', 'Coins', 'Adrenals'], ['USER TYPES', 'Three user types', 'Two: customers and venues']];
    P.forEach(([lb, b, a], i) => {
      const x = 120 + (i % 2) * 860, y = 330 + 80 + Math.floor(i / 2) * 192, t0 = 300 + i * 420;
      add({ k: 'rect', name: `cd${i}`, x, y, w: 820, h: 172, r: 26, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      label(`cl${i}`, lb, x + 34, y + 22, 400, { c: C.cyt });
      label(`cbl${i}`, 'BEFORE', x + 34, y + 62, 200, { sz: 14, c: C.faint });
      maxLines(`cb${i}`, b, 22, 'body', 292, 2);
      text(`cb${i}`, b, x + 34, y + 92, 300, 62, { sz: 22, c: C.mute, lh: 1.3 });
      add({ k: 'oval', name: `ca${i}`, x: x + 350, y: y + 92, w: 52, h: 52, fill: C.cyl });
      add({ k: 'icon', name: `cai${i}`, x: x + 362, y: y + 104, s: 28, icon: 'arrow-right', c: C.cyd, sw: 2.4 });
      label(`cal${i}`, 'AFTER', x + 428, y + 62, 200, { sz: 14, c: C.cyt });
      maxLines(`cx${i}`, a, 24, 'semi', 352, 2);
      text(`cx${i}`, a, x + 428, y + 90, 360, 66, { f: 'semi', sz: 24, c: C.ink, lh: 1.3 });
      rise([`cd${i}`], t0, 650, 24); fx(`cl${i}`, 'fade', t0 + 150, 400); fx(`cbl${i}`, 'fade', t0 + 150, 400); fx(`cb${i}`, 'fade', t0 + 200, 450);
      fx(`ca${i}`, 'pop', t0 + 380, 400); fx(`cai${i}`, 'pop', t0 + 420, 400); fx(`cal${i}`, 'fade', t0 + 480, 400); fx(`cx${i}`, 'rise', t0 + 520, 550, { dy: 14 });
    });
  }

  // =====================================================================
  // 31 · TESTS IN PROGRESS
  L.slide({
    hold: 8600,
    notes: notes(`But three hypotheses are still open, and they are being tested now. H5 and H9 are tested through a 10-question survey on rewards and outing habits, and H8 through venue sign-ups. All three meet in a live test at the secured Elan & nVision zone at IIT Hyderabad from 7 to 10 January, where people sign up by QR, play, complete missions, climb the leaderboard and visit a partner venue, and we measure sign-ups, missions completed and partner-venue visits. With the concept tested, the strategy section asks how the outside environment shapes it.`, 'validation experiments in progress'),
  });
  chrome();
  eyebrow('HYPOTHESES · TESTING NOW');
  title(['The remaining hypotheses are being tested', 'now, with a live test in January.'], { w: 1680 });
  {
    [['clipboard-list', 'solid', 'H5 AND H9', 'A 10-question survey', 'On rewards and outing habits', C.cyt], ['store', 'deep', 'H8', 'Venue sign-ups', 'Testing the network effect among venues', C.deep]].forEach(([ic, st, lb, h, d, col], i) => {
      const x = 120 + i * 860, y = 410, t0 = 300 + i * 450;
      add({ k: 'rect', name: `tc${i}`, x, y, w: 820, h: 172, r: 26, fill: C.surf });
      badge(`tb${i}`, ic, x + 32, y + 46, 80, st);
      label(`tl${i}`, lb, x + 140, y + 32, 400, { c: col });
      text(`th${i}`, h, x + 140, y + 62, 640, 44, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
      text(`td${i}`, d, x + 140, y + 108, 640, 36, { sz: 22, lh: 1.3 });
      rise([`tc${i}`], t0, 650, 24); [`tb${i}`, `tb${i}_i`].forEach((n) => fx(n, 'pop', t0 + 150, 450)); rise([`tl${i}`, `th${i}`, `td${i}`], t0 + 220, 600, 16);
    });
    add({ k: 'rect', name: 'lv', x: 120, y: 608, w: 1680, h: 382, r: 28, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'card' });
    rise(['lv'], 1400, 750, 30);
    label('lvl', 'ALL THREE · LIVE TEST', 158, 636, 600, { c: C.cyt });
    text('lvt', 'The secured Elan & nVision zone, IIT Hyderabad, 7–10 January', 156, 666, 1600, 48, { f: 'semi', sz: 32, c: C.ink, lh: 1.2 });
    fx('lvl', 'fade', 1600, 400); fx('lvt', 'rise', 1650, 600, { dy: 16 });
    const fl = [['qr-code', 'QR sign-up'], ['gamepad-2', 'Play'], ['target', 'Missions'], ['trophy', 'Leaderboard'], ['map-pin', 'Partner-venue visit']];
    const fx0 = 300, gap = 330, cy = 796;
    add({ k: 'rect', name: 'lvr', x: fx0, y: cy - 2, w: gap * 4, h: 4, r: 2, fill: C.cyl2 });
    fx('lvr', 'wipe', 2000, 1500, { dir: 'left' });
    fl.forEach(([ic, h], i) => {
      const x = fx0 + i * gap, t0 = 2000 + i * 330;
      badge(`fn${i}`, ic, x - 36, cy - 36, 72, i === 4 ? 'solid' : 'ring');
      text(`fh${i}`, h, x - 140, cy + 46, 280, 34, { f: 'semi', sz: 22, c: C.ink, align: 'c', lh: 1.2 });
      [`fn${i}`, `fn${i}_i`].forEach((n) => fx(n, 'pop', t0, 450)); fx(`fh${i}`, 'rise', t0 + 80, 550, { dy: 14 });
    });
    label('msl', 'MEASURES', 158, 924, 200); fx('msl', 'fade', 3900, 400);
    let mx = 320;
    ['Sign-ups', 'Missions completed', 'Partner-venue visits'].forEach((t, i) => {
      const w = Math.ceil(L.tw(t, 20, 'semi')) + 48;
      add({ k: 'rect', name: `ms${i}`, x: mx, y: 918, w, h: 42, r: 21, fill: C.cyl, t, f: 'semi', sz: 20, c: C.cyt, align: 'c', va: 'm' });
      fx(`ms${i}`, 'pop', 4000 + i * 180, 420);
      mx += w + 14;
    });
  }

  // =====================================================================
  // 32–34 · EXTERNAL ENVIRONMENT (two factors per slide, same layout)
  const PEST = ['P', 'E', 'S', 'T', 'L', 'E'];
  const pest = (pair, cols) => {
    PEST.forEach((ch, i) => {
      const on = i === pair * 2 || i === pair * 2 + 1;
      add({ k: 'oval', name: `!!pe${i}`, x: 1520 + i * 48, y: 156, w: 40, h: 40, fill: on ? CYG : C.white, line: on ? null : { c: C.line, w: 2 }, t: ch, f: 'bold', sz: 17, c: on ? C.white : C.faint, align: 'c', va: 'm' });
      fx(`!!pe${i}`, 'fade', 150, 400);
    });
    cols.forEach((col, k) => {
      const x = 120 + k * 860, t0 = 300 + k * 2400, id = k ? 'B' : 'A';
      add({ k: 'oval', name: `!!hb${id}`, x, y: 408, w: 56, h: 56, fill: CYG, sh: 'glow', t: col.ch, f: 'disp', sz: 28, c: C.white, align: 'c', va: 'm' });
      text(`hn${id}`, col.name, x + 76, 408, 600, 56, { f: 'semi', sz: 32, c: C.ink, va: 'm', lh: 1.1 });
      fx(`!!hb${id}`, 'pop', t0, 450); fx(`hn${id}`, 'rise', t0 + 80, 550, { dy: 12 });
      col.facts.forEach(([t, src], i) => {
        const y = 488 + i * 94, d0 = t0 + 300 + i * 380;
        if (i) { add({ k: 'line', name: `fl${id}${i}`, x1: x, y1: y - 12, x2: x + 820, y2: y - 12, c: C.line, w: 1.5 }); fx(`fl${id}${i}`, 'wipe', d0 - 80, 450, { dir: 'left' }); }
        const n = maxLines(`ft${id}${i}`, t, 22, 'semi', 806, 2);
        text(`ft${id}${i}`, t, x, y, 820, n * 29 + 4, { f: 'semi', sz: 22, c: C.ink, lh: 1.3 });
        fx(`ft${id}${i}`, 'rise', d0, 550, { dy: 14 });
        if (src) {
          maxLines(`fs${id}${i}`, src, 17, 'body', 806, 1);
          text(`fs${id}${i}`, src, x, y + n * 29 + 6, 820, 26, { sz: 17, c: C.mute, lh: 1.2 });
          fx(`fs${id}${i}`, 'fade', d0 + 120, 450);
        }
      });
      const m0 = t0 + 300 + col.facts.length * 380 + 150;
      add({ k: 'rect', name: `!!mean${id}`, x, y: 870, w: 820, h: 120, r: 24, fill: INKG, sh: 'card' });
      label(`ml${id}`, 'WHAT IT MEANS FOR HANGOUT', x + 32, 888, 600, { c: C.sky });
      maxLines(`mt${id}`, col.means, 24, 'semi', 750, 2);
      text(`mt${id}`, col.means, x + 32, 920, 760, 62, { f: 'semi', sz: 24, c: C.white, lh: 1.25 });
      fx(`!!mean${id}`, 'pop', m0, 500); rise([`ml${id}`, `mt${id}`], m0 + 150, 600, 14);
    });
  };

  // 32 · POLITICAL AND ECONOMIC (first slide of Strategy)
  L.slide({
    hold: 11000,
    notes: notes(`The hypothesis section confirmed the core needs on both sides, so the strategy section starts with the outside environment. On the political side, Startup India and DPIIT support new ventures, the Online Gaming Act of 2025 promotes e-sports and social games, fire checks on game zones have tightened since the Rajkot fire, where the zone had no fire NOC, and IAAPI is lobbying to cut GST on admission from 18% to 5%. On the economic side, admission stays at 18% under GST 2.0, India's 377 million Gen Z drive about 860 billion dollars of spending, amusement spend is up 30 to 40% on pre-COVID, and prepaid packages already make up to a quarter of sales in some centres. So safe, verified venues become a selling point, and the below-walk-in hour with zero commission is the edge; next, the social and technological factors.`, 'PESTLE (political, economic)'),
  });
  chrome();
  eyebrow('STRATEGY · EXTERNAL ENVIRONMENT');
  title(['Policy and the economy both favour an', 'organised, verified outing platform.'], { w: 1680 });
  pest(0, [
    { ch: 'P', name: 'Political', means: 'Verified venues sell, social play fits policy, a GST cut lowers prices.', facts: [
      ['Startup India and DPIIT support new ventures', 'Startup India · DPIIT'],
      ['A 2025 law promotes e-sports and online social games', 'Promotion and Regulation of Online Gaming Act · 22 August 2025'],
      ['After the Rajkot fire, game-zone fire checks have tightened', 'May 2024: 27 deaths · Telangana and Maharashtra step up checks'],
      ['IAAPI is lobbying to cut GST on admission from 18% to 5%', 'IAAPI · September 2026']] },
    { ch: 'E', name: 'Economic', means: 'Spend is rising and prepaid is normal, so the below-walk-in hour wins.', facts: [
      ['GST 2.0 set two main rates, 5% and 18%; admission stays 18%', 'From 22 September 2025'],
      ['India’s 377 million Gen Z drive about US$860 bn of spending', 'Snap–BCG · out-of-home entertainment among their strongest categories'],
      ['Amusement spend is up 30–40% on pre-COVID', 'ANAROCK'],
      ['Prepaid packages are up to 25% of sales in some centres', 'ANAROCK']] },
  ]);

  // 33 · SOCIAL AND TECHNOLOGICAL
  L.slide({
    hold: 10400,
    notes: notes(`And the social and technological factors point the same way. Ticketed live events grew from 19,000 in 2022 to 34,000 in 2025, research shows that experiences bring longer-lasting happiness than possessions, and 80% of parents worry about gaming addiction, so HANGOUT is presented as hanging out with friends, physical and off the screen. On technology, UPI processed a record 24.51 billion transactions in August 2026 and crossed 800 million a day in September, QR check-in and phone-first payment are normal, and attractions software abroad already gives owners plain-language AI assistants. So HANGOUT uses instant UPI, QR passes, a phone-only venue console and an "Ask" assistant for owners; next, the legal and environmental factors.`, 'PESTLE (social, technological)'),
  });
  chrome();
  eyebrow('STRATEGY · EXTERNAL ENVIRONMENT');
  title(['Young customers want shared experiences,', 'and the payment rails are ready.'], { w: 1680 });
  pest(1, [
    { ch: 'S', name: 'Social', means: 'Present HANGOUT as hanging out with friends, physical and off the screen.', facts: [
      ['Ticketed live events grew from 19,000 to 34,000 a year', '2022 to 2025 · District, “Touching Grass”, February 2026'],
      ['Experiences bring longer-lasting happiness than possessions', 'Van Boven & Gilovich, 2003'],
      ['80% of parents worry about gaming addiction', 'Baatu survey']] },
    { ch: 'T', name: 'Technological', means: 'Instant UPI, QR passes, a phone-only console and an “Ask” assistant.', facts: [
      ['UPI processed a record 24.51 billion transactions in a month', 'August 2026 · NPCI'],
      ['Daily UPI transactions crossed 800 million', 'September 2026 · NPCI'],
      ['QR check-in and phone-first payment are normal', null],
      ['Attractions software abroad ships plain-language AI assistants for owners', null]] },
  ]);

  // 34 · LEGAL AND ENVIRONMENTAL
  L.slide({
    hold: 11000,
    notes: notes(`But the rules and the climate also shape how HANGOUT is built. The DPDP Act needs consent for location and activity data, the Online Gaming Act bans money games so Adrenals stay non-cash and closed-loop, outside the RBI prepaid rules, the e-commerce rules require all-in prices and a grievance officer, and venues need a fire NOC and Hyderabad's fire-safety certificate. On the environment, hot summers and the monsoon push leisure indoors, leisure is only 7.4% of trips and most people stay within 30 minutes of home, arcade electronics fall under the e-waste rules, and filling empty weekday hours uses capacity that already exists. So HANGOUT is consent-first, weather-aware and nearby-first, with ride credit against the travel barrier; next, the forces inside the industry.`, 'PESTLE (legal, environmental)'),
  });
  chrome();
  eyebrow('STRATEGY · EXTERNAL ENVIRONMENT');
  title(['The rules and the climate shape', 'how HANGOUT is built.'], { w: 1680 });
  pest(2, [
    { ch: 'L', name: 'Legal', means: 'Consent-first design, no money gaming, non-cash rewards, licences on venue pages.', facts: [
      ['DPDP Act 2023: consent needed for location and activity data', 'Rules notified 14 November 2025 · duties phased over 18 months'],
      ['Money games are banned, so Adrenals stay non-cash and closed-loop', 'Online Gaming Act, 2025 · in-app rewards stay outside RBI prepaid rules'],
      ['E-commerce rules require all-in prices and a grievance officer', 'Consumer Protection (E-Commerce) Rules, 2020'],
      ['Venues need a fire NOC and Hyderabad’s fire-safety certificate', 'For commercial premises']] },
    { ch: 'E', name: 'Environmental', means: 'Weather-aware, nearby-first picks; ride credit eases travel; venues used better.', facts: [
      ['Hot summers and the monsoon push Hyderabad’s leisure indoors', null],
      ['Leisure is only 7.4% of trips; most stay within 30 minutes', 'NHTS 2025–26'],
      ['Arcade electronics fall under India’s e-waste rules', null],
      ['Filling empty weekday hours uses capacity that already exists', null]] },
  ]);

  // =====================================================================
  // 35 · FIVE FORCES
  L.slide({
    hold: 9000,
    notes: notes(`Therefore, with the environment in favour, the next question is how attractive the industry itself is. In my Review I ratings, rivalry is high because booking apps compete on 25 to 50% discounts, substitutes like maps, walk-ins or staying in are the strongest force, and buyers switch easily, about 8 in 10 young Indians for a better option. New entrants and suppliers are medium, and supplier power is weakest among fragmented independent venues, our wedge. So the industry is unattractive for a plain aggregator but attractive exactly where HANGOUT plays; next, how HANGOUT earns.`, 'Porter’s five forces, industry attractiveness'),
  });
  chrome();
  eyebrow('STRATEGY · INDUSTRY');
  title(['Rivalry, buyers and substitutes are strong; the', 'fragmented independent venues are the opening.'], { w: 1680 });
  {
    const card = (id, x, y, w, h, nm, lvl, ev, d, o = {}) => {
      add({ k: 'rect', name: id, x, y, w, h, r: 24, fill: o.fill || C.white, line: o.line || { c: C.line, w: 1.5 }, sh: o.sh || 'soft' });
      text(id + 'n', nm, x + 24, y + 18, w - 150, 34, { f: 'semi', sz: 23, c: C.ink, va: 'm', lh: 1.15 });
      pill(id + 'p', lvl, x + w - 120, y + 20, 98, 30, lvl === 'HIGH' ? 'solid' : 'tint');
      maxLines(id + 'e', ev, 19, 'body', w - 52, 3);
      text(id + 'e', ev, x + 24, y + 62, w - 44, h - 70, { sz: 19, lh: 1.35 });
      rise([id], d, 650, 22); fx(id + 'n', 'fade', d + 120, 400); fx(id + 'p', 'pop', d + 250, 400); fx(id + 'e', 'fade', d + 300, 450);
    };
    // centre: rivalry
    card('fc', 440, 574, 420, 176, 'Rivalry', 'HIGH', 'The booking apps compared earlier compete on 25–50% discounts', 300, { line: { c: C.cy, w: 2.5 }, sh: 'card' });
    card('ft', 440, 404, 420, 130, 'New entrants', 'MEDIUM', 'Network effects forming; barriers rise once supply and histories lock in', 1000);
    card('fl', 120, 560, 290, 204, 'Suppliers', 'MEDIUM', 'Venues: high for chains, low for fragmented independents (the wedge)', 1500);
    card('fr', 890, 560, 290, 204, 'Buyers', 'HIGH', 'About 8 in 10 young Indians switch for a better option', 2000);
    card('fb', 440, 790, 420, 150, 'Substitutes', 'HIGH', 'Maps, Instagram, walk-ins, or just not going out', 2500);
    pill('fbs', 'STRONGEST', 440 + 420 - 150, 950, 130, 28, 'tint'); fx('fbs', 'pop', 2900, 400);
    const arr = (id, x1, y1, x2, y2, ang, d) => { add({ k: 'line', name: id, x1, y1, x2, y2, c: C.grey, w: 3 }); fx(id, 'wipe', d, 350, { dir: ang === 0 ? 'left' : ang === Math.PI ? 'right' : ang > 0 ? 'down' : 'up' }); head(id + 'h', x2, y2, ang, 13, C.grey, d + 300); };
    arr('at', 650, 536, 650, 566, Math.PI / 2, 1300); arr('al', 412, 662, 432, 662, 0, 1800); arr('ar', 888, 662, 868, 662, Math.PI, 2300); arr('ab', 650, 788, 650, 758, -Math.PI / 2, 2800);
    // verdict
    add({ k: 'rect', name: 'vp', x: 1240, y: 404, w: 560, h: 586, r: 28, fill: C.surf });
    label('vl', 'VERDICT', 1276, 436, 300, { c: C.cyt });
    rise(['vp'], 3300, 700, 26); fx('vl', 'fade', 3500, 400);
    add({ k: 'oval', name: 'v1b', x: 1276, y: 492, w: 48, h: 48, fill: 'EEF2F6' });
    add({ k: 'icon', name: 'v1i', x: 1288, y: 504, s: 24, icon: 'x', c: C.mute, sw: 2.6 });
    text('v1t', [{ t: 'As a plain aggregator\n', f: 'semi', sz: 26, c: C.ink }, { t: 'Unattractive', sz: 24, c: C.body }], 1342, 486, 430, 96, { lh: 1.35 });
    fx('v1b', 'pop', 3700, 400); fx('v1i', 'pop', 3740, 400); fx('v1t', 'rise', 3800, 550, { dy: 14 });
    add({ k: 'rect', name: 'v2', x: 1260, y: 610, w: 520, h: 256, r: 24, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'card' });
    badge('v2b', 'check', 1290, 640, 48, 'solid');
    text('v2t', [{ t: 'In fragmented independent supply and weak personalisation\n', f: 'semi', sz: 28, c: C.ink }, { t: 'Attractive, and exactly where HANGOUT plays', sz: 24, c: C.cyt, f: 'semi' }], 1356, 636, 400, 250, { lh: 1.32, pGap: 10 });
    L.source('vsrc', 'Strength ratings from my Review I analysis.', 1276, 930, 500, 4900);
    rise(['v2'], 4300, 650, 22); fx('v2b', 'pop', 4450, 400); fx('v2b_i', 'pop', 4490, 400); fx('v2t', 'rise', 4550, 600, { dy: 14 });
  }

  // =====================================================================
  // 36 · REVENUE MODEL OPTIONS
  L.slide({
    hold: 8800,
    notes: notes(`And to win those independent venues, the revenue model has to suit owners. We compared commission, a priority line, a console subscription and resale on venue acceptance, customer price and cash timing, and as one owner told us in the interviews, "By charging commission, no arcade zone owner is happy." So commission was dropped, the priority line stays as the venue's offer, the console subscription comes later, and resale was chosen: HANGOUT buys hours upfront and sells them at ₹200 against the ₹250 walk-in price. Next, the full business model built on resale.`, 'revenue model options'),
  });
  chrome();
  eyebrow('STRATEGY · REVENUE MODEL');
  title(['Owners reject commission, so HANGOUT', 'buys their hours upfront.'], { w: 1680 });
  {
    const OX = (j) => 380 + j * 230, OW = 218;
    add({ k: 'rect', name: 'hc', x: OX(3) - 8, y: 400, w: OW + 16, h: 520, r: 26, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'card' });
    fx('hc', 'rise', 3600, 700, { dy: 24 });
    const opts = [['percent', 'Commission'], ['zap', 'Priority line'], ['monitor-smartphone', 'Console subscription'], ['repeat', 'Resale']];
    opts.forEach(([ic, n], j) => {
      badge(`ob${j}`, ic, OX(j) + OW / 2 - 24, 412, 48, j === 3 ? 'solid' : 'grey');
      text(`on${j}`, n, OX(j), 464, OW, 30, { f: 'semi', sz: 20, c: C.ink, align: 'c', va: 'm', lh: 1.1 });
      [`ob${j}`, `ob${j}_i`].forEach((x) => fx(x, 'pop', 300 + j * 120, 400)); fx(`on${j}`, 'fade', 340 + j * 120, 400);
    });
    const rows = [['Venue acceptance', ['Low: owners reject commission', 'High: no cash cost to the venue', 'Medium: a monthly fee', 'High: paid upfront, no commission']],
      ['Customer price', ['Walk-in price', 'Walk-in price', 'Walk-in price', '₹200 an hour vs ₹250 walk-in']],
      ['Cash timing', ['Venue paid later, minus a cut', 'No cash to HANGOUT', 'Monthly, from venues', 'Venue paid upfront']]];
    rows.forEach(([lb, cells], r) => {
      const y = 508 + r * 104, t0 = 900 + r * 700;
      add({ k: 'line', name: `tl${r}`, x1: 120, y1: y, x2: OX(3) - 12, y2: y, c: C.line, w: 1.5 });
      text(`tr${r}`, lb, 120, y, 240, 104, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.2 });
      fx(`tl${r}`, 'wipe', t0 - 100, 500, { dir: 'left' }); fx(`tr${r}`, 'fade', t0, 400);
      cells.forEach((c, j) => {
        maxLines(`tc${r}${j}`, c, 19, j === 3 ? 'semi' : 'body', OW - 16, 3);
        text(`tc${r}${j}`, c, OX(j) + 4, y, OW - 8, 104, { f: j === 3 ? 'semi' : 'body', sz: 19, c: j === 3 ? C.ink : C.body, align: 'c', va: 'm', lh: 1.3 });
        fx(`tc${r}${j}`, 'fade', t0 + 100 + j * 120, 400);
      });
    });
    add({ k: 'line', name: 'tl3', x1: 120, y1: 820, x2: OX(3) - 12, y2: 820, c: C.line, w: 1.5 }); fx('tl3', 'wipe', 3000, 500, { dir: 'left' });
    text('tr3', 'Decision', 120, 820, 240, 96, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.2 }); fx('tr3', 'fade', 3100, 400);
    [['Dropped', 'grey'], ['Kept as the venue’s offer', 'tint'], ['Later add-on', 'tint'], ['Chosen', 'solid']].forEach(([t, s], j) => {
      const w = j === 1 ? 222 : 150;
      add({ k: 'rect', name: `dc${j}`, x: OX(j) + (OW - w) / 2, y: 848, w, h: 40, r: 20, fill: { grey: 'EEF2F6', tint: C.cyl, solid: CYG }[s], t, f: 'semi', sz: j === 1 ? 16 : 17, c: { grey: C.mute, tint: C.cyt, solid: C.white }[s], align: 'c', va: 'm' });
      fx(`dc${j}`, 'pop', 3200 + j * 160, 420);
    });
    L.source('tsrc', 'Acceptance from the venue interviews; ratings are qualitative.', 120, 944, 1100, 3900);
    // the owner's words
    add({ k: 'rect', name: 'q', x: 1360, y: 400, w: 440, h: 590, r: 28, fill: INKG, sh: 'card' });
    add({ k: 'icon', name: 'qi', x: 1400, y: 448, s: 56, icon: 'quote', c: C.sky, sw: 2 });
    text('qt', '“By charging commission, no arcade zone owner is happy.”', 1400, 540, 370, 340, { f: 'semi', sz: 40, c: C.white, lh: 1.28 });
    text('qs', 'A venue owner, in our interviews', 1400, 920, 370, 30, { sz: 19, c: C.faint, va: 'm' });
    fx('q', 'pop', 4300, 600); fx('qi', 'pop', 4500, 400); fx('qt', 'rise', 4600, 700, { dy: 18 }); fx('qs', 'fade', 4900, 400);
  }

  // =====================================================================
  // 37 · BUSINESS MODEL (all nine blocks)
  L.slide({
    hold: 9400,
    notes: notes(`Therefore the whole business model is built around resale. Friend groups are the customers and independent venues the supply, reached through the app, venue QR, campus fests and friend invites, and kept through missions, leaderboards and memories. We buy hours in bulk, price and resell them and run the app, with the agreed pilot venues, the IITH ecosystem, a payment gateway and a ride partner, pitch planned. Costs are hours, rewards, hosting, events and IP, and revenue is the resale spread now, with subscriptions, promoted listings and insights later; next, which parts of the chain HANGOUT runs itself.`, 'business model canvas'),
  });
  chrome();
  eyebrow('STRATEGY · BUSINESS MODEL');
  title(['The business model runs on bulk-bought', 'hours resold below walk-in price.'], { w: 1680 });
  {
    const CX = (i) => 120 + i * 338, CW = 328, Y0 = 404, YH = 372, HH = 181;
    const blk = (id, icon, lb, items, x, y, w, h, d, o = {}) => {
      add({ k: 'rect', name: id, x, y, w, h, r: 20, fill: o.fill || C.surf, line: o.line });
      add({ k: 'icon', name: id + 'i', x: x + 20, y: y + 18, s: 22, icon, c: o.col || C.cyd, sw: 2.2 });
      label(id + 'l', lb, x + 52, y + 15, w - 64, { sz: 15, c: o.col || C.cyt });
      rise([id], d, 600, 18); fx(id + 'i', 'pop', d + 120, 380); fx(id + 'l', 'fade', d + 120, 380);
      let yy = y + 58;
      items.forEach((t, k) => {
        const hi = Array.isArray(t), s = hi ? t[0] : t, iw = (o.iw || w) - 60;
        const n = maxLines(`${id}t${k}`, s, 19, hi ? 'semi' : 'body', iw - 6, 3);
        add({ k: 'oval', name: `${id}m${k}`, x: x + 22, y: yy + 9, w: 8, h: 8, fill: hi ? C.cy : C.faint });
        text(`${id}t${k}`, s, x + 40, yy, iw, n * 25 + 4, { f: hi ? 'semi' : 'body', sz: 19, c: hi ? C.cyt : C.ink, lh: 1.3 });
        fx(`${id}m${k}`, 'fade', d + 220 + k * 90, 350); fx(`${id}t${k}`, 'fade', d + 240 + k * 90, 400);
        yy += n * 25 + 14;
      });
    };
    blk('bs', 'users', 'CUSTOMER SEGMENTS', ['Friend groups of students and young professionals', 'Independent venues, as supply'], CX(4), Y0, CW, YH, 300);
    blk('bv', 'sparkles', 'VALUE PROPOSITIONS', [['Customers: the whole outing, cheaper and rewarded'], ['Venues: weekdays filled, paid upfront'], 'Statement on slide 25'], CX(2), Y0, CW, YH, 800, { fill: C.cyl, line: { c: C.cyl2, w: 2 } });
    blk('bc', 'send', 'CHANNELS', ['App and venue QR', 'Campus fests', 'Friend invites'], CX(3), Y0 + HH + 10, CW, HH, 1300);
    blk('br', 'heart', 'CUSTOMER RELATIONSHIPS', ['Missions', 'Skill leaderboards', 'Memories'], CX(3), Y0, CW, HH, 1800);
    blk('bm', 'banknote', 'REVENUE STREAMS', [['Now: resale spread on prepaid hours'], 'Later: console subscription, promoted listings, insights'], 965, 786, 835, 204, 2300, { iw: 760 });
    blk('bk', 'boxes', 'KEY RESOURCES', [['Prepaid hour stock'], 'App and design', 'Venue relationships'], CX(1), Y0 + HH + 10, CW, HH, 2800);
    blk('ba', 'list-checks', 'KEY ACTIVITIES', [['Buy hours in bulk'], 'Price and resell', 'Run the app and rewards'], CX(1), Y0, CW, HH, 3300);
    blk('bp', 'handshake', 'KEY PARTNERS', ['Agreed pilot venues', 'IITH ecosystem', 'Payment gateway and a ride partner (pitch planned)'], CX(0), Y0, CW, YH, 3800);
    blk('bx', 'receipt', 'COST STRUCTURE', ['Hours bought upfront, and rewards', 'Hosting and events', 'IP filings'], 120, 786, 835, 204, 4300, { iw: 760 });
  }

  // =====================================================================
  // 38 · VALUE CHAIN
  L.slide({
    hold: 8400,
    notes: notes(`And the value chain shows which parts of that model HANGOUT runs itself. All five primary activities, from sourcing hours and pricing and listing them to planning and booking, check-in and reward and return, are run in-house, on top of technology, people, procurement and infrastructure. We keep product, app and design, venue onboarding and pricing, and community and brand in-house, while partners handle payments and hosting, legal, CA and IP filings, and fest equipment and rides. Next, what every ₹200 hour creates for each party.`, 'value chain, in-house activities'),
  });
  chrome();
  eyebrow('STRATEGY · VALUE CHAIN');
  title(['HANGOUT runs the core of the chain itself', 'and partners for the rest.'], { w: 1680 });
  {
    const X0 = 120, X1 = 1060, TIP = 1180;
    label('sl', 'SUPPORT ACTIVITIES', 122, 404, 500); fx('sl', 'fade', 250, 400);
    [['cpu', 'Technology', 'Customer app, venue console and rewards'], ['users', 'People', 'Founder-led tech, design and community'], ['package', 'Procurement', 'Prepaid venue hours, bought in bulk'], ['landmark', 'Infrastructure', 'IITH incubator, legal, finance and IP']].forEach(([ic, h, d], i) => {
      const y = 440 + i * 70, n = `sb${i}`;
      add({ k: 'rect', name: n, x: X0, y, w: X1 - X0, h: 58, r: 14, fill: C.surf });
      add({ k: 'icon', name: n + 'i', x: X0 + 20, y: y + 17, s: 24, icon: ic, c: C.cyd, sw: 2.2 });
      text(n + 'h', h, X0 + 58, y, 220, 58, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.1 });
      text(n + 'd', d, X0 + 290, y, 640, 58, { sz: 19, c: C.body, va: 'm', lh: 1.1 });
      rise([n, n + 'i', n + 'h', n + 'd'], 350 + i * 180, 550, 14);
    });
    label('pl', 'PRIMARY ACTIVITIES · ALL IN-HOUSE', 122, 738, 600, { c: C.cyt }); fx('pl', 'fade', 1200, 400);
    const pr = ['Source hours', 'Price and list', 'Plan and book', 'Check in', 'Reward and return'];
    const cw = (X1 - X0 + 4 * 6) / 5, nt = 34, cy0 = 776, ch = 214;
    pr.forEach((t, i) => {
      const w = cw, n = `pc${i}`, xs = X0 + i * (cw - 6);
      const d = i === 0 ? `M0 0 L${w - nt} 0 L${w} ${ch / 2} L${w - nt} ${ch} L0 ${ch} Z` : `M0 0 L${w - nt} 0 L${w} ${ch / 2} L${w - nt} ${ch} L0 ${ch} L${nt} ${ch / 2} Z`;
      add({ k: 'path', name: n, x: xs, y: cy0, w, h: ch, geom: 'custom', vb: [w, ch], paths: [{ d }], fill: i % 2 ? { lin: 45, stops: [[0, '1CC2EE'], [1, '0089C2']] } : CYG, line: null });
      text(n + 't', t, xs + (i ? nt + 4 : 14), cy0, w - nt - (i ? nt + 8 : 18), ch, { f: 'semi', sz: 22, c: C.white, align: 'c', va: 'm', lh: 1.2 });
      fx(n, 'wipe', 1350 + i * 260, 450, { dir: 'left' }); fx(n + 't', 'fade', 1500 + i * 260, 400);
    });
    add({ k: 'path', name: 'mg', x: X1 + 8, y: 440, w: TIP - X1 - 8, h: cy0 + ch - 440, geom: 'custom', vb: [TIP - X1 - 8, cy0 + ch - 440], paths: [{ d: `M0 0 L${TIP - X1 - 8} ${(cy0 + ch - 440) / 2} L0 ${cy0 + ch - 440} Z` }], fill: C.cyl2, line: null });
    text('mgt', 'Margin', X1 + 14, 440 + (cy0 + ch - 440) / 2 - 16, 90, 32, { f: 'semi', sz: 17, c: C.cyt, va: 'm', lh: 1.1 });
    fx('mg', 'wipe', 2800, 600, { dir: 'left' }); fx('mgt', 'fade', 3100, 400);
    // in-house vs partners
    const side = (id, lb, col, st, items, y, h, d, o) => {
      add({ k: 'rect', name: id, x: 1240, y, w: 560, h, r: 28, fill: o.fill, line: o.line, sh: o.sh });
      label(id + 'l', lb, 1276, y + 26, 480, { c: col });
      rise([id], d, 650, 22); fx(id + 'l', 'fade', d + 150, 400);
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
