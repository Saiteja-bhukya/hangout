// ACT 3 · THE PATH (slides 21-28) and APPENDIX A1-A6
'use strict';
module.exports = (L) => {
  const { C, CYG, INKG } = L;
  const A3 = 'Act 3: The path';
  const { add, fx, text, rect, oval, line, chip, badge, odo } = L;
  const label = (name, t, x, y, o = {}) => text(name, t, x, y, o.w || 900, 28, Object.assign({ f: 'bold', sz: 15, ls: 0.14, c: L.mute(), va: 'm' }, o));
  const AMB = 'A86F00';

  // ---------------------------------------------------------------- 21 (re-hook 2, closes loop 1)
  L.slide({ dark: true, transition: { type: 'fade', dur: 900 }, notes: L.notes('19:30–21:00 (1 min 30 s) · RE-HOOK 2 · closes loop 1 (and answers loop 2 with a measurable test)',
    'SECTION OPENER (ABT): The need is proven AND I know who comes first, BUT none of it matters unless a venue\'s empty hours can make money, THEREFORE here is the model, the money and the proof.\n\n' +
    '"Remember the play zone with two or three children on a weekday? Here\'s the deal. I buy 45 of their empty hours upfront. The owner gets cash for hours that would earn nothing. I sell those hours at 175 rupees, cheaper than the 250 walk-in price. If I sell 30 of the 45, I break even. Sell all, and there\'s profit to fund rewards. That\'s the one number: 30 hours. And it\'s exactly what my first pilot will measure."',
    'Slide 22. Transition: "So who gets what? Value flows three ways."') });
  {
    const o = odo('n30', '30', 100, 196, 250, { c: C.cy, d: 600, dur: 1800 });
    L.chrome('Stage 1 · Business model', A3);
    L.title([{ t: 'Back to that Tuesday: the one number is ' }, { t: '30 hours', c: C.cy }, { t: '.' }], { sz: 50, lines: 1 });
    text('hrs', 'hours', 104, 196 + o.L - 18, 300, 52, { f: 'disp', sz: 44, c: C.white, va: 'm' });
    text('hrs2', 'of the 45 bought hours must sell to break even on the gross spread', 104, 196 + o.L + 44, 520, 70, { f: 'semi', sz: 22, c: C.dtext, lh: 1.3 });
    const c35 = chip('hrs3', '≈ 35 h once rewards, payment fees and running costs are counted', 104, 196 + o.L + 128, { sz: 16, fill: '3A2E10', c: 'F5C451', h: 38 });
    fx('hrs', 'fade', 1500, 500); fx('hrs2', 'fade', 1700, 600); fx(c35.name, 'pop', 5200, 450);
  }
  {
    // break-even chart: x 0-45 h -> 780-1780 px; y ₹0-8,000 -> 620-240 px
    const X = (h) => 780 + (h / 45) * 1000, Y = (v) => 620 - v * 0.0475;
    const yc = Y(5250), xb = X(30);
    L.path('loss', 780, yc, xb - 780, 620 - yc, L.poly([[0, 0], [xb - 780, 0], [0, 620 - yc]]), { fill: { c: C.coral, a: 0.18 } });
    L.path('gain', xb, Y(7875), 1780 - xb, yc - Y(7875), L.poly([[0, yc - Y(7875)], [1780 - xb, 0], [1780 - xb, yc - Y(7875)]]), { fill: { c: C.green, a: 0.22 } });
    fx('loss', 'fade', 2600, 600); fx('gain', 'fade', 3600, 600);
    line('ax', 780, 620, 1790, 620, { c: C.dline, w: 3 });
    [0, 15, 30, 45].forEach((h, i) => {
      text(`axl${i}`, String(h), X(h) - 30, 630, 60, 28, { f: 'semi', sz: 17, c: h === 30 ? C.cy : C.dmute, align: 'c', va: 'm' });
      fx(`axl${i}`, 'fade', 1200, 400);
    });
    text('axt', 'hours sold (of 45)', 1590, 662, 200, 26, { sz: 16, c: C.dmute, align: 'r', va: 'm' });
    fx('ax', 'wipe', 1000, 500, { dir: 'left' }); fx('axt', 'fade', 1200, 400);
    line('cost', 780, yc, 1790, yc, { c: C.dtext, w: 3, dash: true });
    text('costl', 'Cost of the pack: ₹5,250', 600, yc - 16, 170, 32, { f: 'semi', sz: 16, c: C.dtext, align: 'r', va: 'm' });
    fx('cost', 'wipe', 1300, 700, { dir: 'left' }); fx('costl', 'fade', 1500, 400);
    line('rev', X(0), Y(0), X(45), Y(7875), { c: C.cy, w: 5 });
    text('revl', 'Revenue at ₹175 an hour', 1530, 196, 260, 30, { f: 'semi', sz: 17, c: C.cy, align: 'r', va: 'm' });
    text('bel', 'break-even', xb - 190, yc - 46, 170, 28, { f: 'bold', sz: 16, c: C.cy, align: 'r', va: 'm' });
    fx('bel', 'fade', 3300, 400);
    fx('rev', 'wipe', 1800, 1800, { dir: 'left' }); fx('revl', 'fade', 3200, 400);
    line('bev', xb, yc, xb, 620, { c: C.cy, w: 2, dash: true });
    oval('bed', xb - 13, yc - 13, 26, 26, { fill: C.cy, line: { c: C.dbg, w: 4 } });
    fx('bev', 'wipe', 3000, 500, { dir: 'up' }); fx('bed', 'pop', 3000, 450); fx('bed', 'pulse', 3600, 900, { by: 1.4 });
    // 20 h and 45 h points
    const x20 = X(20), y20 = Y(3500);
    line('l20', x20, y20, x20, yc, { c: C.coral, w: 4 });
    oval('d20', x20 - 9, y20 - 9, 18, 18, { fill: C.coral });
    text('t20', [{ t: '20 h sold\n', f: 'semi', c: C.dtext, sz: 16 }, { t: '−₹1,750', f: 'disp', c: C.coral, sz: 26 }], x20 - 150, yc + 8, 136, 70, { align: 'r', lh: 1.2 });
    fx('l20', 'wipe', 2600, 400, { dir: 'down' }); fx('d20', 'pop', 2600, 400); fx('t20', 'fade', 2700, 500);
    const x45 = X(45), y45 = Y(7875);
    line('l45', x45, y45, x45, yc, { c: C.green, w: 4 });
    oval('d45', x45 - 9, y45 - 9, 18, 18, { fill: C.green });
    text('t45', [{ t: 'all 45 sold\n', f: 'semi', c: C.dtext, sz: 16 }, { t: '+₹2,625', f: 'disp', c: '3DD39B', sz: 26 }], x45 - 170, yc + 12, 160, 70, { align: 'r', lh: 1.2 });
    fx('l45', 'wipe', 3600, 400, { dir: 'up' }); fx('d45', 'pop', 3600, 400); fx('t45', 'fade', 3700, 500);
    const x35 = X(35);
    line('l35', x35, Y(6800), x35, 620, { c: C.amber, w: 2, dash: true });
    text('t35', '≈35 h, all costs', x35 - 80, Y(6800) - 34, 160, 28, { f: 'semi', sz: 15, c: 'F5C451', align: 'c', va: 'm' });
    fx('l35', 'wipe', 5000, 500, { dir: 'up' }); fx('t35', 'fade', 5200, 400);
  }
  {
    // deal flow strip
    const steps = [['ticket', 'Buys 45 weekday hours upfront', '₹5,250 (₹116.67 an hour)'], ['smartphone', 'Resells them in the app', '₹175 an hour, 30% below the ₹250 walk-in price'], ['coins', 'Keeps ₹58.33 an hour (about 33%)', 'which also pays for XP and Coins']];
    steps.forEach(([ic, t, s], i) => {
      const x = 100 + i * 584, t0 = 4000 + i * 300;
      rect(`df${i}`, x, 712, 548, 132, { r: 22, fill: i === 2 ? { lin: 45, stops: [[0, '0E3B57'], [1, '0B2C44']] } : C.dsurf, line: i === 2 ? { c: C.cy, w: 1.5 } : undefined });
      const b = badge(`dfb${i}`, ic, x + 26, 744, 64, 'dark');
      text(`dft${i}`, t, x + 108, 728, 420, 40, { f: 'semi', sz: 23, c: C.white, va: 'm' });
      text(`dfs${i}`, s, x + 108, 770, 420, 60, { sz: 18, c: C.dtext, lh: 1.3 });
      fx(`df${i}`, 'rise', t0, 500, { dy: 20 }); L.fxAll(b, 'pop', t0 + 150, 400); fx(`dft${i}`, 'fade', t0 + 150, 400); fx(`dfs${i}`, 'fade', t0 + 220, 400);
      if (i < 2) { L.icon(`dfa${i}`, 'chevron-right', x + 548 + 4, 760, 32, C.cy, 2.6); fx(`dfa${i}`, 'fade', t0 + 300, 300); }
    });
    L.icon('thk', 'lightbulb', 100, 872, 28, C.amber, 2.2);
    text('thkt', [{ t: 'I thought I’d charge commission. ', c: C.dtext }, { t: 'The venue needed cash for dead hours. ', c: C.dtext }, { t: 'So I changed the model.', c: C.white, f: 'semi' }], 140, 866, 1500, 40, { sz: 22, va: 'm' });
    fx('thk', 'pop', 5600, 400); fx('thkt', 'fade', 5650, 600);
  }
  L.src('Source: Bounsee package P5 (owner-reported prices); Review II worked example; resale model decided 6 Dec 2026.');

  // ---------------------------------------------------------------- 22
  L.slide({ transition: { type: 'fade', dur: 800 }, notes: L.notes('21:00–22:00 (1 min)',
    '"The venue gets upfront cash and new customers. The group gets an easy, cheaper, rewarded outing. HANGOUT keeps the spread, plus a paid console for venues who want to run their business on it."',
    'Slide 23. Transition: "But a model is only as good as its numbers. So here is the money."') });
  L.chrome('Stage 1 · Business model · Value creation and capture', A3);
  L.title('Value flows three ways, and HANGOUT earns from the spread, not from squeezing venues.', { sz: 50 });
  {
    const X0 = 100, W = 1080, cw = (W - 32) / 5, top = 262, th = 470, bh = 186;
    const cx = (i) => X0 + i * (cw + 8);
    const B = [
      ['PROBLEM', 'Outings are hard to discover, plan and repeat; venues sit idle on weekdays', cx(0), top, cw, th],
      ['SOLUTION', 'Plan, book and play in one app; live crowd and wait; XP and Coins; venue console', cx(1), top, cw, th / 2 - 4],
      ['KEY METRICS', 'Weekday hours sold, repeat visits, venue renewals', cx(1), top + th / 2 + 4, cw, th / 2 - 4],
      ['UNIQUE VALUE', '“Duolingo for real-world entertainment”', cx(2), top, cw, th, 1],
      ['UNFAIR ADVANTAGE', 'Crowd and wait estimates without costly sensors; venue and user behaviour data; works with any venue setup', cx(3), top, cw, th / 2 - 4],
      ['CHANNELS', 'Campus ambassadors, venue QR codes, the fest zone, invite links, local creators', cx(3), top + th / 2 + 4, cw, th / 2 - 4],
      ['SEGMENTS', 'Young friend groups, gamers, families; owner-run venues', cx(4), top, cw, th],
      ['COSTS', 'Platform, cloud, onboarding, growth, team, compliance', X0, top + th + 8, W / 2 - 4, bh],
      ['REVENUE', null, X0 + W / 2 + 4, top + th + 8, W / 2 - 4, bh, 2]];
    B.forEach(([lab, body, x, y, w, h, hot], i) => {
      const t0 = 300 + i * 110, f = hot === 2 ? CYG : hot === 1 ? C.cyl : C.surf;
      rect(`bm${i}`, x, y, w, h, { r: 18, fill: f });
      text(`bml${i}`, lab, x + 18, y + 16, w - 30, 24, { f: 'bold', sz: 13, ls: 0.12, c: hot === 2 ? 'E6F8FD' : C.cyt, va: 'm' });
      if (body) text(`bmt${i}`, body, x + 18, y + 48, w - 34, h - 60, { f: hot === 1 ? 'disp' : 'semi', sz: hot === 1 ? 26 : 17, c: C.ink, lh: 1.3 });
      fx(`bm${i}`, 'scale', t0, 500, { from: 0.94 }); fx(`bml${i}`, 'fade', t0 + 100, 300); if (body) fx(`bmt${i}`, 'fade', t0 + 150, 400);
    });
    const rx = X0 + W / 2 + 4 + 18, ry = top + th + 8;
    text('bmr1', [{ t: 'MAIN  ', f: 'bold', sz: 13, ls: 0.12, c: 'E6F8FD' }, { t: 'Resale of prepaid venue hours', f: 'disp', sz: 24, c: C.white }], rx, ry + 50, 500, 40, { va: 'm' });
    text('bmr2', [{ t: 'ALSO  ', f: 'bold', sz: 13, ls: 0.12, c: 'E6F8FD' }, { t: 'Paid venue console (SaaS), promoted listings, analytics', f: 'semi', sz: 18, c: C.white }], rx, ry + 100, 500, 60, { lh: 1.3 });
    fx('bmr1', 'fade', 1400, 400); fx('bmr2', 'fade', 1500, 400);
  }
  {
    const NX = 1530, NW = 290, nodes = [['store', 'Venue', 284, 'ink'], ['sparkles', 'HANGOUT', 544, 'solid'], ['users', 'Customer group', 804, 'tint']];
    nodes.forEach(([ic, t, y, st], i) => {
      const t0 = 1800 + i * 200, me = i === 1;
      rect(`fn${i}`, NX - NW / 2, y, NW, 92, { r: 46, fill: me ? CYG : C.white, line: me ? undefined : { c: i ? C.cyl2 : C.line, w: 2.5 }, sh: me ? 'glow' : 'card' });
      const b = badge(`fnb${i}`, ic, NX - NW / 2 + 16, y + 16, 60, me ? 'ring' : st);
      text(`fnt${i}`, t, NX - NW / 2 + 90, y, NW - 100, 92, { f: me ? 'disp' : 'semi', sz: me ? 26 : 23, c: me ? C.white : C.ink, va: 'm' });
      fx(`fn${i}`, 'pop', t0, 450); L.fxAll(b, 'pop', t0 + 100, 400); fx(`fnt${i}`, 'fade', t0 + 120, 400);
    });
    const vxL = 1462, vxR = 1598;
    const arrow = (n, x, y1, y2, c, dash, t0) => {
      line(n, x, y1, x, y2 + (y2 > y1 ? -10 : 10), { c, w: 3.5, dash });
      L.head(n + 'h', x, y2, y2 > y1 ? 90 : -90, 20, c);
      fx(n, 'wipe', t0, 500, { dir: y2 > y1 ? 'down' : 'up' }); fx(n + 'h', 'fade', t0 + 450, 200);
    };
    arrow('a1', vxL, 382, 536, C.cy, true, 2600); arrow('a3', vxL, 642, 796, C.cy, true, 2900);
    arrow('a4', vxR, 796, 644, C.green, false, 3400); arrow('a2', vxR, 536, 384, C.green, false, 3700);
    text('a1t', 'hours', 1240, 440, 206, 40, { f: 'semi', sz: 18, c: C.cyt, align: 'r', va: 'm' });
    text('a3t', 'plan, ticket, wait info, XP, Coins', 1240, 680, 206, 80, { f: 'semi', sz: 18, c: C.cyt, align: 'r', va: 'm', lh: 1.25 });
    text('a4t', [{ t: '₹175', f: 'disp', sz: 26 }, { t: ' an hour', sz: 17 }], 1614, 700, 210, 40, { f: 'semi', c: C.green, va: 'm' });
    text('a2t', [{ t: '₹116.67', f: 'disp', sz: 26 }, { t: ' an hour\nupfront', sz: 17 }], 1614, 422, 210, 70, { f: 'semi', c: C.green, lh: 1.2 });
    fx('a1t', 'fade', 2800, 400); fx('a3t', 'fade', 3100, 400); fx('a4t', 'fade', 3600, 400); fx('a2t', 'fade', 3900, 400);
    line('lgv', 1240, 926, 1290, 926, { c: C.cy, w: 3.5, dash: true }); text('lgvt', 'value', 1300, 912, 100, 28, { f: 'semi', sz: 16, c: C.body, va: 'm' });
    line('lgm', 1400, 926, 1450, 926, { c: C.green, w: 3.5 }); text('lgmt', 'money', 1460, 912, 100, 28, { f: 'semi', sz: 16, c: C.body, va: 'm' });
    L.fxAll(['lgv', 'lgvt', 'lgm', 'lgmt'], 'fade', 4200, 400);
  }
  L.src('Source: Lean BMC (Sai); decisions of 6 Dec 2026.');

  // ---------------------------------------------------------------- 23
  L.slide({ notes: L.notes('22:00–23:00 (1 min)',
    '"Here\'s the money. [Explain the base case in two sentences once the model is ready.] The biggest cost isn\'t technology; it\'s the hours I buy upfront."',
    'Slide 24. Transition: "But profit on paper isn\'t cash in the bank. The timing is the risk."') });
  L.chrome('Stage 1 · Financial Projections I: sales forecast · income and expenses · cost sheet · start-up and operating expenses', A3);
  L.title(L.pr('[Year-3 revenue: ₹ _] from [_] venues, if [_] weekday hours sell each month.', { ph: { c: AMB } }), { sz: 50 });
  {
    label('sfl', '3-YEAR SALES FORECAST · LOW / BASE / HIGH', 100, 262);
    fx('sfl', 'fade', 300, 400);
    const cases = [['Low case', C.faint], ['Base case', C.cy], ['High case', C.deep]];
    const CX = (g) => 530 + g * 160;
    cases.forEach(([t, c], j) => {
      rect(`sfk${j}`, 104, 352 + j * 50, 18, 18, { r: 5, fill: c }); text(`sfkt${j}`, t, 134, 346 + j * 50, 200, 30, { f: 'semi', sz: 18, c: C.body, va: 'm' });
      fx(`sfk${j}`, 'fade', 400 + j * 100, 300); fx(`sfkt${j}`, 'fade', 400 + j * 100, 300);
    });
    text('sfk3', 'Bars stay empty until the model is ready.', 104, 510, 300, 56, { sz: 16, c: C.mute, lh: 1.3 });
    fx('sfk3', 'fade', 800, 400);
    line('sfb', 450, 580, 930, 580, { c: C.line, w: 3 });
    fx('sfb', 'wipe', 400, 500, { dir: 'left' });
    ['Year 1', 'Year 2', 'Year 3'].forEach((yv, g) => {
      const gx = CX(g) - 68;
      cases.forEach(([t, c], j) => {
        const n = `sfr${g}${j}`;
        rect(n, gx + j * 48, 330, 40, 250, { r: 9, fill: { c, a: 0.12 }, line: { c, w: 2, dash: true } });
        fx(n, 'wipe', 600 + g * 250 + j * 80, 600, { dir: 'down' });
      });
      text(`sfg${g}`, yv, CX(g) - 70, 590, 140, 30, { f: 'semi', sz: 18, c: C.body, align: 'c', va: 'm' });
      text(`sfq${g}`, '?', CX(g) - 70, 410, 140, 80, { f: 'disp', sz: 54, c: C.faint, align: 'c', va: 'm' });
      fx(`sfg${g}`, 'fade', 700 + g * 250, 400); fx(`sfq${g}`, 'fade', 1200 + g * 250, 400);
    });
    [['Venues onboarded', '[_]'], ['Hours bought and sold per venue', '[_]'], ['Revenue (base case)', '[₹ _]']].forEach(([t, v], i) => {
      const y = 640 + i * 54;
      line(`sfd${i}`, 100, y, 940, y, { c: C.line, w: 1.5 });
      text(`sft${i}`, t, 100, y + 6, 360, 42, { f: 'semi', sz: 18, c: C.ink, va: 'm' });
      [0, 1, 2].forEach((g) => { text(`sfv${i}${g}`, v, CX(g) - 60, y + 6, 120, 42, { f: 'semi', sz: 18, c: AMB, align: 'c', va: 'm' }); fx(`sfv${i}${g}`, 'fade', 1800 + i * 150, 400); });
      fx(`sfd${i}`, 'fade', 1700, 300); fx(`sft${i}`, 'fade', 1750 + i * 150, 400);
    });
  }
  {
    const X = 1000, W = 820;
    label('isl', 'MINI INCOME STATEMENT (YEAR _)', X, 262);
    fx('isl', 'fade', 2000, 400);
    rect('isbg', X, 300, W, 482, { r: 22, fill: C.surf });
    fx('isbg', 'fade', 2000, 400);
    const R = [['Revenue', 'resale spread + console + promoted + analytics', 0], ['Cost of hours', null, 1], ['Payment fees', 'about 2.36%', 1], ['Rewards', 'draft config: within the reward cap', 1],
      ['Team', null, 1], ['Cloud', null, 1], ['Marketing', null, 1], ['EBITDA', null, 2]];
    R.forEach(([t, s, k], i) => {
      const y = 316 + i * 56, t0 = 2100 + i * 120;
      if (k === 2) { line('isd', X + 24, y - 4, X + W - 24, y - 4, { c: C.ink, w: 2 }); fx('isd', 'wipe', t0, 400, { dir: 'left' }); }
      text(`ist${i}`, [...(k ? [{ t: k === 1 ? '−  ' : '=  ', c: C.mute }] : []), { t, f: k === 1 ? 'semi' : 'disp' }, ...(s ? [{ t: '  ' + s, f: 'body', sz: 16, c: C.mute }] : [])], X + 28, y, 640, 48, { f: 'semi', sz: 21, c: C.ink, va: 'm' });
      const p = L.ph(`isv${i}`, '[₹ _]', X + W - 28, y + 7, { align: 'r', sz: 16, h: 34, f: k === 1 ? 'semi' : 'bold' });
      fx(`ist${i}`, 'fade', t0, 400); fx(p.name, 'fade', t0 + 100, 400);
    });
  }
  [['rocket', 'START-UP COSTS', 'App build, company registration, trademark and design filings, first prepaid hours, launch marketing', 100], ['calendar-days', 'MONTHLY OPERATING COSTS', 'Cloud, support, team stipends, travel to venues', 970]].forEach(([ic, h, t, x], i) => {
    const t0 = 3400 + i * 250;
    rect(`cs${i}`, x, 812, 850, 128, { r: 22, fill: C.white, line: { c: C.line, w: 2 } });
    L.icon(`csi${i}`, ic, x + 26, 832, 26, C.cyd, 2);
    text(`csh${i}`, h, x + 64, 830, 500, 30, { f: 'bold', sz: 15, ls: 0.14, c: C.cyt, va: 'm' });
    text(`cst${i}`, t, x + 26, 868, 640, 60, { f: 'semi', sz: 18, c: C.ink, lh: 1.3 });
    const p = L.ph(`csv${i}`, '[₹ _]', x + 826, 870, { align: 'r', sz: 20, h: 42, f: 'bold' });
    fx(`cs${i}`, 'rise', t0, 500, { dy: 16 }); fx(`csi${i}`, 'pop', t0 + 100, 400); fx(`csh${i}`, 'fade', t0 + 100, 400); fx(`cst${i}`, 'fade', t0 + 150, 400); fx(p.name, 'pop', t0 + 300, 400);
  });
  L.src('Source: HANGOUT financial model v1 [date]; assumptions in Appendix A4. Item lists to confirm against the model.');

  // ---------------------------------------------------------------- 24
  L.slide({ notes: L.notes('23:00–24:00 (1 min)',
    '"The risk in this model is timing: I pay the venue first and earn later. So I\'ll start with one venue, prove the hours sell, and add venues only when the numbers hold."',
    'Slide 25. Transition: "Numbers on a slide are cheap. So let me show you the product itself."') });
  L.chrome('Stage 1 · Financial Projections I: cash flow · break-even · sources of funds', A3);
  L.title('Cash goes out before it comes in, so I’ll grow venue by venue.', { sz: 50 });
  {
    label('cfl', 'MONTHLY CASH FLOW, 12 MONTHS', 100, 262);
    fx('cfl', 'fade', 300, 400);
    const X = (m) => 150 + m * 48, y0 = 800;
    line('cfa', 130, y0, 740, y0, { c: C.line, w: 3 });
    fx('cfa', 'wipe', 300, 500, { dir: 'left' });
    [0, 3, 6, 9, 12].forEach((m, i) => { text(`cfm${i}`, `M${m}`, X(m) - 30, y0 + 8, 60, 26, { f: 'semi', sz: 15, c: C.mute, align: 'c', va: 'm' }); fx(`cfm${i}`, 'fade', 500, 300); });
    // schematic J-curve: opening cash, drop when prepaid hours are paid, sales arrive over the following weeks
    const pts = [[0, 420], [0.6, 700], [1.2, 712], [2, 690], [3, 650], [4, 606], [5, 566], [6, 530], [7, 498], [8, 470], [9, 446], [10, 426], [11, 410], [12, 398]];
    const px = pts.map(([m, y]) => [X(m), y]);
    const mnx = 150, mny = 380;
    let d = `M${px[0][0] - mnx} ${px[0][1] - mny}`;
    for (let i = 1; i < px.length; i++) { const [x0, y0p] = px[i - 1], [x1, y1] = px[i]; const cx1 = (x0 + x1) / 2; d += ` C${cx1 - mnx} ${y0p - mny} ${cx1 - mnx} ${y1 - mny} ${x1 - mnx} ${y1 - mny}`; }
    L.path('cfline', mnx, mny, 600, 360, d, { open: true, line: { c: C.cy, w: 5 } });
    fx('cfline', 'wipe', 700, 2000, { dir: 'left' });
    oval('cfo', X(0) - 9, 420 - 9, 18, 18, { fill: C.ink });
    L.ph('cfop', '[opening cash]', X(0) + 18, 380, { sz: 15, h: 32 });
    fx('cfo', 'pop', 700, 300); fx('cfop', 'fade', 800, 400);
    const lx = X(1.2), ly = 712;
    oval('cflo', lx - 14, ly - 14, 28, 28, { fill: C.cy, line: { c: C.white, w: 4 }, sh: 'glow' });
    fx('cflo', 'pop', 1300, 450); fx('cflo', 'pulse', 2000, 900, { by: 1.3 });
    L.ph('cflp', '[lowest cash point: ₹ _ in month _]', lx + 26, ly + 6, { sz: 15, h: 34 });
    fx('cflp', 'fade', 1500, 400);
    text('cfn1', 'Prepaid hours paid in month 0', X(0) + 34, 470, 300, 28, { f: 'semi', sz: 16, c: C.body, va: 'm' });
    text('cfn2', 'Sales arrive over the following weeks', X(5.5), 606, 260, 54, { f: 'semi', sz: 16, c: C.body, lh: 1.25 });
    text('cfn3', 'Schematic shape: values come from the model', 100, 846, 640, 26, { sz: 15, c: C.mute, va: 'm' });
    fx('cfn1', 'fade', 1100, 400); fx('cfn2', 'fade', 2200, 400); fx('cfn3', 'fade', 2600, 400);
  }
  {
    const X = 790, W = 430;
    rect('be', X, 300, W, 560, { r: 28, fill: C.surf });
    badge('beb', 'scale', X + 36, 336, 64, 'tint');
    text('bel', 'BUSINESS BREAK-EVEN', X + 36, 424, 360, 28, { f: 'bold', sz: 15, ls: 0.14, c: C.cyt, va: 'm' });
    const p1 = L.ph('bep1', '[_ hours sold a month]', X + 36, 474, { sz: 22, h: 50 });
    text('beor', 'or', X + 36, 540, 100, 40, { f: 'semi', sz: 20, c: C.mute, va: 'm' });
    const p2 = L.ph('bep2', '[_ venues at _% sell-through]', X + 36, 590, { sz: 22, h: 50 });
    text('ben', 'Per venue, the pack breaks even at 30 of 45 hours on the gross spread.', X + 36, 690, W - 72, 100, { f: 'semi', sz: 19, c: C.body, lh: 1.32 });
    fx('be', 'rise', 2400, 600, { dy: 24 }); L.fxAll(['beb', 'beb_i'], 'pop', 2600, 400); fx('bel', 'fade', 2650, 400);
    fx(p1.name, 'pop', 2800, 450); fx('beor', 'fade', 2950, 300); fx(p2.name, 'pop', 3050, 450); fx('ben', 'fade', 3300, 500);
  }
  {
    label('ffl', 'SOURCES OF FUNDS', 1280, 262, { c: C.cyt });
    fx('ffl', 'fade', 3500, 400);
    const st = [['Now: own funds', null], ['IITH incubator support', null], ['Grants and startup competitions', '[names and amounts to verify]'],
      ['Strategic partners and angels, starting with Rapido', null], ['Seed round after the pilot proves repeat visits', null]];
    const fills = [C.cyl, 'D6F3FC', C.cyl2, '7FDBF5', CYG];
    st.forEach(([t, ph], i) => {
      const x = 1280 + i * 36, y = 820 - i * 112, w = 1820 - x, t0 = 3600 + i * 220, dk = i === 4;
      rect(`fs${i}`, x, y, w, 100, { r: 18, fill: fills[i], sh: dk ? 'glow' : undefined });
      text(`fsn${i}`, String(i + 1), x + 20, y, 40, 100, { f: 'disp', sz: 28, c: dk ? C.white : C.cyt, va: 'm' });
      text(`fst${i}`, t, x + 62, y + (ph ? 10 : 0), w - 84, ph ? 50 : 100, { f: 'semi', sz: 19, c: dk ? C.white : C.ink, va: 'm', lh: 1.25 });
      fx(`fs${i}`, 'wipe', t0, 500, { dir: 'left' }); fx(`fsn${i}`, 'fade', t0 + 200, 300); fx(`fst${i}`, 'fade', t0 + 250, 400);
      if (ph) { const p = L.ph(`fsp${i}`, ph, x + 62, y + 60, { sz: 14, h: 30 }); fx(p.name, 'fade', t0 + 350, 400); }
    });
    L.icon('fsu', 'trending-up', 1770, 300, 44, C.cy, 2.4);
    fx('fsu', 'pop', 4700, 400);
  }
  L.src('Source: HANGOUT financial model v1 [date].');

  // ---------------------------------------------------------------- 25
  L.slide({ notes: L.notes('24:00–26:00 (2 min)',
    '"Let me show you instead of telling you. [Demo.] Everything you saw runs in Sandbox: no real money moves yet. The next stage is turning this into the real product."\n\n' +
    'NOTE FOR SAI: run the live Sandbox demo if the room allows. The phone on this slide plays a placeholder montage built from the deck\'s app clips (sample data, neutral venue names). Replace it with your own 90-second Sandbox screen recording before the review.',
    'Slide 26. Transition: "But a product that only lives in Sandbox still needs protecting. So what have I filed?"') });
  {
    rect('band', 0, 818, 1920, 128, { fill: C.surf });
    const stats = [['97', 'customer\nscreens', 110], ['136', 'admin-console\nscreens', 420], ['118', 'customer\ntasks', 1180], ['177', 'console\ntasks', 1530]];
    stats.forEach(([v, t, x], i) => {
      const o = odo(`st${i}`, v, x, 842, 66, { c: i % 2 ? C.ink : C.cyt, d: 1200 + i * 250, dur: 1400, top: [[-10, 818, C.white], [818, 842, C.surf]], bot: [[842 + Math.round(66 * 1.22), 946, C.surf], [946, 1100, C.white]] });
      text(`stl${i}`, t, x + o.W + 14, 842, 160, o.L, { f: 'semi', sz: 18, c: C.body, va: 'm', lh: 1.2 });
      fx(`stl${i}`, 'fade', 1500 + i * 250, 400);
    });
    L.chrome('Stage 1 · PoC demonstration', A3);
    L.title([{ t: 'The proof of concept works end to end, ' }, { t: 'in Sandbox', c: C.cy }, { t: '.' }], { sz: 50, lines: 1 });
    const k = 0.82, ph = L.phone(960 - 207 * k, 214, { clip: 'poc', alt: 'Sandbox walkthrough: plan an outing, book with a Sandbox payment, check in, earn XP and Coins, then the venue console.' }, { k, p: 'ph25' });
    L.fxAll(ph.names, 'rise', 0, 900, { dy: 60 });
    fx(ph.scr, 'play', 900);
    const sb = { name: 'sbx' };
    rect('sbx', 960 - (ph.sw - 56) / 2, ph.sy + ph.sh - 64, ph.sw - 56, 46, { r: 14, fill: C.amber, t: 'SANDBOX: NO REAL PAYMENTS\nSample data', f: 'bold', sz: 12, ls: 0.08, c: C.ink, align: 'c', va: 'm', lh: 1.2 });
    fx(sb.name, 'fade', 900, 400);
    const steps = ['Plan an outing with friends', 'Pick a venue and slot', 'Book (Sandbox payment)', 'QR ticket', 'Desk check-in', 'XP and Coins added', 'The venue owner’s console view'];
    const T = [0, 3000, 6000, 9000, 12200, 15200, 18400];
    steps.forEach((t, i) => {
      const left = i < 4, y = left ? 300 + i * 124 : 362 + (i - 4) * 124, t0 = 900 + T[i];
      const nx = left ? 690 : 1186;
      oval(`sn${i}`, nx, y, 44, 44, { fill: CYG, t: String(i + 1), f: 'disp', sz: 20, c: C.white, align: 'c', va: 'm' });
      text(`stx${i}`, t, left ? 300 : 1246, y - 8, 374, 60, { f: 'semi', sz: 22, c: C.ink, va: 'm', align: left ? 'r' : 'l', lh: 1.2 });
      fx(`sn${i}`, 'pop', t0, 450); fx(`stx${i}`, 'rise', t0 + 80, 500, { dx: left ? 20 : -20, dy: 0 });
    });
  }
  L.src('Source: HANGOUT Sandbox pilot app v2; Figma wireframes v0.1.');

  // ---------------------------------------------------------------- 26
  L.slide({ transition: { type: 'fade', dur: 700 }, notes: L.notes('26:00–26:45 (45 s)',
    '"I haven\'t filed anything yet, on purpose. In India, showing a design before filing can kill the registration. So the game look of the app stays private until it\'s filed."',
    'Slide 27. Transition: "So what happens next? Five milestones, each one proving something I haven\'t proven yet."') });
  L.chrome('Stage 1 · Intellectual property', A3);
  L.title('No patent filed yet, and that’s deliberate: the plan is to protect the screens first.', { sz: 50 });
  label('tdl', 'TODAY', 100, 262);
  fx('tdl', 'fade', 300, 400);
  {
    let x = 200;
    [['Prior-art research done', 'circle-check', C.greenL, C.green], ['IP route chosen', 'circle-check', C.greenL, C.green], ['Nothing filed', 'circle-dashed', C.greyL, C.mute]].forEach(([t, ic, f, c], i) => {
      const w = Math.round(L.tw(t, 18) + 74);
      rect(`td${i}`, x, 256, w, 42, { r: 21, fill: f });
      L.icon(`tdi${i}`, ic, x + 14, 267, 20, c, 2.4);
      text(`tdt${i}`, t, x + 42, 256, w - 50, 42, { f: 'semi', sz: 18, c: i === 2 ? C.body : C.ink, va: 'm' });
      fx(`td${i}`, 'pop', 400 + i * 150, 400); fx(`tdi${i}`, 'pop', 450 + i * 150, 400); fx(`tdt${i}`, 'fade', 450 + i * 150, 400);
      x += w + 14;
    });
  }
  [['layout-template', 'Design registration of the finished app screens', 'GUI designs can be registered in India since the Calcutta High Court’s NEC ruling (9 Mar 2026)', 'TO FILE', CYG, C.white],
   ['copyright', 'Copyright for code and game art', null, 'PLANNED', C.cyl, C.cyt],
   ['stamp', 'Trademark for “HANGOUT”, after a search', null, 'PLANNED', C.cyl, C.cyt],
   ['lightbulb', 'A possible patent on the sensorless wait-time estimate', 'Not the main track', 'RESEARCHED', C.greyL, C.body]].forEach(([ic, t, s, st, f, c], i) => {
    const y = 326 + i * 132, t0 = 900 + i * 280;
    rect(`ip${i}`, 100, y, 1720, 116, { r: 22, fill: i === 0 ? C.white : C.surf, line: i === 0 ? { c: C.cy, w: 2.5 } : undefined, sh: i === 0 ? 'card' : undefined });
    text(`ipn${i}`, String(i + 1), 132, y, 50, 116, { f: 'disp', sz: 40, c: i === 0 ? C.cy : C.faint, va: 'm' });
    const b = badge(`ipb${i}`, ic, 196, y + 26, 64, i === 0 ? 'solid' : 'tint');
    text(`ipt${i}`, t, 290, y + (s ? 18 : 0), 1200, s ? 44 : 116, { f: 'semi', sz: 26, c: C.ink, va: 'm' });
    if (s) { text(`ips${i}`, s, 290, y + 62, 1200, 34, { sz: 19, c: C.body, va: 'm' }); fx(`ips${i}`, 'fade', t0 + 200, 400); }
    const cp = chip(`ipc${i}`, st, 1790, y + 37, { align: 'r', sz: 15, f: 'bold', ls: 0.12, fill: f, c, h: 42, pad: 40 });
    fx(`ip${i}`, 'rise', t0, 500, { dy: 18 }); fx(`ipn${i}`, 'fade', t0 + 100, 300); L.fxAll(b, 'pop', t0 + 120, 400); fx(`ipt${i}`, 'fade', t0 + 150, 400); fx(cp.name, 'pop', t0 + 300, 400);
  });
  rect('rule', 100, 862, 1720, 82, { r: 22, fill: INKG });
  L.icon('rulei', 'lock', 134, 887, 32, C.sky, 2.2);
  text('rulet', [{ t: 'Rule: ', f: 'bold', c: C.sky }, { t: 'India has no grace period for designs, so the game look stays private until it is filed.', c: C.white }], 186, 862, 1600, 82, { f: 'semi', sz: 24, va: 'm' });
  fx('rule', 'wipe', 2300, 600, { dir: 'left' }); fx('rulei', 'pop', 2700, 400); fx('rulet', 'fade', 2700, 500);
  L.src('Source: Calcutta High Court, NEC Corporation (9 Mar 2026); Indian Designs Act; project IP research.');

  // ---------------------------------------------------------------- 27
  L.slide({ notes: L.notes('26:45–28:00 (1 min 15 s) · closes loop 3',
    '"Remember the two things I hadn\'t proven? The fest zone tests whether a game layer brings people back. The 10-venue pilot tests whether venues join and stay. Along the way, I\'ll pitch to Rapido, register the company and file the IP."\n\n' +
    'BACKUP FACTS IF ASKED: Rapido raised a $240M primary round led by Prosus at a $3B post-money valuation (May 2026) and runs in about 400 cities. Fest zone line-up: gel blasters, HADO, 4 arcade machines (twin bike racer, car racer, VR car racer, air hockey), a 10 m umbrella sky, a mirror maze and a stay zone with a live leaderboard; ₹25–150 per play; qualifiers before the fest, finals on the last evening.',
    'Slide 28. Transition: "And that brings me back to where I started."') });
  L.chrome('Stage 1 · Future vision', A3);
  L.title('What happens next: five milestones, each one proving something I haven’t proven yet', { sz: 50 });
  {
    const ly = 566, xs = [252, 594, 936, 1278, 1620];
    line('rmb', 140, ly, 1780, ly, { c: C.line, w: 6 });
    rect('rmp', 140, ly - 3, 1640, 6, { r: 3, fill: { lin: 0, stops: [[0, C.sky], [1, C.cy]] } });
    fx('rmb', 'fade', 200, 300); fx('rmp', 'wipe', 300, 2400, { dir: 'left' });
    const M = [['Elan & nVision 2027 arcade activity zone', '[dates; awaiting approval]', 'PROVES H5, H9', 'Virtual queue, leaderboard, XP and Coins with real players; game look vs normal look', 1],
      ['Pitch to investors, starting with Rapido', '[date]', 'RIDE + PLAY', 'A ride to the venue as part of the outing', 0],
      ['Register the startup through the IIT Hyderabad incubator', '[date]', 'COMPANY', 'Needs the guide’s NOC; trademark search and filing', 0],
      ['Complete MVP and a 10-venue pilot', '[date]', 'PROVES H4, H6–H8', 'Real payments, crowd and wait estimates; repeat visits and whether venues follow', 2],
      ['IP filings completed', '[date]', 'PROTECTION', 'Designs in both looks, copyright, trademark', 0]];
    M.forEach(([t, dt, tag, s, q], i) => {
      const x = xs[i], t0 = 300 + ((x - 140) / 1640) * 2400, proves = q > 0;
      oval(`rd${i}`, x - 20, ly - 20, 40, 40, { fill: proves ? CYG : C.white, line: proves ? { c: C.white, w: 5 } : { c: C.cy, w: 5 }, sh: proves ? 'glow' : undefined });
      text(`rn${i}`, String(i + 1).padStart(2, '0'), x - 150, 286, 300, 30, { f: 'bold', sz: 18, ls: 0.12, c: C.cyt, align: 'c', va: 'm' });
      text(`rt${i}`, t, x - 158, 322, 316, 120, { f: 'semi', sz: 23, c: C.ink, align: 'c', va: 'b', lh: 1.22 });
      const p = L.ph(`rp${i}`, dt, x, 456, { align: 'c', sz: 15, h: 32 });
      const c = chip(`rg${i}`, tag, x, 612, { align: 'c', sz: 15, f: 'bold', ls: 0.1, fill: proves ? C.cy : C.greyL, c: proves ? C.white : C.body, h: 38 });
      text(`rs${i}`, s, x - 150, 664, 300, 110, { sz: 18, c: C.body, align: 'c', lh: 1.3 });
      fx(`rd${i}`, 'pop', t0, 450); fx(`rn${i}`, 'fade', t0, 300); fx(`rt${i}`, 'rise', t0 + 80, 500, { dy: -14 }); fx(p.name, 'fade', t0 + 200, 400);
      fx(c.name, 'pop', t0 + 150, 400); fx(`rs${i}`, 'rise', t0 + 200, 500, { dy: 14 });
      if (q) {
        const a = chip(`ra${i}`, `Answers “not proven yet” #${q}`, x, 800, { align: 'c', sz: 15, f: 'semi', fill: C.white, c: C.cyt, line: { c: C.cy, w: 2 }, h: 38 });
        fx(a.name, 'pop', 3400 + q * 300, 450);
      }
    });
  }
  L.src('Source: HANGOUT plan (Dec 2026).');

  // ---------------------------------------------------------------- 28 (close, mirrors slide 1 in light)
  L.slide({ transition: { type: 'fade', dur: 1000 }, notes: L.notes('28:00–28:45 (45 s) · ends on the new bliss and the ask',
    '"We started with a play zone that had two or three children on a weekday. If 30 hours a week can be sold, that venue survives, and the friends who found it have a better Saturday. That\'s what I\'m building. Thank you."',
    'End of the talk. Appendix A1–A6 follows for questions.') });
  L.video('vid_zonefull', 'zonefull', 0, 0, 960, 1080, 'Illustration of the same play area on a Tuesday, now filling with children.');
  fx('vid_zonefull', 'play', 300);
  L.chrome('Stage 1 · Close', A3);
  L.S.els.find((e) => e.name === '!!logo').x = 1040;
  L.S.els.find((e) => e.name === '!!act').x = 1040;
  L.title([{ t: 'And ever since that day, ' }, { t: 'Tuesdays', c: C.cy }, { t: ' don’t have to be empty.' }], { x: 1040, y: 150, w: 780, sz: 54, lines: 3, d: 500 });
  text('ln', 'HANGOUT: discover, plan and play real-world fun, and help the venues that make it.', 1040, 360, 760, 70, { f: 'semi', sz: 23, c: C.body, lh: 1.32 });
  fx('ln', 'fade', 1400, 600);
  rect('ask', 1040, 470, 780, 236, { r: 26, fill: C.surf });
  rect('askb', 1040, 470, 8, 236, { r: 4, fill: C.cy });
  text('askl', 'MY ASK TO THE COMMITTEE', 1076, 494, 600, 28, { f: 'bold', sz: 15, ls: 0.14, c: C.cyt, va: 'm' });
  text('askt', L.pr('[e.g. approval for the fest zone, the guide’s letter for venue visits, ethics clearance for interviews]'), 1076, 534, 710, 150, { f: 'semi', sz: 25, c: C.ink, lh: 1.3 });
  fx('ask', 'wipe', 2000, 600, { dir: 'left' }); fx('askb', 'fade', 2000, 300); fx('askl', 'fade', 2300, 400); fx('askt', 'fade', 2400, 600);
  text('ty', 'Thank you.', 1040, 748, 780, 100, { f: 'disp', sz: 80, c: C.ink, va: 'm', ls: -0.02 });
  fx('ty', 'rise', 3200, 800, { dy: 30 });
  L.icon('mi', 'mail', 1042, 878, 28, C.cyd, 2);
  text('mt', 'em25mtech11005@iith.ac.in', 1084, 870, 700, 44, { f: 'semi', sz: 24, c: C.ink, va: 'm' });
  fx('mi', 'pop', 3800, 400); fx('mt', 'fade', 3850, 500);

  // ---------------------------------------------------------------- APPENDIX
  const APX = (n, title, notes) => {
    L.slide({ transition: { type: 'fade', dur: 600 }, notes: L.notes('Appendix (not presented)', notes || 'Backup for questions.', null) });
    L.chrome(`Appendix · ${n}`, 'Appendix', [{ t: n, c: C.ink }]);
    L.title(title, { sz: 46 });
  };
  // table helper: cols [[header, width]], rows of cell strings; "[...]" cells render in amber
  const table = (p, x, y, cols, rows, o = {}) => {
    const rh = o.rh || 58, sz = o.sz || 18;
    let cx = x;
    cols.forEach(([h, w], j) => { text(`${p}h${j}`, h, cx + 16, y, w - 24, 40, { f: 'bold', sz: 14, ls: 0.12, c: C.mute, va: 'm' }); cx += w; });
    const W = cols.reduce((a, c) => a + c[1], 0);
    line(`${p}hl`, x, y + 44, x + W, y + 44, { c: C.ink, w: 2 });
    rows.forEach((r, i) => {
      const ry = y + 52 + i * rh;
      if (i % 2 === 0) rect(`${p}z${i}`, x, ry, W, rh - 4, { r: 12, fill: C.surf });
      let cxx = x;
      r.forEach((cell, j) => {
        const w = cols[j][1];
        text(`${p}c${i}_${j}`, L.pr(cell), cxx + 16, ry, w - 26, rh - 4, { f: j === 0 ? 'semi' : 'body', sz, c: j === 0 ? C.ink : C.body, va: 'm', lh: 1.25 });
        cxx += w;
      });
    });
    L.S.els.filter((e) => e.name.startsWith(p)).forEach((e, i) => fx(e.name, 'fade', 200 + Math.min(i, 60) * 12, 400));
  };

  APX('A1', 'A1 · Survey method: four forms, reported separately unless the questions match');
  table('a1', 100, 250, [['FORM', 360], ['N', 200], ['DATES', 280], ['CHANNELS', 380], ['QUESTIONS', 500]], [
    ['July survey', 'n = 28', 'Jul 2026', '[channels]', '[question list from export]'],
    ['Review I survey', 'n = 56', '[dates]', '[channels]', '32 questions'],
    ['Survey A (later form)', '[n] (about 100)', '[dates]', '[channels]', '[question list from export]'],
    ['Survey B (later form)', '[n] (100+)', '[dates]', '[channels]', '[question list from export]']], { rh: 84, sz: 20 });
  text('a1n', 'Surveys A and B together make up the 200+ responses. Report each form on its own unless the questions match.', 100, 700, 1720, 40, { f: 'semi', sz: 20, c: C.body, va: 'm' });
  fx('a1n', 'fade', 900, 400);
  L.src('Source: Survey exports (Jul 2026, Review I, Survey A, Survey B).');

  APX('A2', 'A2 · Hypothesis table: three supported, six still to test');
  table('a2', 100, 240, [['HYPOTHESIS', 470], ['METHOD', 330], ['N', 150], ['RESULT', 430], ['PASS/FAIL LINE', 190], ['STATUS', 150]], [
    ['H1 Discovery is hard', 'Survey', '56 · 28', '69.6% (n = 56) and 68% (n = 28) missed a good venue', '[line]', 'Supported'],
    ['H2 People want crowd/wait info', 'Survey', '28 · 56', '82% want it; 71% left or skipped; 75% wait ≤ 20 min', '[line]', 'Supported'],
    ['H3 Group planning is hard', 'Survey', '56 · 28', '76.8% rate it 4–5 of 5; 61% plan on WhatsApp', '[line]', 'Supported'],
    ['H4 Users rarely return to booking apps', '10-venue pilot (planned)', '–', 'Not yet tested', '[line]', 'To test'],
    ['H5 Gamification lifts participation', 'Fest zone; choice test', '–', 'Not yet tested', '[line]', 'To test'],
    ['H6 Venues will collaborate', '51 interviews planned, [X] done', '[X]', 'Not yet tested', '[line]', 'To test'],
    ['H7 Venues need engagement tools', '51 interviews planned, [X] done', '[X]', 'Not yet tested', '[line]', 'To test'],
    ['H8 Others follow once a few join', '10-venue pilot (planned)', '–', 'Not yet tested', '[line]', 'To test'],
    ['H9 A game-style app beats a normal one', 'Fest zone A/B test', '–', 'Not yet tested', '[line]', 'To test'],
    ['F Crowd/wait estimates without sensors', 'Sandbox PoC', '–', '[result]', '[line]', '[status]']], { rh: 62, sz: 16 });
  L.src('Source: Review I hypotheses; surveys n = 28 (Jul 2026) and n = 56 (Review I); Td2. [Final hypothesis set: Sai to confirm.]');

  APX('A3', 'A3 · Venues: 19 shortlisted, 6 visited, 4 onboarded, interviews under way');
  [['19', 'shortlisted, across 11 formats'], ['6', 'visited'], ['4', 'onboarded'], ['[X] / 51', 'venue interviews done']].forEach(([v, t], i) => {
    const x = 100 + i * 436;
    rect(`a3k${i}`, x, 250, 416, 170, { r: 24, fill: i === 3 ? C.white : C.surf, line: i === 3 ? { c: C.amber, w: 2, dash: true } : undefined });
    text(`a3v${i}`, v, x + 30, 266, 360, 90, { f: 'disp', sz: 66, c: i === 3 ? AMB : C.ink, va: 'm' });
    text(`a3t${i}`, t, x + 32, 356, 360, 40, { f: 'semi', sz: 20, c: C.body, va: 'm' });
    fx(`a3k${i}`, 'rise', 200 + i * 120, 500, { dy: 16 }); fx(`a3v${i}`, 'fade', 300 + i * 120, 400); fx(`a3t${i}`, 'fade', 350 + i * 120, 400);
  });
  text('a3m', 'Mix: 4 chains and 15 owner-run · 10 in malls and 9 standalone · ₹100–1,500 per visit · 30-minute Mom Test guide and one-page venue profile sheet', 100, 448, 1720, 34, { f: 'semi', sz: 20, c: C.ink, va: 'm' });
  fx('a3m', 'fade', 900, 400);
  rect('a3b', 100, 506, 840, 400, { r: 24, fill: C.white, line: { c: C.line, w: 2 } });
  text('a3bl', 'FIRST VENUE: BOUNSEE, SANGAREDDY (OWNER-REPORTED)', 132, 528, 780, 28, { f: 'bold', sz: 14, ls: 0.12, c: C.cyt, va: 'm' });
  text('a3bt', 'Opened about 3 years ago with ₹25 lakh from 5 partners\n2–4 children a day on weekdays vs 20–40 at weekends\nAbout ₹50,000 revenue and ₹50,000 costs a month (rent ₹27,500)\nNo profit for about a year\n95% choose the ₹250 hour\nEquipment: high maintenance, no resale value', 132, 570, 790, 320, { f: 'semi', sz: 19, c: C.ink, lh: 1.34, pGap: 8 });
  fx('a3b', 'fade', 1100, 400); fx('a3bl', 'fade', 1200, 400); fx('a3bt', 'fade', 1300, 500);
  rect('a3c', 980, 506, 840, 400, { r: 24, fill: C.white, line: { c: C.amber, w: 2, dash: true } });
  text('a3cl', 'TO ADD', 1012, 528, 400, 28, { f: 'bold', sz: 14, ls: 0.12, c: AMB, va: 'm' });
  text('a3ct', L.pr('[19-venue table: format, area, chain or independent]\n[names of the 4 onboarded venues]\n[venue interviews done: X of 51, with dates]'), 1012, 570, 780, 300, { f: 'semi', sz: 21, c: C.ink, lh: 1.4, pGap: 14 });
  fx('a3c', 'fade', 1500, 400); fx('a3cl', 'fade', 1600, 400); fx('a3ct', 'fade', 1700, 500);
  L.src('Source: Td2 venue shortlist; Concept Note venue visits; owner interview, Bounsee (owner-reported), 2026.');

  APX('A4', 'A4 · Financial assumptions, one line each, with the source');
  table('a4', 100, 240, [['ASSUMPTION', 560], ['VALUE', 640], ['SOURCE', 520]], [
    ['Prepaid pack', '45 weekday hours for ₹5,250 (₹116.67 an hour)', 'Bounsee package P5 (owner-reported)'],
    ['Resale price', '₹175 an hour, 30% below the ₹250 walk-in price', 'Review II worked example'],
    ['Gross spread', '₹58.33 an hour (about 33%)', 'Derived from the two lines above'],
    ['Break-even per pack', '30 of 45 hours (gross); about 35 hours with rewards, fees and running costs', 'Review II worked example'],
    ['Payment gateway fee', 'About 2.36% per payment', 'Razorpay standard pricing'],
    ['Rewards', 'Funded from the spread; Coins only for verified, paid visits; 40 levels', 'HANGOUT reward design (draft config)'],
    ['Venues, sell-through, console price', '[from the model]', '[HANGOUT financial model v1, date]'],
    ['Team, cloud and marketing costs', '[from the model]', '[HANGOUT financial model v1, date]']], { rh: 74, sz: 18 });
  L.src('Source: as listed per line.');

  APX('A5', 'A5 · TAM / SAM / SOM workings, built bottom-up');
  [['TAM', '[venues in scope] × [bookings per venue a year] × [average spend]', '[₹ _ Cr]'],
   ['SAM', '[venues in reach, e.g. the 40–60 near the IT corridor] × [bookings] × [spend]', '[₹ _ Cr]'],
   ['SOM', '[venues signed in 3 years] × [hours sold per venue] × [price per hour]', '[₹ _ Cr]']].forEach(([k, f, v], i) => {
    const y = 250 + i * 118;
    rect(`a5r${i}`, 100, y, 1720, 100, { r: 22, fill: i === 2 ? C.cyl : C.surf });
    text(`a5k${i}`, k, 136, y, 140, 100, { f: 'disp', sz: 36, c: C.cyt, va: 'm' });
    text(`a5f${i}`, L.pr(f), 290, y, 1200, 100, { f: 'semi', sz: 21, c: C.ink, va: 'm' });
    const p = L.ph(`a5v${i}`, v, 1790, y + 29, { align: 'r', sz: 20, h: 42, f: 'bold' });
    fx(`a5r${i}`, 'rise', 200 + i * 150, 500, { dy: 16 }); fx(`a5k${i}`, 'fade', 300 + i * 150, 400); fx(`a5f${i}`, 'fade', 350 + i * 150, 400); fx(p.name, 'pop', 450 + i * 150, 400);
  });
  label('a5ml', 'PUBLISHED REFERENCES (CONTEXT ONLY; ESTIMATES DIFFER UP TO 10×)', 100, 622);
  fx('a5ml', 'fade', 900, 400);
  ['India media and entertainment: ₹2.78 tn in 2025 (+9%), ₹3.3 tn by 2028 (FICCI-EY)', 'Live events: +44% in 2025 (FICCI-EY)', 'Children’s entertainment centres: US$1.20 bn → US$2.10 bn by 2033 (IMARC)',
    'Mall amusement space: about 660,000 sq m, +350,000–420,000 sq m by 2028 (JLL)', 'Spend per outing: 60.7% spend ₹500–2,000 per person (survey, n = 56)'].forEach((t, i) => {
    text(`a5m${i}`, '•  ' + t, 100, 660 + i * 50, 1720, 44, { f: 'semi', sz: 20, c: C.ink, va: 'm' });
    fx(`a5m${i}`, 'fade', 1000 + i * 100, 400);
  });
  L.src('Source: FICCI-EY (2025, 2026); IMARC; JLL; survey n = 56 (Review I); Concept Note.');

  APX('A6', 'A6 · Sources');
  const SRC = [['Market and context', 'FICCI-EY India M&E Report (2025, 2026) · IBEF · EY · NPCI · IMARC · JLL · Van Boven & Gilovich (2003)'],
    ['Competition', 'Eternal (District) Q2 FY27 results · public app information (Dec 2026)'],
    ['Primary research', 'Survey, n = 28 (Jul 2026) · Survey, n = 56 (Review I) · Survey A and Survey B [details] · owner interview, Bounsee (owner-reported), 2026 · venue visits · E-Cell IIT Hyderabad ideation event'],
    ['Project documents', 'Thesis Idea note · Concept Note · Td2 research pack, venue shortlist and interview guide · Research Journey (secondary research and frameworks only) · Strategy Documentary · Lean BMC · Review II worked example'],
    ['Business model and PoC', 'Bounsee package P5 · resale model decided 6 Dec 2026 · Razorpay standard pricing · HANGOUT Sandbox pilot app v2 · Figma wireframes v0.1 · HANGOUT financial model v1 [date]'],
    ['IP', 'Calcutta High Court, NEC Corporation (9 Mar 2026) · Indian Designs Act · project IP research'],
    ['Investors', 'Rapido funding round (May 2026), public reports']];
  SRC.forEach(([h, t], i) => {
    const y = 236 + i * 100;
    text(`a6h${i}`, h.toUpperCase(), 100, y, 380, 90, { f: 'bold', sz: 15, ls: 0.12, c: C.cyt, va: 'm' });
    text(`a6t${i}`, L.pr(t), 480, y, 1340, 90, { f: 'semi', sz: 19, c: C.ink, va: 'm', lh: 1.3 });
    if (i) line(`a6l${i}`, 100, y - 5, 1820, y - 5, { c: C.line, w: 1.5 });
    fx(`a6h${i}`, 'fade', 200 + i * 100, 400); fx(`a6t${i}`, 'fade', 250 + i * 100, 400);
  });
};
