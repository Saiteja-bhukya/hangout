// Batch 2 · slides 15–29 (v6 numbering): the problem, who first, market size, personas, the outing today, ideation, the insight,
// the solution, what people want, the two promises, the value proposition statement, the beliefs, the results, what changed.
'use strict';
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
  // the six steps of an outing (no QR icon anywhere: Book & check in uses a ticket)
  const STEPS = [['compass', 'Discover'], ['activity', 'Check live'], ['route', 'Plan'], ['users', 'Decide together'], ['ticket', 'Book & check in'], ['trophy', 'Earn & relive']];
  // arrowhead (filled triangle) pointing in direction ang (radians) with its tip at (x, y)
  const head = (name, x, y, ang, s, fill, d) => {
    const P = [[0, 0], [-s, -s * 0.62], [-s, s * 0.62]].map(([a, b]) => [x + a * Math.cos(ang) - b * Math.sin(ang), y + a * Math.sin(ang) + b * Math.cos(ang)]);
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    const ox = Math.min(...xs) - 2, oy = Math.min(...ys) - 2, w = Math.max(...xs) - ox + 2, h = Math.max(...ys) - oy + 2;
    add({ k: 'path', name, x: ox, y: oy, w, h, geom: 'custom', vb: [w, h], paths: [{ d: `M${(P[0][0] - ox).toFixed(1)} ${(P[0][1] - oy).toFixed(1)} L${(P[1][0] - ox).toFixed(1)} ${(P[1][1] - oy).toFixed(1)} L${(P[2][0] - ox).toFixed(1)} ${(P[2][1] - oy).toFixed(1)} Z` }], fill, line: null });
    if (d !== undefined) fx(name, 'fade', d, 300);
  };
  const pill = (name, t, x, y, w, h, style) => {
    const S = { solid: { fill: CYG, c: C.white }, tint: { fill: C.cyl, c: C.cyt }, grey: { fill: 'EEF2F6', c: C.mute }, deep: { fill: C.deep, c: C.white }, line: { fill: C.white, c: C.cyt, line: { c: C.cy, w: 1.5, dash: 'dash' } } }[style];
    add({ k: 'rect', name, x, y, w, h, r: h / 2, fill: S.fill, line: S.line, t, f: 'bold', sz: 15, ls: 0.1, c: S.c, align: 'c', va: 'm' });
    return name;
  };
  // blockArc angles: degrees clockwise from 12 o'clock
  const ang = (a) => ((((270 + a) % 360) + 360) % 360) * 60000;

  // =====================================================================
  // 16 · THE PROBLEM, STATED FOR BOTH SIDES
  L.slide({
    hold: 7200,
    notes: notes(`So here is the problem, stated for both sides. For friend groups, finding, planning and paying for an outing together takes too much effort, so the group stays home; for independent venues, there is no direct way to reach those groups and fill weekday hours, so paid-for hours go unsold. One idea answers both: one app for the whole outing, with venues paid upfront for their hours. But which friend groups should come first?`, 'problem statement, idea'),
  });
  chrome();
  eyebrow('NOVEMBER 2026 · PROBLEM STATEMENT');
  title(['The problem, stated for both sides.'], { w: 1680 });
  {
    const cards = [['users', 'solid', 'FOR FRIEND GROUPS', C.cyt, 'Finding, planning and paying for an outing together takes too much effort.', 'So the group stays home.'],
      ['store', 'deep', 'FOR INDEPENDENT VENUES', C.deep, 'There is no direct way to reach groups and fill weekday hours.', 'So paid-for hours go unsold.']];
    cards.forEach(([ic, st, lb, col, s, r], i) => {
      const X = 120 + i * 860, t0 = 300;
      add({ k: 'rect', name: `pc${i}`, x: X, y: 400, w: 820, h: 296, r: 28, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(`pcb${i}`, ic, X + 32, 432, 64, st);
      label(`pcl${i}`, lb, X + 116, 450, 600, { c: col });
      maxLines(`pcs${i}`, s, 30, 'semi', 740, 2);
      text(`pcs${i}`, s, X + 32, 524, 756, 90, { f: 'semi', sz: 30, c: C.ink, lh: 1.25 });
      text(`pcr${i}`, r, X + 32, 628, 756, 36, { sz: 22 });
      rise([`pc${i}`, `pcb${i}`, `pcb${i}_i`, `pcl${i}`, `pcs${i}`], t0, 800, 30); fx(`pcr${i}`, 'fade', t0 + 700, 500);
    });
    // the bracket: down from each card, then the two halves meet in the middle
    line('jl', 530, 696, 530, 748, 1500, 'up', { dur: 300 });
    line('jr', 1390, 696, 1390, 748, 1500, 'up', { dur: 300 });
    line('jhl', 530, 748, 960, 748, 1800, 'left', { dur: 450 });
    line('jhr', 960, 748, 1390, 748, 1800, 'right', { dur: 450 });
    line('jc', 960, 748, 960, 796, 2250, 'up', { dur: 250 });
    add({ k: 'rect', name: 'idea', x: 120, y: 796, w: 1680, h: 164, r: 28, fill: INKG, sh: 'glow' });
    badge('ideab', 'lightbulb', 164, 842, 72, 'solid');
    label('ideal', 'THE IDEA', 264, 828, 600, { c: C.sky });
    text('ideat', 'One app for the whole outing; venues paid upfront for their hours.', 264, 860, 1500, 60, { f: 'semi', sz: 36, c: C.white, lh: 1.2 });
    rise(['idea', 'ideab', 'ideab_i'], 2450, 800, 50);
    rise(['ideal', 'ideat'], 2650, 750, 20);
  }

  // =====================================================================
  // 16 · WHO FIRST (rating table; scores count up; the target box draws around the top two rows; v6: gamers 14, re-sorted, no footer or sample tags)
  L.slide({
    hold: 8800,
    notes: notes(`To decide who comes first, we rated five segments from one to five on how often they go out, how much they spend, their group size and how easily we can reach them. College students and young professionals score highest, so friend groups of students and young professionals come first. Our first users are about 4,500 IIT Hyderabad students; we launch in Sangareddy and Patancheru, then Hyderabad, and office teams are not the focus. So how big is this first market?`, 'segmentation, targeting', ['about 4,500 IIT Hyderabad students']),
  });
  chrome();
  eyebrow('NOVEMBER 2026 · WHO FIRST');
  title(['Students and young professionals in', 'friend groups come first.'], { w: 1680 });
  {
    // v6: gamers' group size is 5 (score 14); rows sorted by score
    const segs = [['College students', [5, 3, 5, 5]], ['Young professionals', [4, 5, 4, 4]], ['Gamers and enthusiasts', [4, 3, 5, 2]], ['Families with young children', [3, 4, 3, 2]], ['Office teams', [2, 4, 4, 1]]];
    const cols = ['FREQUENCY', 'SPEND', 'GROUP SIZE', 'REACH'];
    const cx0 = 520, cw = 140, ry = (r) => 470 + r * 92;
    // the target box sits under the rows; it is drawn after the scores
    add({ k: 'rect', name: 'thl', x: 104, y: ry(0) + 4, w: 1092, h: 176, r: 24, fill: C.cyl, line: { c: C.cy, w: 2 }, sh: 'glow' });
    add({ k: 'rect', name: 'thlt', x: 1056, y: ry(0) - 12, w: 124, h: 30, r: 15, fill: CYG, t: 'TARGET', f: 'bold', sz: 15, ls: 0.12, c: C.white, align: 'c', va: 'm' });
    label('hseg', 'SEGMENT', 122, 420, 300);
    cols.forEach((c, j) => label(`hc${j}`, c, cx0 + j * cw, 420, cw, { align: 'c' }));
    label('hsc', 'SCORE', 1080, 420, 100, { align: 'c' });
    ['hseg', 'hc0', 'hc1', 'hc2', 'hc3', 'hsc'].forEach((n, i) => fx(n, 'fade', 250 + i * 60, 400));
    let tRows = 0;
    segs.forEach(([nm, v], r) => {
      const y = ry(r), tg = r < 2, t0 = 600 + r * 560;
      if (r > 1) { add({ k: 'line', name: `tl${r}`, x1: 120, y1: y, x2: 1180, y2: y, c: C.line, w: 1.5 }); fx(`tl${r}`, 'wipe', t0 - 100, 500, { dir: 'left' }); }
      text(`tn${r}`, nm, 122, y + 4, 380, 88, { f: tg ? 'semi' : 'body', sz: tg ? 25 : 23, c: tg ? C.ink : C.body, va: 'm', lh: 1.2 });
      fx(`tn${r}`, 'rise', t0, 550, { dy: 14 });
      v.forEach((val, j) => {
        for (let k = 0; k < 5; k++) {
          const n = `td${r}${j}${k}`;
          add({ k: 'oval', name: n, x: cx0 + j * cw + 19 + k * 21, y: y + 41, w: 14, h: 14, fill: k < val ? (tg ? C.cy : '9AA8B7') : C.line });
          fx(n, 'pop', t0 + 120 + j * 60 + k * 26, 300);
        }
      });
      const s = v.reduce((a, b) => a + b, 0), sz = tg ? 34 : 28;
      const c = L.counter(`ts${r}`, String(s), 1130, y + 4 + (88 - Math.round(sz * 1.22)) / 2, sz, { d: t0 + 430, dur: 280, align: 'c', c: tg ? C.cyt : C.body });
      tRows = c.end;
    });
    fx('thl', 'wipe', tRows + 150, 650, { dir: 'left' }); fx('thlt', 'pop', tRows + 700, 450);
    // the first users, launch area, not the focus
    const tP = tRows + 1100;
    add({ k: 'rect', name: 'tp', x: 1240, y: 410, w: 560, h: 560, r: 28, fill: C.surf });
    rise(['tp'], tP, 750, 0, 60);
    label('fu', 'FIRST USERS', 1276, 446, 480, { c: C.cyt });
    badge('fub', 'graduation-cap', 1276, 488, 64, 'solid');
    text('fut', [{ t: 'IIT Hyderabad students\n', f: 'semi', sz: 27, c: C.ink }, { t: 'about 4,500', sz: 21, c: C.body }], 1360, 482, 420, 80, { lh: 1.3 });
    fx('fu', 'fade', tP + 300, 400); ['fub', 'fub_i'].forEach((n) => fx(n, 'pop', tP + 400, 450)); fx('fut', 'rise', tP + 450, 600, { dy: 14 });
    label('la', 'LAUNCH AREA', 1276, 604, 480, { c: C.cyt });
    badge('la1', 'map-pin', 1276, 646, 56, 'tint');
    text('la1t', [{ t: 'Sangareddy and Patancheru\n', f: 'semi', sz: 24, c: C.ink }, { t: 'first', sz: 20, c: C.body }], 1350, 642, 430, 70, { lh: 1.3 });
    add({ k: 'line', name: 'lal', x1: 1304, y1: 710, x2: 1304, y2: 756, c: C.cy, w: 3, dash: 'dash' });
    badge('la2', 'map-pin', 1276, 762, 56, 'tint');
    text('la2t', [{ t: 'Hyderabad\n', f: 'semi', sz: 24, c: C.ink }, { t: 'then', sz: 20, c: C.body }], 1350, 758, 430, 70, { lh: 1.3 });
    fx('la', 'fade', tP + 800, 400); ['la1', 'la1_i'].forEach((n) => fx(n, 'pop', tP + 900, 450)); fx('la1t', 'fade', tP + 950, 450);
    fx('lal', 'wipe', tP + 1250, 400, { dir: 'up' }); ['la2', 'la2_i'].forEach((n) => fx(n, 'pop', tP + 1500, 450)); fx('la2t', 'fade', tP + 1550, 450);
    label('nf', 'NOT THE FOCUS', 1276, 866, 480);
    text('nft', 'Office teams', 1276, 898, 480, 40, { f: 'semi', sz: 24, c: C.body, va: 'm', lh: 1.2 });
    fx('nf', 'fade', tP + 1900, 400); fx('nft', 'fade', tP + 2000, 400);
  }

  // =====================================================================
  // 18 · MARKET SIZE (reference nested circles; inner first, then outward)
  L.slide({
    hold: 7000,
    notes: notes(`This first market is small, but it sits inside the very large industry we saw earlier. Built bottom-up, the Hyderabad market for ages 18 to 30 is about ₹1,200 crore: about 25 lakh people, six outings a year, ₹800 an outing. In year one, around IITH, we can reach about ₹21.6 lakh: the IITH students from the last slide, 30% adoption and four outings of ₹400 each. To win them, we must know exactly whom we are designing for.`, 'TAM, SAM, SOM', ['₹1,200 Cr (about 25 lakh people × 6 outings a year × ₹800)', '₹21.6 L (about 4,500 IITH students × 30% adoption × 4 outings × ₹400)']),
  });
  chrome();
  eyebrow('NOVEMBER 2026 · MARKET SIZE');
  title(['The first market is small, inside', 'a very large industry.']);
  {
    const cx = 470, bot = 990;
    // stacked outer → inner; animated inner → outer
    const circ = [['c0', 600, C.cyl, 'India', C.ink, 46], ['c1', 404, C.cyl2, '₹1,200 Cr', C.ink, 46], ['c2', 168, CYG, '₹21.6 L', C.white, 34]];
    const land = [];
    circ.forEach(([id, dd, f]) => add({ k: 'oval', name: id, x: cx - dd / 2, y: bot - dd, w: dd, h: dd, fill: f, sh: id === 'c2' ? 'glow' : undefined }));
    [2, 1, 0].forEach((i, k) => {
      const [id] = circ[i], t0 = 300 + k * 650;
      fx(id, 'scale', t0, 800, { from: i === 2 ? 0.4 : 0.6 });
      land[i] = t0 + 600;
    });
    circ.forEach(([id, dd, , v, tc, sz], i) => {
      const top = bot - dd, ly = i === 2 ? top + 54 : top + 40;
      add({ k: 'text', name: id + 'v', x: cx - 200, y: ly, w: 400, h: sz * 1.3, t: v, f: 'disp', sz, ls: -0.02, c: tc, align: 'c', va: 'm' });
      fx(id + 'v', 'fade', land[i], 500);
    });
    const rows = [[C.cyl, 'Indian indoor amusement', 'The industry range shown earlier', false],
      [C.cyl2, 'Hyderabad, ages 18–30', 'About 25 lakh people × 6 outings a year × ₹800', true],
      [C.cy, 'Year one, IITH and nearby', 'IITH students (slide 16) × 30% adoption × 4 outings × ₹400', true]];
    rows.forEach(([col, h, dd, sm], i) => {
      const y = 420 + i * 150, t0 = land[i];
      add({ k: 'oval', name: `mk${i}`, x: 900, y: y + 8, w: 24, h: 24, fill: col, line: i === 2 ? null : { c: C.cyl2, w: 2 } });
      maxLines(`mt${i}`, dd, 22, 'body', 850, 1);
      add({ k: 'text', name: `mt${i}`, x: 944, y, w: 860, h: 120, t: [{ t: h + '\n', f: 'semi', sz: 26, c: C.ink }, { t: dd, sz: 22, c: C.body }], f: 'body', sz: 22, lh: 1.36, pGap: 3 });
      fx(`mk${i}`, 'pop', t0, 450); fx(`mt${i}`, 'rise', t0 + 40, 700, { dy: 22 });
      if (sm) L.sample(`ms${i}`, 944 + Math.ceil(L.tw(h, 26, 'semi')) + 16, y + 4, t0 + 400);
    });
    add({ k: 'rect', name: 'proof', x: 900, y: 880, w: 900, h: 100, r: 22, fill: C.surf });
    add({ k: 'icon', name: 'proof_i', x: 926, y: 912, s: 36, icon: 'calculator', c: C.cyd, sw: 2.2 });
    text('proof_t', 'Built bottom-up: people × outings a year × spend per outing.', 984, 880, 790, 100, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.3 });
    rise(['proof', 'proof_i', 'proof_t'], land[0] + 500, 700, 20);
  }

  // =====================================================================
  // 19 · PERSONAS
  L.slide({
    hold: 8400,
    notes: notes(`To win them, we turned our research into three people. Arjun, 21, is a B.Tech student who organises the group's outings and wants plans everyone agrees on within a student budget. Sneha, 26, is a software engineer who wants to try something new at weekends without surprise crowds, and Ravi, 38, owns an independent game zone and wants to fill quiet weekdays without paying commission. Let us follow Arjun's group through an outing today.`, 'personas'),
  });
  chrome();
  eyebrow('NOVEMBER 2026 · PERSONAS');
  title(['Three people every design', 'decision is made for.']);
  {
    const P = [
      { ini: 'A', name: 'Arjun, 21', role: 'B.Tech student and the group’s organiser', fill: CYG, col: C.cyt,
        goals: ['Plan outings the whole group agrees on', 'Stay within a student budget'],
        fr: ['Nobody commits until someone books', 'Finds good places only by chance'],
        q: 'By the time everyone agrees, the evening is over.' },
      { ini: 'S', name: 'Sneha, 26', role: 'Software engineer who goes out on weekends', fill: CYG, col: C.cyt,
        goals: ['Make the most of the weekend', 'Try something new, not another movie'],
        fr: ['Crowds and waits found only on arrival', 'The trip takes longer than the game'],
        q: 'If I knew the crowd, I would just go.' },
      { ini: 'R', name: 'Ravi, 38', role: 'Owner of an independent game zone', fill: C.deep, col: C.deep,
        goals: ['Fill quiet weekday hours', 'Turn walk-ins into regulars'],
        fr: ['Booking apps that take commission', 'No data on who the customers are'],
        q: 'My weekends are full; my weekdays are empty.' },
    ];
    P.forEach((p, i) => {
      const x = 120 + i * 573, w = 534, t0 = 300 + i * 700;
      add({ k: 'rect', name: `pc${i}`, x, y: 404, w, h: 556, r: 28, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      add({ k: 'oval', name: `pa${i}`, x: x + 32, y: 436, w: 88, h: 88, fill: p.fill, sh: i < 2 ? 'glow' : undefined, t: p.ini, f: 'disp', sz: 40, c: C.white, align: 'c', va: 'm' });
      text(`pn${i}`, p.name, x + 140, 438, 370, 44, { f: 'semi', sz: 32, c: C.ink, lh: 1.2 });
      maxLines(`pr${i}`, p.role, 20, 'body', 366, 2);
      text(`pr${i}`, p.role, x + 140, 484, 370, 56, { sz: 20, lh: 1.32 });
      add({ k: 'rect', name: `pd${i}`, x: x + 32, y: 552, w: w - 64, h: 2, fill: C.line });
      rise([`pc${i}`], t0, 750, 30); fx(`pa${i}`, 'pop', t0 + 200, 500); rise([`pn${i}`, `pr${i}`], t0 + 300, 650, 18); fx(`pd${i}`, 'wipe', t0 + 400, 500, { dir: 'left' });
      label(`pgl${i}`, 'GOALS', x + 32, 568, 400, { c: p.col });
      p.goals.forEach((g, j) => {
        const y = 604 + j * 42;
        add({ k: 'icon', name: `pgi${i}${j}`, x: x + 32, y: y + 3, s: 24, icon: 'circle-check', c: i < 2 ? C.cy : C.deep, sw: 2.2 });
        maxLines(`pgt${i}${j}`, g, 21, 'body', 432, 1);
        text(`pgt${i}${j}`, g, x + 66, y, 440, 30, { sz: 21, c: C.ink, va: 'm', lh: 1.2 });
      });
      label(`pfl${i}`, 'FRUSTRATIONS', x + 32, 696, 400);
      p.fr.forEach((g, j) => {
        const y = 732 + j * 42;
        add({ k: 'icon', name: `pfi${i}${j}`, x: x + 32, y: y + 3, s: 24, icon: 'circle-x', c: C.mute, sw: 2.2 });
        maxLines(`pft${i}${j}`, g, 21, 'body', 432, 1);
        text(`pft${i}${j}`, g, x + 66, y, 440, 30, { sz: 21, c: C.ink, va: 'm', lh: 1.2 });
      });
      const g0 = t0 + 600;
      fx(`pgl${i}`, 'fade', g0, 400); [0, 1].forEach((j) => { fx(`pgi${i}${j}`, 'pop', g0 + 100 + j * 150, 400); fx(`pgt${i}${j}`, 'fade', g0 + 150 + j * 150, 400); });
      fx(`pfl${i}`, 'fade', g0 + 450, 400); [0, 1].forEach((j) => { fx(`pfi${i}${j}`, 'pop', g0 + 550 + j * 150, 400); fx(`pft${i}${j}`, 'fade', g0 + 600 + j * 150, 400); });
      add({ k: 'rect', name: `pq${i}`, x: x + 20, y: 822, w: w - 40, h: 118, r: 20, fill: C.surf });
      const qn = maxLines(`pqt${i}`, `“${p.q}”`, 22, 'semi', 404, 2);
      add({ k: 'icon', name: `pqi${i}`, x: x + 42, y: qn === 1 ? 867 : 851, s: 28, icon: 'quote', c: i < 2 ? C.cy : C.deep, sw: 2.2 });
      text(`pqt${i}`, `“${p.q}”`, x + 84, 836, 412, 90, { f: 'semi', sz: 22, c: C.ink, lh: 1.36, va: 'm' });
      fx(`pq${i}`, 'fade', g0 + 1000, 600); fx(`pqi${i}`, 'fade', g0 + 1050, 600); fx(`pqt${i}`, 'fade', g0 + 1100, 600);
    });
    source('pfoot', 'Composite personas built from our surveys and interviews.', 124, 978, 900, 3600);
  }

  // =====================================================================
  // 20 · THE OUTING TODAY (six-step row in the muted "pain" state; the emotion curve falls)
  L.slide({
    hold: 8600,
    notes: notes(`When Arjun's group tries to go out today, the outing loses people at every step. Good places stay hidden, nobody knows the crowd or the wait, time and budget do not line up, the group chat stalls, booking means phone calls and counter queues, and nothing is kept after the game. The feeling starts at "Let's go out!" and hits its lowest point at the group decision. In October, a student workshop helped us look for answers.`, 'as-is customer journey map'),
  });
  chrome();
  eyebrow('NOVEMBER 2026 · THE OUTING TODAY');
  title(['Today’s outing loses people', 'at every step.']);
  {
    const x0 = 290, gap = 268, cy = 474, d = 92;
    const pains = ['Good places nearby stay hidden', 'No idea of crowd or wait until arrival', 'Time, budget and travel don’t line up', 'The group chat stalls; nobody books', 'Phone calls, walk-in prices, counter queues', 'Nothing is kept after the game'];
    add({ k: 'rect', name: 'jr_b', x: x0, y: cy - 2, w: gap * 5, h: 4, r: 2, fill: C.line });
    fx('jr_b', 'fade', 200, 500);
    STEPS.forEach(([ic, h], i) => {
      const cx = x0 + i * gap, t0 = 350 + i * 330;
      add({ k: 'oval', name: `jn${i}`, x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: C.white, line: { c: C.faint, w: 3 } });
      add({ k: 'icon', name: `jni${i}`, x: cx - 21, y: cy - 21, s: 42, icon: ic, c: C.mute, sw: 2 });
      text(`sh${i}`, h, cx - 130, cy + 62, 260, 36, { f: 'semi', sz: 24, c: C.ink, align: 'c', lh: 1.2 });
      maxLines(`sp${i}`, pains[i], 20, 'body', 232, 3);
      text(`sp${i}`, pains[i], cx - 128, cy + 104, 256, 90, { sz: 20, align: 'c', lh: 1.36 });
      fx(`jn${i}`, 'pop', t0, 500); fx(`jni${i}`, 'pop', t0 + 60, 500);
      fx(`sh${i}`, 'rise', t0 + 120, 600, { dy: 16 }); fx(`sp${i}`, 'fade', t0 + 220, 500);
    });
    // emotion curve
    const top = 712, bot = 968;
    add({ k: 'rect', name: 'eb', x: 120, y: top - 22, w: 1680, h: bot - top + 40, r: 28, fill: C.surf });
    label('el', 'HOW IT FEELS', 156, top - 6, 300, { c: C.mute });
    text('ey1', 'Excited', 1644, top + 20, 120, 30, { f: 'semi', sz: 19, c: C.cyt, align: 'r', va: 'm', lh: 1.1 });
    text('ey2', 'Frustrated', 1644, bot - 30, 120, 30, { f: 'semi', sz: 19, c: C.mute, align: 'r', va: 'm', lh: 1.1 });
    add({ k: 'line', name: 'emid', x1: 156, y1: (top + bot) / 2 + 10, x2: 1764, y2: (top + bot) / 2 + 10, c: C.grey2, w: 2, dash: 'dash' });
    rise(['eb'], 2500, 700, 24); ['el', 'ey1', 'ey2', 'emid'].forEach((n) => fx(n, 'fade', 2800, 500));
    const pts = [[176, top + 50]].concat([0.36, 0.56, 0.72, 0.9, 0.86, 0.86].map((v, i) => [x0 + i * gap, top + 30 + v * (bot - top - 60)]));
    const ox = 160, oy = top - 10, W = 1640, Hh = bot - top + 20;
    const rp = pts.map(([x, y]) => [x - ox, y - oy]);
    let dd = `M${rp[0][0].toFixed(1)} ${rp[0][1].toFixed(1)}`;
    for (let i = 0; i < rp.length - 1; i++) {
      const p0 = rp[Math.max(0, i - 1)], p1 = rp[i], p2 = rp[i + 1], p3 = rp[Math.min(rp.length - 1, i + 2)];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      dd += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    add({ k: 'path', name: 'curve', x: ox, y: oy, w: W, h: Hh, geom: 'custom', vb: [W, Hh], paths: [{ d: dd, fill: false }], fill: null, line: { c: '9AA8B7', w: 5, round: true } });
    fx('curve', 'wipe', 3000, 2400, { dir: 'left' });
    pts.forEach(([x, y], i) => {
      add({ k: 'oval', name: `ep${i}`, x: x - 11, y: y - 11, w: 22, h: 22, fill: C.white, line: { c: i === 0 ? C.cy : '9AA8B7', w: 4 } });
      fx(`ep${i}`, 'pop', 3000 + (i / (pts.length - 1)) * 2300, 400);
    });
    text('es', 'Let’s go out!', 200, pts[0][1] - 18, 200, 36, { f: 'semi', sz: 19, c: C.cyt, va: 'm', lh: 1.1 });
    fx('es', 'fade', 3100, 400);
    const low = pts[4];
    const lw = L.tw('Lowest point', 19, 'semi'), lx = low[0] - (lw + 34) / 2;
    add({ k: 'icon', name: 'elow', x: lx, y: low[1] + 20, s: 26, icon: 'frown', c: C.mute, sw: 2 });
    text('elowt', 'Lowest point', lx + 34, low[1] + 18, lw + 20, 30, { f: 'semi', sz: 19, c: C.mute, va: 'm', lh: 1.1 });
    fx('elow', 'pop', 4700, 450); fx('elowt', 'fade', 4800, 450);
    fx('elow', 'pulse', 5300, 450, { by: 1.25, n: 1 });
  }

  // =====================================================================
  // 20 · IDEATION (v6: six named pillars)
  L.slide({
    hold: 8400,
    notes: notes(`At the E-Cell PlaySphere workshop in October 2026, students named 22 pain points, 12 from customers and 10 from venues, and three teams, GroupSync, Smart Map and Crews, proposed answers. The ideas we weighed, a booking app, a crowd map, a group planner and rewards, each solved only one step. So we combined them into one concept, first called ZoneX and now HANGOUT, on six pillars. One ingredient was still missing.`, 'ideation, probable solutions'),
  });
  chrome();
  eyebrow('OCTOBER 2026 · IDEATION');
  title(['A student workshop turned twenty-two', 'pain points into one concept.'], { w: 1680 });
  {
    const Y0 = 526;
    label('tal', 'WORKSHOP TEAMS', 122, 412, 480, { c: C.cyt });
    text('tas', 'E-Cell PlaySphere, October 2026\n22 pain points (12 customer, 10 venue)', 122, 442, 480, 60, { sz: 19, c: C.mute, lh: 1.32 });
    fx('tal', 'fade', 250, 400); fx('tas', 'fade', 350, 400);
    [['users', 'GroupSync'], ['map', 'Smart Map'], ['users-round', 'Crews']].forEach(([ic, n], i) => {
      const y = Y0 + i * 124;
      add({ k: 'rect', name: `tc${i}`, x: 120, y, w: 460, h: 106, r: 24, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(`tb${i}`, ic, 144, y + 23, 60, 'tint');
      text(`tn${i}`, n, 224, y, 340, 106, { f: 'semi', sz: 29, c: C.ink, va: 'm', lh: 1.2 });
      rise([`tc${i}`, `tb${i}`, `tb${i}_i`, `tn${i}`], 500 + i * 220, 650, 24);
    });
    add({ k: 'icon', name: 'ar1', x: 602, y: Y0 + 150, s: 56, icon: 'chevron-right', c: C.cy, sw: 2.4 });
    fx('ar1', 'fade', 1300, 400);
    label('ibl', 'IDEAS WEIGHED', 682, 412, 520, { c: C.cyt });
    text('ibs', 'Each solved only one step', 682, 442, 520, 30, { sz: 19, c: C.mute, va: 'm', lh: 1.1 });
    fx('ibl', 'fade', 1400, 400); fx('ibs', 'fade', 1500, 400);
    [['store', 'A listing and booking app', 'Book'], ['activity', 'A live crowd map', 'Check live'], ['users', 'A group planner with split pay', 'Decide'], ['trophy', 'Rewards for real outings', 'Earn']].forEach(([ic, t, s], i) => {
      const y = Y0 + i * 94;
      add({ k: 'rect', name: `ic${i}`, x: 680, y, w: 520, h: 80, r: 40, fill: C.surf });
      add({ k: 'icon', name: `ii${i}`, x: 708, y: y + 24, s: 32, icon: ic, c: C.mute, sw: 2 });
      text(`it${i}`, t, 756, y, 322, 80, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.2 });
      add({ k: 'rect', name: `ig${i}`, x: 1072, y: y + 22, w: 112, h: 36, r: 18, fill: C.white, line: { c: C.line, w: 1.5 }, t: s, f: 'semi', sz: 16, c: C.mute, align: 'c', va: 'm' });
      rise([`ic${i}`, `ii${i}`, `it${i}`], 1650 + i * 220, 600, 0, -40); fx(`ig${i}`, 'fade', 1750 + i * 220, 400);
    });
    // the funnel narrows into one concept
    add({ k: 'path', name: 'fun', x: 1218, y: Y0, w: 92, h: 362, geom: 'custom', vb: [92, 362], paths: [{ d: 'M0 0 L92 24 L92 136 L0 362 Z' }], fill: { lin: 0, stops: [[0, 'E6F8FD'], [1, 'C9EFFB']] }, line: null });
    fx('fun', 'wipe', 2700, 700, { dir: 'left' });
    label('ocl', 'ONE CONCEPT', 1322, 412, 480, { c: C.cyt });
    fx('ocl', 'fade', 3200, 400);
    add({ k: 'rect', name: 'nm', x: 1320, y: Y0, w: 480, h: 160, r: 28, fill: INKG, sh: 'card' });
    text('nm0', [{ t: 'WORKING NAME\n', f: 'bold', sz: 15, ls: 0.14, c: C.faint }, { t: 'ZoneX', f: 'semi', sz: 34, c: '9AA8B7' }], 1352, Y0 + 30, 180, 100, { lh: 1.3 });
    add({ k: 'icon', name: 'nma', x: 1528, y: Y0 + 62, s: 36, icon: 'arrow-right', c: C.sky, sw: 2.4 });
    text('nm1', [{ t: 'NOW\n', f: 'bold', sz: 15, ls: 0.14, c: C.sky }, { t: 'hangout', f: 'disp', sz: 48, c: C.white, ls: -0.03 }, { t: '.', f: 'disp', sz: 48, c: C.cy }], 1584, Y0 + 24, 210, 110, { lh: 1.2 });
    fx('nm', 'pop', 3300, 600); fx('nm0', 'fade', 3500, 400); fx('nma', 'fade', 3900, 400); fx('nm1', 'rise', 3950, 700, { dy: 0, dx: -56 });
    label('pll', 'SIX PILLARS', 1322, 716, 300, { c: C.cyt });
    fx('pll', 'fade', 4300, 400);
    ['Crowd Energy', 'Memories', 'Group Planner', 'XP', 'Rewards', 'Community'].forEach((p, i) => { // v6: all six pillars named
      const x = 1320 + (i % 3) * 164, y = 758 + Math.floor(i / 3) * 90;
      if (p) add({ k: 'rect', name: `pl${i}`, x, y, w: 152, h: 76, r: 18, fill: C.cyl, line: { c: C.cyl2, w: 2 }, t: p, f: 'semi', sz: 19, c: C.cyt, align: 'c', va: 'm' });
      else add({ k: 'rect', name: `pl${i}`, x, y, w: 152, h: 76, r: 18, fill: C.white, line: { c: C.faint, w: 1.5, dash: 'dash' }, t: 'Name to come', f: 'semi', sz: 16, c: C.mute, align: 'c', va: 'm' });
      fx(`pl${i}`, 'flip', 4500 + i * 140, 450);
    });
  }

  // =====================================================================
  // 22 · THE INSIGHT (three loops: movies close, venues break, HANGOUT closes)
  L.slide({
    hold: 9000,
    notes: notes(`That missing ingredient is the X factor that brings people back: movies have a natural loop, because a new film gives a reason to go again. Activity venues offer the same games, so people go once and have no reason to return; recharge cards were their workaround. HANGOUT closes the loop with missions, levels and Adrenals, and in Survey 2, 93% chose at least one game element, led by points usable for discounts. Here is how the concept answers each step.`, 'key insight, rationale for gamification, early evidence for H5 and H9'),
  });
  chrome();
  eyebrow('OCTOBER–NOVEMBER 2026 · THE INSIGHT');
  title(['Booking apps miss the X factor', 'that brings people back.']);
  {
    const cy = 576, R = 80;
    const loop = (id, cx, nodes, col, d0, o = {}) => {
      const n = nodes.length, angs = n === 3 ? [-90, 30, 150] : [-90, 0, 90, 180], trim = 16;
      const P = (a, r = R) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
      const ox = cx - R - 20, oy = cy - R - 20, vb = [2 * R + 40, 2 * R + 40];
      const loc = ([x, y]) => `${(x - ox).toFixed(1)} ${(y - oy).toFixed(1)}`;
      const seg = (i) => { const a0 = angs[i] + trim; let a1 = angs[(i + 1) % n] - trim; if (a1 <= a0) a1 += 360; return [a0, a1]; };
      const arcD = ([a0, a1]) => `M${loc(P(a0))} A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${loc(P(a1))} `;
      const headD = (a1) => {
        const [x, y] = P(a1), t = ((a1 + 90) * Math.PI) / 180;
        const tip = [x + 9 * Math.cos(t), y + 9 * Math.sin(t)], nn = [Math.cos(t + Math.PI / 2), Math.sin(t + Math.PI / 2)];
        const b1 = [x - 6 * Math.cos(t) + 8 * nn[0], y - 6 * Math.sin(t) + 8 * nn[1]], b2 = [x - 6 * Math.cos(t) - 8 * nn[0], y - 6 * Math.sin(t) - 8 * nn[1]];
        return `M${loc(tip)} L${loc(b1)} L${loc(b2)} Z `;
      };
      add({ k: 'oval', name: `${id}rg`, x: cx - R, y: cy - R, w: 2 * R, h: 2 * R, fill: null, line: { c: C.line, w: 3 } });
      fx(`${id}rg`, 'fade', d0, 400);
      if (o.glow) { add({ k: 'oval', name: `${id}gl`, x: cx - R, y: cy - R, w: 2 * R, h: 2 * R, fill: null, line: { c: C.cy, w: 5 }, sh: 'glow' }); }
      const keep = [...Array(n).keys()].filter((i) => i !== o.breakAt);
      add({ k: 'path', name: `${id}ar`, x: ox, y: oy, w: vb[0], h: vb[1], geom: 'custom', vb, paths: [{ d: keep.map((i) => arcD(seg(i))).join(''), fill: false }], fill: null, line: { c: col, w: 5, round: true } });
      add({ k: 'path', name: `${id}hd`, x: ox, y: oy, w: vb[0], h: vb[1], geom: 'custom', vb, paths: [{ d: keep.map((i) => headD(seg(i)[1])).join('') }], fill: col, line: null });
      fx(`${id}ar`, 'wheel', d0 + 100, 1100); fx(`${id}hd`, 'wheel', d0 + 100, 1100);
      if (o.breakAt !== undefined) {
        const s = seg(o.breakAt);
        add({ k: 'path', name: `${id}bk`, x: ox, y: oy, w: vb[0], h: vb[1], geom: 'custom', vb, paths: [{ d: arcD(s), fill: false }], fill: null, line: { c: col, w: 5, round: true } });
        fx(`${id}bk`, 'wheel', d0 + 100, 1100); fx(`${id}bk`, 'out', d0 + 1350, 450);
        const [bx, by] = P((s[0] + s[1]) / 2);
        add({ k: 'oval', name: `${id}bx`, x: bx - 17, y: by - 17, w: 34, h: 34, fill: C.white, line: { c: C.grey, w: 2 } });
        add({ k: 'icon', name: `${id}bxi`, x: bx - 10, y: by - 10, s: 20, icon: 'x', c: C.mute, sw: 2.6 });
        fx(`${id}bx`, 'pop', d0 + 1550, 400); fx(`${id}bxi`, 'pop', d0 + 1600, 400); fx(`${id}bx`, 'shake', d0 + 1950, 500); fx(`${id}bxi`, 'shake', d0 + 1950, 500);
      }
      nodes.forEach((t, i) => {
        const a = angs[i], [x, y] = P(a), tn = d0 + 100 + ((((a + 90) % 360) + 360) % 360) / 360 * 1100;
        add({ k: 'oval', name: `${id}n${i}`, x: x - 9, y: y - 9, w: 18, h: 18, fill: col, line: { c: C.white, w: 3 } });
        fx(`${id}n${i}`, 'pop', tn, 350);
        const box = a === -90 ? { x: cx - 170, y: cy - R - 50, w: 340, h: 36, align: 'c', va: 'b' }
          : a === 90 ? { x: cx - 170, y: cy + R + 14, w: 340, h: 36, align: 'c', va: 't' }
            : a === 0 ? { x: cx + R + 16, y: cy - 30, w: 172, h: 60, align: 'l', va: 'm' }
              : a === 180 ? { x: cx - R - 16 - 172, y: cy - 30, w: 172, h: 60, align: 'r', va: 'm' }
                : a === 30 ? { x: x + 16, y: y + 6, w: 190, h: 56, align: 'l', va: 't' } : { x: x - 16 - 190, y: y + 6, w: 190, h: 56, align: 'r', va: 't' };
        maxLines(`${id}t${i}`, t, 20, 'semi', box.w - 6, box.h > 40 ? 2 : 1);
        text(`${id}t${i}`, t, box.x, box.y, box.w, box.h, { f: 'semi', sz: 20, c: o.muted ? C.body : C.ink, align: box.align, va: box.va, lh: 1.2 });
        fx(`${id}t${i}`, 'fade', tn + 80, 400);
      });
    };
    const cols = [390, 960, 1530];
    [['MOVIES', C.cyt], ['ACTIVITY VENUES TODAY', C.mute], ['WITH HANGOUT', C.cyt]].forEach(([t, c], i) => {
      label(`lh${i}`, t, cols[i] - 270, 400, 540, { c, align: 'c' });
      fx(`lh${i}`, 'fade', 250 + i * 1500, 400);
    });
    // movies: closed, spins once
    badge('mvh', 'clapperboard', cols[0] - 34, cy - 34, 68, 'tint');
    fx('mvh', 'pop', 400, 450); fx('mvh_i', 'pop', 450, 450);
    loop('mv', cols[0], ['New film', 'Go', 'Come back'], C.cy, 400);
    fx('mvar', 'spin', 1700, 1000, { n: 1 }); fx('mvhd', 'spin', 1700, 1000, { n: 1 });
    // activity venues today: the loop breaks
    badge('vnh', 'store', cols[1] - 34, cy - 34, 68, 'grey');
    fx('vnh', 'pop', 1900, 450); fx('vnh_i', 'pop', 1950, 450);
    loop('vn', cols[1], ['Same games', 'Go once', 'No reason to return'], C.mute, 1900, { breakAt: 2, muted: true });
    text('vnote', 'Recharge cards were the venues’ workaround.', cols[1] - 270, 690, 540, 30, { sz: 19, c: C.mute, align: 'c', va: 'm', lh: 1.2 });
    fx('vnote', 'fade', 4000, 500);
    // with HANGOUT: closes with a glow
    add({ k: 'text', name: 'hgh', x: cols[2] - 70, y: cy - 24, w: 140, h: 48, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 30, ls: -0.03, c: C.ink, align: 'c', va: 'm' });
    fx('hgh', 'scale', 3400, 600, { from: 0.85 });
    loop('hg', cols[2], ['Missions, levels, Adrenals', 'Go with friends', 'Scores and memories saved', 'Come back'], C.cy, 3400, { glow: true });
    fx('hggl', 'fade', 4600, 700);
    // what people said would make outings more fun
    add({ k: 'rect', name: 'strip', x: 120, y: 732, w: 1680, h: 258, r: 28, fill: C.surf });
    rise(['strip'], 4800, 700, 30);
    label('stl', 'WHAT PEOPLE SAID WOULD MAKE OUTINGS MORE FUN', 156, 754, 1000, { c: C.cyt });
    fx('stl', 'fade', 5300, 400);
    const bars = [['Points usable for discounts', 65], ['Friends’ leaderboard', 44], ['Challenges between friend groups', 44], ['Badges for new places', 41], ['Team-vs-team matches', 32]];
    const BX = 560, BW = 560;
    bars.forEach(([t, v], i) => {
      const y = 796 + i * 38, t0 = 5400 + i * 150;
      text(`bt${i}`, t, 156, y, 390, 30, { f: i === 0 ? 'semi' : 'body', sz: 19, c: C.ink, va: 'm', lh: 1.1 });
      add({ k: 'rect', name: `bk${i}`, x: BX, y: y + 9, w: BW, h: 12, r: 6, fill: C.white });
      add({ k: 'rect', name: `bf${i}`, x: BX, y: y + 9, w: BW * v / 100, h: 12, r: 6, fill: i === 0 ? CYG : C.cy });
      text(`bv${i}`, `${v}%`, BX + BW * v / 100 + 12, y, 80, 30, { f: 'semi', sz: 19, c: C.ink, va: 'm', lh: 1.1 });
      fx(`bt${i}`, 'fade', t0, 400); fx(`bk${i}`, 'fade', t0, 400); fx(`bf${i}`, 'wipe', t0 + 100, 600 * v / 65, { dir: 'left' }); fx(`bv${i}`, 'fade', t0 + 100 + 600 * v / 65, 300);
    });
    add({ k: 'line', name: 'sdv', x1: 1250, y1: 770, x2: 1250, y2: 954, c: C.line, w: 2 });
    fx('sdv', 'fade', 5600, 400);
    const g = L.counter('g93', '93%', 1300, 772, 96, { d: 6300, dur: 1100, panel: 'strip', bg: C.surf, c: C.cyt });
    text('g93t', 'chose at least one game element', 1302, 896, 470, 32, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.2 });
    source('g93s', 'Survey 2, n = 217', 1302, 934, 470, g.end - 300);
    fx('g93t', 'fade', g.end - 500, 450);
  }

  // =====================================================================
  // 23 · THE SOLUTION (reference "One app for the whole outing" step diagram)
  L.slide({
    hold: 7400,
    notes: notes(`Here is the concept, step by step. You discover activities near you, check the live crowd and wait, plan around your time and budget, then invite, vote and split with friends; you book below the walk-in price with a QR pass and the priority line, and finally earn Adrenals, levels and saved memories. HANGOUT covers the outing from the idea to the memory. But will people actually download one more app?`, 'solution concept, to-be journey'),
  });
  chrome();
  eyebrow('NOVEMBER 2026 · THE SOLUTION');
  title(['HANGOUT answers each step', 'of the outing in one app.']);
  {
    const dsc = ['Activities near you', 'Crowd level and wait', 'Fits time and budget', 'Invite, vote, split', 'Below walk-in price, QR pass, priority line', 'Adrenals, levels, saved memories'];
    const x0 = 250, gap = 284, cy = 560, d = 112, wipe = 2100, tAt = (i) => 350 + (i / 5) * wipe;
    add({ k: 'rect', name: 'sr_b', x: x0, y: cy - 2, w: gap * 5, h: 4, r: 2, fill: C.line });
    add({ k: 'rect', name: 'sr_p', x: x0, y: cy - 2, w: gap * 5, h: 4, r: 2, fill: C.cy });
    fx('sr_b', 'fade', 150, 400); fx('sr_p', 'wipe', 350, wipe, { dir: 'left' });
    STEPS.forEach(([ic, h], i) => {
      const cx = x0 + i * gap, t0 = tAt(i);
      // muted state first, then the active state as the line passes
      add({ k: 'oval', name: `sm${i}`, x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: C.white, line: { c: C.line, w: 3 } });
      add({ k: 'icon', name: `smi${i}`, x: cx - 25, y: cy - 25, s: 50, icon: ic, c: C.faint, sw: 2 });
      add({ k: 'oval', name: `sa${i}`, x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: C.white, line: { c: C.cy, w: 3 }, sh: 'soft' });
      add({ k: 'icon', name: `sai${i}`, x: cx - 25, y: cy - 25, s: 50, icon: ic, c: C.cyd, sw: 2 });
      text(`num${i}`, String(i + 1).padStart(2, '0'), cx - 60, cy - 112, 120, 30, { f: 'bold', sz: 19, ls: 0.12, c: C.cyt, align: 'c' });
      text(`sh${i}`, h, cx - 140, cy + 82, 280, 40, { f: 'semi', sz: 28, c: C.ink, align: 'c', lh: 1.2 });
      maxLines(`sd${i}`, dsc[i], 21, 'body', 252, 2);
      text(`sd${i}`, dsc[i], cx - 130, cy + 126, 260, 70, { sz: 21, align: 'c', lh: 1.4 });
      fx(`sm${i}`, 'fade', 150, 400); fx(`smi${i}`, 'fade', 150, 400); fx(`sh${i}`, 'fade', 200, 400);
      fx(`sa${i}`, 'pop', t0, 500); fx(`sai${i}`, 'pop', t0 + 50, 500);
      fx(`num${i}`, 'fade', t0 + 80, 400); fx(`sd${i}`, 'rise', t0 + 150, 600, { dy: 18 });
    });
    add({ k: 'rect', name: 'ins', x: 120, y: 840, w: 1680, h: 120, r: 28, fill: INKG, sh: 'card' });
    badge('insb', 'sparkles', 156, 868, 64, 'solid');
    label('insl', 'WHAT IS NEW', 248, 860, 600, { c: C.sky });
    text('inst', 'HANGOUT covers the outing from the idea to the memory.', 248, 890, 1500, 48, { f: 'semi', sz: 32, c: C.white, lh: 1.2 });
    rise(['ins', 'insb', 'insb_i'], tAt(5) + 700, 750, 50); rise(['insl', 'inst'], tAt(5) + 900, 700, 18);
  }

  // =====================================================================
  // 24 · ONE MORE APP? (donut; each reason joins its promise)
  L.slide({
    hold: 7800,
    notes: notes(`Only if it offers something extra: in Survey 2, 58% said exactly that, 27% said yes and 15% said they already have too many apps. The extras they want are HANGOUT's promises: a lower price, chosen by 75%, matches ₹200 against ₹250 walking in; rewards match Adrenals; seeing the wait matches the crowd level; and planning in one place matches invite, vote, split. Only 5% said their current way is fine. Next, the full promise to friend groups.`, 'customer gains evidence, problem–solution fit'),
  });
  chrome();
  eyebrow('JULY–DECEMBER 2026 · SURVEY 2');
  title(['People will add one more app only for something extra,', 'and the extras they want are HANGOUT’s promises.'], { w: 1680, sz: 60 });
  {
    label('dl', 'WOULD YOU DOWNLOAD ONE MORE APP FOR OUTINGS?', 122, 400, 620, { c: C.cyt });
    fx('dl', 'fade', 250, 400);
    const cx = 330, cy = 640, R = 140;
    const segs = [[58, C.cy, 'Only if it gives me something extra'], [27, C.sky, 'Yes'], [15, C.grey2, 'No, too many apps']];
    let a = 0;
    segs.forEach(([v, col], i) => {
      const a0 = a + 0.6, a1 = a + v * 3.6 - 0.6;
      a += v * 3.6;
      add({ k: 'rect', name: `dn${i}`, x: cx - R, y: cy - R, w: 2 * R, h: 2 * R, geom: 'blockArc', adj: { adj1: ang(a0), adj2: ang(a1), adj3: 16000 }, fill: col, donut: { a0, a1, t: 0.16 } });
      fx(`dn${i}`, 'wheel', 400, 1300);
    });
    const dc = L.counter('dc', '58%', cx, cy - 46, 64, { d: 500, dur: 1100, align: 'c', c: C.ink });
    text('dct', 'only for an extra', cx - 110, cy + 32, 220, 30, { sz: 17, c: C.mute, align: 'c', va: 'm', lh: 1.1 });
    fx('dct', 'fade', dc.end - 300, 400);
    segs.forEach(([v, col, t], i) => {
      const y = 812 + i * 42;
      add({ k: 'oval', name: `dg${i}`, x: 122, y: y + 9, w: 16, h: 16, fill: col, line: i === 2 ? { c: C.grey, w: 1.5 } : null });
      text(`dgt${i}`, [{ t: `${v}%  `, f: 'semi', c: C.ink }, { t, c: C.body }], 150, y, 560, 34, { sz: 21, va: 'm', lh: 1.1 });
      fx(`dg${i}`, 'pop', 1500 + i * 150, 350); fx(`dgt${i}`, 'fade', 1550 + i * 150, 400);
    });
    // what would make you use it → HANGOUT's promises
    label('ul', 'WHAT WOULD MAKE YOU USE IT', 782, 400, 600, { c: C.cyt });
    label('pl', 'HANGOUT’S PROMISE', 1452, 400, 348, { c: C.cyt });
    fx('ul', 'fade', 1800, 400); fx('pl', 'fade', 1900, 400);
    const rows = [['Lower price', 75, 'indian-rupee', '₹200 vs ₹250 walk-in'], ['Rewards for every visit', 56, 'flask-round', 'Adrenals'], ['See the waiting time before going', 51, 'activity', 'Crowd level before leaving'], ['Plan with friends in one place', 44, 'users', 'Invite, vote, split']];
    const TX = 782, TW = 520;
    rows.forEach(([t, v, ic, p], i) => {
      const y = 448 + i * 110, t0 = 2000 + i * 520;
      text(`ut${i}`, t, TX, y, 600, 34, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.1 });
      add({ k: 'rect', name: `uk${i}`, x: TX, y: y + 48, w: TW, h: 16, r: 8, fill: C.surf });
      add({ k: 'rect', name: `uf${i}`, x: TX, y: y + 48, w: TW * v / 100, h: 16, r: 8, fill: i === 0 ? CYG : C.cy });
      text(`uv${i}`, `${v}%`, TX + TW + 14, y + 38, 80, 36, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.1 });
      line(`uc${i}`, TX + TW + 96, y + 56, 1452, y + 56, t0 + 650, 'left', { dur: 260, w: 2 });
      add({ k: 'rect', name: `um${i}`, x: 1452, y: y + 28, w: 348, h: 56, r: 28, fill: C.white, line: { c: C.line, w: 1.5 } });
      add({ k: 'rect', name: `ua${i}`, x: 1452, y: y + 28, w: 348, h: 56, r: 28, fill: C.cyl, line: { c: C.cy, w: 2 } });
      add({ k: 'icon', name: `uai${i}`, x: 1476, y: y + 44, s: 24, icon: ic, c: C.cyd, sw: 2.2 });
      text(`uat${i}`, p, 1512, y + 28, 280, 56, { f: 'semi', sz: 20, c: C.cyt, va: 'm', lh: 1.1 });
      fx(`ut${i}`, 'fade', t0, 400); fx(`uk${i}`, 'fade', t0, 400); fx(`uf${i}`, 'wipe', t0 + 100, 650, { dir: 'left' }); fx(`uv${i}`, 'fade', t0 + 600, 300);
      fx(`um${i}`, 'fade', 2100, 400);
      fx(`ua${i}`, 'fade', t0 + 900, 400); fx(`uai${i}`, 'pop', t0 + 950, 400); fx(`uat${i}`, 'fade', t0 + 950, 400);
    });
    text('uq', 'Only 5% said their current way is fine.', TX, 900, 1000, 36, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.1 });
    fx('uq', 'fade', 4500, 500);
    source('usrc', 'Source: Survey 2, n = 217', TX + 2, 942, 600, 4600);
  }

  // =====================================================================
  // 25 + 26 · the square-and-circle canvas (circle first, segment by segment; then the square; then the matching lines)
  const canvas = (o) => {
    const SX = 120, SY = 440, SS = 560, STRIP = 210, MID = SY + SS / 2;
    const cx = 1520, cy = 720, R = 280;
    const dark = o.dark, acc = dark ? C.deep : C.cy, accT = dark ? C.deep : C.cyt;
    const sFill = dark ? C.deep : C.cyl, sText = dark ? C.white : C.ink, sLab = dark ? C.sky : C.cyt, sMark = dark ? C.sky : C.cy;
    label('ch_s', 'WHAT HANGOUT OFFERS', SX + 2, 400, SS, { c: accT });
    label('ch_c', o.who, cx - R, 400, 2 * R, { c: accT, align: 'c' });
    fx('ch_c', 'fade', 200, 400);
    // circle sectors: gains (top-left), pains (bottom-left), jobs (right wedge)
    const sec = [['gn', 270, 390], ['pn', 150, 270], ['jb', 30, 150]];
    sec.forEach(([id, a0, a1], i) => {
      add({ k: 'rect', name: `cs_${id}`, x: cx - R, y: cy - R, w: 2 * R, h: 2 * R, geom: 'blockArc', adj: { adj1: ang(a0), adj2: ang(a1), adj3: 50000 }, fill: sFill, donut: { a0, a1, t: 0.5 } });
      fx(`cs_${id}`, 'fade', 300 + i * 650, 550);
    });
    const P = (a) => [cx + R * Math.sin((a * Math.PI) / 180), cy - R * Math.cos((a * Math.PI) / 180)];
    [270, 30, 150].forEach((a, i) => {
      const [x, y] = P(a);
      add({ k: 'line', name: `cb${i}`, x1: cx, y1: cy, x2: x, y2: y, c: C.white, w: 5 });
      fx(`cb${i}`, 'fade', 300 + i * 650, 550);
    });
    const rowsIn = (id, items, x, y0, w, sz, mark, col, d0, step = 38) => {
      let y = y0;
      const ys = [];
      items.forEach((t, i) => {
        const n = nLines(t, sz, 'body', w), lh = Math.round(sz * 1.25), h = n > 1 ? n * lh + 8 : 34;
        add({ k: 'oval', name: `${id}m${i}`, x, y: y + 12, w: 10, h: 10, fill: mark });
        text(`${id}t${i}`, t, x + 18, n > 1 ? y + 6 : y, w + 6, h, { sz, c: col, lh: 1.25, va: n > 1 ? 't' : 'm' });
        fx(`${id}m${i}`, 'pop', d0 + i * 140, 350); fx(`${id}t${i}`, 'fade', d0 + 40 + i * 140, 400);
        ys.push(y + 17);
        y += n > 1 ? n * lh + 18 : step;
      });
      return ys;
    };
    // gains
    label('cl_gn', 'GAINS', cx - 140, cy - 216, 200, { c: sLab });
    fx('cl_gn', 'fade', 500, 400);
    rowsIn('cg', o.gains, cx - 210, cy - 170, 278, 18, sMark, sText, 650, 36);
    // pains (rows line up with the pain relievers)
    label('cl_pn', 'PAINS', cx - 128, cy + 208, 200, { c: sLab });
    fx('cl_pn', 'fade', 1150, 400);
    const painY = rowsIn('cp', o.pains, cx - 194, cy + 44, 230, 18, sMark, sText, 1300, 36);
    // jobs
    label('cl_jb', o.jobsLabel, cx + 70, cy - 110, 200, { c: sLab });
    fx('cl_jb', 'fade', 1800, 400);
    rowsIn('cj', o.jobs, cx + 66, cy - 66, 188, 17, sMark, sText, 1950, 34);
    // the square
    const tS = 2700;
    add({ k: 'rect', name: 'sq', x: SX, y: SY, w: SS, h: SS, r: 28, fill: C.white, line: { c: dark ? C.deep : C.cy, w: 2 }, sh: 'soft' });
    rise(['sq'], tS, 750, 30);
    fx('ch_s', 'fade', tS, 400);
    line('sqv', SX + STRIP, SY + 24, SX + STRIP, SY + SS - 24, tS + 400, 'up', { dur: 450, c: C.line, w: 2 });
    line('sqh', SX + STRIP + 20, MID, SX + SS - 24, MID, tS + 600, 'left', { dur: 400, c: C.line, w: 2 });
    text('sl_pr', 'PRODUCTS\nAND SERVICES', SX + 24, SY + 24, STRIP - 40, 56, { f: 'bold', sz: 17, ls: 0.14, c: accT, lh: 1.3 });
    label('sl_gc', 'GAIN CREATORS', SX + STRIP + 22, SY + 24, 320, { c: accT });
    label('sl_pr2', 'PAIN RELIEVERS', SX + STRIP + 22, MID + 10, 320, { c: accT });
    ['sl_pr', 'sl_gc', 'sl_pr2'].forEach((n, i) => fx(n, 'fade', tS + 700 + i * 120, 400));
    o.products(SX + 24, SY + 104, STRIP - 40, tS + 900);
    rowsIn('sg', o.creators, SX + STRIP + 22, SY + 64, 286, 18, acc, C.ink, tS + 1200, 36);
    // relievers on the same rows as the pains they answer
    o.relievers.forEach((t, i) => {
      const y = painY[i] - 17;
      add({ k: 'oval', name: `srm${i}`, x: SX + STRIP + 22, y: y + 12, w: 10, h: 10, fill: acc });
      const nr = nLines(t, 18, 'body', 286); // v6: a reliever may run to a second line (slide 24, the last row)
      if (nr > 1 && i < o.relievers.length - 1) L.warn.push(`slide ${L.SI}: reliever ${i} wraps`);
      if (nr > 1) text(`srt${i}`, t, SX + STRIP + 40, y + 6, 292, nr * 23 + 8, { sz: 18, c: C.ink, va: 't', lh: 1.25 });
      else text(`srt${i}`, t, SX + STRIP + 40, y, 292, 34, { sz: 18, c: C.ink, va: 'm', lh: 1.2 });
      fx(`srm${i}`, 'pop', tS + 1800 + i * 140, 350); fx(`srt${i}`, 'fade', tS + 1840 + i * 140, 400);
    });
    // matching lines: each pain reliever to its pain
    const tL = tS + 2600;
    painY.forEach((y, i) => {
      add({ k: 'oval', name: `mla${i}`, x: SX + SS - 6, y: y - 6, w: 12, h: 12, fill: acc });
      add({ k: 'line', name: `mll${i}`, x1: SX + SS + 6, y1: y, x2: cx - 204, y2: y, c: acc, w: 2.5, dash: 'dash' });
      fx(`mla${i}`, 'pop', tL + i * 350, 300); fx(`mll${i}`, 'wipe', tL + 60 + i * 350, 450, { dir: 'left' });
    });
    return tL + 4 * 350 + 600;
  };

  // 25 · THE PROMISE TO CUSTOMERS
  L.slide({
    hold: 8800,
    notes: notes(`Putting it together, every major pain of friend groups now has a matching answer. Their jobs are to plan an outing with friends, try something new nearby, stay in budget and make memories. One app for every venue relieves hidden places, the crowd level relieves queues, invite, vote, split relieves slow group decisions, and the below-walk-in price, with Adrenals that discount the next outing, relieves outings that cost too much, while Adrenals, levels and saved memories create the gains. Venues need their own promise.`, 'value proposition canvas (customer)'),
  });
  chrome();
  eyebrow('NOVEMBER 2026 · THE PROMISE TO CUSTOMERS');
  title(['For friend groups, every major pain', 'now has a matching answer.'], { w: 1680 });
  canvas({
    who: 'FRIEND GROUPS', jobsLabel: 'CUSTOMER JOBS',
    gains: ['Know the crowd before leaving', 'Easy split', 'Save money', 'Scores to show off'],
    pains: ['Hidden places', 'Queues', 'Slow group decisions', 'Outings cost too much'],
    jobs: ['Plan an outing with friends', 'Try something new nearby', 'Stay in budget', 'Make memories'],
    creators: ['Adrenals for the ride and food', 'Mission-based levels and skill leaderboards', 'Saved scores and memories', 'Two looks in one app'],
    relievers: ['One app for every venue', 'Crowd level before leaving', 'Invite, vote, split', 'Below-walk-in price + Adrenals that discount the next outing'],
    products: (x, y, w, d) => {
      badge('pp0', 'smartphone', x, y, 44, 'solid');
      text('pp0t', 'The HANGOUT app', x, y + 52, w + 10, 32, { f: 'semi', sz: 17, c: C.ink, va: 'm', lh: 1.15 });
      ['pp0', 'pp0_i'].forEach((n) => fx(n, 'pop', d, 400)); fx('pp0t', 'fade', d + 50, 400);
      STEPS.forEach(([ic, t], i) => {
        const yy = y + 100 + i * 40;
        add({ k: 'icon', name: `ps${i}`, x: x + 10, y: yy + 5, s: 22, icon: ic, c: C.cyd, sw: 2 });
        text(`pst${i}`, t, x + 42, yy, w - 40, 32, { sz: 16, c: C.body, va: 'm', lh: 1.1 });
        fx(`ps${i}`, 'pop', d + 200 + i * 90, 300); fx(`pst${i}`, 'fade', d + 230 + i * 90, 350);
      });
    },
  });

  // 26 · THE PROMISE TO VENUES
  L.slide({
    hold: 8800,
    notes: notes(`For venues, the promise is fuller weekdays and cash upfront, and their jobs are to fill weekday slots, manage the queue, win repeat customers and run staff. Hours bought upfront answer the weekday slump, no commission answers their biggest objection, a digital queue replaces the notebook, and walk-ins routed to the app give them customer data. Weekday offers, priority-line customers, private insights and staff roles create the gains. Both promises fit in one line.`, 'value proposition canvas (venue)'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · THE PROMISE TO VENUES');
  title(['For venues, the promise is fuller', 'weekdays and cash upfront.']);
  canvas({
    who: 'INDEPENDENT VENUES', jobsLabel: 'VENUE JOBS', // v5: coloured exactly like the customer canvas
    gains: ['Upfront cash', 'Steady footfall', 'Visibility', 'Simple tools'],
    pains: ['Weekday slump', 'Commission', 'Notebook queues', 'No customer data'],
    jobs: ['Fill weekday slots', 'Manage the queue', 'Win repeat customers', 'Run staff'],
    creators: ['Weekday offers', 'Priority-line customers', 'Insights for their venue only', 'Staff roles'],
    relievers: ['Hours bought upfront', 'No commission', 'Digital queue', 'Walk-ins routed to the app'],
    products: (x, y, w, d) => {
      [['hourglass', 'Prepaid-hour purchase'], ['list', 'Listing'], ['layout-dashboard', 'Venue console']].forEach(([ic, t], i) => {
        const yy = y + i * 118;
        badge(`pp${i}`, ic, x, yy, 44, 'solid');
        maxLines(`ppt${i}`, t, 17, 'semi', w, 2);
        text(`ppt${i}`, t, x, yy + 50, w, 34, { f: 'semi', sz: 17, c: C.ink, lh: 1.2 });
        [`pp${i}`, `pp${i}_i`].forEach((n) => fx(n, 'pop', d + i * 160, 400)); fx(`ppt${i}`, 'fade', d + 50 + i * 160, 400);
      });
    },
  });

  // =====================================================================
  // 26 · VALUE PROPOSITION STATEMENT (v6: [product] is a [category] that [mechanism] in order to [outcome] for [target user];
  // it reveals phrase by phrase, its five parts are underlined left to right, and the three proof cards rise last)
  L.slide({
    hold: 10400,
    notes: notes(`Both promises fit in one value proposition statement. HANGOUT is a gamified outing app that buys venue hours upfront so friend groups can plan, book and play below the walk-in price and earn rewards for every visit, in order to make going out together easy, affordable and worth repeating for students and young professionals. It names the product, the category, the mechanism, the outcome and the target user, and ₹200 an hour, 0% commission and Adrenals back it up. But a promise is only as strong as the beliefs beneath it.`, 'unique value proposition'),
  });
  chrome();
  eyebrow('VALUE PROPOSITION STATEMENT');
  {
    const SZ = 52, LS = -0.02, F = 'disp', X = 120, W = 1680, Y0 = 226, PITCH = 112, LHT = 62;
    const PARTS = [
      ['HANGOUT', 'PRODUCT'], ['is', null], ['a gamified outing app', 'CATEGORY'], ['that', null],
      ['buys venue hours upfront so friend groups can plan, book and play below the walk-in price and earn rewards for every visit,', 'MECHANISM'],
      ['in order to make going out together', null], ['easy, affordable and worth repeating', 'OUTCOME'], ['for', null], ['students and young professionals.', 'TARGET USER'],
    ];
    // widths match the rendered face (checked in the browser); parts get a little extra room so their underlines stay apart
    const tw = (t) => L.tw(t, SZ, F, LS), SP = tw('a a') - 2 * tw('a'), PGAP = 8;
    // lay the words out line by line, then group neighbouring words of the same part into segments
    const words = [];
    PARTS.forEach(([t, lb], pi) => t.split(' ').forEach((w) => words.push({ w, pi, lb })));
    let li = 0, x = 0, prev = null;
    words.forEach((wd) => {
      const ww = tw(wd.w);
      if (prev && prev.pi !== wd.pi && x > 0) x += PGAP;
      if (x > 0 && x + ww > W) { li++; x = 0; }
      wd.li = li; wd.x = x; wd.ww = ww; x += ww + SP; prev = wd;
    });
    if (li > 3) L.warn.push(`slide ${L.SI}: statement wraps to ${li + 1} lines`);
    const segs = [];
    words.forEach((wd) => {
      const s = segs[segs.length - 1];
      if (s && s.li === wd.li && s.pi === wd.pi) { s.t += ' ' + wd.w; s.w = wd.x + wd.ww - s.x; s.last = wd.w; } else segs.push({ li: wd.li, pi: wd.pi, lb: wd.lb, t: wd.w, x: wd.x, w: wd.ww, last: wd.w });
    });
    segs.forEach((s, k) => {
      const y = Y0 + s.li * PITCH;
      add({ k: 'text', name: `title_p${k}`, x: X + s.x, y, w: Math.ceil(s.w * 1.02) + 8, h: LHT, t: s.t, f: F, sz: SZ, ls: LS, lh: 1.08, c: C.ink, va: 't' });
      fx(`title_p${k}`, 'rise', 80 + k * 300, 700, { dy: 26 });
    });
    const tK = 80 + segs.length * 300 + 300;
    // the five parts: thin underlines draw left to right; each tiny grey label sits under the part's longest segment
    const labels = ['PRODUCT', 'CATEGORY', 'MECHANISM', 'OUTCOME', 'TARGET USER'];
    labels.forEach((lb, j) => {
      const mine = segs.filter((s) => s.lb === lb), t0 = tK + j * 380;
      const longest = mine.reduce((a, b) => (b.w > a.w ? b : a));
      mine.forEach((s, m) => {
        const trail = /[,.]$/.test(s.last) ? tw(s.last) - tw(s.last.slice(0, -1)) : 0;
        const y = Y0 + s.li * PITCH + LHT + 4, nm = `ul${j}${m}`;
        add({ k: 'line', name: nm, x1: X + s.x, y1: y, x2: X + s.x + s.w - trail, y2: y, c: C.cy, w: 2.5 });
        fx(nm, 'wipe', t0 + m * 160, 450, { dir: 'left' });
      });
      text(`ull${j}`, lb, X + longest.x, Y0 + longest.li * PITCH + LHT + 12, Math.max(220, longest.w), 22, { f: 'bold', sz: 14, ls: 0.14, c: C.mute, va: 'm', lh: 1.1 });
      fx(`ull${j}`, 'fade', t0 + 250, 400);
    });
    const t3 = tK + labels.length * 380 + 500;
    [['indian-rupee', 'solid'], ['hand-coins', 'deep'], ['flask-round', 'solid']].forEach(([ic, st], i) => {
      const x = 120 + i * 573, t0 = t3 + i * 400;
      add({ k: 'rect', name: `vc${i}`, x, y: 764, w: 534, h: 206, r: 28, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(`vb${i}`, ic, x + 32, 796, 64, st);
      rise([`vc${i}`], t0, 650, 26); [`vb${i}`, `vb${i}_i`].forEach((n) => fx(n, 'pop', t0 + 150, 450));
    });
    // ₹200 an hour
    const c0 = L.counter('vv0', '₹200', 232, 789, 64, { d: t3 + 700, dur: 1000, panel: 'vc0', bg: C.white, ls: -0.03 });
    text('vv0u', ' an hour', 232 + c0.W, 798, 220, 64, { f: 'semi', sz: 26, c: C.ink, va: 'b', lh: 1.1 });
    fx('vv0u', 'fade', t3 + 800, 400);
    text('vs0', 'vs ₹250 walking in', 154, 884, 470, 64, { sz: 21, lh: 1.36 });
    fx('vs0', 'fade', t3 + 900, 450);
    // 0% commission
    const c1 = L.counter('vv1', '0%', 805, 789, 64, { d: t3 + 1100, dur: 600, panel: 'vc1', bg: C.white, ls: -0.03 });
    text('vv1u', ' commission', 805 + c1.W, 798, 300, 64, { f: 'semi', sz: 26, c: C.ink, va: 'b', lh: 1.1 });
    fx('vv1u', 'fade', t3 + 1200, 400);
    text('vs1', 'Venues paid upfront for their hours', 727, 884, 470, 64, { sz: 21, lh: 1.36 });
    fx('vs1', 'fade', t3 + 1300, 450);
    // Adrenals
    text('vv2', 'Adrenals', 1378, 786, 410, 84, { f: 'disp', sz: 56, ls: -0.03, c: C.ink, va: 'm', lh: 1.1 });
    fx('vv2', 'scale', t3 + 1000, 600, { from: 0.9 });
    maxLines('vs2', 'Convert to ride credit, food coupons and money off', 21, 'body', 462, 2);
    text('vs2', 'Convert to ride credit, food coupons and money off', 1300, 884, 470, 64, { sz: 21, lh: 1.36 });
    fx('vs2', 'fade', t3 + 1200, 450);
  }

  // =====================================================================
  // 28 · WHAT HAD TO BE TRUE (nine beliefs; each badge flies into its quadrant)
  L.slide({
    hold: 8400,
    notes: notes(`In July 2026, we had listed the beliefs this promise rests on. Six are about whether people want it, from discovery being hard to preferring a game-style app; one is about whether venues will work with us; and two are about whether it can pay, through engagement tools and a network of venues. H1 to H4, H6 and H7 are urgent and important, so we tested them first, while H5, H8 and H9 could wait. Here is what the evidence said.`, 'hypothesis formulation, desirability–feasibility–viability, prioritisation'),
  });
  chrome();
  eyebrow('JULY 2026 · WHAT HAD TO BE TRUE');
  title(['Every part of this promise rests on', 'nine beliefs, ranked by urgency.'], { w: 1680 });
  {
    const urgent = new Set([1, 2, 3, 4, 6, 7]);
    const H = { 1: 'Discovery is hard', 2: 'Crowd and wait information matters', 3: 'Group planning is hard', 4: 'People rarely return to booking apps', 5: 'Gamification raises outings', 9: 'A game-style app is preferred', 6: 'Venues collaborate if footfall rises', 7: 'Venues prefer engagement tools to ads', 8: 'Network effect among venues' };
    const chipAt = {};
    const item = (h, x, y, d) => {
      const n = `h${h}`;
      pill(n + 'c', `H${h}`, x, y + 14, 60, 36, urgent.has(h) ? 'solid' : 'line');
      maxLines(n + 't', H[h], 20, 'semi', 296, 2);
      text(n + 't', H[h], x + 76, y, 312, 64, { f: 'semi', sz: 20, c: C.ink, va: 'm', lh: 1.25 });
      fx(n + 'c', 'pop', d, 400); fx(n + 't', 'fade', d + 60, 450);
      chipAt[h] = [x + 30, y + 32];
    };
    label('gd', 'DESIRABILITY', 122, 408, 400, { c: C.cyt }); fx('gd', 'fade', 250, 400);
    [1, 2, 3].forEach((h, i) => item(h, 120, 444 + i * 76, 400 + i * 150));
    [4, 5, 9].forEach((h, i) => item(h, 520, 444 + i * 76, 850 + i * 150));
    label('gf', 'FEASIBILITY', 122, 690, 300, { c: C.cyt }); fx('gf', 'fade', 1300, 400);
    item(6, 120, 724, 1400);
    label('gv', 'VIABILITY', 522, 690, 300, { c: C.cyt }); fx('gv', 'fade', 1600, 400);
    item(7, 520, 724, 1700); item(8, 520, 800, 1850);
    // the matrix
    const X0 = 1064, Y0 = 440, QW = 354, QH = 232, G = 8;
    add({ k: 'rect', name: 'qtrg', x: X0 + QW + G, y: Y0, w: QW, h: QH, r: 20, fill: C.cyl, sh: 'glow' });
    const q = [['qtl', X0, Y0, C.surf, null], ['qtr', X0 + QW + G, Y0, C.cyl, { c: C.cy, w: 2 }], ['qbl', X0, Y0 + QH + G, C.surf, null], ['qbr', X0 + QW + G, Y0 + QH + G, C.surf, null]];
    q.forEach(([n, x, y, f, ln], i) => { add({ k: 'rect', name: n, x, y, w: QW, h: QH, r: 20, fill: f, line: ln }); fx(n, 'scale', 2300 + i * 80, 600, { from: 0.94 }); });
    add({ k: 'line', name: 'ay', x1: 1036, y1: Y0 + 2 * QH + G, x2: 1036, y2: Y0 + 12, c: C.grey, w: 2.5 });
    add({ k: 'line', name: 'ax', x1: X0, y1: 952, x2: X0 + 2 * QW + G - 12, y2: 952, c: C.grey, w: 2.5 });
    fx('ay', 'wipe', 2200, 600, { dir: 'down' }); fx('ax', 'wipe', 2200, 600, { dir: 'left' });
    head('ayh', 1036, Y0 + 2, -Math.PI / 2, 14, C.grey, 2700); head('axh', X0 + 2 * QW + G - 2, 952, 0, 14, C.grey, 2700);
    text('ayl', 'More\nimportant', 900, Y0 - 4, 120, 56, { f: 'semi', sz: 18, c: C.mute, align: 'r', lh: 1.2 });
    text('axl', 'More urgent', X0 + 2 * QW + G - 260, 962, 240, 30, { f: 'semi', sz: 18, c: C.mute, align: 'r', va: 'm', lh: 1.1 });
    fx('ayl', 'fade', 2700, 400); fx('axl', 'fade', 2700, 400);
    label('qtrl', 'URGENT AND IMPORTANT', X0 + QW + G + 24, Y0 + 18, 320, { c: C.cyt });
    label('qtll', 'IMPORTANT, LESS URGENT', X0 + 24, Y0 + 18, 320);
    ['qtrl', 'qtll'].forEach((n) => fx(n, 'fade', 2800, 400));
    // badges fly from their chips into the quadrants
    const fly = (h, x, y, solid, d) => {
      const n = `mq${h}`;
      add({ k: 'oval', name: n, x, y, w: 58, h: 58, fill: solid ? CYG : C.white, line: solid ? null : { c: C.cy, w: 2, dash: 'dash' }, sh: solid ? 'glow' : undefined, t: `H${h}`, f: 'disp', sz: 21, c: solid ? C.white : C.cyt, align: 'c', va: 'm' });
      const [cx0, cy0] = chipAt[h];
      fx(n, 'rise', d, 800, { dx: cx0 - (x + 29), dy: cy0 - (y + 29) });
    };
    [1, 2, 3, 4, 6, 7].forEach((h, i) => fly(h, X0 + QW + G + 28 + (i % 3) * 106, Y0 + 70 + Math.floor(i / 3) * 74, true, 3100 + i * 170));
    [5, 9, 8].forEach((h, i) => fly(h, X0 + 28 + i * 106, Y0 + 104, false, 4200 + i * 170));
    fx('qtrg', 'fade', 4900, 700);
  }

  // =====================================================================
  // 29 · RESULTS
  L.slide({
    hold: 8600,
    notes: notes(`All six urgent and important beliefs were confirmed. Survey 1 confirmed that discovery is hard, that crowd and wait matter and that group planning is hard, as slide 9 showed, and Survey 2 showed that most people walk in and few use an app, as slide 10 showed. The venue interviews showed that most venues are willing to collaborate and that most prefer engagement tools to ads. Each of these findings changed the concept.`, 'hypothesis testing, discovery experiments, problem–solution fit', ['H6 result "most venues willing"', 'H7 result "most prefer engagement tools"']),
  });
  chrome();
  eyebrow('NOVEMBER–DECEMBER 2026 · RESULTS');
  title(['Every urgent and important belief', 'was confirmed by evidence.']);
  {
    const COLS = [['HYPOTHESIS', 120, 560], ['HOW TESTED', 700, 280], ['RESULT', 1000, 580], ['STATUS', 1620, 180]];
    COLS.forEach(([t, x, w], i) => { label(`ch${i}`, t, x + 2, 408, w); fx(`ch${i}`, 'fade', 250 + i * 70, 400); });
    add({ k: 'line', name: 'hl', x1: 120, y1: 442, x2: 1800, y2: 442, c: C.grey2, w: 2 });
    fx('hl', 'wipe', 300, 700, { dir: 'left' });
    const R = [
      [1, 'Discovery is hard', 'Survey 1', 'Most had missed a good place (slide 9)', false],
      [2, 'Crowd and wait matter', 'Survey 1', 'Most accept only a short wait (slide 9)', false],
      [3, 'Group planning is hard', 'Survey 1', 'Rated hard by most (slide 9)', false],
      [4, 'People rarely return to booking apps', 'Survey 2', 'Most walked in; few used an app (slide 10)', false],
      [6, 'Venues collaborate if footfall rises', '51 venue interviews', 'Most venues willing', true],
      [7, 'Venues prefer engagement tools to ads', '51 venue interviews', 'Most prefer engagement tools', true]];
    label('g1', 'CUSTOMERS · SURVEYS', 122, 456, 400, { c: C.cyt }); fx('g1', 'fade', 500, 400);
    label('g2', 'VENUES · INTERVIEWS', 122, 808, 400, { c: C.deep }); fx('g2', 'fade', 2500, 400);
    R.forEach(([h, hy, ex, re, sm], i) => {
      const venue = h >= 6, y = venue ? 840 + (i - 4) * 70 : 490 + i * 74, t0 = 650 + i * 360 + (venue ? 300 : 0);
      if (i !== 0 && i !== 4) { add({ k: 'line', name: `rl${i}`, x1: 120, y1: y, x2: 1800, y2: y, c: C.line, w: 1.5 }); fx(`rl${i}`, 'wipe', t0 - 100, 500, { dir: 'left' }); }
      pill(`rc${i}`, `H${h}`, 120, y + 18, 56, 32, venue ? 'deep' : 'solid');
      maxLines(`rh${i}`, hy, 21, 'semi', 480, 1);
      text(`rh${i}`, hy, 192, y, 490, 68, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.25 });
      text(`re${i}`, ex, 702, y, 280, 68, { sz: 21, va: 'm', lh: 1.25 });
      maxLines(`rr${i}`, re, 21, 'semi', 560, 1);
      const rw = Math.ceil(L.tw(re, 21, 'semi'));
      text(`rr${i}`, re, 1002, y, sm ? rw + 10 : 580, 68, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.25 });
      if (sm) L.sample(`rs${i}`, 1002 + rw + 16, y + 21, t0 + 500);
      add({ k: 'rect', name: `st${i}`, x: 1620, y: y + 16, w: 168, h: 36, r: 18, fill: CYG, line: null });
      add({ k: 'icon', name: `sti${i}`, x: 1638, y: y + 24, s: 20, icon: 'check', c: C.white, sw: 3 });
      text(`stt${i}`, 'Confirmed', 1664, y + 16, 116, 36, { f: 'semi', sz: 18, c: C.white, va: 'm', lh: 1.1 });
      fx(`rc${i}`, 'pop', t0, 400); ['rh', 're', 'rr'].forEach((p, k) => fx(`${p}${i}`, 'fade', t0 + 60 + k * 90, 450));
      [`st${i}`, `sti${i}`, `stt${i}`].forEach((n) => fx(n, 'pop', t0 + 480, 450));
    });
  }

  // =====================================================================
  // 30 · WHAT CHANGED (BEFORE → AFTER; the AFTER face flips in)
  L.slide({
    hold: 8000,
    notes: notes(`Each finding changed the concept. Commission became the resale of prepaid hours, gamification moved from the headline to a belief we are still testing, and the broad gamer audience narrowed to students and young professionals in friend groups. The camera patent idea became design registration, Coins became Adrenals, and three user types became two: customers and venues. The beliefs still open now face a live test in January.`, 'build–measure–learn, iteration'),
  });
  chrome();
  eyebrow('DECEMBER 2026 · WHAT CHANGED');
  title(['Each finding changed the concept.'], { w: 1680 });
  {
    const P = [['REVENUE', 'Commission', 'Resale of prepaid hours'], ['GAMIFICATION', 'Gamification as the headline', 'Gamification as a tested belief'],
      ['TARGET', 'A broad gamer audience', 'Students and young professionals in friend groups'], ['IP', 'A camera patent idea', 'Design registration'],
      ['REWARDS', 'Coins', 'Adrenals'], ['USER TYPES', 'Three user types', 'Two: customers and venues']];
    P.forEach(([lb, b, a], i) => {
      const x = 120 + (i % 2) * 860, y = 384 + Math.floor(i / 2) * 196, t0 = 300 + i * 420;
      add({ k: 'rect', name: `cd${i}`, x, y, w: 820, h: 176, r: 26, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      label(`cl${i}`, lb, x + 34, y + 22, 400, { c: C.cyt });
      label(`cbl${i}`, 'BEFORE', x + 34, y + 62, 200, { sz: 14, c: C.faint });
      maxLines(`cb${i}`, b, 22, 'body', 292, 2);
      text(`cb${i}`, b, x + 34, y + 92, 300, 62, { sz: 22, c: C.mute, lh: 1.3 });
      add({ k: 'line', name: `ca${i}`, x1: x + 344, y1: y + 118, x2: x + 396, y2: y + 118, c: C.cy, w: 3 });
      head(`cah${i}`, x + 408, y + 118, 0, 14, C.cy);
      label(`cal${i}`, 'AFTER', x + 428, y + 62, 200, { sz: 14, c: C.cyt });
      maxLines(`cx${i}`, a, 24, 'semi', 352, 2);
      text(`cx${i}`, a, x + 428, y + 90, 360, 66, { f: 'semi', sz: 24, c: C.ink, lh: 1.3 });
      rise([`cd${i}`], t0, 650, 24); fx(`cl${i}`, 'fade', t0 + 150, 400); fx(`cbl${i}`, 'fade', t0 + 150, 400); fx(`cb${i}`, 'fade', t0 + 200, 450);
      fx(`ca${i}`, 'wipe', t0 + 450, 300, { dir: 'left' }); fx(`cah${i}`, 'fade', t0 + 700, 200);
      fx(`cal${i}`, 'flip', t0 + 750, 450); fx(`cx${i}`, 'flip', t0 + 780, 500);
    });
  }
};
