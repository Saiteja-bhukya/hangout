// Batch 1 · slides 1–15: the evening, the journey, the meetup, the market, listening to both sides, the root cause.
'use strict';
module.exports = (L) => {
  const { C, CYG, INKG, add, fx, text, badge, title, eyebrow, chrome, label, source, notes } = L;
  const rise = (names, d, dur = 700, dy = 24, dx) => names.forEach((n) => fx(n, 'rise', d, dur, dx !== undefined ? { dy, dx } : { dy }));
  // greedy word wrap with the real font metrics: number of rendered lines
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

  // =====================================================================
  // 1 · COVER (the reference cover: same clip, same entrances; the text and the two credit columns are new)
  L.slide({
    transition: { type: 'fade', dur: 1000 }, hold: 6600,
    notes: notes(`Good morning, respected professors. I am Sai Teja Bhukya, and my Stage 1 thesis is HANGOUT, a gamified ecosystem for real-world entertainment, guided by Dr. Jayshree Patnaik and Dr. Anusmita Das. HANGOUT helps friend groups step out together to real venues, and helps those venues fill their hours. Let me begin with one ordinary evening that shows the problem.`, 'title'),
  });
  L.video('vid_cover', 'cover', 960, 0, 960, 1080, 'A location pin drops on the city map with a ripple; five friends converge on it along dotted lines and nine nearby activities pop up around them.');
  add({ k: 'text', name: 'eyebrow', x: 126, y: 262, w: 800, h: 32, t: 'M.TECH THESIS · STAGE 1 · 11 DECEMBER 2026', f: 'bold', sz: 19, ls: 0.14, c: C.cyt, va: 'm' });
  add({ k: 'text', name: '!!logo', x: 112, y: 296, w: 860, h: 214, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 196, ls: -0.035, c: C.ink, va: 'm' });
  text('tagline', 'Step out, together.', 124, 524, 820, 80, { f: 'semi', sz: 58, c: C.ink, ls: -0.02, lh: 1.1 });
  text('sub', 'A gamified ecosystem for real-world entertainment', 126, 620, 780, 44, { sz: 28 });
  text('by', [{ t: 'PRESENTED BY\n', f: 'bold', sz: 17, ls: 0.14, c: C.mute }, { t: 'Sai Teja Bhukya\n', f: 'semi', sz: 24, c: C.ink }, { t: 'EM25MTECH11005\nM.Tech Techno-Entrepreneurship\nIIT Hyderabad', sz: 20, c: C.body }], 126, 728, 390, 200, { lh: 1.45 });
  text('guides', [{ t: 'GUIDES\n', f: 'bold', sz: 17, ls: 0.14, c: C.mute }, { t: 'Dr. Jayshree Patnaik\n', f: 'semi', sz: 24, c: C.ink }, { t: 'Thesis guide\n', sz: 20, c: C.body }, { t: 'Dr. Anusmita Das\n', f: 'semi', sz: 24, c: C.ink }, { t: 'Technical guide, Department of Design', sz: 20, c: C.body }], 530, 728, 420, 220, { lh: 1.45 });
  fx('vid_cover', 'play', 0);
  fx('eyebrow', 'fade', 250, 600);
  fx('!!logo', 'rise', 300, 1000, { dy: 60 });
  fx('tagline', 'rise', 700, 800);
  fx('sub', 'rise', 860, 800);
  fx('by', 'rise', 1020, 800);
  fx('guides', 'rise', 1180, 800);

  // =====================================================================
  // 2 · ONE EVENING (the reference group-chat phone; the only scenario in the deck)
  L.slide({
    hold: 7600,
    notes: notes(`That ordinary evening has two sides. A friend group wants to go out, but the plan stalls in the group chat over where to go, how crowded it is and who will book, so the group stays home. At the same time, a game zone nearby has every machine and its staff ready, but no players, so the evening's hours go unsold. Here is how this problem has travelled with me, from 2025 to today.`, 'hook, problem framing'),
  });
  chrome();
  eyebrow('OPENING · ONE EVENING');
  title(['Friends stay home, a game zone sits empty:', 'two sides of one problem.'], { w: 1680 });
  {
    const top = 432, h = 568;
    // the friend group
    add({ k: 'rect', name: 'pA', x: 120, y: top, w: 820, h, r: 28, fill: C.surf });
    badge('pAb', 'users', 152, top + 34, 64, 'tint');
    label('pAl', 'THE FRIEND GROUP', 236, top + 36, 400, { c: C.cyt });
    maxLines('pAh', 'Plans stall in the\ngroup chat', 30, 'semi', 340, 2);
    text('pAh', 'Plans stall in the\ngroup chat', 236, top + 64, 340, 84, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
    rise(['pA'], 100, 800, 30); rise(['pAb', 'pAb_i', 'pAl', 'pAh'], 250);
    const ph = L.phone(604, top + 30, { clip: 'chat', alt: 'The “Saturday plan??” group chat floods with messages about where to go, what it costs and who pays, and the unread count climbs.' }, { k: 0.56, p: 'ph2' });
    L.phoneIn(ph, 600, 80);
    fx(ph.scr, 'play', 1100);
    L.phoneCap('ph2cap', 604 + 207 * 0.56 - 160, top + 30 + 868 * 0.56 + 8, 320, 1400);
    badge('pAo', 'house', 152, top + h - 92, 56, 'grey');
    text('pAot', 'The group stays home.', 228, top + h - 92, 320, 56, { f: 'semi', sz: 26, c: C.ink, va: 'm', lh: 1.2 });
    rise(['pAo', 'pAo_i', 'pAot'], 4700);
    // the game zone
    const X = 980;
    add({ k: 'rect', name: 'pB', x: X, y: top, w: 820, h, r: 28, fill: C.surf });
    badge('pBb', 'gamepad-2', X + 32, top + 34, 64, 'deept');
    label('pBl', 'THE GAME ZONE', X + 116, top + 36, 600, { c: C.deep });
    text('pBh', 'Machines and staff wait for players', X + 116, top + 64, 680, 44, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
    rise(['pB'], 200, 800, 30); rise(['pBb', 'pBb_i', 'pBl', 'pBh'], 350);
    const ic = ['gamepad-2', 'car', 'target', 'glasses', 'trophy', 'joystick', 'circle-dot', 'goal', 'dices', 'zap'];
    ic.forEach((icn, i) => {
      const c = i % 5, r = Math.floor(i / 5), x = X + 32 + c * 152, y = top + 150 + r * 118;
      add({ k: 'rect', name: `bay${i}`, x, y, w: 140, h: 104, r: 20, fill: C.white, line: { c: C.line, w: 1.5 } });
      add({ k: 'icon', name: `bayd${i}`, x: x + 48, y: y + 30, s: 44, icon: icn, c: C.faint, sw: 1.8 });
      add({ k: 'rect', name: `bayl${i}`, x, y, w: 140, h: 104, r: 20, fill: C.cyl, line: { c: C.cyl2, w: 1.5 } });
      add({ k: 'icon', name: `bayi${i}`, x: x + 48, y: y + 30, s: 44, icon: icn, c: C.cyd, sw: 1.8 });
      const t0 = 700 + i * 50;
      [`bay${i}`, `bayd${i}`, `bayl${i}`, `bayi${i}`].forEach((n) => fx(n, 'fade', t0, 400));
      const td = 1600 + i * 290;
      fx(`bayl${i}`, 'out', td, 500); fx(`bayi${i}`, 'out', td, 500);
    });
    text('bayc', 'Every bay ready, none in use', X + 32, top + 392, 756, 30, { f: 'semi', sz: 19, c: C.mute });
    fx('bayc', 'fade', 4400, 500);
    badge('pBo', 'clock-3', X + 32, top + h - 92, 56, 'grey');
    text('pBot', 'The evening’s hours go unsold.', X + 108, top + h - 92, 680, 56, { f: 'semi', sz: 26, c: C.ink, va: 'm', lh: 1.2 });
    rise(['pBo', 'pBo_i', 'pBot'], 4900);
    // the tie: same evening
    add({ k: 'rect', name: 'same', x: 852, y: top - 24, w: 216, h: 48, r: 24, fill: C.white, line: { c: C.cy, w: 2 }, sh: 'soft' });
    add({ k: 'icon', name: 'same_i', x: 876, y: top - 12, s: 24, icon: 'moon', c: C.cyd, sw: 2.2 });
    text('same_t', 'Same evening', 908, top - 24, 150, 48, { f: 'semi', sz: 20, c: C.ink, va: 'm', lh: 1.1 });
    ['same', 'same_i', 'same_t'].forEach((n) => fx(n, 'pop', 500, 550));
  }

  // =====================================================================
  // 3 · THE JOURNEY (reference journey rail: line draws, nodes pop as it passes)
  L.slide({
    hold: 6800,
    notes: notes(`That problem did not reach me in one day; it has a timeline. It began with an arcade meetup at Lulu Mall in May 2025, became an idea with the first survey and Review I in July 2026, and grew through venue visits, a student workshop and Review II. Today we stand between December, when venues agreed and the IA was rebuilt, and the live test at the fest in January 2027. Let me go back to where it began.`, 'agenda'),
  });
  chrome();
  eyebrow('OPENING · THE JOURNEY');
  title(['From one meetup in 2025 to a live test', 'in January 2027.'], { w: 1680 });
  {
    const steps = [['users', 'MAY 2025', 'Arcade meetup at Lulu Mall'], ['lightbulb', 'JUL 2026', 'Idea, first survey, Review I'], ['store', 'AUG 2026', 'Venue visits'],
      ['presentation', 'OCT 2026', 'Student workshop'], ['clipboard-check', 'NOV 2026', 'Review II'], ['handshake', 'DEC 2026', 'Venues agree, IA rebuilt'],
      ['flag', 'JAN 2027', 'Live test at the fest'], ['smartphone', 'MAR 2027', 'Full app'], ['map-pinned', 'MAY 2027', '10+ venues']];
    const x0 = 220, gap = 185, cy = 700, d = 64, xT = x0 + 5.5 * gap;
    const wipeDur = 2600, tAt = (x) => 350 + ((x - x0) / (gap * 8)) * wipeDur;
    add({ k: 'rect', name: 'rail_b', x: x0, y: cy - 2, w: gap * 8, h: 4, r: 2, fill: C.line });
    add({ k: 'rect', name: 'rail_p', x: x0, y: cy - 2, w: xT - x0, h: 4, r: 2, fill: C.cy });
    fx('rail_b', 'wipe', 350, wipeDur, { dir: 'left' }); fx('rail_p', 'wipe', 350, tAt(xT) - 350, { dir: 'left' });
    steps.forEach(([ic, dt, h], i) => {
      const cx = x0 + i * gap, past = cx < xT, above = i % 2 === 0;
      add({ k: 'oval', name: `node${i}`, x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: past ? CYG : C.white, line: past ? null : { c: C.cy, w: 3 }, sh: past ? undefined : 'soft' });
      add({ k: 'icon', name: `nic${i}`, x: cx - 15, y: cy - 15, s: 30, icon: ic, c: past ? C.white : C.cyd, sw: 2 });
      const by = above ? cy - d / 2 - 128 : cy + d / 2 + 24;
      add({ k: 'line', name: `tk${i}`, x1: cx, y1: above ? by + 104 : cy + d / 2 + 4, x2: cx, y2: above ? cy - d / 2 - 4 : by - 2, c: C.line, w: 2 });
      text(`dt${i}`, dt, cx - 170, by, 340, 28, { f: 'bold', sz: 17, ls: 0.12, c: past ? C.cyt : C.mute, align: 'c', va: 'm', lh: 1.1 });
      maxLines(`ev${i}`, h, 22, 'semi', 300, 2);
      text(`ev${i}`, h, cx - 160, by + 32, 320, 66, { f: 'semi', sz: 22, c: C.ink, align: 'c', lh: 1.25 });
      const t0 = tAt(cx) - 80;
      fx(`node${i}`, 'pop', t0, 520); fx(`nic${i}`, 'pop', t0 + 60, 520);
      fx(`tk${i}`, 'fade', t0 + 100, 300);
      fx(`dt${i}`, 'fade', t0 + 120, 400); fx(`ev${i}`, 'rise', t0 + 150, 600, { dy: above ? -14 : 14 });
    });
    // today marker, between December 2026 and January 2027
    add({ k: 'rect', name: 'today', x: xT - 48, y: cy - 19, w: 96, h: 38, r: 19, fill: INKG, sh: 'card', t: 'Today', f: 'semi', sz: 18, c: C.white, align: 'c', va: 'm' });
    fx('today', 'rise', 3300, 650, { dy: -60 });
  }

  // =====================================================================
  // 4 · THE MEETUP
  L.slide({
    hold: 7600,
    notes: notes(`It began with that meetup, which I organised. Before HANGOUT, I phoned venues about crowd and rates, and nothing was kept after playing: venues sell a business, not an experience. At Lulu Mall in May 2025, 50 to 60-plus people came for bowling and arcade with ₹400 of tokens each; they called it the best meetup ever and said they would pay with their own money next time, though food and transport were missing. Was this only my circle, or a wider trend?`, 'background, idea origin'),
  });
  chrome();
  eyebrow('MAY 2025 · THE MEETUP');
  title(['The idea came from', 'organising outings myself.'], { w: 1000 });
  {
    label('bl', 'BEFORE HANGOUT', 122, 470, 600);
    fx('bl', 'fade', 300, 400);
    [['phone-call', 'I phoned venues to ask about crowd and rates'], ['image-off', 'After playing, nothing was kept']].forEach(([ic, h], i) => {
      const y = 512 + i * 96;
      badge(`r${i}`, ic, 120, y, 72, 'grey');
      text(`r${i}h`, h, 216, y, 860, 72, { f: 'semi', sz: 28, c: C.ink, va: 'm', lh: 1.2 });
      rise([`r${i}`, `r${i}_i`, `r${i}h`], 400 + i * 220, 700, 0, -40);
    });
    add({ k: 'rect', name: 'ins', x: 120, y: 744, w: 940, h: 156, r: 26, fill: C.cyl });
    badge('insb', 'quote', 152, 786, 72, 'solid');
    text('inst', '“Venues sell a business, not an experience.”', 252, 774, 780, 48, { f: 'semi', sz: 32, c: C.ink, lh: 1.2 });
    text('insd', 'What I saw as an organiser', 252, 828, 780, 36, { sz: 21 });
    rise(['ins', 'insb', 'insb_i', 'inst', 'insd'], 1000, 750, 30);
    // the meetup
    L.photo('ph', 1180, 150, 620, 400, '[meetup photo to come]', 1500);
    label('ml', 'MAY 2025 · LULU MALL, HYDERABAD', 1182, 586, 620, { c: C.cyt });
    fx('ml', 'fade', 1800, 400);
    const n0 = L.counter('n0', '50–60+', 1180, 622, 64, { d: 1950, dur: 1200 });
    const n1 = L.counter('n1', '₹400', 1510, 622, 64, { d: 2100, dur: 1200 });
    text('mt0', 'people came for bowling\nand arcade', 1182, 702, 300, 60, { sz: 20, lh: 1.35 });
    text('mt1', 'tokens for each person', 1512, 702, 290, 60, { sz: 20, lh: 1.35 });
    fx('mt0', 'fade', 2300, 500); fx('mt1', 'fade', 2450, 500);
    text('mq', '“The best meetup ever.”', 1180, 790, 620, 44, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
    text('mq2', 'Next time, they would pay with their own money', 1180, 836, 620, 34, { sz: 21 });
    rise(['mq', 'mq2'], Math.max(n0.end, n1.end) - 300);
    add({ k: 'rect', name: 'miss', x: 1180, y: 896, w: 340, h: 52, r: 26, fill: C.white, line: { c: C.faint, w: 2 } });
    add({ k: 'icon', name: 'miss_i', x: 1200, y: 910, s: 24, icon: 'circle-dashed', c: C.mute, sw: 2.2 });
    text('miss_t', 'Missing: food and transport', 1234, 896, 280, 52, { f: 'semi', sz: 20, c: C.body, va: 'm', lh: 1.1 });
    const tm = Math.max(n0.end, n1.end) + 300;
    ['miss', 'miss_i', 'miss_t'].forEach((n) => { fx(n, 'pop', tm, 500); fx(n, 'shake', tm + 650, 650); });
  }

  // =====================================================================
  // 5 · THE TREND (reference big-number row, rolling counters)
  L.slide({
    hold: 7600,
    notes: notes(`And it is a wider trend, starting with cinema. Ormax reports that admissions fell 6% in 2025 to 83.2 crore while the average ticket rose 20% to ₹161, and ₹99 Cinema Day brings three to four times the usual footfall, so price per hour moves people. In April 2026, 65% of Gen Z chose movies and 63% chose activity outings, almost level. So does India have the venues to serve them?`, 'background, market trend'),
  });
  chrome();
  eyebrow('JULY 2026 · THE TREND');
  title(['Cinema is getting costlier while', 'activity outings catch up.'], { w: 1680 });
  {
    const nums = [['−6%', 'cinema admissions in 2025,\ndown to 83.2 crore'], ['₹161', 'average ticket, up 20% in a year'], ['3–4×', 'the usual footfall on ₹99 Cinema Day']];
    let tEnd = 0;
    nums.forEach(([v, l], i) => {
      const x = 120 + i * 576, t0 = 300 + i * 450;
      const r = L.counter(`cv${i}`, v, x, 404, 120, { d: t0, dur: 1100 });
      tEnd = r.end;
      add({ k: 'rect', name: `cu${i}`, x: x + 4, y: 566, w: 64, h: 6, r: 3, fill: C.cy });
      text(`cl${i}`, l, x + 4, 590, 470, 70, { sz: 22, lh: 1.38 });
      fx(`cu${i}`, 'wipe', t0 + 300, 500, { dir: 'left' }); fx(`cl${i}`, 'fade', t0 + 400, 500);
    });
    source('src1', 'Source: Ormax Media, 2025', 124, 668, 800, 1600);
    label('gl', 'WHAT GEN Z CHOOSE FOR AN OUTING · APRIL 2026', 122, 728, 980);
    fx('gl', 'fade', tEnd - 300, 400);
    [['Movies', 65, '9AA8B7'], ['Activity outings', 63, CYG]].forEach(([n, v, f], i) => {
      const y = 776 + i * 70, w = 560 * v / 100;
      text(`gn${i}`, n, 120, y, 240, 44, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.1 });
      add({ k: 'rect', name: `gb${i}`, x: 380, y: y + 6, w, h: 32, r: 16, fill: f });
      text(`gv${i}`, `${v}%`, 380 + w + 16, y, 120, 44, { f: 'disp', sz: 32, c: C.ink, va: 'm', lh: 1.1 });
      fx(`gn${i}`, 'fade', tEnd - 200, 400);
      fx(`gb${i}`, 'wipe', tEnd, 1100 * v / 65, { dir: 'left' }); fx(`gv${i}`, 'scale', tEnd + 1100 * v / 65 - 100, 500, { from: 0.85 });
    });
    source('src2', 'Source: Gen Z outing report, April 2026', 124, 916, 900, tEnd + 1300);
    add({ k: 'rect', name: 'mean', x: 1180, y: 728, w: 620, h: 216, r: 28, fill: C.cyl });
    badge('meanb', 'lightbulb', 1212, 760, 64, 'solid');
    label('meanl', 'WHAT IT MEANS', 1296, 776, 460, { c: C.cyt });
    text('meant', 'Price per hour moves footfall, and activity outings now almost match movies.', 1212, 842, 560, 90, { f: 'semi', sz: 24, c: C.ink, lh: 1.32 });
    rise(['mean', 'meanb', 'meanb_i', 'meanl', 'meant'], tEnd + 1500, 750, 30);
  }

  // =====================================================================
  // 6 · THE MARKET
  L.slide({
    hold: 8200,
    notes: notes(`India does have the venues. The indoor amusement market is worth between ₹5,090 crore, by the IPO filing, and about ₹15,000 crore, by ANAROCK–IAAPI, with 500-plus centres in 83 cities and space growing to 11 million square feet by 2028. Yet although 52.4% of visitors come monthly or more, half name high prices and a fifth name crowding as what keeps them away. So how are these venues run here, compared with abroad?`, 'market context'),
  });
  chrome();
  eyebrow('JULY 2026 · THE MARKET');
  title(['India has the venues, but price', 'and crowding keep people away.'], { w: 1680 });
  {
    label('supl', 'THE VENUES ARE THERE', 122, 412, 700, { c: C.cyt });
    fx('supl', 'fade', 250, 400);
    const sz = 96, y = 446;
    const a = L.counter('mk0', '₹5,090', 118, y, sz, { d: 400, dur: 1200 });
    const dashW = L.tw('–', sz, 'disp') - 0.02 * sz;
    text('mkd', '–', 118 + a.W - 4, y, dashW + 8, a.L, { f: 'disp', sz, ls: -0.02, c: C.ink, lhPx: a.L, align: 'c' });
    const b = L.counter('mk1', '15,000', 118 + a.W + dashW, y, sz, { d: 400, dur: 1200, order: 'rtl' });
    text('mkcr', 'Cr', 118 + a.W + dashW + b.W + 22, y, 200, a.L, { f: 'disp', sz, ls: -0.02, c: C.ink, lhPx: a.L });
    fx('mkd', 'fade', 400, 400); fx('mkcr', 'fade', 600, 400);
    const tR = Math.max(a.end, b.end);
    text('mktc', 'Indian indoor amusement market, low and high estimates', 124, 568, 940, 36, { sz: 22 });
    source('mkts', 'Sources: IPO RHP, FY2025 · ANAROCK–IAAPI coverage, March 2026', 124, 606, 940, tR - 200);
    fx('mktc', 'fade', tR - 400, 500);
    const s0 = L.counter('sv0', '500+', 120, 676, 72, { d: tR + 100, dur: 1000 });
    const s1 = L.counter('sv1', '11', 500, 676, 72, { d: tR + 300, dur: 1000 });
    text('sv1u', 'M sq ft', 500 + s1.W + 14, 676, 300, s1.L, { f: 'disp', sz: 72, ls: -0.02, c: C.ink, lhPx: s1.L });
    fx('sv1u', 'fade', tR + 300, 400);
    [[120, 300, 'indoor amusement centres in 83 cities'], [500, 520, 'of space by 2028, up from 6.6 M']].forEach(([x, w, l], i) => {
      add({ k: 'rect', name: `su${i}`, x: x + 4, y: 772, w: 64, h: 6, r: 3, fill: C.cy });
      text(`sl${i}`, l, x + 4, 792, w, 66, { sz: 22, lh: 1.38 });
      fx(`su${i}`, 'wipe', tR + 400 + i * 200, 500, { dir: 'left' }); fx(`sl${i}`, 'fade', tR + 500 + i * 200, 500);
    });
    source('jll', 'Source: JLL', 124, 876, 600, tR + 900);
    const tP = Math.max(s0.end, s1.end) - 400;
    add({ k: 'rect', name: 'dm', x: 1140, y: 410, w: 660, h: 550, r: 28, fill: C.surf });
    label('dml', 'BUT PEOPLE HOLD BACK', 1180, 446, 560, { c: C.cyt });
    rise(['dm', 'dml'], tP, 750, 0, 60);
    const dv = L.counter('dmv', '52.4%', 1176, 482, 96, { d: tP + 800, dur: 1100, panel: 'dm', bg: C.surf });
    text('dmc', 'of visitors come monthly or more', 1182, 602, 580, 34, { sz: 22 });
    fx('dmc', 'fade', tP + 900, 500);
    add({ k: 'rect', name: 'dmd', x: 1180, y: 660, w: 580, h: 2, fill: C.line });
    fx('dmd', 'wipe', dv.end - 400, 500, { dir: 'left' });
    label('kl', 'WHAT KEEPS THEM AWAY', 1180, 684, 560);
    fx('kl', 'fade', dv.end - 300, 400);
    [['High prices', 50], ['Crowding', 20]].forEach(([n, v], i) => {
      const yy = 730 + i * 74, t0 = dv.end - 200 + i * 250;
      text(`kn${i}`, n, 1180, yy, 200, 44, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.1 });
      add({ k: 'rect', name: `kt${i}`, x: 1380, y: yy + 8, w: 280, h: 28, r: 14, fill: C.white });
      add({ k: 'rect', name: `kb${i}`, x: 1380, y: yy + 8, w: 280 * v / 100, h: 28, r: 14, fill: CYG });
      text(`kv${i}`, `${v}%`, 1676, yy, 110, 44, { f: 'disp', sz: 32, c: C.ink, va: 'm', lh: 1.1 });
      fx(`kn${i}`, 'fade', t0, 400); fx(`kt${i}`, 'fade', t0, 400);
      fx(`kb${i}`, 'wipe', t0 + 100, 800, { dir: 'left' }); fx(`kv${i}`, 'fade', t0 + 600, 400);
    });
    source('anr', 'Source: ANAROCK survey', 1182, 900, 580, dv.end + 700);
  }

  // =====================================================================
  // 7 · INDIA VS ABROAD
  L.slide({
    hold: 8400,
    notes: notes(`They are run very differently. In India, 72% of amusement space sits inside malls, a fifth of malls are over 40% vacant, and chains like Timezone grow while independents have no memberships, online booking or saved history. Abroad, 56.7% of venues offer memberships, members visit 4.9 times a year instead of 1.3, and online booking brings 45% of revenue. Since Indians are enthusiastic to try, is this gap a real opportunity?`, 'opportunity identification'),
  });
  chrome();
  eyebrow('JULY 2026 · INDIA VS ABROAD');
  title(['Abroad, venues are part of the culture; India’s', 'independents lack the repeat-visit engine.'], { w: 1680, sz: 64 });
  {
    const cols = [
      ['IN INDIA', 'Independents struggle', C.deep, 'store', [['72%', 'of amusement space sits inside malls'], ['20%', 'of malls are more than 40% vacant'], ['~93', 'Timezone venues: chains grow, independents struggle'], [null, 'No memberships, online booking or saved history']], 'Sources: JLL · Knight Frank, December 2025'],
      ['ABROAD', 'Repeat visits pay', C.cyt, 'repeat', [['56.7%', 'of venues offer memberships;\nmembers visit 4.9× a year, not 1.3×'], ['45%', 'of revenue comes from online booking'], ['37%', 'of Dave & Buster’s revenue is food'], ['¥614.7 bn', 'Japan’s arcade market, FY2024']], 'Sources: ROLLER 2026 · Dave & Buster’s annual report'],
    ];
    cols.forEach(([lb, hd, col, ic, rows, src], k) => {
      const X = 120 + k * 860, side = k ? 1 : -1;
      add({ k: 'rect', name: `cc${k}`, x: X, y: 400, w: 820, h: 480, r: 28, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(`cb${k}`, ic, X + 32, 430, 60, k ? 'tint' : 'deept');
      label(`cl${k}`, lb, X + 110, 430, 500, { c: col });
      text(`ch${k}`, hd, X + 110, 456, 680, 40, { f: 'semi', sz: 28, c: C.ink, lh: 1.2 });
      rise([`cc${k}`, `cb${k}`, `cb${k}_i`, `cl${k}`, `ch${k}`], 250 + k * 200, 750, 0, side * 50);
      rows.forEach(([v, l], i) => {
        const y = 522 + i * 78, t0 = 900 + (i * 2 + k) * 330;
        add({ k: 'rect', name: `cd${k}${i}`, x: X + 32, y: y - 8, w: 756, h: 1.5, fill: C.line });
        if (v) text(`cv${k}${i}`, v, X + 32, y, 220, 66, { f: 'disp', sz: 36, c: C.ink, va: 'm', ls: -0.02, lh: 1.1 });
        else { add({ k: 'oval', name: `cv${k}${i}`, x: X + 32, y: y + 15, w: 36, h: 36, fill: 'EEF2F6' }); add({ k: 'icon', name: `cx${k}${i}`, x: X + 40, y: y + 23, s: 20, icon: 'x', c: C.mute, sw: 2.6 }); fx(`cx${k}${i}`, 'rise', t0, 600, { dy: 0, dx: side * 40 }); }
        const tx = k ? 260 : 170;
        maxLines(`ct${k}${i}`, l, 21, 'body', 788 - tx, 2);
        text(`ct${k}${i}`, l, X + tx, y, 788 - tx, 66, { sz: 21, va: 'm', lh: 1.3 });
        fx(`cd${k}${i}`, 'fade', t0, 400);
        rise([`cv${k}${i}`, `ct${k}${i}`], t0, 600, 0, side * 40);
      });
      source(`cs${k}`, src, X + 34, 838, 760, 3700);
    });
    add({ k: 'rect', name: 'gap', x: 120, y: 900, w: 1680, h: 80, r: 22, fill: C.cyl });
    add({ k: 'icon', name: 'gap_i', x: 152, y: 926, s: 28, icon: 'repeat', c: C.cyd, sw: 2.2 });
    maxLines('gap_t', 'The gap: India’s independent venues lack the repeat-visit tools that work abroad, yet Indians are enthusiastic to try.', 22, 'semi', 1580, 1);
    text('gap_t', 'The gap: India’s independent venues lack the repeat-visit tools that work abroad, yet Indians are enthusiastic to try.', 198, 900, 1590, 80, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.2 });
    ['gap', 'gap_i', 'gap_t'].forEach((n) => fx(n, 'wipe', 4000, 900, { dir: 'left' }));
  }

  // =====================================================================
  // 8 · THE OPPORTUNITY
  L.slide({
    hold: 8200,
    notes: notes(`A gap becomes an opportunity only if people will pay to close it. The need is shared fun with friends, as the meetup showed; the want is better planning, which 53.6% would pay more for; and the demand is real spend, with 60.7% spending ₹500 to 2,000 per person per outing. The market is large, independents are underserved, groups struggle to plan, and a phone-first generation is ready to book. So I set out to listen to both sides.`, 'need–want–demand, opportunity characteristics and assessment'),
  });
  chrome();
  eyebrow('JULY 2026 · THE OPPORTUNITY');
  title(['The need was real, and people were already', 'willing to pay for a better way.'], { w: 1680 });
  {
    const base = 962;
    const steps = [['Need', 'Shared fun with friends', null, 'as the meetup’s response showed', 200, C.cyl, C.cyt, C.body],
      ['Want', null, '53.6%', 'would pay more for better planning', 320, C.cyl2, C.cyt, C.body],
      ['Demand', null, '60.7%', 'spend ₹500–2,000 per person per outing', 440, C.cy, C.white, C.white]];
    let tEnd = 0;
    steps.forEach(([lb, h, v, ev, sh, fill, lc, ec], i) => {
      const x = 120 + i * 336, top = base - sh, t0 = 400 + i * 800;
      add({ k: 'rect', name: `st${i}`, x, y: top, w: 320, h: sh, r: 20, fill, sh: i === 2 ? 'glow' : undefined });
      label(`stl${i}`, lb.toUpperCase(), x + 28, top + 26, 260, { c: lc });
      fx(`st${i}`, 'wipe', t0, 700, { dir: 'down' }); fx(`stl${i}`, 'fade', t0 + 350, 400);
      if (h) { text(`sth${i}`, h, x + 28, top + 60, 280, 40, { f: 'semi', sz: 24, c: C.ink, lh: 1.2 }); fx(`sth${i}`, 'fade', t0 + 450, 450); }
      if (v) { const r = L.counter(`stv${i}`, v, x + 26, top + 62, 64, { d: t0 + 700, dur: 1000, panel: `st${i}`, bg: fill, c: i === 2 ? C.white : C.ink }); tEnd = r.end; }
      text(`ste${i}`, ev, x + 28, top + (v ? 148 : 104), 270, 66, { sz: 20, c: ec, lh: 1.38 });
      fx(`ste${i}`, 'fade', t0 + 600, 500);
    });
    add({ k: 'rect', name: 'oc', x: 1180, y: 410, w: 620, h: 552, r: 28, fill: C.surf });
    label('ocl', 'OPPORTUNITY CHECK', 1216, 444, 560, { c: C.cyt });
    rise(['oc', 'ocl'], tEnd - 300, 750, 30);
    [['A large and growing market', 'the market range shown earlier'], ['Underserved independent venues', 'no online booking, memberships or history'], ['A gap on the demand side', 'friend groups struggle to find and plan'], ['The right timing', 'a phone-first generation ready to book']].forEach(([h, d], i) => {
      const y = 496 + i * 112, t0 = tEnd + 200 + i * 280;
      add({ k: 'icon', name: `ok${i}`, x: 1216, y: y + 4, s: 30, icon: 'circle-check', c: C.cy, sw: 2.4 });
      text(`okt${i}`, [{ t: h + '\n', f: 'semi', sz: 24, c: C.ink }, { t: d, sz: 20, c: C.body }], 1262, y, 510, 90, { lh: 1.35 });
      fx(`ok${i}`, 'pop', t0, 450); fx(`okt${i}`, 'fade', t0 + 50, 450);
    });
  }

  // =====================================================================
  // 9 · LISTENING (tree: 357 at the head, four sources below)
  L.slide({
    hold: 8200,
    notes: notes(`Listening meant collecting 357 data points from customers and venues between July and December 2026. Customers gave us 306 of them: 56 responses to the first survey on discovery and planning, 217 valid responses to the second survey on pain points, rewards and habits, and 33 one-to-one interviews with students and young professionals. Venues gave us 51 in-person interviews with owners and managers. Let me start with what the first survey found.`, 'immerse, observe, engage; research design'),
  });
  chrome();
  eyebrow('JULY–DECEMBER 2026 · LISTENING');
  title(['357 voices shaped every decision', 'that followed.']);
  {
    // head node
    add({ k: 'rect', name: 'hd', x: 700, y: 404, w: 520, h: 178, r: 28, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'card' });
    fx('hd', 'rise', 200, 700, { dy: 24 });
    const h = L.counter('hdn', '357', 960, 410, 100, { d: 600, dur: 1200, align: 'c', panel: 'hd' });
    text('hdc', 'data points from customers and venues', 720, 532, 480, 34, { sz: 22, align: 'c', va: 'm' });
    fx('hdc', 'fade', 900, 500);
    // branches
    const kids = [['clipboard-list', '56', 'Survey 1 · July 2026', 'Discovery, deciding and planning'],
      ['clipboard-check', '217', 'Survey 2 · July–December 2026', 'Pain points, rewards and habits'],
      ['users-round', '33', 'User interviews', 'Students and young professionals, one to one'],
      ['store', '51', 'Venue interviews', 'Owners and managers, in person']];
    const cx = [330, 730, 1130, 1595], cardY = 768, bus = 650;
    const tB = h.end;
    line('stem', 960, 582, 960, bus, tB, 'up', { dur: 300 });
    line('busl', cx[0], bus, 960, bus, tB + 300, 'right', { dur: 450 });
    line('busr', 960, bus, cx[3], bus, tB + 300, 'left', { dur: 450 });
    // group frames (the brackets): customers over the first three, venues over the fourth
    add({ k: 'rect', name: 'gA', x: 120, y: 720, w: 1220, h: 280, r: 30, fill: null, line: { c: C.cyl2, w: 2, dash: 'dash' } });
    add({ k: 'rect', name: 'gB', x: 1380, y: 720, w: 420, h: 280, r: 30, fill: null, line: { c: C.grey, w: 2, dash: 'dash' } });
    add({ k: 'rect', name: 'gAl', x: 412, y: 704, w: 236, h: 32, r: 16, fill: C.white, t: 'CUSTOMERS · 306', f: 'bold', sz: 16, ls: 0.12, c: C.cyt, align: 'c', va: 'm' });
    add({ k: 'rect', name: 'gBl', x: 1412, y: 704, w: 168, h: 32, r: 16, fill: C.white, t: 'VENUES · 51', f: 'bold', sz: 16, ls: 0.12, c: C.deep, align: 'c', va: 'm' });
    let tLast = 0;
    kids.forEach(([ic, n, h1, d1], i) => {
      const t0 = tB + 750 + i * 380;
      line(`dr${i}`, cx[i], bus, cx[i], cardY, t0, 'up', { dur: 260 });
      const x = i < 3 ? 140 + i * 400 : 1400, w = i < 3 ? 380 : 380;
      add({ k: 'rect', name: `kc${i}`, x, y: cardY, w, h: 212, r: 24, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      fx(`kc${i}`, 'rise', t0 + 200, 600, { dy: -30 });
      badge(`kb${i}`, ic, x + 24, cardY + 26, 60, i === 3 ? 'deept' : 'tint');
      [`kb${i}`, `kb${i}_i`].forEach((nm) => fx(nm, 'rise', t0 + 200, 600, { dy: -30 }));
      const r = L.counter(`kn${i}`, n, x + 104, cardY + 18, 64, { d: t0 + 800, dur: 900, panel: `kc${i}`, c: i === 3 ? C.deep : C.ink });
      tLast = r.end;
      maxLines(`kh${i}`, h1, 21, 'semi', w - 48, 1);
      text(`kh${i}`, h1, x + 24, cardY + 106, w - 48, 32, { f: 'semi', sz: 21, c: C.ink, lh: 1.2 });
      maxLines(`kd${i}`, d1, 19, 'body', w - 48, 2);
      text(`kd${i}`, d1, x + 24, cardY + 140, w - 48, 60, { sz: 19, lh: 1.35 });
      fx(`kh${i}`, 'fade', t0 + 600, 450); fx(`kd${i}`, 'fade', t0 + 700, 450);
    });
    ['gA', 'gB', 'gAl', 'gBl'].forEach((nm) => fx(nm, 'fade', tLast + 100, 600));
  }

  // =====================================================================
  // 10 · SURVEY 1 (reference donut rings, one per finding)
  L.slide({
    hold: 7800,
    notes: notes(`The first survey, with 56 responses, showed that the trouble starts before anyone leaves home. 69.6% had missed a good place because they did not know about it, 55.4% take more than 20 minutes to decide where to go, 75.0% will wait 20 minutes at most, and 76.8% rate group planning as hard. Discovery, deciding and planning all fail first, so the second survey asked how people actually go out.`, 'customer research findings'),
  });
  chrome();
  eyebrow('JULY 2026 · SURVEY 1');
  title(['Customers struggle before', 'the outing even begins.']);
  {
    const rings = [[69.6, 'missed a good place because they didn’t know it'], [55.4, 'take 20+ minutes to decide where to go'], [75.0, 'will wait 20 minutes at most'], [76.8, 'rate group planning hard\n(4–5 of 5)']];
    const R = 110, ang = (a) => (((270 + a) % 360) * 60000);
    let tEnd = 0;
    rings.forEach(([v, l], i) => {
      const cx = 330 + i * 420, cy = 412 + R, t0 = 300 + i * 380;
      add({ k: 'rect', name: `rt${i}`, x: cx - R, y: cy - R, w: 2 * R, h: 2 * R, geom: 'blockArc', adj: { adj1: ang(0.01), adj2: ang(359.9), adj3: 12000 }, fill: C.line, donut: { a0: 0.01, a1: 359.9, t: 0.12 } });
      add({ k: 'rect', name: `rv${i}`, x: cx - R, y: cy - R, w: 2 * R, h: 2 * R, geom: 'blockArc', adj: { adj1: ang(0.01), adj2: ang(v * 3.6), adj3: 12000 }, fill: C.cy, donut: { a0: 0.01, a1: v * 3.6, t: 0.12 } });
      fx(`rt${i}`, 'fade', t0, 400); fx(`rv${i}`, 'wheel', t0 + 100, 1100);
      const r = L.counter(`rn${i}`, `${v.toFixed(1)}%`, cx, cy - 26, 42, { d: t0 + 150, dur: 1000, align: 'c' });
      tEnd = r.end;
      maxLines(`rl${i}`, l, 22, 'body', 320, 2);
      text(`rl${i}`, l, cx - 170, cy + R + 22, 340, 64, { sz: 22, align: 'c', lh: 1.36 });
      fx(`rl${i}`, 'rise', t0 + 400, 650, { dy: 18 });
    });
    source('s10', 'Source: Survey 1, n = 56', 124, 820, 600, tEnd - 300);
    add({ k: 'rect', name: 'call', x: 120, y: 870, w: 1680, h: 104, r: 26, fill: INKG, sh: 'card' });
    badge('callb', 'lightbulb', 152, 892, 60, 'solid');
    text('callt', 'Discovery, deciding and planning all fail before anyone leaves home.', 236, 870, 1520, 104, { f: 'semi', sz: 30, c: C.white, va: 'm', lh: 1.2 });
    rise(['call', 'callb', 'callb_i', 'callt'], tEnd + 100, 750, 40);
  }

  // =====================================================================
  // 11 · SURVEY 2 (three panels)
  L.slide({
    hold: 8400,
    notes: notes(`The second survey, with 217 valid responses from mostly college students, showed how rare and unplanned outings are. 60% went out only one to three times in the last two months; 81% go with friends and 50% with family; and last time, 69% simply walked in and paid, while only 17% booked on an app. So friend groups are the core, and booking apps have barely touched this habit; next, I went to see the venues themselves.`, 'customer research findings'),
  });
  chrome();
  eyebrow('JULY–DECEMBER 2026 · SURVEY 2');
  title(['Outings are rare, mostly with friends, and', 'almost never booked on an app.'], { w: 1680 });
  {
    const top = 404, H = 520;
    // how often
    add({ k: 'rect', name: 'fA', x: 120, y: top, w: 640, h: H, r: 28, fill: C.surf });
    label('fAl', 'HOW OFTEN, LAST TWO MONTHS', 156, top + 34, 560, { c: C.cyt });
    rise(['fA', 'fAl'], 200, 750, 30);
    const freq = [['None', 16], ['Once', 29], ['2–3 times', 30], ['4–6 times', 14], ['More than 6 times', 10]];
    freq.forEach(([n, v], i) => {
      const y = top + 86 + i * 62, hi = i === 1 || i === 2, w = 300 * v / 30;
      text(`fn${i}`, n, 156, y, 190, 44, { f: 'semi', sz: 20, c: C.ink, va: 'm', lh: 1.1 });
      add({ k: 'rect', name: `fb${i}`, x: 352, y: y + 9, w, h: 26, r: 13, fill: hi ? CYG : 'C9D4DE' });
      text(`fv${i}`, `${v}%`, 352 + w + 12, y, 90, 44, { f: 'disp', sz: 26, c: C.ink, va: 'm', lh: 1.1 });
      fx(`fn${i}`, 'fade', 500 + i * 120, 400); fx(`fb${i}`, 'wipe', 600 + i * 120, 800, { dir: 'left' }); fx(`fv${i}`, 'fade', 1200 + i * 120, 400);
    });
    add({ k: 'rect', name: 'fh', x: 156, y: top + 412, w: 568, h: 76, r: 20, fill: C.cyl });
    text('fht', '60% went out only one to three times.', 184, top + 412, 520, 76, { f: 'semi', sz: 23, c: C.ink, va: 'm', lh: 1.2 });
    rise(['fh', 'fht'], 2000, 650, 18);
    // who with
    add({ k: 'rect', name: 'wB', x: 790, y: top, w: 360, h: H, r: 28, fill: C.surf });
    label('wBl', 'WHO THEY GO WITH', 826, top + 34, 300, { c: C.cyt });
    rise(['wB', 'wBl'], 2300, 750, 30);
    badge('wBi', 'users', 826, top + 96, 72, 'solid');
    fx('wBi', 'pop', 3000, 500); fx('wBi_i', 'pop', 3050, 500);
    const w81 = L.counter('w81', '81%', 824, top + 178, 104, { d: 3100, dur: 1100, panel: 'wB', bg: C.surf });
    text('w81t', 'friends', 830, top + 306, 290, 34, { f: 'semi', sz: 24, c: C.ink });
    fx('w81t', 'fade', 3300, 500);
    add({ k: 'rect', name: 'wdv', x: 826, y: top + 362, w: 288, h: 2, fill: C.line });
    fx('wdv', 'wipe', w81.end - 300, 400, { dir: 'left' });
    text('w50', '50%', 826, top + 384, 200, 70, { f: 'disp', sz: 56, c: C.ink, ls: -0.02, lh: 1.1 });
    text('w50t', 'family', 830, top + 456, 290, 32, { sz: 22 });
    fx('w50', 'scale', w81.end - 200, 600, { from: 0.9 }); fx('w50t', 'fade', w81.end, 400);
    // how booked
    const tC = w81.end + 300;
    add({ k: 'rect', name: 'bC', x: 1180, y: top, w: 620, h: H, r: 28, fill: C.surf });
    label('bCl', 'HOW THEY BOOKED LAST TIME', 1216, top + 34, 560, { c: C.cyt });
    rise(['bC', 'bCl'], tC, 750, 30);
    const segs = [['Walked in and paid', 69, C.ink, C.white], ['Booked on an app', 17, C.cy, C.white], ['A friend or family member', 8, C.grey, C.ink], ['Called or WhatsApped', 4, C.grey2, C.ink], ['Don’t remember', 2, C.line, C.ink]];
    const bx = 1216, bw = 104, bTop = top + 90, bH = 396;
    let acc = 0;
    segs.forEach(([n, v, f], i) => {
      const hh = bH * v / 100, y = bTop + bH - acc - hh, t0 = tC + 700 + i * 260;
      acc += hh;
      add({ k: 'rect', name: `sg${i}`, x: bx, y, w: bw, h: hh, r: i === 0 ? 0 : 0, fill: f });
      fx(`sg${i}`, 'wipe', t0, 360, { dir: 'down' });
      const ly = bTop + 6 + (4 - i) * 80;
      add({ k: 'rect', name: `sw${i}`, x: 1360, y: ly + 14, w: 20, h: 20, r: 6, fill: f, line: f === C.line ? { c: C.grey2, w: 1.5 } : null });
      text(`st${i}`, [{ t: `${v}%  `, f: 'disp', sz: 28, c: C.ink }, { t: n, f: 'semi', sz: 19, c: C.body }], 1394, ly, 390, 48, { va: 'm', lh: 1.1 });
      fx(`sw${i}`, 'pop', t0 + 100, 400); fx(`st${i}`, 'fade', t0 + 120, 400);
    });
    // round the ends of the stacked bar with a white frame ring
    add({ k: 'rect', name: 'sgf', x: bx - 4, y: bTop - 4, w: bw + 8, h: bH + 8, r: 18, fill: null, line: { c: C.surf, w: 8 } });
    fx('sgf', 'fade', tC + 700, 1);
    fx('sg1', 'pulse', tC + 700 + 5 * 260 + 300, 450, { by: 1.08, n: 1 });
    source('s11', 'Source: Survey 2, n = 217 (73% college students, 22% working)', 124, 944, 1200, tC + 1200);
  }

  // =====================================================================
  // 12 · VENUE VISITS (reference weekday-bar style)
  L.slide({
    hold: 7800,
    notes: notes(`Visiting venues in August 2026 showed the other side of that evening. Bounsee in Sangareddy reported 2 to 4 visitors on a weekday against 20 to 40 at the weekend, and the Hotel The Palace arcade zone in Rudraram 30 to 50 against 100 to 200. Each venue is on its own scale, but the pattern held everywhere: weekdays slump, and weekends bring many times the crowd. So what do owners actually want?`, 'venue research'),
  });
  chrome();
  eyebrow('AUGUST 2026 · VENUE VISITS');
  title(['Visiting venues showed the other side:', 'empty weekdays.'], { w: 1680 });
  {
    const base = 840, full = 340, bw = 112;
    add({ k: 'line', name: 'axis', x1: 120, y1: base, x2: 960, y2: base, c: C.line, w: 2 });
    fx('axis', 'fade', 300, 500);
    const venues = [['Bounsee', 'Sangareddy', [[2, 4], [20, 40]], 40], ['Hotel The Palace arcade zone', 'Rudraram', [[30, 50], [100, 200]], 200]];
    venues.forEach(([vn, area, pairs, max], g) => {
      const gx = 150 + g * 430;
      pairs.forEach(([lo, hi], j) => {
        const x = gx + j * (bw + 40), hLo = full * lo / max, hHi = full * hi / max, weekend = j === 1;
        add({ k: 'rect', name: `bh${g}${j}`, x, y: base - hHi, w: bw, h: hHi, r: 12, fill: weekend ? C.cyl2 : C.grey2 });
        add({ k: 'rect', name: `bl${g}${j}`, x, y: base - hLo, w: bw, h: hLo, r: hLo < 24 ? hLo / 2 : 12, fill: weekend ? C.deep : '9AA8B7' });
        text(`bv${g}${j}`, `${lo}–${hi}`, x - 20, base - hHi - 44, bw + 40, 36, { f: 'semi', sz: 24, c: C.ink, align: 'c', va: 'm', lh: 1.1 });
        text(`bd${g}${j}`, weekend ? 'Weekend' : 'Weekday', x - 20, base + 12, bw + 40, 30, { f: 'semi', sz: 19, c: C.mute, align: 'c' });
        // weekday bars for both venues first, then the weekend bars shoot up
        const t0 = weekend ? 1500 + g * 250 : 500 + g * 250;
        fx(`bh${g}${j}`, 'wipe', t0, weekend ? 650 : 500, { dir: 'down' }); fx(`bl${g}${j}`, 'wipe', t0 + 80, weekend ? 650 : 500, { dir: 'down' });
        fx(`bv${g}${j}`, 'fade', t0 + 450, 400); fx(`bd${g}${j}`, 'fade', 500 + g * 250, 400);
      });
      text(`vn${g}`, [{ t: vn + '\n', f: 'semi', sz: 22, c: C.ink }, { t: area, sz: 18, c: C.mute }], gx - 14, base + 50, 400, 64, { lh: 1.25 });
      fx(`vn${g}`, 'fade', 500 + g * 250, 500);
    });
    source('note12', 'Visitors a day, owner-reported. Each venue is on its own scale.', 124, 966, 820, 2400);
    [['calendar-x', 'Every venue reports a weekday slump', 'The same pattern at every venue we visited'],
     ['trending-up', 'Weekends bring many times the crowd', 'Both venues, as their owners reported']].forEach(([ic, h, d], i) => {
      const y = 452 + i * 176;
      badge(`v${i}`, ic, 1060, y, 76, i ? 'grey' : 'deep');
      text(`v${i}h`, h, 1164, y + 2, 640, 40, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
      text(`v${i}d`, d, 1164, y + 46, 600, 70, { sz: 23 });
      [`v${i}`, `v${i}_i`, `v${i}h`, `v${i}d`].forEach((n) => fx(n, 'fade', 2700 + i * 300, 600));
    });
  }

  // =====================================================================
  // 13 · WHAT OWNERS SAID
  L.slide({
    hold: 7800,
    notes: notes(`When we asked owners what they want, two things stood out: to be found and booked online, since many venues sit far away or on upper mall floors, and upfront cash, not commission, since booking apps take about 10%. We also saw notebook waiting lists, little appetite for price comparison, recharge cards that lock in repeat spend, and numbers shared only after repeat visits. So HANGOUT should list every venue, skip price comparison and pay for hours upfront. Next, both sides face to face.`, 'venue research findings'),
  });
  chrome();
  eyebrow('AUGUST–DECEMBER 2026 · WHAT OWNERS SAID');
  title(['Owners want to be found online and paid', 'upfront, not charged commission.'], { w: 1680 });
  {
    label('wl', 'WHAT OWNERS ASKED FOR', 122, 412, 700, { c: C.deep });
    fx('wl', 'fade', 250, 400);
    [['globe', 'deept', 'To be found and booked online', 'Many venues sit far away or on upper mall floors.'], ['handshake', 'deep', 'Upfront cash, not commission', 'Booking apps take about 10%, and no owner likes it.']].forEach(([ic, st, h, d], i) => {
      const y = 450 + i * 168;
      add({ k: 'rect', name: `w${i}`, x: 120, y, w: 900, h: 148, r: 26, fill: C.surf });
      badge(`wb${i}`, ic, 150, y + 34, 80, st);
      text(`wh${i}`, h, 262, y + 30, 720, 40, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
      text(`wd${i}`, d, 262, y + 76, 720, 40, { sz: 23 });
      rise([`w${i}`, `wb${i}`, `wb${i}_i`, `wh${i}`, `wd${i}`], 400 + i * 300, 750, 30);
    });
    label('ol', 'WHAT WE OBSERVED', 1102, 412, 500);
    fx('ol', 'fade', 1300, 400);
    [['notebook-pen', 'Waiting lists kept in a notebook'], ['scale', 'Most owners don’t want price comparison'], ['credit-card', 'Recharge cards exist to lock in repeat spend'], ['handshake', 'Numbers shared only after repeat visits']].forEach(([ic, l], i) => {
      const y = 452 + i * 88, t0 = 1450 + i * 260;
      badge(`ob${i}`, ic, 1100, y, 56, 'grey');
      add({ k: 'icon', name: `ok${i}`, x: 1140, y: y + 36, s: 24, icon: 'circle-check', c: C.cy, sw: 2.6 });
      maxLines(`ot${i}`, l, 23, 'semi', 600, 2);
      text(`ot${i}`, l, 1176, y - 6, 620, 68, { f: 'semi', sz: 23, c: C.ink, va: 'm', lh: 1.25 });
      [`ob${i}`, `ob${i}_i`].forEach((n) => fx(n, 'fade', t0, 400)); fx(`ok${i}`, 'pop', t0 + 150, 420); fx(`ot${i}`, 'rise', t0 + 50, 600, { dy: 0, dx: 24 });
    });
    add({ k: 'rect', name: 'qt', x: 120, y: 822, w: 1680, h: 144, r: 26, fill: INKG, sh: 'card' });
    add({ k: 'icon', name: 'qt_i', x: 160, y: 858, s: 36, icon: 'lightbulb', c: C.sky, sw: 2.2 });
    label('qt_s', 'WHAT IT MEANS FOR HANGOUT', 222, 854, 700, { c: C.sky });
    text('qt_t', 'List every venue, skip price comparison and pay for hours upfront.', 222, 888, 1540, 50, { f: 'semi', sz: 32, c: C.white, lh: 1.2 });
    rise(['qt', 'qt_i', 'qt_t', 'qt_s'], 2700, 750, 40);
  }

  // =====================================================================
  // 14 · EMPATHY (two four-quadrant maps)
  L.slide({
    hold: 8600,
    notes: notes(`Putting the two sides face to face shows the same gap from opposite ends. The organiser asks where to go and whether it is worth it, checks maps and Instagram, often settles for a movie, and is tired of planning. The independent owner says weekdays are empty and commission is not an option, keeps a notebook queue, and is wary of apps that take a cut. To close this gap, we first need to know why it exists.`, 'empathy maps'),
  });
  chrome();
  eyebrow('AUGUST–NOVEMBER 2026 · EMPATHY');
  title(['Both sides feel the same gap', 'from opposite ends.']);
  {
    const maps = [
      { who: 'A FRIEND-GROUP ORGANISER', col: C.cyt, ic: 'users', st: 'solid', q: [
        ['SAYS', 'message-circle', 'Where should we go, and is it worth it?'],
        ['THINKS', 'brain', 'There must be better places nearby that I don’t know.'],
        ['DOES', 'footprints', 'Checks maps and Instagram, then picks a movie.'],
        ['FEELS', 'heart', 'Tired of planning; unsure the group will enjoy it.']] },
      { who: 'AN INDEPENDENT VENUE OWNER', col: C.deep, ic: 'store', st: 'deep', q: [
        ['SAYS', 'message-circle', 'Weekdays are empty, and commission is not an option.'],
        ['THINKS', 'brain', 'Groups can’t find us; price comparison would hurt.'],
        ['DOES', 'footprints', 'Keeps a notebook queue and waits for walk-ins.'],
        ['FEELS', 'heart', 'Stuck with idle machines, wary of apps that take a cut.']] },
    ];
    const top = 458, W = 820, H = 528;
    maps.forEach((m, k) => {
      const X = 120 + k * 860, t0 = 250 + k * 2500, mx = X + W / 2, my = top + H / 2;
      label(`mw${k}`, m.who, X + 2, 416, 800, { c: m.col });
      add({ k: 'rect', name: `mp${k}`, x: X, y: top, w: W, h: H, r: 28, fill: C.surf });
      fx(`mw${k}`, 'fade', t0, 450);
      fx(`mp${k}`, 'fade', t0, 500);
      // cross lines grow out from the centre
      [['mu', mx, top + 28, mx, my, 'down'], ['md', mx, my, mx, top + H - 28, 'up'], ['ml', X + 28, my, mx, my, 'right'], ['mr', mx, my, X + W - 28, my, 'left']].forEach(([nm, x1, y1, x2, y2, dir]) => {
        add({ k: 'line', name: `${nm}${k}`, x1, y1, x2, y2, c: C.line, w: 2 });
        fx(`${nm}${k}`, 'wipe', t0 + 450, 550, { dir });
      });
      add({ k: 'oval', name: `mcr${k}`, x: mx - 54, y: my - 54, w: 108, h: 108, fill: C.white, line: { c: C.line, w: 2 } });
      badge(`mc${k}`, m.ic, mx - 42, my - 42, 84, m.st);
      [`mcr${k}`, `mc${k}`, `mc${k}_i`].forEach((n) => fx(n, 'pop', t0 + 150, 500));
      // quadrants fill clockwise: says (top left), thinks (top right), feels (bottom right), does (bottom left)
      const order = [0, 1, 3, 2];
      m.q.forEach(([lb, ic, t], i) => {
        const qx = X + (i % 2) * (W / 2), qy = top + Math.floor(i / 2) * (H / 2), d0 = t0 + 1000 + order.indexOf(i) * 330;
        add({ k: 'icon', name: `mqi${k}${i}`, x: qx + 36, y: qy + 50, s: 26, icon: ic, c: m.col, sw: 2.2 });
        label(`mql${k}${i}`, lb, qx + 72, qy + 49, 300, { c: m.col });
        maxLines(`mqt${k}${i}`, t, 25, 'body', 350, 2);
        text(`mqt${k}${i}`, t, qx + 36, qy + 100, 358, 84, { sz: 25, c: C.ink, lh: 1.36 });
        fx(`mqi${k}${i}`, 'pop', d0, 400); fx(`mql${k}${i}`, 'fade', d0, 400); fx(`mqt${k}${i}`, 'rise', d0 + 80, 600, { dy: 16 });
      });
    });
  }

  // =====================================================================
  // 15 · ROOT CAUSE (why-tree into one question)
  L.slide({
    hold: 8800,
    notes: notes(`So we kept asking why. Groups stay home because good places stay hidden, planning stalls in the chat, the trip feels long for the price per minute and nothing is kept; venues sit empty because of the weekday slump, no customer data and commission. Every branch points to the effort around the outing, not the game, which gives the question: how might we make a whole outing with friends as easy as starting a movie? Next, the problem stated for both sides.`, 'problem tree, five whys, define'),
  });
  chrome();
  eyebrow('SEPTEMBER–NOVEMBER 2026 · ROOT CAUSE');
  title(['The root cause is the effort around', 'the outing, not the game itself.'], { w: 1680 });
  {
    add({ k: 'rect', name: 'ef', x: 430, y: 404, w: 1060, h: 80, r: 40, fill: C.white, line: { c: C.line, w: 2 }, sh: 'soft' });
    badge('efb', 'house', 452, 416, 56, 'grey');
    text('eft', 'The group stays home, and the weekday hours go unsold.', 522, 404, 950, 80, { f: 'semi', sz: 27, c: C.ink, va: 'm', lh: 1.2 });
    rise(['ef', 'efb', 'efb_i', 'eft'], 300, 750, 24);
    line('c0', 960, 484, 960, 516, 1000, 'up');
    line('c1a', 530, 516, 960, 516, 1300, 'right', { dur: 400 });
    line('c1b', 960, 516, 1390, 516, 1300, 'left', { dur: 400 });
    line('c2', 530, 516, 530, 544, 1700, 'up', { dur: 250 }); line('c3', 1390, 516, 1390, 544, 1700, 'up', { dur: 250 });
    add({ k: 'rect', name: 'why', x: 900, y: 498, w: 120, h: 36, r: 18, fill: C.white, line: { c: C.cy, w: 2 }, t: 'Why?', f: 'semi', sz: 19, c: C.cyt, align: 'c', va: 'm' });
    fx('why', 'pop', 1150, 450);
    const br = [
      { X: 120, lb: 'WHY, FOR FRIEND GROUPS', col: C.cyt, st: 'tint', items: [['map-pin', 'Good places nearby stay hidden'], ['message-circle', 'Planning stalls in the group chat'], ['route', 'The trip feels long for the price per minute'], ['image-off', 'Nothing is kept after the game']] },
      { X: 980, lb: 'WHY, FOR VENUES', col: C.deep, st: 'deept', items: [['calendar-x', 'Weekdays slump, with no way to reach groups'], ['database', 'No data on who the customers are'], ['percent', 'Booking apps charge commission']] },
    ];
    br.forEach((b, k) => {
      const t0 = 1900 + k * 1400;
      add({ k: 'rect', name: `bp${k}`, x: b.X, y: 544, w: 820, h: 294, r: 28, fill: C.surf });
      label(`bl${k}`, b.lb, b.X + 36, 566, 700, { c: b.col });
      rise([`bp${k}`], t0, 700, 24); fx(`bl${k}`, 'fade', t0 + 200, 400);
      b.items.forEach(([ic, t], i) => {
        const y = 610 + i * 54;
        badge(`bi${k}${i}`, ic, b.X + 36, y, 42, b.st);
        maxLines(`bt${k}${i}`, t, 23, 'semi', 700, 1);
        text(`bt${k}${i}`, t, b.X + 94, y - 2, 700, 46, { f: 'semi', sz: 23, c: C.ink, va: 'm', lh: 1.2 });
        [`bi${k}${i}`, `bi${k}${i}_i`].forEach((n) => fx(n, 'pop', t0 + 350 + i * 260, 420)); fx(`bt${k}${i}`, 'rise', t0 + 400 + i * 260, 550, { dy: 0, dx: 20 });
      });
    });
    // the branches converge into the question
    line('d0', 530, 838, 530, 856, 4600, 'up', { dur: 200 }); line('d1', 1390, 838, 1390, 856, 4600, 'up', { dur: 200 });
    line('d2a', 530, 856, 960, 856, 4800, 'left', { dur: 400 }); line('d2b', 960, 856, 1390, 856, 4800, 'right', { dur: 400 });
    line('d3', 960, 856, 960, 874, 5200, 'up', { dur: 200 });
    add({ k: 'rect', name: 'hmw', x: 120, y: 874, w: 1680, h: 116, r: 28, fill: INKG, sh: 'card' });
    badge('hmwb', 'lightbulb', 156, 900, 64, 'solid');
    label('hmwl', 'HOW MIGHT WE', 248, 890, 600, { c: C.sky });
    text('hmwt', 'make a whole outing with friends as easy as starting a movie?', 248, 920, 1520, 48, { f: 'semi', sz: 30, c: C.white, lh: 1.2 });
    rise(['hmw', 'hmwb', 'hmwb_i', 'hmwl', 'hmwt'], 5400, 750, 40);
  }
};
