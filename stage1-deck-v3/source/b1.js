// Batch 1 · slides 1–13: Opening and Problem, first slides of Design thinking.
'use strict';
module.exports = (L) => {
  const { C, CYG, INKG, add, fx, text, badge, title, eyebrow, chrome, label, source, notes } = L;
  const rise = (names, d, dur = 700, dy = 24) => names.forEach((n) => fx(n, 'rise', d, dur, { dy }));
  const all = (prefix) => L.S.els.filter((e) => e.name.startsWith(prefix)).map((e) => e.name);

  // =====================================================================
  // 1 · COVER (reference cover, unchanged motion; the clip is the reference city map)
  L.slide({
    transition: { type: 'fade', dur: 1000 }, hold: 7000,
    notes: notes(`Good morning. I am Sai Teja Bhukya, and this is my Stage 1 thesis: HANGOUT, a gamified ecosystem for real-world entertainment, guided by Dr. Jayshree Pattnaik and Dr. Anusmita Das. HANGOUT helps friend groups step out together to real venues, and helps those venues fill their hours. Let me start with one evening that shows the problem.`, 'title'),
  });
  L.video('vid_cover', 'cover', 960, 0, 960, 1080, 'A location pin drops on the city map, five friends converge on it and nine nearby activities light up around them.');
  add({ k: 'text', name: 'eyebrow', x: 126, y: 262, w: 800, h: 32, t: 'M.TECH THESIS · STAGE 1 · 11 DECEMBER 2026', f: 'bold', sz: 19, ls: 0.14, c: C.cyt, va: 'm' });
  add({ k: 'text', name: '!!logo', x: 112, y: 296, w: 860, h: 214, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 196, ls: -0.035, c: C.ink, va: 'm' });
  text('tagline', 'Step out, together.', 124, 524, 820, 80, { f: 'semi', sz: 58, c: C.ink, ls: -0.02, lh: 1.1 });
  text('sub', 'A gamified ecosystem for real-world entertainment', 126, 620, 780, 44, { sz: 28 });
  add({ k: 'rect', name: 'rule', x: 126, y: 712, w: 760, h: 2, fill: C.line });
  text('by', [{ t: 'PRESENTED BY\n', f: 'bold', sz: 17, ls: 0.14, c: C.mute }, { t: 'Sai Teja Bhukya\n', f: 'semi', sz: 24, c: C.ink }, { t: 'EM25MTECH11005\nM.Tech Techno-Entrepreneurship\nIIT Hyderabad', sz: 20, c: C.body }], 126, 742, 390, 200, { lh: 1.45 });
  text('guides', [{ t: 'GUIDES\n', f: 'bold', sz: 17, ls: 0.14, c: C.mute }, { t: 'Dr. Jayshree Pattnaik\n', f: 'semi', sz: 24, c: C.ink }, { t: 'Thesis guide\n', sz: 20, c: C.body }, { t: 'Dr. Anusmita Das\n', f: 'semi', sz: 24, c: C.ink }, { t: 'Technical guide, Department of Design', sz: 20, c: C.body }], 530, 742, 420, 220, { lh: 1.45 });
  fx('vid_cover', 'play', 0);
  fx('eyebrow', 'fade', 250, 600);
  fx('!!logo', 'rise', 300, 1000, { dy: 60 });
  fx('tagline', 'rise', 700, 800);
  fx('sub', 'rise', 860, 800);
  fx('rule', 'wipe', 1150, 700, { dir: 'left' });
  fx('by', 'rise', 1300, 800, { dy: 24 });
  fx('guides', 'rise', 1450, 800, { dy: 24 });

  // =====================================================================
  // 2 · THE SCENARIO (the only scenario in the deck)
  L.slide({
    hold: 7600,
    notes: notes(`Picture one evening. A friend group wants to go out, but the chat stalls on where to go, how crowded it is and who will book, so they stay in. And at the same time, a game zone nearby has its machines and staff ready, but no players. Two sides of one problem: the outing is too hard to put together, so let me show how this presentation unpacks it.`, 'hook, problem framing'),
  });
  chrome();
  eyebrow('OPENING · THE PROBLEM IN ONE EVENING');
  title(['Friends stay home, a game zone sits empty:', 'two sides of one problem.'], { w: 1680 });
  {
    const top = 440, h = 520;
    // friend group (cyan side)
    add({ k: 'rect', name: 'pA', x: 120, y: top, w: 820, h, r: 28, fill: C.surf });
    badge('pAb', 'users', 152, top + 32, 64, 'tint');
    label('pAl', 'THE FRIEND GROUP', 236, top + 34, 600, { c: C.cyt });
    text('pAh', 'Plans stall in the group chat', 236, top + 62, 680, 40, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
    rise(['pA'], 300, 800, 30); rise(['pAb', 'pAb_i', 'pAl', 'pAh'], 420);
    const msgs = [['Where should we go this evening?', 0], ['Is it crowded? What does it cost?', 1], ['Too far. And who is booking?', 0], ['Let’s just stay in.', 1]];
    msgs.forEach(([m, me], i) => {
      const w = Math.ceil(L.tw(m, 22, 'semi')) + 52, y = top + 132 + i * 66, x = me ? 908 - w : 152;
      add({ k: 'rect', name: `bub${i}`, x, y, w, h: 52, r: 22, fill: me ? C.cyl : C.white, line: me ? null : { c: C.line, w: 1.5 }, t: m, f: 'semi', sz: 22, c: me ? C.cyt : C.body, align: 'c', va: 'm' });
      fx(`bub${i}`, 'pop', 900 + i * 330, 480);
    });
    badge('pAo', 'house', 152, top + 416, 56, 'grey');
    text('pAot', 'The group stays home.', 228, top + 416, 640, 56, { f: 'semi', sz: 26, c: C.ink, va: 'm', lh: 1.2 });
    rise(['pAo', 'pAo_i', 'pAot'], 2350);
    // game zone (deep-blue side)
    const X = 980;
    add({ k: 'rect', name: 'pB', x: X, y: top, w: 820, h, r: 28, fill: C.surf });
    badge('pBb', 'gamepad-2', X + 32, top + 32, 64, 'deept');
    label('pBl', 'THE GAME ZONE', X + 116, top + 34, 600, { c: C.deep });
    text('pBh', 'Machines and staff wait for players', X + 116, top + 62, 680, 40, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
    rise(['pB'], 2700, 800, 30); rise(['pBb', 'pBb_i', 'pBl', 'pBh'], 2820);
    const ic = ['gamepad-2', 'car', 'circle-dot', 'target', 'dumbbell', 'joystick', 'goal', 'gamepad-2', 'car', 'circle-dot'];
    ic.forEach((icn, i) => {
      const c = i % 5, r = Math.floor(i / 5), x = X + 32 + c * 152, y = top + 132 + r * 104;
      add({ k: 'rect', name: `bay${i}`, x, y, w: 136, h: 88, r: 18, fill: C.white, line: { c: C.line, w: 1.5 } });
      add({ k: 'icon', name: `bay${i}_i`, x: x + 50, y: y + 26, s: 36, icon: icn, c: C.faint, sw: 1.8 });
      fx(`bay${i}`, 'fade', 3150 + i * 70, 450); fx(`bay${i}_i`, 'fade', 3150 + i * 70, 450);
    });
    text('bayl', 'Every bay ready, none in use', X + 32, top + 340, 756, 30, { f: 'semi', sz: 19, c: C.mute });
    fx('bayl', 'fade', 3900, 500);
    badge('pBo', 'clock-3', X + 32, top + 416, 56, 'grey');
    text('pBot', 'The evening’s hours go unsold.', X + 108, top + 416, 680, 56, { f: 'semi', sz: 26, c: C.ink, va: 'm', lh: 1.2 });
    rise(['pBo', 'pBo_i', 'pBot'], 4200);
    // the tie: same evening
    add({ k: 'rect', name: 'same', x: 852, y: top - 24, w: 216, h: 48, r: 24, fill: C.white, line: { c: C.cy, w: 2 }, sh: 'soft' });
    add({ k: 'icon', name: 'same_i', x: 876, y: top - 12, s: 24, icon: 'moon', c: C.cyd, sw: 2.2 });
    text('same_t', 'Same evening', 908, top - 24, 150, 48, { f: 'semi', sz: 20, c: C.ink, va: 'm', lh: 1.1 });
    ['same', 'same_i', 'same_t'].forEach((n) => fx(n, 'pop', 4700, 550));
  }

  // =====================================================================
  // 3 · ROADMAP
  L.slide({
    hold: 6200,
    notes: notes(`Therefore this presentation follows that problem through eight sections, from the problem itself to a working proof of concept. Each section answers one question, shown under its name, and the small tracker at the top right always shows which section we are in. We begin with the problem, and with where the idea came from.`, 'agenda'),
  });
  chrome();
  eyebrow('OPENING · ROADMAP');
  title(['This presentation follows the idea', 'from problem to proof of concept.'], { w: 1680 });
  {
    const steps = [['circle-alert', 'Problem', 'Is the problem real, and for whom?'], ['lightbulb', 'Design thinking', 'What do customers and venues need?'],
      ['chart-pie', 'Market', 'Who do we serve first, against whom?'], ['gem', 'Value proposition', 'Why would both sides choose HANGOUT?'],
      ['flask-conical', 'Hypotheses', 'What is tested, and what is next?'], ['compass', 'Strategy', 'How does the business work and win?'],
      ['indian-rupee', 'Financials', 'Can it pay for itself?'], ['smartphone', 'Proof of concept', 'What exists today?']];
    const x0 = 230, gap = 208, cy = 610, d = 100;
    add({ k: 'rect', name: 'rail_b', x: x0, y: cy - 2, w: gap * 7, h: 4, r: 2, fill: C.line });
    add({ k: 'rect', name: 'rail_p', x: x0, y: cy - 2, w: gap * 7, h: 4, r: 2, fill: C.cy });
    fx('rail_b', 'fade', 200, 500); fx('rail_p', 'wipe', 350, 2200, { dir: 'left' });
    steps.forEach(([ic, h, dsc], i) => {
      const cx = x0 + i * gap;
      add({ k: 'oval', name: `node${i}`, x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: C.white, line: { c: C.cy, w: 3 }, sh: 'soft' });
      add({ k: 'icon', name: `nic${i}`, x: cx - 22, y: cy - 22, s: 44, icon: ic, c: C.cyd, sw: 2 });
      text(`num${i}`, String(i + 1).padStart(2, '0'), cx - 60, cy - 100, 120, 30, { f: 'bold', sz: 19, ls: 0.12, c: C.cyt, align: 'c' });
      text(`sh${i}`, h, cx - 100, cy + 70, 200, 64, { f: 'semi', sz: 24, c: C.ink, align: 'c', lh: 1.2 });
      text(`sd${i}`, dsc, cx - 98, cy + 148, 196, 100, { sz: 20, align: 'c', lh: 1.4 });
      const t0 = 350 + i * 270;
      fx(`node${i}`, 'pop', t0, 550); fx(`nic${i}`, 'pop', t0 + 60, 550);
      fx(`num${i}`, 'fade', t0 + 100, 400);
      fx(`sh${i}`, 'rise', t0 + 120, 650, { dy: 20 }); fx(`sd${i}`, 'rise', t0 + 180, 650, { dy: 20 });
    });
  }

  // =====================================================================
  // 4 · ORIGIN
  L.slide({
    hold: 7800,
    notes: notes(`The opening framed one problem with two sides, and for me it began as an organiser. Before HANGOUT, I phoned venues for crowd and rates, and nothing was kept after playing: venues sell a business, not an experience. In May 2025 I organised an arcade meetup at Lulu Mall, Hyderabad, for 50 to 60-plus people at ₹400 each; they called it the best meetup ever and would pay themselves next time, but food and transport were missing. So the next question was whether this is a wider trend, starting with cinema.`, 'background, idea origin'),
  });
  chrome();
  eyebrow('PROBLEM · ORIGIN');
  title(['The idea came from', 'organising outings myself.'], { w: 1000 });
  {
    label('bl', 'BEFORE HANGOUT', 122, 470, 600);
    fx('bl', 'fade', 300, 400);
    [['phone-call', 'I phoned venues to ask about crowd and rates'], ['image-off', 'After playing, nothing was kept']].forEach(([ic, h], i) => {
      const y = 512 + i * 96;
      const [b, bi] = badge(`r${i}`, ic, 120, y, 72, 'grey');
      text(`r${i}h`, h, 216, y, 860, 72, { f: 'semi', sz: 28, c: C.ink, va: 'm', lh: 1.2 });
      [b, bi].forEach((n) => fx(n, 'pop', 450 + i * 200, 500));
      fx(`r${i}h`, 'rise', 520 + i * 200, 700, { dy: 24 });
    });
    add({ k: 'rect', name: 'ins', x: 120, y: 744, w: 940, h: 156, r: 26, fill: C.cyl });
    badge('insb', 'quote', 152, 786, 72, 'solid');
    text('inst', '“Venues sell a business, not an experience.”', 252, 774, 780, 48, { f: 'semi', sz: 32, c: C.ink, lh: 1.2 });
    text('insd', 'What I saw as an organiser', 252, 828, 780, 36, { sz: 21 });
    rise(['ins', 'insb', 'insb_i', 'inst', 'insd'], 1100, 750, 30);
    // the meetup
    L.photo('ph', 1180, 150, 620, 400, 'Meetup photo, May 2025 (to come)', 1500);
    label('ml', 'MAY 2025 · LULU MALL, HYDERABAD', 1182, 586, 620, { c: C.cyt });
    fx('ml', 'fade', 1800, 400);
    [['50–60+', 'people came for bowling and arcade'], ['₹400', 'of tokens for each person']].forEach(([v, l], i) => {
      const x = 1180 + i * 330;
      text(`mv${i}`, v, x, 622, 320, 76, { f: 'disp', sz: 64, c: C.ink, ls: -0.02, lh: 1.1 });
      text(`ml${i}`, l, x + 2, 702, 290, 60, { sz: 20, lh: 1.35 });
      fx(`mv${i}`, 'scale', 1950 + i * 180, 700, { from: 0.9 }); fx(`ml${i}`, 'fade', 2050 + i * 180, 500);
    });
    text('mq', '“The best meetup ever.”', 1180, 790, 620, 44, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
    text('mq2', 'Next time, they would pay with their own money.', 1180, 836, 620, 34, { sz: 21 });
    rise(['mq', 'mq2'], 2500);
    add({ k: 'rect', name: 'miss', x: 1180, y: 896, w: 360, h: 52, r: 26, fill: C.white, line: { c: C.line, w: 2 } });
    add({ k: 'icon', name: 'miss_i', x: 1200, y: 910, s: 24, icon: 'circle-dashed', c: C.mute, sw: 2.2 });
    text('miss_t', 'Missing: food and transport', 1234, 896, 300, 52, { f: 'semi', sz: 20, c: C.body, va: 'm', lh: 1.1 });
    ['miss', 'miss_i', 'miss_t'].forEach((n) => fx(n, 'pop', 2900, 500));
  }

  // =====================================================================
  // 5 · CINEMA TREND
  L.slide({
    hold: 7600,
    notes: notes(`And it is a wider trend: cinema is the default outing, but it is getting costlier. Ormax reports that admissions fell 6% in 2025 to 83.2 crore while the average ticket rose 20% to ₹161, and the ₹99 Cinema Day brought three to four times the footfall, so price per hour clearly moves people. Among Gen Z, movies at 65% and activity outings at 63% are now almost level. If activity outings are catching up, the next question is whether India has the venues to serve them.`, 'background, trend'),
  });
  chrome();
  eyebrow('PROBLEM · TREND');
  title(['Cinema is getting costlier while', 'activity outings catch up.'], { w: 1680 });
  {
    const nums = [['−6%', 'cinema admissions in 2025, down to 83.2 crore'], ['₹161', 'average ticket, up 20% in a year'], ['3–4×', 'the usual footfall on ₹99 Cinema Day']];
    nums.forEach(([v, l], i) => {
      const x = 120 + i * 576;
      text(`cv${i}`, v, x, 410, 540, 140, { f: 'disp', sz: 120, c: C.ink, ls: -0.03, lh: 1.1 });
      add({ k: 'rect', name: `cu${i}`, x: x + 4, y: 566, w: 64, h: 6, r: 3, fill: C.cy });
      text(`cl${i}`, l, x + 4, 590, 470, 70, { sz: 22, lh: 1.38 });
      fx(`cv${i}`, 'scale', 300 + i * 220, 800, { from: 0.9 });
      fx(`cu${i}`, 'wipe', 700 + i * 220, 500, { dir: 'left' }); fx(`cl${i}`, 'fade', 800 + i * 220, 500);
    });
    source('src1', 'Source: Ormax Media, 2025', 124, 668, 800, 1400);
    // Gen Z choice
    label('gl', 'WHAT GEN Z CHOOSE FOR AN OUTING · APRIL 2026', 122, 728, 980);
    fx('gl', 'fade', 1800, 400);
    [['Movies', 65, '9AA8B7'], ['Activity outings', 63, CYG]].forEach(([n, v, f], i) => {
      const y = 776 + i * 70;
      text(`gn${i}`, n, 120, y, 240, 44, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.1 });
      add({ k: 'rect', name: `gb${i}`, x: 380, y: y + 6, w: 560 * v / 100, h: 32, r: 16, fill: f });
      text(`gv${i}`, `${v}%`, 380 + 560 * v / 100 + 16, y, 120, 44, { f: 'disp', sz: 32, c: C.ink, va: 'm', lh: 1.1 });
      fx(`gn${i}`, 'fade', 1900 + i * 150, 400);
      fx(`gb${i}`, 'wipe', 2050 + i * 250, 900, { dir: 'left' }); fx(`gv${i}`, 'fade', 2700 + i * 250, 400);
    });
    source('src2', 'Source: Gen Z outing report, April 2026', 124, 916, 900, 3000);
    // interpretation
    add({ k: 'rect', name: 'mean', x: 1180, y: 728, w: 620, h: 216, r: 28, fill: C.cyl });
    badge('meanb', 'lightbulb', 1212, 760, 64, 'solid');
    label('meanl', 'WHAT IT MEANS', 1296, 776, 460, { c: C.cyt });
    text('meant', 'Price per hour moves footfall, and activity outings now almost match movies.', 1212, 842, 560, 90, { f: 'semi', sz: 24, c: C.ink, lh: 1.32 });
    rise(['mean', 'meanb', 'meanb_i', 'meanl', 'meant'], 3400, 750, 30);
  }

  // =====================================================================
  // 6 · MARKET CONTEXT (big-number style)
  L.slide({
    hold: 7600,
    notes: notes(`And India does have the venues. The indoor amusement market is ₹5,090 crore by the IPO filing's FY2025 figure and about ₹15,000 crore by ANAROCK–IAAPI coverage, with 500-plus centres in 83 cities and space growing from 6.6 to 11 million square feet by 2028. But although 52.4% of visitors come monthly or more, high prices put off half of them and crowding a fifth. So the venues exist, yet price and crowding keep people away, and the next slide shows who is hit hardest.`, 'background, market context'),
  });
  chrome();
  eyebrow('PROBLEM · MARKET CONTEXT');
  title(['India has the venues, but price', 'and crowding keep people away.'], { w: 1680 });
  {
    label('supl', 'THE VENUES ARE THERE', 122, 412, 700, { c: C.cyt });
    fx('supl', 'fade', 250, 400);
    text('mkt', '₹5,090–15,000 Cr', 116, 446, 1000, 120, { f: 'disp', sz: 100, c: C.ink, ls: -0.03, lh: 1.1 });
    fx('mkt', 'scale', 350, 800, { from: 0.92 });
    text('mktc', 'Indian indoor amusement market, low and high estimate', 124, 568, 940, 36, { sz: 22 });
    source('mkts', 'IPO RHP, FY2025 (low) · ANAROCK–IAAPI coverage, March 2026 (high)', 124, 606, 940, 900);
    fx('mktc', 'fade', 800, 500);
    [['500+', 'indoor amusement centres in 83 cities', 120, 300], ['11 M sq ft', 'of space by 2028, up from 6.6 M', 500, 520]].forEach(([v, l, x, w], i) => {
      text(`sv${i}`, v, x, 676, w, 86, { f: 'disp', sz: 72, c: C.ink, ls: -0.025, lh: 1.1 });
      add({ k: 'rect', name: `su${i}`, x: x + 4, y: 772, w: 64, h: 6, r: 3, fill: C.cy });
      text(`sl${i}`, l, x + 4, 792, w, 66, { sz: 22, lh: 1.38 });
      fx(`sv${i}`, 'scale', 1200 + i * 220, 700, { from: 0.9 });
      fx(`su${i}`, 'wipe', 1500 + i * 220, 500, { dir: 'left' }); fx(`sl${i}`, 'fade', 1600 + i * 220, 500);
    });
    source('jll', 'Source: JLL', 124, 876, 600, 2000);
    // demand side
    add({ k: 'rect', name: 'dm', x: 1140, y: 410, w: 660, h: 550, r: 28, fill: C.surf });
    label('dml', 'BUT PEOPLE HOLD BACK', 1180, 446, 560, { c: C.cyt });
    text('dmv', '52.4%', 1176, 482, 560, 110, { f: 'disp', sz: 96, c: C.ink, ls: -0.03, lh: 1.1 });
    text('dmc', 'of visitors come monthly or more', 1182, 594, 580, 34, { sz: 22 });
    rise(['dm', 'dml'], 2400, 750, 30); fx('dmv', 'scale', 2600, 700, { from: 0.9 }); fx('dmc', 'fade', 2800, 500);
    add({ k: 'rect', name: 'dmd', x: 1180, y: 656, w: 580, h: 2, fill: C.line });
    fx('dmd', 'wipe', 3000, 500, { dir: 'left' });
    label('kl', 'WHAT KEEPS THEM AWAY', 1180, 680, 560);
    fx('kl', 'fade', 3100, 400);
    [['High prices', 50], ['Crowding', 20]].forEach(([n, v], i) => {
      const y = 726 + i * 74;
      text(`kn${i}`, n, 1180, y, 200, 44, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.1 });
      add({ k: 'rect', name: `kt${i}`, x: 1380, y: y + 8, w: 280, h: 28, r: 14, fill: C.white });
      add({ k: 'rect', name: `kb${i}`, x: 1380, y: y + 8, w: 280 * v / 100, h: 28, r: 14, fill: CYG });
      text(`kv${i}`, `${v}%`, 1676, y, 110, 44, { f: 'disp', sz: 32, c: C.ink, va: 'm', lh: 1.1 });
      fx(`kn${i}`, 'fade', 3200 + i * 200, 400); fx(`kt${i}`, 'fade', 3200, 400);
      fx(`kb${i}`, 'wipe', 3300 + i * 250, 800, { dir: 'left' }); fx(`kv${i}`, 'fade', 3800 + i * 250, 400);
    });
    source('anr', 'Source: ANAROCK survey', 1182, 896, 580, 4100);
  }

  // =====================================================================
  // 7 · INDIA vs ABROAD
  L.slide({
    hold: 8000,
    notes: notes(`But that growth is uneven. In India, 72% of amusement space sits in malls, a fifth of malls are over 40% vacant, and Timezone grows while independents lack memberships, online booking or saved history. Abroad, those tools drive repeat visits: 56.7% of venues offer memberships, members visit 4.9 times a year against 1.3, online booking brings 45% of revenue, food 37% at Dave & Buster's, and Japan's arcades reached ¥614.7 billion. So the opportunity is repeat visits at India's independents, which I went to see first-hand.`, 'opportunity identification'),
  });
  chrome();
  eyebrow('PROBLEM · OPPORTUNITY');
  title(['Independent venues struggle where', 'foreign operators win on repeat visits.'], { w: 1680 });
  {
    const cols = [
      ['IN INDIA', 'Independents struggle', C.deep, 'store', [['72%', 'of amusement space sits inside malls'], ['20%', 'of malls are more than 40% vacant'], ['~93', 'Timezone venues: chains grow, independents struggle'], [null, 'No memberships, online booking or saved history']], 'Sources: JLL · Knight Frank, December 2025'],
      ['ABROAD', 'Repeat visits pay', C.cyt, 'repeat', [['56.7%', 'of venues offer memberships;\nmembers visit 4.9× a year, not 1.3×'], ['45%', 'of revenue comes from online booking'], ['37%', 'of Dave & Buster’s revenue is food'], ['¥614.7 bn', 'Japan’s arcade market, FY2024']], 'Sources: ROLLER 2026 · Dave & Buster’s annual report'],
    ];
    cols.forEach(([lb, hd, col, ic, rows, src], k) => {
      const X = 120 + k * 860, t0 = 300 + k * 1500;
      add({ k: 'rect', name: `cc${k}`, x: X, y: 410, w: 820, h: 470, r: 28, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(`cb${k}`, ic, X + 32, 440, 60, k ? 'tint' : 'deept');
      label(`cl${k}`, lb, X + 110, 440, 500, { c: col });
      text(`ch${k}`, hd, X + 110, 466, 680, 40, { f: 'semi', sz: 28, c: C.ink, lh: 1.2 });
      rise([`cc${k}`, `cb${k}`, `cb${k}_i`, `cl${k}`, `ch${k}`], t0, 750, 30);
      rows.forEach(([v, l], i) => {
        const y = 530 + i * 76;
        add({ k: 'rect', name: `cd${k}${i}`, x: X + 32, y: y - 8, w: 756, h: 1.5, fill: C.line });
        if (v) text(`cv${k}${i}`, v, X + 32, y, 220, 66, { f: 'disp', sz: 36, c: C.ink, va: 'm', ls: -0.02, lh: 1.1 });
        else { add({ k: 'oval', name: `cv${k}${i}`, x: X + 32, y: y + 15, w: 36, h: 36, fill: 'EEF2F6' }); add({ k: 'icon', name: `cx${k}${i}`, x: X + 40, y: y + 23, s: 20, icon: 'x', c: C.mute, sw: 2.6 }); fx(`cx${k}${i}`, 'pop', t0 + 400 + i * 180, 450); }
        const tx = k ? 260 : 170;
        text(`ct${k}${i}`, l, X + tx, y, 788 - tx, 66, { sz: 21, va: 'm', lh: 1.3 });
        fx(`cd${k}${i}`, 'fade', t0 + 300 + i * 180, 400);
        fx(`cv${k}${i}`, v ? 'scale' : 'pop', t0 + 350 + i * 180, 600, { from: 0.9 }); fx(`ct${k}${i}`, 'fade', t0 + 420 + i * 180, 500);
      });
      source(`cs${k}`, src, X + 34, 838, 760, t0 + 1100);
    });
    add({ k: 'rect', name: 'gap', x: 120, y: 900, w: 1680, h: 72, r: 22, fill: C.cyl });
    add({ k: 'icon', name: 'gap_i', x: 152, y: 922, s: 28, icon: 'repeat', c: C.cyd, sw: 2.2 });
    text('gap_t', 'The gap: India’s independent venues lack the repeat-visit tools that work abroad.', 198, 900, 1560, 72, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.2 });
    rise(['gap', 'gap_i', 'gap_t'], 3700, 700, 20);
  }

  // =====================================================================
  // 8 · EMPTY WEEKDAYS (reference weekday-bar style)
  L.slide({
    hold: 7600,
    notes: notes(`Therefore I visited independent venues, and every one of them reports a weekday slump. Owners shared their numbers in confidence: Bounsee sees 2 to 4 visitors on a weekday against 20 to 40 at the weekend, and the Hotel The Palace arcade zone sees 30 to 50 against 100 to 200 a day. Each venue is drawn on its own scale, so the point is the shape, not the size. The QR code in the corner opens the venue profiles, and putting both sides together now gives us the problem statement.`, 'opportunity identification (venue side)'),
  });
  chrome();
  eyebrow('PROBLEM · VENUE SIDE');
  title(['Every venue we visited', 'has an empty weekday.'], { w: 1140 });
  {
    const base = 840, full = 340, bw = 112;
    add({ k: 'line', name: 'axis', x1: 120, y1: base, x2: 960, y2: base, c: C.line, w: 2 });
    fx('axis', 'fade', 300, 500);
    const venues = [['Bounsee', 'Sangareddy', [[2, 4], [20, 40]], 40], ['Hotel The Palace arcade zone', 'Rudraram', [[30, 50], [100, 200]], 200]];
    venues.forEach(([vn, area, pairs, max], g) => {
      const gx = 150 + g * 430;
      add({ k: 'rect', name: `wb${g}`, x: gx - 14, y: base - full - 20, w: bw + 28, h: full + 20, r: 18, fill: C.surf });
      S0(`wb${g}`);
      pairs.forEach(([lo, hi], j) => {
        const x = gx + j * (bw + 40), hLo = full * lo / max, hHi = full * hi / max, weekend = j === 1;
        add({ k: 'rect', name: `bh${g}${j}`, x, y: base - hHi, w: bw, h: hHi, r: 12, fill: weekend ? C.cyl2 : C.grey2 });
        add({ k: 'rect', name: `bl${g}${j}`, x, y: base - hLo, w: bw, h: hLo, r: hLo < 24 ? hLo / 2 : 12, fill: weekend ? C.deep : '9AA8B7' });
        text(`bv${g}${j}`, `${lo}–${hi}`, x - 20, base - hHi - 44, bw + 40, 36, { f: 'semi', sz: 24, c: C.ink, align: 'c', va: 'm', lh: 1.1 });
        text(`bd${g}${j}`, weekend ? 'Weekend' : 'Weekday', x - 20, base + 12, bw + 40, 30, { f: 'semi', sz: 19, c: C.mute, align: 'c' });
        const t0 = 500 + g * 900 + j * 250;
        fx(`bh${g}${j}`, 'wipe', t0, 700, { dir: 'down' }); fx(`bl${g}${j}`, 'wipe', t0 + 100, 700, { dir: 'down' });
        fx(`bv${g}${j}`, 'fade', t0 + 500, 400); fx(`bd${g}${j}`, 'fade', t0, 400);
      });
      text(`vn${g}`, [{ t: vn + '\n', f: 'semi', sz: 22, c: C.ink }, { t: area, sz: 18, c: C.mute }], gx - 14, base + 50, 400, 64, { lh: 1.25 });
      fx(`vn${g}`, 'fade', 500 + g * 900, 500);
    });
    text('wbl', 'Quiet weekdays', 136, base - full - 54, 140, 28, { f: 'semi', sz: 17, c: C.mute, align: 'c' });
    fx('wbl', 'fade', 2400, 500);
    S0('wbl');
    source('note8', 'Visitors a day, owner-reported. Each venue on its own scale.', 124, 966, 820, 2400);
    [['calendar-x', 'Every venue reports a weekday slump', 'The same pattern at every venue we visited.'],
     ['trending-up', 'Weekends bring many times the crowd', 'Both venues on the left, as their owners reported.']].forEach(([ic, h, d], i) => {
      const y = 452 + i * 176;
      const [b, bi] = badge(`v${i}`, ic, 1060, y, 76, i ? 'grey' : 'deep');
      text(`v${i}h`, h, 1164, y + 2, 640, 40, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
      text(`v${i}d`, d, 1164, y + 46, 600, 70, { sz: 23 });
      [b, bi].forEach((n) => fx(n, 'pop', 2700 + i * 300, 500));
      fx(`v${i}h`, 'rise', 2760 + i * 300, 700, { dy: 24 }); fx(`v${i}d`, 'rise', 2820 + i * 300, 700, { dy: 24 });
    });
    L.qr('venues', { d: 3600 });
  }
  function S0(name) { // move the named (last-added) element behind the bars
    const els = L.S.els, i = els.findIndex((e) => e.name === name), [el] = els.splice(i, 1);
    els.splice(els.findIndex((e) => e.name === 'axis'), 0, el);
  }

  // =====================================================================
  // 9 · PROBLEM STATEMENT
  L.slide({
    hold: 7400,
    notes: notes(`Putting both sides together gives a two-sided problem statement. For friend groups, finding, planning and paying for an outing together takes too much effort, so they stay home; for independent venues, there is no direct way to reach those groups, so weekday hours go unsold. The idea answers both at once: one app for the whole outing, with venues paid upfront for their hours. Before going further, the next slide checks whether this is a real opportunity that people will pay for.`, 'problem statement, idea'),
  });
  chrome();
  eyebrow('PROBLEM · STATEMENT');
  title(['Going out is hard for friend groups,', 'and empty slots cost venues money.'], { w: 1680 });
  {
    const cards = [['users', 'solid', 'FOR FRIEND GROUPS', C.cyt, 'Finding, planning and paying for an outing together takes too much effort.', 'So the group stays home.'],
      ['store', 'deep', 'FOR INDEPENDENT VENUES', C.deep, 'There is no direct way to reach groups and fill weekday hours.', 'So paid-for hours go unsold.']];
    cards.forEach(([ic, st, lb, col, s, r], i) => {
      const X = 120 + i * 860, t0 = 300 + i * 600;
      add({ k: 'rect', name: `pc${i}`, x: X, y: 410, w: 820, h: 286, r: 28, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(`pcb${i}`, ic, X + 32, 440, 64, st);
      label(`pcl${i}`, lb, X + 116, 458, 600, { c: col });
      text(`pcs${i}`, s, X + 32, 530, 756, 90, { f: 'semi', sz: 30, c: C.ink, lh: 1.25 });
      text(`pcr${i}`, r, X + 32, 632, 756, 36, { sz: 22 });
      rise([`pc${i}`, `pcb${i}`, `pcb${i}_i`, `pcl${i}`, `pcs${i}`], t0, 750, 30); fx(`pcr${i}`, 'fade', t0 + 600, 500);
    });
    // the two sides meet
    [['jl', 530, 696, 530, 744], ['jr', 1390, 696, 1390, 744]].forEach(([n, x1, y1, x2, y2]) => { add({ k: 'line', name: n, x1, y1, x2, y2, c: C.cy, w: 3 }); fx(n, 'wipe', 1900, 400, { dir: 'up' }); });
    add({ k: 'line', name: 'jh', x1: 530, y1: 744, x2: 1390, y2: 744, c: C.cy, w: 3 }); fx('jh', 'wipe', 2250, 500, { dir: 'left' });
    add({ k: 'line', name: 'jc', x1: 960, y1: 744, x2: 960, y2: 790, c: C.cy, w: 3 }); fx('jc', 'wipe', 2700, 300, { dir: 'up' });
    add({ k: 'rect', name: 'idea', x: 120, y: 790, w: 1680, h: 170, r: 28, fill: INKG, sh: 'card' });
    badge('ideab', 'lightbulb', 164, 839, 72, 'solid');
    label('ideal', 'THE IDEA', 264, 826, 600, { c: C.sky });
    text('ideat', 'One app for the whole outing; venues paid upfront for their hours.', 264, 858, 1500, 60, { f: 'semi', sz: 36, c: C.white, lh: 1.2 });
    ['idea', 'ideab', 'ideab_i'].forEach((n) => fx(n, 'pop', 2950, 600));
    rise(['ideal', 'ideat'], 3150, 750, 20);
  }

  // =====================================================================
  // 10 · NEED → WANT → DEMAND
  L.slide({
    hold: 8000,
    notes: notes(`But a problem is only an opportunity if people will pay to solve it. The need is clear from the meetup's response, the want shows in the 53.6% who would pay more for better planning, and the demand is real spend, with 60.7% spending ₹500 to 2,000 per person per outing. Against four opportunity criteria, the market is large and growing, independents are underserved, the demand side has a clear gap, and a phone-first generation is ready. Therefore the next section studies both sides in depth.`, 'need–want–demand, opportunity characteristics and assessment'),
  });
  chrome();
  eyebrow('PROBLEM · OPPORTUNITY ASSESSMENT');
  title(['The opportunity moves from', 'a need to a paying demand.'], { w: 1140 });
  {
    const base = 962;
    const steps = [['Need', 'Shared fun with friends', null, 'as the meetup’s response showed', 170, C.cyl, C.cyt, C.body],
      ['Want', 'Better planning', '53.6%', 'would pay more for better planning', 300, C.cyl2, C.cyt, C.body],
      ['Demand', 'Real spend', '60.7%', 'spend ₹500–2,000 per person per outing', 430, CYG, C.white, C.cyl]];
    steps.forEach(([lb, h, v, ev, sh, fill, lc, ec], i) => {
      const x = 120 + i * 336, top = base - sh, t0 = 400 + i * 650;
      add({ k: 'rect', name: `st${i}`, x, y: top, w: 320, h: sh, r: 20, fill, sh: i === 2 ? 'glow' : undefined });
      label(`stl${i}`, lb.toUpperCase(), x + 28, top + 26, 260, { c: lc });
      text(`sth${i}`, h, x, top - 56, 320, 40, { f: 'semi', sz: 28, c: C.ink, lh: 1.2 });
      if (v) text(`stv${i}`, v, x + 24, top + 64, 280, 76, { f: 'disp', sz: 64, c: i === 2 ? C.white : C.ink, ls: -0.03, lh: 1.1 });
      text(`ste${i}`, ev, x + 28, top + (v ? 148 : 64), 270, 66, { sz: 20, c: ec, lh: 1.38 });
      fx(`st${i}`, 'wipe', t0, 700, { dir: 'down' }); fx(`stl${i}`, 'fade', t0 + 350, 400);
      fx(`sth${i}`, 'rise', t0 + 200, 650, { dy: 20 });
      if (v) fx(`stv${i}`, 'scale', t0 + 400, 650, { from: 0.9 });
      fx(`ste${i}`, 'fade', t0 + 550, 500);
    });
    add({ k: 'rect', name: 'oc', x: 1180, y: 410, w: 620, h: 552, r: 28, fill: C.surf });
    label('ocl', 'OPPORTUNITY CHECK', 1216, 444, 560, { c: C.cyt });
    rise(['oc', 'ocl'], 2300, 750, 30);
    [['A large and growing market', 'the market range shown earlier'], ['Underserved independent venues', 'no online booking, memberships or history'], ['A gap on the demand side', 'friend groups struggle to find and plan'], ['The right timing', 'a phone-first generation ready to book']].forEach(([h, d], i) => {
      const y = 496 + i * 112;
      add({ k: 'icon', name: `ok${i}`, x: 1216, y: y + 4, s: 30, icon: 'circle-check', c: C.cy, sw: 2.4 });
      text(`okt${i}`, [{ t: h + '\n', f: 'semi', sz: 24, c: C.ink }, { t: d, sz: 20, c: C.body }], 1262, y, 510, 90, { lh: 1.35 });
      fx(`ok${i}`, 'pop', 2600 + i * 250, 450); fx(`okt${i}`, 'fade', 2650 + i * 250, 450);
    });
  }

  // =====================================================================
  // 11 · RESEARCH DESIGN (reference big-number row with odometers)
  L.slide({
    hold: 7600,
    notes: notes(`The problem section showed a real, paying problem on both sides, so design thinking now studies it from both ends. We ran a first survey with 56 responses and a second with about 200-plus from July to November, held about 60 one-to-one conversations, and interviewed about 30 venues in person, with 51 expected by 8 December. The E-Cell PlaySphere workshop added 22 pain points, 12 for customers and 10 for venues, and the QR code opens the venue profiles. Here is what customers told us.`, 'design thinking: immerse, observe, engage (empathise)'),
  });
  {
    const cols = [['', '56', '', 'Survey responses', 'First survey, customers'], ['', '200', '+', 'Survey responses', 'Second survey, Jul–Nov'],
      ['~', '60', '', 'One-to-one talks', 'Mostly students and young professionals'], ['~', '30', '', 'Venue interviews', 'In person; 51 by 8 Dec'],
      ['', '22', '', 'Pain points', 'PlaySphere workshop: 12 customer, 10 venue']];
    const sz = 96, colW = Math.round(sz * 0.6), Y = 500, step = 300;
    const pos = cols.map(([pre], i) => { const x = 120 + i * step; const px = pre ? Math.ceil(L.tw(pre, sz, 'disp')) + 2 : 0; return { x, ox: x + px }; });
    cols.forEach(([pre, n], i) => L.odometer(`o${i}`, n, pos[i].ox, Y, sz, { d: 500 + i * 160, dur: 1600 }));
    chrome();
    eyebrow('DESIGN THINKING · EMPATHISE');
    title(['We studied both sides through surveys,', 'conversations, venue visits and a workshop.'], { w: 1680 });
    // which side each method studied
    [['CUSTOMERS', 0, 2, C.cy, C.cyt], ['VENUE OWNERS', 3, 3, C.deep, C.deep], ['BOTH SIDES', 4, 4, C.grey, C.mute]].forEach(([lb, a, b, lc, tc], i) => {
      const x1 = 120 + a * step, x2 = 120 + b * step + 270;
      label(`brl${i}`, lb, x1, 424, x2 - x1, { c: tc });
      add({ k: 'rect', name: `br${i}`, x: x1, y: 460, w: x2 - x1, h: 4, r: 2, fill: lc });
      fx(`brl${i}`, 'fade', 200 + i * 120, 400); fx(`br${i}`, 'wipe', 250 + i * 120, 600, { dir: 'left' });
    });
    cols.forEach(([pre, n, post, h, d], i) => {
      const { x, ox } = pos[i], L1 = Math.round(sz * 1.22);
      if (pre) { text(`op${i}`, pre, x, Y, ox - x, L1, { f: 'disp', sz, c: C.ink, lhPx: L1, align: 'r' }); fx(`op${i}`, 'fade', 700 + i * 160, 500); }
      if (post) { text(`oq${i}`, post, ox + colW * n.length, Y, 80, L1, { f: 'disp', sz, c: C.ink, lhPx: L1 }); fx(`oq${i}`, 'fade', 1700 + i * 160, 500); }
      add({ k: 'rect', name: `ou${i}`, x: x + 4, y: Y + 136, w: 64, h: 6, r: 3, fill: i === 3 ? C.deep : i === 4 ? C.mute : C.cy });
      text(`oh${i}`, h, x + 4, Y + 158, 270, 36, { f: 'semi', sz: 24, c: C.ink, lh: 1.2 });
      text(`od${i}`, d, x + 4, Y + 196, 262, 96, { sz: 20, lh: 1.38 });
      fx(`ou${i}`, 'wipe', 1500 + i * 160, 500, { dir: 'left' }); fx(`oh${i}`, 'fade', 1600 + i * 160, 500); fx(`od${i}`, 'fade', 1650 + i * 160, 500);
    });
    L.qr('venues', { d: 3300 });
  }

  // =====================================================================
  // 12 · CUSTOMER FINDINGS (reference donut style, one ring per finding)
  L.slide({
    transition: { type: 'fade', dur: 800 }, hold: 8400,
    notes: notes(`And customers confirmed the effort problem. In the first survey, 69.6% had missed a good place because they did not know about it, 55.4% take more than 20 minutes to decide, 75.0% will wait 20 minutes at most, and 76.8% rate group planning as hard. In the second survey, 71% said a game zone feels poor value per minute: ₹300 buys about three hours of cinema but about thirty minutes of play, and the trip often takes longer than the game. They asked for discovery, comparing venues, group planning and saved memories, and venue owners had their own list.`, 'customer research findings (empathise)', ['71% who say a game zone feels poor value per minute (second survey, to be confirmed)']),
  });
  chrome();
  eyebrow('DESIGN THINKING · WHAT CUSTOMERS SAID');
  title(['Customers miss good places, take too long', 'to decide and find group planning hard.'], { w: 1680 });
  {
    const rings = [[69.6, 'missed a good place because they didn’t know it'], [55.4, 'take 20+ minutes to decide where to go'], [75.0, 'will wait 20 minutes at most'], [76.8, 'rate group planning hard (4–5 of 5)']];
    const R = 80;
    rings.forEach(([v, l], i) => {
      const x = 120 + i * 424, cx = x + R, cy = 404 + R, t0 = 300 + i * 260;
      const ang = (a) => (((270 + a) % 360) * 60000);
      add({ k: 'rect', name: `rt${i}`, x: cx - R, y: cy - R, w: 2 * R, h: 2 * R, geom: 'blockArc', adj: { adj1: ang(0.01), adj2: ang(359.9), adj3: 13000 }, fill: C.line, donut: { a0: 0.01, a1: 359.9, t: 0.13 } });
      add({ k: 'rect', name: `rv${i}`, x: cx - R, y: cy - R, w: 2 * R, h: 2 * R, geom: 'blockArc', adj: { adj1: ang(0.01), adj2: ang(v * 3.6), adj3: 13000 }, fill: C.cy, donut: { a0: 0.01, a1: v * 3.6, t: 0.13 } });
      text(`rn${i}`, `${v.toFixed(1)}%`, cx - R, cy - 22, 2 * R, 44, { f: 'disp', sz: 30, c: C.ink, align: 'c', va: 'm', ls: -0.02, lh: 1 });
      text(`rl${i}`, l, x + 2 * R + 20, 404, 214, 2 * R, { sz: 21, va: 'm', lh: 1.38 });
      fx(`rt${i}`, 'fade', t0, 400); fx(`rv${i}`, 'wheel', t0 + 100, 900); fx(`rn${i}`, 'fade', t0 + 400, 500); fx(`rl${i}`, 'rise', t0 + 300, 650, { dy: 18 });
    });
    source('s12a', 'Source: first survey', 124, 588, 600, 1500);
    // value per minute
    add({ k: 'rect', name: 'vp', x: 120, y: 650, w: 1000, h: 312, r: 28, fill: C.surf });
    label('vpl', 'VALUE PER MINUTE', 156, 684, 600, { c: C.cyt });
    text('vpn', '71%', 152, 716, 260, 92, { f: 'disp', sz: 80, c: C.ink, ls: -0.03, lh: 1.1 });
    L.sample('vps', 158, 816, 2400);
    text('vpt', 'say a game zone feels poor value per minute', 156, 852, 260, 90, { sz: 20, lh: 1.38 });
    rise(['vp', 'vpl'], 1900, 750, 30); fx('vpn', 'scale', 2150, 700, { from: 0.9 }); fx('vpt', 'fade', 2300, 500);
    label('vbl', 'WHAT ₹300 BUYS', 460, 716, 500);
    fx('vbl', 'fade', 2500, 400);
    [['Cinema', 'about 3 hours', 330, '9AA8B7'], ['Game zone', 'about 30 minutes', 55, CYG]].forEach(([n, v, w, f], i) => {
      const y = 756 + i * 64;
      text(`vn${i}`, n, 460, y, 150, 44, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.1 });
      add({ k: 'rect', name: `vb${i}`, x: 600, y: y + 8, w, h: 28, r: 14, fill: f });
      text(`vv${i}`, v, 600 + w + 14, y, 200, 44, { f: 'semi', sz: 20, c: C.body, va: 'm', lh: 1.1 });
      fx(`vn${i}`, 'fade', 2600 + i * 200, 400); fx(`vb${i}`, 'wipe', 2700 + i * 300, 800, { dir: 'left' }); fx(`vv${i}`, 'fade', 3200 + i * 300, 400);
    });
    text('vpx', 'And the trip there often takes longer than the game.', 460, 892, 620, 40, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.2 });
    fx('vpx', 'rise', 3700, 650, { dy: 16 });
    // what they asked for
    add({ k: 'rect', name: 'ask', x: 1180, y: 650, w: 620, h: 312, r: 28, fill: C.surf });
    label('askl', 'THEY ASKED FOR', 1216, 684, 560, { c: C.cyt });
    rise(['ask', 'askl'], 4000, 750, 30);
    [['compass', 'Discovery'], ['scale', 'Comparing venues'], ['users', 'Group planning'], ['images', 'Saved memories']].forEach(([ic, l], i) => {
      const c = i % 2, r = Math.floor(i / 2), x = 1216 + c * 280, y = 734 + r * 84;
      badge(`ak${i}`, ic, x, y, 56, 'tint');
      text(`ak${i}_t`, l, x + 68, y, 212, 56, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.15 });
      [`ak${i}`, `ak${i}_i`].forEach((n) => fx(n, 'pop', 4200 + i * 160, 480)); fx(`ak${i}_t`, 'fade', 4250 + i * 160, 450);
    });
    source('s12b', 'Source: second survey', 1218, 912, 560, 4900);
  }

  // =====================================================================
  // 13 · VENUE FINDINGS
  L.slide({
    hold: 8200,
    notes: notes(`Venue owners described the same gap from their side. Every owner wants to be found and booked online, because many venues sit far away or on upper mall floors, yet most do not want price comparison, and waiting lists still live in a notebook. Booking apps take about 10%, and no owner likes commission; owners shared real numbers only after repeat visits and a promise of confidentiality, and one parent told us parents get bored waiting, so HANGOUT should list every venue, skip price comparison and pay upfront. Next, both sides come together in two empathy maps.`, 'venue research findings (empathise)'),
  });
  chrome();
  eyebrow('DESIGN THINKING · WHAT VENUE OWNERS SAID');
  title(['Venue owners want online discovery', 'and upfront cash, not commission.'], { w: 1680 });
  {
    label('wl', 'WHAT OWNERS ASKED FOR', 122, 412, 700, { c: C.deep });
    fx('wl', 'fade', 250, 400);
    [['globe', 'deept', 'To be found and booked online', 'Many venues sit far away or on upper mall floors.'], ['hand-coins', 'deep', 'Upfront cash, not commission', 'Booking apps take about 10%, and no owner likes it.']].forEach(([ic, st, h, d], i) => {
      const y = 450 + i * 168;
      add({ k: 'rect', name: `w${i}`, x: 120, y, w: 900, h: 148, r: 26, fill: C.surf });
      badge(`wb${i}`, ic, 150, y + 34, 80, st);
      text(`wh${i}`, h, 262, y + 30, 720, 40, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
      text(`wd${i}`, d, 262, y + 76, 720, 40, { sz: 23 });
      rise([`w${i}`, `wb${i}`, `wb${i}_i`, `wh${i}`, `wd${i}`], 400 + i * 260, 750, 30);
    });
    add({ k: 'rect', name: 'qt', x: 120, y: 798, w: 900, h: 160, r: 26, fill: INKG });
    add({ k: 'icon', name: 'qt_i', x: 154, y: 834, s: 36, icon: 'lightbulb', c: C.sky, sw: 2.2 });
    label('qt_s', 'WHAT IT MEANS FOR HANGOUT', 210, 830, 700, { c: C.sky });
    text('qt_t', 'List every venue, skip price comparison and pay for hours upfront.', 210, 866, 780, 80, { f: 'semi', sz: 27, c: C.white, lh: 1.3 });
    rise(['qt', 'qt_i', 'qt_t', 'qt_s'], 1200, 750, 30);
    label('ol', 'WHAT WE OBSERVED', 1102, 412, 500);
    fx('ol', 'fade', 1700, 400);
    [['notebook-pen', 'Waiting lists kept in a notebook'], ['scale', 'Most owners don’t want price comparison'], ['handshake', 'Numbers shared only after repeat visits'], ['armchair', 'Parents get bored while they wait']].forEach(([ic, l], i) => {
      const y = 456 + i * 92;
      L.badge(`ob${i}`, ic, 1100, y, 56, 'grey');
      text(`ot${i}`, l, 1176, y - 6, 420, 68, { f: 'semi', sz: 23, c: C.ink, va: 'm', lh: 1.25 });
      [`ob${i}`, `ob${i}_i`].forEach((n) => fx(n, 'pop', 1850 + i * 220, 480)); fx(`ot${i}`, 'rise', 1900 + i * 220, 650, { dy: 18 });
    });
    L.qr('venues', { d: 2900 });
  }
};
