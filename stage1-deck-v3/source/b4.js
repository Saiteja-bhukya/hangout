// Batch 4 · slides 39–50: value capture, competencies, financials, proof of concept, IP, roadmap, closing.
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
    const S = { solid: { fill: CYG, c: C.white }, tint: { fill: C.cyl, c: C.cyt }, grey: { fill: 'EEF2F6', c: C.mute }, deep: { fill: C.deep, c: C.white }, deept: { fill: C.surf, c: C.deep, line: { c: C.line, w: 1.5 } }, line: { fill: C.white, c: C.cyt, line: { c: C.cy, w: 1.5, dash: 'dash' } } }[style];
    add({ k: 'rect', name, x, y, w, h, r: h / 2, fill: S.fill, line: S.line, t, f: 'bold', sz: 15, ls: 0.1, c: S.c, align: 'c', va: 'm' });
    return name;
  };
  // a feature row in the reference phone-slide style: badge, heading, one line
  const featRow = (id, icon, h, d, x, y, w, t0, style = 'tint') => {
    badge(id + 'b', icon, x, y + 4, 60, style);
    text(id + 'h', h, x + 82, y, w - 82, 34, { f: 'semi', sz: 24, c: C.ink, va: 'm', lh: 1.2 });
    maxLines(id + 'd', d, 20, 'body', w - 90, 2);
    text(id + 'd', d, x + 82, y + 38, w - 82, 60, { sz: 20, lh: 1.35 });
    [id + 'b', id + 'b_i'].forEach((n) => fx(n, 'pop', t0, 450)); rise([id + 'h', id + 'd'], t0 + 80, 600, 16);
  };

  // =====================================================================
  // 39 · VALUE CREATION AND CAPTURE (reference money-split flow)
  L.slide({
    hold: 8800,
    notes: notes(`And with the chain in place, every hour HANGOUT sells has to work for all three parties. The customer pays ₹200 instead of the ₹250 walk-in price, the venue receives ₹116.67 upfront for an hour that would often sit empty, and HANGOUT keeps ₹83.33 to fund Adrenals and its margin. On one Bounsee pack, 45 hours bought upfront for ₹5,250 sell for ₹9,000, a spread of ₹3,750, and the pack breaks even at 27 of its 45 hours. Next, why I am the right person to build this.`, 'value creation and capture'),
  });
  chrome();
  eyebrow('STRATEGY · VALUE CAPTURE');
  title(['Every ₹200 hour creates value', 'for all three parties.']);
  {
    add({ k: 'rect', name: 'fa', x: 120, y: 470, w: 300, h: 170, r: 28, fill: INKG, t: [{ t: '₹200\n', f: 'disp', sz: 54, c: C.white }, { t: 'the customer pays an hour', sz: 19, c: C.faint }], f: 'body', sz: 19, align: 'c', va: 'm', lh: 1.15 });
    fx('fa', 'scale', 300, 700, { from: 0.9 });
    text('fat', [{ t: 'CUSTOMER\n', f: 'bold', sz: 17, ls: 0.14, c: C.cyt }, { t: 'Saves ₹50 against the ₹250 walk-in price', f: 'semi', sz: 20, c: C.ink }], 124, 660, 300, 90, { lh: 1.35 });
    fx('fat', 'rise', 700, 600, { dy: 16 });
    // bands: 58% to the venue, 42% kept (left edge 470–640, right ends into the two boxes)
    add({ k: 'path', name: 'bandv', x: 420, y: 410, w: 680, h: 320, geom: 'custom', vb: [680, 320], paths: [{ d: 'M0 60 C340 60 340 10 680 10 L680 140 C340 140 340 159 0 159 Z' }], fill: { lin: 0, stops: [[0, 'C9D4DE'], [1, 'E4EBF2']] }, line: null });
    add({ k: 'path', name: 'bandh', x: 420, y: 410, w: 680, h: 320, geom: 'custom', vb: [680, 320], paths: [{ d: 'M0 159 C340 159 340 206 680 206 L680 306 C340 306 340 230 0 230 Z' }], fill: { lin: 0, stops: [[0, '7FDBF5'], [1, C.cy]] }, line: null });
    fx('bandv', 'wipe', 900, 1100, { dir: 'left' }); fx('bandh', 'wipe', 1050, 1100, { dir: 'left' });
    add({ k: 'rect', name: 'fb', x: 1100, y: 410, w: 360, h: 150, r: 24, fill: C.deep, t: [{ t: '₹116.67\n', f: 'disp', sz: 48, c: C.white }, { t: 'paid upfront to the venue', sz: 19, c: C.cyl2 }], f: 'body', sz: 19, align: 'c', va: 'm', lh: 1.15 });
    add({ k: 'rect', name: 'fc', x: 1100, y: 600, w: 360, h: 132, r: 24, fill: CYG, sh: 'glow', t: [{ t: '₹83.33\n', f: 'disp', sz: 48, c: C.white }, { t: 'kept by HANGOUT', sz: 19, c: C.cyl }], f: 'body', sz: 19, align: 'c', va: 'm', lh: 1.15 });
    fx('fb', 'rise', 1800, 700, { dy: 20 }); fx('fc', 'pop', 2050, 600);
    text('fbt', [{ t: 'VENUE\n', f: 'bold', sz: 17, ls: 0.14, c: C.deep }, { t: 'Cash upfront for hours that would sit empty', f: 'semi', sz: 20, c: C.ink }], 1496, 424, 304, 120, { lh: 1.35 });
    text('fct', [{ t: 'HANGOUT\n', f: 'bold', sz: 17, ls: 0.14, c: C.cyt }, { t: 'Funds Adrenals for the ride and food, and the margin', f: 'semi', sz: 20, c: C.ink }], 1496, 606, 304, 120, { lh: 1.35 });
    fx('fbt', 'rise', 2200, 600, { dy: 16 }); fx('fct', 'rise', 2400, 600, { dy: 16 });
    // one pack: 45 hour cells, break-even after hour 27
    const X0 = 120, P = 37, CW = 32, Y = 840, n = 45, be = 27;
    label('pkl', 'ONE PACK · BOUNSEE P5 · 45 HOURS', 122, 790, 700); fx('pkl', 'fade', 2900, 400);
    for (let i = 0; i < n; i++) {
      add({ k: 'rect', name: `pc${i}`, x: X0 + i * P, y: Y, w: CW, h: 52, r: 8, fill: i < be ? C.grey2 : CYG, line: null });
      fx(`pc${i}`, 'pop', 3000 + i * 28, 300);
    }
    const mx = X0 + be * P - 2.5;
    add({ k: 'line', name: 'pbm', x1: mx, y1: 822, x2: mx, y2: 908, c: C.ink, w: 3 });
    label('pbl', 'BREAK-EVEN · HOUR 27 OF 45', mx - 200, 790, 400, { c: C.ink, align: 'c' });
    fx('pbm', 'wipe', 4300, 400, { dir: 'down' }); fx('pbl', 'fade', 4400, 400);
    text('pk1', [{ t: '₹5,250', f: 'semi', c: C.ink }, { t: ' paid upfront, valid six months, recovered by hour 27', c: C.body }], 120, 918, 960, 34, { sz: 21, va: 'm', lh: 1.2 });
    text('pk2', [{ t: '₹9,000', f: 'semi', c: C.ink }, { t: ' when all 45 sell: a ', c: C.body }, { t: '₹3,750', f: 'semi', c: C.cyt }, { t: ' spread', c: C.body }], mx + 20, 918, 1800 - mx - 20, 34, { sz: 21, va: 'm', lh: 1.2 });
    fx('pk1', 'rise', 4600, 600, { dy: 14 }); fx('pk2', 'rise', 4800, 600, { dy: 14 });
  }

  // =====================================================================
  // 40 · COMPETENCIES AND FIRM POSITIONING
  L.slide({
    hold: 8200,
    notes: notes(`And a model like this needs a founder who can build it. I studied computer science and do the tech and design myself, I have field access through the venue interviews and agreed venues, I built a community through the meetup that started HANGOUT, and the model is one owners accept, all backed by the IITH ecosystem. The strategy is focused differentiation for friend groups, with a cost edge for venues. Next, what it costs to start and run.`, 'core competencies, firm positioning (generic strategy)'),
  });
  chrome();
  eyebrow('STRATEGY · COMPETENCIES');
  title(['Founder skills, field access and the IITH', 'ecosystem make this buildable.'], { w: 1680 });
  {
    const cards = [['code', 'Tech and design in-house', 'B.Tech in Computer Science; I build and design the app'], ['map-pin', 'Field access', 'The venue interviews and agreed venues shown earlier'],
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
    badge('ecob', 'landmark', 148, 875, 60, 'ring');
    text('ecot', [{ t: 'Backed by the IITH ecosystem\n', f: 'semi', sz: 24, c: C.ink }, { t: 'Faculty guides, the E-Cell, the incubator and the IP cell', sz: 20, c: C.body }], 232, 856, 800, 110, { va: 'm', lh: 1.4 });
    rise(['eco'], 1300, 650, 22); ['ecob', 'ecob_i'].forEach((n) => fx(n, 'pop', 1450, 400)); fx('ecot', 'fade', 1500, 500);
    // generic strategy matrix
    const GX = 1250, GY = 478, CWd = 270, CH = 192, G = 8;
    label('gsl', 'FIRM POSITIONING', 1122, 408, 400, { c: C.cyt }); fx('gsl', 'fade', 1800, 400);
    text('gc0', 'Lower cost', GX, 440, CWd, 30, { f: 'semi', sz: 18, c: C.mute, align: 'c', va: 'm', lh: 1.1 });
    text('gc1', 'Differentiation', GX + CWd + G, 440, CWd, 30, { f: 'semi', sz: 18, c: C.mute, align: 'c', va: 'm', lh: 1.1 });
    text('gr0', 'Broad\nmarket', 1110, GY + CH / 2 - 26, 126, 56, { f: 'semi', sz: 18, c: C.mute, align: 'r', lh: 1.2 });
    text('gr1', 'Focused\nsegment', 1110, GY + CH + G + CH / 2 - 26, 126, 56, { f: 'semi', sz: 18, c: C.mute, align: 'r', lh: 1.2 });
    ['gc0', 'gc1', 'gr0', 'gr1'].forEach((n) => fx(n, 'fade', 1900, 400));
    [['Cost leadership', 0, 0], ['Differentiation', 1, 0], ['Cost focus', 0, 1], ['Focused differentiation', 1, 1]].forEach(([t, c, r], i) => {
      const on = c === 1 && r === 1, x = GX + c * (CWd + G), y = GY + r * (CH + G);
      add({ k: 'rect', name: `gq${i}`, x, y, w: CWd, h: CH, r: 20, fill: on ? CYG : C.surf, sh: on ? 'glow' : undefined, t: on ? '' : t, f: 'semi', sz: 20, c: C.mute, align: 'c', va: 'm' });
      fx(`gq${i}`, on ? 'pop' : 'scale', on ? 2600 : 2000 + i * 90, on ? 600 : 500, on ? undefined : { from: 0.94 });
    });
    const hx = GX + CWd + G, hy = GY + CH + G;
    text('gqt', [{ t: 'Focused\ndifferentiation\n', f: 'semi', sz: 22, c: C.white }, { t: 'HANGOUT', f: 'bold', sz: 16, ls: 0.14, c: C.cyl }], hx + 24, hy + 24, CWd - 48, CH - 48, { va: 'm', lh: 1.25, pGap: 6 });
    fx('gqt', 'fade', 2800, 400);
    text('gsv', 'Focused differentiation, with a cost edge for venues', 1122, 896, 678, 90, { f: 'semi', sz: 22, c: C.ink, lh: 1.35 });
    fx('gsv', 'rise', 3200, 600, { dy: 14 });
  }

  // =====================================================================
  // 41 · START-UP AND OPERATING COSTS, COST SHEET (first slide of Financials)
  L.slide({
    hold: 8600,
    notes: notes(`The strategy section showed a model owners accept and a founder who can build it, so the financials start with costs. Start-up needs about ₹75,000 across the Elan zone set-up, branding and print, developer accounts and the domain, and IP filings, and running costs are about ₹8,000 a month for hosting and tools, marketing and content, and travel, plus 2% payment fees. Of every ₹200 hour, ₹116.67 goes to the venue, about ₹25 funds Adrenals and about ₹4 pays the payment fee, which leaves ₹54.33. Next, how many hours we plan to sell.`, 'start-up expenses, operating expenses, cost sheet', ['start-up costs ≈ ₹75,000', 'monthly running costs (₹2,000 hosting and tools, ₹4,000 marketing and content, ₹2,000 travel, about ₹8,000 fixed, plus 2% payment fees)', 'cost sheet per hour (₹25 Adrenals, ₹4 payment fee, ₹54.33 left)']),
  });
  chrome();
  eyebrow('FINANCIALS · COSTS');
  title(['Start-up needs are modest, and every', 'hour sold leaves ₹54.33.'], { w: 1680 });
  {
    // start-up
    add({ k: 'rect', name: 'su', x: 120, y: 410, w: 840, h: 272, r: 28, fill: C.surf });
    label('sul', 'START-UP COSTS · ONE TIME', 156, 440, 500, { c: C.cyt });
    add({ k: 'text', name: 'suv', x: 152, y: 486, w: 360, h: 90, t: '≈ ₹75,000', f: 'disp', sz: 64, ls: -0.02, c: C.ink, va: 'm' });
    L.sample('sus', 156, 596, 900);
    rise(['su'], 300, 650, 22); fx('sul', 'fade', 450, 400); fx('suv', 'scale', 550, 700, { from: 0.9 });
    ['Elan zone set-up', 'Branding and print', 'Developer accounts and domain', 'IP filings'].forEach((t, i) => {
      add({ k: 'rect', name: `sc${i}`, x: 540, y: 440 + i * 56, w: 390, h: 44, r: 22, fill: C.white, line: { c: C.line, w: 1.5 }, t, f: 'semi', sz: 18, c: C.ink, align: 'c', va: 'm' });
      fx(`sc${i}`, 'rise', 800 + i * 130, 450, { dy: 12 });
    });
    // monthly running costs
    add({ k: 'rect', name: 'op', x: 120, y: 702, w: 840, h: 288, r: 28, fill: C.surf });
    label('opl', 'MONTHLY RUNNING COSTS', 156, 732, 500, { c: C.cyt });
    L.sample('ops', 156 + Math.ceil(L.tw('MONTHLY RUNNING COSTS', 17, 'bold', 0.14)) + 16, 733, 1800);
    rise(['op'], 1300, 650, 22); fx('opl', 'fade', 1450, 400);
    [['Hosting and tools', '₹2,000'], ['Marketing and content', '₹4,000'], ['Travel', '₹2,000']].forEach(([a, b], i) => {
      const y = 774 + i * 50;
      text(`ol${i}`, a, 156, y, 500, 40, { sz: 21, c: C.body, va: 'm', lh: 1.1 });
      text(`ov${i}`, b, 720, y, 204, 40, { f: 'semi', sz: 21, c: C.ink, align: 'r', va: 'm', lh: 1.1 });
      fx(`ol${i}`, 'fade', 1550 + i * 150, 400); fx(`ov${i}`, 'fade', 1600 + i * 150, 400);
    });
    add({ k: 'line', name: 'opd', x1: 156, y1: 930, x2: 924, y2: 930, c: C.grey2, w: 2 }); fx('opd', 'wipe', 2050, 400, { dir: 'left' });
    text('opt', [{ t: 'About ₹8,000 fixed', f: 'semi', c: C.ink }, { t: ', plus 2% payment fees', c: C.body }], 156, 940, 768, 40, { sz: 22, va: 'm', lh: 1.1 });
    fx('opt', 'fade', 2150, 450);
    // cost sheet: one stacked bar for the ₹200 hour (2.7 px per rupee)
    label('csl', 'EVERY ₹200 HOUR', 1046, 408, 400, { c: C.cyt });
    L.sample('css', 1046 + Math.ceil(L.tw('EVERY ₹200 HOUR', 17, 'bold', 0.14)) + 16, 409, 2700);
    fx('csl', 'fade', 2500, 400);
    const BX = 1230, BW = 190, B0 = 450, K = 2.7;
    const segs = [['venue', 116.67, C.deep], ['adr', 25, C.sky], ['fee', 4, C.faint], ['left', 54.33, CYG]];
    let y = B0;
    const ys = {};
    segs.forEach(([id, v, f], i) => {
      const h = v * K;
      ys[id] = [y, y + h];
      add({ k: 'rect', name: `cb_${id}`, x: BX, y, w: BW, h, r: i === 0 ? 0 : 0, fill: f, line: { c: C.white, w: 2 } });
      fx(`cb_${id}`, 'wipe', 2700 + i * 350, 500, { dir: 'down' });
      y += h;
    });
    const lab = (id, ty, runs, d) => {
      const [a, b] = ys[id], cy = (a + b) / 2;
      add({ k: 'line', name: `cll_${id}`, x1: BX + BW + 8, y1: cy, x2: BX + BW + 40, y2: ty + 20, c: C.grey, w: 2 });
      text(`clt_${id}`, runs, BX + BW + 52, ty, 1800 - (BX + BW + 52), 40, { va: 'm', lh: 1.15 });
      fx(`cll_${id}`, 'fade', d, 300); fx(`clt_${id}`, 'fade', d + 60, 400);
    };
    lab('venue', (ys.venue[0] + ys.venue[1]) / 2 - 20, [{ t: '₹116.67', f: 'semi', sz: 24, c: C.deep }, { t: '  to the venue, upfront', sz: 20, c: C.body }], 3100);
    lab('adr', 752, [{ t: '₹25', f: 'semi', sz: 24, c: C.ink }, { t: '  Adrenals for the customer', sz: 20, c: C.body }], 3450);
    lab('fee', 812, [{ t: '₹4', f: 'semi', sz: 24, c: C.ink }, { t: '  payment fee', sz: 20, c: C.body }], 3800);
    text('clt_left', [{ t: '₹54.33', f: 'disp', sz: 46, c: C.cyt }, { t: '\nleft from every hour', f: 'semi', sz: 20, c: C.ink }], BX + BW + 52, 880, 1800 - (BX + BW + 52), 110, { va: 'm', lh: 1.15 });
    add({ k: 'line', name: 'cll_left', x1: BX + BW + 8, y1: (ys.left[0] + ys.left[1]) / 2, x2: BX + BW + 40, y2: (ys.left[0] + ys.left[1]) / 2, c: C.grey, w: 2 });
    fx('cll_left', 'fade', 4150, 300); fx('clt_left', 'pop', 4200, 500);
    // ₹83.33 kept: bracket on the left of the bar
    const ka = ys.adr[0] + 4, kb = ys.left[1] - 4;
    add({ k: 'line', name: 'kbr', x1: BX - 16, y1: ka, x2: BX - 16, y2: kb, c: C.cyt, w: 2.5 });
    add({ k: 'line', name: 'kbt', x1: BX - 16, y1: ka, x2: BX - 6, y2: ka, c: C.cyt, w: 2.5 });
    add({ k: 'line', name: 'kbb', x1: BX - 16, y1: kb, x2: BX - 6, y2: kb, c: C.cyt, w: 2.5 });
    text('kbl', [{ t: '₹83.33\n', f: 'semi', sz: 22, c: C.cyt }, { t: 'kept', sz: 18, c: C.body }], 1010, (ka + kb) / 2 - 32, 190, 64, { align: 'r', va: 'm', lh: 1.2 });
    ['kbr', 'kbt', 'kbb'].forEach((n) => fx(n, 'fade', 4500, 400)); fx('kbl', 'fade', 4550, 400);
  }

  // =====================================================================
  // 42 · SALES, INCOME, CASH FLOW, BREAK-EVEN
  L.slide({
    hold: 9000,
    notes: notes(`And on that cost base, sales are planned to grow by one pack a month, from 45 hours in January to 225 in May. Revenue grows from ₹9,000 to ₹45,000, and the monthly result moves from a loss of ₹5,555 to a profit of ₹4,225, turning positive in April, once sales pass the monthly break-even of about 147 hours. Cash falls from ₹1,00,000 to ₹25,000 after start-up, is lowest in March and recovers to ₹21,675 by May. Next, how the launch is funded, and what happens if growth is slower or faster.`, 'sales forecast, income and expenses, cash flow, break-even', ['hours sold (45, 90, 135, 180, 225)', 'monthly revenue, cost of hours, spread and result', 'cash (₹1,00,000, ₹25,000 after start-up, then ₹19,445, ₹16,335, ₹15,670, ₹17,450, ₹21,675)', 'monthly break-even about 147 hours']),
  });
  chrome();
  eyebrow('FINANCIALS · CASH FLOW');
  title(['Sales grow to five packs a month, and the', 'business turns cash-positive in month four.'], { w: 1680 });
  {
    const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];
    // hours sold
    label('hsl', 'HOURS SOLD', 122, 408, 300, { c: C.cyt });
    L.sample('hss', 122 + Math.ceil(L.tw('HOURS SOLD', 17, 'bold', 0.14)) + 16, 409, 600);
    fx('hsl', 'fade', 250, 400);
    const HB = 690, HK = 200 / 225, hrs = [45, 90, 135, 180, 225];
    add({ k: 'line', name: 'hbase', x1: 120, y1: HB, x2: 640, y2: HB, c: C.grey2, w: 2 }); fx('hbase', 'wipe', 300, 500, { dir: 'left' });
    const by = HB - 147 * HK;
    add({ k: 'line', name: 'hbe', x1: 124, y1: by, x2: 650, y2: by, c: C.ink, w: 2, dash: 'dash' });
    hrs.forEach((v, i) => {
      const x = 140 + i * 102, h = v * HK;
      add({ k: 'rect', name: `hb${i}`, x, y: HB - h, w: 66, h, r: 10, fill: i >= 3 ? CYG : C.cyl2 });
      text(`hv${i}`, String(v), x - 20, HB - h + 4, 106, 30, { f: 'semi', sz: 18, c: i >= 3 ? C.white : C.ink, align: 'c', va: 'm', lh: 1.1 });
      text(`hm${i}`, M[i], x - 20, HB + 8, 106, 28, { sz: 18, c: C.mute, align: 'c', va: 'm', lh: 1.1 });
      fx(`hb${i}`, 'wipe', 500 + i * 160, 500, { dir: 'up' }); fx(`hv${i}`, 'fade', 750 + i * 160, 350); fx(`hm${i}`, 'fade', 500, 400);
    });
    add({ k: 'line', name: 'hbek', x1: 124, y1: 456, x2: 160, y2: 456, c: C.ink, w: 2, dash: 'dash' });
    text('hbet', 'Monthly break-even ≈ 147 hours', 170, 442, 330, 28, { f: 'semi', sz: 17, c: C.ink, va: 'm', lh: 1.1 });
    fx('hbe', 'wipe', 1400, 500, { dir: 'left' }); fx('hbek', 'fade', 1550, 400); fx('hbet', 'fade', 1550, 400);
    // compact income statement (4 rows × 5 months)
    const TX = 720, VX = (j) => 1000 + j * 160;
    label('isl', 'INCOME STATEMENT · 2027', TX + 2, 408, 500, { c: C.cyt });
    L.sample('iss', TX + 2 + Math.ceil(L.tw('INCOME STATEMENT · 2027', 17, 'bold', 0.14)) + 16, 409, 1700);
    fx('isl', 'fade', 1600, 400);
    M.forEach((m, j) => { text(`ih${j}`, m, VX(j), 446, 150, 32, { f: 'bold', sz: 17, ls: 0.1, c: C.mute, align: 'r', va: 'm', lh: 1.1 }); fx(`ih${j}`, 'fade', 1650, 400); });
    const rows = [['Revenue', ['₹9,000', '₹18,000', '₹27,000', '₹36,000', '₹45,000']], ['Cost of hours', ['₹5,250', '₹10,500', '₹15,750', '₹21,000', '₹26,250']],
      ['Spread', ['₹3,750', '₹7,500', '₹11,250', '₹15,000', '₹18,750']], ['Result, after rewards and running costs', ['−₹5,555', '−₹3,110', '−₹665', '+₹1,780', '+₹4,225']]];
    rows.forEach(([lb, vals], r) => {
      const y = 486 + r * 58, last = r === 3, t0 = 1800 + r * 260;
      add({ k: 'line', name: `il${r}`, x1: TX, y1: y, x2: 1800, y2: y, c: last ? C.grey2 : C.line, w: last ? 2 : 1.5 });
      text(`ir${r}`, lb, TX, y, last ? 270 : 260, 58, { f: last ? 'semi' : 'body', sz: last ? 19 : 20, c: last ? C.ink : C.body, va: 'm', lh: 1.15 });
      fx(`il${r}`, 'wipe', t0 - 80, 400, { dir: 'left' }); fx(`ir${r}`, 'fade', t0, 400);
      vals.forEach((v, j) => {
        const pos = v.startsWith('+');
        text(`iv${r}${j}`, v, VX(j), y, 150, 58, { f: last || r === 2 ? 'semi' : 'body', sz: 21, c: last ? (pos ? C.cyt : C.body) : C.ink, align: 'r', va: 'm', lh: 1.1 });
        fx(`iv${r}${j}`, 'fade', t0 + 60 + j * 60, 350);
      });
    });
    // cash curve
    label('ccl', 'CASH IN HAND', 122, 760, 300, { c: C.cyt });
    L.sample('ccs', 122 + Math.ceil(L.tw('CASH IN HAND', 17, 'bold', 0.14)) + 16, 761, 3200);
    fx('ccl', 'fade', 3000, 400);
    text('cst', [{ t: '₹1,00,000', f: 'semi', sz: 22, c: C.ink }, { t: ' own funds\n', sz: 20, c: C.body }, { t: '₹25,000', f: 'semi', sz: 22, c: C.ink }, { t: ' after start-up costs', sz: 20, c: C.body }], 122, 806, 400, 80, { lh: 1.45 });
    fx('cst', 'fade', 3150, 450);
    const cash = [25000, 19445, 16335, 15670, 17450, 21675], CL = ['Start', ...M];
    const PX = (i) => 600 + i * 220, PY = (v) => 950 - (v - 10000) * 0.008;
    const pts = cash.map((v, i) => [PX(i), PY(v)]);
    const area = `M0 ${(950 - pts[0][1]) * -1 + 160} ` + pts.map(([x, y2]) => `L${x - PX(0)} ${y2 - 790}`).join(' ') + ` L${PX(5) - PX(0)} 160 L0 160 Z`;
    add({ k: 'path', name: 'carea', x: PX(0), y: 790, w: PX(5) - PX(0), h: 160, geom: 'custom', vb: [PX(5) - PX(0), 160], paths: [{ d: area }], fill: { lin: 90, stops: [[0, C.cyl], [1, 'FFFFFF']] }, line: null });
    fx('carea', 'wipe', 3300, 1400, { dir: 'left' });
    add({ k: 'line', name: 'cbase', x1: PX(0) - 20, y1: 950, x2: PX(5) + 20, y2: 950, c: C.grey2, w: 2 }); fx('cbase', 'wipe', 3200, 500, { dir: 'left' });
    for (let i = 0; i < 5; i++) { add({ k: 'line', name: `cs${i}`, x1: pts[i][0], y1: pts[i][1], x2: pts[i + 1][0], y2: pts[i + 1][1], c: C.cy, w: 4 }); fx(`cs${i}`, 'wipe', 3300 + i * 280, 300, { dir: 'left' }); }
    const fmt = (v) => '₹' + v.toLocaleString('en-IN');
    cash.forEach((v, i) => {
      const [x, y2] = pts[i], apr = i === 4;
      add({ k: 'oval', name: `cp${i}`, x: x - (apr ? 10 : 7), y: y2 - (apr ? 10 : 7), w: apr ? 20 : 14, h: apr ? 20 : 14, fill: apr ? CYG : C.white, line: apr ? { c: C.white, w: 3 } : { c: C.cy, w: 3 }, sh: apr ? 'glow' : undefined });
      text(`cv${i}`, fmt(v), x - 80, y2 - 40, 160, 28, { f: 'semi', sz: 18, c: C.ink, align: 'c', va: 'm', lh: 1.1 });
      text(`cm${i}`, CL[i], x - 60, 958, 120, 28, { sz: 18, c: C.mute, align: 'c', va: 'm', lh: 1.1 });
      fx(`cp${i}`, 'pop', 3300 + i * 280, 350); fx(`cv${i}`, 'fade', 3380 + i * 280, 350); fx(`cm${i}`, 'fade', 3200, 400);
    });
    pill('cbe', 'BREAK-EVEN MONTH', pts[4][0] - 96, pts[4][1] - 86, 192, 30, 'solid'); fx('cbe', 'pop', 4900, 450);
  }

  // =====================================================================
  // 43 · SCENARIOS AND SOURCES OF FUNDS
  L.slide({
    hold: 8800,
    notes: notes(`But the plan has to hold whether growth is slower or faster. From January to May 2027, the pessimistic case gives about 580 users and 106 bookings, the realistic case about 1,650 and 570, and the optimistic case about 4,050 and 1,990, and the three checkpoints on the slide tell us early which case we are in. Own funds launch the business, then the IITH incubator, seed grants and pitch competitions, and angels once retention data is in. Next, the proof of concept, starting with how the system is organised.`, 'scenario analysis, sources of funds'),
  });
  chrome();
  eyebrow('FINANCIALS · FUNDING');
  title(['Own funds launch the business; the', 'incubator and grants scale it.'], { w: 1680 });
  {
    label('scl', 'SCENARIOS · JANUARY TO MAY 2027', 122, 408, 600, { c: C.cyt }); fx('scl', 'fade', 250, 400);
    const SX = (j) => 380 + j * 190, SW = 178;
    add({ k: 'rect', name: 'shl', x: SX(1) - 6, y: 444, w: SW + 12, h: 212, r: 22, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'card' }); fx('shl', 'rise', 1300, 600, { dy: 18 });
    [['Pessimistic', 'grey'], ['Realistic', 'solid'], ['Optimistic', 'grey']].forEach(([t, s], j) => {
      text(`sh${j}`, t, SX(j), 456, SW, 40, { f: 'semi', sz: 20, c: j === 1 ? C.cyt : C.ink, align: 'c', va: 'm', lh: 1.1 }); fx(`sh${j}`, 'fade', 350 + j * 100, 400);
    });
    [['Users', ['≈ 580', '≈ 1,650', '≈ 4,050']], ['Bookings', ['≈ 106', '≈ 570', '≈ 1,990']]].forEach(([lb, v], r) => {
      const y = 504 + r * 72;
      add({ k: 'line', name: `sl${r}`, x1: 120, y1: y, x2: SX(2) + SW, y2: y, c: C.line, w: 1.5 }); fx(`sl${r}`, 'wipe', 550 + r * 300, 400, { dir: 'left' });
      text(`sr${r}`, lb, 120, y, 240, 72, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.1 }); fx(`sr${r}`, 'fade', 600 + r * 300, 400);
      v.forEach((t, j) => { text(`sv${r}${j}`, t, SX(j), y, SW, 72, { f: j === 1 ? 'disp' : 'semi', sz: j === 1 ? 32 : 26, c: j === 1 ? C.ink : C.body, align: 'c', va: 'm', lh: 1.1 }); fx(`sv${r}${j}`, 'fade', 680 + r * 300 + j * 90, 400); });
    });
    label('ckl', 'CHECKPOINTS', 122, 700, 300, { c: C.cyt }); fx('ckl', 'fade', 1600, 400);
    [['calendar-check', 'Fest sign-ups by 10 January'], ['hourglass', 'First 27 hours of a pack sold by end of February'], ['repeat', '10%+ monthly repeat bookings in March–April']].forEach(([ic, t], i) => {
      const y = 740 + i * 82;
      badge(`ck${i}`, ic, 120, y + 6, 52, 'tint');
      maxLines(`ckt${i}`, t, 21, 'semi', 640, 1);
      text(`ckt${i}`, t, 192, y, 700, 64, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.2 });
      [`ck${i}`, `ck${i}_i`].forEach((n) => fx(n, 'pop', 1700 + i * 200, 400)); fx(`ckt${i}`, 'fade', 1760 + i * 200, 450);
    });
    // funding staircase (bottom step first)
    label('fsl', 'FUNDING STAIRCASE', 1022, 408, 400, { c: C.cyt }); fx('fsl', 'fade', 2300, 400);
    const steps = [['piggy-bank', 'Own funds', 'About ₹1 lakh now, about ₹5 lakh in year one'], ['landmark', 'IITH incubator (iTIC)', 'Incubation and company registration'],
      ['award', 'Seed grants and pitch competitions', 'Through an incubator, e.g. the Startup India Seed Fund Scheme'], ['trending-up', 'Angel investors', 'Once retention data is in']];
    steps.forEach(([ic, h, d], i) => {
      const x = 1020 + i * 80, y = 870 - i * 132, w = 780 - i * 80 + 0, id = `fs${i}`, now = i === 0;
      add({ k: 'rect', name: id, x, y, w: 1800 - x, h: 120, r: 22, fill: now ? INKG : C.white, line: now ? null : { c: C.line, w: 1.5 }, sh: now ? 'card' : 'soft' });
      badge(id + 'b', ic, x + 22, y + 32, 56, now ? 'solid' : 'tint');
      text(id + 'h', h, x + 96, y + 18, 1800 - x - 120, 34, { f: 'semi', sz: 22, c: now ? C.white : C.ink, va: 'm', lh: 1.15 });
      maxLines(id + 'd', d, 18, 'body', 1800 - x - 124, 2);
      text(id + 'd', d, x + 96, y + 54, 1800 - x - 120, 56, { sz: 18, c: now ? C.faint : C.body, lh: 1.3 });
      rise([id], 2400 + i * 330, 650, 22); [id + 'b', id + 'b_i'].forEach((n) => fx(n, 'pop', 2520 + i * 330, 400)); fx(id + 'h', 'fade', 2560 + i * 330, 400); fx(id + 'd', 'fade', 2620 + i * 330, 400);
      void w;
    });
    pill('fsn', 'NOW', 1800 - 96, 870 + 18, 72, 28, 'solid'); fx('fsn', 'pop', 2700, 400);
  }

  // =====================================================================
  // 44 · INFORMATION ARCHITECTURE (first slide of Proof of concept; reference big-number row)
  L.slide({
    hold: 8200,
    notes: notes(`The financials showed a modest start that turns cash-positive in the first months, so the proof of concept begins with the system itself. It is one system with two user types: customers use one app, and venues use one console with three admin levels. The HANGOUT team is the master admin across all venues, venue owners or managers have the same powers for their own venue only, and staff get the roles and features their manager sets. Next, the customer app.`, 'information architecture'),
  });
  {
    const nums = [['1', 'system connects customers and venues'], ['2', 'user types: customers and venue admins'], ['3', 'admin levels in the venue console']];
    nums.forEach(([n], i) => L.odometer(`o${i}`, n, 120 + i * 576, 404, 150, { d: 300 + i * 250, dur: 1500 }));
    chrome();
    eyebrow('PROOF OF CONCEPT · SYSTEM');
    title(['One system serves two user types', 'with three admin levels.'], { w: 1680 });
    nums.forEach(([, l], i) => {
      const x = 120 + i * 576;
      add({ k: 'rect', name: `ou${i}`, x: x + 4, y: 604, w: 64, h: 6, r: 3, fill: i === 0 ? C.cy : i === 1 ? C.cy : C.deep });
      text(`ol${i}`, l, x + 4, 624, 470, 70, { sz: 22, lh: 1.38 });
      fx(`ou${i}`, 'wipe', 1200 + i * 220, 500, { dir: 'left' }); fx(`ol${i}`, 'fade', 1300 + i * 220, 500);
    });
    // the tree: customer app | venue console → three levels
    add({ k: 'rect', name: 'ia1', x: 120, y: 730, w: 460, h: 260, r: 24, fill: C.cyl });
    badge('ia1b', 'smartphone', 148, 758, 56, 'solid');
    text('ia1t', [{ t: 'Customer app\n', f: 'semi', sz: 24, c: C.ink }, { t: 'One app for discovery, planning, booking and rewards', sz: 19, c: C.body }], 148, 830, 400, 140, { lh: 1.4 });
    rise(['ia1'], 2000, 650, 22); ['ia1b', 'ia1b_i'].forEach((n) => fx(n, 'pop', 2150, 400)); fx('ia1t', 'fade', 2200, 450);
    add({ k: 'rect', name: 'ia2', x: 620, y: 730, w: 1180, h: 260, r: 24, fill: C.surf });
    badge('ia2b', 'monitor-smartphone', 648, 758, 56, 'deep');
    text('ia2t', 'Venue console', 720, 758, 600, 56, { f: 'semi', sz: 24, c: C.ink, va: 'm', lh: 1.2 });
    rise(['ia2'], 2500, 650, 22); ['ia2b', 'ia2b_i'].forEach((n) => fx(n, 'pop', 2650, 400)); fx('ia2t', 'fade', 2700, 400);
    const lv = [['shield-check', 'Master admin', 'The HANGOUT team, across all venues'], ['store', 'Venue owner or manager', 'Same powers, for their own venue only'], ['user-cog', 'Staff', 'Roles and features set by the manager']];
    lv.forEach(([ic, h, d], i) => {
      const x = 648 + i * 382, id = `lv${i}`;
      add({ k: 'rect', name: id, x, y: 836, w: 352, h: 130, r: 20, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      add({ k: 'icon', name: id + 'i', x: x + 22, y: 858, s: 26, icon: ic, c: C.deep, sw: 2.2 });
      text(id + 'h', h, x + 60, 852, 280, 34, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.15 });
      maxLines(id + 'd', d, 18, 'body', 300, 2);
      text(id + 'd', d, x + 22, 892, 310, 60, { sz: 18, lh: 1.3 });
      rise([id], 2900 + i * 300, 600, 18); fx(id + 'i', 'pop', 3000 + i * 300, 400); fx(id + 'h', 'fade', 3020 + i * 300, 400); fx(id + 'd', 'fade', 3080 + i * 300, 400);
      if (i < 2) { head(`lva${i}`, x + 352 + 22, 901, 0, 12, C.grey, 3200 + i * 300); }
    });
  }

  // =====================================================================
  // 45 · CUSTOMER APP PROOF OF CONCEPT (reference phone-mockup slide)
  L.slide({
    hold: 8000,
    notes: notes(`And the customer side of that system can already be tried. Forty customer wireframes are done, with the full set due by 10 December, covering discovery with live crowd levels, planning and deciding with friends, and booking below the walk-in price with Adrenals for the ride and food. The QR code opens the clickable prototype, so you can scan it now and follow one outing from search to booking while I speak. Next, the console that venues use.`, 'proof of concept (customer)'),
  });
  chrome();
  eyebrow('PROOF OF CONCEPT · CUSTOMER APP');
  title(['The customer app can be tried', 'today: scan to watch the demo.']);
  {
    const ph = L.phone(1416, 190, {}, { k: 0.92 });
    L.phoneIn(ph, 200, 60);
    add({ k: 'text', name: 'big', x: 116, y: 436, w: 860, h: 150, t: [{ t: '40', sz: 150 }, { t: ' screens', sz: 54, f: 'semi', c: C.body }], f: 'disp', sz: 150, ls: -0.03, c: C.ink, va: 'b' });
    fx('big', 'scale', 300, 800, { from: 0.92 });
    text('bigc', 'customer wireframes done; the full set by 10 December', 124, 596, 840, 36, { sz: 23 });
    fx('bigc', 'fade', 600, 500);
    featRow('f0', 'compass', 'Find and check live', 'Every venue nearby, with the crowd level before leaving', 120, 676, 820, 1000);
    featRow('f1', 'users', 'Plan and decide together', 'Invite friends, vote on the plan and split the cost', 120, 780, 820, 1300);
    featRow('f2', 'flask-round', 'Book and earn', 'Below the walk-in price, with Adrenals for the ride and food', 120, 884, 820, 1600);
    L.qr('demo', { size: 'large', x: 990, y: 480, d: 2100 });
    text('qrh', 'Opens the clickable prototype', 970, 846, 360, 28, { sz: 17, c: C.mute, align: 'c', va: 'm', lh: 1.1 });
    fx('qrh', 'fade', 2300, 400);
  }

  // =====================================================================
  // 46 · VENUE CONSOLE PROOF OF CONCEPT (reference partner-app grid)
  L.slide({
    hold: 8000,
    notes: notes(`And venues get the same proof on their side, because the console runs from a phone. Owners see every booking, scan passes at the counter, replace the notebook queue with a live one, post weekday offers, see insights for their own venue only and set what each staff member can do. A phone at the counter is enough to run all of this, and the corner QR code opens the same demo. Next, the venues that have agreed to join.`, 'proof of concept (venue)'),
  });
  chrome();
  eyebrow('PROOF OF CONCEPT · VENUE CONSOLE');
  title(['Venues run bookings, check-in and', 'queues from a phone.']);
  {
    const ph = L.phone(1262, 250, {}, { k: 0.85 });
    L.phoneIn(ph, 200, 60);
    [['calendar-check', 'Bookings', 'Every booking in one list, confirmed in a tap'], ['scan-line', 'QR check-in', 'Scan the customer’s pass at the counter'],
     ['list-ordered', 'Live queue', 'A digital queue in place of the notebook'], ['tag', 'Weekday offers', 'Fill quiet weekday hours with offers'],
     ['chart-no-axes-combined', 'Venue-only insights', 'Data for their own venue, never anyone else’s'], ['user-cog', 'Staff roles', 'The manager sets what each staff member can do']].forEach(([ic, h, d], i) => {
      const c = i % 2, r = Math.floor(i / 2), x = 120 + c * 506, y = 410 + r * 198, id = `m${i}`;
      add({ k: 'rect', name: id, x, y, w: 486, h: 182, r: 22, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(id + 'b', ic, x + 24, y + 26, 60, i === 1 ? 'deep' : 'deept');
      text(id + 'h', h, x + 104, y + 28, 360, 36, { f: 'semi', sz: 24, c: C.ink, va: 'm', lh: 1.2 });
      maxLines(id + 'd', d, 19, 'body', 352, 2);
      text(id + 'd', d, x + 104, y + 70, 360, 60, { sz: 19, lh: 1.35 });
      [id, id + 'b', id + 'b_i', id + 'h', id + 'd'].forEach((n) => fx(n, 'rise', 400 + i * 120, 650, { dy: 24 }));
    });
    L.qr('demo', { d: 1800 });
  }

  // =====================================================================
  // 47 · FIRST VENUES (supply-side validation)
  L.slide({
    hold: 8200,
    notes: notes(`And the supply side is already forming. Four venues have agreed to join: Bounsee in Sangareddy, the Hotel The Palace arcade zone in Rudraram, and 4M Game Zone in Patancheru and in Sangareddy, with two box-cricket venues in the pipeline and a target of 10 or more by May. The QR code opens the profiles of every venue we interviewed, using public or owner-approved data only. Next, how the game look will be protected before it is shown.`, 'supply-side validation'),
  });
  chrome();
  eyebrow('PROOF OF CONCEPT · FIRST VENUES');
  title(['Four venues have agreed to join; scan to', 'see every venue we interviewed.'], { w: 1680 });
  {
    const V = [['Bounsee', 'Activity venue', 'Sangareddy'], ['Hotel The Palace', 'Arcade zone', 'Rudraram'], ['4M Game Zone', 'Game zone', 'Patancheru'], ['4M Game Zone', 'Game zone', 'Sangareddy']];
    V.forEach(([n, t, a], i) => {
      const c = i % 2, r = Math.floor(i / 2), x = 120 + c * 610, y = 410 + r * 164, id = `vc${i}`;
      add({ k: 'rect', name: id, x, y, w: 590, h: 148, r: 24, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(id + 'b', 'store', x + 26, y + 30, 56, 'deep');
      maxLines(id + 'n', n, 24, 'semi', 330, 1);
      text(id + 'n', n, x + 104, y + 28, 340, 36, { f: 'semi', sz: 24, c: C.ink, va: 'm', lh: 1.15 });
      text(id + 'm', [{ t: t, c: C.body }, { t: '  ·  ', c: C.faint }, { t: a, c: C.body }], x + 104, y + 70, 340, 32, { sz: 20, va: 'm', lh: 1.1 });
      pill(id + 'p', 'AGREED', x + 590 - 128, y + 28, 104, 30, 'deep');
      rise([id], 300 + i * 220, 650, 22); [id + 'b', id + 'b_i'].forEach((m) => fx(m, 'pop', 420 + i * 220, 400)); fx(id + 'n', 'fade', 460 + i * 220, 400); fx(id + 'm', 'fade', 500 + i * 220, 400); fx(id + 'p', 'pop', 600 + i * 220, 400);
    });
    // pipeline and target
    label('ppl', 'PIPELINE', 122, 752, 300, { c: C.deep }); fx('ppl', 'fade', 1400, 400);
    [0, 1].forEach((i) => {
      const x = 120 + i * 300;
      add({ k: 'rect', name: `pp${i}`, x, y: 790, w: 284, h: 64, r: 20, fill: C.white, line: { c: C.deep, w: 1.5, dash: 'dash' }, t: 'Box-cricket venue', f: 'semi', sz: 19, c: C.deep, align: 'c', va: 'm' });
      fx(`pp${i}`, 'rise', 1500 + i * 150, 500, { dy: 14 });
    });
    label('tgl', 'TARGET BY MAY 2027', 722, 752, 400, { c: C.deep }); fx('tgl', 'fade', 1800, 400);
    for (let i = 0; i < 10; i++) {
      const x = 722 + i * 58, st = i < 4 ? 'agreed' : i < 6 ? 'pipe' : 'open';
      add({ k: 'oval', name: `td${i}`, x, y: 796, w: 46, h: 46, fill: st === 'agreed' ? C.deep : C.white, line: st === 'agreed' ? null : { c: st === 'pipe' ? C.deep : C.grey, w: 2, dash: st === 'pipe' ? 'dash' : undefined } });
      fx(`td${i}`, 'pop', 1900 + i * 70, 350);
    }
    text('tgt', [{ t: '10+', f: 'disp', sz: 40, c: C.deep }, { t: '  venues', f: 'semi', sz: 22, c: C.ink }], 1306, 790, 160, 56, { va: 'm', lh: 1.1 });
    fx('tgt', 'fade', 2700, 400);
    [['Agreed', { fill: C.deep }], ['Pipeline', { fill: C.white, line: { c: C.deep, w: 2, dash: 'dash' } }], ['To sign', { fill: C.white, line: { c: C.grey, w: 2 } }]].forEach(([t, st], i) => {
      const x = 722 + i * 170;
      add(Object.assign({ k: 'oval', name: `tk${i}`, x, y: 868, w: 18, h: 18 }, st));
      text(`tkt${i}`, t, x + 28, 862, 130, 30, { sz: 18, c: C.body, va: 'm', lh: 1.1 });
      fx(`tk${i}`, 'fade', 2800, 400); fx(`tkt${i}`, 'fade', 2800, 400);
    });
    L.qr('venues', { size: 'large', x: 1480, y: 470, d: 3100 });
    text('qrh', 'Public or owner-approved data only', 1480, 840, 320, 28, { sz: 17, c: C.mute, align: 'c', va: 'm', lh: 1.1 });
    fx('qrh', 'fade', 3300, 400);
  }

  // =====================================================================
  // 48 · IP STRATEGY
  L.slide({
    hold: 8600,
    notes: notes(`But before the game look is shown publicly, it will be protected. Trade secrets cover the logic now, starting with a disclosure to the IITH IP cell; then come the logo trademark by 24 December, registered designs for the screens by 29 January and 5 March, copyright for the game art and app code, and, if the IP cell agrees, an optional provisional patent on sensorless crowd and wait estimation by 12 February. Since the NEC ruling, app screens can be registered as designs in India. Next, the road ahead for Stage 2.`, 'IP strategy'),
  });
  chrome();
  eyebrow('WAY AHEAD · IP PLAN');
  title(['The game look will be protected', 'before it is shown.']);
  {
    const cols = [['NOW', [['lock', 'Trade secrets', 'Kept confidential from day one'], ['file-text', 'Disclosure to the\nIITH IP cell', 'The first step']]],
      ['BY 24 DECEMBER', [['badge-check', 'Logo trademark', 'Classes 9, 41 and 42']]],
      ['BY 29 JANUARY', [['layout-grid', 'Registered designs,\nbatch 1', '8 screens']]],
      ['FEBRUARY', [['lightbulb', 'Provisional patent,\noptional', 'Sensorless crowd and wait estimation, by 12 February'], ['palette', 'Copyright', 'Game art']]],
      ['MARCH', [['layout-grid', 'Registered designs,\nbatch 2', 'About 6 screens, by 5 March'], ['code', 'Copyright', 'App code']]]];
    const CX = (i) => 120 + i * 340, CWd = 320, TY = 440;
    add({ k: 'line', name: 'tl', x1: 140, y1: TY, x2: 1780, y2: TY, c: C.cyl2, w: 4 }); fx('tl', 'wipe', 250, 1200, { dir: 'left' });
    cols.forEach(([lb, items], i) => {
      const x = CX(i), t0 = 400 + i * 380;
      add({ k: 'oval', name: `tn${i}`, x: x + 8, y: TY - 12, w: 24, h: 24, fill: i === 0 ? CYG : C.white, line: i === 0 ? null : { c: C.cy, w: 3 }, sh: i === 0 ? 'glow' : undefined });
      label(`tlb${i}`, lb, x + 2, TY + 24, CWd, { c: i === 0 ? C.cyt : C.ink });
      fx(`tn${i}`, 'pop', t0, 400); fx(`tlb${i}`, 'fade', t0 + 60, 400);
      items.forEach(([ic, h, d], j) => {
        const y = 506 + j * 216, id = `ti${i}${j}`;
        add({ k: 'rect', name: id, x, y, w: CWd, h: 200, r: 22, fill: i === 0 ? C.cyl : C.surf });
        add({ k: 'icon', name: id + 'i', x: x + 22, y: y + 24, s: 28, icon: ic, c: C.cyd, sw: 2.2 });
        maxLines(id + 'h', h, 23, 'semi', 276, 2);
        text(id + 'h', h, x + 22, y + 66, 284, 62, { f: 'semi', sz: 23, c: C.ink, lh: 1.25 });
        maxLines(id + 'd', d, 19, 'body', 276, 2);
        text(id + 'd', d, x + 22, y + 134, 284, 56, { sz: 19, lh: 1.3 });
        rise([id], t0 + 120 + j * 160, 600, 18); fx(id + 'i', 'pop', t0 + 220 + j * 160, 400); fx(id + 'h', 'fade', t0 + 240 + j * 160, 400); fx(id + 'd', 'fade', t0 + 300 + j * 160, 400);
      });
    });
    add({ k: 'rect', name: 'nec', x: 120 + 340, y: 722, w: 2 * 340 - 20, h: 200, r: 22, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
    add({ k: 'icon', name: 'neci', x: 482, y: 748, s: 28, icon: 'scale', c: C.cyd, sw: 2.2 });
    text('nect', [{ t: 'NEC ruling · Calcutta High Court · 9 March 2026\n', f: 'bold', sz: 16, ls: 0.1, c: C.mute }, { t: 'App screens are registrable as designs in India', f: 'semi', sz: 24, c: C.ink }], 482, 796, 610, 100, { lh: 1.45 });
    rise(['nec'], 2500, 600, 18); fx('neci', 'pop', 2650, 400); fx('nect', 'fade', 2700, 450);
  }

  // =====================================================================
  // 49 · ROADMAP (Stage 2 bridge)
  L.slide({
    hold: 8400,
    notes: notes(`Therefore Stage 2 is already planned. It starts in January with the live test at the Elan & nVision zone, including a team competition on 7 January with the simple app live, followed by the Ride + Play pitch in late January or early February. The full app with levels, missions and XP and the documentary on India's arcade culture follow in March, the design case study in April, and in May the venue target and incorporation through the IITH incubator. To close, here is what Stage 1 has shown.`, 'future plan, Stage 2 bridge'),
  });
  chrome();
  eyebrow('WAY AHEAD · ROADMAP');
  title(['Stage 2 starts with a live test', 'in January.']);
  {
    const cols = [['JANUARY', [['flag', 'Live test at the\nElan & nVision zone', 'Team competition on 7 January; simple app live']]],
      ['FEBRUARY', [['car', 'Ride + Play pitch', 'Late January or early February']]],
      ['MARCH', [['smartphone', 'Full app', 'Levels, missions and XP'], ['clapperboard', 'Documentary', 'On India’s arcade culture, released end of March']]],
      ['APRIL', [['book-open', 'Design case study', 'How the app was designed']]],
      ['MAY', [['store', 'Venue target reached', 'More venues live on HANGOUT'], ['building-2', 'Incorporation', 'Through the IITH incubator']]]];
    const CX = (i) => 120 + i * 340, CWd = 320, TY = 440;
    add({ k: 'line', name: 'rl', x1: 140, y1: TY, x2: 1780, y2: TY, c: C.cyl2, w: 4 }); fx('rl', 'wipe', 250, 1200, { dir: 'left' });
    cols.forEach(([lb, items], i) => {
      const x = CX(i), t0 = 400 + i * 380;
      add({ k: 'oval', name: `rn${i}`, x: x + 8, y: TY - 12, w: 24, h: 24, fill: i === 0 ? CYG : C.white, line: i === 0 ? null : { c: C.cy, w: 3 }, sh: i === 0 ? 'glow' : undefined });
      label(`rlb${i}`, lb, x + 2, TY + 24, CWd, { c: i === 0 ? C.cyt : C.ink });
      fx(`rn${i}`, 'pop', t0, 400); fx(`rlb${i}`, 'fade', t0 + 60, 400);
      items.forEach(([ic, h, d], j) => {
        const y = 506 + j * 216, id = `ri${i}${j}`, first = i === 0;
        add({ k: 'rect', name: id, x, y, w: CWd, h: 200, r: 22, fill: first ? INKG : C.surf, sh: first ? 'card' : undefined });
        add({ k: 'icon', name: id + 'i', x: x + 22, y: y + 24, s: 28, icon: ic, c: first ? C.sky : C.cyd, sw: 2.2 });
        maxLines(id + 'h', h, 23, 'semi', 276, 2);
        text(id + 'h', h, x + 22, y + 66, 284, 62, { f: 'semi', sz: 23, c: first ? C.white : C.ink, lh: 1.25 });
        maxLines(id + 'd', d, 19, 'body', 276, 2);
        text(id + 'd', d, x + 22, y + 134, 284, 56, { sz: 19, c: first ? C.faint : C.body, lh: 1.3 });
        rise([id], t0 + 120 + j * 160, 600, 18); fx(id + 'i', 'pop', t0 + 220 + j * 160, 400); fx(id + 'h', 'fade', t0 + 240 + j * 160, 400); fx(id + 'd', 'fade', t0 + 300 + j * 160, 400);
      });
    });
  }

  // =====================================================================
  // 50 · CLOSING (reference closing with the city map)
  L.slide({
    transition: { type: 'fade', dur: 1000 }, hold: 9000,
    notes: notes(`To close: the problem section showed friend groups staying home while venues sit empty on weekdays, design thinking traced it to the effort around the outing, and the market section chose students and young professionals in friend groups. The value proposition puts the whole outing in one app, the urgent hypotheses are confirmed, the strategy and financials show a model owners accept that turns cash-positive, and the proof of concept is in place. The two QR codes open the app demo and the venue profiles. Thank you; I welcome your questions.`, 'conclusion'),
  });
  L.video('vid_cover2', 'coverloop', 960, 0, 960, 1080, 'The opening scene returns: friends converge on a pin surrounded by nearby activities.');
  fx('vid_cover2', 'play', 300);
  {
    add({ k: 'text', name: 'eyebrow', x: 122, y: 92, w: 800, h: 32, t: 'CLOSING · WHAT STAGE 1 SHOWS', f: 'bold', sz: 19, ls: 0.14, c: C.cyt, va: 'm' });
    fx('eyebrow', 'fade', 250, 500);
    const tl = ['Stage 1 shows a real problem,', 'a validated concept and', 'a working plan.'];
    tl.forEach((ln) => { const lw = L.tw(ln, 54, 'disp', -0.025); if (lw > 800) L.warn.push(`slide 50: title line too wide (${Math.round(lw)}): ${ln}`); });
    add({ k: 'text', name: 'title', x: 118, y: 128, w: 820, h: 196, t: tl.join('\n'), f: 'disp', sz: 54, ls: -0.025, lh: 1.08, c: C.ink });
    fx('title', 'rise', 350, 800, { dy: 30 });
    const S = [['PROBLEM', 'Friend groups stay home; venues sit empty on weekdays'], ['HYPOTHESES', 'Every urgent hypothesis is confirmed; the rest are in testing'],
      ['DESIGN THINKING', 'The root cause is the effort around the outing'], ['STRATEGY', 'Resale with no commission fits owners and the environment'],
      ['MARKET', 'Students and young professionals in friend groups come first'], ['FINANCIALS', 'Modest start-up costs, and the business turns cash-positive'],
      ['VALUE PROPOSITION', 'The whole outing in one app, with venues paid upfront'], ['PROOF OF CONCEPT', 'Wireframes, agreed venues and an IP plan are in place']];
    S.forEach(([lb, t], i) => {
      const c = i % 2, r = Math.floor(i / 2), x = 120 + c * 410, y = 352 + r * 88, id = `cs${i}`;
      label(id + 'l', lb, x + 2, y, 380, { c: C.cyt, sz: 15 });
      maxLines(id + 't', t, 19, 'semi', 372, 2);
      text(id + 't', t, x, y + 26, 380, 54, { f: 'semi', sz: 19, c: C.ink, lh: 1.25 });
      const d = 900 + (c * 4 + r) * 160;
      fx(id + 'l', 'fade', d, 400); fx(id + 't', 'rise', d + 40, 500, { dy: 12 });
    });
    add({ k: 'rect', name: 'rule', x: 122, y: 714, w: 776, h: 2, fill: C.line }); fx('rule', 'wipe', 2300, 600, { dir: 'left' });
    L.qr('demo', { x: 120, y: 748, d: 2500 });
    L.qr('venues', { x: 334, y: 748, d: 2650 });
    add({ k: 'text', name: '!!logo', x: 556, y: 738, w: 360, h: 76, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 62, ls: -0.03, c: C.ink, va: 'm' });
    text('tagline', 'Step out, together.', 560, 816, 360, 44, { f: 'semi', sz: 30, c: C.ink, ls: -0.01, va: 'm', lh: 1.1 });
    text('who', [{ t: 'Sai Teja Bhukya\n', f: 'semi', sz: 21, c: C.ink }, { t: 'em25mtech11005@iith.ac.in', sz: 19, c: C.body }], 560, 880, 360, 70, { lh: 1.4 });
    fx('!!logo', 'rise', 2800, 800, { dy: 20 }); fx('tagline', 'rise', 3000, 700, { dy: 16 }); fx('who', 'rise', 3150, 700, { dy: 16 });
  }
};
