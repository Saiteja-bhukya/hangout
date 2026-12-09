// Batch 1 · slides 1–14 (v6 numbering): the evening, the meetup, the market, listening to both sides, the root cause.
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
  // v6: small design-thinking tag under a headline (allowed on slides 3 and 8 only)
  const dtTag = (name, t, x, y, d) => { const w = Math.ceil(L.tw(t, 18, 'semi')) + 40; add({ k: 'rect', name, x, y, w, h: 38, r: 19, fill: C.cyl, line: { c: C.cyl2, w: 1.5 }, t, f: 'semi', sz: 18, c: C.cyt, align: 'c', va: 'm' }); fx(name, 'fade', d, 500); };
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
  text('tagline', 'Book. Play. Repeat.', 124, 524, 820, 80, { f: 'semi', sz: 58, c: C.ink, ls: -0.02, lh: 1.1 });
  text('sub', 'A gamified ecosystem for real-world entertainment', 126, 620, 780, 44, { sz: 28 });
  text('by', [{ t: 'PRESENTED BY\n', f: 'bold', sz: 17, ls: 0.14, c: C.mute }, { t: 'Sai Teja Bhukya\n', f: 'semi', sz: 24, c: C.ink }, { t: 'EM25MTECH11005\nM.Tech Techno-Entrepreneurship\nIIT Hyderabad', sz: 20, c: C.body }], 126, 728, 390, 200, { lh: 1.45 });
  text('guides', [{ t: 'GUIDES\n', f: 'bold', sz: 17, ls: 0.14, c: C.mute }, { t: 'Dr. Jayshree Patnaik\n', f: 'semi', sz: 24, c: C.ink }, { t: 'Thesis guide\n', sz: 20, c: C.body }, { t: 'Assistant Professor, Department of\nEntrepreneurship and Management\n', sz: 17, c: C.mute }, { t: 'Dr. Anusmita Das\n', f: 'semi', sz: 24, c: C.ink }, { t: 'Technical guide\n', sz: 20, c: C.body }, { t: 'Assistant Professor, Department of Design', sz: 17, c: C.mute }], 530, 728, 420, 240, { lh: 1.45 });
  // IIT Hyderabad logo, as supplied, on a white card with an accent-blue border and a soft cyan glow
  // v6: 50% bigger (369 × 120, same proportions), same left edge; the card is raised 30 px so it stays clear of the eyebrow
  add({ k: 'rect', name: 'iithcard', x: 126, y: 98, w: 393, h: 144, r: 22, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: { blur: 32, dist: 0, a: 0.3, c: '00B4E6' } });
  add({ k: 'pic', name: 'iithlogo', x: 138, y: 110, w: 369, h: Math.round(369 * 128 / 393), src: require('path').join(__dirname, 'assets', 'iith-logo.png'), alt: 'Indian Institute of Technology Hyderabad logo' });
  fx('vid_cover', 'play', 0);
  fx('iithcard', 'fade', 250, 600); fx('iithlogo', 'fade', 250, 600);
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
    notes: notes(`That ordinary evening has two sides. A friend group wants to go out, but the plan stalls in the group chat over where to go, how crowded it is and who will book, so the group stays home. At the same time, a game zone nearby has every machine and its staff ready, but no players, so the evening's hours go unsold. I first saw both sides of this problem at a meetup I organised in May 2025.`, 'hook, problem framing'),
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
  // 3 · THE MEETUP (v6: design-thinking tag under the headline)
  L.slide({
    hold: 7600,
    notes: notes(`It began with that meetup. Before HANGOUT, I phoned venues about crowd and rates, and nothing was kept after playing: venues sell a business, not an experience. At Lulu Mall in May 2025, 50 to 60-plus people came for bowling and arcade with ₹400 of tokens each; they called it the best meetup ever and said they would pay with their own money next time, though food and transport were missing. Was this only my circle, or a wider trend?`, 'background, idea origin'),
  });
  chrome();
  eyebrow('MAY 2025 · THE MEETUP');
  title(['The idea came from', 'organising outings myself.'], { w: 1000 });
  dtTag('dt', 'Empathize · Immersion and observation', 120, 398, 560);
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
    // NEW (v5): the real meetup photo in the placeholder's frame (cover-cropped from the ceiling and floor only)
    add({ k: 'pic', name: 'ph', x: 1180, y: 150, w: 620, h: 400, r: 28, sh: 'soft', src: require('path').join(__dirname, 'assets', 'meetup-lulu-2025.jpg'), alt: 'Group photo of the meetup at the bowling alley in Lulu Mall, Hyderabad, May 2025.' });
    fx('ph', 'scale', 1500, 900, { from: 1.05 });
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
  // 7 · INDIA VS ABROAD (v5: rewritten around culture; same two-card layout and motion, only two numbers)
  L.slide({
    hold: 8400,
    notes: notes(`The real difference is not the venues but the culture around them. Abroad, bowling leagues, arcade nights and game centres have been weekly rituals for generations, and 56.7% of venues offer memberships, so people return as a habit and venues become communities. In India, 72% of amusement space sits inside malls, so visits are one-off and occasion-led, with no rituals or regulars yet, though Indians are enthusiastic once they are there. HANGOUT's job is to turn that occasion into a habit, but is this gap a real opportunity?`, 'opportunity identification, cultural context'),
  });
  chrome();
  eyebrow('JULY 2026 · INDIA VS ABROAD');
  title(['Abroad, play is part of the culture; in India,', 'it is still just a place to hang out.'], { w: 1680, sz: 64 });
  {
    // rows: [value or null, icon, icon style, text]
    const cols = [
      ['ABROAD', 'Play is a culture', C.cyt, 'repeat', [
        [null, 'calendar-check', 'tint', 'Bowling leagues, arcade nights and game centres have been\nweekly rituals for generations (US, UK, Japan)'],
        [null, 'repeat', 'tint', 'People go back as a habit (regular games, birthdays,\ndate nights), not for one visit'],
        ['56.7%', null, null, 'of venues offer memberships, so regulars keep returning'],
        [null, 'users', 'tint', 'Venues are communities: regulars, high scores and\nfriendly rivalries']], 'Source: ROLLER 2026'],
      ['INDIA', 'Still just a hangout spot', C.deep, 'store', [
        ['72%', null, null, 'of amusement space sits inside malls, so a game zone is\nsomething you drop into while shopping'],
        [null, 'party-popper', 'deept', 'Visits are one-off and occasion-led: a birthday, a mall trip,\na group outing'],
        [null, 'x', 'grey', 'No rituals, regulars or reason to come back yet'],
        [null, 'sparkles', 'tint', 'But Indians are enthusiastic to try it once they are there']], 'Source: JLL'],
    ];
    const IC = { tint: [C.cyl, C.cyd], deept: [C.surf, C.deep], grey: ['EEF2F6', C.mute] };
    cols.forEach(([lb, hd, col, ic, rows, src], k) => {
      const X = 120 + k * 860, side = k ? 1 : -1;
      add({ k: 'rect', name: `cc${k}`, x: X, y: 400, w: 820, h: 480, r: 28, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(`cb${k}`, ic, X + 32, 430, 60, k ? 'deept' : 'tint');
      label(`cl${k}`, lb, X + 110, 430, 500, { c: col });
      text(`ch${k}`, hd, X + 110, 456, 680, 40, { f: 'semi', sz: 28, c: C.ink, lh: 1.2 });
      rise([`cc${k}`, `cb${k}`, `cb${k}_i`, `cl${k}`, `ch${k}`], 250 + k * 200, 750, 0, side * 50);
      rows.forEach(([v, ri, rs, l], i) => {
        const y = 522 + i * 78, t0 = 900 + (i * 2 + k) * 330;
        add({ k: 'rect', name: `cd${k}${i}`, x: X + 32, y: y - 8, w: 756, h: 1.5, fill: C.line });
        if (v) text(`cv${k}${i}`, v, X + 32, y, 220, 66, { f: 'disp', sz: 36, c: C.ink, va: 'm', ls: -0.02, lh: 1.1 });
        else {
          const [bf, ic2] = IC[rs];
          add({ k: 'oval', name: `cv${k}${i}`, x: X + 32, y: y + 11, w: 44, h: 44, fill: bf });
          add({ k: 'icon', name: `cx${k}${i}`, x: X + 43, y: y + 22, s: 22, icon: ri, c: ic2, sw: ri === 'x' ? 2.6 : 2.2 });
          fx(`cx${k}${i}`, 'rise', t0, 600, { dy: 0, dx: side * 40 });
        }
        const tx = 170;
        maxLines(`ct${k}${i}`, l, 21, 'body', 788 - tx, 2);
        text(`ct${k}${i}`, l, X + tx, y, 788 - tx, 66, { sz: 21, va: 'm', lh: 1.3 });
        fx(`cd${k}${i}`, 'fade', t0, 400);
        rise([`cv${k}${i}`, `ct${k}${i}`], t0, 600, 0, side * 40);
      });
      source(`cs${k}`, src, X + 34, 838, 760, 3700);
    });
    add({ k: 'rect', name: 'gap', x: 120, y: 900, w: 1680, h: 80, r: 22, fill: C.cyl });
    add({ k: 'icon', name: 'gap_i', x: 152, y: 926, s: 28, icon: 'repeat', c: C.cyd, sw: 2.2 });
    maxLines('gap_t', 'Abroad, play is a habit; in India, it is still an occasion. HANGOUT’s job is to turn the occasion into a habit.', 22, 'semi', 1580, 1);
    text('gap_t', 'Abroad, play is a habit; in India, it is still an occasion. HANGOUT’s job is to turn the occasion into a habit.', 198, 900, 1590, 80, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.2 });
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
  // 8 · LISTENING (tree: 357 at the head, four sources below; v6: new headline and tag)
  L.slide({
    hold: 8200,
    notes: notes(`Listening meant collecting 357 data points from customers and venues between July and December 2026. Customers gave us 306 of them: 56 responses to the first survey on discovery and planning, 217 valid responses to the second survey on pain points, rewards and habits, and 33 one-to-one interviews with students and young professionals. Venues gave us 51 in-person interviews with owners and managers. Let me start with what the first survey found.`, 'immerse, observe, engage; research design'),
  });
  chrome();
  eyebrow('JULY–DECEMBER 2026 · LISTENING');
  title(['357 people shaped every decision', 'that followed.']);
  dtTag('dt', 'Empathize · Engage', 120, 398, 560);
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
  // 13 · EMPATHY (two four-quadrant maps; v6: two lines per quadrant)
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
        ['SAYS', 'message-circle', 'Where should we go, and is it worth it?', 'It’s too far, and the traffic will eat the evening.'],
        ['THINKS', 'brain', 'There must be better places nearby that I don’t know.', 'It costs too much for half an hour of play.'],
        ['DOES', 'footprints', 'Checks maps and Instagram, then picks a movie.', 'Waits for everyone to reply, until the plan dies in the group chat.'],
        ['FEELS', 'heart', 'Tired of planning; unsure the group will enjoy it.', 'Worried about a long queue after travelling all that way.']] },
      { who: 'AN INDEPENDENT VENUE OWNER', col: C.deep, ic: 'store', st: 'deep', q: [
        ['SAYS', 'message-circle', 'Weekdays are empty, and commission is not an option.', 'People come once and don’t come back.'],
        ['THINKS', 'brain', 'Groups can’t find us; price comparison would hurt.', 'I have no idea who my customers are.'],
        ['DOES', 'footprints', 'Keeps a notebook queue and waits for walk-ins.', 'Sells recharge cards to lock in repeat spend.'],
        ['FEELS', 'heart', 'Stuck with idle machines, wary of apps that take a cut.', 'Invisible: far away or on an upper floor, hard to find.']] },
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
      m.q.forEach(([lb, ic, t, t2], i) => {
        const qx = X + (i % 2) * (W / 2), qy = top + Math.floor(i / 2) * (H / 2), d0 = t0 + 1000 + order.indexOf(i) * 330;
        add({ k: 'icon', name: `mqi${k}${i}`, x: qx + 36, y: qy + 50, s: 26, icon: ic, c: m.col, sw: 2.2 });
        label(`mql${k}${i}`, lb, qx + 72, qy + 49, 300, { c: m.col });
        // v6: two lines per quadrant at a slightly smaller size; the second line fades in just after the first
        const n1 = maxLines(`mqt${k}${i}`, t, 22, 'body', 352, 2), h1 = Math.ceil(n1 * 22 * 1.32) + 4;
        maxLines(`mqu${k}${i}`, t2, 22, 'body', 352, 2);
        text(`mqt${k}${i}`, t, qx + 36, qy + 92, 358, h1, { sz: 22, c: C.ink, lh: 1.32 });
        text(`mqu${k}${i}`, t2, qx + 36, qy + 92 + h1 + 12, 358, 64, { sz: 22, c: C.ink, lh: 1.32 });
        fx(`mqi${k}${i}`, 'pop', d0, 400); fx(`mql${k}${i}`, 'fade', d0, 400); fx(`mqt${k}${i}`, 'rise', d0 + 80, 600, { dy: 16 }); fx(`mqu${k}${i}`, 'fade', d0 + 380, 500);
      });
    });
  }

  // =====================================================================
  // 14 · ROOT CAUSE (v6: rebuilt as a problem tree; effects in the branches, the core problem as the trunk, causes as the roots)
  L.slide({
    hold: 9200,
    notes: notes(`So we kept asking why and drew the answers as a tree: the effects are the branches, the core problem is the trunk and the causes are the roots. Each root came from asking “why?” of a pain from the surveys and venue interviews, first to a direct cause and then to its root, such as good places staying hidden because independent venues are offline. Every root sits around the outing, not the game, which gives the question: how might we make a whole outing with friends as easy as starting a movie? Next, the problem stated for both sides.`, 'problem tree, root cause analysis, define'),
  });
  chrome();
  eyebrow('SEPTEMBER–NOVEMBER 2026 · ROOT CAUSE');
  title(['The root causes sit beneath the outing,', 'not in the game.'], { w: 1680 });
  {
    // TRUNK · the core problem appears first
    const TY = 520, TH = 72;
    add({ k: 'rect', name: 'trk', x: 120, y: TY, w: 1680, h: TH, r: 24, fill: INKG, sh: 'card' });
    label('trkl', 'CORE PROBLEM', 156, TY + 22, 220, { c: C.sky });
    maxLines('trkt', 'Friend groups rarely go out to activity venues, and independent venues’ weekday hours go unsold.', 25, 'semi', 1400, 1);
    text('trkt', 'Friend groups rarely go out to activity venues, and independent venues’ weekday hours go unsold.', 370, TY, 1410, TH, { f: 'semi', sz: 25, c: C.white, va: 'm', lh: 1.2 });
    fx('trk', 'rise', 300, 700, { dy: 20 }); fx('trkl', 'fade', 600, 450); fx('trkt', 'fade', 650, 500);
    // ROOTS · two root systems; each root is a direct cause with its root cause below it
    const CW = 222, CG = 238, BUS = 614, DY = 648, DH = 74, RY = 744, RH = 124;
    const R = [
      ['Good places stay hidden', 'Independent venues are offline, and big apps push movies, concerts and sports'],
      ['Group plans stall', 'Chat, maps, calls and payment sit in different apps, so no one owns the decision'],
      ['Outings feel costly for the time', 'Full walk-in price every visit, no bundles, no rewards'],
      ['Nothing pulls them back', 'The same games every visit, with no progress or memories kept'],
      ['Weekday hours go unsold', 'No direct way to reach groups on quiet days'],
      ['They stay off booking apps', 'Commission eats the margin, and price comparison hurts'],
      ['No repeat customers', 'No customer data; notebook queues; recharge cards are the only tool'],
    ];
    const SYS = [
      { lb: 'FRIEND GROUPS', col: C.cyt, lc: C.cy, x0: 120, items: [0, 1, 2, 3], dl: C.cyl2, rf: C.cyl },
      { lb: 'VENUES', col: C.deep, lc: C.deep, x0: 1100, items: [4, 5, 6], dl: C.line, rf: C.surf },
    ];
    label('csl', 'CAUSES', 122, BUS - 14, 100, { sz: 15 });
    fx('csl', 'fade', 1100, 400);
    SYS.forEach((s, k) => {
      const cxs = s.items.map((_, j) => s.x0 + j * CG + CW / 2), sx = (cxs[0] + cxs[cxs.length - 1]) / 2;
      line(`rs${k}`, sx, TY + TH, sx, BUS, 1100, 'up', { c: s.lc, w: 2.5, dur: 250 });
      line(`rbl${k}`, cxs[0], BUS, sx, BUS, 1350, 'right', { c: s.lc, w: 2.5, dur: 350 });
      line(`rbr${k}`, sx, BUS, cxs[cxs.length - 1], BUS, 1350, 'left', { c: s.lc, w: 2.5, dur: 350 });
      s.items.forEach((ri, j) => {
        const [dc, rc] = R[ri], x = s.x0 + j * CG, cx = x + CW / 2, t = 1700 + ri * 420;
        line(`rd${ri}`, cx, BUS, cx, DY, t, 'up', { c: s.lc, w: 2.5, dur: 220 });
        maxLines(`rdt${ri}`, dc, 19, 'semi', CW - 32, 2);
        add({ k: 'rect', name: `rdc${ri}`, x, y: DY, w: CW, h: DH, r: 18, fill: C.white, line: { c: s.dl, w: 2 } });
        text(`rdt${ri}`, dc, x + 16, DY, CW - 32, DH, { f: 'semi', sz: 19, c: C.ink, va: 'm', lh: 1.22 });
        fx(`rdc${ri}`, 'rise', t + 150, 550, { dy: -16 }); fx(`rdt${ri}`, 'rise', t + 200, 550, { dy: -16 });
        line(`rk${ri}`, cx, DY + DH, cx, RY, t + 450, 'up', { c: s.lc, w: 2, dur: 200 });
        maxLines(`rrt${ri}`, rc, 17, 'body', CW - 32, 4);
        add({ k: 'rect', name: `rrc${ri}`, x, y: RY, w: CW, h: RH, r: 18, fill: s.rf });
        text(`rrt${ri}`, rc, x + 16, RY + 14, CW - 32, RH - 24, { sz: 17, c: C.body, lh: 1.35 });
        fx(`rrc${ri}`, 'rise', t + 550, 550, { dy: -16 }); fx(`rrt${ri}`, 'rise', t + 600, 550, { dy: -16 });
      });
      // the system label sits on its bus, above any drop line that shares the stem
      const pw = Math.ceil(L.tw(s.lb, 15, 'bold', 0.12)) + 36;
      add({ k: 'rect', name: `rsl${k}`, x: sx - pw / 2, y: BUS - 15, w: pw, h: 30, r: 15, fill: C.white, line: { c: s.dl, w: 1.5 }, t: s.lb, f: 'bold', sz: 15, ls: 0.12, c: s.col, align: 'c', va: 'm' });
      fx(`rsl${k}`, 'pop', 1250, 450);
    });
    // BRANCHES · the effects grow upward from the trunk
    const E = [['film', 'Groups default to a movie or stay home'], ['calendar-x', 'Venues sit empty on weekdays'], ['user-round-x', 'One-time visits, few regulars (recharge cards as a workaround)'], ['building-2', 'Independent venues lose ground to mall chains']];
    const EY = 410, EH = 72, EW = 405;
    label('efl', 'EFFECTS', 122, EY + EH + 5, 100, { sz: 15 });
    fx('efl', 'fade', 4900, 400);
    E.forEach(([ic, t], i) => {
      const x = 120 + i * 425, cx = x + EW / 2, t0 = 4900 + i * 220;
      line(`eb${i}`, cx, TY, cx, EY + EH, t0, 'down', { c: C.faint, w: 2.5, dur: 300 });
      add({ k: 'rect', name: `ec${i}`, x, y: EY, w: EW, h: EH, r: 18, fill: C.surf, line: { c: C.line, w: 1.5 } });
      badge(`ei${i}`, ic, x + 16, EY + 16, 40, 'grey');
      maxLines(`et${i}`, t, 18, 'semi', EW - 88, 2);
      text(`et${i}`, t, x + 70, EY, EW - 86, EH, { f: 'semi', sz: 18, c: C.body, va: 'm', lh: 1.22 });
      [`ec${i}`, `ei${i}`, `ei${i}_i`, `et${i}`].forEach((n) => fx(n, 'rise', t0 + 250, 550, { dy: 16 }));
    });
    // the question slides up last
    add({ k: 'rect', name: 'hmw', x: 120, y: 900, w: 1680, h: 76, r: 24, fill: INKG, sh: 'card' });
    badge('hmwb', 'lightbulb', 146, 914, 48, 'solid');
    label('hmwl', 'HOW MIGHT WE', 216, 924, 200, { c: C.sky });
    text('hmwt', 'make a whole outing with friends as easy as starting a movie?', 410, 900, 1360, 76, { f: 'semi', sz: 27, c: C.white, va: 'm', lh: 1.2 });
    rise(['hmw', 'hmwb', 'hmwb_i', 'hmwl', 'hmwt'], 6400, 750, 40);
  }
};
