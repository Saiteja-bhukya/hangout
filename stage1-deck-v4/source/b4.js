// Batch 4 · slides 46–58: reaching customers, costs, cash flow, funding, what is built, app design, first venues,
// the build path, the live test, protection, registration, the first partner and investor, and the close.
'use strict';
const path = require('path');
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
    const S = { solid: { fill: CYG, c: C.white }, tint: { fill: C.cyl, c: C.cyt }, grey: { fill: 'EEF2F6', c: C.mute }, deep: { fill: C.deep, c: C.white }, line: { fill: C.white, c: C.cyt, line: { c: C.cy, w: 1.5, dash: 'dash' } }, ink: { fill: C.ink, c: C.white } }[style];
    add({ k: 'rect', name, x, y, w, h, r: h / 2, fill: S.fill, line: S.line, t, f: 'bold', sz: 15, ls: 0.1, c: S.c, align: 'c', va: 'm' });
    return name;
  };
  const tagAfter = (name, lbl, x, y, d, sz = 17) => L.sample(name, x + Math.ceil(L.tw(lbl, sz, 'bold', 0.14)) + 16, y + 1, d);
  const still = (id) => path.resolve(L.clipsDir, id, 'still_6600.png');
  const SAY = (s) => s.replace(/\s+/g, ' ').trim();

  // =====================================================================
  // 46 · REACHING CUSTOMERS (owned channels, then the referral loop)
  L.slide({
    hold: 9800,
    notes: notes(SAY(`To reach the first customers, we start with channels we already own, under one campaign: more than movies, the whole outing, sorted.
      Walk-ins at venue counters are routed to the app, campus fests book games only on HANGOUT, Ride + Play follows once the ride-partner pitch is made, and creators come later.
      After that, every booking brings the next user through group invites and distance-based pricing, with a monthly cap on discounts.
      Next, what it costs to run.`), 'communication strategy, go-to-market'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · REACHING CUSTOMERS');
  title(['Owned channels bring the first users,', 'and every booking brings the next.'], { w: 1680 });
  {
    add({ k: 'rect', name: 'cbar', x: 120, y: 392, w: 1680, h: 76, r: 22, fill: INKG, sh: 'card' });
    badge('cbi', 'megaphone', 136, 404, 52, 'solid');
    text('cbt', [{ t: 'CAMPAIGN     ', f: 'bold', sz: 17, ls: 0.14, c: C.sky }, { t: 'More than movies. The whole outing, sorted.', f: 'semi', sz: 28, c: C.white }], 210, 392, 1560, 76, { va: 'm', lh: 1.1 });
    ['cbar', 'cbi', 'cbi_i', 'cbt'].forEach((n) => fx(n, 'rise', 250, 700, { dy: -40 }));
    // where the first users come from
    label('chl', 'WHERE THE FIRST USERS COME FROM', 122, 496, 520); fx('chl', 'fade', 750, 400);
    const CH = [['store', 'Venue counter QR and priority line', 'Walk-ins routed to the app'], ['graduation-cap', 'Campus fests', 'Games booked only on HANGOUT'], ['car', 'Ride + Play', 'With a ride partner, pitch planned'], ['video', 'Creators, later', 'On India’s arcade culture']];
    CH.forEach(([ic, h, d], i) => {
      const y = 536 + i * 104, t0 = 900 + i * 170;
      add({ k: 'rect', name: `cc${i}`, x: 120, y, w: 520, h: 92, r: 20, fill: C.surf });
      badge(`ccb${i}`, ic, 138, y + 18, 56, 'tint');
      text(`cch${i}`, h, 212, y + 12, 416, 36, { f: 'semi', sz: 23, c: C.ink, va: 'm', lh: 1.1 });
      text(`ccd${i}`, d, 212, y + 48, 416, 30, { sz: 19, c: C.body, va: 'm', lh: 1.1 });
      fx(`cc${i}`, 'pop', t0, 450); [`ccb${i}`, `ccb${i}_i`].forEach((n) => fx(n, 'pop', t0 + 80, 420));
      fx(`cch${i}`, 'fade', t0 + 160, 350); fx(`ccd${i}`, 'fade', t0 + 200, 350);
    });
    // the bracket gathers the four channels and flows into the loop
    const BX = 664, YM = 738, cx = 1060, cy = YM, R = 165, ND = 80;
    for (let i = 0; i < 4; i++) line(`bt${i}`, 640, 582 + i * 104, BX, 582 + i * 104, 1700 + i * 60, 'left', { c: C.cy, w: 3, dur: 200 });
    line('bv', BX, 582, BX, 894, 1950, 'up', { c: C.cy, w: 3, dur: 350 });
    line('ba', BX, YM, cx - R - ND / 2 - 10, YM, 2250, 'left', { c: C.cy, w: 3, dur: 400 });
    head('bah', cx - R - ND / 2 - 4, YM, 0, 14, C.cy, 2600);
    pill('bap', 'FIRST USERS', 686, YM - 17, 140, 34, 'solid'); fx('bap', 'pop', 2400, 420);
    // the loop
    add({ k: 'oval', name: 'ring', x: cx - R, y: cy - R, w: 2 * R, h: 2 * R, fill: null, line: { c: C.line, w: 3 } });
    fx('ring', 'fade', 2400, 500);
    const P = (a, r = R) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
    const vb = [2 * R + 40, 2 * R + 40], ox = cx - R - 20, oy = cy - R - 20;
    const loc = ([x, y]) => `${(x - ox).toFixed(1)} ${(y - oy).toFixed(1)}`;
    const tA = 2750, step = 520, T = 1800, spin = [];
    [180, 270, 360, 450].forEach((a, k) => {
      const a0 = a + 17, a1 = a + 73;
      add({ k: 'path', name: `arc${k}`, x: ox, y: oy, w: vb[0], h: vb[1], geom: 'custom', vb, paths: [{ d: `M${loc(P(a0))} A${R} ${R} 0 0 1 ${loc(P(a1))}`, fill: false }], fill: null, line: { c: C.cy, w: 6, round: true } });
      const [x, y] = P(a1), t = ((a1 + 90) * Math.PI) / 180;
      const tip = [x + 12 * Math.cos(t), y + 12 * Math.sin(t)], n = [Math.cos(t + Math.PI / 2), Math.sin(t + Math.PI / 2)];
      const b1 = [x - 8 * Math.cos(t) + 11 * n[0], y - 8 * Math.sin(t) + 11 * n[1]], b2 = [x - 8 * Math.cos(t) - 11 * n[0], y - 8 * Math.sin(t) - 11 * n[1]];
      add({ k: 'path', name: `ah${k}`, x: ox, y: oy, w: vb[0], h: vb[1], geom: 'custom', vb, paths: [{ d: `M${loc(tip)} L${loc(b1)} L${loc(b2)} Z` }], fill: C.cy, line: null });
      // the wheel reveal sweeps from 12 o'clock; start it early so the sweep reaches this arc on cue (left → top → right → bottom)
      const clock = (a + 90) % 360, start = tA + k * step - (clock / 360) * T;
      fx(`arc${k}`, 'wheel', start, T); fx(`ah${k}`, 'wheel', start, T);
      spin.push(`arc${k}`, `ah${k}`);
    });
    add({ k: 'text', name: 'hub', x: cx - 120, y: cy - 32, w: 240, h: 64, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 42, ls: -0.03, c: C.ink, align: 'c', va: 'm' });
    fx('hub', 'scale', 2450, 700, { from: 0.85 });
    const NODES = [
      [180, 'calendar-check', 'A friend books\nan outing', { x: 652, y: 632, w: 220, h: 56, align: 'r', va: 'b' }],
      [270, 'send', 'Group invites go out', { x: cx - 200, y: cy - R - ND / 2 - 40, w: 400, h: 30, align: 'c', va: 'b' }],
      [0, 'map-pin', 'A friend near\nthe venue books', { x: cx + R + ND / 2 + 14, y: cy - 28, w: 190, h: 56, align: 'l', va: 'm' }],
      [90, 'user-plus', 'A new user joins', { x: cx - 200, y: cy + R + ND / 2 + 10, w: 400, h: 30, align: 'c', va: 't' }],
    ];
    NODES.forEach(([a, ic, t, b], k) => {
      const [x, y] = P(a), t0 = tA + k * step - 140;
      badge(`fn${k}`, ic, x - ND / 2, y - ND / 2, ND, 'ring');
      fx(`fn${k}`, 'pop', t0, 480); fx(`fn${k}_i`, 'pop', t0 + 60, 480);
      text(`fl${k}`, t, b.x, b.y, b.w, b.h, { f: 'semi', sz: 21, c: C.ink, align: b.align, va: b.va, lh: 1.25 });
      fx(`fl${k}`, 'fade', t0 + 140, 400);
    });
    // side notes
    const SN = [['MONTHLY CAP', 'Total discount is capped each month'], ['MEASURE', 'Users acquired through a friend’s booking'], ['DISTANCE-BASED PRICING', 'Farther venues show a lower price, so a friend nearby books']];
    SN.forEach(([lb, t], i) => {
      const y = 516 + i * 150, t0 = 4800 + i * 200;
      add({ k: 'rect', name: `snb${i}`, x: 1500, y: y + 2, w: 4, h: i === 2 ? 112 : 88, r: 2, fill: C.cy });
      label(`snl${i}`, lb, 1522, y, 280, { sz: 15, c: C.cyt });
      text(`snt${i}`, t, 1522, y + 30, 270, 84, { sz: 20, c: C.ink, lh: 1.3 });
      fx(`snb${i}`, 'wipe', t0, 350, { dir: 'up' }); fx(`snl${i}`, 'fade', t0 + 80, 350); fx(`snt${i}`, 'rise', t0 + 120, 500, { dy: 12 });
    });
    // then the loop turns once
    spin.forEach((n) => fx(n, 'spin', 5000, 4400, { n: 1 }));
  }

  // =====================================================================
  // 47 · COSTS (start-up, monthly, and the ₹200 hour)
  L.slide({
    hold: 7800,
    notes: notes(SAY(`Running this is modest: start-up costs are about ₹75,000 one time, for the Elan zone set-up, branding and print, developer accounts and domain, and IP filings, and running costs are about ₹8,000 a month plus 2% payment fees. Of every ₹200 hour, ₹116.67 goes to the venue upfront, ₹25 funds the customer’s Adrenals and ₹4 is the payment fee, so ₹54.33 is left from the ₹83.33 we keep. Next, how sales and cash grow month by month.`), 'start-up expenses, operating expenses, cost sheet',
      ['start-up costs ≈ ₹75,000', 'monthly running costs ₹2,000, ₹4,000 and ₹2,000 (about ₹8,000)', 'the ₹200 hour split of ₹25 Adrenals, ₹4 payment fee and ₹54.33 left']),
  });
  chrome();
  eyebrow('DECEMBER 2026 · COSTS');
  title(['Start-up needs are modest, and every', 'hour sold leaves ₹54.33.'], { w: 1680 });
  {
    // start-up costs, one time
    add({ k: 'rect', name: 'pa', x: 120, y: 404, w: 900, h: 252, r: 28, fill: C.surf });
    fx('pa', 'fade', 250, 500);
    label('pal', 'START-UP COSTS · ONE TIME', 152, 428, 420, { c: C.cyt }); fx('pal', 'fade', 350, 400);
    const ca = L.counter('pan', '≈ ₹75,000', 150, 480, 80, { d: 500, dur: 1300, panel: 'pa', bg: C.surf, c: C.ink });
    L.sample('pas', 154, 594, ca.end - 200);
    ['Elan zone set-up', 'Branding and print', 'Developer accounts and domain', 'IP filings'].forEach((t, i) => {
      pill(`pp${i}`, t, 596, 430 + i * 54, 396, 42, 'tint'); fx(`pp${i}`, 'pop', 900 + i * 140, 400);
    });
    // monthly running costs
    add({ k: 'rect', name: 'pb', x: 120, y: 680, w: 900, h: 310, r: 28, fill: C.surf });
    fx('pb', 'fade', 1500, 500);
    label('pbl', 'MONTHLY RUNNING COSTS', 152, 702, 400, { c: C.cyt }); fx('pbl', 'fade', 1600, 400);
    tagAfter('pbs', 'MONTHLY RUNNING COSTS', 152, 702, 1700);
    [['server', 'Hosting and tools', '₹2,000'], ['megaphone', 'Marketing and content', '₹4,000'], ['car', 'Travel', '₹2,000']].forEach(([ic, t, v], i) => {
      const y = 748 + i * 56, t0 = 1800 + i * 260;
      add({ k: 'icon', name: `mi${i}`, x: 154, y: y + 12, s: 26, icon: ic, c: C.cyd, sw: 2.2 });
      text(`mt${i}`, t, 198, y, 520, 50, { sz: 22, c: C.ink, va: 'm', lh: 1.1 });
      text(`mv${i}`, v, 700, y, 288, 50, { f: 'semi', sz: 24, c: C.ink, align: 'r', va: 'm', lh: 1.1 });
      add({ k: 'line', name: `ml${i}`, x1: 152, y1: y + 52, x2: 988, y2: y + 52, c: C.line, w: 1.5 });
      fx(`mi${i}`, 'pop', t0, 380); fx(`mt${i}`, 'fade', t0 + 60, 350); fx(`mv${i}`, 'rise', t0 + 120, 420, { dy: 14 }); fx(`ml${i}`, 'wipe', t0, 400, { dir: 'left' });
    });
    text('mf', [{ t: 'About ₹8,000 fixed', f: 'semi', c: C.cyt }, { t: ', plus 2% payment fees', c: C.body }], 152, 930, 840, 40, { sz: 23, va: 'm', lh: 1.1 });
    fx('mf', 'rise', 2700, 500, { dy: 14 });
    // every ₹200 hour: one stacked bar, built from the bottom
    label('hl', 'EVERY ₹200 HOUR', 1062, 404, 300, { c: C.cyt }); fx('hl', 'fade', 2900, 400);
    tagAfter('hs', 'EVERY ₹200 HOUR', 1062, 404, 3000);
    const BX = 1214, BW = 136, Y0 = 444, Y1 = 964, G = 4, s = (Y1 - Y0 - 3 * G) / 200;
    const segs = [[116.67, C.deep, 10], [25, C.sky, 6], [4, C.grey, 3], [54.33, CYG, 10]];
    let y = Y1;
    const mid = [];
    segs.forEach(([v, col, r], i) => {
      const h = v * s;
      y -= h;
      add({ k: 'rect', name: `hb${i}`, x: BX, y, w: BW, h, r, fill: col });
      fx(`hb${i}`, 'wipe', 3100 + i * 420, i === 2 ? 200 : 520, { dir: 'down' });
      mid.push(y + h / 2);
      y -= G;
    });
    // labels at fixed heights, each with a short leader
    const LB = [
      [0, 790, [{ t: '₹116.67\n', f: 'semi', sz: 30, c: C.ink }, { t: 'to the venue, upfront', sz: 20, c: C.body }], 64],
      [1, 622, [{ t: '₹25  ', f: 'semi', sz: 24, c: C.ink }, { t: 'Adrenals for the customer', sz: 20, c: C.body }], 30],
      [2, 572, [{ t: '₹4  ', f: 'semi', sz: 24, c: C.ink }, { t: 'payment fee', sz: 20, c: C.body }], 30],
    ];
    LB.forEach(([i, ly, runs, lh]) => {
      const t0 = 3100 + i * 420 + 300, lc = i === 0 ? ly + 18 : ly + lh / 2;
      add({ k: 'line', name: `hll${i}`, x1: BX + BW + 6, y1: mid[i], x2: BX + BW + 32, y2: lc, c: C.faint, w: 2 });
      text(`hlt${i}`, runs, 1392, ly, 408, lh + 6, { va: i === 0 ? 't' : 'm', lh: 1.2 });
      fx(`hll${i}`, 'wipe', t0, 250, { dir: 'left' }); fx(`hlt${i}`, 'fade', t0 + 100, 400);
    });
    // ₹83.33 kept: a bracket over the top three segments
    const kTop = Y0, kBot = mid[1] + (25 * s) / 2;
    add({ k: 'line', name: 'kb', x1: 1192, y1: kTop, x2: 1192, y2: kBot, c: C.cyd, w: 3 });
    add({ k: 'line', name: 'kb1', x1: 1192, y1: kTop, x2: 1204, y2: kTop, c: C.cyd, w: 3 });
    add({ k: 'line', name: 'kb2', x1: 1192, y1: kBot, x2: 1204, y2: kBot, c: C.cyd, w: 3 });
    text('kbt', [{ t: '₹83.33\n', f: 'semi', sz: 28, c: C.cyd }, { t: 'kept', sz: 19, c: C.body }], 1040, (kTop + kBot) / 2 - 36, 138, 72, { align: 'r', va: 'm', lh: 1.15 });
    ['kb', 'kb1', 'kb2'].forEach((n) => fx(n, 'wipe', 4700, 400, { dir: 'up' })); fx('kbt', 'fade', 4850, 400);
    // ₹54.33 left, counted last
    const cl = L.counter('hln', '₹54.33', 1392, 446, 60, { d: 5100, dur: 1200, c: C.cyd });
    text('hls', 'left from every hour', 1392, 524, 408, 30, { sz: 20, c: C.body, va: 'm', lh: 1.1 });
    add({ k: 'line', name: 'hll3', x1: BX + BW + 6, y1: mid[3], x2: BX + BW + 32, y2: 486, c: C.faint, w: 2 });
    fx('hll3', 'wipe', 5000, 250, { dir: 'left' }); fx('hls', 'fade', cl.end - 300, 400);
  }

  // =====================================================================
  // 48 · CASH FLOW (hours sold, income statement, cash in hand)
  L.slide({
    hold: 8400,
    notes: notes(SAY(`With ₹54.33 from each hour, the forecast grows sales from one pack of 45 hours in January to five packs, 225 hours, in May.
      Monthly break-even is about 147 hours, so April is the first positive month, at plus ₹1,780, and May reaches plus ₹4,225.
      Cash in hand starts at ₹25,000 after start-up costs, dips to ₹15,670 in March and recovers to ₹21,675 by May.
      Next, how the business is funded, and the scenarios behind it.`), 'sales forecast, income and expenses, cash flow, break-even',
      ['hours sold 45, 90, 135, 180 and 225, with monthly break-even ≈ 147 hours', 'the 2027 income statement', 'cash in hand: ₹1,00,000 own funds, ₹25,000 after start-up costs, and the monthly cash line from ₹25,000 to ₹21,675']),
  });
  chrome();
  eyebrow('DECEMBER 2026 · CASH FLOW');
  title(['Sales grow to five packs a month, and the business', 'turns cash-positive in month four.'], { w: 1680 });
  {
    // hours sold
    label('hsl', 'HOURS SOLD', 122, 404, 200, { c: C.cyt }); fx('hsl', 'fade', 250, 400);
    tagAfter('hss', 'HOURS SOLD', 122, 404, 350);
    const B0 = 688, M = ['Jan', 'Feb', 'Mar', 'Apr', 'May'], V = [45, 90, 135, 180, 225], BE = 147;
    add({ k: 'line', name: 'hax', x1: 130, y1: B0, x2: 740, y2: B0, c: C.grey, w: 2 });
    fx('hax', 'wipe', 400, 400, { dir: 'left' });
    const yBE = B0 - BE;
    add({ k: 'line', name: 'hbe', x1: 130, y1: yBE, x2: 740, y2: yBE, c: C.ink, w: 2, dash: 'dash' });
    text('hbet', [{ t: 'Monthly break-even ', c: C.body }, { t: '≈ 147 hours', f: 'semi', c: C.ink }], 132, yBE - 34, 420, 28, { sz: 18, va: 'm', lh: 1.1 });
    fx('hbe', 'wipe', 500, 500, { dir: 'left' }); fx('hbet', 'fade', 650, 400);
    V.forEach((v, i) => {
      const x = 150 + i * 118, w = 80, t0 = 800 + i * 330, top = B0 - v;
      add({ k: 'rect', name: `hb${i}`, x, y: top, w, h: v, r: 8, fill: C.sky });
      fx(`hb${i}`, 'wipe', t0, 600, { dir: 'down' });
      if (v > BE) {
        add({ k: 'rect', name: `hd${i}`, x, y: top, w, h: v, r: 8, fill: C.cyd });
        fx(`hd${i}`, 'fade', t0 + Math.round(600 * (BE / v)), 220); // turns darker as it crosses the line
      }
      text(`hv${i}`, String(v), x, top + 6, w, 30, { f: 'semi', sz: 20, c: v > BE ? C.white : C.ink, align: 'c', va: 'm', lh: 1.1 });
      text(`hm${i}`, M[i], x - 10, B0 + 6, w + 20, 26, { sz: 18, c: C.mute, align: 'c', va: 'm', lh: 1.1 });
      fx(`hv${i}`, 'fade', t0 + 520, 300); fx(`hm${i}`, 'fade', t0, 300);
    });
    // income statement · 2027
    label('isl', 'INCOME STATEMENT · 2027', 802, 404, 400, { c: C.cyt }); fx('isl', 'fade', 2400, 400);
    tagAfter('iss', 'INCOME STATEMENT · 2027', 802, 404, 2450);
    const TX = 800, C0 = 340, CW = 132;
    M.forEach((m, j) => { text(`ih${j}`, m, TX + C0 + j * CW, 444, CW - 8, 30, { f: 'bold', sz: 16, ls: 0.1, c: C.mute, align: 'r', va: 'm', lh: 1.1 }); fx(`ih${j}`, 'fade', 2500, 400); });
    const ROWS = [
      ['Revenue', ['₹9,000', '₹18,000', '₹27,000', '₹36,000', '₹45,000'], 52],
      ['Cost of hours', ['₹5,250', '₹10,500', '₹15,750', '₹21,000', '₹26,250'], 52],
      ['Spread', ['₹3,750', '₹7,500', '₹11,250', '₹15,000', '₹18,750'], 52],
      ['Result after rewards and running costs', ['−₹5,555', '−₹3,110', '−₹665', '+₹1,780', '+₹4,225'], 66],
    ];
    let ry = 478;
    ROWS.forEach(([lb, vals, h], i) => {
      const t0 = 2650 + i * 240, last = i === ROWS.length - 1;
      if (last) add({ k: 'rect', name: 'irb', x: TX, y: ry + 2, w: 1000, h: h - 2, r: 14, fill: C.surf });
      add({ k: 'line', name: `il${i}`, x1: TX, y1: ry, x2: TX + 1000, y2: ry, c: C.line, w: 1.5 });
      text(`ir${i}`, lb, TX + 14, ry, C0 - 24, h, { f: last ? 'semi' : 'body', sz: 19, c: C.ink, va: 'm', lh: 1.2 });
      vals.forEach((v, j) => text(`iv${i}_${j}`, v, TX + C0 + j * CW, ry, CW - 8, h, { f: 'semi', sz: 19, c: last && v[0] === '+' ? C.cyt : last ? C.body : C.ink, align: 'r', va: 'm', lh: 1.1 }));
      [last ? 'irb' : null, `il${i}`, `ir${i}`, ...vals.map((_, j) => `iv${i}_${j}`)].filter(Boolean).forEach((n) => fx(n, 'fade', t0, 400));
      ry += h;
    });
    // cash in hand
    add({ k: 'line', name: 'cdv', x1: 120, y1: 734, x2: 1800, y2: 734, c: C.line, w: 1.5 });
    fx('cdv', 'wipe', 3600, 500, { dir: 'left' });
    label('csl', 'CASH IN HAND', 122, 752, 240, { c: C.cyt }); fx('csl', 'fade', 3700, 400);
    tagAfter('css', 'CASH IN HAND', 122, 752, 3750);
    text('cs1', [{ t: '₹1,00,000\n', f: 'disp', sz: 40, c: C.ink }, { t: 'own funds', sz: 19, c: C.body }], 122, 800, 330, 84, { lh: 1.15 });
    text('cs2', [{ t: '₹25,000\n', f: 'disp', sz: 40, c: C.ink }, { t: 'after start-up costs', sz: 19, c: C.body }], 122, 900, 330, 84, { lh: 1.15 });
    fx('cs1', 'rise', 3800, 500, { dy: 14 }); fx('cs2', 'rise', 3950, 500, { dy: 14 });
    const CM = ['Start', 'Jan', 'Feb', 'Mar', 'Apr', 'May'], CV = [25000, 19445, 16335, 15670, 17450, 21675];
    const X = (i) => 520 + i * 244, Y = (v) => 935 - (v - 15000) * (145 / 11000);
    const pts = CV.map((v, i) => [X(i), Y(v)]);
    const gx = 500, gy = 760, gw = 1300, gh = 230;
    const lp = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${(x - gx).toFixed(1)} ${(y - gy).toFixed(1)}`).join(' ');
    add({ k: 'path', name: 'carea', x: gx, y: gy, w: gw, h: gh, geom: 'custom', vb: [gw, gh], paths: [{ d: `${lp} L${(pts[5][0] - gx).toFixed(1)} ${940 - gy} L${(pts[0][0] - gx).toFixed(1)} ${940 - gy} Z` }], fill: { lin: 90, stops: [[0, C.cyl2], [1, C.white]] }, line: null });
    add({ k: 'path', name: 'cline', x: gx, y: gy, w: gw, h: gh, geom: 'custom', vb: [gw, gh], paths: [{ d: lp, fill: false }], fill: null, line: { c: C.cy, w: 4, round: true } });
    const tL = 4200, dL = 1700;
    fx('carea', 'wipe', tL, dL, { dir: 'left' }); fx('cline', 'wipe', tL, dL, { dir: 'left' });
    pts.forEach(([x, y], i) => {
      const t0 = tL + Math.round((dL * (x - pts[0][0])) / (pts[5][0] - pts[0][0])), be = i === 4, d = be ? 22 : 16;
      add({ k: 'oval', name: `cd${i}`, x: x - d / 2, y: y - d / 2, w: d, h: d, fill: be ? CYG : C.white, line: be ? { c: C.white, w: 3 } : { c: C.cy, w: 3 }, sh: be ? 'glow' : undefined });
      text(`cv${i}`, `₹${CV[i].toLocaleString('en-IN')}`, x - 70, y - 46, 140, 28, { f: 'semi', sz: 19, c: be || i === 5 ? C.cyt : C.ink, align: 'c', va: 'm', lh: 1.1 });
      text(`cm${i}`, CM[i], x - 60, 952, 120, 26, { sz: 17, c: C.mute, align: 'c', va: 'm', lh: 1.1 });
      fx(`cd${i}`, 'pop', t0, 350); fx(`cv${i}`, 'fade', t0 + 80, 350); fx(`cm${i}`, 'fade', t0, 350);
    });
    pill('cbe', 'BREAK-EVEN MONTH', pts[4][0] - 96, pts[4][1] - 92, 192, 34, 'solid');
    fx('cbe', 'rise', tL + Math.round((dL * (pts[4][0] - pts[0][0])) / (pts[5][0] - pts[0][0])) + 150, 550, { dy: -40 });
  }

  // =====================================================================
  // 49 · FUNDING (scenarios, checkpoints, the funding staircase)
  L.slide({
    hold: 7800,
    notes: notes(SAY(`That forecast sits inside three scenarios for January to May 2027, and we plan on the realistic one: about 1,650 users and 570 bookings. Three checkpoints keep us honest: sign-ups by the end of the fest, the first 27 hours of a pack sold by February, and 10% or more monthly repeat bookings in March and April. Own funds launch the business, about ₹5 lakh in year one, and the incubator, grants and investors scale it. Next, what is already built.`), 'scenarios, sources of funds'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · FUNDING');
  title(['Own funds launch the business; the incubator,', 'grants and partners scale it.'], { w: 1680 });
  {
    label('scl', 'SCENARIOS · JANUARY TO MAY 2027', 122, 404, 600, { c: C.cyt }); fx('scl', 'fade', 250, 400);
    const SX = 120, C0 = 210, CW = 240;
    add({ k: 'rect', name: 'scg', x: SX + C0 + CW + 6, y: 440, w: CW - 12, h: 192, r: 20, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'glow' });
    add({ k: 'rect', name: 'scb', x: SX + C0 + CW + 6, y: 440, w: CW - 12, h: 192, r: 20, fill: C.cyl });
    fx('scb', 'fade', 400, 400); fx('scg', 'fade', 1500, 600); // the realistic column glows
    ['Pessimistic', 'Realistic', 'Optimistic'].forEach((h, j) => {
      text(`sh${j}`, h, SX + C0 + j * CW, 450, CW, 40, { f: j === 1 ? 'bold' : 'semi', sz: 20, c: j === 1 ? C.cyt : C.mute, align: 'c', va: 'm', lh: 1.1 });
      fx(`sh${j}`, 'fade', 450 + j * 100, 400);
    });
    [['Users', ['≈ 580', '≈ 1,650', '≈ 4,050']], ['Bookings', ['≈ 106', '≈ 570', '≈ 1,990']]].forEach(([lb, vals], i) => {
      const y = 496 + i * 66, t0 = 750 + i * 250;
      add({ k: 'line', name: `sl${i}`, x1: SX, y1: y, x2: SX + C0 + 3 * CW, y2: y, c: C.line, w: 1.5 });
      text(`sr${i}`, lb, SX + 10, y, C0 - 20, 66, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.1 });
      vals.forEach((v, j) => text(`sv${i}_${j}`, v, SX + C0 + j * CW, y, CW, 66, { f: j === 1 ? 'disp' : 'semi', sz: j === 1 ? 34 : 26, c: j === 1 ? C.ink : C.body, align: 'c', va: 'm', lh: 1.1 }));
      [`sl${i}`, `sr${i}`, ...vals.map((_, j) => `sv${i}_${j}`)].forEach((n) => fx(n, 'fade', t0, 400));
    });
    label('ckl', 'CHECKPOINTS', 122, 670, 400, { c: C.cyt }); fx('ckl', 'fade', 1900, 400);
    [['user-plus', 'Sign-ups by the end of the fest'], ['package-check', 'First 27 hours of a pack sold by the end of February'], ['repeat', '10%+ monthly repeat bookings in March–April']].forEach(([ic, t], i) => {
      const y = 712 + i * 88, t0 = 2050 + i * 300;
      add({ k: 'rect', name: `ck${i}`, x: 120, y, w: 850, h: 74, r: 18, fill: C.surf });
      badge(`ckb${i}`, ic, 136, y + 11, 52, 'tint');
      text(`ckt${i}`, t, 206, y, 680, 74, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.2 });
      badge(`ckc${i}`, 'check', 910, y + 19, 36, 'solid');
      rise([`ck${i}`, `ckb${i}`, `ckb${i}_i`, `ckt${i}`], t0, 500, 0, -40);
      [`ckc${i}`, `ckc${i}_i`].forEach((n) => fx(n, 'pop', t0 + 350, 380)); // each one ticks in
    });
    // the funding staircase, built upward from own funds
    label('fsl', 'FUNDING STAIRCASE', 1062, 404, 400, { c: C.cyt }); fx('fsl', 'fade', 3100, 400);
    const ST = [
      ['Own funds', 'About ₹5 lakh in year one', 150],
      ['IITH incubator', 'Slide 56', 250],
      ['Seed grants', '', 350],
      ['Strategic investors', 'Slide 57', 450],
    ];
    ST.forEach(([h, d, ht], i) => {
      const x = 1060 + i * 186, w = 176, y = 990 - ht, t0 = 3300 + i * 330, dark = i === 0;
      add({ k: 'rect', name: `fs${i}`, x, y, w, h: ht, r: 18, fill: dark ? INKG : i === 3 ? CYG : i === 2 ? C.cyl2 : C.cyl, sh: dark ? 'card' : undefined });
      text(`fsh${i}`, h, x + 16, y + 16, w - 28, 60, { f: 'semi', sz: 22, c: dark || i === 3 ? C.white : C.ink, lh: 1.15 });
      if (d) text(`fsd${i}`, d, x + 16, y + (nLines(h, 22, 'semi', w - 28) > 1 ? 76 : 50), w - 24, 80, { sz: 17, c: dark ? C.faint : i === 3 ? C.white : C.body, lh: 1.3 });
      fx(`fs${i}`, 'wipe', t0, 500, { dir: 'down' }); fx(`fsh${i}`, 'fade', t0 + 300, 350); if (d) fx(`fsd${i}`, 'fade', t0 + 360, 350);
    });
    pill('fsn', 'NOW', 1076, 990 - 150 - 46, 76, 32, 'ink'); fx('fsn', 'pop', 3700, 400);
    // a light rising guide over the steps
    add({ k: 'line', name: 'fsa', x1: 1100, y1: 990 - 150 - 64, x2: 1700, y2: 990 - 450 - 40, c: C.cy, w: 2.5, dash: 'dash' });
    head('fsah', 1716, 990 - 450 - 46, -Math.atan2(300 - 24, 600), 14, C.cy, 4900);
    fx('fsa', 'wipe', 4600, 500, { dir: 'left' });
  }

  // =====================================================================
  // 50 · WHAT IS BUILT (information architecture)
  L.slide({
    hold: 7800,
    notes: notes(SAY(`What is already built is the information architecture: one system that connects customers and venues.
      It serves two user types: customers, through one app for discovery, planning, booking and rewards, and venue admins, through a console with three admin levels.
      The HANGOUT team is the master admin across all venues, each owner or manager has the same powers for their own venue, and staff get the roles and features the manager sets.
      Next, how each step of the outing is designed.`), 'information architecture'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · WHAT IS BUILT');
  title(['One system serves two user', 'types with three admin levels.'], { w: 960, sz: 60 });
  {
    const NUM = [['1', 'system', 'connects customers and venues'], ['2', 'user types', 'customers and venue admins'], ['3', 'admin levels', 'in the venue console']];
    NUM.forEach(([n, h, d], i) => {
      const x = 120 + i * 300, t0 = 400 + i * 320;
      L.counter(`bn${i}`, n, x, 404, 100, { d: t0, dur: 700, c: C.cy });
      text(`bnt${i}`, [{ t: h + '\n', f: 'semi', sz: 22, c: C.ink }, { t: d, sz: 19, c: C.body }], x + 78, 414, 210, 110, { lh: 1.3 });
      fx(`bnt${i}`, 'fade', t0 + 300, 400);
    });
    add({ k: 'rect', name: 'ca', x: 120, y: 560, w: 900, h: 96, r: 22, fill: C.surf });
    badge('cab', 'smartphone', 144, 580, 56, 'solid');
    text('cat', [{ t: 'Customer app\n', f: 'semi', sz: 24, c: C.ink }, { t: 'One app for discovery, planning, booking and rewards', sz: 19, c: C.body }], 220, 560, 780, 96, { va: 'm', lh: 1.3 });
    rise(['ca'], 1500, 600, 20); ['cab', 'cab_i'].forEach((n) => fx(n, 'pop', 1650, 400)); fx('cat', 'fade', 1700, 400);
    add({ k: 'rect', name: 'vc', x: 120, y: 676, w: 900, h: 314, r: 26, fill: C.surf });
    add({ k: 'icon', name: 'vci', x: 148, y: 700, s: 24, icon: 'store', c: C.deep, sw: 2.2 });
    label('vcl', 'VENUE CONSOLE', 182, 698, 400, { c: C.deep });
    rise(['vc'], 1900, 600, 20); fx('vci', 'pop', 2050, 380); fx('vcl', 'fade', 2050, 400);
    const LV = [['shield', 'Master admin', 'The HANGOUT team, across all venues', 'deep'], ['store', 'Venue owner or manager', 'Same powers, own venue only', 'deept'], ['users', 'Staff', 'Roles and features set by the manager', 'deept']];
    LV.forEach(([ic, h, d, st], i) => {
      const x = 148 + i * 292, y = 744, w = 244, hh = 222, t0 = 2300 + i * 450;
      add({ k: 'rect', name: `lv${i}`, x, y, w, h: hh, r: 20, fill: C.white, line: { c: i === 0 ? C.deep : C.line, w: 2 } });
      badge(`lvb${i}`, ic, x + 18, y + 18, 48, st);
      const n = maxLines(`lvh${i}`, h, 21, 'semi', w - 36, 2);
      text(`lvh${i}`, h, x + 18, y + 78, w - 30, 58, { f: 'semi', sz: 21, c: C.ink, lh: 1.2 });
      text(`lvd${i}`, d, x + 18, y + 84 + n * 26, w - 30, 70, { sz: 18, c: C.body, lh: 1.3 });
      rise([`lv${i}`], t0, 550, 20); [`lvb${i}`, `lvb${i}_i`].forEach((q) => fx(q, 'pop', t0 + 150, 380)); fx(`lvh${i}`, 'fade', t0 + 200, 350); fx(`lvd${i}`, 'fade', t0 + 250, 350);
      if (i < 2) {
        const ay = y + 42;
        line(`la${i}`, x + w + 6, ay, x + 292 - 14, ay, t0 + 380, 'left', { c: C.deep, w: 2.5, dur: 300 });
        head(`lah${i}`, x + 292 - 6, ay, 0, 11, C.deep, t0 + 600);
      }
    });
    // the two phones slide in from the right; the partner phone settles behind
    const pb = L.phone(1420, 248, { src: still('partner'), alt: 'The partner app home: live status Busy, today’s 49 bookings and revenue, and upcoming slots.' }, { k: 0.78, p: 'ph50b' });
    const pf = L.phone(1128, 168, { src: still('solve'), alt: 'The customer home screen: a greeting, a ready Go-karting and Bowling plan card, and nearby activities.' }, { k: 0.88, p: 'ph50a' });
    [pf.body, pf.bg, pf.scr, pf.isl].forEach((n) => fx(n, 'rise', 500, 1000, { dy: 0, dx: 160 }));
    [pb.body, pb.bg, pb.scr, pb.isl].forEach((n) => fx(n, 'rise', 900, 1100, { dy: 0, dx: 260 }));
    L.phoneCap('ph50cap', 1180, 952, 520, 1900);
  }

  // =====================================================================
  // 51 · APP DESIGN (every step of the outing)
  L.slide({
    hold: 7800,
    notes: notes(SAY(`Every step of that customer app already has a design.
      Before leaving, you see the crowd level and wait, posted by the venue; a ready-made plan then fits your time and budget, and the group votes in a room and splits the bill.
      At the venue, a QR check-in leads to levels and Adrenals.
      These screens are designed in Figma, a clickable prototype and demo are in progress, and next come the venues that have agreed to join.`), 'proof of concept (product design), solution walkthrough'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · APP DESIGN');
  title(['Every step of the outing is already designed.'], { w: 1680 });
  {
    const STEPS = [['compass', 'Discover'], ['activity', 'Check live'], ['route', 'Plan'], ['users', 'Decide together'], ['calendar-check', 'Book & check in'], ['trophy', 'Earn & relive']];
    const SY = 343, ND = 36;
    const bx = (i) => 120 + i * 288;
    STEPS.forEach(([ic, t], i) => {
      const x = bx(i), lit = i >= 1 && i <= 4, lw = Math.ceil(L.tw(t, 19, 'semi')), t0 = 300 + i * 110;
      add({ k: 'oval', name: `sn${i}`, x, y: SY - ND / 2, w: ND, h: ND, fill: C.white, line: { c: C.line, w: 2.5 } });
      add({ k: 'icon', name: `si${i}`, x: x + 9, y: SY - 9, s: 18, icon: ic, c: C.faint, sw: 2.2 });
      text(`st${i}`, t, x + ND + 10, SY - 15, lw + 10, 30, { f: 'semi', sz: 19, c: lit ? C.ink : C.mute, va: 'm', lh: 1.1 });
      fx(`sn${i}`, 'fade', t0, 300); fx(`si${i}`, 'fade', t0, 300); fx(`st${i}`, 'fade', t0 + 40, 300);
      if (i < 5) line(`sr${i}`, x + ND + 10 + lw + 18, SY, bx(i + 1) - 12, SY, t0 + 80, 'left', { c: C.line, w: 2.5, dur: 200 });
    });
    const PH = [
      ['live', 'Check live', 'Crowd level and wait, posted by the venue, before you leave', 'Venue page: a live crowd gauge at Moderate, a 5–10 minute wait and the best hours to visit.'],
      ['plan', 'Plan', 'A ready-made plan that fits your time and budget', 'Planner: 3 hours, a budget per person and Kondapur, with a route between two venues and the plan totals.'],
      ['poll', 'Decide together', 'Vote in a group room and split the bill', 'Group room: friends vote, Go-karting wins, the bill splits evenly and reminders go out.'],
      ['rewards', 'Book & check in, then earn', 'QR check-in, then levels and Adrenals', 'Check-in confirmed: a level bar with XP and a First Lap badge.'],
    ];
    const K = 0.5, PW = 414 * K, PY = 392;
    PH.forEach(([id, h, d, alt], i) => {
      const c = 330 + i * 420, t0 = 1100 + i * 650;
      const ph = L.phone(c - PW / 2, PY, { src: still(id), alt }, { k: K, p: `ph51${i}` });
      L.phoneIn(ph, t0, 80);
      // as each phone lands, its step lights up above
      const s = i + 1, x = bx(s);
      add({ k: 'oval', name: `sl${s}`, x, y: SY - ND / 2, w: ND, h: ND, fill: CYG, line: null, sh: 'glow' });
      add({ k: 'icon', name: `sli${s}`, x: x + 9, y: SY - 9, s: 18, icon: STEPS[s][0], c: C.white, sw: 2.2 });
      fx(`sl${s}`, 'pop', t0 + 800, 380); fx(`sli${s}`, 'pop', t0 + 840, 380);
      text(`pl${i}`, h, c - 200, PY + 868 * K + 12, 400, 30, { f: 'semi', sz: 21, c: C.ink, align: 'c', va: 'm', lh: 1.1 });
      maxLines(`pd${i}`, d, 18, 'body', 372, 2);
      text(`pd${i}`, d, c - 190, PY + 868 * K + 44, 380, 50, { sz: 18, c: C.body, align: 'c', lh: 1.3 });
      fx(`pl${i}`, 'fade', t0 + 850, 400); fx(`pd${i}`, 'fade', t0 + 950, 400);
    });
    L.phoneCap('ph51cap', 660, 936, 600, 4100);
    source('ph51ft', 'Designed in Figma; clickable prototype and demo in progress.', 122, 970, 900, 4300);
  }

  // =====================================================================
  // 52 · FIRST VENUES
  L.slide({
    hold: 7200,
    notes: notes(SAY(`Those screens will serve real venues: four have agreed to join, Bounsee in Sangareddy, the arcade zone at Hotel The Palace in Rudraram, and 4M Game Zone in both Patancheru and Sangareddy. Two box-cricket venues are in the pipeline. Our target is 10 or more venues by May 2027, so about four more remain to sign after the pipeline. Next, the build path that turns the design into a working product.`), 'supply-side validation'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · FIRST VENUES');
  title(['Four venues have agreed to join,', 'with more in the pipeline.'], { w: 1680 });
  {
    const VN = [['Bounsee', 'Activity venue · Sangareddy'], ['Hotel The Palace', 'Arcade zone · Rudraram'], ['4M Game Zone', 'Game zone · Patancheru'], ['4M Game Zone', 'Game zone · Sangareddy']];
    VN.forEach(([h, d], i) => {
      const x = 120 + (i % 2) * 850, y = 404 + Math.floor(i / 2) * 182, w = 830, hh = 164, t0 = 300 + i * 380;
      add({ k: 'rect', name: `vc${i}`, x, y, w, h: hh, r: 26, fill: C.surf });
      badge(`vb${i}`, 'store', x + 30, y + 40, 84, 'deep');
      text(`vh${i}`, h, x + 140, y + 38, 460, 46, { f: 'semi', sz: 32, c: C.ink, va: 'm', lh: 1.1 });
      text(`vd${i}`, d, x + 140, y + 88, 460, 36, { sz: 22, c: C.body, va: 'm', lh: 1.1 });
      pill(`va${i}`, 'AGREED', x + w - 170, y + 62, 138, 40, 'solid');
      fx(`vc${i}`, 'flip', t0, 550); [`vb${i}`, `vb${i}_i`].forEach((n) => fx(n, 'fade', t0 + 200, 350));
      fx(`vh${i}`, 'fade', t0 + 250, 350); fx(`vd${i}`, 'fade', t0 + 300, 350);
      fx(`va${i}`, 'scale', t0 + 450, 380, { from: 1.6 }); // the pill stamps on
    });
    label('ppl', 'PIPELINE', 122, 796, 300); fx('ppl', 'fade', 2000, 400);
    [0, 1].forEach((i) => { pill(`pp${i}`, 'Box-cricket venue', 122 + i * 248, 840, 232, 48, 'line'); fx(`pp${i}`, 'fade', 2100 + i * 150, 400); });
    label('tgl', 'TARGET BY MAY 2027', 702, 796, 400); fx('tgl', 'fade', 2400, 400);
    for (let i = 0; i < 10; i++) {
      const x = 702 + i * 68, st = i < 4 ? 'a' : i < 6 ? 'p' : 'e';
      add({ k: 'oval', name: `tc${i}`, x, y: 838, w: 52, h: 52, fill: st === 'a' ? CYG : C.white, line: st === 'a' ? null : st === 'p' ? { c: C.cy, w: 2.5, dash: 'dash' } : { c: C.grey, w: 2.5 } });
      fx(`tc${i}`, 'pop', 2550 + i * 110, 320);
    }
    text('tgn', [{ t: '10+', f: 'disp', sz: 64, c: C.ink }, { t: ' venues', f: 'semi', sz: 30, c: C.body }], 1404, 818, 400, 90, { va: 'm', lh: 1.1 });
    fx('tgn', 'rise', 3750, 600, { dy: 16 });
    [['a', 'Agreed'], ['p', 'Pipeline'], ['e', 'To sign']].forEach(([st, t], i) => {
      const x = 702 + i * 170;
      add({ k: 'oval', name: `lg${i}`, x, y: 914, w: 18, h: 18, fill: st === 'a' ? CYG : C.white, line: st === 'a' ? null : st === 'p' ? { c: C.cy, w: 2, dash: 'dash' } : { c: C.grey, w: 2 } });
      text(`lgt${i}`, t, x + 28, 908, 130, 30, { sz: 18, c: C.mute, va: 'm', lh: 1.1 });
      fx(`lg${i}`, 'fade', 3800, 400); fx(`lgt${i}`, 'fade', 3800, 400);
    });
  }

  // =====================================================================
  // 53 · BUILD PATH
  L.slide({
    hold: 7400,
    notes: notes(SAY(`With these venues agreed, the market research and the information architecture are complete, covering customer and venue needs.
      Wireframes will be complete by 10 December, the customer app first and then the venue console; by the end of December, a simple, production-ready app for the fest; and by March, the full app with levels, missions and XP.
      Every screen, the logo and the code are protected as they are built.
      Next, the first live test, at the fest.`), 'technical plan, product roadmap'),
  });
  chrome();
  eyebrow('JANUARY–MAY 2027 · BUILD PATH');
  title(['With the research and IA complete, the focus', 'now moves to building the product.'], { w: 1680 });
  {
    const NX = [330, 750, 1170, 1590], LY = 478, ND = 60, r = ND / 2 - 3;
    add({ k: 'rect', name: 'pt', x: 200, y: LY - 3, w: 1520, h: 6, r: 3, fill: C.line });
    add({ k: 'rect', name: 'pf', x: 200, y: LY - 3, w: NX[1] - 200, h: 6, r: 3, fill: CYG });
    fx('pt', 'fade', 250, 400); fx('pf', 'wipe', 450, 1100, { dir: 'left' });
    NX.forEach((x, i) => {
      const t0 = 500 + i * 300;
      if (i === 0) { badge('pn0', 'check', x - ND / 2, LY - ND / 2, ND, 'solid'); ['pn0', 'pn0_i'].forEach((n) => fx(n, 'pop', 800, 420)); return; }
      add({ k: 'oval', name: `pn${i}`, x: x - ND / 2, y: LY - ND / 2, w: ND, h: ND, fill: C.white, line: { c: i === 1 ? C.cy : C.grey, w: 3 } });
      if (i === 1) { // node 02 is half done
        add({ k: 'path', name: 'pnh', x: x - r, y: LY - r, w: 2 * r, h: 2 * r, geom: 'custom', vb: [2 * r, 2 * r], paths: [{ d: `M${r} 0 A${r} ${r} 0 0 0 ${r} ${2 * r} Z` }], fill: C.cyl2, line: null });
        fx('pnh', 'wipe', 1550, 400, { dir: 'left' });
      }
      text(`pnt${i}`, String(i + 1).padStart(2, '0'), x - ND / 2, LY - ND / 2, ND, ND, { f: 'bold', sz: 19, c: i === 1 ? C.cyt : C.mute, align: 'c', va: 'm', lh: 1 });
      fx(`pn${i}`, 'pop', t0 + 400, 420); fx(`pnt${i}`, 'fade', t0 + 480, 300);
    });
    const CD = [
      ['01 · DONE', 'Market research and IA', 'Covers customer and venue needs'],
      ['02 · BY 10 DECEMBER', 'Wireframes complete', 'Customer app first, then the venue console'],
      ['03 · BY END OF DECEMBER', 'An app for the fest', 'Simple and production-ready; clickable prototype and demo in progress'],
      ['04 · BY MARCH', 'The full app', 'Levels, missions and XP'],
    ];
    CD.forEach(([lb, h, d], i) => {
      const x = NX[i] - 200, y = 546, w = 400, hh = 244, t0 = 1700 + i * 300, dark = i === 0;
      add({ k: 'rect', name: `bc${i}`, x, y, w, h: hh, r: 26, fill: dark ? INKG : C.surf, line: i === 1 ? { c: C.cyl2, w: 2 } : null, sh: dark ? 'card' : undefined });
      label(`bcl${i}`, lb, x + 28, y + 28, w - 56, { sz: 15, c: dark ? C.sky : i === 1 ? C.cyt : C.mute });
      text(`bch${i}`, h, x + 28, y + 70, w - 56, 84, { f: 'semi', sz: 30, c: dark ? C.white : C.ink, lh: 1.15 });
      const n = nLines(h, 30, 'semi', w - 56);
      maxLines(`bcd${i}`, d, 20, 'body', w - 56, 4);
      text(`bcd${i}`, d, x + 28, y + 80 + n * 35, w - 56, 110, { sz: 20, c: dark ? C.faint : C.body, lh: 1.35 });
      rise([`bc${i}`], t0, 600, 28); fx(`bcl${i}`, 'fade', t0 + 200, 350); fx(`bch${i}`, 'fade', t0 + 250, 350); fx(`bcd${i}`, 'fade', t0 + 320, 350);
    });
    add({ k: 'rect', name: 'sb', x: 120, y: 830, w: 1680, h: 100, r: 24, fill: C.white, line: { c: C.cy, w: 2 } });
    badge('sbi', 'shield-check', 148, 852, 56, 'tint');
    text('sbt', 'Every screen, the logo and the code are protected as they are built', 226, 830, 1300, 100, { f: 'semi', sz: 26, c: C.ink, va: 'm', lh: 1.2 });
    text('sbs', 'slide 55', 1600, 830, 172, 100, { f: 'semi', sz: 20, c: C.cyt, align: 'r', va: 'm', lh: 1.1 });
    ['sb', 'sbi', 'sbi_i', 'sbt', 'sbs'].forEach((n) => fx(n, 'fade', 3200, 600));
  }

  // =====================================================================
  // 54 · LIVE TEST
  L.slide({
    hold: 8000,
    notes: notes(SAY(`That fest app meets its first live test at the HANGOUT zone at Elan & nVision, IIT Hyderabad, secured for 7 to 10 January 2027 with the fest team on a revenue-share basis; the final games list is confirmed by 13 December. Visitors sign up by QR, play, complete missions, follow a live leaderboard and get a partner-venue offer, with a team competition on 7 January. This tests H5, H8 and H9 through sign-ups, missions completed and partner-venue visits. Next, how we protect what we build.`), 'validation experiment, path to product–market fit'),
  });
  chrome();
  eyebrow('JANUARY 2027 · LIVE TEST');
  title(['The first live test is secured at Elan & nVision', 'on a revenue-share basis.'], { w: 1680 });
  {
    add({ k: 'rect', name: 'vk', x: 120, y: 400, w: 1130, h: 172, r: 26, fill: INKG, sh: 'card' });
    badge('vki', 'flag', 148, 444, 84, 'solid');
    label('vkl', 'VENUE · SECURED', 260, 424, 600, { c: C.sky });
    text('vkt', 'The HANGOUT zone at Elan & nVision, IIT Hyderabad', 260, 458, 960, 44, { f: 'semi', sz: 30, c: C.white, va: 'm', lh: 1.1 });
    text('vkd', '7–10 January 2027, with the fest team, on a revenue-share basis', 260, 506, 960, 36, { sz: 22, c: C.faint, va: 'm', lh: 1.1 });
    ['vk', 'vki', 'vki_i', 'vkl', 'vkt', 'vkd'].forEach((n) => fx(n, 'rise', 250, 700, { dy: -40 }));
    add({ k: 'rect', name: 'gk', x: 1274, y: 400, w: 526, h: 172, r: 26, fill: C.surf });
    add({ k: 'icon', name: 'gki', x: 1304, y: 426, s: 26, icon: 'gamepad-2', c: C.cyd, sw: 2.2 });
    label('gkl', 'GAMES', 1342, 424, 300, { c: C.cyt });
    text('gkt', 'Final list confirmed with the fest team by 13 December', 1304, 462, 470, 90, { f: 'semi', sz: 23, c: C.ink, lh: 1.3 });
    rise(['gk'], 700, 600, 20); fx('gki', 'pop', 850, 380); fx('gkl', 'fade', 850, 380); fx('gkt', 'fade', 950, 400);
    // what runs there: the flow lights up step by step
    add({ k: 'rect', name: 'wr', x: 120, y: 598, w: 1680, h: 216, r: 26, fill: C.white, line: { c: C.cy, w: 2 } });
    label('wrl', 'WHAT RUNS THERE · THE SIMPLE APP, LIVE', 152, 620, 800, { c: C.cyt });
    pill('wrp', 'TEAM COMPETITION ON 7 JANUARY', 1440, 618, 330, 38, 'deep');
    fx('wr', 'fade', 1200, 500); fx('wrl', 'fade', 1300, 400); fx('wrp', 'pop', 1450, 420);
    const FL = [['user-plus', 'QR sign-up'], ['gamepad-2', 'Play'], ['target', 'Missions'], ['trophy', 'Live leaderboard'], ['ticket', 'Partner-venue offer']];
    const FX = (i) => 300 + i * 330, FY = 712, FD = 68;
    add({ k: 'line', name: 'fln', x1: FX(0), y1: FY, x2: FX(4), y2: FY, c: C.line, w: 3 });
    add({ k: 'line', name: 'flp', x1: FX(0), y1: FY, x2: FX(4), y2: FY, c: C.cy, w: 3 });
    fx('fln', 'fade', 1500, 300); fx('flp', 'wipe', 1800, 2200, { dir: 'left' });
    FL.forEach(([ic, t], i) => {
      const x = FX(i), t0 = 1800 + i * 520;
      badge(`fo${i}`, ic, x - FD / 2, FY - FD / 2, FD, 'off');
      badge(`fs${i}`, ic, x - FD / 2, FY - FD / 2, FD, 'solid');
      text(`ft${i}`, t, x - 140, FY + FD / 2 + 8, 280, 30, { f: 'semi', sz: 21, c: C.ink, align: 'c', va: 'm', lh: 1.1 });
      [`fo${i}`, `fo${i}_i`].forEach((n) => fx(n, 'fade', 1500, 300));
      [`fs${i}`, `fs${i}_i`].forEach((n) => fx(n, 'pop', t0, 420));
      fx(`ft${i}`, 'fade', t0 + 80, 350);
    });
    // what it tests, and how it is measured
    add({ k: 'rect', name: 'wt', x: 120, y: 840, w: 820, h: 150, r: 26, fill: C.surf });
    label('wtl', 'WHAT IT TESTS', 152, 862, 400, { c: C.cyt });
    ['H5', 'H8', 'H9'].forEach((h, i) => { add({ k: 'oval', name: `wh${i}`, x: 152 + i * 86, y: 900, w: 72, h: 72, fill: CYG, t: h, f: 'bold', sz: 22, c: C.white, align: 'c', va: 'm' }); fx(`wh${i}`, 'pop', 4600 + i * 130, 400); });
    text('wtt', 'The three beliefs still open', 420, 900, 500, 72, { f: 'semi', sz: 23, c: C.ink, va: 'm', lh: 1.2 });
    fx('wt', 'fade', 4400, 400); fx('wtl', 'fade', 4450, 400); fx('wtt', 'fade', 5000, 400);
    add({ k: 'rect', name: 'ms', x: 964, y: 840, w: 836, h: 150, r: 26, fill: C.surf });
    label('msl', 'MEASURES', 996, 862, 400, { c: C.cyt });
    fx('ms', 'fade', 4500, 400); fx('msl', 'fade', 4550, 400);
    let mx = 996;
    ['Sign-ups', 'Missions completed', 'Partner-venue visits'].forEach((t, i) => {
      const w = Math.ceil(L.tw(t, 15, 'bold', 0.1)) + 44;
      pill(`mp${i}`, t, mx, 914, w, 46, 'tint'); fx(`mp${i}`, 'pop', 5000 + i * 150, 400);
      mx += w + 14;
    });
  }

  // =====================================================================
  // 55 · PROTECTION (five kinds of IP)
  L.slide({
    hold: 7800,
    notes: notes(SAY(`As we build and test, we protect five kinds of IP. The logo and name go for trademark by 24 December, the game-look screens as registered designs on 29 January and 5 March, before they are shown, and code, icons and art under copyright as each is finished. A provisional patent on sensorless crowd estimation is optional and under review, while pricing rules, the crowd model and venue data stay trade secrets. Next, how the startup is registered.`), 'IP strategy'),
  });
  chrome();
  eyebrow('DECEMBER 2026–MARCH 2027 · PROTECTION');
  title(['HANGOUT protects its brand, screens, code and', 'know-how with five kinds of IP.'], { w: 1680 });
  {
    const CX = [120, 560, 1110, 1450], CWs = [440, 550, 340, 350];
    ['WHAT WE PROTECT', 'TYPE OF IP', 'WHEN', 'STATUS'].forEach((h, j) => { label(`th${j}`, h, CX[j] + 16, 396, CWs[j] - 24, { sz: 15 }); fx(`th${j}`, 'fade', 250, 400); });
    const ROWS = [
      ['Logo and name', 'Trademark, classes 9, 41 and 42', 'Word mark after search; ‘Adrenals’ after the naming test', 'By 24 December', 'f', 'To file'],
      ['Game-look app screens', 'Registered designs', 'Batch 1: 8 screens; Batch 2: about 6', '29 January and 5 March', 'f', 'To file before they are shown'],
      ['App code, icons and art', 'Copyright', '', 'February–April', 'f', 'As each is finished'],
      ['Sensorless crowd and wait-time estimation', 'Provisional patent (optional)', '', '12 February, if the IITH IP cell agrees', 'r', 'Under review'],
      ['Pricing rules, crowd model and venue data', 'Trade secrets', '', 'Now', 'p', 'In place'],
    ];
    const RH = 86;
    ROWS.forEach(([a, b, b2, c, st, s], i) => {
      const y = 432 + i * RH, t0 = 450 + i * 280, ns = [];
      add({ k: 'rect', name: `rb${i}`, x: 120, y: y + 3, w: 1680, h: RH - 6, r: 18, fill: i % 2 ? C.white : C.surf }); ns.push(`rb${i}`);
      maxLines(`ra${i}`, a, 21, 'semi', CWs[0] - 40, 2);
      text(`ra${i}`, a, CX[0] + 16, y, CWs[0] - 32, RH, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.2 }); ns.push(`ra${i}`);
      text(`rt${i}`, b2 ? [{ t: b + '\n', f: 'semi', sz: 21, c: C.ink }, { t: b2, sz: 17, c: C.mute }] : b, CX[1] + 16, y, CWs[1] - 24, RH, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.3 }); ns.push(`rt${i}`);
      maxLines(`rw${i}`, c, 20, 'body', CWs[2] - 32, 2);
      text(`rw${i}`, c, CX[2] + 16, y, CWs[2] - 28, RH, { sz: 20, c: C.ink, va: 'm', lh: 1.25 }); ns.push(`rw${i}`);
      text(`rs${i}`, s, CX[3] + 48, y, CWs[3] - 56, RH, { sz: 20, c: st === 'p' ? C.cyt : C.body, f: st === 'p' ? 'semi' : 'body', va: 'm', lh: 1.25 }); ns.push(`rs${i}`);
      rise(ns, t0, 550, 0, -40);
      add({ k: 'oval', name: `rd${i}`, x: CX[3] + 18, y: y + RH / 2 - 9, w: 18, h: 18, fill: st === 'p' ? CYG : st === 'r' ? C.white : C.grey2, line: st === 'r' ? { c: C.cy, w: 2.5 } : st === 'f' ? { c: C.grey, w: 1.5 } : null, sh: st === 'p' ? 'glow' : undefined });
      fx(`rd${i}`, 'pop', t0 + 350, 380); // the status dots fill
    });
    const F1 = 'Route: IITH IP cell disclosure, then an exclusive licence to the startup';
    const F2 = 'App screens are registrable as designs since the NEC ruling';
    add({ k: 'icon', name: 'fi1', x: 124, y: 886, s: 26, icon: 'route', c: C.cyd, sw: 2.2 });
    text('ft1', F1, 166, 880, 1600, 38, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.1 });
    add({ k: 'icon', name: 'fi2', x: 124, y: 936, s: 26, icon: 'scale', c: C.cyd, sw: 2.2 });
    text('ft2', F2, 166, 930, 1000, 38, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.1 });
    const w2 = Math.ceil(L.tw(F2, 21, 'semi'));
    text('ft3', '(Calcutta High Court, 9 March 2026)', 166 + w2 + 10, 930, 600, 38, { sz: 19, c: C.mute, va: 'm', lh: 1.1 });
    ['fi1', 'ft1'].forEach((n) => fx(n, 'fade', 2100, 500)); ['fi2', 'ft2', 'ft3'].forEach((n) => fx(n, 'fade', 2300, 500));
  }

  // =====================================================================
  // 56 · REGISTRATION
  L.slide({
    hold: 8000,
    notes: notes(SAY(`To license that IP to itself, the startup must be registered through IIT Hyderabad’s incubator during the M.Tech. IITH’s Innovation and Startup Policy (2022) asks enrolled students to register only through an IITH incubator, with an Academic Section NOC approved by the guide, completed coursework and a technology-centred startup. Registered during the stay, IITH licenses the IP exclusively to the startup for equity, 3% for incubation and 2% for the licence; after graduating, the IP stays with IITH. Next, the first partner and investor to approach.`), 'registration and institutional plan'),
  });
  chrome();
  eyebrow('DECEMBER 2026–JANUARY 2027 · REGISTRATION');
  title(['The startup will be registered through IIT Hyderabad’s', 'incubator during the M.Tech, so it can license its own IP.'], { w: 1680, sz: 64 });
  {
    add({ k: 'rect', name: 'rq', x: 120, y: 392, w: 820, h: 384, r: 26, fill: C.surf });
    label('rql', 'WHAT IITH’S INNOVATION AND STARTUP POLICY (2022) REQUIRES', 150, 412, 770, { sz: 15, c: C.cyt });
    fx('rq', 'fade', 250, 500); fx('rql', 'fade', 350, 400);
    [['building-2', 'Enrolled students register only through an IITH incubator'], ['file-check', 'An Academic Section NOC, approved by the guide for PG students, before onboarding'], ['graduation-cap', 'Coursework complete, and the research topic in line with the startup'], ['cpu', 'The startup must be technology-centred']].forEach(([ic, t], i) => {
      const y = 456 + i * 80, t0 = 550 + i * 260;
      badge(`rqb${i}`, ic, 148, y + 2, 52, 'tint');
      maxLines(`rqt${i}`, t, 20, 'body', 690, 2);
      text(`rqt${i}`, t, 216, y - 2, 700, 60, { sz: 20, c: C.ink, va: 'm', lh: 1.3 });
      [`rqb${i}`, `rqb${i}_i`].forEach((n) => fx(n, 'pop', t0, 380)); fx(`rqt${i}`, 'rise', t0 + 80, 450, { dy: 0, dx: -30 });
    });
    label('wyl', 'WHY REGISTER DURING THE M.TECH', 982, 400, 800, { c: C.cyt }); fx('wyl', 'fade', 1700, 400);
    add({ k: 'rect', name: 'w1', x: 980, y: 440, w: 820, h: 152, r: 26, fill: C.white, line: { c: C.cy, w: 2.5 } });
    add({ k: 'rect', name: 'w1g', x: 980, y: 440, w: 820, h: 152, r: 26, fill: null, line: { c: C.cy, w: 2.5 }, sh: 'glow' });
    label('w1l', 'REGISTERED DURING THE STAY', 1012, 462, 600, { sz: 15, c: C.cyt });
    text('w1t', 'IITH licenses the IP exclusively to the startup, for equity', 1012, 494, 760, 40, { f: 'semi', sz: 24, c: C.ink, va: 'm', lh: 1.25 });
    text('w1s', 'iTIC: 3% for incubation + 2% for the licence', 1012, 542, 760, 30, { sz: 19, c: C.body, va: 'm', lh: 1.1 });
    rise(['w1'], 1850, 600, 24); fx('w1g', 'fade', 2400, 600); ['w1l', 'w1t', 'w1s'].forEach((n, k) => fx(n, 'fade', 2000 + k * 80, 400));
    add({ k: 'rect', name: 'w2', x: 980, y: 612, w: 820, h: 164, r: 26, fill: C.surf });
    label('w2l', 'REGISTERED AFTER GRADUATING', 1012, 636, 600, { sz: 15, c: C.mute });
    text('w2t', 'IP from work done at IITH stays with IITH', 1012, 676, 760, 70, { f: 'semi', sz: 24, c: C.body, va: 'm', lh: 1.25 });
    rise(['w2'], 2250, 600, 24); ['w2l', 'w2t'].forEach((n, k) => fx(n, 'fade', 2400 + k * 80, 400));
    // the sequence
    label('sql', 'THE SEQUENCE', 122, 812, 400, { c: C.cyt }); fx('sql', 'fade', 2900, 400);
    const SXs = [320, 747, 1173, 1600], SY = 866;
    add({ k: 'rect', name: 'sqt', x: SXs[0], y: SY - 2, w: SXs[3] - SXs[0], h: 4, r: 2, fill: C.cyl2 });
    fx('sqt', 'wipe', 3000, 1300, { dir: 'left' });
    [['THIS WEEK', 'IP disclosure and the guide’s NOC'], ['DECEMBER', 'Apply to iTIC'], ['JANUARY', 'Incubation, incorporation and IP licence'], ['THEN', 'DPIIT startup recognition']].forEach(([w, t], i) => {
      const x = SXs[i], t0 = 3000 + i * 420;
      add({ k: 'oval', name: `sqn${i}`, x: x - 14, y: SY - 14, w: 28, h: 28, fill: i === 0 ? CYG : C.white, line: i === 0 ? { c: C.white, w: 3 } : { c: C.cy, w: 3 }, sh: i === 0 ? 'glow' : undefined });
      label(`sqw${i}`, w, x - 200, SY + 24, 400, { sz: 15, c: C.cyt, align: 'c' });
      text(`sqd${i}`, t, x - 200, SY + 54, 400, 60, { f: 'semi', sz: 20, c: C.ink, align: 'c', lh: 1.25 });
      fx(`sqn${i}`, 'pop', t0, 380); fx(`sqw${i}`, 'fade', t0 + 80, 350); fx(`sqd${i}`, 'fade', t0 + 120, 350);
    });
  }

  // =====================================================================
  // 57 · PARTNER AND INVESTOR
  L.slide({
    hold: 7800,
    notes: notes(SAY(`Once registered, the first strategic partner and investor we plan to pitch is Rapido. Travel keeps people home and Adrenals can convert to ride credit through Ride + Play; Rapido now runs food delivery, matching our food rewards; and it raised US$240 million at a US$3 billion valuation in May 2026 and runs in 400+ cities. We pitch the Ride + Play pilot in February, after incorporation and the first design filing, then discuss investment from March to May. To close, the whole journey in one view.`), 'investor strategy, strategic partnership'),
  });
  chrome();
  eyebrow('FEBRUARY–MAY 2027 · PARTNER AND INVESTOR');
  title(['Rapido is the first strategic partner and investor', 'to approach, after registration and the first design filing.'], { w: 1680, sz: 64 });
  {
    add({ k: 'rect', name: 'wp', x: 120, y: 392, w: 880, h: 552, r: 26, fill: C.surf });
    label('wpl', 'WHY RAPIDO', 152, 414, 400, { c: C.cyt });
    fx('wp', 'fade', 250, 500); fx('wpl', 'fade', 350, 400);
    const WR = [
      ['car', [{ t: 'Travel keeps people home, and Adrenals convert to ride credit (Ride\u00a0+\u00a0Play)' }]],
      ['utensils', [{ t: 'Rapido now runs food delivery (Ownly), matching HANGOUT’s food rewards' }]],
      ['trending-up', [{ t: 'Raised US$240 million at a US$3 billion valuation in May 2026\n' }, { t: 'Prosus, WestBridge and Accel', f: 'body', sz: 18, c: C.mute }]],
      ['map-pin', [{ t: 'Operates in 400+ cities' }]],
    ];
    WR.forEach(([ic, runs], i) => {
      const y = 460 + i * 118, t0 = 550 + i * 280;
      add({ k: 'rect', name: `wr${i}`, x: 144, y, w: 832, h: 102, r: 20, fill: C.white });
      badge(`wrb${i}`, ic, 164, y + 23, 56, 'tint');
      maxLines(`wrt${i}`, runs[0].t.trim(), 21, 'semi', 680, 2);
      text(`wrt${i}`, runs, 240, y, 712, 102, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.3 });
      rise([`wr${i}`, `wrb${i}`, `wrb${i}_i`, `wrt${i}`], t0, 550, 0, -50);
    });
    source('wps', 'Funding and city figures from published coverage, May 2026', 122, 960, 900, 1800);
    // pitch sequence, a vertical timeline
    label('psl', 'PITCH SEQUENCE', 1042, 400, 300, { c: C.cyt }); fx('psl', 'fade', 1900, 400);
    pill('psp', 'RAPIDO (PITCH PLANNED)', 1530, 396, 270, 36, 'line'); fx('psp', 'pop', 2000, 400);
    const TX = 1062, TY = [480, 664, 848];
    add({ k: 'rect', name: 'pst', x: TX - 2, y: TY[0], w: 4, h: TY[2] - TY[0], r: 2, fill: C.cyl2 });
    fx('pst', 'wipe', 2150, 1500, { dir: 'up' });
    [['FEBRUARY', 'Ride + Play partnership pilot pitch', 'After incorporation and the Batch 1 design filing, so nothing unprotected is shown'],
      ['MARCH–MAY', 'Investment conversation', 'Backed by traction from the fest and partner venues'],
      ['LATER', 'Other strategic and angel investors', '']].forEach(([w, h, d], i) => {
      const y = TY[i], t0 = 2150 + i * 600, first = i === 0;
      add({ k: 'oval', name: `psn${i}`, x: TX - 16, y: y - 16, w: 32, h: 32, fill: C.white, line: { c: i === 2 ? C.grey : C.cy, w: 3 } });
      add({ k: 'oval', name: `psf${i}`, x: TX - 16, y: y - 16, w: 32, h: 32, fill: i === 2 ? C.grey2 : CYG, line: { c: C.white, w: 3 }, sh: first ? 'glow' : undefined });
      label(`psw${i}`, w, TX + 40, y - 16, 600, { sz: 15, c: i === 2 ? C.mute : C.cyt });
      text(`psh${i}`, h, TX + 40, y + 14, 700, 40, { f: 'semi', sz: 25, c: C.ink, va: 'm', lh: 1.15 });
      fx(`psn${i}`, 'pop', t0, 380); fx(`psf${i}`, 'fade', t0 + 300, 300); // nodes fill
      fx(`psw${i}`, 'fade', t0 + 80, 350); fx(`psh${i}`, 'fade', t0 + 120, 350);
      if (d) {
        maxLines(`psd${i}`, d, 19, 'body', 690, 2);
        text(`psd${i}`, d, TX + 40, y + 58, 700, 56, { sz: 19, c: C.body, lh: 1.3 });
        fx(`psd${i}`, 'fade', t0 + 200, 350);
      }
    });
  }

  // =====================================================================
  // 58 · CLOSING
  L.slide({
    hold: 8400,
    notes: notes(SAY(`To close, HANGOUT began with one meetup and aims for a lifestyle where activity zones feel like home.
      Friend groups stay home and venues sit empty on weekdays, so we give students and young professionals the whole outing in one app, with venues paid upfront.
      Our 357 data points confirmed every urgent belief, the business resells hours with no commission and turns cash-positive early, and next come the fest test, the app, IP, registration and partners.
      Thank you; I welcome your questions.`), 'conclusion'),
  });
  {
    L.video('vid_close', 'closing', 960, 0, 960, 1080, 'The city map from the cover: the dotted lines joining five friends to the central pin turn into solid accent lines one by one, and the pin pulses once.');
    fx('vid_close', 'fade', 500, 900);
    fx('vid_close', 'play', 2300);
    title(['From one meetup to a lifestyle', 'where activity zones', 'feel like home.'], { w: 820, sz: 60, y: 118, maxLines: 3 });
    const SM = [
      ['THE PROBLEM', 'Friend groups stay home; venues sit empty on weekdays'],
      ['WHOM WE SERVE', 'Students and young professionals in friend groups'],
      ['THE PROMISE', 'The whole outing in one app, with venues paid upfront'],
      ['THE EVIDENCE', '357 data points; every urgent belief confirmed, the rest in testing'],
      ['THE BUSINESS', 'Resale with no commission, a modest start, cash-positive early'],
      ['WHAT’S NEXT', 'The fest test, the app, IP, registration and partners'],
    ];
    SM.forEach(([lb, t], i) => {
      const x = 122 + Math.floor(i / 3) * 404, y = 362 + (i % 3) * 120, t0 = 500 + i * 280;
      label(`ml${i}`, lb, x, y, 370, { sz: 15, c: C.cyt });
      maxLines(`mt${i}`, t, 20, 'body', 366, 3);
      text(`mt${i}`, t, x, y + 30, 372, 80, { sz: 20, c: C.ink, lh: 1.3 });
      fx(`ml${i}`, 'fade', t0, 350); fx(`mt${i}`, 'rise', t0 + 60, 500, { dy: 14 });
    });
    add({ k: 'line', name: 'mdv', x1: 122, y1: 740, x2: 880, y2: 740, c: C.line, w: 1.5 });
    fx('mdv', 'wipe', 2200, 500, { dir: 'left' });
    add({ k: 'text', name: 'wm', x: 114, y: 760, w: 760, h: 120, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 104, ls: -0.035, c: C.ink, va: 'm' });
    text('wmt', 'Step out, together.', 122, 880, 760, 44, { f: 'semi', sz: 32, c: C.body, va: 'm', lh: 1.1 });
    text('wmc', 'Sai Teja Bhukya · em25mtech11005@iith.ac.in', 122, 940, 760, 32, { sz: 21, c: C.mute, va: 'm', lh: 1.1 });
    fx('wm', 'scale', 2400, 800, { from: 0.9 }); fx('wmt', 'fade', 2800, 500); fx('wmc', 'fade', 3000, 500);
  }
};
