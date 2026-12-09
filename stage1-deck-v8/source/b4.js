// Batch 4 · slides 46–58 (v6 numbering): reaching customers, who adopts first, costs, funding, what is built, app design, first venues,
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
      But which users should we reach first?`), 'communication strategy, go-to-market'),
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
  // 47 · WHO ADOPTS FIRST (technology adoption life cycle; segment areas follow the survey shares)
  L.slide({
    hold: 9000,
    notes: notes(SAY(`Grouping Survey 2 by visits in the last two months gives the adoption curve: 10% went out more than six times, 45% two to six times, 29% once and 16% not at all.
      We start with that 10% of early adopters, but our main focus is the late majority, the 29% who went out only once: win the once-a-trip crowd, and the groups ahead of them follow, with missions, weekday offers and group challenges turning them into regulars.
      These shares come from the same frequency question as the Survey 2 chart, so they repeat by design, the one exception to one home per number.
      Next, what it costs to run.`), 'diffusion of innovation, technology adoption life cycle, early adopters and beachhead'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · WHO ADOPTS FIRST');
  title(['We start with early adopters, but our main focus', 'is the late majority.'], { w: 1680, sz: 64 });
  {
    // a smooth bell curve; each segment's area under it matches its share (10 / 45 / 29 / 16)
    const X0 = 160, X1 = 1760, ZM = 2.6, SG = (X1 - X0) / (2 * ZM), BASE = 792, H = 286;
    const xz = (z) => 960 + z * SG, yx = (x) => BASE - H * Math.exp(-(((x - 960) / SG) ** 2) / 2);
    const Bz = [-1.2816, 0.1257, 0.9945], XB = [X0, ...Bz.map(xz), X1];
    const area = (name, xa, xb, fill) => {
      const top = Math.floor(yx(Math.max(Math.min(960, xb), xa))) - 2, w = xb - xa, h = BASE - top;
      let d = `M0 ${h}`;
      for (let x = xa; x <= xb + 0.01; x = Math.min(xb, x + 6)) { d += ` L${(x - xa).toFixed(1)} ${(yx(x) - top).toFixed(1)}`; if (x >= xb) break; }
      d += ` L${w.toFixed(1)} ${h} Z`;
      add({ k: 'path', name, x: xa, y: top, w, h, geom: 'custom', vb: [w, h], paths: [{ d }], fill, line: null });
    };
    add({ k: 'line', name: 'acb', x1: 140, y1: BASE, x2: 1780, y2: BASE, c: C.grey, w: 2 });
    fx('acb', 'fade', 300, 400);
    const SEG = [
      ['EARLY ADOPTERS', 'Went out more than 6 times\nin two months', '10%', CYG, C.cyd, C.cyt],
      ['EARLY MAJORITY', 'Went out 2–6 times', '45%', C.cyl2, C.ink, C.cyt],
      ['LATE MAJORITY', 'Went out once', '29%', C.sky, C.ink, C.cyt],
      ['LAGGARDS', 'Did not go out', '16%', C.grey2, C.mute, C.mute],
    ];
    const tS = (i) => 2000 + i * 600;
    SEG.forEach(([lb, g, v, fill, vc, lc], i) => {
      const xa = XB[i], xb = XB[i + 1], cx = (xa + xb) / 2, cw = xb - xa - 20, t0 = tS(i);
      area(`as${i}`, xa, xb, fill);
      fx(`as${i}`, 'wipe', t0, 650, { dir: 'up' });
      if (i === 3) { area('as3t', xa, xb, C.cyl); fx('as3t', 'wipe', t0, 650, { dir: 'up' }); }
      L.counter(`av${i}`, v, cx, BASE + 18, 56, { align: 'c', d: t0, dur: 1000, c: vc });
      text(`al${i}`, lb, cx - cw / 2, BASE + 90, cw, 26, { f: 'bold', sz: 17, ls: 0.14, c: lc, align: 'c', va: 'm', lh: 1.1 });
      text(`ag${i}`, g, cx - cw / 2, BASE + 118, cw, 48, { sz: 17, c: i === 3 ? C.mute : C.body, align: 'c', lh: 1.3 });
      fx(`al${i}`, 'fade', t0 + 200, 400); fx(`ag${i}`, 'fade', t0 + 260, 400);
      if (i) { add({ k: 'line', name: `asd${i}`, x1: xa, y1: BASE - 1, x2: xa, y2: yx(xa) + 1, c: C.white, w: 3 }); fx(`asd${i}`, 'fade', t0, 400); }
    });
    // the curve draws left to right, on top of the fills
    {
      const top = BASE - H - 3, w = X1 - X0, h = BASE - top;
      let d = '';
      for (let x = X0; x <= X1; x += 6) d += `${d ? ' L' : 'M'}${(x - X0).toFixed(1)} ${(yx(x) - top).toFixed(1)}`;
      add({ k: 'path', name: 'acv', x: X0, y: top, w, h, geom: 'custom', vb: [w, h], paths: [{ d, fill: false }], fill: null, line: { c: C.cyd, w: 3 } });
      fx('acv', 'wipe', 400, 1600, { dir: 'left' });
    }
    // START HERE drops onto the early adopters
    const px = 380, py = yx(px);
    add({ k: 'rect', name: 'pin', x: px - 92, y: py - 104, w: 184, h: 42, r: 21, fill: INKG, sh: 'card' });
    add({ k: 'icon', name: 'pin_i', x: px - 74, y: py - 94, s: 22, icon: 'map-pin', c: C.sky, sw: 2.2 });
    text('pin_t', 'START HERE', px - 46, py - 104, 130, 42, { f: 'bold', sz: 15, ls: 0.1, c: C.white, va: 'm', lh: 1.1 });
    add({ k: 'line', name: 'pin_s', x1: px, y1: py - 62, x2: px, y2: py - 8, c: C.ink, w: 2 });
    add({ k: 'oval', name: 'pin_d', x: px - 7, y: py - 7, w: 14, h: 14, fill: C.white, line: { c: C.ink, w: 3 } });
    ['pin', 'pin_i', 'pin_t', 'pin_s'].forEach((n) => fx(n, 'rise', 4500, 700, { dy: -90 }));
    fx('pin_d', 'pop', 5050, 400);
    // MAIN FOCUS: the bracket lands on the late majority only
    const bx0 = XB[2] + 12, bx1 = XB[3] - 12, by = 420;
    add({ k: 'path', name: 'brk', x: bx0, y: by, w: bx1 - bx0, h: 20, geom: 'custom', vb: [bx1 - bx0, 20], paths: [{ d: `M1.5 20 V1.5 H${(bx1 - bx0 - 1.5).toFixed(1)} V20`, fill: false }], fill: null, line: { c: C.cyd, w: 3 } });
    text('brkl', 'MAIN FOCUS · 29%', bx0 - 40, by - 40, bx1 - bx0 + 80, 30, { f: 'bold', sz: 17, ls: 0.14, c: C.cyt, align: 'c', va: 'm', lh: 1.1 });
    fx('brk', 'wipe', 5300, 600, { dir: 'left' }); fx('brkl', 'fade', 5500, 450);
    // arrows ripple outward from the late majority: first to the early majority, then on to the early adopters
    const arrow = (name, p0, c1, c2, p1, t0) => {
      const xs = [p0[0], c1[0], c2[0], p1[0]], ys = [p0[1], c1[1], c2[1], p1[1]];
      const ox = Math.min(...xs) - 4, oy = Math.min(...ys) - 4, w = Math.max(...xs) - ox + 4, h = Math.max(...ys) - oy + 4;
      const P = (p) => `${(p[0] - ox).toFixed(1)} ${(p[1] - oy).toFixed(1)}`;
      add({ k: 'path', name, x: ox, y: oy, w, h, geom: 'custom', vb: [w, h], paths: [{ d: `M${P(p0)} C${P(c1)} ${P(c2)} ${P(p1)}`, fill: false }], fill: null, line: { c: C.cyd, w: 2.5 } });
      fx(name, 'wipe', t0, 900, { dir: 'right' });
      head(`${name}h`, p1[0], p1[1], Math.atan2(p1[1] - c2[1], p1[0] - c2[0]), 13, C.cyd, t0 + 850);
    };
    const OX = 1170, OY = Math.round(yx(1170)) - 38;
    // the source: a dot on the late majority with rings that ripple out from it
    [0, 1, 2].forEach((k) => {
      const dd = 30 + k * 26;
      add({ k: 'oval', name: `rpl${k}`, x: OX - dd / 2, y: OY - dd / 2, w: dd, h: dd, fill: null, line: { c: C.cy, w: 2 } });
      fx(`rpl${k}`, 'scale', 5800 + k * 160, 500, { from: 0.3 }); fx(`rpl${k}`, 'out', 6300 + k * 160, 600);
    });
    add({ k: 'oval', name: 'rpd', x: OX - 8, y: OY - 8, w: 16, h: 16, fill: C.cyd, line: { c: C.white, w: 2.5 } });
    fx('rpd', 'pop', 5800, 400);
    arrow('ar0', [OX - 14, OY - 4], [1080, 488], [920, 474], [826, Math.round(yx(826)) - 18], 6050);
    arrow('ar1', [OX - 14, OY - 8], [1010, 428], [740, 410], [512, Math.round(yx(512)) - 24], 6400);
    add({ k: 'icon', name: 'arl_i', x: 124, y: 446, s: 26, icon: 'repeat', c: C.cyd, sw: 2.2 });
    text('arl', 'Win the once-a-trip crowd, and the groups ahead of them follow', 160, 440, 400, 96, { f: 'semi', sz: 19, c: C.cyt, lh: 1.32 });
    fx('arl_i', 'pop', 6900, 400); fx('arl', 'fade', 6950, 500);
    // the laggards fade to grey last
    fx('as3t', 'out', 7100, 900);
    const lx = 1600; // sits clear above the falling curve
    add({ k: 'rect', name: 'lgt', x: lx - 96, y: Math.round(yx(lx - 96)) - 48, w: 192, h: 34, r: 17, fill: C.white, line: { c: C.faint, w: 1.5, dash: 'dash' }, t: 'Not the focus now', f: 'semi', sz: 15, c: C.mute, align: 'c', va: 'm' });
    fx('lgt', 'fade', 7500, 500);
    source('acs', 'Grouped by visits in the last two months, from the frequency question in Survey 2.', 122, 976, 1200, 7700);
  }

  // =====================================================================
  // 48 · COSTS (one-time, fixed and variable: costs rise only when hours are sold)
  L.slide({
    hold: 7000,
    notes: notes(SAY(`Our costs rise only when hours are sold, and the fixed base is close to zero.
      One time: registering the company in Telangana, as a One Person Company or a private limited company, costs about ₹8,500 to 17,000 all-in, the Google Play account is a one-time US$25, and iTIC incubation is paid in equity, not cash.
      IP filing costs the startup nothing: IIT Hyderabad bears the filing cost when it files through its IP Facilitation Centre.
      The fixed costs are small: the Apple account only once the iOS app goes live, about ₹1,000 a year for the domain, free hosting tiers during the pilot, and no founder salary.
      Everything else rises only with sales: the prepaid venue hours, our biggest cost; Adrenals, paid from the spread with a monthly cap; the payment gateway fee; and marketing through campus, venue QR and friend invites instead of paid ads.
      So cash goes into venue hours, and each pack pays for itself by hour 27. Next, how the business is funded.`), 'start-up costs, fixed and variable costs, cost sheet'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · COSTS');
  title(['Costs rise only when hours are sold;', 'the fixed base is close to zero.'], { w: 1680 });
  {
    const COLS = [
      ['ONE-TIME', [
        ['building-2', 'Company registration in Telangana (One Person Company or Pvt Ltd)', 'about ₹8,500–17,000 all-in (the MCA fee is ₹0 up to ₹15 lakh capital; stamp duty, digital signature and CA fee extra)'],
        ['smartphone', 'Google Play developer account', 'US$25, once'],
        ['sprout', 'iTIC incubation', 'equity, not cash (3% incubation + 2% IP licence)'],
        ['shield-check', 'IP filings', '₹0 to the startup; filed through IIT Hyderabad’s IP Facilitation Centre'],
      ]],
      ['FIXED (SMALL)', [
        ['tablet-smartphone', 'Apple developer account', 'US$99 a year, only when the iOS app goes live'],
        ['globe', 'Domain', 'about ₹1,000 a year'],
        ['server', 'Hosting and database', 'free tiers during the pilot; paid plans only when usage grows'],
        ['user-round', 'Founder salary', '₹0'],
      ]],
      ['VARIABLE (RISES ONLY WITH SALES)', [
        ['clock', 'Prepaid venue hours', '₹5,250 per 45-hour pack, paid upfront (the biggest cost)'],
        ['flask-round', 'Adrenals', 'paid from the ₹83.33 spread, with a monthly cap'],
        ['credit-card', 'Payment gateway', '2% + GST per payment (0% for the first 90 days, up to ₹5 lakh)'],
        ['megaphone', 'Marketing', 'no paid ads; campus, venue QR and friend invites'],
      ]],
    ];
    const X0 = 120, GAP = 24, CW = Math.floor((1680 - 2 * GAP) / 3), PY = 398, PH = 486;
    const CY0 = PY + 66, CY1 = PY + PH - 16, CG = 10, SZ = 18, LH = 1.3, TW = CW - 32 - 92;
    COLS.forEach(([lb, items], j) => {
      const x = X0 + j * (CW + GAP), t0 = 300 + j * 650;
      add({ k: 'rect', name: `cp${j}`, x, y: PY, w: CW, h: PH, r: 28, fill: C.surf });
      label(`cpl${j}`, lb, x + 30, PY + 22, CW - 60, { c: C.cyt });
      fx(`cp${j}`, 'rise', t0, 700, { dy: 30 }); fx(`cpl${j}`, 'fade', t0 + 200, 400);
      // card heights follow their text; spare height is shared so each column fills the panel
      const nl = items.map(([, h, d]) => nLines(`${h}: ${d}`, SZ, 'semi', TW));
      const ch = nl.map((n) => n * SZ * LH + 30);
      const spare = (CY1 - CY0) - (ch.reduce((a, b) => a + b, 0) + CG * (items.length - 1));
      if (spare < 0) L.warn.push(`slide ${L.SI}: cost column ${j} overflows by ${Math.ceil(-spare)} px`);
      let y = CY0;
      items.forEach(([ic, h, d], i) => {
        const hh = Math.round(ch[i] + spare / items.length), big = j === 2 && i === 0, tc = t0 + 380 + i * 150;
        add({ k: 'rect', name: `cc${j}${i}`, x: x + 16, y, w: CW - 32, h: hh, r: 18, fill: C.white, line: big ? { c: C.cy, w: 2 } : { c: C.line, w: 1.5 } });
        add({ k: 'oval', name: `ci${j}${i}`, x: x + 32, y: y + hh / 2 - 20, w: 40, h: 40, fill: big ? C.cy : C.cyl });
        add({ k: 'icon', name: `ci${j}${i}_i`, x: x + 42, y: y + hh / 2 - 10, s: 20, icon: ic, c: big ? C.white : C.cyd, sw: 2.2 });
        text(`ct${j}${i}`, [{ t: `${h}: `, f: 'semi', c: C.ink }, { t: d, c: C.body }], x + 88, y, TW + 4, hh, { sz: SZ, va: 'm', lh: LH });
        fx(`cc${j}${i}`, 'rise', tc, 450, { dy: 12 }); fx(`ci${j}${i}`, 'pop', tc + 120, 380); fx(`ci${j}${i}_i`, 'pop', tc + 120, 380); fx(`ct${j}${i}`, 'fade', tc + 80, 400);
        y += hh + CG;
      });
    });
    // the bottom bar slides up last
    const BY = PY + PH + 22;
    add({ k: 'rect', name: 'cbb', x: 120, y: BY, w: 1680, h: 76, r: 22, fill: INKG, sh: 'card' });
    add({ k: 'icon', name: 'cbb_i', x: 150, y: BY + 24, s: 28, icon: 'clock', c: C.sky, sw: 2.2 });
    text('cbbt', [{ t: 'No paid ads, no salaries, no IP fees: ', f: 'semi', c: C.sky }, { t: 'cash goes into venue hours, and each pack pays for itself by hour 27 (slide 43).', c: C.white }], 196, BY, 1580, 76, { sz: 23, va: 'm', lh: 1.1 });
    ['cbb', 'cbb_i', 'cbbt'].forEach((n) => fx(n, 'rise', 2700 + 3 * 150 + 500, 700, { dy: 50 }));
  }

  // =====================================================================
  // 49 · FUNDING (v7: how the scenarios are calculated, the checkpoints, a three-step funding staircase)
  L.slide({
    hold: 8400,
    notes: notes(SAY(`We plan on the realistic one of three scenarios for January to May 2027, and here is how each is calculated. Users are 4,500 IIT Hyderabad students times the sign-up rate; bookings are users times the share who book times bookings each. In the realistic case, a 30% sign-up rate, the adoption used for SOM, gives about 1,350 users; 27% said yes outright to a new outing app on slide 23, and at two bookings each that is about 730 bookings. Elan & nVision visitors from outside IITH and venue walk-ins are not counted, so they are upside. Three checkpoints keep us honest: sign-ups by the end of the fest, the first 27 hours of a pack sold by the end of February, and 10% or more monthly repeat bookings in March and April. Own funds launch the business, about ₹5 lakh in year one, and angel and strategic investors scale it. Next, what is already built.`), 'scenarios, sources of funds', ['sign-up rates of 15%, 30% and 50%', 'shares who book of 15%, 27% and 40%', '1, 2 or 3 bookings each']),
  });
  chrome();
  eyebrow('DECEMBER 2026 · FUNDING');
  title(['Own funds launch the business; angel and', 'strategic investors scale it.'], { w: 1680 });
  {
    // the formula types in, line by line
    add({ k: 'rect', name: 'fmb', x: 120, y: 400, w: 880, h: 92, r: 18, fill: C.surf });
    fx('fmb', 'fade', 200, 400);
    [[['Users', ' = 4,500 IIT Hyderabad students × sign-up rate.']], [['Bookings', ' = users × share who book × bookings each (January–May 2027).']]].forEach(([[a, b]], i) => {
      text(`fm${i}`, [{ t: a, f: 'semi', c: C.ink }, { t: b, c: C.body }], 144, 412 + i * 34, 840, 32, { sz: 20, va: 'm', lh: 1.2 });
      fx(`fm${i}`, 'wipe', 400 + i * 700, 650, { dir: 'left' });
    });
    // the table fills row by row; the realistic column glows
    const SX = 120, C0 = 250, CW = 210, TY = 512, HH = 42;
    const ROWS = [
      ['Sign-up rate', ['15%', '30%', '50%'], 'the adoption used for SOM', 70, false],
      ['USERS', ['≈ 675', '≈ 1,350', '≈ 2,250'], '', 68, true],
      ['Share who book', ['15%', '27%', '40%'], 'said “yes” outright to a new outing app, slide 23', 88, false],
      ['Bookings each', ['1', '2', '3'], '', 60, false],
      ['BOOKINGS', ['≈ 100', '≈ 730', '≈ 2,700'], '', 68, true],
    ];
    const TH = HH + ROWS.reduce((a, r) => a + r[3], 0);
    add({ k: 'rect', name: 'scb', x: SX + C0 + CW + 6, y: TY - 4, w: CW - 12, h: TH + 8, r: 20, fill: C.cyl });
    add({ k: 'rect', name: 'scg', x: SX + C0 + CW + 6, y: TY - 4, w: CW - 12, h: TH + 8, r: 20, fill: null, line: { c: C.cy, w: 2.5 }, sh: 'glow' });
    fx('scb', 'fade', 1700, 400); fx('scg', 'fade', 3600, 600);
    ['Pessimistic', 'Realistic', 'Optimistic'].forEach((h, j) => {
      text(`sh${j}`, h, SX + C0 + j * CW, TY, CW, HH, { f: j === 1 ? 'bold' : 'semi', sz: 19, c: j === 1 ? C.cyt : C.mute, align: 'c', va: 'm', lh: 1.1 });
      fx(`sh${j}`, 'fade', 1750 + j * 80, 400);
    });
    let y = TY + HH;
    ROWS.forEach(([lb, vals, sub, h, res], i) => {
      const t0 = 2100 + i * 300, nm = [`sl${i}`, `sr${i}`];
      add({ k: 'line', name: `sl${i}`, x1: SX, y1: y, x2: SX + C0 + 3 * CW, y2: y, c: res ? C.faint : C.line, w: 1.5 });
      if (res) label(`sr${i}`, lb, SX + 10, y + (h - 28) / 2, C0 - 20, { sz: 17, c: C.ink });
      else text(`sr${i}`, lb, SX + 10, y, C0 - 20, h, { f: 'semi', sz: 19, c: C.body, va: 'm', lh: 1.1 });
      vals.forEach((v, j) => {
        const mid = j === 1, vh = mid && sub ? 30 : h, vy = mid && sub ? y + 10 : y;
        text(`sv${i}_${j}`, v, SX + C0 + j * CW, vy, CW, vh, { f: res ? (mid ? 'disp' : 'semi') : 'semi', sz: res ? (mid ? 32 : 25) : (mid ? 24 : 21), c: mid ? C.ink : C.body, align: 'c', va: 'm', lh: 1.1 });
        nm.push(`sv${i}_${j}`);
      });
      if (sub) { text(`ss${i}`, sub, SX + C0 + CW + 18, y + 42, CW - 36, h - 44, { sz: 13, c: C.cyt, align: 'c', lh: 1.25 }); nm.push(`ss${i}`); }
      nm.forEach((n) => fx(n, 'fade', t0, 400));
      y += h;
    });
    text('sfn', 'Elan & nVision visitors from outside IITH and venue walk-ins are not counted, so they are upside.', SX, y + 18, 880, 26, { sz: 16, c: C.mute, lh: 1.3 });
    fx('sfn', 'fade', 3700, 500);
    // the checkpoints tick in
    label('ckl', 'CHECKPOINTS', 1062, 404, 400, { c: C.cyt }); fx('ckl', 'fade', 4100, 400);
    [['user-plus', 'Sign-ups by the end of the fest'], ['package-check', 'First 27 hours of a pack sold by the end of February'], ['repeat', '10%+ monthly repeat bookings in March–April']].forEach(([ic, t], i) => {
      const yy = 442 + i * 68, t0 = 4250 + i * 300;
      add({ k: 'rect', name: `ck${i}`, x: 1060, y: yy, w: 740, h: 58, r: 16, fill: C.surf });
      badge(`ckb${i}`, ic, 1072, yy + 9, 40, 'tint');
      text(`ckt${i}`, t, 1126, yy, 600, 58, { f: 'semi', sz: 19, c: C.ink, va: 'm', lh: 1.2 });
      badge(`ckc${i}`, 'check', 1752, yy + 15, 28, 'solid');
      rise([`ck${i}`, `ckb${i}`, `ckb${i}_i`, `ckt${i}`], t0, 500, 0, 40);
      [`ckc${i}`, `ckc${i}_i`].forEach((n) => fx(n, 'pop', t0 + 350, 380)); // each one ticks in
    });
    // the funding staircase, built upward from own funds
    label('fsl', 'FUNDING STAIRCASE', 1062, 678, 400, { c: C.cyt }); fx('fsl', 'fade', 5300, 400);
    const ST = [
      ['Own funds', 'About ₹5 lakh in year one', 130],
      ['Angel investors', '', 196],
      ['Strategic investors', 'Slide 57', 262],
    ];
    ST.forEach(([h, d, ht], i) => {
      const x = 1060 + i * 252, w = 236, yy = 990 - ht, t0 = 5450 + i * 350, dark = i === 0, top = i === 2;
      add({ k: 'rect', name: `fs${i}`, x, y: yy, w, h: ht, r: 18, fill: dark ? INKG : top ? CYG : C.cyl2, sh: dark ? 'card' : undefined });
      text(`fsh${i}`, h, x + 18, yy + 16, w - 32, 34, { f: 'semi', sz: 22, c: dark || top ? C.white : C.ink, lh: 1.15 });
      if (d) text(`fsd${i}`, d, x + 18, yy + 52, w - 30, 56, { sz: 17, c: dark ? C.faint : C.white, lh: 1.3 });
      fx(`fs${i}`, 'wipe', t0, 500, { dir: 'down' }); fx(`fsh${i}`, 'fade', t0 + 300, 350); if (d) fx(`fsd${i}`, 'fade', t0 + 360, 350);
    });
    pill('fsn', 'NOW', 1078, 990 - 130 - 44, 76, 32, 'ink'); fx('fsn', 'pop', 5850, 400);
    // a light rising guide over the steps
    add({ k: 'line', name: 'fsa', x1: 1180, y1: 990 - 130 - 44, x2: 1700, y2: 990 - 262 - 44, c: C.cy, w: 2.5, dash: 'dash' });
    head('fsah', 1716, 990 - 262 - 48, -Math.atan2(132, 520), 14, C.cy, 6750);
    fx('fsa', 'wipe', 6450, 500, { dir: 'left' });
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
  }

  // =====================================================================
  // 51 · APP DESIGN (every step of the outing)
  L.slide({
    hold: 7800,
    notes: notes(SAY(`Every step of that customer app already has a design.
      Before leaving, you see the crowd level and wait, posted by the venue; a ready-made plan then fits your time and budget, and the group votes in a room and splits the bill.
      At the venue, a QR check-in leads to levels and Adrenals.
      These screens are designed in Figma, a clickable prototype and demo are in progress, and next come the venues that are on board.`), 'proof of concept (product design), solution walkthrough'),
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
    source('ph51ft', 'Designed in Figma; clickable prototype and demo in progress.', 122, 970, 900, 4300);
  }

  // =====================================================================
  // 52 · FIRST VENUES (v7: the pipeline is removed; the target row moves to the left edge)
  L.slide({
    hold: 6800,
    notes: notes(SAY(`Those screens will serve real venues, and four are on board: 4M Game Zone in Patancheru and in Sangareddy have signed, and Bounsee in Sangareddy and the arcade zone at Hotel The Palace in Rudraram have agreed to join. Our target is 10 or more venues by May 2027, so six more remain to sign. Next, the build path that turns the design into a working product.`), 'supply-side validation'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · FIRST VENUES');
  title(['Four venues are on board:', 'two have signed, two have agreed.'], { w: 1680 });
  {
    const VN = [['4M Game Zone', 'Game zone · Patancheru', 'SIGNED', 'deep'], ['4M Game Zone', 'Game zone · Sangareddy', 'SIGNED', 'deep'], ['Bounsee', 'Activity venue · Sangareddy', 'AGREED', 'lite'], ['Hotel The Palace', 'Arcade zone · Rudraram', 'AGREED', 'lite']];
    VN.forEach(([h, d, st, ps], i) => {
      const x = 120 + (i % 2) * 850, y = 404 + Math.floor(i / 2) * 182, w = 830, hh = 164, t0 = 300 + i * 380;
      add({ k: 'rect', name: `vc${i}`, x, y, w, h: hh, r: 26, fill: C.surf });
      badge(`vb${i}`, 'store', x + 30, y + 40, 84, 'deep');
      text(`vh${i}`, h, x + 140, y + 38, 460, 46, { f: 'semi', sz: 32, c: C.ink, va: 'm', lh: 1.1 });
      text(`vd${i}`, d, x + 140, y + 88, 460, 36, { sz: 22, c: C.body, va: 'm', lh: 1.1 });
      if (ps === 'deep') pill(`va${i}`, st, x + w - 170, y + 62, 138, 40, 'deep');
      else add({ k: 'rect', name: `va${i}`, x: x + w - 170, y: y + 62, w: 138, h: 40, r: 20, fill: C.cyl2, line: { c: C.sky, w: 1.5 }, t: st, f: 'bold', sz: 15, ls: 0.1, c: C.cyt, align: 'c', va: 'm' });
      fx(`vc${i}`, 'flip', t0, 550); [`vb${i}`, `vb${i}_i`].forEach((n) => fx(n, 'fade', t0 + 200, 350));
      fx(`vh${i}`, 'fade', t0 + 250, 350); fx(`vd${i}`, 'fade', t0 + 300, 350);
      fx(`va${i}`, 'scale', t0 + 450, 380, { from: 1.6 }); // the pill stamps on
    });
    const dotStyle = (st, lw) => ({ s: { fill: C.deep, line: null }, a: { fill: C.cyl2, line: { c: C.sky, w: lw } }, e: { fill: C.white, line: { c: C.grey, w: lw } } })[st];
    const X0 = 122;
    label('tgl', 'TARGET BY MAY 2027', X0, 796, 400); fx('tgl', 'fade', 2000, 400);
    for (let i = 0; i < 10; i++) {
      const x = X0 + i * 68, st = i < 2 ? 's' : i < 4 ? 'a' : 'e';
      add({ k: 'oval', name: `tc${i}`, x, y: 838, w: 52, h: 52, ...dotStyle(st, 2.5) });
      fx(`tc${i}`, 'pop', 2150 + i * 110, 320);
    }
    text('tgn', [{ t: '10+', f: 'disp', sz: 64, c: C.ink }, { t: ' venues', f: 'semi', sz: 30, c: C.body }], X0 + 702, 818, 400, 90, { va: 'm', lh: 1.1 });
    fx('tgn', 'rise', 3350, 600, { dy: 16 });
    [['s', 'Signed'], ['a', 'Agreed'], ['e', 'To sign']].forEach(([st, t], i) => {
      const x = X0 + i * 170;
      add({ k: 'oval', name: `lg${i}`, x, y: 914, w: 18, h: 18, ...dotStyle(st, 2) });
      text(`lgt${i}`, t, x + 28, 908, 130, 30, { sz: 18, c: C.mute, va: 'm', lh: 1.1 });
      fx(`lg${i}`, 'fade', 3400, 400); fx(`lgt${i}`, 'fade', 3400, 400);
    });
  }

  // =====================================================================
  // 53 · BUILD PATH
  L.slide({
    hold: 7400,
    notes: notes(SAY(`With these venues on board, the market research and the information architecture are complete, covering customer and venue needs.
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
  // 54 · LIVE TEST (v5: the team competition becomes an event card at the end of the flow; tests and measures are a matched pair)
  L.slide({
    hold: 8400,
    notes: notes(SAY(`That fest app meets its first live test at the HANGOUT zone at Elan & nVision, IIT Hyderabad, secured for 7 to 10 January 2027 with the fest team on a revenue-share basis; the final games list is confirmed by 13 December. Visitors sign up by QR, play, complete missions, follow a live leaderboard and get a partner-venue offer, with a team competition on 7 January. This tests H5, H8 and H9 through sign-ups, missions completed and partner-venue visits. Next, how we protect what we build.`), 'validation experiment, path to product–market fit'),
  });
  chrome();
  eyebrow('JANUARY 2027 · LIVE TEST');
  title(['The first live test is secured at Elan & nVision', 'on a revenue-share basis.'], { w: 1680 });
  {
    add({ k: 'rect', name: 'vk', x: 120, y: 400, w: 1130, h: 140, r: 26, fill: INKG, sh: 'card' });
    badge('vki', 'flag', 148, 428, 84, 'solid');
    label('vkl', 'VENUE · SECURED', 260, 410, 600, { c: C.sky });
    text('vkt', 'The HANGOUT zone at Elan & nVision, IIT Hyderabad', 260, 442, 960, 44, { f: 'semi', sz: 30, c: C.white, va: 'm', lh: 1.1 });
    text('vkd', '7–10 January 2027, with the fest team, on a revenue-share basis', 260, 490, 960, 36, { sz: 22, c: C.faint, va: 'm', lh: 1.1 });
    ['vk', 'vki', 'vki_i', 'vkl', 'vkt', 'vkd'].forEach((n) => fx(n, 'rise', 250, 700, { dy: -40 }));
    add({ k: 'rect', name: 'gk', x: 1274, y: 400, w: 526, h: 140, r: 26, fill: C.surf });
    add({ k: 'icon', name: 'gki', x: 1304, y: 418, s: 26, icon: 'gamepad-2', c: C.cyd, sw: 2.2 });
    label('gkl', 'GAMES', 1342, 416, 300, { c: C.cyt });
    text('gkt', 'Final list confirmed with the fest team by 13 December', 1304, 452, 470, 70, { f: 'semi', sz: 23, c: C.ink, lh: 1.3 });
    rise(['gk'], 700, 600, 20); fx('gki', 'pop', 850, 380); fx('gkl', 'fade', 850, 380); fx('gkt', 'fade', 950, 400);
    // what runs there: the flow lights up step by step and ends in the team competition
    const WY = 558, WH = 200;
    add({ k: 'rect', name: 'wr', x: 120, y: WY, w: 1680, h: WH, r: 26, fill: C.white, line: { c: C.cy, w: 2 } });
    label('wrl', 'WHAT RUNS THERE · THE SIMPLE APP, LIVE', 152, WY + 20, 800, { c: C.cyt });
    fx('wr', 'fade', 1200, 500); fx('wrl', 'fade', 1300, 400);
    const FL = [['user-plus', 'QR sign-up'], ['gamepad-2', 'Play'], ['target', 'Missions'], ['trophy', 'Live leaderboard'], ['ticket', 'Partner-venue offer']];
    const FX = (i) => 236 + i * 206, FY = WY + 112, FD = 64, EX = 1196, FEND = EX - 14, FDUR = 2400;
    add({ k: 'line', name: 'fln', x1: FX(0), y1: FY, x2: FEND, y2: FY, c: C.line, w: 3 });
    add({ k: 'line', name: 'flp', x1: FX(0), y1: FY, x2: FEND, y2: FY, c: C.cy, w: 3 });
    fx('fln', 'fade', 1500, 300); fx('flp', 'wipe', 1800, FDUR, { dir: 'left' });
    FL.forEach(([ic, t], i) => {
      const x = FX(i), t0 = Math.round(1800 + ((x - FX(0)) / (FEND - FX(0))) * FDUR - 60);
      badge(`fo${i}`, ic, x - FD / 2, FY - FD / 2, FD, 'off');
      badge(`fs${i}`, ic, x - FD / 2, FY - FD / 2, FD, 'solid');
      text(`ft${i}`, t, x - 110, FY + FD / 2 + 6, 220, 30, { f: 'semi', sz: 20, c: C.ink, align: 'c', va: 'm', lh: 1.1 });
      [`fo${i}`, `fo${i}_i`].forEach((n) => fx(n, 'fade', 1500, 300));
      [`fs${i}`, `fs${i}_i`].forEach((n) => fx(n, 'pop', t0, 420));
      fx(`ft${i}`, 'fade', t0 + 80, 350);
    });
    // the event card: a calendar tile (flips in), then the trophy (pops)
    const EY = WY + 34, EW = 1800 - 28 - EX, EH = WH - 62, tE = 1800 + FDUR - 100;
    add({ k: 'rect', name: 'ev', x: EX, y: EY, w: EW, h: EH, r: 22, fill: C.surf });
    fx('ev', 'fade', tE, 400);
    const DXT = EX + 20, DYT = EY + 16, DW = 100, DH = EH - 32;
    add({ k: 'rect', name: 'evd', x: DXT, y: DYT, w: DW, h: DH, r: 16, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
    add({ k: 'rect', name: 'evm', x: DXT, y: DYT, w: DW, h: 32, r: 16, fill: CYG });
    add({ k: 'rect', name: 'evm2', x: DXT, y: DYT + 16, w: DW, h: 16, fill: CYG });
    text('evmt', 'JAN', DXT, DYT, DW, 32, { f: 'bold', sz: 16, ls: 0.14, c: C.white, align: 'c', va: 'm', lh: 1.1 });
    text('evdt', '07', DXT, DYT + 32, DW, DH - 32, { f: 'disp', sz: 52, ls: -0.02, c: C.ink, align: 'c', va: 'm', lh: 1 });
    ['evd', 'evm', 'evm2', 'evmt', 'evdt'].forEach((n) => fx(n, 'flip', tE + 100, 700));
    const TXE = DXT + DW + 24;
    badge('evt', 'trophy', TXE, EY + 16, 44, 'solid');
    [`evt`, `evt_i`].forEach((n) => fx(n, 'pop', tE + 750, 450));
    text('evh', 'Team competition', TXE + 56, EY + 16, 300, 44, { f: 'semi', sz: 25, c: C.ink, va: 'm', lh: 1.1 });
    maxLines('evx', 'Opening day of the fest · teams play missions,', 18, 'body', EX + EW - 20 - TXE, 1);
    text('evx', 'Opening day of the fest · teams play missions,\nscores go live on the leaderboard', TXE, EY + 70, EX + EW - 16 - TXE, 54, { sz: 18, c: C.body, lh: 1.35 });
    fx('evh', 'fade', tE + 850, 400); fx('evx', 'fade', tE + 950, 400);
    // what it tests and how it is measured: a matched pair, each belief joined to its measure
    const PY0 = 776, PH0 = 224, LXa = 120, PW0 = 800, RXa = 1000, D = 56, RS = 66;
    add({ k: 'rect', name: 'wt', x: LXa, y: PY0, w: PW0, h: PH0, r: 26, fill: C.surf });
    add({ k: 'rect', name: 'ms', x: RXa, y: PY0, w: PW0, h: PH0, r: 26, fill: C.surf });
    label('wtl', 'WHAT IT TESTS', LXa + 32, PY0 + 22, 400, { c: C.cyt });
    label('msl', 'MEASURES', RXa + PW0 - 432, PY0 + 22, 400, { c: C.cyt, align: 'r' });
    text('wtt', 'The three beliefs\nstill open', LXa + 32, PY0 + PH0 - 86, 300, 64, { f: 'semi', sz: 21, c: C.ink, lh: 1.25 });
    const tT = 5000;
    fx('wt', 'fade', tT, 400); fx('ms', 'fade', tT + 100, 400); fx('wtl', 'fade', tT + 50, 400); fx('msl', 'fade', tT + 150, 400); fx('wtt', 'fade', tT + 600, 400);
    const PAIRS = [['H5', 'Gamification raises outings', 'target', 'Missions completed'], ['H8', 'Network effect among venues', 'store', 'Partner-venue visits'], ['H9', 'Game-style app preferred', 'user-plus', 'Sign-ups']];
    const hx = LXa + PW0 - 24 - D, mxx = RXa + 24;
    PAIRS.forEach(([h, hd, ic, m], i) => {
      const cy = PY0 + 48 + i * RS, tH = tT + 200 + i * 130, tC = tT + 700 + i * 300, tM = tC + 380;
      add({ k: 'oval', name: `wh${i}`, x: hx, y: cy - D / 2, w: D, h: D, fill: CYG, t: h, f: 'bold', sz: 20, c: C.white, align: 'c', va: 'm' });
      fx(`wh${i}`, 'pop', tH, 400);
      text(`whd${i}`, hd, hx - 18 - 400, cy - 18, 400, 36, { f: 'semi', sz: 20, c: C.ink, align: 'r', va: 'm', lh: 1.1 });
      fx(`whd${i}`, 'fade', tH + 80, 400);
      add({ k: 'line', name: `wc${i}`, x1: hx + D + 6, y1: cy, x2: mxx - 6, y2: cy, c: C.cy, w: 2 });
      fx(`wc${i}`, 'wipe', tC, 400, { dir: 'left' }); // the connector draws across
      add({ k: 'oval', name: `mp${i}`, x: mxx, y: cy - D / 2, w: D, h: D, fill: CYG });
      add({ k: 'icon', name: `mp${i}_i`, x: mxx + D * 0.27, y: cy - D * 0.23, s: Math.round(D * 0.46), icon: ic, c: C.white, sw: 2.2 });
      [`mp${i}`, `mp${i}_i`].forEach((n) => fx(n, 'pop', tM, 400)); // pops in as its line arrives
      text(`mpt${i}`, m, mxx + D + 18, cy - 18, 400, 36, { f: 'semi', sz: 20, c: C.ink, va: 'm', lh: 1.1 });
      fx(`mpt${i}`, 'fade', tM + 80, 400);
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
  // 57 · PARTNER AND INVESTOR (v5: Rapido yellow replaces the accent on this slide only; text on yellow is navy, and no yellow text on white)
  L.slide({
    hold: 7800,
    notes: notes(SAY(`Once registered, the first strategic partner and investor we plan to pitch is Rapido. Travel keeps people home and Adrenals can convert to ride credit through Ride + Play; Rapido now runs food delivery, matching our food rewards; and it raised US$240 million at a US$3 billion valuation in May 2026 and runs in 400+ cities. We pitch the Ride + Play pilot in February, after incorporation and the first design filing, then discuss investment from March to May. To close, the whole journey in one view.`), 'investor strategy, strategic partnership'),
  });
  chrome();
  eyebrow('FEBRUARY–MAY 2027 · PARTNER AND INVESTOR', C.ink);
  title(['Rapido is the first strategic partner and investor', 'to approach, after registration and the first design filing.'], { w: 1680, sz: 64 });
  {
    const RY = 'FFCA20';
    add({ k: 'rect', name: 'wp', x: 120, y: 392, w: 880, h: 552, r: 26, fill: C.surf });
    label('wpl', 'WHY RAPIDO', 152, 414, 400, { c: C.ink });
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
      add({ k: 'oval', name: `wrb${i}`, x: 164, y: y + 23, w: 56, h: 56, fill: RY });
      add({ k: 'icon', name: `wrb${i}_i`, x: 164 + 15, y: y + 23 + 15, s: 26, icon: ic, c: C.ink, sw: 2 });
      maxLines(`wrt${i}`, runs[0].t.trim(), 21, 'semi', 680, 2);
      text(`wrt${i}`, runs, 240, y, 712, 102, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.3 });
      rise([`wr${i}`, `wrb${i}`, `wrb${i}_i`, `wrt${i}`], t0, 550, 0, -50);
    });
    source('wps', 'Funding and city figures from published coverage, May 2026', 122, 960, 900, 1800);
    // pitch sequence, a vertical timeline
    label('psl', 'PITCH SEQUENCE', 1042, 400, 300, { c: C.ink }); fx('psl', 'fade', 1900, 400);
    add({ k: 'rect', name: 'psp', x: 1530, y: 396, w: 270, h: 36, r: 18, fill: RY, t: 'RAPIDO (PITCH PLANNED)', f: 'bold', sz: 15, ls: 0.1, c: C.ink, align: 'c', va: 'm' }); fx('psp', 'pop', 2000, 400);
    const TX = 1062, TY = [480, 664, 848];
    add({ k: 'rect', name: 'pst', x: TX - 2, y: TY[0], w: 4, h: TY[2] - TY[0], r: 2, fill: RY });
    fx('pst', 'wipe', 2150, 1500, { dir: 'up' });
    [['FEBRUARY', 'Ride + Play partnership pilot pitch', 'After incorporation and the Batch 1 design filing, so nothing unprotected is shown'],
      ['MARCH–MAY', 'Investment conversation', 'Backed by traction from the fest and partner venues'],
      ['LATER', 'Other strategic and angel investors', '']].forEach(([w, h, d], i) => {
      const y = TY[i], t0 = 2150 + i * 600, first = i === 0;
      add({ k: 'oval', name: `psn${i}`, x: TX - 16, y: y - 16, w: 32, h: 32, fill: C.white, line: { c: i === 2 ? C.grey : RY, w: 3 } });
      add({ k: 'oval', name: `psf${i}`, x: TX - 16, y: y - 16, w: 32, h: 32, fill: i === 2 ? C.grey2 : RY, line: { c: C.white, w: 3 }, sh: first ? { blur: 40, dist: 0, a: 0.5, c: RY } : undefined });
      label(`psw${i}`, w, TX + 40, y - 16, 600, { sz: 15, c: i === 2 ? C.mute : C.ink });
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
      Our 357 data points confirmed every urgent belief, the business resells hours with no commission and breaks even at hour 27 of every pack, and the traction is real: four venues are on board, two of them signed, and the live test is secured at Elan & nVision. I welcome your questions.
      Thank you.`), 'conclusion'),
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
      ['THE BUSINESS', 'Resale with no commission, a modest start, break-even at hour 27 of every pack'],
      ['THE TRACTION', 'Four venues on board (two signed) and the live test secured at Elan\u00a0&\u00a0nVision'],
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
    text('wmt', 'Book. Play. Repeat.', 122, 880, 760, 44, { f: 'semi', sz: 32, c: C.body, va: 'm', lh: 1.1 });
    text('wmc', 'Sai Teja Bhukya · em25mtech11005@iith.ac.in', 122, 940, 760, 32, { sz: 21, c: C.mute, va: 'm', lh: 1.1 });
    fx('wm', 'scale', 2400, 800, { from: 0.9 }); fx('wmt', 'fade', 2800, 500); fx('wmc', 'fade', 3000, 500);
  }
};
