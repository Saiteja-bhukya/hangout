// ACT 2 · WHAT COULD BE, TESTED (slides 11-20)
'use strict';
module.exports = (L) => {
  const { C, CYG, INKG } = L;
  const A2 = 'Act 2: What could be';
  const { add, fx, text, rect, oval, line, chip, badge, odo } = L;
  const TYPE = { D: [C.cy, 'Desirability'], V: [C.deep, 'Viability'], F: [C.amber, 'Feasibility'] };
  const typeChip = (name, k, x, y, s = 34) => { rect(name, x, y, s, s, { r: 9, fill: TYPE[k][0], t: k, f: 'bold', sz: Math.round(s * 0.5), c: C.white, align: 'c', va: 'm' }); return name; };
  const label = (name, t, x, y, o = {}) => text(name, t, x, y, o.w || 900, 28, Object.assign({ f: 'bold', sz: 15, ls: 0.14, c: C.mute, va: 'm' }, o));

  // ---------------------------------------------------------------- 11
  L.slide({ transition: { type: 'fade', dur: 800 }, notes: L.notes('9:30–10:30 (1 min) · OPENS ACT 2',
    'SECTION OPENER (ABT): People told me they need this AND about half say they would pay more, BUT saying is not paying, THEREFORE I turned every assumption into a hypothesis that could fail.\n\n' +
    '"I couldn\'t test nine things at once. So I ranked them. The thesis falls over if discovery, crowds and group planning aren\'t real problems, so I tested those first."',
    'Slide 12. Transition: "So, did those three hold up?"') });
  L.chrome('Stage 1 · Hypotheses (D / F / V) · Prioritisation', A2);
  L.title('I turned every assumption into a hypothesis that could fail, then tested the urgent ones first.', { sz: 50 });
  {
    // highlight band behind H1-H3 (drawn first, revealed last)
    rect('hl', 84, 312, 912, 166, { r: 16, fill: C.cyl });
    fx('hl', 'wipe', 3500, 700, { dir: 'left' });
    let lx = 100;
    ['D', 'V', 'F'].forEach((k, i) => {
      typeChip(`lg${i}`, k, lx, 264, 26);
      const t = TYPE[k][1];
      text(`lgt${i}`, t, lx + 34, 264, 200, 26, { f: 'semi', sz: 17, c: C.body, va: 'm' });
      fx(`lg${i}`, 'pop', 300 + i * 100, 400); fx(`lgt${i}`, 'fade', 350 + i * 100, 400);
      lx += 34 + L.tw(t, 17) + 40;
    });
    const H = [['H1', 'Discovery is hard', 'D'], ['H2', 'People want crowd/wait info', 'D'], ['H3', 'Group planning is hard', 'D'],
      ['H4', 'Users rarely return to booking apps', 'D'], ['H5', 'Gamification lifts participation', 'D'], ['H6', 'Venues will collaborate', 'V'],
      ['H7', 'Venues need engagement tools', 'V'], ['H8', 'Once a few venues join, others follow', 'V'], ['H9', 'A game-style app beats a normal one', 'D']];
    H.forEach(([h, t, k], i) => {
      const y = 318 + i * 54;
      text(`hn${i}`, h, 100, y, 56, 40, { f: 'disp', sz: 24, c: C.cyt, va: 'm' });
      typeChip(`ht${i}`, k, 160, y + 3);
      text(`hx${i}`, t, 212, y, 760, 40, { f: 'semi', sz: 23, c: C.ink, va: 'm' });
      const t0 = 500 + i * 90;
      fx(`hn${i}`, 'fade', t0, 400); fx(`ht${i}`, 'pop', t0 + 60, 400); fx(`hx${i}`, 'rise', t0 + 40, 500, { dx: -16, dy: 0 });
    });
    line('fdiv', 100, 816, 980, 816, { c: C.line, w: 2 });
    typeChip('ft', 'F', 160, 834);
    text('fx', 'Crowd and wait estimates without sensors, tested in the PoC', 212, 831, 760, 40, { f: 'semi', sz: 21, c: C.body, va: 'm' });
    fx('fdiv', 'wipe', 1400, 500, { dir: 'left' }); fx('ft', 'pop', 1500, 400); fx('fx', 'fade', 1550, 500);
    L.ph('ph11', '[final hypothesis set: Sai to confirm]', 100, 898, { sz: 16 });
    fx('ph11', 'fade', 4200, 500);
  }
  {
    const X0 = 1240, Y0 = 340, W = 280, Hh = 266, G = 20;
    text('mx1', 'URGENT', X0, 298, W, 30, { f: 'bold', sz: 15, ls: 0.14, c: C.mute, align: 'c', va: 'm' });
    text('mx2', 'LESS URGENT', X0 + W + G, 298, W, 30, { f: 'bold', sz: 15, ls: 0.14, c: C.mute, align: 'c', va: 'm' });
    text('my1', 'MORE\nIMPORTANT', 1100, Y0 + Hh / 2 - 26, 124, 52, { f: 'bold', sz: 15, ls: 0.12, c: C.mute, lh: 1.25 });
    text('my2', 'LESS\nIMPORTANT', 1100, Y0 + Hh + G + Hh / 2 - 26, 124, 52, { f: 'bold', sz: 15, ls: 0.12, c: C.mute, lh: 1.25 });
    L.fxAll(['mx1', 'mx2', 'my1', 'my2'], 'fade', 1700, 500);
    const Q = [['TEST FIRST', ['H1', 'H2', 'H3'], 0, 0], ['IMPORTANT, LATER', ['H5', 'H9'], 1, 0], ['URGENT, LESS IMPORTANT', ['H6', 'H7'], 0, 1], ['NEEDS A PILOT', ['H4', 'H8'], 1, 1]];
    const kind = { H1: 'D', H2: 'D', H3: 'D', H4: 'D', H5: 'D', H6: 'V', H7: 'V', H8: 'V', H9: 'D' };
    Q.forEach(([lab, hs, c, r], i) => {
      const x = X0 + c * (W + G), y = Y0 + r * (Hh + G), hot = i === 0, t0 = 1900 + i * 260;
      rect(`qd${i}`, x, y, W, Hh, { r: 24, fill: hot ? CYG : C.surf, sh: hot ? 'glow' : undefined });
      text(`qdl${i}`, lab, x + 24, y + 22, W - 48, 48, { f: 'bold', sz: 16, ls: 0.1, c: hot ? C.white : C.body, lh: 1.25 });
      fx(`qd${i}`, 'scale', t0, 600, { from: 0.9 }); fx(`qdl${i}`, 'fade', t0 + 150, 400);
      hs.forEach((h, j) => {
        const cx = x + 24 + j * 80;
        oval(`qh${i}${j}`, cx, y + Hh - 96, 68, 68, { fill: C.white, line: hot ? undefined : { c: TYPE[kind[h]][0], w: 3 }, t: h, f: 'disp', sz: 23, c: hot ? C.cyt : C.ink, align: 'c', va: 'm' });
        fx(`qh${i}${j}`, 'pop', t0 + 300 + j * 110, 450);
      });
    });
  }
  L.src('Source: Review I hypotheses and Eisenhower matrix.');

  // ---------------------------------------------------------------- 12
  L.slide({ notes: L.notes('10:30–11:45 (1 min 15 s) · partly closes loop 2',
    '"Discovery, crowds and group planning: all three held. The strongest was waiting. Seven in ten people have walked away because of a queue. And about half say they\'d pay more for better planning, but I\'ll show you why I don\'t trust \'saying\' yet."',
    'Slide 13. Transition: "But saying is not doing. Here are the two things I still haven\'t proven."') });
  {
    const CW = 556, CY = 252, CH = 584, cards = [
      ['H1', 'Discovery', '69.6%', 'missed a good venue (n = 56)', [['68%', 'missed good venues they didn’t know about (n = 28)']]],
      ['H2', 'Crowd and wait', '82%', 'want crowd/wait info before going (n = 28)', [['71%', 'have left or skipped a venue because of waiting (n = 28)'], ['75%', 'won’t wait more than 20 min (n = 56)']]],
      ['H3', 'Group planning', '76.8%', 'rate it 4–5 out of 5 for difficulty (n = 56)', [['61%', 'coordinate on WhatsApp (n = 28)']]]];
    // cards first, then the odometers (strips + masks), then everything else
    cards.forEach((c, i) => rect(`rc${i}`, 100 + i * 582, CY, CW, CH, { r: 28, fill: i === 1 ? C.cyl : C.surf }));
    cards.forEach(([h, nm, big], i) => {
      const x = 100 + i * 582, f = i === 1 ? C.cyl : C.surf, oy = CY + 96, sz = 120, Lh = Math.round(sz * 1.22);
      odo(`o${i}`, big, x + 56, oy, sz, { c: i === 1 ? C.cyt : C.ink, d: 700 + i * 350, dur: 1500,
        top: [[-10, CY, C.white], [CY, oy, f]], bot: [[oy + Lh, CY + CH, f], [CY + CH, 1100, C.white]] });
    });
    L.chrome('Stage 1 · Discovery experiments · Results', A2);
    L.title('The three hypotheses the thesis rests on held up.', { sz: 54, lines: 1 });
    cards.forEach(([h, nm, big, lab, rows], i) => {
      const x = 100 + i * 582, t0 = 500 + i * 350;
      text(`rh${i}`, [{ t: h + '  ', c: C.cyt, f: 'disp' }, { t: nm, c: C.ink }], x + 56, CY + 34, 330, 36, { f: 'semi', sz: 24, va: 'm' });
      const s = chip(`rs${i}`, 'SUPPORTED', x + CW - 30, CY + 32, { align: 'r', sz: 14, f: 'bold', ls: 0.1, fill: C.greenL, c: C.green, h: 36, pad: 62, inset: [0, 16, 0, 42] });
      L.icon(`rsi${i}`, 'circle-check', s.x + 16, CY + 41, 18, C.green, 2.4);
      text(`rl${i}`, lab, x + 58, CY + 246, CW - 100, 66, { f: 'semi', sz: 23, c: C.ink, lh: 1.25 });
      line(`rd${i}`, x + 56, CY + 336, x + CW - 40, CY + 336, { c: i === 1 ? C.cyl2 : C.line, w: 2 });
      fx(`rh${i}`, 'fade', t0, 500); fx(`rl${i}`, 'rise', t0 + 900, 600, { dy: 14 }); fx(`rd${i}`, 'wipe', t0 + 1100, 500, { dir: 'left' });
      fx(s.name, 'pop', 2400 + i * 250, 450); fx(`rsi${i}`, 'pop', 2450 + i * 250, 450);
      rows.forEach(([v, t], j) => {
        const y = CY + 360 + j * 96;
        text(`rv${i}${j}`, v, x + 56, y, 120, 50, { f: 'disp', sz: 38, c: C.ink, va: 'm' });
        text(`rt${i}${j}`, t, x + 186, y + 2, CW - 226, 80, { sz: 19, c: C.body, lh: 1.3 });
        fx(`rv${i}${j}`, 'rise', t0 + 1300 + j * 150, 500, { dy: 12 }); fx(`rt${i}${j}`, 'fade', t0 + 1350 + j * 150, 500);
      });
    });
    rect('wtp', 100, 858, 1720, 86, { r: 22, fill: INKG });
    text('wtpt', [{ t: '53.6%', c: C.sky, f: 'disp' }, { t: ' would pay more for better planning, ' }, { t: 'but saying is not paying.', c: C.white }], 136, 858, 1200, 86, { f: 'semi', sz: 27, c: C.dtext, va: 'm' });
    L.ph('ph12', '[Replace or add Survey A/B figures.]', 1792, 882, { align: 'r', sz: 16, h: 38 });
    fx('wtp', 'wipe', 3500, 700, { dir: 'left' }); fx('wtpt', 'fade', 3900, 600); fx('ph12', 'fade', 4300, 500);
  }
  L.src('Source: Surveys, n = 28 (Jul 2026) and n = 56 (Review I).');

  // ---------------------------------------------------------------- 13
  L.slide({ transition: { type: 'fade', dur: 700 }, notes: L.notes('11:45–12:45 (1 min) · OPENS LOOP 3',
    '"Here\'s what I haven\'t proven. Does a game layer bring people back? And will venues join? A survey can\'t answer those, because people can\'t predict their own behaviour. So I designed experiments that measure what people do, not what they say."',
    'Slide 14. Transition: "But even if both hold, the market has to be worth it. So how big is it?"') });
  L.chrome('Stage 1 · Validation experiments', A2);
  L.title('Two things I have not proven yet, and the experiments built to prove them', { sz: 50 });
  label('npl', 'NOT PROVEN YET', 100, 262, { c: C.coral });
  fx('npl', 'fade', 300, 400);
  [['Will people come back because of a game layer?', ['H4', 'H5', 'H9']], ['Will venues join and stay?', ['H6', 'H7', 'H8']]].forEach(([q, hs], i) => {
    const y = 302 + i * 316, t0 = 400 + i * 350;
    rect(`np${i}`, 100, y, 600, 292, { r: 26, fill: C.white, line: { c: C.faint, w: 2.5, dash: 'dash' } });
    text(`npn${i}`, String(i + 1), 136, y + 26, 80, 70, { f: 'disp', sz: 60, c: C.faint, va: 'm' });
    L.icon(`npi${i}`, 'circle-help', 620, y + 32, 44, C.coral, 2);
    text(`npq${i}`, q, 136, y + 104, 520, 110, { f: 'semi', sz: 32, c: C.ink, lh: 1.2 });
    fx(`np${i}`, 'rise', t0, 600, { dy: 24 }); fx(`npn${i}`, 'fade', t0 + 200, 400); fx(`npi${i}`, 'pop', t0 + 300, 400); fx(`npq${i}`, 'fade', t0 + 250, 500);
    hs.forEach((h, j) => {
      chip(`nph${i}${j}`, h, 136 + j * 84, y + 222, { sz: 17, f: 'bold', fill: C.greyL, c: C.body, w: 70, h: 38 });
      fx(`nph${i}${j}`, 'pop', t0 + 500 + j * 90, 400);
    });
  });
  {
    const k = 0.78, ph = L.phone(762, 252, null, { k, p: 'ph13' });
    L.fxAll(ph.names, 'rise', 900, 900, { dy: 60 });
    const { sx, sy, sw } = ph, scr = [];
    const S = (o) => { add(o); scr.push(o.name); };
    S({ k: 'rect', name: 'wf', x: sx + sw / 2 - 62, y: sy + 50, w: 124, h: 28, r: 14, fill: C.greyL, t: 'WIREFRAME', f: 'bold', sz: 13, ls: 0.12, c: C.mute, align: 'c', va: 'm' });
    S({ k: 'rect', name: 'bk', x: sx + 18, y: sy + 96, w: sw - 36, h: 100, r: 18, fill: C.surf });
    S({ k: 'text', name: 'bkl', x: sx + 36, y: sy + 110, w: 200, h: 22, t: 'YOUR BOOKING', f: 'bold', sz: 12, ls: 0.12, c: C.mute, va: 'm' });
    S({ k: 'text', name: 'bkt', x: sx + 36, y: sy + 136, w: 160, h: 44, t: 'Bowling', f: 'semi', sz: 24, c: C.ink, va: 'm' });
    S({ k: 'text', name: 'bkp', x: sx + sw - 156, y: sy + 136, w: 120, h: 44, t: '₹600', f: 'disp', sz: 26, c: C.ink, align: 'r', va: 'm' });
    S({ k: 'text', name: 'bkq', x: sx + 20, y: sy + 216, w: sw - 40, h: 34, t: 'Pick one reward', f: 'semi', sz: 20, c: C.ink, va: 'm' });
    L.fxAll(scr, 'fade', 1500, 500);
    [['tag', '₹100 off'], ['sparkles', '500 XP'], ['badge-check', 'New-venue badge'], ['trophy', 'Top of friends’ leaderboard']].forEach(([ic, t], i) => {
      const y = sy + 264 + i * 76;
      rect(`ob${i}`, sx + 18, y, sw - 36, 62, { r: 16, fill: C.white, line: { c: i ? C.line : C.cy, w: 2 } });
      L.icon(`obi${i}`, ic, sx + 34, y + 18, 26, C.cyd, 2);
      text(`obt${i}`, t, sx + 72, y, sw - 100, 62, { f: 'semi', sz: 16, c: C.ink, va: 'm' });
      const t0 = 1800 + i * 160;
      fx(`ob${i}`, 'rise', t0, 450, { dy: 14 }); fx(`obi${i}`, 'pop', t0 + 100, 400); fx(`obt${i}`, 'fade', t0 + 80, 400);
    });
    text('obn', 'Choice test · wireframe, not live', sx + 18, sy + 580, sw - 36, 30, { f: 'semi', sz: 14, c: C.mute, align: 'c', va: 'm' });
    fx('obn', 'fade', 2600, 500);
  }
  label('exl', 'EXPERIMENTS READY', 1150, 262, { c: C.cyt });
  fx('exl', 'fade', 2400, 400);
  [['mouse-pointer-click', 'Choice test on a ₹600 bowling booking', '₹100 off · 500 XP · new-venue badge · top of the friends’ leaderboard', 302],
   ['mic', '51 venue interviews planned', '30-minute Mom Test guide and a one-page venue profile sheet', 466],
   ['hourglass', 'Bounsee prepaid-hours pilot', 'Measures how many bought weekday hours sell', 672],
   ['split', 'A/B test at the fest zone', 'Game look vs normal look', 808]].forEach(([ic, t, s, y], i) => {
    const b = badge(`exb${i}`, ic, 1150, y, 64, 'tint');
    text(`ext${i}`, t, 1240, y, 580, 40, { f: 'semi', sz: 25, c: C.ink, va: 'm' });
    text(`exs${i}`, s, 1240, y + 42, 580, 60, { sz: 19, c: C.body, lh: 1.3 });
    const t0 = 2500 + i * 280;
    L.fxAll(b, 'pop', t0, 450); fx(`ext${i}`, 'rise', t0 + 60, 500, { dy: 12 }); fx(`exs${i}`, 'fade', t0 + 160, 500);
  });
  L.ph('ph13', '[X] done so far', 1240, 572, { sz: 16, h: 36 });
  fx('ph13', 'pop', 3100, 450);
  L.src('Source: Td2 gamification research pack and venue interview guide.');

  // ---------------------------------------------------------------- 14
  L.slide({ notes: L.notes('12:45–13:45 (1 min)',
    '"Published numbers for this market disagree by ten times, so I didn\'t trust them. I built the size from the bottom up: how many venues I can reach, how often they get booked, and what people spend."',
    'Slide 15. Transition: "But a reachable market means nothing if someone already serves it. So who does?"') });
  L.chrome('Stage 1 · Market insights · Market sizing (opportunity assessment)', A2);
  L.title('The market is large, but my first slice is small and reachable.', { sz: 50 });
  {
    const cx = 480;
    [['TAM', 620, C.cyl, 0], ['SAM', 420, C.cyl2, 1], ['SOM', 220, CYG, 2]].forEach(([nm, d, f, i]) => {
      const y = 900 - d, t0 = 300 + i * 450;
      oval(`m${i}`, cx - d / 2, y, d, d, { fill: f, sh: i === 2 ? 'glow' : undefined });
      fx(`m${i}`, 'scale', t0, 800, { from: 0.4 });
      const ly = i === 2 ? y + 52 : y + 34;
      text(`ml${i}`, nm, cx - 100, ly, 200, 30, { f: 'bold', sz: 20, ls: 0.14, c: i === 2 ? C.white : C.cyt, align: 'c', va: 'm' });
      const p = L.ph(`mv${i}`, '[₹ _ Cr]', cx, ly + 38, { align: 'c', sz: 20, h: 42, pad: 36 });
      fx(`ml${i}`, 'fade', t0 + 400, 400); fx(p.name, 'pop', t0 + 500, 450);
    });
    fx('m2', 'pulse', 2400, 900, { by: 1.06 });
    text('mm', [{ t: 'Method (bottom-up): ', f: 'semi', c: C.ink }, { t: 'venues in reach × bookings per venue × average spend' }], 100, 912, 900, 34, { sz: 19, c: C.body, va: 'm' });
    fx('mm', 'fade', 1800, 600);
  }
  {
    const X = 1000, W = 820;
    const rowsI = [['60.7%', 'spend ₹500–2,000 per person per outing (n = 56)', C.cy], ['₹100–1,500', 'per visit: the range of venue prices', C.ink]];
    rowsI.forEach(([v, t, c], i) => {
      const y = 280 + i * 158, t0 = 1200 + i * 250;
      rect(`ic${i}`, X, y, W, 140, { r: 24, fill: C.surf });
      text(`icv${i}`, v, X + 36, y, 380, 140, { f: 'disp', sz: i ? 50 : 64, c, va: 'm', ls: -0.02 });
      text(`ict${i}`, t, X + 420, y, 370, 140, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.3 });
      fx(`ic${i}`, 'rise', t0, 600, { dy: 24 }); fx(`icv${i}`, 'fade', t0 + 200, 500); fx(`ict${i}`, 'fade', t0 + 300, 500);
    });
    rect('ic2', X, 596, W, 140, { r: 24, fill: C.surf });
    ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((d, j) => {
      const bx = X + 36 + j * 52, we = j >= 5;
      rect(`wk${j}`, bx, 596 + 44, 44, 52, { r: 12, fill: we ? C.cy : C.white, line: we ? undefined : { c: C.faint, w: 2, dash: 'dash' }, t: d, f: 'bold', sz: 17, c: we ? C.white : C.faint, align: 'c', va: 'm' });
      fx(`wk${j}`, 'pop', 1900 + j * 80, 400);
    });
    text('ict2', 'Demand is weekend-heavy; weekdays are idle', X + 420, 596, 370, 140, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.3 });
    fx('ic2', 'rise', 1700, 600, { dy: 24 }); fx('ict2', 'fade', 2000, 500);
    rect('vn', X, 762, W, 160, { r: 24, fill: C.white, line: { c: C.line, w: 2 } });
    rect('vb1', X + 36, 790, 38, 16, { r: 8, fill: C.faint });
    rect('vb2', X + 36, 818, 380, 16, { r: 8, fill: C.cy });
    text('vb1l', '1×', X + 84, 784, 80, 28, { f: 'bold', sz: 16, c: C.mute, va: 'm' });
    text('vb2l', 'up to 10×', X + 428, 812, 160, 28, { f: 'bold', sz: 16, c: C.cyt, va: 'm' });
    text('vnt', 'Published India LBE estimates differ up to 10×, so I sized bottom-up.', X + 36, 848, W - 72, 66, { f: 'semi', sz: 22, c: C.ink, lh: 1.25 });
    fx('vn', 'fade', 2600, 500); fx('vb1', 'wipe', 2800, 300, { dir: 'left' }); fx('vb2', 'wipe', 2900, 900, { dir: 'left' });
    fx('vb1l', 'fade', 2900, 300); fx('vb2l', 'fade', 3600, 400); fx('vnt', 'fade', 3200, 600);
  }
  L.src('Source: Bottom-up sizing [method]; survey n = 56; venue price reference (20 Oct 2026); Research Journey (market data variance).');

  // ---------------------------------------------------------------- 15
  L.slide({ notes: L.notes('13:45–14:45 (1 min)',
    '"District is growing fast, and that\'s good news: it proves people will book outings on an app. But look at the empty columns. Nobody helps a group decide together, nobody shows the wait before you leave, and nobody helps the venue on a Tuesday."',
    'Slide 16. Transition: "Therefore, I can\'t serve everyone at once. So who comes first?"') });
  L.chrome('Stage 1 · Competitor and substitute analysis', A2);
  L.title('Big apps help you find a venue. Nobody helps you plan with friends, or helps the venue fill a Tuesday.', { sz: 46 });
  {
    const NX = 100, NW = 560, CWc = 232, HY = 248, RY = 334, RH = 74, RG = 8;
    const cols = ['Discovery', 'Group\nplanning', 'Live crowd /\nwait', 'Rewards for\nreal visits', 'Tools that fill\nvenue weekdays'];
    cols.forEach((t, j) => {
      text(`th${j}`, t, NX + NW + j * CWc, HY, CWc, 70, { f: 'semi', sz: 18, c: C.body, align: 'c', va: 'm', lh: 1.2 });
      fx(`th${j}`, 'fade', 300 + j * 80, 400);
    });
    const R = [['District', 'Zomato’s going-out app · Jul–Sep 2026 orders ₹3,259 Cr, +58% YoY', 'F....'], ['BookMyShow', null, 'F....'],
      ['Swiggy Scenes', 'with Swiggy Dineout', 'F....'], ['Playo', 'sports only', 'H....'], ['Google Maps / Instagram', null, 'F.H..'],
      ['HANGOUT', 'Designed for all five · Sandbox today', 'FFFFF']];
    R.forEach(([nm, sub, marks], i) => {
      const y = RY + i * (RH + RG), me = i === 5, t0 = me ? 3000 : 600 + i * 120;
      rect(`tr${i}`, NX, y, NW + 5 * CWc, RH, { r: 16, fill: me ? CYG : C.surf, sh: me ? 'glow' : undefined });
      if (sub) {
        text(`tn${i}`, nm, NX + 30, y + 8, NW - 40, 34, { f: me ? 'disp' : 'semi', sz: 25, c: me ? C.white : C.ink, va: 'm' });
        text(`ts${i}`, sub, NX + 30, y + 42, NW - 40, 24, { sz: 15, c: me ? 'E6F8FD' : C.mute, va: 'm' });
        fx(`ts${i}`, 'fade', t0 + 200, 400);
      } else text(`tn${i}`, nm, NX + 30, y, NW - 40, RH, { f: 'semi', sz: 25, c: C.ink, va: 'm' });
      fx(`tr${i}`, me ? 'scale' : 'rise', t0, 600, me ? { from: 0.94 } : { dy: 16 }); fx(`tn${i}`, 'fade', t0 + 150, 400);
      [...marks].forEach((m, j) => {
        const cx = NX + NW + j * CWc + CWc / 2, cy = y + RH / 2, d = 30, nm2 = `tm${i}${j}`;
        const t1 = me ? 3300 + j * 120 : 1500 + j * 260 + i * 50;
        if (m === 'F') {
          oval(nm2, cx - d / 2, cy - d / 2, d, d, { fill: me ? C.white : C.cy });
          if (me) { L.icon(nm2 + 'c', 'check', cx - 10, cy - 10, 20, C.cyd, 3.2); fx(nm2 + 'c', 'pop', t1 + 80, 400); }
        } else if (m === 'H') {
          oval(nm2, cx - d / 2, cy - d / 2, d, d, { fill: C.white, line: { c: C.cy, w: 2.5 } });
          L.path(nm2 + 'h', cx - d / 2, cy - d / 2, d / 2, d, `M${d / 2} 0 A${d / 2} ${d / 2} 0 0 0 ${d / 2} ${d} Z`, { fill: C.cy });
          fx(nm2 + 'h', 'pop', t1 + 60, 400);
        } else oval(nm2, cx - d / 2, cy - d / 2, d, d, { fill: null, line: { c: 'C3CED9', w: 2.5 } });
        fx(nm2, 'pop', t1, 400);
      });
    });
    // legend + footnote
    const ly = 838;
    [['F', 'Yes'], ['H', 'Partly'], ['.', 'No']].forEach(([m, t], i) => {
      const x = 100 + i * 128, d = 20;
      if (m === 'F') oval(`lgm${i}`, x, ly + 4, d, d, { fill: C.cy });
      else if (m === 'H') { oval(`lgm${i}`, x, ly + 4, d, d, { fill: C.white, line: { c: C.cy, w: 2 } }); L.path(`lgm${i}h`, x, ly + 4, d / 2, d, `M${d / 2} 0 A${d / 2} ${d / 2} 0 0 0 ${d / 2} ${d} Z`, { fill: C.cy }); fx(`lgm${i}h`, 'fade', 2600, 400); }
      else oval(`lgm${i}`, x, ly + 4, d, d, { fill: null, line: { c: 'C3CED9', w: 2 } });
      text(`lgt${i}`, t, x + 30, ly, 90, 28, { f: 'semi', sz: 17, c: C.body, va: 'm' });
      fx(`lgm${i}`, 'fade', 2600, 400); fx(`lgt${i}`, 'fade', 2600, 400);
    });
    text('tfn', 'Qualitative assessment from public information.', 500, ly, 800, 28, { sz: 17, c: C.mute, va: 'm' });
    fx('tfn', 'fade', 2700, 400);
    label('sbl', 'SUBSTITUTES', 100, 890, { w: 200 });
    let sx = 270;
    [['house', 'Staying home'], ['footprints', 'Walk-ins'], ['messages-square', 'WhatsApp + Maps']].forEach(([ic, t], i) => {
      const w = L.tw(t, 18) + 74;
      rect(`sb${i}`, sx, 884, w, 42, { r: 21, fill: C.white, line: { c: C.line, w: 2 } });
      L.icon(`sbi${i}`, ic, sx + 16, 895, 20, C.mute, 2);
      text(`sbt${i}`, t, sx + 44, 884, w - 54, 42, { f: 'semi', sz: 18, c: C.body, va: 'm' });
      fx(`sb${i}`, 'pop', 3900 + i * 120, 400); fx(`sbi${i}`, 'pop', 3950 + i * 120, 400); fx(`sbt${i}`, 'fade', 3950 + i * 120, 400);
      sx += w + 14;
    });
    fx('sbl', 'fade', 3800, 400);
  }
  L.src('Source: Eternal (District) Q2 FY27 results; public app information (Dec 2026).');

  // ---------------------------------------------------------------- 16
  L.slide({ notes: L.notes('14:45–15:45 (1 min)',
    '"I can\'t serve everyone first. I start where the pain is sharpest and the venues are dense: young friend groups near the IT corridor. They\'re on UPI, they go out often, and they bring their friends."',
    'Slide 17. Transition: "But reaching them isn\'t enough. What exactly do I promise each side?"') });
  L.chrome('Stage 1 · Segmentation · Target customers · Positioning · Communication strategy', A2);
  L.title('I start with young friend groups near Hyderabad’s IT corridor.', { sz: 54, lines: 1 });
  {
    const COLX = [100, 700, 1300], CWd = 520;
    ['SEGMENT', 'POSITION', 'COMMUNICATE'].forEach((t, i) => {
      const x = COLX[i];
      oval(`sn${i}`, x, 252, 40, 40, { fill: CYG, t: String(i + 1), f: 'disp', sz: 20, c: C.white, align: 'c', va: 'm' });
      text(`sh${i}`, t, x + 54, 252, 400, 40, { f: 'bold', sz: 17, ls: 0.14, c: C.cyt, va: 'm' });
      fx(`sn${i}`, 'pop', 300 + i * 900, 400); fx(`sh${i}`, 'fade', 350 + i * 900, 400);
      if (i < 2) {
        L.icon(`sar${i}`, 'chevron-right', x + CWd + 10, 560, 60, C.cy, 2.6);
        fx(`sar${i}`, 'rise', 1100 + i * 900, 500, { dx: -20, dy: 0 });
      }
    });
    [['graduation-cap', 'College students'], ['briefcase', 'Young professionals'], ['gamepad-2', 'Gamers'], ['baby', 'Families with kids'],
     ['users', 'Couples and friend groups'], ['building-2', 'Corporate teams']].forEach(([ic, t], i) => {
      const y = 316 + i * 52;
      L.icon(`sgi${i}`, ic, 104, y + 9, 26, C.cyd, 2);
      text(`sgt${i}`, t, 146, y, 380, 44, { f: 'semi', sz: 22, c: C.ink, va: 'm' });
      fx(`sgi${i}`, 'pop', 400 + i * 90, 400); fx(`sgt${i}`, 'fade', 430 + i * 90, 400);
    });
    rect('tg', 100, 648, CWd, 282, { r: 26, fill: CYG, sh: 'glow' });
    L.icon('tgi', 'crosshair', 132, 674, 30, C.white, 2.2);
    text('tgl', 'FIRST TARGET', 174, 672, 300, 34, { f: 'bold', sz: 16, ls: 0.14, c: 'E6F8FD', va: 'm' });
    text('tgt', 'Friend groups aged 18–30 near the HITEC City / Gachibowli / Madhapur corridor, where 40–60 venues are within a short drive', 132, 720, CWd - 64, 150, { f: 'semi', sz: 22, c: C.white, lh: 1.3 });
    L.ph('tgp', '[Sai to confirm]', 132, 872, { sz: 15, h: 34 });
    fx('tg', 'rise', 1000, 700, { dy: 24 }); fx('tgi', 'pop', 1200, 400); fx('tgl', 'fade', 1200, 400); fx('tgt', 'fade', 1300, 600); fx('tgp', 'pop', 1600, 400);
    const PX = COLX[1];
    rect('pos', PX, 316, CWd, 614, { r: 28, fill: C.surf });
    L.icon('posq', 'quote', PX + 36, 352, 40, C.cy, 2.2);
    text('posl', 'POSITIONING STATEMENT', PX + 36, 410, 400, 28, { f: 'bold', sz: 15, ls: 0.14, c: C.mute, va: 'm' });
    text('post', [{ t: 'For young people who want great real-world outings without the hassle, ' }, { t: 'HANGOUT', c: C.cyt, f: 'disp' }, { t: ' is the gamified app to discover, book and play any activity: no queues, no guesswork.' }],
      PX + 36, 456, CWd - 72, 460, { f: 'semi', sz: 36, c: C.ink, lh: 1.28 });
    fx('pos', 'rise', 1300, 700, { dy: 24 }); fx('posq', 'pop', 1500, 400); fx('posl', 'fade', 1500, 400); fx('post', 'fade', 1650, 900);
    const MX = COLX[2];
    [['graduation-cap', 'Campus groups and ambassadors'], ['qr-code', 'Venue counter QR codes'], ['tent', 'The fest zone'], ['link', 'Group invite links'], ['camera', 'Local Instagram creators']].forEach(([ic, t], i) => {
      const y = 316 + i * 74;
      const b = badge(`ch${i}`, ic, MX, y, 54, 'tint');
      text(`cht${i}`, t, MX + 72, y, CWd - 72, 54, { f: 'semi', sz: 22, c: C.ink, va: 'm' });
      L.fxAll(b, 'pop', 2300 + i * 130, 400); fx(`cht${i}`, 'fade', 2340 + i * 130, 400);
    });
    rect('msg', MX, 726, CWd, 204, { r: 26, fill: INKG });
    text('msgl', 'MESSAGE', MX + 36, 750, 300, 28, { f: 'bold', sz: 15, ls: 0.14, c: C.sky, va: 'm' });
    text('msgt', 'Plan in 2 minutes.\nSkip the line.\nGet rewarded.', MX + 36, 788, CWd - 72, 130, { f: 'disp', sz: 32, c: C.white, lh: 1.2 });
    fx('msg', 'rise', 3100, 700, { dy: 24 }); fx('msgl', 'fade', 3300, 400); fx('msgt', 'fade', 3400, 600);
  }
  L.src('Source: Research Journey (STP); Concept Note (40–60 venues near the IT corridor).');

  // ---------------------------------------------------------------- 17
  L.slide({ notes: L.notes('15:45–16:45 (1 min)',
    '"For the group, the promise is an easy, rewarding outing. For the venue, it\'s cash for hours that would have stayed empty. If either promise breaks, the platform breaks."',
    'Slide 18. Transition: "But does it need a whole platform? I checked the simpler answers first."') });
  L.chrome('Stage 1 · Value proposition · Value proposition canvas', A2);
  L.title('One product, two promises: an easy outing for the group, filled hours for the venue.', { sz: 50 });
  const canvas = (p, x0, who, ic, map, prof, promise, t0, venue) => {
    const s = 340, ccx = x0 + 610, ccy = 572, r = 220, sy = ccy - s / 2, vx = 40;
    const b = badge(p + 'hb', ic, x0, 254, 52, venue ? 'ink' : 'solid');
    text(p + 'ht', who, x0 + 68, 254, 400, 52, { f: 'disp', sz: 30, c: C.ink, va: 'm' });
    L.fxAll(b, 'pop', t0, 400); fx(p + 'ht', 'fade', t0 + 60, 400);
    text(p + 'l1', 'VALUE MAP', x0, sy - 40, s, 26, { f: 'bold', sz: 13, ls: 0.14, c: C.mute, align: 'c', va: 'm' });
    text(p + 'l2', 'CUSTOMER PROFILE', ccx - 200, 318, 400, 26, { f: 'bold', sz: 13, ls: 0.14, c: C.mute, align: 'c', va: 'm' });
    fx(p + 'l1', 'fade', t0 + 200, 400); fx(p + 'l2', 'fade', t0 + 200, 400);
    rect(p + 'sq', x0, sy, s, s, { r: 18, fill: C.white, line: { c: C.cy, w: 3 } });
    line(p + 'sv', x0 + 132, sy, x0 + 132, sy + s, { c: C.cyl2, w: 2.5 });
    line(p + 'sh', x0 + 132, sy + s / 2, x0 + s, sy + s / 2, { c: C.cyl2, w: 2.5 });
    fx(p + 'sq', 'scale', t0 + 200, 600, { from: 0.85 }); fx(p + 'sv', 'wipe', t0 + 600, 400, { dir: 'down' }); fx(p + 'sh', 'wipe', t0 + 700, 400, { dir: 'left' });
    oval(p + 'ci', ccx - r, ccy - r, 2 * r, 2 * r, { fill: C.white, line: { c: venue ? C.ink : C.deep, w: 3 } });
    fx(p + 'ci', 'scale', t0 + 300, 600, { from: 0.85 });
    const vh = Math.sqrt(r * r - vx * vx);
    line(p + 'cv', ccx + vx, ccy - vh, ccx + vx, ccy + vh, { c: C.line, w: 2.5 });
    line(p + 'ch', ccx - r, ccy, ccx + vx, ccy, { c: C.line, w: 2.5 });
    fx(p + 'cv', 'wipe', t0 + 800, 400, { dir: 'down' }); fx(p + 'ch', 'wipe', t0 + 900, 400, { dir: 'left' });
    const blk = (n, lab, body, x, y, w, h, al, c, va) => {
      text(n, [{ t: lab + '\n', f: 'bold', sz: 12, ls: 0.12, c }, { t: body, f: 'semi', sz: 16, c: C.ink }], x, y, w, h, { lh: 1.28, align: al, pGap: 4, va });
      return n;
    };
    const items = [
      blk(p + 'm0', 'PRODUCTS & SERVICES', map[0], x0 + 16, sy + 22, 104, 300, 'l', C.cyt),
      blk(p + 'm1', 'GAIN CREATORS', map[1], x0 + 150, sy + 20, 176, 150, 'l', C.cyt),
      blk(p + 'm2', 'PAIN RELIEVERS', map[2], x0 + 150, sy + s / 2 + 18, 176, 150, 'l', C.cyt),
      blk(p + 'p0', 'CUSTOMER JOBS', prof[0], ccx + vx + 14, ccy - 70, 150, 140, 'l', C.deep, 'm'),
      blk(p + 'p1', 'GAINS', prof[1], ccx - 176, ccy - 146, 200, 132, 'c', C.green, 'b'),
      blk(p + 'p2', 'PAINS', prof[2], ccx - 176, ccy + 16, 200, 132, 'c', C.coral, 't')];
    items.forEach((n, i) => fx(n, 'fade', t0 + 1000 + i * 150, 500));
    L.icon(p + 'fit', 'arrow-left-right', x0 + s + 4, ccy - 21, 42, C.cy, 2.4);
    fx(p + 'fit', 'pop', t0 + 1900, 450);
    rect(p + 'pr', x0, 812, 830, 118, { r: 24, fill: venue ? C.surf : C.cyl });
    text(p + 'prl', 'THE PROMISE', x0 + 36, 828, 400, 26, { f: 'bold', sz: 15, ls: 0.14, c: venue ? C.mute : C.cyt, va: 'm' });
    text(p + 'prt', promise, x0 + 36, 856, 760, 60, { f: 'disp', sz: 32, c: C.ink, va: 'm' });
    fx(p + 'pr', 'rise', t0 + 2100, 600, { dy: 20 }); fx(p + 'prl', 'fade', t0 + 2300, 400); fx(p + 'prt', 'fade', t0 + 2350, 500);
  };
  canvas('u', 100, 'The group', 'users', ['HANGOUT app: plan, book, play', 'XP, Coins, off-peak deals', 'One shared plan, all-in price, wait shown first'],
    ['Choose, agree with the group, book, go, come back', 'Time saved, cost per head upfront, rewards', 'Scattered info, unknown budget, queues after travel'], 'An easy, rewarding outing.', 300, false);
  canvas('v', 990, 'The venue', 'store', ['Prepaid-hours deal, venue console', 'Upfront cash, new customers, automatic reconciliation', 'Bought hours fill weekdays; the customer list stays with the venue'],
    ['Fill weekday hours, know customers, run staff', 'Upfront cash for empty hours, new customers without ad spend, own customer list, automatic reconciliation', 'P1 dead weekdays, P3 no customer list, P7 apps keep the customer'], 'Cash for hours that would stay empty.', 1100, true);
  L.src('Source: Concept Note; Lean Business Model Canvas.');

  // ---------------------------------------------------------------- 18
  L.slide({ notes: L.notes('16:45–17:45 (1 min)',
    '"Before building anything, I asked: is there a simpler fix? A WhatsApp bot, a discount app, a queue tool. Each solved one piece and broke another. What survived is six pillars, each tied to a pain we proved."',
    'Slide 19. Transition: "So the solution is clear. But is this an industry worth entering?"') });
  L.chrome('Stage 1 · Probable solutions', A2);
  L.title('I considered four simpler solutions, and the evidence ruled each one out.', { sz: 50 });
  label('rjl', 'REJECTED', 100, 262);
  fx('rjl', 'fade', 300, 400);
  [['bot', 'WhatsApp bot', 'No live crowd data, no venue side'], ['percent', 'Discount marketplace', 'Deepens the price war, no loyalty'],
   ['list-ordered', 'Venue-only queue tool', 'Doesn’t bring new customers'], ['map-pin', 'Plain listing app', 'District already does it']].forEach(([ic, nm, why], i) => {
    const x = 100 + i * 435, y = 300, t0 = 400 + i * 200;
    rect(`rj${i}`, x, y, 415, 176, { r: 22, fill: C.greyL });
    L.icon(`rji${i}`, ic, x + 28, y + 26, 34, C.grey, 2);
    L.icon(`rjx${i}`, 'circle-x', x + 415 - 28 - 32, y + 26, 32, C.coral, 2.2);
    text(`rjn${i}`, nm, x + 28, y + 72, 370, 40, { f: 'semi', sz: 25, c: C.mute, va: 'm' });
    line(`rjs${i}`, x + 26, y + 93, x + 30 + L.tw(nm, 25), y + 93, { c: C.coral, w: 3 });
    text(`rjw${i}`, why, x + 28, y + 116, 370, 50, { sz: 19, c: C.mute, lh: 1.3 });
    fx(`rj${i}`, 'rise', t0, 500, { dy: 20 }); fx(`rji${i}`, 'fade', t0 + 100, 400); fx(`rjn${i}`, 'fade', t0 + 150, 400); fx(`rjw${i}`, 'fade', t0 + 250, 400);
    fx(`rjs${i}`, 'wipe', 1500 + i * 220, 400, { dir: 'left' }); fx(`rjx${i}`, 'pop', 1650 + i * 220, 400);
  });
  label('pll', 'WHAT SURVIVED: SIX PILLARS, EACH TIED TO A PAIN WE FOUND', 100, 512, { c: C.cyt, w: 1200 });
  L.icon('pla', 'arrow-down', 1790, 512, 28, C.cy, 2.4);
  fx('pll', 'fade', 2500, 400); fx('pla', 'rise', 2500, 500, { dy: -12 });
  [['activity', 'Crowd Energy', 'Live crowd and wait', '← H2', 0], ['users', 'Group planning', 'Decide together, split, book', '← H3', 0],
   ['compass', 'Smart discovery', 'Find places you would have missed', '← H1', 0], ['qr-code', 'Seamless booking', 'Booking and QR check-in', null, 0],
   ['trophy', 'Gamification', 'XP, Coins, 40 levels', '← H5, to test', 1], ['layout-dashboard', 'Venue console', 'Bookings, staff, live view, Ask window', '← P1–P7', 2]].forEach(([ic, nm, d, tag, st], i) => {
    const x = 100 + i * 290, y = 552, t0 = 2600 + i * 140;
    rect(`pl${i}`, x, y, 270, 330, { r: 24, fill: C.white, line: { c: C.cyl2, w: 2 }, sh: 'card' });
    const b = badge(`plb${i}`, ic, x + 24, y + 26, 60, 'solid');
    text(`pln${i}`, nm, x + 24, y + 104, 230, 40, { f: 'semi', sz: 24, c: C.ink, va: 'm' });
    text(`pld${i}`, d, x + 24, y + 148, 226, 90, { sz: 19, c: C.body, lh: 1.3 });
    fx(`pl${i}`, 'rise', t0, 600, { dy: 26 }); L.fxAll(b, 'pop', t0 + 150, 400); fx(`pln${i}`, 'fade', t0 + 200, 400); fx(`pld${i}`, 'fade', t0 + 260, 400);
    if (tag) {
      const c = chip(`plt${i}`, tag, x + 24, y + 266, { sz: 16, f: 'bold', fill: st === 1 ? C.amberL : st === 2 ? C.ink : C.cyl, c: st === 1 ? '8A5A00' : st === 2 ? C.white : C.cyt, h: 38 });
      fx(c.name, 'pop', 3700 + i * 110, 400);
    }
  });
  L.icon('ecb', 'lightbulb', 100, 902, 26, C.amber, 2.2);
  text('ect', 'One source of these ideas: the E-Cell IIT Hyderabad ideation event (20 participants, 3 solution concepts).', 136, 900, 1600, 30, { sz: 18, c: C.body, va: 'm' });
  fx('ecb', 'pop', 4300, 400); fx('ect', 'fade', 4300, 500);
  L.src('Source: Problem-solution mapping; E-Cell IIT Hyderabad event.');

  // ---------------------------------------------------------------- 19
  L.slide({ notes: L.notes('17:45–18:30 (45 s)',
    '"The forces say this is a hard industry for a plain aggregator: high rivalry, easy substitutes, price-sensitive users. But one force favours us. Most venues are small and owner-run, with no tools and no customer list. That\'s where I start."',
    'Slide 20. Transition: "Therefore, the question becomes whether I can execute. Here is what I have and what I don\'t."') });
  L.chrome('Stage 1 · PESTLE · Five forces · Firm positioning', A2);
  L.title('It’s a tough industry for a plain booking app, and a good one for what I’m building.', { sz: 50 });
  {
    const cx = 300, cy = 584, R = 196, shades = ['22CBF2', '00B4E6', '0099D4', '0089C2', '0079AD', '0B5FA5'];
    const P = [['P', 'Political', 'Game-zone safety rules tightened after the 2024 Rajkot fire'], ['E', 'Economic', 'Rising spend, but users chase discounts'],
      ['S', 'Social', 'Experience and FOMO culture among the young'], ['T', 'Technological', 'UPI, maps and recommenders are mature'],
      ['L', 'Legal', 'DPDP data privacy; RBI rules on stored-value credits'], ['E', 'Environmental', 'Weather and season shift demand']];
    P.forEach(([l, nm, v], k) => {
      const a0 = ((-90 + k * 60) * Math.PI) / 180, a1 = ((-30 + k * 60) * Math.PI) / 180;
      const pts = [[cx, cy], [cx + R * Math.cos(a0), cy + R * Math.sin(a0)], [cx + R * Math.cos(a1), cy + R * Math.sin(a1)]];
      const mnx = Math.min(...pts.map((q) => q[0])), mny = Math.min(...pts.map((q) => q[1]));
      const mxx = Math.max(...pts.map((q) => q[0])), mxy = Math.max(...pts.map((q) => q[1]));
      L.path(`hx${k}`, mnx, mny, mxx - mnx, mxy - mny, L.poly(pts.map((q) => [q[0] - mnx, q[1] - mny])), { fill: shades[k], line: { c: C.white, w: 5 } });
      const am = (a0 + a1) / 2, lr = R * 0.66;
      text(`hxl${k}`, l, cx + lr * Math.cos(am) - 30, cy + lr * Math.sin(am) - 30, 60, 60, { f: 'disp', sz: 40, c: C.white, align: 'c', va: 'm' });
      const t0 = 300 + k * 160;
      fx(`hx${k}`, 'pop', t0, 450); fx(`hxl${k}`, 'fade', t0 + 150, 300);
      const y = 270 + k * 104;
      rect(`pb${k}`, 520, y + 6, 40, 40, { r: 10, fill: shades[k], t: l, f: 'disp', sz: 21, c: C.white, align: 'c', va: 'm' });
      text(`pn${k}`, nm.toUpperCase(), 576, y, 380, 24, { f: 'bold', sz: 14, ls: 0.12, c: C.mute, va: 'm' });
      text(`pv${k}`, v, 576, y + 26, 384, 64, { f: 'semi', sz: 20, c: C.ink, lh: 1.25 });
      fx(`pb${k}`, 'pop', t0 + 900, 400); fx(`pn${k}`, 'fade', t0 + 950, 400); fx(`pv${k}`, 'rise', t0 + 950, 500, { dx: -14, dy: 0 });
    });
    oval('hxc', cx - 74, cy - 74, 148, 148, { fill: C.white, sh: 'card', t: 'PESTLE', f: 'bold', sz: 20, ls: 0.08, c: C.ink, align: 'c', va: 'm' });
    fx('hxc', 'scale', 1300, 500, { from: 0.6 });
  }
  {
    const X = 1040, TX = 1290, TW = 380;
    label('ffl', 'FIVE FORCES', X, 262);
    fx('ffl', 'fade', 2000, 400);
    [['Rivalry', 'HIGH', 1, C.coral], ['Substitutes', 'HIGH', 1, C.coral], ['Buyer power', 'HIGH', 1, C.coral], ['New entrants', 'MEDIUM', 0.6, C.amber]].forEach(([nm, lv, v, c], i) => {
      const y = 302 + i * 70, t0 = 2100 + i * 200;
      text(`fn${i}`, nm, X, y, 240, 40, { f: 'semi', sz: 22, c: C.ink, va: 'm' });
      rect(`ftk${i}`, TX, y + 13, TW, 14, { r: 7, fill: C.greyL });
      rect(`fb${i}`, TX, y + 13, TW * v, 14, { r: 7, fill: c });
      text(`fl${i}`, lv, TX + TW + 16, y, 1820 - TX - TW - 16, 40, { f: 'bold', sz: 16, ls: 0.1, c, align: 'r', va: 'm' });
      fx(`fn${i}`, 'fade', t0, 400); fx(`ftk${i}`, 'fade', t0, 300); fx(`fb${i}`, 'wipe', t0 + 100, 700, { dir: 'left' }); fx(`fl${i}`, 'fade', t0 + 600, 400);
    });
    {
      const y = 582, t0 = 2900;
      text('fn4', 'Supplier power', X, y, 240, 40, { f: 'semi', sz: 22, c: C.ink, va: 'm' });
      text('fl4', 'MIXED', X, y + 34, 240, 26, { f: 'bold', sz: 15, ls: 0.1, c: C.body, va: 'm' });
      [['Chains', 0.9, C.coral, 'HIGH'], ['Owner-run', 0.25, C.green, 'LOW']].forEach(([nm, v, c, lv], j) => {
        const yy = y + 4 + j * 34;
        rect(`fst${j}`, TX, yy + 8, TW, 12, { r: 6, fill: C.greyL });
        rect(`fsb${j}`, TX, yy + 8, TW * v, 12, { r: 6, fill: c });
        text(`fsl${j}`, `${lv} · ${nm.toLowerCase()}`, TX + TW + 12, yy, 1820 - TX - TW - 12, 28, { f: 'bold', sz: 14, c, align: 'r', va: 'm' });
        fx(`fst${j}`, 'fade', t0, 300); fx(`fsb${j}`, 'wipe', t0 + 100 + j * 150, 700, { dir: 'left' }); fx(`fsl${j}`, 'fade', t0 + 600 + j * 150, 400);
      });
      fx('fn4', 'fade', t0, 400); fx('fl4', 'fade', t0 + 100, 400);
    }
    rect('vd', X, 684, 780, 246, { r: 26, fill: C.cyl });
    text('vdt', [{ t: 'The wedge is the fragmented, owner-run venue: ' }, { t: '15 of the 19', c: C.cyt, f: 'disp' }, { t: ' I shortlisted.' }], X + 36, 704, 710, 80, { f: 'semi', sz: 25, c: C.ink, lh: 1.25 });
    for (let k = 0; k < 19; k++) {
      oval(`vdd${k}`, X + 36 + k * 30, 804, 22, 22, { fill: k < 15 ? C.cy : C.faint });
      fx(`vdd${k}`, 'pop', 3600 + k * 45, 300);
    }
    text('vdl', '15 owner-run · 4 chains', X + 36 + 19 * 30 + 6, 800, 170, 30, { f: 'semi', sz: 14, c: C.body, va: 'm' });
    const pc = chip('vdp', 'Positioning: differentiation focus', X + 36, 856, { sz: 18, fill: C.ink, c: C.white, h: 44 });
    fx('vd', 'rise', 3300, 600, { dy: 20 }); fx('vdt', 'fade', 3450, 500); fx('vdl', 'fade', 4500, 400); fx(pc.name, 'pop', 4700, 450);
  }
  L.src('Source: Research Journey (PESTLE, five forces); Strategy Documentary; Td2.');

  // ---------------------------------------------------------------- 20
  L.slide({ notes: L.notes('18:30–19:30 (1 min)',
    '"I\'ll be honest about what I have and what I don\'t. I have field knowledge and a working prototype. I don\'t have a technical co-founder yet. So I keep in-house what makes us different, venues, rewards and data, and buy in the rest."',
    'Slide 21, re-hook. Transition: "But all of this only matters if the numbers work. So, back to that Tuesday."') });
  L.chrome('Stage 1 · Competencies · In-house activities · Value chain', A2);
  L.title('What I bring, what I lack, and what I’ll buy in', { sz: 54, lines: 1 });
  [['S', 'STRENGTHS', 'Field research across real venues\nA working Sandbox PoC\nDesign and IA work done', C.greenL, C.green],
   ['W', 'WEAKNESSES', 'No technical co-founder yet\nTwo-sided cold start\nWillingness to pay unproven', C.coralL, C.coral],
   ['O', 'OPPORTUNITIES', 'Owner-run venues have no tools\nWeekday capacity is unsold', C.cyl, C.cyd],
   ['T', 'THREATS', 'District and BookMyShow expanding\nWell-funded rivals', C.amberL, 'B07A08']].forEach(([l, nm, body, f, c], i) => {
    const x = 100 + (i % 2) * 430, y = 222 + Math.floor(i / 2) * 250, t0 = 300 + i * 200;
    rect(`sw${i}`, x, y, 410, 230, { r: 24, fill: f });
    text(`swl${i}`, l, x + 26, y + 14, 60, 64, { f: 'disp', sz: 50, c, va: 'm' });
    text(`swn${i}`, nm, x + 86, y + 30, 300, 30, { f: 'bold', sz: 15, ls: 0.14, c, va: 'm' });
    text(`swb${i}`, body, x + 28, y + 88, 360, 130, { f: 'semi', sz: 20, c: C.ink, lh: 1.3, pGap: 8 });
    fx(`sw${i}`, 'scale', t0, 600, { from: 0.92 }); fx(`swl${i}`, 'pop', t0 + 150, 400); fx(`swn${i}`, 'fade', t0 + 200, 400); fx(`swb${i}`, 'fade', t0 + 250, 500);
  });
  [['IN-HOUSE', ['Venue onboarding', 'Product and design', 'Reward economy (XP, Coins)', 'Data and pricing of bought hours'], CYG, C.white],
   ['OUTSOURCED', ['Payments (gateway at about 2.36% per payment)', 'Cloud hosting', 'App development until a technical co-founder joins', 'Legal and IP filing'], INKG, C.white]].forEach(([h, rows, f, c], i) => {
    const x = 1000 + i * 420, t0 = 1300 + i * 500;
    rect(`ih${i}`, x, 222, 400, 52, { r: 16, fill: f, t: h, f: 'bold', sz: 17, ls: 0.14, c, align: 'c', va: 'm' });
    fx(`ih${i}`, 'pop', t0, 450);
    rows.forEach((t, j) => {
      const y = 290 + j * 104;
      rect(`ir${i}${j}`, x, y, 400, 92, { r: 16, fill: C.surf, t, f: 'semi', sz: 19, c: C.ink, va: 'm', inset: [0, 22, 0, 22], lh: 1.25 });
      fx(`ir${i}${j}`, 'rise', t0 + 150 + j * 110, 500, { dy: 14 });
    });
  });
  label('vcl', 'VALUE CHAIN', 100, 736);
  fx('vcl', 'fade', 2700, 400);
  {
    const fills = ['E6F8FD', 'C9EFFB', '7FDBF5', '22CBF2', '0089C2'], h = 128, w = 364, y = 776;
    [['Venue onboarding', null], ['Operations', 'booking, QR check-in'], ['Outbound', 'tickets, reminders'], ['Marketing', null], ['Service', null]].forEach(([nm, sub], i) => {
      const x = 100 + i * 339, dk = i >= 3;
      const d = i === 0 ? `M0 0 L${w - 34} 0 L${w} ${h / 2} L${w - 34} ${h} L0 ${h} Z` : `M0 0 L${w - 34} 0 L${w} ${h / 2} L${w - 34} ${h} L0 ${h} L34 ${h / 2} Z`;
      L.path(`vc${i}`, x, y, w, h, d, { fill: fills[i], line: { c: C.white, w: 4 } });
      const tx = x + (i === 0 ? 30 : 58);
      text(`vct${i}`, sub ? [{ t: nm + '\n', f: 'semi', sz: 23 }, { t: sub, sz: 17, f: 'body' }] : nm, tx, y, w - (i === 0 ? 70 : 96), h, { f: 'semi', sz: 23, c: dk ? C.white : C.ink, va: 'm', lh: 1.25 });
      fx(`vc${i}`, 'wipe', 2800 + i * 220, 500, { dir: 'left' }); fx(`vct${i}`, 'fade', 3000 + i * 220, 400);
    });
  }
  L.src('Source: Research Journey (SWOT); Strategy Documentary (VRIO); payment fee from Razorpay standard pricing.');
};
