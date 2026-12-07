// Batch 1, slides 9–16 (end of Act 1, and the idea arrives).
'use strict';
module.exports = (L) => {
  const { C } = L;
  const T = L.text, R = L.rect, fx = L.fx;
  const FADE = { type: 'fade', dur: 700 }, MORPH = { type: 'morph', dur: 900 };
  // word-wrap check against the real font metrics: warns if a box would need more lines than planned
  const wrapN = (t, sz, f, w) => String(t).split('\n').reduce((a, para) => {
    let n = 1, cur = '';
    for (const wd of para.split(/\s+/)) {
      const s = cur ? cur + ' ' + wd : wd;
      if (L.tw(s, sz, f) > w && cur) { n++; cur = wd; } else cur = s;
    }
    return a + n;
  }, 0);
  const chk = (name, t, sz, f, w, max) => { const n = wrapN(t, sz, f, w); if (n > max) L.warn.push(`slide ${L.SI}: ${name} needs ${n} lines (planned ${max})`); return n; };
  const TX = (name, t, x, y, w, h, o = {}) => { chk(name, t, o.sz || 26, o.f || 'body', w, o.max || 99); return T(name, t, x, y, w, h, o); };

  // ================================================================ 9 five whys
  L.slide({ transition: MORPH, notes: L.notes(
    'So we kept asking why, five times. They stayed home, because going out felt like too much effort; because nobody knew a good place nearby or what it costs; because the plan stalled in the group chat; and because the trip and the price felt bigger than the fun. At the root, the outing is hard, not the game: venues hide inside malls, leisure is a small share of our trips, ₹300 buys only about 30 minutes of play with 18% GST on top, and nothing brings people back. Under all this sit gaming stigma and trust, and on the venue side the roots are dead weekdays, no customer data and commission.',
    'problem tree, abstraction ladder (five whys), define') });
  L.bar(); L.num(); L.evidence(4);
  L.outing(['ink', 'ink', 'ink', 'ink', 'ink']);
  L.title('Why don’t they go? We asked why five times.');
  // the ladder, going down
  const lad = ['They stayed home.', 'Going out felt like too much effort.', 'Nobody knew a good place nearby, or what it costs.', 'The plan stalled in the group chat.', 'The trip and the price felt bigger than the fun.'];
  const SX = 120, LW = 560;
  const lsz = (i) => (i === 0 ? 34 : 26), lf = (i) => (i === 0 ? 'disp' : 'semi');
  const lh = lad.map((t, i) => Math.ceil(chk(`s9_l${i}`, t, lsz(i), lf(i), LW, 2) * lsz(i) * 1.22));
  const ys = []; let ly = 236;
  lad.forEach((t, i) => { ys.push(ly); ly += lh[i] + 10 + 36 + 12; });
  const ry = ly + 4;
  // spine (drawn first, so the "why?" chips sit on top of it)
  L.line('s9_sp', SX, ys[0] + Math.round(lsz(0) * 0.62), SX, ry, { c: C.ink, w: 3 });
  fx('s9_sp', 'wipe', 80, 560, { dir: 'up' });
  lad.forEach((t, i) => {
    const sz = lsz(i), y = ys[i], ny = y + Math.round(sz * 0.62);
    L.oval(`s9_n${i}`, SX - 9, ny - 9, 18, 18, { fill: i === 0 ? C.ink : C.white, line: { c: C.ink, w: 3 } });
    T(`s9_l${i}`, t, SX + 34, y, LW, lh[i], { f: lf(i), sz, c: C.ink, lh: 1.22 });
    const d = 120 + i * 80;
    fx(`s9_n${i}`, 'pop', d, 320); fx(`s9_l${i}`, 'rise', d, 400, { dy: 10 });
    L.chip(`s9_w${i}`, 'why?', SX - 2, y + lh[i] + 10, { sz: 24, h: 36, f: 'lab', fill: C.cyc, c: C.teal, pad: 28, align: 'c' });
    fx(`s9_w${i}`, 'fade', d + 60, 300);
  });
  // the root
  R('s9_root', 96, ry, 700, 986 - ry, { r: 24, fill: C.ink });
  L.label('s9_rootl', 'The root', 128, ry + 26, { c: C.cyl });
  TX('s9_roott', 'The outing is hard, not the game.', 128, ry + 60, 640, 986 - ry - 84, { f: 'disp', sz: 44, c: C.white, lh: 1.1, va: 'm', max: 2 });
  fx('s9_root', 'rise', 560, 450, { dy: 14 }); fx('s9_rootl', 'fade', 650, 300); fx('s9_roott', 'fade', 650, 400);
  // the roots, friend-group side: one per outing step
  const RX = 860, RW = 964;
  L.label('s9_cl', 'Roots, friend groups', RX, 232);
  const roots = [
    ['Find', 'Venues hide inside malls: 72% of indoor amusement space (JLL), and 69.6% missed a good place.'],
    ['Plan', 'Plans stall in the chat: 76.8% find group planning hard.'],
    ['Travel', 'Leisure is only 7.4% of trips, and most people stay within 30 minutes of home.'],
    ['Play', '₹300 buys about 30 minutes, and admission carries 18% GST (museums and zoos pay 0%).'],
    ['Remember', 'No memberships, no saved scores: people come once and forget.'],
  ];
  let yy = 274;
  roots.forEach(([st, t], i) => {
    const n = chk(`s9_r${i}t`, t, 24, 'body', RW - 210, 2), h = n > 1 ? 84 : 58;
    R(`s9_r${i}`, RX, yy, RW, h, { r: 16, fill: C.white, line: { c: C.hair, w: 1.5 } });
    L.chip(`s9_r${i}c`, st, RX + 16, yy + (h - 38) / 2, { sz: 24, h: 38, f: 'lab', caps: true, ls: 0.06, fill: C.ink, c: C.white, w: 160 });
    T(`s9_r${i}t`, t, RX + 192, yy, RW - 210, h, { sz: 24, c: C.ink, va: 'm', lh: 1.2 });
    L.stag([[`s9_r${i}`, `s9_r${i}c`, `s9_r${i}t`]], 300 + i * 80, 0, 'rise', 400, { dy: 10 });
    yy += h + 10;
  });
  // underneath: stigma and trust
  const und = [['shield-alert', 'Stigma: 80% of parents worry about gaming addiction.'], ['badge-check', 'Trust: licence checks tightened after the Rajkot fire (May 2024).']];
  und.forEach(([ic, t], i) => {
    const x = RX + i * (RW / 2 + 6), w = RW / 2 - 6;
    R(`s9_u${i}`, x, yy, w, 84, { r: 16, fill: C.cyc });
    L.icon(`s9_u${i}i`, ic, x + 18, yy + 24, 36, C.teal, 2);
    TX(`s9_u${i}t`, t, x + 68, yy, w - 84, 84, { sz: 24, c: C.ink, va: 'm', lh: 1.2, max: 2 });
    L.stag([[`s9_u${i}`, `s9_u${i}i`, `s9_u${i}t`]], 720 + i * 60, 0, 'rise', 400, { dy: 10 });
  });
  yy += 84 + 18;
  // the roots, venue side
  L.label('s9_vl', 'Roots, venues', RX, yy, { c: C.or });
  fx('s9_vl', 'fade', 800, 300);
  yy += 40;
  const vr = [['calendar-x', 'Dead weekdays', '2–4 visitors on a weekday at Bounsee'], ['notebook-pen', 'No customer data', 'The waiting list lives in a notebook'], ['percent', 'Commission', 'Apps take about 10%']];
  const VW = (RW - 20) / 3, vh = 986 - yy;
  vr.forEach(([ic, a, b], i) => {
    const x = RX + i * (VW + 10);
    R(`s9_v${i}`, x, yy, VW, vh, { r: 16, fill: C.peach });
    L.icon(`s9_v${i}i`, ic, x + 18, yy + 16, 30, C.or, 2.2);
    T(`s9_v${i}a`, a, x + 58, yy + 10, VW - 70, 42, { f: 'semi', sz: 24, c: C.or, va: 'm', lh: 1 });
    TX(`s9_v${i}b`, b, x + 18, yy + 56, VW - 32, vh - 60, { sz: 24, c: C.ink, lh: 1.2, max: 2 });
    L.stag([[`s9_v${i}`, `s9_v${i}i`, `s9_v${i}a`, `s9_v${i}b`]], 860 + i * 70, 0, 'rise', 400, { dy: 10 });
  });
  L.src('Sources: JLL; NHTS 2025–26; GST schedule; Baatu parents survey; Survey Forms A and B; venue interviews.');

  // ================================================================ 10 personas
  L.slide({ transition: MORPH, notes: L.notes(
    'From all these talks, three people stand out, and we design every screen for them. Arjun is 21, a student who plans every outing for his group, and it still falls apart. Sneha is 26, a software engineer who goes out on weekends; she wants to play, not plan. Ravi is 38 and owns an independent game zone: his weekends are full, but on Tuesdays his machines just wait.',
    'personas') });
  L.bar(); L.num(); L.evidence(4);
  L.outing(['ink', 'ink', 'off', 'ink', 'off']);
  L.title('Three people we design for.');
  const skin = ['B97A56', 'C98E6B', 'A86A48'];
  const portrait = (id, x, y, D, k, venue) => {
    const s = D / 200, P = (d) => d.replace(/-?\d+(\.\d+)?/g, (m) => (Number(m) * s).toFixed(1));
    L.oval(`${id}_bg`, x, y, D, D, { fill: venue ? C.pd : C.cyc });
    if (k === 1) L.path(`${id}_hb`, x, y, D, D, P('M62 152 C54 108 62 50 100 48 C138 50 146 108 138 152 Z'), { fill: C.ink });
    L.path(`${id}_bd`, x, y, D, D, P('M49 186 C52 150 74 134 100 134 C126 134 148 150 151 186') + ` A${100 * s} ${100 * s} 0 0 1 ${49 * s} ${186 * s} Z`, { fill: venue ? C.or : C.cy });
    R(`${id}_nk`, x + 89 * s, y + 116 * s, 22 * s, 24 * s, { fill: skin[k] });
    L.oval(`${id}_hd`, x + 70 * s, y + 56 * s, 60 * s, 70 * s, { fill: skin[k] });
    const hair = [
      'M69 92 C66 62 86 50 102 51 C122 52 135 66 131 92 C126 78 117 68 100 68 C85 68 75 78 69 92 Z',
      'M70 88 C72 60 92 52 104 54 C122 56 132 70 130 90 C118 74 98 70 70 88 Z',
      'M70 86 C70 64 86 54 100 54 C116 54 130 64 130 86 C124 74 118 68 108 68 C100 72 84 70 70 86 Z',
    ][k];
    L.path(`${id}_hr`, x, y, D, D, P(hair), { fill: C.ink });
    if (k === 2) L.path(`${id}_ms`, x, y, D, D, P('M88 106 C94 102 106 102 112 106 C108 110 92 110 88 106 Z'), { fill: C.ink });
    return [`${id}_bg`, ...(k === 1 ? [`${id}_hb`] : []), `${id}_bd`, `${id}_nk`, `${id}_hd`, `${id}_hr`, ...(k === 2 ? [`${id}_ms`] : [])];
  };
  const P3 = [
    { n: 'Arjun, 21', r: 'Student and group organiser', q: 'I plan every outing, and it still falls apart.',
      w: ['See every place near campus', 'Get the group to agree, fast', 'A fair price for everyone'],
      p: ['Group chats that go quiet', 'Calling venues for rates', 'The trip eats the evening'] },
    { n: 'Sneha, 26', r: 'Software engineer, goes out on weekends', q: 'On weekends I want to play, not plan.',
      w: ['Book in a couple of taps', 'Know the crowd before leaving', 'Something new each weekend'],
      p: ['Queues at the counter', 'Paying the full walk-in price', 'Nothing saved after the game'] },
    { n: 'Ravi, 38', r: 'Independent game-zone owner', q: 'Weekends are full. On Tuesdays my machines just wait.', venue: true,
      w: ['Steady weekday customers', 'Money upfront, not later', 'To be found online'],
      p: ['Dead weekdays', 'Apps taking about 10%', 'A queue kept in a notebook'] },
  ];
  const PW = 556;
  P3.forEach((pp, i) => {
    const x = 96 + i * (PW + 30), y = 236, id = `s10_${i}`, acc = pp.venue ? C.or : C.teal;
    R(`${id}c`, x, y, PW, 750, { r: 24, fill: pp.venue ? C.peach : C.white, line: pp.venue ? null : { c: C.hair, w: 1.5 } });
    const pn = portrait(`${id}p`, x + 32, y + 32, 150, i, pp.venue);
    T(`${id}n`, pp.n, x + 206, y + 44, PW - 230, 50, { f: 'disp', sz: 40, c: C.ink, va: 'm', lh: 1 });
    TX(`${id}r`, pp.r, x + 206, y + 102, PW - 230, 66, { sz: 24, c: C.body, lh: 1.25, max: 2 });
    L.icon(`${id}qi`, 'quote', x + 32, y + 216, 36, pp.venue ? C.or : C.cy, 2.2);
    TX(`${id}q`, pp.q, x + 32, y + 260, PW - 64, 118, { f: 'sgm', sz: 30, c: C.ink, lh: 1.25, max: 3 });
    L.label(`${id}wl`, 'Wants', x + 32, y + 384, { c: acc });
    pp.w.forEach((t, k) => {
      L.icon(`${id}w${k}i`, 'check', x + 32, y + 432 + k * 42, 26, acc, 2.6);
      TX(`${id}w${k}`, t, x + 70, y + 426 + k * 42, PW - 100, 38, { sz: 24, c: C.ink, va: 'm', lh: 1, max: 1 });
    });
    L.label(`${id}pl`, 'Frustrations', x + 32, y + 562, { c: acc });
    pp.p.forEach((t, k) => {
      L.icon(`${id}p${k}i`, 'minus', x + 32, y + 610 + k * 42, 26, C.quiet, 2.6);
      TX(`${id}p${k}`, t, x + 70, y + 604 + k * 42, PW - 100, 38, { sz: 24, c: C.ink, va: 'm', lh: 1, max: 1 });
    });
    const d = 150 + i * 150;
    fx(`${id}c`, 'rise', d, 450, { dy: 18 });
    pn.forEach((n, k) => fx(n, k === 0 ? 'pop' : 'fade', d + 120 + (k ? 80 : 0), 380));
    L.stag([[`${id}n`, `${id}r`], [`${id}qi`, `${id}q`], [`${id}wl`, ...[0, 1, 2].flatMap((k) => [`${id}w${k}i`, `${id}w${k}`])], [`${id}pl`, ...[0, 1, 2].flatMap((k) => [`${id}p${k}i`, `${id}p${k}`])]], d + 180, 90, 'rise', 380, { dy: 10 });
  });

  // ================================================================ 11 need, want, demand
  L.slide({ transition: MORPH, notes: L.notes(
    'Here is how bored becomes booked. The need is simple, something to do with friends, and 52.4% of people already visit entertainment venues monthly or more. The want is a fun place that is worth the money and easy to plan; 60.7% of our respondents already spend ₹500 to 2,000 per person on an outing. The demand is to book it at a fair price, with friends, and 53.6% said they would pay more for better planning. So the opportunity is clear: the want is already there, and we only have to make it easy to book.',
    'need, want and demand; opportunity assessment') });
  const ST3 = [
    { k: 'Need', s: 'Something to do with friends.', v: '52.4%', c: 'visit entertainment venues monthly or more', top: 690, fill: C.cyc },
    { k: 'Want', s: 'A fun place, worth the money, easy to plan.', v: '60.7%', c: 'spend ₹500–2,000 per person on an outing', top: 550, fill: C.cyl },
    { k: 'Demand', s: 'Book it at a fair price, with friends.', v: '53.6%', c: 'would pay more for better planning', top: 410, fill: C.cy },
  ];
  const BW = 560, BG = 24;
  // numbers first: they sit above each step, on the paper
  ST3.forEach((s, i) => L.odo(`s11n${i}`, s.v, 96 + i * (BW + BG), s.top - 196, 84, { d: 300 + i * 160 }));
  L.bar(); L.num(); L.evidence(4);
  L.outing(['off', 'ink', 'off', 'off', 'off']);
  L.title('From bored to booked.');
  ST3.forEach((s, i) => {
    const x = 96 + i * (BW + BG);
    TX(`s11c${i}`, s.c, x, s.top - 92, BW - 40, 70, { sz: 24, c: C.body, lh: 1.25, max: 2 });
    R(`s11b${i}`, x, s.top, BW, 986 - s.top, { r: 24, fill: s.fill });
    L.label(`s11k${i}`, s.k, x + 32, s.top + 30, { c: i === 2 ? C.ink : C.teal });
    TX(`s11s${i}`, s.s, x + 32, s.top + 74, BW - 64, 90, { f: 'disp', sz: 34, c: C.ink, lh: 1.15, max: 2 });
    const d = 200 + i * 160;
    fx(`s11b${i}`, 'wipe', d, 500, { dir: 'down' });
    fx(`s11k${i}`, 'fade', d + 420, 300); fx(`s11s${i}`, 'rise', d + 420, 400, { dy: 10 }); fx(`s11c${i}`, 'fade', d + 350, 400);
  });
  // the climb, drawn over the step corners
  // the journey along the bottom of the steps: bored, planning, booked
  const jr = [['sofa', 'Bored', C.white, C.teal, C.teal], ['vote', 'Planning', C.white, C.teal, C.teal], ['ticket-check', 'Booked', C.ink, C.white, C.ink]];
  jr.forEach(([ic, t, f, c, tc], i) => {
    const x = 96 + i * (BW + BG) + 32, y = 890;
    L.badge(`s11j${i}`, ic, x, y, 64, f, c);
    T(`s11j${i}t`, t, x + 80, y, 260, 64, { f: 'disp', sz: 30, c: tc, va: 'm', lh: 1 });
    L.stag([[`s11j${i}`, `s11j${i}_i`, `s11j${i}t`]], 720 + i * 160, 0, 'pop', 380);
  });
  // the opportunity, top left
  L.label('s11ol', 'The opportunity', 96, 250);
  TX('s11ot', 'The want is already there. Make the outing easy to book, and people will book it.', 96, 290, 600, 120, { f: 'sgm', sz: 30, c: C.ink, lh: 1.3, max: 3 });
  fx('s11ol', 'fade', 150, 300); fx('s11ot', 'rise', 150, 450, { dy: 12 });
  L.src('Sources: ANAROCK consumer survey; Survey Form A (n = 56).');

  // ================================================================ 12 ideation
  L.slide({ transition: FADE, notes: L.notes(
    'We did not jump to one idea. At the PlaySphere workshop with E-Cell IITH, around 31 October, three student teams called GroupSync, Smart Map and Crews worked on this problem and found 22 pain points, 12 for customers and 10 for venues. We kept the best of every idea, and the working name ZoneX became HANGOUT. The final idea stands on six pillars: find, live crowd, plan together, book below walk-in, Adrenals, and memories. Put simply, HANGOUT is the whole outing in one app.',
    'probable solutions, ideation') });
  L.bar(); L.num(); L.evidence(4);
  L.outing(['off', 'off', 'off', 'off', 'off']);
  L.title('We tried many ideas before choosing one.');
  // left: the workshop
  L.label('s12_wl', 'PlaySphere workshop, E-Cell IITH', 96, 236);
  T('s12_ws', 'Around 31 Oct, three student teams', 96, 274, 600, 36, { sz: 24, c: C.body, va: 'm', lh: 1 });
  const teams = [['GroupSync', 'users-round'], ['Smart Map', 'map'], ['Crews', 'flag']];
  teams.forEach(([t, ic], i) => {
    const y = 328 + i * 76;
    R(`s12_t${i}`, 96, y, 600, 64, { r: 16, fill: C.white, line: { c: C.hair, w: 1.5 } });
    L.icon(`s12_t${i}i`, ic, 120, y + 16, 32, C.teal, 2);
    T(`s12_t${i}t`, t, 168, y, 400, 64, { f: 'disp', sz: 28, c: C.ink, va: 'm', lh: 1 });
    L.stag([[`s12_t${i}`, `s12_t${i}i`, `s12_t${i}t`]], 150 + i * 80, 0, 'rise', 400, { dy: 10 });
  });
  // 22 pain points as dots: 12 customer, 10 venue
  const py = 604;
  L.big('s12_pn', '22', 96, py, 72);
  T('s12_pnt', 'pain points found', 200, py + 4, 360, 40, { f: 'semi', sz: 26, c: C.ink, va: 'm', lh: 1 });
  L.dots('s12_pc', 12, { x: 200, yb: py + 74, cols: 12, d: 16, gap: 6, fill: C.cy });
  L.dots('s12_pv', 10, { x: 200 + 12 * 22 + 6, yb: py + 74, cols: 10, d: 16, gap: 6, fill: C.or });
  T('s12_pcl', '12 customer', 200, py + 84, 300, 34, { sz: 24, c: C.teal, va: 'm', lh: 1 });
  T('s12_pvl', '10 venue', 200 + 12 * 22 + 6, py + 84, 240, 34, { sz: 24, c: C.or, va: 'm', lh: 1 });
  fx('s12_pn', 'rise', 400, 400, { dy: 10 }); fx('s12_pnt', 'fade', 450, 300);
  fx('s12_pc', 'wipe', 480, 450, { dir: 'left' }); fx('s12_pv', 'wipe', 600, 400, { dir: 'left' });
  fx('s12_pcl', 'fade', 560, 300); fx('s12_pvl', 'fade', 660, 300);
  // the name
  const ny = 790;
  T('s12_zx', 'ZoneX', 96, ny, 220, 64, { f: 'disp', sz: 44, c: C.quiet, va: 'm', lh: 1 });
  const zw = Math.ceil(L.tw('ZoneX', 44, 'disp'));
  L.line('s12_zxs', 92, ny + 31, 100 + zw, ny + 31, { c: C.or, w: 4 });
  L.icon('s12_za', 'arrow-right', 120 + zw, ny + 10, 44, C.quiet, 2.4);
  T('s12_hg', 'HANGOUT', 190 + zw, ny, 320, 64, { f: 'disp', sz: 44, c: C.ink, va: 'm', lh: 1 });
  T('s12_nmt', 'The working name became HANGOUT.', 96, ny + 74, 600, 36, { sz: 24, c: C.body, va: 'm', lh: 1 });
  fx('s12_zx', 'fade', 650, 300); fx('s12_zxs', 'wipe', 760, 300, { dir: 'left' }); fx('s12_za', 'fade', 820, 300);
  fx('s12_hg', 'rise', 860, 400, { dy: 10 }); fx('s12_nmt', 'fade', 900, 300);
  // right: the six pillars, each lighting its step of the outing
  const pil = [
    ['map-pin', 'Find', 'One app for every venue near you.', 0],
    ['users', 'Live crowd', 'See the crowd level and the wait before you leave.', 3],
    ['vote', 'Plan together', 'Invite, vote and split, in one place.', 1],
    ['ticket', 'Below walk-in', 'Book an hour at ₹200, not ₹250.', 3],
    ['flask-round', 'Adrenals', 'Rewards that pay for the ride and the food.', 2],
    ['images', 'Memories', 'Scores, photos and places, saved.', 4],
  ];
  const GX = 760, GW = 344, GH = 290;
  const lit = {};
  pil.forEach(([ic, t, d, st], i) => {
    const x = GX + (i % 3) * (GW + 16), y = 236 + Math.floor(i / 3) * (GH + 16), id = `s12_g${i}`;
    R(id, x, y, GW, GH, { r: 22, fill: C.cyc });
    L.badge(`${id}b`, ic, x + 28, y + 28, 64, C.white, C.teal);
    L.chip(`${id}s`, L.STEPS[st], x + GW - 24, y + 40, { sz: 24, h: 38, f: 'lab', caps: true, ls: 0.06, fill: C.white, c: C.teal, align: 'r', pad: 28 });
    TX(`${id}t`, t, x + 28, y + 116, GW - 56, 44, { f: 'disp', sz: 30, c: C.ink, va: 'm', lh: 1, max: 1 });
    TX(`${id}d`, d, x + 28, y + 166, GW - 56, 100, { sz: 24, c: C.body, lh: 1.3, max: 3 });
    const dd = 250 + i * 110;
    L.stag([[id, `${id}b`, `${id}b_i`, `${id}s`, `${id}t`, `${id}d`]], dd, 0, 'rise', 420, { dy: 14 });
    if (!lit[st]) { lit[st] = 1; L.olLight(st, 'soft', dd + 200); }
  });
  R('s12_end', GX, 868, 1824 - GX, 118, { r: 24, fill: C.ink });
  T('s12_endt', [{ t: 'HANGOUT: ', c: C.cy }, { t: 'the whole outing in one app.', c: C.white }], GX + 40, 868, 1824 - GX - 80, 118, { f: 'disp', sz: 40, va: 'm', lh: 1 });
  fx('s12_end', 'rise', 950, 450, { dy: 14 }); fx('s12_endt', 'fade', 1050, 400);
  L.src('Source: PlaySphere workshop, E-Cell IITH (around 31 Oct 2026).');

  // ================================================================ 13 who we serve first
  L.slide({ transition: MORPH, notes: L.notes(
    'Many groups go out for fun: families, office teams, couples, young professionals and college students. We start with college students and young working professionals who go out in friend groups; office teams are not our focus. Our first users are IIT Hyderabad students, and we launch around Sangareddy and Patancheru before moving into Hyderabad. Gen Z already picks activity outings almost as often as movies, 63% against 65%, and we want to tip that balance. Booking apps stop at the ticket; HANGOUT owns the whole outing.',
    'segmentation, targeting, positioning') });
  L.bar(); L.num(); L.evidence(4);
  L.outing(['soft', 'soft', 'soft', 'soft', 'soft']);
  L.title('Who we serve first.');
  L.label('s13_gl', 'People who go out for fun', 96, 236);
  const segs = [['Families with children', 0], ['Office teams', 2], ['Couples', 0], ['Young professionals, in friend groups', 1], ['College students, in friend groups', 1]];
  segs.forEach(([t, k], i) => {
    const y = 278 + i * 62, on = k === 1;
    R(`s13_s${i}`, 96, y, 780, 52, { r: 26, fill: on ? C.cy : C.white, line: on ? null : { c: C.hair, w: 1.5 } });
    T(`s13_s${i}t`, t, 124, y, 560, 52, { f: on ? 'semi' : 'body', sz: 24, c: on ? C.ink : C.quiet, va: 'm', lh: 1 });
    if (k === 2) T(`s13_s${i}x`, 'not the focus', 600, y, 252, 52, { sz: 24, c: C.quiet, align: 'r', va: 'm', lh: 1 });
    if (on) L.icon(`s13_s${i}x`, 'check', 820, y + 13, 26, C.ink, 2.8);
    const d = 120 + i * 70;
    fx(`s13_s${i}`, 'rise', d, 380, { dy: 8 }); fx(`s13_s${i}t`, 'fade', d + 60, 300);
    if (k) fx(`s13_s${i}x`, 'fade', d + 120, 300);
  });
  // the target
  const ty = 600;
  R('s13_tg', 96, ty, 780, 128, { r: 22, fill: C.ink });
  L.label('s13_tgl', 'Our target', 128, ty + 18, { c: C.cyl });
  TX('s13_tgt', 'Students and young professionals in friend groups. First users: IIT Hyderabad students.', 128, ty + 52, 720, 66, { f: 'semi', sz: 24, c: C.white, lh: 1.3, max: 2 });
  fx('s13_tg', 'rise', 520, 450, { dy: 12 }); fx('s13_tgl', 'fade', 600, 300); fx('s13_tgt', 'fade', 600, 400);
  // Gen Z: activities almost level with movies
  const gy = 752;
  L.label('s13_zl', 'Gen Z outings', 96, gy);
  const gz = [['Movies', 65, C.ink], ['Activities', 63, C.cy]];
  gz.forEach(([t, v, col], i) => {
    const y = gy + 40 + i * 44;
    T(`s13_z${i}t`, t, 96, y, 150, 36, { sz: 24, c: C.ink, va: 'm', lh: 1 });
    R(`s13_z${i}tr`, 250, y + 8, 520, 20, { r: 10, fill: C.surf });
    R(`s13_z${i}b`, 250, y + 8, Math.round(520 * v / 100), 20, { r: 10, fill: col });
    T(`s13_z${i}v`, `${v}%`, 786, y, 90, 36, { f: 'disp', sz: 28, c: C.ink, va: 'm', lh: 1 });
    fx(`s13_z${i}t`, 'fade', 700 + i * 80, 300); fx(`s13_z${i}tr`, 'fade', 700, 300);
    fx(`s13_z${i}b`, 'wipe', 720 + i * 80, 600, { dir: 'left' }); fx(`s13_z${i}v`, 'fade', 900 + i * 80, 300);
  });
  fx('s13_zl', 'fade', 680, 300);
  // right: where we start, a schematic map
  const MX = 940, MY = 236, MW = 884, MH = 624;
  R('s13_m', MX, MY, MW, MH, { r: 24, fill: C.white, line: { c: C.hair, w: 1.5 } });
  L.label('s13_ml', 'Where we start', MX + 32, MY + 26);
  fx('s13_m', 'rise', 200, 450, { dy: 14 }); fx('s13_ml', 'fade', 260, 300);
  // faint street grid
  for (let i = 0; i < 6; i++) L.line(`s13_g${i}`, MX + 60 + i * 150, MY + 90, MX + 20 + i * 150 + 80, MY + MH - 30, { c: C.surf, w: 2 });
  for (let i = 0; i < 4; i++) L.line(`s13_h${i}`, MX + 30, MY + 150 + i * 120, MX + MW - 30, MY + 120 + i * 120, { c: C.surf, w: 2 });
  for (let i = 0; i < 6; i++) fx(`s13_g${i}`, 'fade', 300, 400);
  for (let i = 0; i < 4; i++) fx(`s13_h${i}`, 'fade', 300, 400);
  // phase 1 zone
  const Z = { cx: MX + 300, cy: MY + 300, rx: 270, ry: 130 };
  L.oval('s13_z1', Z.cx - Z.rx, Z.cy - Z.ry, Z.rx * 2, Z.ry * 2, { fill: C.cyc, line: { c: C.cy, w: 3, dash: 'dash' } });
  // the road
  const pS = [MX + 130, MY + 284], pI = [MX + 280, MY + 300], pP = [MX + 430, MY + 330], pH = [MX + 720, MY + 410];
  const rl = (q) => `${q[0] - MX} ${q[1] - MY}`;
  L.path('s13_rd', MX, MY, MW, MH, `M${rl(pS)} C${rl([pS[0] + 50, pS[1] - 20])} ${rl([pI[0] - 60, pI[1] - 20])} ${rl(pI)} C${rl([pI[0] + 60, pI[1] + 20])} ${rl([pP[0] - 70, pP[1] - 20])} ${rl(pP)} C${rl([pP[0] + 90, pP[1] + 25])} ${rl([pH[0] - 120, pH[1] - 60])} ${rl(pH)}`, { open: true, line: { c: C.quiet, w: 4, dash: 'dash' } });
  fx('s13_z1', 'scale', 450, 500); fx('s13_rd', 'wipe', 500, 700, { dir: 'left' });
  const place = (id, [x, y], name, o = {}) => {
    const d = o.d || 22;
    L.oval(`${id}`, x - d / 2, y - d / 2, d, d, { fill: o.fill || C.ink, line: { c: C.white, w: 4 } });
    T(`${id}t`, name, x - 160 + (o.dx || 0), y + (o.dy || 18), 320, 36, { f: o.f || 'semi', sz: 24, c: o.c || C.ink, align: 'c', va: 'm', lh: 1 });
    fx(id, 'pop', o.t || 600, 380); fx(`${id}t`, 'fade', (o.t || 600) + 80, 300);
  };
  place('s13_ps', pS, 'Sangareddy', { t: 600 });
  place('s13_pp', pP, 'Patancheru', { t: 700 });
  place('s13_ph', pH, 'Hyderabad', { t: 950, d: 40, fill: C.quiet, dy: 30 });
  // IIT Hyderabad, first users
  L.badge('s13_pi', 'graduation-cap', pI[0] - 34, pI[1] - 34, 68, C.cy, C.ink);
  T('s13_pit', 'IIT Hyderabad', pI[0] - 160, pI[1] - 84, 320, 36, { f: 'disp', sz: 26, c: C.ink, align: 'c', va: 'm', lh: 1 });
  L.stag([['s13_pi', 's13_pi_i'], 's13_pit'], 650, 100, 'pop', 400);
  // phase 2 ring around Hyderabad
  L.oval('s13_z2', pH[0] - 110, pH[1] - 110, 220, 220, { fill: null, line: { c: C.quiet, w: 2, dash: 'dash' } });
  fx('s13_z2', 'scale', 1000, 450);
  // legend
  const lgY = MY + MH - 96;
  L.chip('s13_l1n', '1', MX + 32, lgY, { sz: 24, h: 36, w: 36, f: 'lab', fill: C.cy, c: C.ink });
  T('s13_l1', 'Start: Sangareddy and Patancheru, around campus', MX + 80, lgY, 760, 36, { sz: 24, c: C.ink, va: 'm', lh: 1 });
  L.chip('s13_l2n', '2', MX + 32, lgY + 46, { sz: 24, h: 36, w: 36, f: 'lab', fill: C.surf, c: C.ink });
  T('s13_l2', 'Then: Hyderabad', MX + 80, lgY + 46, 760, 36, { sz: 24, c: C.ink, va: 'm', lh: 1 });
  L.stag([['s13_l1n', 's13_l1'], ['s13_l2n', 's13_l2']], 1000, 100, 'fade', 350);
  // positioning line
  R('s13_pos', 96, 890, 1728, 96, { r: 20, fill: C.ink });
  T('s13_post', [{ t: 'Booking apps stop at the ticket. ', c: C.white }, { t: 'HANGOUT owns the whole outing.', c: C.cy }], 132, 890, 1660, 96, { f: 'disp', sz: 34, va: 'm', lh: 1 });
  fx('s13_pos', 'rise', 1000, 450, { dy: 12 }); fx('s13_post', 'fade', 1080, 400);
  L.src('Source: Gen Z outings report, 10,000 respondents (Apr 2026). Map is schematic.');

  // ================================================================ 14 the sofa
  L.slide({ transition: MORPH, notes: L.notes(
    'Our main competitor is not another app. It is the sofa. People first compare going out with staying in, and they stay home for two reasons: the travel, and time against money. Movies are getting costlier and fewer: admissions fell 6% to 83.2 crore while the average ticket rose 20% to ₹161. When cinemas ran ₹99 Cinema Day, Hindi releases got three to four times the footfall, so price per hour really moves people, and that is why our hour is ₹200 and not the ₹250 walk-in price.',
    'substitute analysis') });
  L.bar(); L.num(); L.evidence(4);
  L.outing(['soft', 'soft', 'cy', 'cy', 'soft']);
  L.title('Our real competitor is the sofa.');
  const COL = [[96, 360, 'Instead of going out'], [456, 420, 'Why people choose it'], [876, 440, 'Where it falls short'], [1316, 508, 'How HANGOUT wins']];
  COL.forEach(([x, w, t], i) => { L.label(`s14_h${i}`, t, x + (i ? 24 : 0), 236, { c: i === 3 ? C.teal : C.quiet }); fx(`s14_h${i}`, 'fade', 100, 300); });
  const rows = [
    ['sofa', 'Home: OTT and mobile games', 'Free, no travel, nothing to plan.', 'The same evening, every week, and nothing shared.', 'Plan in one tap; ride credit makes the trip easy.'],
    ['clapperboard', 'Movies', 'Easy to plan. ₹300 buys about 3 hours.', 'Admissions down 6% to 83.2 crore; tickets up 20% to ₹161.', '₹200 an hour, plus food coupons for after.'],
    ['coffee', 'Mall and café', 'Close by, and the food is there.', 'Little to do together after the first hour.', 'Play nearby, with food coupons near the venue.'],
    ['footprints', 'Walking in at the venue', 'No app, no booking.', '₹250 an hour, and a queue at the counter.', '₹200 an hour, and a priority line.'],
    ['smartphone', 'Booking apps', 'Listings and a quick ticket.', 'They stop at the ticket.', 'The whole outing, from the plan to the memory.'],
  ];
  const RY = 280, RH = 104, RG = 10;
  R('s14_wcol', 1316, RY - 6, 508, rows.length * (RH + RG) + 2, { r: 22, fill: C.cyc });
  fx('s14_wcol', 'fade', 150, 400);
  rows.forEach(([ic, a, b, c, d], i) => {
    const y = RY + i * (RH + RG), hl = i === 0, id = `s14_r${i}`;
    R(id, 96, y, 1214, RH, { r: 18, fill: hl ? C.white : C.paper, line: hl ? { c: C.cy, w: 3 } : { c: C.hair, w: 1.5 } });
    L.badge(`${id}b`, ic, 116, y + (RH - 56) / 2, 56, hl ? C.cy : C.surf, C.ink);
    TX(`${id}a`, a, 188, y, 262, RH, { f: hl ? 'disp' : 'semi', sz: hl ? 26 : 24, c: C.ink, va: 'm', lh: 1.15, max: 2 });
    TX(`${id}w`, b, 480, y, 380, RH, { sz: 24, c: C.body, va: 'm', lh: 1.25, max: 2 });
    TX(`${id}s`, c, 900, y, 396, RH, { sz: 24, c: C.body, va: 'm', lh: 1.25, max: 2 });
    TX(`${id}h`, d, 1344, y, 456, RH, { f: 'semi', sz: 24, c: C.ink, va: 'm', lh: 1.25, max: 2 });
    const dd = 200 + i * 100;
    L.stag([[id, `${id}b`, `${id}b_i`, `${id}a`], [`${id}w`, `${id}s`], [`${id}h`]], dd, 80, 'rise', 380, { dy: 10 });
  });
  const cy0 = RY + rows.length * (RH + RG) + 14;
  R('s14_cb', 96, cy0, 1728, 986 - cy0, { r: 22, fill: C.ink });
  T('s14_cbn', '3–4×', 132, cy0, 220, 986 - cy0, { f: 'disp', sz: 64, c: C.cy, va: 'm', lh: 1 });
  TX('s14_cbt', 'the footfall on ₹99 Cinema Day. Price per hour moves people, so our hour is ₹200, not ₹250.', 372, cy0, 1420, 986 - cy0, { f: 'semi', sz: 28, c: C.white, va: 'm', lh: 1.25, max: 2 });
  fx('s14_cb', 'rise', 750, 450, { dy: 12 }); fx('s14_cbn', 'rise', 850, 400, { dy: 10 }); fx('s14_cbt', 'fade', 900, 400);
  L.src('Sources: Ormax Box Office Report 2025; ₹99 Cinema Day footfall reports; Survey Form B.');

  // ================================================================ 15 among the apps
  L.slide({ transition: MORPH, notes: L.notes(
    'Among the apps, District is our second competitor, after the sofa. District, BookMyShow, Swiggy Dineout and Scenes, and Playo all sit in the same corner: they list, sell a ticket and leave, and the venue pays them commission. HANGOUT sits alone in the opposite corner: we stay for the whole outing, and we pay venues upfront for their hours. Going out is now social currency, as District\'s own report shows, and HANGOUT is built for the whole of that evening.',
    'competitor analysis, positioning map') });
  L.bar(); L.num(); L.evidence(4);
  L.outing(['soft', 'soft', 'soft', 'soft', 'soft']);
  L.title('Where we stand among the apps.');
  const OX = 150, OY = 840, AX = 980, AY = 240;
  R('s15_q', OX, AY, AX - OX, OY - AY, { fill: C.white });
  R('s15_qhi', (OX + AX) / 2, AY, (AX - OX) / 2, (OY - AY) / 2, { fill: C.cyc });
  L.line('s15_mx', OX, (OY + AY) / 2, AX, (OY + AY) / 2, { c: C.hair, w: 2, dash: 'dash' });
  L.line('s15_my', (OX + AX) / 2, AY, (OX + AX) / 2, OY, { c: C.hair, w: 2, dash: 'dash' });
  L.line('s15_ax', OX, OY, AX + 10, OY, { c: C.ink, w: 3 });
  L.line('s15_ay', OX, OY, OX, AY - 10, { c: C.ink, w: 3 });
  L.head('s15_axh', AX + 14, OY, 0, 22, C.ink);
  L.head('s15_ayh', OX, AY - 14, -90, 22, C.ink);
  fx('s15_q', 'fade', 100, 400); fx('s15_qhi', 'fade', 600, 500);
  fx('s15_mx', 'fade', 200, 300); fx('s15_my', 'fade', 200, 300);
  fx('s15_ax', 'wipe', 150, 450, { dir: 'left' }); fx('s15_ay', 'wipe', 150, 450, { dir: 'down' });
  fx('s15_axh', 'fade', 500, 200); fx('s15_ayh', 'fade', 500, 200);
  T('s15_xl', 'Ticket only', OX, OY + 12, 300, 36, { f: 'semi', sz: 24, c: C.quiet, va: 'm', lh: 1 });
  T('s15_xr', 'Whole outing', AX - 300, OY + 12, 300, 36, { f: 'semi', sz: 24, c: C.ink, align: 'r', va: 'm', lh: 1 });
  T('s15_yt', 'Venue paid upfront', OX + 20, AY + 8, 360, 36, { f: 'semi', sz: 24, c: C.ink, va: 'm', lh: 1 });
  T('s15_yb', 'Venue pays commission', OX + 20, OY - 46, 360, 36, { f: 'semi', sz: 24, c: C.quiet, va: 'm', lh: 1 });
  ['s15_xl', 's15_xr', 's15_yt', 's15_yb'].forEach((n) => fx(n, 'fade', 450, 300));
  // the apps, bottom left
  const apps = [['District', 300, 676], ['BookMyShow', 220, 730], ['Swiggy Scenes', 330, 600], ['Playo', 420, 770]];
  apps.forEach(([t, x, y], i) => {
    L.oval(`s15_a${i}`, x - 12, y - 12, 24, 24, { fill: C.quiet, line: { c: C.white, w: 3 } });
    T(`s15_a${i}t`, t, x + 20, y - 18, 220, 36, { f: 'semi', sz: 24, c: C.body, va: 'm', lh: 1 });
    fx(`s15_a${i}`, 'pop', 600 + i * 70, 350); fx(`s15_a${i}t`, 'fade', 650 + i * 70, 300);
  });
  // HANGOUT, top right
  const HX = 800, HY = 380;
  L.oval('s15_hr', HX - 70, HY - 70, 140, 140, { fill: null, line: { c: C.cy, w: 3 } });
  L.oval('s15_h', HX - 36, HY - 36, 72, 72, { fill: C.cy, line: { c: C.white, w: 5 } });
  T('s15_ht', 'HANGOUT', HX - 160, HY + 80, 320, 44, { f: 'disp', sz: 34, c: C.ink, align: 'c', va: 'm', lh: 1 });
  fx('s15_h', 'pop', 900, 450); fx('s15_hr', 'scale', 1000, 500); fx('s15_ht', 'rise', 1000, 400, { dy: 10 });
  TX('s15_tg', 'Going out is social currency: ticketed live events grew from 19,000 (2022) to 34,000 (2025).', OX - 54, 904, 884, 80, { sz: 24, c: C.body, lh: 1.25, max: 2 });
  fx('s15_tg', 'fade', 1000, 400);
  // right: who we compete with, in order
  const LX = 1060, LWW = 764;
  L.label('s15_ll', 'Who we compete with, in order', LX, 236);
  fx('s15_ll', 'fade', 150, 300);
  const comp = [
    ['sofa', 'The sofa', 'Staying in. Our first competitor.', true],
    ['', 'District', 'Second competitor. ₹3,259 Cr orders and ₹304 Cr revenue, Jul–Sep 2026.'],
    ['', 'BookMyShow', '₹1,869 Cr income, FY25.'],
    ['', 'Swiggy Dineout + Scenes', 'Dining deals and curated events.'],
    ['', 'Playo', 'Sports booking; claims 5M+ players.'],
  ];
  let cyy = 280;
  comp.forEach(([ic, a, b, hl], i) => {
    const n = chk(`s15_c${i}b`, b, 24, 'body', LWW - 120, 2), h = n > 1 ? 120 : 92, id = `s15_c${i}`;
    R(id, LX, cyy, LWW, h, { r: 18, fill: hl ? C.cy : C.white, line: hl ? null : { c: C.hair, w: 1.5 } });
    T(`${id}n`, String(i + 1), LX + 20, cyy, 50, h, { f: 'disp', sz: 40, c: hl ? C.ink : C.quiet, va: 'm', lh: 1 });
    T(`${id}a`, a, LX + 84, cyy + 14, LWW - 120, 36, { f: 'disp', sz: 28, c: C.ink, va: 'm', lh: 1 });
    T(`${id}b`, b, LX + 84, cyy + 52, LWW - 120, h - 58, { sz: 24, c: hl ? C.ink : C.body, lh: 1.25 });
    if (ic) L.icon(`${id}i`, ic, LX + LWW - 64, cyy + (h - 40) / 2, 40, C.ink, 2);
    L.stag([[id, `${id}n`, `${id}a`, `${id}b`, ...(ic ? [`${id}i`] : [])]], 250 + i * 90, 0, 'rise', 400, { dy: 10 });
    cyy += h + 10;
  });
  R('s15_msg', LX, cyy + 6, LWW, 986 - cyy - 6, { r: 20, fill: C.ink });
  TX('s15_msgt', 'They list, sell a ticket and leave. HANGOUT stays for the whole outing and pays venues upfront.', LX + 28, cyy + 6, LWW - 56, 986 - cyy - 6, { f: 'semi', sz: 26, c: C.white, va: 'm', lh: 1.3, max: 3 });
  fx('s15_msg', 'rise', 800, 450, { dy: 12 }); fx('s15_msgt', 'fade', 880, 400);
  L.src('Sources: District results (Jul–Sep 2026); BookMyShow FY25 filings; Playo; District “Touching Grass” report (Feb 2026).');

  // ================================================================ 16 every pain, an answer
  L.slide({ transition: MORPH, notes: L.notes(
    'Now every pain has an answer. Hidden places get a "near you" feed; the stalled group chat becomes "Plan an outing", where friends invite, vote and split. The trip gets easier with nearby venues first and Adrenals that turn into ride credit and food coupons, which is exactly what our Lulu Mall meetup was missing. Queues get a live crowd level and a queue you join from the phone, at ₹200 an hour instead of ₹250. And saved scores, lap times, photos and places mean the evening is remembered; levels unlock through missions, not spending, and leaderboards rank skill, never money, so the history people build is why they stay.',
    'value proposition canvas (customer side): jobs, pains, gains, pain relievers, gain creators, products') });
  L.bar(); L.num(); L.evidence(4);
  L.outing(['soft', 'soft', 'soft', 'soft', 'soft']);
  L.title('Every pain now has an answer.');
  const AXL = 96, AWL = 760, PXR = 1064, PWR = 760, MID = 960;
  L.label('s16_al', 'What HANGOUT does', AXL, 230);
  L.label('s16_pl', 'What the friend group lives with', PXR, 230, { c: C.ink });
  fx('s16_al', 'fade', 100, 300); fx('s16_pl', 'fade', 100, 300);
  // top row: the product, and the group's jobs
  const prod = ['One app', '“Near you” feed', 'Plan an outing', 'Adrenals'];
  let px = AXL;
  prod.forEach((t, i) => { const c = L.chip(`s16_pr${i}`, t, px, 272, { sz: 24, h: 44, f: 'semi', fill: C.cy, c: C.ink, pad: 36 }); px += c.w + 10; fx(`s16_pr${i}`, 'pop', 150 + i * 50, 320); });
  L.label('s16_jl', 'Jobs', PXR, 278, { c: C.quiet, h: 32 });
  const jobs = ['Hang out with friends', 'Fill a free evening'];
  let jx = PXR + 84;
  jobs.forEach((t, i) => { const c = L.chip(`s16_j${i}`, t, jx, 272, { sz: 24, h: 44, f: 'semi', fill: C.white, line: { c: C.hair, w: 1.5 }, c: C.ink, pad: 36 }); jx += c.w + 10; fx(`s16_j${i}`, 'pop', 150 + i * 50, 320); });
  // five pains, five answers
  const pairs = [
    ['map-pin', 'A “near you” feed of every venue, with what’s there and food nearby.', 'Good places stay hidden.'],
    ['vote', '“Plan an outing”: invite, vote, split.', 'The plan stalls in the group chat.'],
    ['flask-round', 'Adrenals pay for the ride and the food, the two things our Lulu Mall meetup missed.', 'The trip feels bigger than the fun.'],
    ['timer', 'Crowd level, join the queue from the phone, ₹200 an hour, not ₹250.', 'Queues, and poor value per minute.'],
    ['images', 'Saved scores, lap times, photos and places.', 'Nothing to show for the evening.'],
  ];
  const PY = 336, PH = 76, PG = 8;
  pairs.forEach(([ic, ans, pain], i) => {
    const y = PY + i * (PH + PG), id = `s16_${i}`, d = 300 + i * 150;
    R(`${id}p`, PXR, y, PWR, PH, { r: 16, fill: C.white, line: { c: C.hair, w: 1.5 } });
    L.icon(`${id}pi`, 'frown', PXR + 20, y + (PH - 30) / 2, 30, C.quiet, 2);
    TX(`${id}pt`, pain, PXR + 66, y, PWR - 86, PH, { sz: 24, c: C.ink, va: 'm', lh: 1.2, max: 2 });
    L.line(`${id}ln`, AXL + AWL, y + PH / 2, PXR, y + PH / 2, { c: C.cy, w: 3 });
    L.chip(`${id}st`, L.STEPS[i], MID, y + (PH - 38) / 2, { sz: 24, h: 38, f: 'lab', caps: true, ls: 0.06, fill: C.cy, c: C.ink, align: 'c', pad: 28 });
    R(`${id}a`, AXL, y, AWL, PH, { r: 16, fill: C.cyc });
    L.badge(`${id}ab`, ic, AXL + 16, y + (PH - 50) / 2, 50, C.white, C.teal);
    TX(`${id}at`, ans, AXL + 82, y, AWL - 100, PH, { f: 'semi', sz: 24, c: C.ink, va: 'm', lh: 1.2, max: 2 });
    L.stag([[`${id}p`, `${id}pi`, `${id}pt`]], d, 0, 'rise', 360, { dy: 8 });
    fx(`${id}ln`, 'wipe', d + 120, 300, { dir: 'right' });
    fx(`${id}st`, 'pop', d + 200, 320);
    L.stag([[`${id}a`, `${id}ab`, `${id}ab_i`, `${id}at`]], d + 260, 0, 'rise', 360, { dy: 8 });
    L.olLight(i, 'cy', d + 260);
  });
  // gains and gain creators, one row each
  const gY = PY + 5 * (PH + PG) + 4;
  const chipRow = (pre, lab, items, x0, xmax, fill, line, c, t0) => {
    L.label(`${pre}l`, lab, x0, gY + 6, { c });
    fx(`${pre}l`, 'fade', t0, 300);
    let x = x0;
    items.forEach((t, i) => {
      const w = Math.round(L.tw(t, 24, 'body') + 36);
      if (x + w > xmax) L.warn.push(`slide ${L.SI}: ${pre}${i} chip overflows`);
      L.chip(`${pre}${i}`, t, x, gY + 44, { sz: 24, h: 44, f: 'body', fill, line, c: C.ink, pad: 36 });
      fx(`${pre}${i}`, 'rise', t0 + 40 + i * 60, 350, { dy: 8 });
      x += w + 10;
    });
  };
  chipRow('s16_gc', 'Gain creators', ['Levels by missions, not spending', 'Skill leaderboards'], AXL, AXL + AWL, C.cyc, null, C.teal, 1050);
  chipRow('s16_g', 'Gains', ['Plans that happen', 'Money saved', 'Memories kept'], PXR, PXR + PWR, C.white, { c: C.hair, w: 1.5 }, C.quiet, 1050);
  // the other barriers, in one line
  const by = gY + 108;
  R('s16_br', 96, by, 1728, 986 - by, { r: 20, fill: C.ink });
  const bars = [['Stigma', 'off the screen, with friends'], ['Trust', 'verified venues, licences shown'], ['Time', 'short slots, weekday rewards']];
  bars.forEach(([a, b], i) => {
    const x = 132 + i * 576;
    T(`s16_b${i}`, [{ t: a + ': ', c: C.cy, f: 'disp' }, { t: b, c: C.white }], x, by, 556, 986 - by, { sz: 26, va: 'm', lh: 1.2 });
    fx(`s16_b${i}`, 'fade', 1200 + i * 80, 350);
  });
  fx('s16_br', 'rise', 1150, 400, { dy: 10 });
};
