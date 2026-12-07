// ACT 1 · WHAT IS (slides 1-10)
'use strict';
module.exports = (L) => {
  const { C, CYG, INKG } = L;
  const A1 = 'Act 1: What is';
  const { add, fx, text, rect, oval, line, chip, badge, odo } = L;

  // ---------------------------------------------------------------- 1
  L.slide({ dark: true, transition: { type: 'fade', dur: 1000 }, notes: L.notes('0:00–1:15 (1 min 15 s)',
    'SECTION OPENER (ABT): Venues in Hyderabad sit empty on weekdays AND groups of friends struggle to plan an outing, BUT nothing connects the two, THEREFORE I went out to find out why.\n\n' +
    '"Five friends put 25 lakh rupees into this play area. At the weekend it is full. On a Tuesday, two or three children. For a year it has made no profit. By the end of this talk, I\'ll show you the one number that decides whether these weekdays can be saved. But first, let me show you the other side of this problem."',
    'Slide 2, the title. Transition: "But first, let me show you the other side of this problem."') });
  L.video('vid_zone', 'zone', 0, 0, 960, 1080, 'Illustration of an indoor play area in daylight: busy on a Saturday, then a time-lapse to a nearly empty Tuesday.');
  fx('vid_zone', 'play', 200);
  {
    const y = 486, sz = 80;
    const a = odo('n1', '2–4', 1040, y, sz, { c: C.cy, d: 1300 });
    odo('n2', '20–40', 1250, y, sz, { c: C.white, d: 1500 });
    odo('n3', '₹25 L', 1560, y, sz, { c: C.white, d: 1700 });
    L.chrome('Stage 1 · Background', A1);
    // move the wordmark and footer clear of the illustration
    L.S.els.find((e) => e.name === '!!logo').x = 1040;
    L.S.els.find((e) => e.name === '!!act').x = 1040;
    L.title([{ t: 'On a weekday, this play zone sees ' }, { t: '2-4 children', c: C.cy }, { t: '. On a weekend, up to 40.' }], { x: 1040, y: 168, w: 780, sz: 54, lines: 3, d: 500 });
    [['kids a day on weekdays', 1040, 190], ['kids a day at weekends', 1250, 260], ['invested by 5 friends, no profit for a year', 1560, 260]].forEach(([t, x, w], i) => {
      text(`nl${i}`, t, x, y + a.L + 6, w, 90, { sz: 21, c: C.dtext, lh: 1.3 });
      fx(`nl${i}`, 'rise', 1800 + i * 200, 700, { dy: 16 });
    });
    rect('n1u', 1042, y - 18, 56, 6, { r: 3, fill: C.cy });
    fx('n1u', 'wipe', 1300, 600, { dir: 'left' });
    text('place', 'A kids’ play area in Sangareddy, 2026.', 1040, 742, 780, 36, { sz: 22, c: C.dmute, f: 'semi' });
    fx('place', 'fade', 2600, 700);
    L.src('Source: Owner interview, Bounsee (owner-reported), 2026.', { x: 1040, w: 780, d: 2800 });
  }

  // ---------------------------------------------------------------- 2
  L.slide({ transition: { type: 'fade', dur: 1000 }, notes: L.notes('1:15–1:45 (30 s)',
    '"I\'m Sai, and this is the story of how I tested an idea before building it: what I believed, what the evidence said, and what I changed."',
    'Slide 3. Transition: "Now think of your Saturday."') });
  L.chrome(null, A1);
  text('sub', 'HANGOUT · M.Tech Thesis, Stage 1: Concept Testing', 100, 290, 1200, 40, { f: 'semi', sz: 26, c: C.cyt, va: 'm' });
  fx('sub', 'fade', 200, 600);
  L.title([{ t: 'A ' }, { t: 'Gamified', c: C.cy }, { t: ' Ecosystem for\nReal-World Entertainment' }], { y: 344, w: 1300, sz: 92, lines: 2, d: 350 });
  text('how', 'How I tested an idea before building it.', 100, 580, 1100, 50, { f: 'semi', sz: 34, c: C.body, va: 'm' });
  fx('how', 'rise', 800, 700, { dy: 20 });
  rect('bar', 102, 662, 132, 6, { r: 3, fill: CYG });
  fx('bar', 'wipe', 1050, 700, { dir: 'left' });
  {
    const cx = 1580, cy = 470, R = 210;
    oval('ringbg', cx - R, cy - R, 2 * R, 2 * R, { fill: null, line: { c: C.cyl, w: 30 } });
    oval('ring', cx - R, cy - R, 2 * R, 2 * R, { fill: null, line: { c: C.cy, w: 30 } });
    fx('ringbg', 'fade', 300, 500); fx('ring', 'wheel', 600, 1700);
    for (let i = 0; i < 12; i++) {
      const a = ((i * 30 - 90) * Math.PI) / 180, r2 = R + 44;
      oval(`tk${i}`, cx + r2 * Math.cos(a) - 6, cy + r2 * Math.sin(a) - 6, 12, 12, { fill: i % 3 === 0 ? C.cy : C.cyl2 });
      fx(`tk${i}`, 'pop', 700 + i * 120, 400);
    }
    text('rk1', 'STAGE 1', cx - 160, cy - 64, 320, 34, { f: 'bold', sz: 22, ls: 0.16, c: C.cyt, align: 'c', va: 'm' });
    text('rk2', 'Concept\ntesting', cx - 160, cy - 26, 320, 110, { f: 'disp', sz: 46, c: C.ink, align: 'c', lh: 1.02 });
    fx('rk1', 'fade', 1500, 600); fx('rk2', 'scale', 1400, 800, { from: 0.85 });
  }
  [[100, [['Sai Teja Bhukya', 'semi', 26, C.ink], ['EM25MTECH11005', 'body', 19, C.body], ['M.Tech Techno-Entrepreneurship', 'body', 19, C.body]]],
   [660, [['THESIS GUIDE', 'bold', 15, C.cyt], ['Dr. Jayshree Pattnaik', 'semi', 26, C.ink]]],
   [1160, [['TECHNICAL GUIDE', 'bold', 15, C.cyt], ['Dr. Anusmita Das', 'semi', 26, C.ink], ['Department of Design', 'body', 19, C.body]]]].forEach(([x, rows], i) => {
    text(`who${i}`, rows.map(([t, f, sz, c], j) => ({ t: t + (j < rows.length - 1 ? '\n' : ''), f, sz, c, ls: f === 'bold' ? 0.14 : 0 })), x, 772, 520, 120, { lh: 1.35, pGap: 2 });
    fx(`who${i}`, 'rise', 1600 + i * 150, 700, { dy: 18 });
  });
  line('div', 100, 752, 1820, 752, { c: C.line, w: 2 });
  fx('div', 'wipe', 1500, 900, { dir: 'left' });
  text('dept', 'Department of Entrepreneurship and Management, IIT Hyderabad', 100, 920, 1200, 32, { sz: 19, c: C.mute, va: 'm' });
  fx('dept', 'fade', 2100, 600);

  // ---------------------------------------------------------------- 3
  L.slide({ notes: L.notes('1:45–2:45 (1 min)',
    '"Now think of your Saturday. Seven in ten people in my survey have missed a good place because they never knew it existed. More than half spend 20 minutes or more just deciding. And when friends try to plan together, it dies in the group chat. So we have empty venues and bored people, and they are not finding each other."',
    'Slide 4. Transition: "So why now?"') });
  {
    const o = odo('big', '69.6%', 100, 286, 190, { c: C.cy, d: 500, dur: 1700 });
    L.chrome('Stage 1 · Problem statement', A1);
    L.title('7 in 10 people have missed a good place to go simply because they never heard of it.', { w: 1200, sz: 50 });
    text('bigl', 'missed a good venue they didn’t know about', 104, 286 + o.L + 2, 700, 40, { f: 'semi', sz: 28, c: C.ink, va: 'm' });
    fx('bigl', 'fade', 1500, 600);
    [['55.4%', 'take 20 to 40+ minutes just to decide', 100], ['76.8%', 'rate planning with friends 4 or 5 out of 5 for difficulty', 640]].forEach(([v, l, x], i) => {
      text(`sv${i}`, v, x, 616, 300, 76, { f: 'disp', sz: 64, c: C.ink, va: 'm' });
      text(`sl${i}`, l, x + 2, 694, 480, 70, { sz: 22, lh: 1.3 });
      fx(`sv${i}`, 'rise', 1700 + i * 180, 700, { dy: 24 }); fx(`sl${i}`, 'rise', 1780 + i * 180, 700, { dy: 24 });
    });
    rect('ps', 100, 806, 1170, 140, { r: 22, fill: C.surf });
    rect('psbar', 100, 806, 8, 140, { r: 4, fill: C.cy });
    text('psl', 'PROBLEM STATEMENT', 136, 824, 600, 26, { f: 'bold', sz: 15, ls: 0.14, c: C.cyt, va: 'm' });
    text('pst', 'Real-world fun in Hyderabad is hard to discover, plan and repeat, so people stay home while venues sit idle on weekdays.', 136, 856, 1100, 80, { f: 'semi', sz: 24, c: C.ink, lh: 1.3 });
    fx('ps', 'wipe', 2200, 700, { dir: 'left' }); fx('psbar', 'fade', 2200, 300);
    fx('psl', 'fade', 2500, 500); fx('pst', 'rise', 2550, 700, { dy: 16 });
    const ph = L.phone(1400, 150, { clip: 'chat', alt: 'A group chat called Saturday plan?? floods with messages and nobody decides.' }, { k: 0.92 });
    L.fxAll(ph.names, 'rise', 250, 1000, { dy: 70 });
    fx(ph.scr, 'play', 900);
    chip('callout', '40 messages. No decision.', 1395, 640, { align: 'r', sz: 18, fill: C.ink, c: C.white, h: 44 });
    fx('callout', 'pop', 5200, 500);
    L.src('Source: Survey, n = 56 (Review I), 2026. [Update with Survey A/B if newer]');
  }

  // ---------------------------------------------------------------- 4
  L.slide({ transition: { type: 'fade', dur: 700 }, notes: L.notes('2:45–3:45 (1 min)',
    '"Why now? The market is growing about 9% a year, live experiences are growing fastest, and the people who go out most are young and pay with UPI. The money and the habits are there. What\'s missing is the layer that connects people to the right venue."',
    'Slide 5. Transition: "So what exactly was I building?"') });
  L.chrome('Stage 1 · Background of the topic', A1);
  L.title('India is spending more on experiences, and the young, UPI-native crowd is driving it.', { sz: 50 });
  [['clapperboard', '₹2.78 tn', 'India media & entertainment, 2025 (+9%)'], ['ticket', '+44%', 'Live events, 2025: the fastest-growing segment'],
   ['users', '65%+', 'of Indians are under 35'], ['smartphone', '~500 m+', 'UPI users']].forEach(([ic, v, l], i) => {
    const x = 100 + (i % 2) * 870, y = 292 + Math.floor(i / 2) * 296, hot = i === 1;
    rect(`tile${i}`, x, y, 850, 274, { r: 28, fill: hot ? CYG : C.surf, sh: hot ? 'glow' : undefined });
    const [b, bi] = badge(`tb${i}`, ic, x + 40, y + 40, 68, hot ? 'tint' : 'tint');
    text(`tv${i}`, v, x + 40, y + 124, 700, 92, { f: 'disp', sz: 80, c: hot ? C.white : C.ink, va: 'm', ls: -0.02 });
    text(`tl${i}`, l, x + 42, y + 216, 760, 40, { f: 'semi', sz: 23, c: hot ? 'E6F8FD' : C.body, va: 'm' });
    const t0 = 400 + i * 220;
    fx(`tile${i}`, 'scale', t0, 700, { from: 0.92 });
    fx(b, 'pop', t0 + 200, 500); fx(bi, 'pop', t0 + 260, 500);
    fx(`tv${i}`, 'rise', t0 + 250, 700, { dy: 20 }); fx(`tl${i}`, 'fade', t0 + 400, 600);
    if (hot) { L.icon('trend', 'trending-up', x + 640, y + 60, 150, '8FE3F9', 1.6); fx('trend', 'wipe', t0 + 500, 900, { dir: 'left' }); }
  });
  L.icon('qt', 'quote', 100, 898, 30, C.cy, 2.2); fx('qt', 'fade', 1700, 500);
  text('qtt', 'People value experiences over possessions (Van Boven & Gilovich, 2003).', 144, 894, 1500, 40, { f: 'semi', sz: 23, c: C.ink, va: 'm' });
  fx('qtt', 'rise', 1750, 700, { dy: 14 });
  L.src('Source: FICCI-EY India M&E Report (2025, 2026); IBEF; NPCI.');

  // ---------------------------------------------------------------- 5
  L.slide({ notes: L.notes('3:45–4:45 (1 min)',
    '"My first idea was simple: one app for every activity. But when I looked closer, there were two people with the same problem from opposite sides. The user can\'t find the venue, and the venue can\'t find the user. That turned an app idea into an opportunity."',
    'Slide 6. Transition: "But I didn\'t want to trust my own assumptions."') });
  L.chrome('Stage 1 · Idea · Opportunity identification · Characteristics', A1);
  L.title([{ t: 'I thought I was building a booking app. I was looking at a ' }, { t: 'two-sided', c: C.cy }, { t: ' problem.' }], { sz: 50 });
  rect('idea', 100, 290, 700, 400, { r: 28, fill: C.surf });
  badge('ideab', 'smartphone', 140, 330, 72, 'tint');
  text('ideal', 'THE IDEA', 140, 426, 400, 28, { f: 'bold', sz: 16, ls: 0.14, c: C.cyt, va: 'm' });
  text('ideat', 'One app to discover, plan, book and play any real-world activity.', 140, 466, 620, 180, { f: 'semi', sz: 36, c: C.ink, lh: 1.2 });
  fx('idea', 'rise', 300, 700, { dy: 30 }); L.fxAll(['ideab', 'ideab_i'], 'pop', 600, 500); fx('ideal', 'fade', 650, 500); fx('ideat', 'rise', 700, 700, { dy: 20 });
  line('arr', 820, 490, 990, 490, { c: C.cy, w: 4 }); L.head('arrh', 996, 490, 0, 26, C.cy);
  chip('arrc', 'two-sided', 905, 438, { align: 'c', sz: 17, fill: C.cy, c: C.white, f: 'bold' });
  fx('arr', 'wipe', 1300, 600, { dir: 'left' }); fx('arrh', 'fade', 1800, 200); fx('arrc', 'pop', 1700, 500);
  rect('opp', 1020, 290, 800, 400, { r: 28, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'card' });
  text('oppl', 'THE OPPORTUNITY', 1060, 322, 500, 28, { f: 'bold', sz: 16, ls: 0.14, c: C.cyt, va: 'm' });
  fx('opp', 'rise', 1500, 700, { dy: 30 }); fx('oppl', 'fade', 1700, 500);
  [['users', 'Users can’t find or plan an outing'], ['store', 'Venues can’t fill their weekdays']].forEach(([ic, t], i) => {
    const y = 380 + i * 150;
    badge(`ob${i}`, ic, 1060, y, 76, i ? 'ink' : 'solid');
    text(`ot${i}`, t, 1160, y + 4, 620, 70, { f: 'semi', sz: 32, c: C.ink, va: 'm' });
    L.fxAll([`ob${i}`, `ob${i}_i`], 'pop', 1900 + i * 400, 500); fx(`ot${i}`, 'rise', 1950 + i * 400, 700, { dy: 18 });
  });
  L.icon('oswap', 'arrow-up-down', 1084, 468, 30, C.faint, 2.4); fx('oswap', 'fade', 2600, 500);
  text('chh', 'SIX CHARACTERISTICS OF THE OPPORTUNITY', 100, 728, 900, 28, { f: 'bold', sz: 15, ls: 0.14, c: C.mute, va: 'm' });
  fx('chh', 'fade', 2700, 500);
  [['users-round', 'Large young user base'], ['repeat', 'Repeat behaviour: outings recur'], ['network', 'Network effects'],
   ['database', 'A data advantage that compounds'], ['share-2', 'Social sharing'], ['clock', 'Timing']].forEach(([ic, t], i) => {
    const x = 100 + i * 290;
    rect(`ch${i}`, x, 770, 270, 180, { r: 22, fill: C.surf });
    badge(`chb${i}`, ic, x + 24, 792, 58, 'tint');
    text(`cht${i}`, t, x + 24, 862, 230, 80, { f: 'semi', sz: 21, c: C.ink, lh: 1.25 });
    const t0 = 2800 + i * 130;
    fx(`ch${i}`, 'rise', t0, 600, { dy: 24 }); L.fxAll([`chb${i}`, `chb${i}_i`], 'pop', t0 + 150, 450); fx(`cht${i}`, 'fade', t0 + 200, 500);
  });
  L.src('Source: Thesis Idea note; Research Journey (opportunity recognition).');

  // ---------------------------------------------------------------- 6
  L.slide({ notes: L.notes('4:45–6:00 (1 min 15 s)',
    '"I didn\'t want to trust my own assumptions, so I went into the field. I surveyed users, visited venues and listened. Owners kept repeating the same seven problems. The first one was always the same: rent runs seven days, but money comes in three."',
    'Slide 7. Transition: "So who exactly am I designing for?"') });
  L.chrome('Stage 1 · Immerse · Observe · Engage', A1);
  L.title('So I went out: 200+ survey responses, 6 venue visits and 7 problems every owner repeated.', { sz: 50 });
  {
    const ty = 352;
    line('tl', 120, ty, 1800, ty, { c: C.line, w: 4 });
    rect('tlp', 120, ty - 2, 1680, 4, { r: 2, fill: { lin: 0, stops: [[0, C.sky], [1, C.cy]] } });
    fx('tl', 'fade', 200, 400); fx('tlp', 'wipe', 300, 1800, { dir: 'left' });
    const nodes = [['JUL', 'Survey, n = 28', 160], ['AUG', '6 venues visited', 560], ['SEP', 'Review I survey, n = 56', 960],
      ['NOW', '200+ responses across two forms\n19 venues shortlisted · 4 onboarded\nE-Cell IIT Hyderabad ideation event (20 participants)', 1340]];
    nodes.forEach(([m, t, x], i) => {
      const now = i === 3, d = now ? 34 : 24;
      oval(`nd${i}`, x - d / 2, ty - d / 2, d, d, { fill: now ? CYG : C.white, line: now ? { c: C.white, w: 4 } : { c: C.cy, w: 4 }, sh: now ? 'glow' : undefined });
      text(`nm${i}`, m, x - 20, ty - 62, 200, 30, { f: 'bold', sz: 18, ls: 0.14, c: now ? C.cy : C.cyt, va: 'm' });
      text(`nt${i}`, t, x - 20, ty + 34, now ? 480 : 360, now ? 110 : 40, { f: now ? 'body' : 'semi', sz: now ? 20 : 23, c: now ? C.body : C.ink, lh: 1.35 });
      const t0 = 300 + ((x - 120) / 1680) * 1800;
      fx(`nd${i}`, 'pop', t0, 450); fx(`nm${i}`, 'fade', t0 + 80, 400); fx(`nt${i}`, 'rise', t0 + 120, 600, { dy: 14 });
    });
    if (true) { L.S.els.find((e) => e.name === 'nt3').t = [{ t: '200+ responses across two forms\n', f: 'semi', sz: 23, c: C.ink }, { t: '19 venues shortlisted · 4 onboarded\nE-Cell IIT Hyderabad ideation event (20 participants)', sz: 19, c: C.body }]; }
  }
  text('pgh', '7 PROBLEMS EVERY OWNER REPEATED', 100, 566, 900, 28, { f: 'bold', sz: 15, ls: 0.14, c: C.mute, va: 'm' });
  fx('pgh', 'fade', 2100, 500);
  [['calendar-x', 'Dead weekdays'], ['credit-card', 'Prepaid-card trap'], ['user-x', 'No customer identity'], ['user-minus', 'Staff turnover'],
   ['wrench', 'Equipment downtime'], ['list-ordered', 'Manual queues and no-shows'], ['store', 'Malls and apps keep the customer']].forEach(([ic, t], i) => {
    const x = 100 + i * 247, hot = i === 0;
    rect(`pc${i}`, x, 608, 231, 330, { r: 24, fill: hot ? CYG : C.surf, sh: hot ? 'glow' : undefined });
    text(`pn${i}`, `P${i + 1}`, x + 24, 628, 120, 54, { f: 'disp', sz: 40, c: hot ? C.white : C.cy, va: 'm' });
    L.icon(`pi${i}`, ic, x + 231 - 24 - 38, 636, 38, hot ? C.white : C.cyd, 2);
    text(`pt${i}`, t, x + 24, 700, 190, 214, { f: 'semi', sz: 25, c: hot ? C.white : C.ink, lh: 1.22, va: 'b' });
    const t0 = 2200 + i * 140;
    fx(`pc${i}`, 'rise', t0, 600, { dy: 30 }); fx(`pn${i}`, 'fade', t0 + 150, 400); fx(`pi${i}`, 'pop', t0 + 200, 450); fx(`pt${i}`, 'fade', t0 + 250, 500);
  });
  L.src('Source: Surveys (Jul, Review I, two later forms); Concept Note venue visits; Td2 shortlist.');

  // ---------------------------------------------------------------- 7
  L.slide({ notes: L.notes('6:00–6:45 (45 s)',
    '"Here is the organiser of a friend group. They ask the group, they search three or four apps, they worry the place will be crowded. Notice the numbers: these come from what people told us, not from my imagination."',
    'Slide 8. Transition: "But a map of one head isn\'t enough. I build for two people."') });
  L.chrome('Stage 1 · Empathy map', A1);
  L.title('Inside the head of the person who plans the outing', { sz: 54, lines: 1 });
  {
    const Q = [['SAYS', 100, 262, [{ t: '“Where should we go?\nHow much per head?”', f: 'semi', sz: 30, c: C.ink }]],
      ['THINKS', 970, 262, [{ t: '“Will it be crowded\nwhen we reach?”', f: 'semi', sz: 30, c: C.ink }]],
      ['DOES', 100, 538, [{ t: 'Asks friends and family, checks Instagram and Google, coordinates on WhatsApp.', f: 'semi', sz: 23, c: C.ink }]],
      ['FEELS', 970, 538, [{ t: 'Tired of the back-and-forth;\nworried about wasting money.', f: 'semi', sz: 30, c: C.ink }]]];
    Q.forEach(([lab, x, y, runs], i) => {
      rect(`q${i}`, x, y, 850, 258, { r: 26, fill: C.surf });
      text(`ql${i}`, lab, x + (i % 2 ? 130 : 36), y + 26, 300, 28, { f: 'bold', sz: 17, ls: 0.16, c: C.cyt, va: 'm' });
      text(`qt${i}`, runs, x + (i % 2 ? 130 : 36), y + 66, i === 2 ? 620 : 660, 150, { lh: 1.25 });
      const t0 = 600 + i * 260;
      fx(`q${i}`, 'scale', t0, 600, { from: 0.94 }); fx(`ql${i}`, 'fade', t0 + 150, 400); fx(`qt${i}`, 'rise', t0 + 200, 600, { dy: 14 });
    });
    chip('c82', '82% want crowd/wait info first', 1100, 458, { sz: 17, fill: C.cy, c: C.white, f: 'bold' });
    fx('c82', 'pop', 1400, 500);
    [['71% ask friends & family', 136], ['61% Instagram', 400], ['50% Google', 568], ['61% WhatsApp', 714]].forEach(([t, x], i) => {
      chip(`cd${i}`, t, x, 726, { sz: 16, fill: C.white, c: C.cyt, line: { c: C.cyl2, w: 1.5 }, f: 'bold' });
      fx(`cd${i}`, 'pop', 1700 + i * 120, 450);
    });
    oval('ctr', 960 - 92, 528 - 92, 184, 184, { fill: C.white, line: { c: C.cy, w: 4 }, sh: 'card' });
    L.icon('ctri', 'user-round', 960 - 30, 528 - 62, 60, C.cyd, 1.8);
    text('ctrt', 'The organiser', 960 - 80, 528 + 4, 160, 50, { f: 'semi', sz: 19, c: C.ink, align: 'c', va: 'm' });
    fx('ctr', 'pop', 300, 600); fx('ctri', 'pop', 400, 500); fx('ctrt', 'fade', 600, 400);
    [['PAINS', 'Scattered info · Unknown total cost · Queues after travel', 100, C.coralL, C.coral, 'frown'],
     ['GAINS', 'One plan for the group · Cost per head upfront · Skip the line · Rewarded for going', 970, C.greenL, C.green, 'smile']].forEach(([l, t, x, f, c, ic], i) => {
      rect(`pg${i}`, x, 818, 850, 140, { r: 24, fill: f });
      L.icon(`pgi${i}`, ic, x + 32, 842, 30, c, 2.2);
      text(`pgl${i}`, l, x + 72, 842, 200, 30, { f: 'bold', sz: 16, ls: 0.16, c, va: 'm' });
      text(`pgt${i}`, t, x + 32, 882, 790, 70, { f: 'semi', sz: 22, c: C.ink, lh: 1.25 });
      fx(`pg${i}`, 'rise', 2300 + i * 200, 700, { dy: 24 }); fx(`pgi${i}`, 'pop', 2450 + i * 200, 400); fx(`pgl${i}`, 'fade', 2450 + i * 200, 400); fx(`pgt${i}`, 'fade', 2500 + i * 200, 500);
    });
  }
  L.src('Source: Survey, n = 28 (Jul 2026).', { y: 966 });

  // ---------------------------------------------------------------- 8
  L.slide({ notes: L.notes('6:45–7:30 (45 s)',
    '"I build for two people. Rahul, who plans for his friends. And the owner who opened a venue with savings and now watches weekdays go empty. If HANGOUT doesn\'t help both, it fails."',
    'Slide 9. Transition: "So what is the real problem underneath both?"') });
  L.chrome('Stage 1 · Persona', A1);
  L.title('Two people I am building for', { sz: 54, lines: 1 });
  const bust = (id, x, y, shirt, skin, hair, long) => {
    oval(id + '_bg', x, y, 168, 168, { fill: { lin: 45, stops: [[0, 'DDF5FD'], [1, 'B5E8F8']] } });
    L.path(id + '_body', x + 26, y + 104, 116, 64, 'M0 64 C0 26 22 6 58 6 C94 6 116 26 116 64 Z', { fill: shirt });
    oval(id + '_head', x + 52, y + 34, 64, 70, { fill: skin });
    L.path(id + '_hair', x + 46, y + 26, 76, long ? 80 : 40, long ? 'M4 80 C0 30 10 2 38 2 C66 2 76 30 72 80 C66 60 64 40 62 30 C48 34 28 34 14 30 C12 42 10 60 4 80 Z' : 'M2 36 C2 10 18 2 38 2 C58 2 74 10 74 36 C64 22 50 18 38 18 C26 18 12 22 2 36 Z', { fill: hair });
    return [id + '_bg', id + '_body', id + '_head', id + '_hair'];
  };
  [['Rahul, 28', 'THE ORGANISER', ['A good plan everyone agrees on.', 'Juggling apps and prices.', 'Compare, book and split in one place.'], C.cy, 'D9A47E', '2B2118', false],
   ['The owner-operator', 'OF A PLAY ZONE', ['Fill weekday hours.', 'Walk-ins don’t come back; no list of past customers.', 'Upfront cash for empty hours and a customer list.'], C.deep, 'B97E57', '1B1B1B', false]].forEach(([nm, role, rows, shirt, skin, hair, long], i) => {
    const x = 100 + i * 880, y = 262;
    rect(`pc${i}`, x, y, 840, 690, { r: 32, fill: C.surf });
    const b = bust(`av${i}`, x + 48, y + 48, shirt, skin, hair, long);
    text(`pn${i}`, nm, x + 250, y + 70, 560, 60, { f: 'disp', sz: i ? 42 : 48, c: C.ink, va: 'm' });
    chip(`pr${i}`, role, x + 252, y + 144, { sz: 16, f: 'bold', ls: 0.12, fill: i ? C.ink : C.cy, c: C.white });
    const t0 = 300 + i * 350;
    fx(`pc${i}`, 'rise', t0, 700, { dy: 34 }); L.fxAll(b, 'pop', t0 + 250, 550); fx(`pn${i}`, 'rise', t0 + 300, 600, { dy: 16 }); fx(`pr${i}`, 'pop', t0 + 450, 450);
    [['target', 'GOAL'], ['frown', 'FRUSTRATION'], ['trophy', 'WIN']].forEach(([ic, lab], j) => {
      const ry = y + 264 + j * 136;
      line(`pl${i}${j}`, x + 48, ry - 18, x + 792, ry - 18, { c: C.line, w: 2 });
      badge(`prb${i}${j}`, ic, x + 48, ry, 60, j === 1 ? 'coral' : j === 2 ? 'green' : 'tint');
      text(`prl${i}${j}`, lab, x + 128, ry - 2, 300, 26, { f: 'bold', sz: 15, ls: 0.14, c: j === 1 ? C.coral : j === 2 ? C.green : C.cyt, va: 'm' });
      text(`prt${i}${j}`, rows[j], x + 128, ry + 26, 670, 80, { f: 'semi', sz: 26, c: C.ink, lh: 1.25 });
      const t1 = 1100 + i * 350 + j * 160;
      fx(`pl${i}${j}`, 'fade', t1, 400); L.fxAll([`prb${i}${j}`, `prb${i}${j}_i`], 'pop', t1, 450); fx(`prl${i}${j}`, 'fade', t1 + 60, 400); fx(`prt${i}${j}`, 'rise', t1 + 80, 600, { dy: 14 });
    });
  });
  L.src('Source: Personas built from the surveys, venue visits and the Bounsee case.', { y: 966 });

  // ---------------------------------------------------------------- 9
  L.slide({ notes: L.notes('7:30–8:30 (1 min)',
    '"When I traced causes and effects, booking was just one branch. The trunk is discovery, planning and coming back. Asking \'why\' and \'how\' gave me one question to work on."',
    'Slide 10, re-hook. Transition: "So the need is real. But..."') });
  L.chrome('Stage 1 · Define: problem tree · abstraction laddering', A1);
  L.title('The real problem isn’t booking. It’s that good outings are hard to discover, plan and repeat.', { sz: 50 });
  {
    const cx = 640;
    text('efl', 'EFFECTS', 100, 262, 300, 26, { f: 'bold', sz: 15, ls: 0.16, c: C.coral, va: 'm' });
    const eff = ['Good venues missed', 'Slow decisions', 'Staying home', 'Idle weekdays', 'Weak repeat visits'];
    const ew = eff.map((t) => L.tw(t, 18) + 34), gap = 14, tot = ew.reduce((a, b) => a + b, 0) + gap * 4;
    let ex = cx - tot / 2;
    eff.forEach((t, i) => {
      const c = chip(`ef${i}`, t, ex, 298, { sz: 18, fill: C.coralL, c: C.coral, h: 44 });
      const mx = ex + ew[i] / 2;
      line(`eb${i}`, mx, 344, cx + (i - 2) * 46, 470, { c: 'F4B8B4', w: 3 });
      fx(`eb${i}`, 'wipe', 900, 600, { dir: 'down' });
      fx(c.name, 'pop', 1300 + i * 110, 450);
      ex += ew[i] + gap;
    });
    rect('trunk', cx - 290, 470, 580, 112, { r: 22, fill: INKG, sh: 'card', t: 'Real-world fun is hard to discover, plan and repeat.', f: 'semi', sz: 25, c: C.white, align: 'c', va: 'm', inset: [0, 28, 0, 28] });
    text('trl', 'CORE PROBLEM', 100, 508, 200, 36, { f: 'bold', sz: 15, ls: 0.16, c: C.ink, va: 'm' });
    fx('trunk', 'scale', 300, 700, { from: 0.85 }); fx('trl', 'fade', 500, 500);
    const roots = ['Information scattered', 'Prices and packages hard to compare', 'Crowd and wait unknown', 'Group coordination split across apps', 'Venues depend on walk-ins', 'Little customer data'];
    roots.forEach((t, i) => {
      const r = Math.floor(i / 3), c = i % 3, w = 340, x = 110 + c * 360, y = 668 + r * 92;
      line(`rb${i}`, cx + (c - 1) * 60, 582, x + w / 2, y, { c: C.faint, w: 3 });
      fx(`rb${i}`, 'wipe', 1800 + r * 200, 600, { dir: 'up' });
    });
    roots.forEach((t, i) => {
      const r = Math.floor(i / 3), c = i % 3, w = 340, x = 110 + c * 360, y = 668 + r * 92;
      rect(`rt${i}`, x, y, w, 72, { r: 18, fill: C.white, line: { c: C.line, w: 2 }, t, f: 'semi', sz: 19, c: C.body, align: 'c', va: 'm', inset: [0, 14, 0, 14] });
      fx(`rt${i}`, 'pop', 2200 + i * 110, 450);
    });
    text('rtl', 'CAUSES', 100, 864, 300, 26, { f: 'bold', sz: 15, ls: 0.16, c: C.mute, va: 'm' });
    fx('efl', 'fade', 1200, 400); fx('rtl', 'fade', 2200, 400);
  }
  {
    const x = 1300, w = 520;
    text('ladh', 'ABSTRACTION LADDER', x, 262, 400, 26, { f: 'bold', sz: 15, ls: 0.16, c: C.mute, va: 'm' });
    rect('lad1', x + 70, 300, w - 70, 130, { r: 22, fill: C.surf, t: 'People spend more free time on real-world fun', f: 'semi', sz: 22, c: C.ink, va: 'm', inset: [0, 24, 0, 24] });
    rect('lad2', x + 70, 476, w - 70, 116, { r: 22, fill: C.white, line: { c: C.ink, w: 2.5 }, t: 'Good outings are hard to discover, plan and repeat', f: 'semi', sz: 22, c: C.ink, va: 'm', inset: [0, 24, 0, 24] });
    rect('lad3', x + 70, 638, w - 70, 300, { r: 22, fill: CYG, sh: 'glow' });
    text('lad3l', 'HOW MIGHT WE', x + 100, 662, 400, 28, { f: 'bold', sz: 16, ls: 0.16, c: 'E6F8FD', va: 'm' });
    text('lad3t', 'help groups discover, plan and book a fun outing in minutes, and give them a reason to come back?', x + 100, 700, 400, 220, { f: 'semi', sz: 25, c: C.white, lh: 1.28 });
    L.chip('why', 'Why?', x, 432, { sz: 17, f: 'bold', fill: C.ink, c: C.white, w: 72, h: 38 });
    L.chip('how', 'How?', x, 596, { sz: 17, f: 'bold', fill: C.cy, c: C.white, w: 72, h: 38 });
    line('lw', x + 36, 428, x + 36, 352, { c: C.ink, w: 3 }); L.head('lwh', x + 36, 344, -90, 18, C.ink);
    line('lh', x + 36, 634, x + 36, 690, { c: C.cy, w: 3 }); L.head('lhh', x + 36, 698, 90, 18, C.cy);
    fx('ladh', 'fade', 2600, 400);
    fx('lad2', 'rise', 2700, 600, { dy: 20 });
    fx('why', 'pop', 3000, 400); fx('lw', 'wipe', 3050, 400, { dir: 'down' }); fx('lwh', 'fade', 3350, 200); fx('lad1', 'rise', 3200, 600, { dy: -20 });
    fx('how', 'pop', 3600, 400); fx('lh', 'wipe', 3650, 400, { dir: 'up' }); fx('lhh', 'fade', 3950, 200);
    fx('lad3', 'rise', 3800, 700, { dy: 24 }); fx('lad3l', 'fade', 4000, 400); fx('lad3t', 'fade', 4050, 600);
  }
  L.src('Source: Problem tree and abstraction ladder (thesis figures 01, 02).');

  // ---------------------------------------------------------------- 10 (re-hook 1)
  L.slide({ dark: true, transition: { type: 'fade', dur: 900 }, notes: L.notes('8:30–9:30 (1 min) · RE-HOOK 1 (opens loop 2)',
    '"So the need is real. People even say they\'d pay. But saying is not paying. That question, will anyone pay, is what the rest of my work tries to answer. Here is how I tested it."',
    'Slide 11, Act 2. Transition: "Here is how I tested it."') });
  L.chrome('Stage 1 · Need-want analysis · Opportunity assessment', A1);
  {
    const base = 700;
    const steps = [['NEED', 'PROVEN', ['69.6% missed venues', '75% won’t wait more than 20 min'], 140, 500, C.green, 'E3F6EE'],
      ['WANT', 'PARTLY PROVEN', ['82% want crowd/wait info before going', '53.6% say they would pay more for better planning'], 700, 380, C.amber, 'FFF4DA'],
      ['DEMAND', 'NOT PROVEN YET', ['No paid bookings yet'], 1260, 260, C.dsurf, C.dtext]];
    steps.forEach(([nm, st, lines, x, top, fill, tc], i) => {
      const w = 540, h = base - top, ghost = i === 2;
      rect(`st${i}`, x, top, w, h, { r: 18, fill, line: ghost ? { c: '5A6F86', w: 2.5, dash: 'dash' } : undefined });
      fx(`st${i}`, 'wipe', 300 + i * 450, 700, { dir: 'down' });
      text(`sn${i}`, nm, x + 30, top + 20, 300, 50, { f: 'disp', sz: 40, c: ghost ? C.white : C.white, va: 'm' });
      chip(`ss${i}`, st, x + w - 24, top + 26, { align: 'r', sz: 15, f: 'bold', ls: 0.1, fill: ghost ? C.dline : 'FFFFFF', c: ghost ? C.dtext : fill, h: 36 });
      text(`sl${i}`, lines.map((t, j) => ({ t: t + (j < lines.length - 1 ? '\n' : '') })), x + 30, top + 80, w - 60, Math.max(60, h - 100), { f: 'semi', sz: 22, c: ghost ? C.dtext : C.white, lh: 1.3, pGap: 6 });
      fx(`sn${i}`, 'fade', 600 + i * 450, 400); fx(`ss${i}`, 'pop', 700 + i * 450, 450); fx(`sl${i}`, 'rise', 750 + i * 450, 600, { dy: 14 });
    });
    text('qm', '?', 1460, 430, 140, 180, { f: 'disp', sz: 170, c: C.cy, align: 'c', va: 'm' });
    fx('qm', 'scale', 1800, 600, { from: 0.6 }); fx('qm', 'pulse', 2600, 900, { by: 1.12 });
    line('stb', 120, base, 1820, base, { c: C.dline, w: 3 });
    fx('stb', 'fade', 200, 400);
    L.title([{ t: 'People need this. But will anyone ' }, { t: 'pay', c: C.cy }, { t: ' for it?' }], { y: 760, sz: 76, lines: 2, d: 2100 });
  }
  L.src('Source: Surveys, n = 28 (Jul) and n = 56 (Review I).');
};
