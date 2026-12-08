// Batch 4 · slides 39–55: value capture, competencies, financials, proof of concept, the plan ahead, closing.
'use strict';
const path = require('path');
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
    notes: notes(`But the plan has to hold whether growth is slower or faster. From January to May 2027, the pessimistic case gives about 580 users and 106 bookings, the realistic case about 1,650 and 570, and the optimistic case about 4,050 and 1,990, and the three checkpoints on the slide tell us early which case we are in. Own funds launch the business, followed by the IITH incubator, seed grants and strategic investors, which the plan ahead covers in detail. Next, the proof of concept, starting with how the system is organised.`, 'scenario analysis, sources of funds'),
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
    [['calendar-check', 'Sign-ups by the end of the fest'], ['hourglass', 'First 27 hours of a pack sold by end of February'], ['repeat', '10%+ monthly repeat bookings in March–April']].forEach(([ic, t], i) => {
      const y = 740 + i * 82;
      badge(`ck${i}`, ic, 120, y + 6, 52, 'tint');
      maxLines(`ckt${i}`, t, 21, 'semi', 640, 1);
      text(`ckt${i}`, t, 192, y, 700, 64, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.2 });
      [`ck${i}`, `ck${i}_i`].forEach((n) => fx(n, 'pop', 1700 + i * 200, 400)); fx(`ckt${i}`, 'fade', 1760 + i * 200, 450);
    });
    // funding staircase (bottom step first)
    label('fsl', 'FUNDING STAIRCASE', 1022, 408, 400, { c: C.cyt }); fx('fsl', 'fade', 2300, 400);
    const steps = [['piggy-bank', 'Own funds'], ['landmark', 'The IITH incubator (slide 51)'], ['award', 'Seed grants'], ['trending-up', 'Strategic investors (slide 52)']];
    steps.forEach(([ic, h], i) => {
      const x = 1020 + i * 80, y = 870 - i * 132, id = `fs${i}`, now = i === 0;
      add({ k: 'rect', name: id, x, y, w: 1800 - x, h: 120, r: 22, fill: now ? INKG : C.white, line: now ? null : { c: C.line, w: 1.5 }, sh: now ? 'card' : 'soft' });
      badge(id + 'b', ic, x + 22, y + 32, 56, now ? 'solid' : 'tint');
      maxLines(id + 'h', h, 24, 'semi', 1800 - x - 130, 1);
      text(id + 'h', h, x + 96, y, 1800 - x - 120, 120, { f: 'semi', sz: 24, c: now ? C.white : C.ink, va: 'm', lh: 1.15 });
      rise([id], 2400 + i * 330, 650, 22); [id + 'b', id + 'b_i'].forEach((n) => fx(n, 'pop', 2520 + i * 330, 400)); fx(id + 'h', 'fade', 2560 + i * 330, 400);
    });
    pill('fsn', 'NOW', 1800 - 96, 870 + 46, 72, 28, 'solid'); fx('fsn', 'pop', 2700, 400);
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
  // 45 · CUSTOMER APP PROOF OF CONCEPT (reference phone-mockup slide, with the user's own wireframes)
  L.slide({
    hold: 8000,
    notes: notes(`And the customer side of that system can already be tried. Ninety-seven customer wireframe screens are done and linked as a clickable prototype, covering discovery with live crowd levels, planning and voting with friends, and booking below the walk-in price with Adrenals for the ride and food. The QR code opens the prototype, so you can scan it now and follow one outing from search to booking while I speak. Next, the console that venues use.`, 'proof of concept (customer)'),
  });
  chrome();
  eyebrow('PROOF OF CONCEPT · CUSTOMER APP');
  title(['The customer app can be tried', 'today: scan to watch the demo.']);
  {
    const SCR = (p) => path.join(__dirname, 'screens', `wf-${p}.png`);
    const k = 0.58, PW = 414 * k, PH = 868 * k;
    [[19, 'Find and check live', 'Live crowd level before leaving', 'Wireframe: a venue page with photos, how busy it is now, and activities'],
     [29, 'Plan and decide together', 'Vote on the plan, split the cost', 'Wireframe: friends vote between three venue options and chat'],
     [38, 'Book and earn', 'Below walk-in, earn Adrenals', 'Wireframe: step 1 of booking, choosing the activity, date, time and group']].forEach(([p, h, d, alt], i) => {
      const x = 946 + i * 300, y = 392, t0 = 300 + i * 260;
      const ph = L.phone(x, y, { src: SCR(p), alt }, { k, p: i === 1 ? '!!ph' : `ph45_${i}` });
      L.phoneIn(ph, t0, 60);
      text(`pc${i}h`, h, x + PW / 2 - 148, y + PH + 16, 296, 32, { f: 'semi', sz: 22, c: C.ink, align: 'c', va: 'm', lh: 1.15 });
      maxLines(`pc${i}d`, d, 18, 'body', 288, 1);
      text(`pc${i}d`, d, x + PW / 2 - 148, y + PH + 50, 296, 48, { sz: 18, c: C.body, align: 'c', lh: 1.3 });
      fx(`pc${i}h`, 'fade', t0 + 700, 400); fx(`pc${i}d`, 'fade', t0 + 760, 400);
    });
    add({ k: 'text', name: 'big', x: 116, y: 436, w: 800, h: 150, t: [{ t: '97', sz: 150 }, { t: ' screens', sz: 54, f: 'semi', c: C.body }], f: 'disp', sz: 150, ls: -0.03, c: C.ink, va: 'b' });
    fx('big', 'scale', 300, 800, { from: 0.92 });
    text('bigc', 'customer wireframes, linked as a clickable prototype', 124, 596, 780, 36, { sz: 23 });
    fx('bigc', 'fade', 600, 500);
    L.qr('demo', { size: 'large', s: 300, x: 120, y: 650, d: 1800 });
    label('qrl', 'TRY IT NOW', 462, 740, 300, { c: C.cyt });
    text('qrh', 'Scan to open the clickable prototype', 460, 772, 420, 84, { f: 'semi', sz: 28, c: C.ink, lh: 1.25 });
    fx('qrl', 'fade', 2000, 400); fx('qrh', 'fade', 2060, 400);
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
    notes: notes(`And the supply side is already forming. Four venues have agreed to join: Bounsee in Sangareddy, the Hotel The Palace arcade zone in Rudraram, and 4M Game Zone in Patancheru and in Sangareddy, with two box-cricket venues in the pipeline and a target of 10 or more by May. The QR code opens the profiles of every venue we interviewed, using public or owner-approved data only. Next, how the product will be built from here.`, 'supply-side validation'),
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
  // 48 · BUILD PATH (plan ahead: technical plan, product roadmap)
  L.slide({
    hold: 7200,
    notes: notes(`And with the research and information architecture complete, the focus moves to building the product. Wireframes are complete by 10 December, customer app first and then the venue console; a simple, production-ready app for the fest follows by the end of December, and the full app with levels, missions and XP by March. Every screen, the logo and the code are protected as they are built.`, 'technical plan, product roadmap'),
  });
  chrome();
  eyebrow('PLAN AHEAD · BUILD PATH');
  title(['With the research and IA complete, the', 'focus now moves to building the product.'], { w: 1680 });
  {
    const st = [['DONE', 'search-check', 'Market research and IA', 'Covers customer and venue needs'],
      ['BY 10 DECEMBER', 'layout-grid', 'Wireframes complete', 'Customer app first,\nthen the venue console'],
      ['BY END OF DECEMBER', 'rocket', 'An app for the fest', 'Simple and production-ready'],
      ['BY MARCH', 'smartphone', 'The full app', 'Levels, missions and XP']];
    const X = (i) => 120 + i * 425, W = 405, TY = 450;
    add({ k: 'rect', name: 'bp_b', x: 140, y: TY - 2, w: 1640, h: 4, r: 2, fill: C.cyl2 }); fx('bp_b', 'fade', 200, 400);
    add({ k: 'rect', name: 'bp_p', x: 140, y: TY - 2, w: X(1) - 120, h: 4, r: 2, fill: C.cy }); fx('bp_p', 'wipe', 400, 900, { dir: 'left' });
    st.forEach(([lb, ic, h, d], i) => {
      const x = X(i), t0 = 400 + i * 420, done = i === 0, next = i === 1;
      add({ k: 'oval', name: `bn${i}`, x: x + 8, y: TY - 12, w: 24, h: 24, fill: done || next ? CYG : C.white, line: done || next ? null : { c: C.cy, w: 3 }, sh: done ? 'glow' : undefined });
      label(`bl${i}`, lb, x + 2, TY + 24, W, { c: done || next ? C.cyt : C.ink });
      add({ k: 'rect', name: `bc${i}`, x, y: 520, w: W, h: 262, r: 26, fill: done ? INKG : (next ? C.cyl : C.surf), sh: done ? 'card' : undefined });
      badge(`bb${i}`, done ? 'check' : ic, x + 28, 552, 64, done || next ? 'solid' : 'tint');
      text(`bk${i}`, String(i + 1).padStart(2, '0'), x + W - 96, 560, 68, 48, { f: 'bold', sz: 20, ls: 0.12, c: done ? C.sky : C.cyt, align: 'r', va: 'm' });
      maxLines(`bh${i}`, h, 30, 'semi', W - 60, 1);
      text(`bh${i}`, h, x + 28, 640, W - 56, 44, { f: 'semi', sz: 30, c: done ? C.white : C.ink, va: 'm', lh: 1.15 });
      maxLines(`bd${i}`, d, 21, 'body', W - 60, 2);
      text(`bd${i}`, d, x + 28, 692, W - 56, 62, { sz: 21, c: done ? C.faint : C.body, lh: 1.35 });
      fx(`bn${i}`, 'pop', t0, 400); fx(`bl${i}`, 'fade', t0 + 60, 400);
      rise([`bc${i}`], t0 + 100, 650, 22); [`bb${i}`, `bb${i}_i`].forEach((n) => fx(n, 'pop', t0 + 220, 400));
      fx(`bk${i}`, 'fade', t0 + 240, 400); fx(`bh${i}`, 'fade', t0 + 260, 400); fx(`bd${i}`, 'fade', t0 + 320, 400);
    });
    add({ k: 'rect', name: 'bpf', x: 120, y: 824, w: 1680, h: 108, r: 24, fill: C.white, line: { c: C.cy, w: 2 }, sh: 'soft' });
    badge('bpfb', 'shield-check', 154, 848, 60, 'tint');
    text('bpft', 'Every screen, the logo and the code are protected as they are built (next slide).', 238, 824, 1520, 108, { f: 'semi', sz: 26, c: C.ink, va: 'm', lh: 1.25 });
    rise(['bpf'], 2300, 650, 18); ['bpfb', 'bpfb_i'].forEach((n) => fx(n, 'pop', 2450, 400)); fx('bpft', 'fade', 2500, 450);
  }

  // =====================================================================
  // 49 · IP STRATEGY (five kinds of IP, one table)
  L.slide({
    hold: 7600,
    notes: notes(`Therefore protection follows the build. The logo and name will be filed as a trademark by 24 December, and the screens as registered designs on 29 January and 5 March; copyright covers the code, art, documentary and case study as each is finished, an optional patent covers crowd estimation, and trade secrets cover pricing and venue data now. Next, where the product is first tested.`, 'IP strategy'),
  });
  chrome();
  eyebrow('PLAN AHEAD · IP');
  title(['HANGOUT protects its brand, its screens, its', 'code and its know-how with five kinds of IP.'], { w: 1680 });
  {
    const COLS = [[120, 420, 'WHAT WE PROTECT'], [580, 560, 'TYPE OF IP'], [1180, 280, 'WHEN'], [1500, 300, 'STATUS']];
    COLS.forEach(([x, w, t], j) => { label(`ih${j}`, t, x + 2, 404, w, { c: C.cyt }); fx(`ih${j}`, 'fade', 250 + j * 80, 400); });
    const R = [
      ['Logo and name', 'Trademark · classes 9, 41 and 42', 'Word mark after search; “Adrenals” after the naming test', 'By 24 December', '', 'To file', 'grey'],
      ['Game-look app screens', 'Registered designs', 'Batch 1: 8 screens · Batch 2: about 6', '29 January and 5 March', '', 'To file before they are shown', 'grey'],
      ['App code, icons and art, documentary and case study', 'Copyright', '', 'February–April', '', 'As each is finished', 'grey'],
      ['Sensorless crowd and wait-time estimation', 'Provisional patent (optional)', '', '12 February', 'If the IITH IP cell agrees', 'Under review', 'ring'],
      ['Pricing rules, crowd model and venue data', 'Trade secrets', '', 'Now', '', 'In place', 'solid']];
    const RY = (r) => 440 + r * 92, RH = 92;
    const cell = (name, main, sub, x, y, w, d, mf = 'semi') => {
      maxLines(name, main, 22, mf, w - 12, 2);
      if (sub) maxLines(name + 's', sub, 17, 'body', w - 12, 1);
      text(name, sub ? [{ t: main + '\n', f: mf, sz: 22, c: C.ink }, { t: sub, sz: 17, c: C.mute }] : main, x, y, w, RH, { f: mf, sz: 22, c: C.ink, va: 'm', lh: 1.3 });
      fx(name, 'fade', d, 400);
    };
    R.forEach(([what, ty, tys, wh, whs, stt, sts], r) => {
      const y = RY(r), d0 = 700 + r * 280;
      add({ k: 'line', name: `il${r}`, x1: 120, y1: y, x2: 1800, y2: y, c: r ? C.line : C.grey2, w: r ? 1.5 : 2 }); fx(`il${r}`, 'wipe', d0 - 120, 400, { dir: 'left' });
      cell(`iw${r}`, what, '', 120, y, 420, d0);
      cell(`it${r}`, ty, tys, 580, y, 560, d0 + 80, 'body');
      cell(`iy${r}`, wh, whs, 1180, y, 280, d0 + 140, 'body');
      const S = { grey: { fill: C.grey, line: null }, ring: { fill: C.white, line: { c: C.cy, w: 2.5 } }, solid: { fill: CYG, line: null } }[sts];
      add({ k: 'oval', name: `id${r}`, x: 1502, y: y + RH / 2 - 8, w: 16, h: 16, fill: S.fill, line: S.line });
      maxLines(`is${r}`, stt, 20, 'semi', 262, 2);
      text(`is${r}`, stt, 1532, y, 268, RH, { f: 'semi', sz: 20, c: sts === 'solid' ? C.cyt : C.body, va: 'm', lh: 1.25 });
      fx(`id${r}`, 'pop', d0 + 200, 350); fx(`is${r}`, 'fade', d0 + 220, 400);
    });
    add({ k: 'line', name: 'il5', x1: 120, y1: RY(5), x2: 1800, y2: RY(5), c: C.line, w: 1.5 }); fx('il5', 'wipe', 2100, 400, { dir: 'left' });
    badge('if0', 'route', 120, 928, 44, 'tint');
    text('ift0', 'Route: IITH IP cell disclosure, then an exclusive licence to the startup', 178, 920, 780, 60, { f: 'semi', sz: 20, c: C.ink, va: 'm', lh: 1.25 });
    badge('if1', 'scale', 980, 928, 44, 'tint');
    text('ift1', [{ t: 'App screens are registrable as designs since the NEC ruling\n', f: 'semi', sz: 20, c: C.ink }, { t: 'Calcutta High Court, 9 March 2026', sz: 17, c: C.mute }], 1038, 920, 760, 60, { va: 'm', lh: 1.3 });
    ['if0', 'if0_i', 'if1', 'if1_i'].forEach((n, i) => fx(n, 'pop', 2300 + Math.floor(i / 2) * 200, 400)); fx('ift0', 'fade', 2360, 400); fx('ift1', 'fade', 2560, 400);
  }

  // =====================================================================
  // 50 · FIRST LIVE TEST (validation experiment, launch plan)
  L.slide({
    hold: 7600,
    notes: notes(`And the first live test is secured. The HANGOUT zone at Elan & nVision runs from 7 to 10 January 2027 on a revenue-share basis, with the games confirmed by 13 December. People sign up by QR, play, complete missions and get a partner-venue offer, which tests H5, H8 and H9 through sign-ups, missions and visits. Next, how the startup will be registered.`, 'validation experiment, launch plan'),
  });
  chrome();
  eyebrow('PLAN AHEAD · LIVE TEST');
  title(['The first live test is secured at', 'Elan & nVision on a revenue-share basis.'], { w: 1680 });
  {
    add({ k: 'rect', name: 'ev', x: 120, y: 410, w: 1100, h: 176, r: 26, fill: INKG, sh: 'card' }); rise(['ev'], 300, 650, 22);
    badge('evb', 'flag', 152, 462, 72, 'solid'); ['evb', 'evb_i'].forEach((n) => fx(n, 'pop', 450, 400));
    label('evl', 'VENUE · SECURED', 252, 438, 600, { c: C.sky });
    text('evh', 'The HANGOUT zone at Elan & nVision, IIT Hyderabad', 250, 468, 940, 46, { f: 'semi', sz: 30, c: C.white, va: 'm', lh: 1.15 });
    text('evd', '7–10 January 2027 · with the fest team, on a revenue-share basis', 250, 520, 940, 40, { sz: 22, c: C.faint, va: 'm', lh: 1.2 });
    rise(['evl', 'evh', 'evd'], 520, 600, 14);
    add({ k: 'rect', name: 'eg', x: 1244, y: 410, w: 556, h: 176, r: 26, fill: C.surf }); rise(['eg'], 650, 650, 22);
    badge('egb', 'list-checks', 1274, 440, 56, 'tint'); ['egb', 'egb_i'].forEach((n) => fx(n, 'pop', 800, 400));
    label('egl', 'GAMES', 1350, 454, 300, { c: C.cyt });
    maxLines('egt', 'Final list confirmed with the fest\nteam by 13 December', 23, 'semi', 476, 2);
    text('egt', 'Final list confirmed with the fest\nteam by 13 December', 1276, 508, 500, 64, { f: 'semi', sz: 23, c: C.ink, lh: 1.25 });
    fx('egl', 'fade', 850, 400); fx('egt', 'fade', 900, 400);
    // what runs there
    add({ k: 'rect', name: 'efp', x: 120, y: 612, w: 1680, h: 214, r: 26, fill: C.white, line: { c: C.cy, w: 2 }, sh: 'soft' }); rise(['efp'], 1100, 650, 22);
    label('efl', 'WHAT RUNS THERE · THE SIMPLE APP, LIVE', 158, 636, 900, { c: C.cyt }); fx('efl', 'fade', 1250, 400);
    const tcw = Math.ceil(L.tw('TEAM COMPETITION ON 7 JANUARY', 15, 'bold', 0.1)) + 40;
    pill('etc', 'TEAM COMPETITION ON 7 JANUARY', 1800 - 34 - tcw, 632, tcw, 34, 'solid'); fx('etc', 'pop', 2900, 400);
    const fl = [['qr-code', 'QR sign-up'], ['gamepad-2', 'Play'], ['target', 'Missions'], ['trophy', 'Live leaderboard'], ['map-pin', 'Partner-venue offer']];
    const fx0 = 330, gap = 315, cy = 724;
    add({ k: 'rect', name: 'efr', x: fx0, y: cy - 2, w: gap * 4, h: 4, r: 2, fill: C.cyl2 }); fx('efr', 'wipe', 1350, 1300, { dir: 'left' });
    fl.forEach(([ic, h], i) => {
      const x = fx0 + i * gap, t0 = 1400 + i * 300;
      badge(`ef${i}`, ic, x - 32, cy - 32, 64, i === 4 ? 'solid' : 'ring');
      text(`efh${i}`, h, x - 150, cy + 44, 300, 34, { f: 'semi', sz: 21, c: C.ink, align: 'c', va: 'm', lh: 1.2 });
      [`ef${i}`, `ef${i}_i`].forEach((n) => fx(n, 'pop', t0, 420)); fx(`efh${i}`, 'rise', t0 + 80, 500, { dy: 12 });
    });
    // what it tests, and how
    add({ k: 'rect', name: 'et', x: 120, y: 852, w: 820, h: 138, r: 26, fill: C.surf }); rise(['et'], 3000, 600, 18);
    label('etl', 'WHAT IT TESTS', 152, 874, 400, { c: C.cyt }); fx('etl', 'fade', 3100, 400);
    ['H5', 'H8', 'H9'].forEach((t, i) => {
      add({ k: 'rect', name: `eh${i}`, x: 150 + i * 112, y: 916, w: 96, h: 52, r: 26, fill: i === 1 ? C.deep : CYG, t, f: 'bold', sz: 22, c: C.white, align: 'c', va: 'm' });
      fx(`eh${i}`, 'pop', 3200 + i * 140, 400);
    });
    text('ehd', 'The three hypotheses still open', 498, 916, 420, 52, { sz: 21, c: C.body, va: 'm', lh: 1.2 }); fx('ehd', 'fade', 3650, 400);
    add({ k: 'rect', name: 'em', x: 980, y: 852, w: 820, h: 138, r: 26, fill: C.surf }); rise(['em'], 3200, 600, 18);
    label('eml', 'MEASURES', 1012, 874, 400, { c: C.cyt }); fx('eml', 'fade', 3300, 400);
    let mx = 1010;
    ['Sign-ups', 'Missions completed', 'Partner-venue visits'].forEach((t, i) => {
      const w = Math.ceil(L.tw(t, 20, 'semi')) + 44;
      add({ k: 'rect', name: `ems${i}`, x: mx, y: 918, w, h: 48, r: 24, fill: C.white, line: { c: C.cy, w: 1.5 }, t, f: 'semi', sz: 20, c: C.cyt, align: 'c', va: 'm' });
      fx(`ems${i}`, 'pop', 3400 + i * 160, 400);
      mx += w + 14;
    });
  }

  // =====================================================================
  // 51 · STARTUP REGISTRATION (legal and institutional plan)
  L.slide({
    hold: 7600,
    notes: notes(`And to own its IP, the startup must be registered during the M.Tech. IIT Hyderabad's 2022 policy allows enrolled students to register only through an IITH incubator; registered now, IITH licenses the IP to the startup for equity, but after graduation it stays with IITH. The disclosure and NOC come this week, the iTIC application in December and incorporation in January. Next, the first strategic partner.`, 'startup registration, legal and institutional plan'),
  });
  chrome();
  eyebrow('PLAN AHEAD · REGISTRATION');
  title(['The startup will be registered through', 'IIT Hyderabad’s incubator during the M.Tech,', 'so it can license its own IP.'], { w: 1680, sz: 62, maxLines: 3 });
  {
    add({ k: 'rect', name: 'rp', x: 120, y: 466, w: 960, h: 300, r: 26, fill: C.surf }); rise(['rp'], 300, 650, 22);
    label('rpl', 'WHAT IITH’S INNOVATION AND STARTUP POLICY (2022) REQUIRES', 152, 488, 900, { c: C.cyt }); fx('rpl', 'fade', 400, 400);
    [['graduation-cap', 'Enrolled students register only through an IITH incubator'], ['file-check', 'Academic Section NOC, approved by the guide for PG students, before onboarding'],
      ['book-open-text', 'Coursework complete, and the research topic in line with the startup'], ['cpu', 'The startup must be technology-centred']].forEach(([ic, t], i) => {
      const c = i % 2, r = Math.floor(i / 2), x = 152 + c * 460, y = 534 + r * 112, id = `rq${i}`;
      badge(id, ic, x, y + 2, 48, 'tint');
      maxLines(id + 't', t, 20, 'semi', 360, 3);
      text(id + 't', t, x + 64, y, 368, 96, { f: 'semi', sz: 20, c: C.ink, lh: 1.3 });
      [id, id + '_i'].forEach((n) => fx(n, 'pop', 500 + i * 200, 400)); fx(id + 't', 'fade', 560 + i * 200, 400);
    });
    add({ k: 'rect', name: 'rw', x: 1110, y: 466, w: 690, h: 300, r: 26, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' }); rise(['rw'], 1300, 650, 22);
    label('rwl', 'WHY REGISTER DURING THE M.TECH', 1142, 488, 640, { c: C.cyt }); fx('rwl', 'fade', 1400, 400);
    add({ k: 'rect', name: 'ra', x: 1132, y: 526, w: 646, h: 138, r: 20, fill: C.cyl }); rise(['ra'], 1500, 600, 16);
    label('ral', 'REGISTERED DURING THE STAY', 1158, 540, 600, { c: C.cyt, sz: 15 });
    maxLines('rat', 'IITH licenses the IP exclusively to the startup, for equity', 22, 'semi', 590, 2);
    text('rat', 'IITH licenses the IP exclusively to the startup, for equity', 1158, 568, 600, 34, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.25 });
    text('ras', 'iTIC: 3% for incubation + 2% for the licence', 1158, 610, 600, 34, { f: 'semi', sz: 19, c: C.cyt, va: 'm', lh: 1.2 });
    fx('ral', 'fade', 1650, 400); fx('rat', 'fade', 1700, 400); fx('ras', 'fade', 1800, 400);
    add({ k: 'rect', name: 'rb', x: 1132, y: 676, w: 646, h: 76, r: 20, fill: C.surf }); rise(['rb'], 2000, 600, 16);
    label('rbl', 'REGISTERED AFTER GRADUATING', 1158, 686, 600, { c: C.mute, sz: 15 });
    text('rbt', 'IP from work done at IITH stays with IITH', 1158, 712, 600, 32, { f: 'semi', sz: 22, c: C.body, va: 'm', lh: 1.2 });
    fx('rbl', 'fade', 2100, 400); fx('rbt', 'fade', 2150, 400);
    // the sequence
    label('rsl', 'THE SEQUENCE', 122, 796, 400, { c: C.cyt }); fx('rsl', 'fade', 2400, 400);
    const SX = (i) => 120 + i * 425, SY = 858;
    add({ k: 'rect', name: 'rsr', x: 140, y: SY - 2, w: 1640, h: 4, r: 2, fill: C.cyl2 }); fx('rsr', 'wipe', 2450, 1100, { dir: 'left' });
    [['THIS WEEK', 'IP disclosure and the guide’s NOC'], ['DECEMBER', 'Apply to iTIC'], ['JANUARY', 'Incubation, incorporation\nand IP licence'], ['THEN', 'DPIIT startup recognition']].forEach(([lb, t], i) => {
      const x = SX(i), t0 = 2500 + i * 260, now = i === 0;
      add({ k: 'oval', name: `rn${i}`, x: x + 8, y: SY - 12, w: 24, h: 24, fill: now ? CYG : C.white, line: now ? null : { c: C.cy, w: 3 }, sh: now ? 'glow' : undefined });
      label(`rnl${i}`, lb, x + 2, SY + 22, 400, { c: now ? C.cyt : C.ink });
      maxLines(`rnt${i}`, t, 21, 'semi', 390, 2);
      text(`rnt${i}`, t, x, SY + 54, 400, 62, { f: 'semi', sz: 21, c: C.ink, lh: 1.3 });
      fx(`rn${i}`, 'pop', t0, 400); fx(`rnl${i}`, 'fade', t0 + 60, 400); fx(`rnt${i}`, 'fade', t0 + 100, 400);
    });
  }

  // =====================================================================
  // 52 · STRATEGIC PARTNER AND INVESTOR (investor strategy)
  L.slide({
    hold: 7600,
    notes: notes(`Therefore, once registered and with the first designs filed, Rapido is the first partner and investor to approach. Travel keeps people home, Adrenals can become ride credit, Rapido now delivers food through Ownly, and it raised US$240 million at a US$3 billion valuation in May 2026. The Ride + Play pilot pitch comes in February, then an investment conversation from March to May. Next, how early users will hear about HANGOUT.`, 'investor strategy, strategic partnership'),
  });
  chrome();
  eyebrow('PLAN AHEAD · PARTNER AND INVESTOR');
  title(['Rapido is the first strategic partner and', 'investor to approach, after registration', 'and the first design filing.'], { w: 1680, sz: 62, maxLines: 3 });
  {
    add({ k: 'rect', name: 'kp', x: 120, y: 466, w: 900, h: 524, r: 26, fill: C.surf }); rise(['kp'], 300, 650, 22);
    label('kpl', 'WHY RAPIDO', 152, 490, 400, { c: C.cyt }); fx('kpl', 'fade', 400, 400);
    [['car', 'Travel keeps people home; Adrenals convert to ride credit (Ride + Play)', ''], ['utensils', 'Rapido now runs food delivery (Ownly),\nmatching HANGOUT’s food rewards', ''],
      ['trending-up', 'Raised US$240 million at a US$3 billion valuation in May 2026', 'Prosus, WestBridge and Accel'], ['map-pinned', 'Operates in 400+ cities', '']].forEach(([ic, t, s], i) => {
      const y = 534 + i * 100, id = `kr${i}`;
      badge(id, ic, 152, y + 6, 56, i === 2 ? 'solid' : 'tint');
      maxLines(id + 't', t, 22, 'semi', 760, 2);
      text(id + 't', s ? [{ t: t + '\n', f: 'semi', sz: 22, c: C.ink }, { t: s, sz: 18, c: C.mute }] : t, 230, y, 770, 70, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.3 });
      [id, id + '_i'].forEach((n) => fx(n, 'pop', 500 + i * 260, 400)); fx(id + 't', 'fade', 560 + i * 260, 400);
    });
    L.source('ksrc', 'Funding and city figures: TechCrunch and Inc42, May 2026.', 152, 942, 840, 1700);
    add({ k: 'rect', name: 'ks', x: 1060, y: 466, w: 740, h: 524, r: 26, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' }); rise(['ks'], 1800, 650, 22);
    label('ksl', 'PITCH SEQUENCE', 1092, 490, 300, { c: C.cyt }); fx('ksl', 'fade', 1900, 400);
    const pw = Math.ceil(L.tw('RAPIDO (PITCH PLANNED)', 15, 'bold', 0.1)) + 40;
    pill('kpp', 'RAPIDO (PITCH PLANNED)', 1800 - 32 - pw, 486, pw, 34, 'tint'); fx('kpp', 'pop', 1950, 400);
    const VX = 1104;
    add({ k: 'rect', name: 'kvr', x: VX - 2, y: 560, w: 4, h: 320, r: 2, fill: C.cyl2 }); fx('kvr', 'fade', 2000, 500);
    [['FEBRUARY', 'Ride + Play partnership pilot pitch', 'After incorporation and the Batch 1 design filing,\nso nothing unprotected is shown'],
      ['MARCH–MAY', 'Investment conversation', 'Backed by traction from the fest and partner venues'],
      ['LATER', 'Other strategic and angel investors', '']].forEach(([lb, h, d], i) => {
      const y = 548 + i * 150, t0 = 2100 + i * 380, first = i === 0;
      add({ k: 'oval', name: `kn${i}`, x: VX - 12, y: y + 2, w: 24, h: 24, fill: first ? CYG : C.white, line: first ? null : { c: C.cy, w: 3 }, sh: first ? 'glow' : undefined });
      label(`knl${i}`, lb, VX + 30, y, 400, { c: first ? C.cyt : C.ink });
      text(`knh${i}`, h, VX + 30, y + 30, 640, 34, { f: 'semi', sz: 24, c: C.ink, va: 'm', lh: 1.2 });
      if (d) { maxLines(`knd${i}`, d, 19, 'body', 620, 2); text(`knd${i}`, d, VX + 30, y + 68, 640, 54, { sz: 19, lh: 1.35 }); fx(`knd${i}`, 'fade', t0 + 160, 400); }
      fx(`kn${i}`, 'pop', t0, 400); fx(`knl${i}`, 'fade', t0 + 60, 400); fx(`knh${i}`, 'fade', t0 + 100, 400);
    });
  }

  // =====================================================================
  // 53 · DOCUMENTARY (communication strategy, brand building)
  L.slide({
    hold: 7600,
    notes: notes(`And early users should hear about HANGOUT before any ad spend. A short documentary, filming now in Indian arcades and game zones, follows owners, players and the weekday gap, with footage by the end of February and release by the end of March. Venues give filming permission in their letters of support, and no game-look screen appears on camera before the designs are filed. Next, the case study.`, 'communication strategy, brand building'),
  });
  chrome();
  eyebrow('PLAN AHEAD · DOCUMENTARY');
  title(['A documentary on India’s arcade culture will', 'reach early adopters before any ad spend.'], { w: 1680 });
  {
    add({ k: 'rect', name: 'dw', x: 120, y: 410, w: 960, h: 300, r: 26, fill: C.surf }); rise(['dw'], 300, 650, 22);
    badge('dwb', 'clapperboard', 152, 442, 64, 'solid'); ['dwb', 'dwb_i'].forEach((n) => fx(n, 'pop', 450, 400));
    label('dwl', 'WHAT', 236, 458, 300, { c: C.cyt });
    text('dwt', 'A short documentary filmed in\nIndian arcades and game zones', 152, 528, 880, 84, { f: 'semi', sz: 30, c: C.ink, lh: 1.25 });
    fx('dwl', 'fade', 500, 400); fx('dwt', 'fade', 560, 400);
    let cx = 152;
    ['Owners', 'Players', 'The weekday gap', 'How outings are changing'].forEach((t, i) => {
      const w = Math.ceil(L.tw(t, 19, 'semi')) + 40;
      add({ k: 'rect', name: `dc${i}`, x: cx, y: 638, w, h: 44, r: 22, fill: C.white, line: { c: C.cy, w: 1.5 }, t, f: 'semi', sz: 19, c: C.cyt, align: 'c', va: 'm' });
      fx(`dc${i}`, 'pop', 800 + i * 140, 400);
      cx += w + 12;
    });
    add({ k: 'rect', name: 'dn', x: 1110, y: 410, w: 690, h: 300, r: 26, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' }); rise(['dn'], 1400, 650, 22);
    label('dnl', 'WHEN', 1142, 434, 300, { c: C.cyt }); fx('dnl', 'fade', 1500, 400);
    const VX = 1158;
    add({ k: 'rect', name: 'dnr', x: VX - 2, y: 488, w: 4, h: 168, r: 2, fill: C.cyl2 }); fx('dnr', 'fade', 1550, 400);
    [['NOW', 'Filming'], ['BY END OF FEBRUARY', 'Footage and data'], ['BY END OF MARCH', 'Release']].forEach(([lb, t], i) => {
      const y = 476 + i * 78, t0 = 1600 + i * 260, now = i === 0;
      add({ k: 'oval', name: `dm${i}`, x: VX - 12, y: y + 6, w: 24, h: 24, fill: now ? CYG : C.white, line: now ? null : { c: C.cy, w: 3 }, sh: now ? 'glow' : undefined });
      text(`dmt${i}`, [{ t: lb + '\n', f: 'bold', sz: 15, ls: 0.14, c: now ? C.cyt : C.mute }, { t, f: 'semi', sz: 22, c: C.ink }], VX + 30, y - 4, 560, 64, { lh: 1.3 });
      fx(`dm${i}`, 'pop', t0, 400); fx(`dmt${i}`, 'fade', t0 + 60, 400);
    });
    add({ k: 'rect', name: 'dr', x: 120, y: 736, w: 960, h: 254, r: 26, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' }); rise(['dr'], 2500, 650, 22);
    label('drl', 'RULES', 152, 760, 300, { c: C.cyt }); fx('drl', 'fade', 2600, 400);
    [['file-signature', 'Filming permission in each venue’s letter of support'], ['pen-line', 'Release forms for everyone on camera'], ['eye-off', 'No game-look screens on camera before the designs are filed']].forEach(([ic, t], i) => {
      const y = 804 + i * 60, id = `dq${i}`;
      badge(id, ic, 152, y + 2, 44, 'tint');
      maxLines(id + 't', t, 21, 'semi', 840, 1);
      text(id + 't', t, 214, y, 840, 48, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.2 });
      [id, id + '_i'].forEach((n) => fx(n, 'pop', 2700 + i * 200, 400)); fx(id + 't', 'fade', 2760 + i * 200, 400);
    });
    add({ k: 'rect', name: 'dp', x: 1110, y: 736, w: 690, h: 254, r: 26, fill: INKG, sh: 'card' }); rise(['dp'], 3300, 650, 22);
    label('dpl', 'PURPOSE', 1142, 760, 300, { c: C.sky }); fx('dpl', 'fade', 3400, 400);
    [['megaphone', 'Brand'], ['newspaper', 'Press'], ['users', 'Early users']].forEach(([ic, t], i) => {
      const x = 1142 + i * 212, id = `dg${i}`;
      badge(id, ic, x + 66, 818, 72, 'solid');
      text(id + 't', t, x, 904, 200, 40, { f: 'semi', sz: 24, c: C.white, align: 'c', va: 'm', lh: 1.1 });
      [id, id + '_i'].forEach((n) => fx(n, 'pop', 3500 + i * 180, 400)); fx(id + 't', 'fade', 3560 + i * 180, 400);
    });
  }

  // =====================================================================
  // 54 · CASE STUDY (research contribution, academic output)
  L.slide({
    hold: 7600,
    notes: notes(`And the field research becomes a contribution others can cite. A structured case study of Indian arcade zones, built from the venue interviews and fest data, covers the business model, weekday demand, customer behaviour and the move to prepaid hours. It is written alongside the thesis, after the design filings, by the end of March or the first week of April 2027. To close, what Stage 1 shows.`, 'research contribution, academic output'),
  });
  chrome();
  eyebrow('PLAN AHEAD · CASE STUDY');
  title(['A case study on Indian arcade zones will turn', 'the field research into a citable contribution.'], { w: 1680, sz: 68 });
  {
    [['store', 'Venue interviews', 'The owners and managers we met'], ['flag', 'Fest data', 'From the live test']].forEach(([ic, h, d], i) => {
      const y = 476 + i * 240, id = `ci${i}`;
      add({ k: 'rect', name: id, x: 120, y, w: 400, h: 200, r: 26, fill: C.surf }); rise([id], 300 + i * 250, 650, 22);
      badge(id + 'b', ic, 152, y + 30, 60, i ? 'tint' : 'deept');
      text(id + 'h', h, 152, y + 108, 340, 36, { f: 'semi', sz: 26, c: C.ink, va: 'm', lh: 1.2 });
      text(id + 'd', d, 152, y + 146, 340, 32, { sz: 20, c: C.body, va: 'm', lh: 1.2 });
      [id + 'b', id + 'b_i'].forEach((n) => fx(n, 'pop', 450 + i * 250, 400)); fx(id + 'h', 'fade', 500 + i * 250, 400); fx(id + 'd', 'fade', 560 + i * 250, 400);
      add({ k: 'line', name: id + 'a', x1: 530, y1: y + 100, x2: 588, y2: y + 100, c: C.cy, w: 3 }); fx(id + 'a', 'wipe', 900 + i * 150, 400, { dir: 'left' });
      head(id + 'h2', 598, y + 100, 0, 14, C.cy, 1000 + i * 150);
    });
    add({ k: 'rect', name: 'cc', x: 610, y: 440, w: 650, h: 550, r: 28, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'card' }); rise(['cc'], 1100, 700, 26);
    badge('ccb', 'book-open-text', 646, 476, 64, 'solid'); ['ccb', 'ccb_i'].forEach((n) => fx(n, 'pop', 1300, 400));
    label('ccl', 'THE CASE STUDY', 730, 492, 400, { c: C.cyt }); fx('ccl', 'fade', 1350, 400);
    text('cct', 'Indian arcade and game zones', 646, 566, 590, 48, { f: 'semi', sz: 32, c: C.ink, va: 'm', lh: 1.15 }); fx('cct', 'fade', 1400, 400);
    [['briefcase-business', 'Business model'], ['calendar-days', 'Weekday demand'], ['users', 'Customer behaviour'], ['hourglass', 'The move to prepaid hours']].forEach(([ic, t], i) => {
      const y = 650 + i * 82, id = `ct${i}`;
      if (i) { add({ k: 'line', name: id + 'l', x1: 646, y1: y - 10, x2: 1224, y2: y - 10, c: C.line, w: 1.5 }); fx(id + 'l', 'wipe', 1500 + i * 180, 400, { dir: 'left' }); }
      badge(id, ic, 646, y + 4, 48, 'tint');
      text(id + 't', t, 714, y, 520, 56, { f: 'semi', sz: 23, c: C.ink, va: 'm', lh: 1.2 });
      [id, id + '_i'].forEach((n) => fx(n, 'pop', 1550 + i * 180, 400)); fx(id + 't', 'fade', 1600 + i * 180, 400);
    });
    add({ k: 'rect', name: 'cw', x: 1300, y: 440, w: 500, h: 240, r: 26, fill: C.surf }); rise(['cw'], 2400, 650, 22);
    label('cwl', 'WHEN', 1332, 464, 300, { c: C.cyt }); fx('cwl', 'fade', 2500, 400);
    maxLines('cwt', 'By end of March or the first week of April 2027', 28, 'semi', 430, 3);
    text('cwt', 'By end of March or the first week of April 2027', 1332, 504, 440, 150, { f: 'semi', sz: 28, c: C.ink, lh: 1.3 }); fx('cwt', 'fade', 2550, 400);
    add({ k: 'rect', name: 'co', x: 1300, y: 706, w: 500, h: 284, r: 26, fill: INKG, sh: 'card' }); rise(['co'], 2800, 650, 22);
    label('col', 'OUTPUT', 1332, 730, 300, { c: C.sky }); fx('col', 'fade', 2900, 400);
    text('cot', 'A case study for teaching and publication', 1332, 770, 440, 84, { f: 'semi', sz: 28, c: C.white, lh: 1.25 }); fx('cot', 'fade', 2950, 400);
    maxLines('cod', 'Written alongside the thesis,\nafter the design filings', 20, 'body', 430, 2);
    text('cod', 'Written alongside the thesis,\nafter the design filings', 1332, 884, 440, 60, { sz: 20, c: C.faint, lh: 1.35 }); fx('cod', 'fade', 3050, 400);
  }

  // =====================================================================
  // 55 · CLOSING (reference closing with the city map)
  L.slide({
    transition: { type: 'fade', dur: 1000 }, hold: 9000,
    notes: notes(`To close: the problem section showed friend groups staying home while venues sit empty on weekdays, design thinking traced it to the effort around the outing, and the market section chose students and young professionals in friend groups. The value proposition puts the whole outing in one app, the urgent hypotheses are confirmed, the strategy and financials show a model owners accept that turns cash-positive, and the proof of concept and the plan ahead are in place. The two QR codes open the app demo and the venue profiles. Thank you; I welcome your questions.`, 'conclusion'),
  });
  L.video('vid_cover2', 'coverloop', 960, 0, 960, 1080, 'The opening scene returns: friends converge on a pin surrounded by nearby activities.');
  fx('vid_cover2', 'play', 300);
  {
    add({ k: 'text', name: 'eyebrow', x: 122, y: 92, w: 800, h: 32, t: 'CLOSING · WHAT STAGE 1 SHOWS', f: 'bold', sz: 19, ls: 0.14, c: C.cyt, va: 'm' });
    fx('eyebrow', 'fade', 250, 500);
    const tl = ['Stage 1 shows a real problem,', 'a validated concept and', 'a working plan.'];
    tl.forEach((ln) => { const lw = L.tw(ln, 54, 'disp', -0.025); if (lw > 800) L.warn.push(`slide 55: title line too wide (${Math.round(lw)}): ${ln}`); });
    add({ k: 'text', name: 'title', x: 118, y: 128, w: 820, h: 196, t: tl.join('\n'), f: 'disp', sz: 54, ls: -0.025, lh: 1.08, c: C.ink });
    fx('title', 'rise', 350, 800, { dy: 30 });
    const S = [['PROBLEM', 'Friend groups stay home; venues sit empty on weekdays'], ['HYPOTHESES', 'Every urgent hypothesis is confirmed; the rest are in testing'],
      ['DESIGN THINKING', 'The root cause is the effort around the outing'], ['STRATEGY', 'Resale with no commission fits owners and the environment'],
      ['MARKET', 'Students and young professionals in friend groups come first'], ['FINANCIALS', 'Modest start-up costs, and the business turns cash-positive'],
      ['VALUE PROPOSITION', 'The whole outing in one app, with venues paid upfront'], ['PROOF OF CONCEPT', 'Wireframes and agreed venues today, and a dated plan ahead']];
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
