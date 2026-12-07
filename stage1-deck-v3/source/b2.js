// Batch 2 · slides 14–25: Design thinking (define, ideate), Market, Value proposition statement.
'use strict';
module.exports = (L) => {
  const { C, CYG, INKG, add, fx, text, badge, title, eyebrow, chrome, label, notes } = L;
  const rise = (names, d, dur = 700, dy = 24) => names.forEach((n) => fx(n, 'rise', d, dur, { dy }));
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
  const STEPS = [['compass', 'Discover'], ['activity', 'Check live'], ['route', 'Plan'], ['users', 'Decide together'], ['qr-code', 'Book & check in'], ['trophy', 'Earn & relive']];
  // arrowhead (filled triangle) pointing in direction ang (radians) with its tip at (x, y)
  const head = (name, x, y, ang, s, fill, d) => {
    const P = [[0, 0], [-s, -s * 0.62], [-s, s * 0.62]].map(([a, b]) => [x + a * Math.cos(ang) - b * Math.sin(ang), y + a * Math.sin(ang) + b * Math.cos(ang)]);
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    const ox = Math.min(...xs) - 2, oy = Math.min(...ys) - 2, w = Math.max(...xs) - ox + 2, h = Math.max(...ys) - oy + 2;
    add({ k: 'path', name, x: ox, y: oy, w, h, geom: 'custom', vb: [w, h], paths: [{ d: `M${(P[0][0] - ox).toFixed(1)} ${(P[0][1] - oy).toFixed(1)} L${(P[1][0] - ox).toFixed(1)} ${(P[1][1] - oy).toFixed(1)} L${(P[2][0] - ox).toFixed(1)} ${(P[2][1] - oy).toFixed(1)} Z` }], fill, line: null });
    if (d !== undefined) fx(name, 'fade', d, 300);
  };

  // =====================================================================
  // 14 · EMPATHY MAPS
  L.slide({
    hold: 8600,
    notes: notes(`Venue owners gave us their side of the gap, and putting both voices next to each other shows it is the same gap from opposite ends. The organiser keeps asking where to go and whether it is worth it, checks maps and Instagram, often falls back to a movie, and is tired of being the one who plans. The venue owner faces empty weekdays, refuses commission, keeps the queue in a notebook and waits for walk-ins that groups never make. Therefore the next step is to ask why this gap exists.`, 'empathy maps (customer and venue)'),
  });
  chrome();
  eyebrow('DESIGN THINKING · EMPATHY MAPS');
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
      const X = 120 + k * 860, t0 = 300 + k * 2300;
      label(`mw${k}`, m.who, X + 2, 416, 800, { c: m.col });
      add({ k: 'rect', name: `mp${k}`, x: X, y: top, w: W, h: H, r: 28, fill: C.surf });
      add({ k: 'line', name: `mv${k}`, x1: X + W / 2, y1: top + 28, x2: X + W / 2, y2: top + H - 28, c: C.line, w: 2 });
      add({ k: 'line', name: `mh${k}`, x1: X + 28, y1: top + H / 2, x2: X + W - 28, y2: top + H / 2, c: C.line, w: 2 });
      add({ k: 'oval', name: `mcr${k}`, x: X + W / 2 - 54, y: top + H / 2 - 54, w: 108, h: 108, fill: C.white, line: { c: C.line, w: 2 } });
      badge(`mc${k}`, m.ic, X + W / 2 - 42, top + H / 2 - 42, 84, m.st);
      fx(`mw${k}`, 'fade', t0, 450);
      rise([`mp${k}`], t0 + 100, 750, 30);
      fx(`mv${k}`, 'wipe', t0 + 400, 600, { dir: 'down' }); fx(`mh${k}`, 'wipe', t0 + 400, 600, { dir: 'left' });
      [`mcr${k}`, `mc${k}`, `mc${k}_i`].forEach((n) => fx(n, 'pop', t0 + 650, 500));
      m.q.forEach(([lb, ic, t], i) => {
        const qx = X + (i % 2) * (W / 2), qy = top + Math.floor(i / 2) * (H / 2), d0 = t0 + 900 + i * 320;
        add({ k: 'icon', name: `mqi${k}${i}`, x: qx + 36, y: qy + 50, s: 26, icon: ic, c: m.col, sw: 2.2 });
        label(`mql${k}${i}`, lb, qx + 72, qy + 49, 300, { c: m.col });
        maxLines(`mqt${k}${i}`, t, 25, 'body', 350, 2);
        text(`mqt${k}${i}`, t, qx + 36, qy + 100, 358, 84, { sz: 25, c: C.ink, lh: 1.36 });
        fx(`mqi${k}${i}`, 'pop', d0, 400); fx(`mql${k}${i}`, 'fade', d0, 400); fx(`mqt${k}${i}`, 'rise', d0 + 80, 600, { dy: 16 });
      });
    });
  }

  // =====================================================================
  // 15 · PROBLEM TREE (five whys, abstraction ladder)
  L.slide({
    hold: 8400,
    notes: notes(`But the empathy maps describe symptoms, so we kept asking why. A group stays home because good places stay hidden, planning stalls in the group chat, the trip feels long for the price per minute and nothing is kept afterwards; a venue's weekday stays empty because of the slump, no customer data and commission. Every branch points to the effort around the outing, not the game itself, which gives our design question: how might we make a whole outing with friends as easy as starting a movie? To answer it, we first defined exactly who we design for.`, 'problem tree, abstraction ladder (five whys), define'),
  });
  chrome();
  eyebrow('DESIGN THINKING · DEFINE');
  title(['The root cause is the effort around', 'the outing, not the game itself.'], { w: 1680 });
  {
    // the effect
    add({ k: 'rect', name: 'ef', x: 460, y: 408, w: 1000, h: 80, r: 40, fill: C.white, line: { c: C.line, w: 2 }, sh: 'soft' });
    badge('efb', 'house', 482, 420, 56, 'grey');
    text('eft', 'The group stays home, and the weekday hours go unsold.', 552, 408, 890, 80, { f: 'semi', sz: 27, c: C.ink, va: 'm', lh: 1.2 });
    rise(['ef', 'efb', 'efb_i', 'eft'], 300, 750, 24);
    // why? connectors down to the two branches
    const ln = (n, x1, y1, x2, y2, d, dir) => { add({ k: 'line', name: n, x1, y1, x2, y2, c: C.cy, w: 3 }); fx(n, 'wipe', d, 350, { dir }); };
    ln('c0', 960, 488, 960, 516, 1000, 'down'); ln('c1', 530, 516, 1390, 516, 1250, 'left'); ln('c2', 530, 516, 530, 544, 1550, 'down'); ln('c3', 1390, 516, 1390, 544, 1550, 'down');
    add({ k: 'rect', name: 'why', x: 900, y: 498, w: 120, h: 36, r: 18, fill: C.white, line: { c: C.cy, w: 2 }, t: 'Why?', f: 'semi', sz: 19, c: C.cyt, align: 'c', va: 'm' });
    fx('why', 'pop', 1150, 450);
    const br = [
      { X: 120, lb: 'WHY, FOR FRIEND GROUPS', col: C.cyt, st: 'tint', items: [['map-pin', 'Good places nearby stay hidden'], ['message-circle', 'Planning stalls in the group chat'], ['route', 'The trip feels long for the price per minute'], ['image-off', 'Nothing is kept after the game']] },
      { X: 980, lb: 'WHY, FOR VENUES', col: C.deep, st: 'deept', items: [['calendar-x', 'Weekdays slump, with no way to reach groups'], ['database', 'No data on who the customers are'], ['percent', 'Booking apps charge commission']] },
    ];
    br.forEach((b, k) => {
      const t0 = 1800 + k * 1500;
      add({ k: 'rect', name: `bp${k}`, x: b.X, y: 544, w: 820, h: 294, r: 28, fill: C.surf });
      label(`bl${k}`, b.lb, b.X + 36, 566, 700, { c: b.col });
      rise([`bp${k}`], t0, 700, 24); fx(`bl${k}`, 'fade', t0 + 200, 400);
      b.items.forEach(([ic, t], i) => {
        const y = 610 + i * 54;
        badge(`bi${k}${i}`, ic, b.X + 36, y, 42, b.st);
        maxLines(`bt${k}${i}`, t, 23, 'semi', 700, 1);
        text(`bt${k}${i}`, t, b.X + 94, y - 2, 700, 46, { f: 'semi', sz: 23, c: C.ink, va: 'm', lh: 1.2 });
        [`bi${k}${i}`, `bi${k}${i}_i`].forEach((n) => fx(n, 'pop', t0 + 350 + i * 260, 420)); fx(`bt${k}${i}`, 'rise', t0 + 400 + i * 260, 550, { dy: 14 });
      });
    });
    // so: the design question
    ln('d0', 530, 838, 530, 856, 4700, 'down'); ln('d1', 1390, 838, 1390, 856, 4700, 'down'); ln('d2', 530, 856, 1390, 856, 4900, 'left'); ln('d3', 960, 856, 960, 874, 5200, 'down');
    add({ k: 'rect', name: 'hmw', x: 120, y: 874, w: 1680, h: 116, r: 28, fill: INKG, sh: 'card' });
    badge('hmwb', 'lightbulb', 156, 900, 64, 'solid');
    label('hmwl', 'HOW MIGHT WE', 248, 890, 600, { c: C.sky });
    text('hmwt', 'How might we make a whole outing with friends as easy as starting a movie?', 248, 920, 1520, 48, { f: 'semi', sz: 30, c: C.white, lh: 1.2 });
    ['hmw', 'hmwb', 'hmwb_i'].forEach((n) => fx(n, 'pop', 5400, 600));
    rise(['hmwl', 'hmwt'], 5600, 700, 18);
  }

  // =====================================================================
  // 16 · PERSONAS
  L.slide({
    hold: 8200,
    notes: notes(`Therefore, to answer that question we need clear people to design for, so the research became three personas. Arjun, 21, is a B.Tech student who organises the group's outings; Sneha, 26, is a software engineer who goes out on weekends; and Ravi, 38, owns an independent game zone. Each has goals, frustrations and one line that sums up what we heard in the conversations and venue visits, so every screen we design is checked against these three people. Next, let us walk through how an outing goes today.`, 'personas'),
  });
  chrome();
  eyebrow('DESIGN THINKING · PERSONAS');
  title(['Three personas guide', 'every design decision.']);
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
      const x = 120 + i * 573, w = 534, t0 = 300 + i * 900;
      add({ k: 'rect', name: `pc${i}`, x, y: 410, w, h: 580, r: 28, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      add({ k: 'oval', name: `pa${i}`, x: x + 32, y: 442, w: 88, h: 88, fill: p.fill, sh: i < 2 ? 'glow' : undefined, t: p.ini, f: 'disp', sz: 40, c: C.white, align: 'c', va: 'm' });
      text(`pn${i}`, p.name, x + 140, 444, 370, 44, { f: 'semi', sz: 32, c: C.ink, lh: 1.2 });
      maxLines(`pr${i}`, p.role, 20, 'body', 366, 2);
      text(`pr${i}`, p.role, x + 140, 490, 370, 56, { sz: 20, lh: 1.32 });
      add({ k: 'rect', name: `pd${i}`, x: x + 32, y: 562, w: w - 64, h: 2, fill: C.line });
      rise([`pc${i}`], t0, 750, 30); fx(`pa${i}`, 'pop', t0 + 200, 500); rise([`pn${i}`, `pr${i}`], t0 + 300, 650, 18); fx(`pd${i}`, 'wipe', t0 + 400, 500, { dir: 'left' });
      label(`pgl${i}`, 'GOALS', x + 32, 580, 400, { c: p.col });
      p.goals.forEach((g, j) => {
        const y = 618 + j * 42;
        add({ k: 'icon', name: `pgi${i}${j}`, x: x + 32, y: y + 3, s: 24, icon: 'circle-check', c: i < 2 ? C.cy : C.deep, sw: 2.2 });
        maxLines(`pgt${i}${j}`, g, 21, 'body', 432, 1);
        text(`pgt${i}${j}`, g, x + 66, y, 440, 30, { sz: 21, c: C.ink, va: 'm', lh: 1.2 });
      });
      label(`pfl${i}`, 'FRUSTRATIONS', x + 32, 712, 400);
      p.fr.forEach((g, j) => {
        const y = 750 + j * 42;
        add({ k: 'icon', name: `pfi${i}${j}`, x: x + 32, y: y + 3, s: 24, icon: 'circle-x', c: C.mute, sw: 2.2 });
        maxLines(`pft${i}${j}`, g, 21, 'body', 432, 1);
        text(`pft${i}${j}`, g, x + 66, y, 440, 30, { sz: 21, c: C.ink, va: 'm', lh: 1.2 });
      });
      const g0 = t0 + 600;
      fx(`pgl${i}`, 'fade', g0, 400); [0, 1].forEach((j) => { fx(`pgi${i}${j}`, 'pop', g0 + 100 + j * 150, 400); fx(`pgt${i}${j}`, 'fade', g0 + 150 + j * 150, 400); });
      fx(`pfl${i}`, 'fade', g0 + 450, 400); [0, 1].forEach((j) => { fx(`pfi${i}${j}`, 'pop', g0 + 550 + j * 150, 400); fx(`pft${i}${j}`, 'fade', g0 + 600 + j * 150, 400); });
      add({ k: 'rect', name: `pq${i}`, x: x + 20, y: 846, w: w - 40, h: 124, r: 20, fill: C.surf });
      const qn = maxLines(`pqt${i}`, `“${p.q}”`, 22, 'semi', 404, 2);
      add({ k: 'icon', name: `pqi${i}`, x: x + 42, y: qn === 1 ? 894 : 878, s: 28, icon: 'quote', c: i < 2 ? C.cy : C.deep, sw: 2.2 });
      text(`pqt${i}`, `“${p.q}”`, x + 84, 862, 412, 92, { f: 'semi', sz: 22, c: C.ink, lh: 1.36, va: 'm' });
      rise([`pq${i}`, `pqi${i}`, `pqt${i}`], g0 + 1000, 650, 18);
    });
  }

  // =====================================================================
  // 17 · AS-IS CUSTOMER JOURNEY (journey row 1 of 3)
  L.slide({
    hold: 8200,
    notes: notes(`And when a friend group tries to go out today, the outing loses people at every step. Good places stay hidden, nobody knows the crowd or the wait, time and budget do not line up, the group chat stalls, booking means phone calls and counter queues, and nothing is kept after the game. The emotion curve starts with the excitement of going out and ends in frustration, with its lowest point at the group decision. So we went looking for ideas that fix the whole journey, not just one step.`, 'as-is customer journey map'),
  });
  chrome();
  eyebrow('DESIGN THINKING · THE OUTING TODAY');
  title(['Today’s outing loses people', 'at every step.']);
  {
    const x0 = 290, gap = 268, cy = 474, d = 92;
    const pains = ['Good places nearby stay hidden', 'No idea of crowd or wait until arrival', 'Time, budget and travel don’t line up', 'The group chat stalls; nobody books', 'Phone calls, walk-in prices, counter queues', 'Nothing is kept after the game'];
    add({ k: 'rect', name: '!!rail_b', x: x0, y: cy - 2, w: gap * 5, h: 4, r: 2, fill: C.line });
    fx('!!rail_b', 'fade', 200, 500);
    STEPS.forEach(([ic, h], i) => {
      const cx = x0 + i * gap, t0 = 350 + i * 330;
      add({ k: 'oval', name: `!!node${i}`, x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: C.white, line: { c: C.faint, w: 3 } });
      add({ k: 'icon', name: `!!nic${i}`, x: cx - 21, y: cy - 21, s: 42, icon: ic, c: C.mute, sw: 2 });
      text(`sh${i}`, h, cx - 130, cy + 62, 260, 36, { f: 'semi', sz: 24, c: C.ink, align: 'c', lh: 1.2 });
      maxLines(`sp${i}`, pains[i], 20, 'body', 232, 3);
      text(`sp${i}`, pains[i], cx - 128, cy + 104, 256, 90, { sz: 20, align: 'c', lh: 1.36 });
      fx(`!!node${i}`, 'pop', t0, 500); fx(`!!nic${i}`, 'pop', t0 + 60, 500);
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
    const pts = [[176, top + 50]].concat([0.42, 0.62, 0.7, 0.88, 0.78, 0.7].map((v, i) => [x0 + i * gap, top + 30 + v * (bot - top - 60)]));
    // Catmull-Rom through the points, as cubic Bezier segments
    const ox = 160, oy = top - 10, W = 1640, Hh = bot - top + 20;
    const rel = ([x, y]) => [x - ox, y - oy];
    const rp = pts.map(rel);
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
    add({ k: 'icon', name: 'elow', x: lx, y: low[1] + 22, s: 26, icon: 'frown', c: C.mute, sw: 2 });
    text('elowt', 'Lowest point', lx + 34, low[1] + 20, lw + 20, 30, { f: 'semi', sz: 19, c: C.mute, va: 'm', lh: 1.1 });
    fx('elow', 'pop', 5000, 450); fx('elowt', 'fade', 5100, 450);
  }

  // =====================================================================
  // 18 · IDEATION
  L.slide({
    hold: 8200,
    notes: notes(`Therefore the ideation started from the whole journey, not one feature. At the E-Cell PlaySphere workshop, three student teams, GroupSync, Smart Map and Crews, worked on the problem, and we weighed separate ideas: a listing and booking app, a live crowd map, a group planner and rewards for real outings. Each idea solved only one step, so we combined them into one concept, first called ZoneX and now HANGOUT, built on six pillars. The next slide shows how that concept answers each step of the outing.`, 'ideation, probable solutions', ['six pillar names to come from the Review II deck (working names shown: Crowd Energy, Memories)']),
  });
  chrome();
  eyebrow('DESIGN THINKING · IDEATE');
  title(['We generated and narrowed many', 'ideas into one concept.'], { w: 1680 });
  {
    // A: who generated
    label('tal', 'WORKSHOP TEAMS', 122, 416, 480, { c: C.cyt });
    text('tas', 'E-Cell PlaySphere, October 2026', 122, 446, 480, 30, { sz: 19, c: C.mute, va: 'm', lh: 1.1 });
    fx('tal', 'fade', 250, 400); fx('tas', 'fade', 350, 400);
    [['users', 'GroupSync'], ['map', 'Smart Map'], ['users-round', 'Crews']].forEach(([ic, n], i) => {
      const y = 504 + i * 130;
      add({ k: 'rect', name: `tc${i}`, x: 120, y, w: 460, h: 110, r: 24, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(`tb${i}`, ic, 144, y + 25, 60, 'tint');
      text(`tn${i}`, n, 224, y, 340, 110, { f: 'semi', sz: 29, c: C.ink, va: 'm', lh: 1.2 });
      rise([`tc${i}`, `tb${i}`, `tb${i}_i`, `tn${i}`], 500 + i * 220, 650, 24);
    });
    add({ k: 'icon', name: 'ar1', x: 602, y: 666, s: 56, icon: 'chevron-right', c: C.cy, sw: 2.4 });
    fx('ar1', 'fade', 1300, 400);
    // B: ideas weighed, each solving one step
    label('ibl', 'IDEAS WEIGHED', 682, 416, 520, { c: C.cyt });
    text('ibs', 'Each solved only one step', 682, 446, 520, 30, { sz: 19, c: C.mute, va: 'm', lh: 1.1 });
    fx('ibl', 'fade', 1400, 400); fx('ibs', 'fade', 1500, 400);
    [['store', 'A listing and booking app', 'Book'], ['activity', 'A live crowd map', 'Check live'], ['users', 'A group planner with split pay', 'Decide'], ['trophy', 'Rewards for real outings', 'Earn']].forEach(([ic, t, s], i) => {
      const y = 504 + i * 98;
      add({ k: 'rect', name: `ic${i}`, x: 680, y, w: 520, h: 82, r: 41, fill: C.surf });
      add({ k: 'icon', name: `ii${i}`, x: 708, y: y + 25, s: 32, icon: ic, c: C.mute, sw: 2 });
      text(`it${i}`, t, 756, y, 322, 82, { f: 'semi', sz: 21, c: C.ink, va: 'm', lh: 1.2 });
      add({ k: 'rect', name: `ig${i}`, x: 1072, y: y + 23, w: 112, h: 36, r: 18, fill: C.white, line: { c: C.line, w: 1.5 }, t: s, f: 'semi', sz: 16, c: C.mute, align: 'c', va: 'm' });
      rise([`ic${i}`, `ii${i}`, `it${i}`], 1650 + i * 220, 600, 18); fx(`ig${i}`, 'fade', 1750 + i * 220, 400);
    });
    // funnel
    add({ k: 'path', name: 'fun', x: 1218, y: 504, w: 92, h: 376, geom: 'custom', vb: [92, 376], paths: [{ d: 'M0 0 L92 136 L92 240 L0 376 Z' }], fill: { lin: 0, stops: [[0, 'E6F8FD'], [1, 'C9EFFB']] }, line: null });
    fx('fun', 'wipe', 2700, 700, { dir: 'left' });
    // C: one concept
    label('ocl', 'ONE CONCEPT', 1322, 416, 480, { c: C.cyt });
    fx('ocl', 'fade', 3200, 400);
    add({ k: 'rect', name: 'nm', x: 1320, y: 504, w: 480, h: 160, r: 28, fill: INKG, sh: 'card' });
    text('nm0', [{ t: 'WORKING NAME\n', f: 'bold', sz: 15, ls: 0.14, c: C.faint }, { t: 'ZoneX', f: 'semi', sz: 34, c: '9AA8B7' }], 1352, 534, 180, 100, { lh: 1.3 });
    add({ k: 'icon', name: 'nma', x: 1528, y: 566, s: 36, icon: 'arrow-right', c: C.sky, sw: 2.4 });
    text('nm1', [{ t: 'NOW\n', f: 'bold', sz: 15, ls: 0.14, c: C.sky }, { t: 'hangout', f: 'disp', sz: 48, c: C.white, ls: -0.03 }, { t: '.', f: 'disp', sz: 48, c: C.cy }], 1584, 528, 210, 110, { lh: 1.2 });
    fx('nm', 'pop', 3300, 600); fx('nm0', 'fade', 3500, 400); fx('nma', 'fade', 3800, 400); fx('nm1', 'rise', 3900, 650, { dy: 16 });
    label('pll', 'SIX PILLARS', 1322, 700, 300, { c: C.cyt });
    L.sample('pls', 1480, 701, 4500);
    fx('pll', 'fade', 4300, 400);
    const pil = ['Crowd Energy', 'Memories', null, null, null, null];
    pil.forEach((p, i) => {
      const x = 1320 + (i % 3) * 164, y = 742 + Math.floor(i / 3) * 92;
      if (p) add({ k: 'rect', name: `pl${i}`, x, y, w: 152, h: 78, r: 18, fill: C.cyl, line: { c: C.cyl2, w: 2 }, t: p, f: 'semi', sz: 19, c: C.cyt, align: 'c', va: 'm' });
      else add({ k: 'rect', name: `pl${i}`, x, y, w: 152, h: 78, r: 18, fill: C.white, line: { c: C.faint, w: 1.5, dash: 'dash' }, t: 'Name to come', f: 'semi', sz: 16, c: C.mute, align: 'c', va: 'm' });
      fx(`pl${i}`, 'pop', 4500 + i * 140, 420);
    });
  }

  // =====================================================================
  // 19 · SOLUTION CONCEPT (reference "One app for the whole outing" step diagram; journey row 2 of 3)
  L.slide({
    hold: 7600,
    notes: notes(`And here is that concept, step by step. You discover activities near you, check the live crowd and wait, plan around your time and budget, invite, vote and split with friends, then book below the walk-in price with a QR pass and the priority line, and finally earn Adrenals, levels and saved memories. HANGOUT covers the outing from the idea to the memory, which no single app does today. The next section asks who it is for first and how big that market is.`, 'solution concept, to-be customer journey'),
  });
  chrome();
  eyebrow('DESIGN THINKING · SOLUTION CONCEPT');
  title(['HANGOUT answers each step', 'of the outing in one app.']);
  {
    const dsc = ['Activities near you', 'Crowd level and wait', 'Fits time and budget', 'Invite, vote, split', 'Below walk-in price, QR pass, priority line', 'Adrenals, levels, saved memories'];
    const x0 = 250, gap = 284, cy = 560, d = 112;
    add({ k: 'rect', name: '!!rail_b', x: x0, y: cy - 2, w: gap * 5, h: 4, r: 2, fill: C.line });
    add({ k: 'rect', name: '!!rail_p', x: x0, y: cy - 2, w: gap * 5, h: 4, r: 2, fill: C.cy });
    fx('!!rail_b', 'fade', 200, 500); fx('!!rail_p', 'wipe', 350, 1900, { dir: 'left' });
    STEPS.forEach(([ic, h], i) => {
      const cx = x0 + i * gap, t0 = 350 + i * 330;
      add({ k: 'oval', name: `!!node${i}`, x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: C.white, line: { c: C.cy, w: 3 }, sh: 'soft' });
      add({ k: 'icon', name: `!!nic${i}`, x: cx - 25, y: cy - 25, s: 50, icon: ic, c: C.cyd, sw: 2 });
      text(`num${i}`, String(i + 1).padStart(2, '0'), cx - 60, cy - 112, 120, 30, { f: 'bold', sz: 19, ls: 0.12, c: C.cyt, align: 'c' });
      text(`sh${i}`, h, cx - 140, cy + 82, 280, 40, { f: 'semi', sz: 28, c: C.ink, align: 'c', lh: 1.2 });
      maxLines(`sd${i}`, dsc[i], 21, 'body', 252, 2);
      text(`sd${i}`, dsc[i], cx - 130, cy + 126, 260, 70, { sz: 21, align: 'c', lh: 1.4 });
      fx(`!!node${i}`, 'pop', t0, 550); fx(`!!nic${i}`, 'pop', t0 + 60, 550);
      fx(`num${i}`, 'fade', t0 + 100, 400);
      fx(`sh${i}`, 'rise', t0 + 120, 650, { dy: 20 }); fx(`sd${i}`, 'rise', t0 + 180, 650, { dy: 20 });
    });
    add({ k: 'rect', name: 'ins', x: 120, y: 840, w: 1680, h: 120, r: 28, fill: INKG, sh: 'card' });
    badge('insb', 'sparkles', 156, 868, 64, 'solid');
    label('insl', 'WHAT IS NEW', 248, 860, 600, { c: C.sky });
    text('inst', 'HANGOUT covers the outing from the idea to the memory.', 248, 890, 1500, 48, { f: 'semi', sz: 32, c: C.white, lh: 1.2 });
    ['ins', 'insb', 'insb_i'].forEach((n) => fx(n, 'pop', 2600, 600)); rise(['insl', 'inst'], 2800, 700, 18);
  }

  // =====================================================================
  // 20 · SEGMENTATION AND TARGETING (first slide of Market)
  L.slide({
    hold: 7800,
    notes: notes(`Design thinking turned the research into one concept that answers every step of the outing, so the market section now asks who to serve first. We rated five segments from one to five on how often they go out, how much they spend, how large their groups are and how easily we can reach them, and college students and young professionals in friend groups score highest. Our first users are IIT Hyderabad students, and we launch in Sangareddy and Patancheru before moving into Hyderabad. Next, here is where HANGOUT sits against the alternatives.`, 'segmentation, targeting', ['segment ratings for all five segments']),
  });
  chrome();
  eyebrow('MARKET · SEGMENTATION AND TARGETING');
  title(['Students and young professionals in', 'friend groups are the first target.'], { w: 1680 });
  {
    const segs = [['College students', [5, 3, 5, 5]], ['Young professionals', [4, 5, 4, 4]], ['Families with young children', [3, 4, 3, 2]], ['Gamers and enthusiasts', [4, 3, 2, 2]], ['Office teams', [1, 4, 5, 1]]];
    const cols = ['FREQUENCY', 'SPEND', 'GROUP SIZE', 'REACH'];
    const cx0 = 520, cw = 140, ry = (r) => 470 + r * 92;
    add({ k: 'rect', name: 'thl', x: 104, y: ry(0) + 4, w: 1092, h: 176, r: 24, fill: C.cyl, line: { c: C.cy, w: 2 } });
    add({ k: 'rect', name: 'thlt', x: 1056, y: ry(0) - 12, w: 124, h: 30, r: 15, fill: CYG, t: 'TARGET', f: 'bold', sz: 15, ls: 0.12, c: C.white, align: 'c', va: 'm' });
    label('hseg', 'SEGMENT', 122, 420, 300);
    cols.forEach((c, j) => label(`hc${j}`, c, cx0 + j * cw, 420, cw, { align: 'c' }));
    label('hsc', 'SCORE', 1080, 420, 100, { align: 'c' });
    ['hseg', 'hc0', 'hc1', 'hc2', 'hc3', 'hsc'].forEach((n, i) => fx(n, 'fade', 250 + i * 60, 400));
    segs.forEach(([nm, v], r) => {
      const y = ry(r), tg = r < 2, t0 = 700 + r * 380;
      if (r > 1) { add({ k: 'line', name: `tl${r}`, x1: 120, y1: y, x2: 1180, y2: y, c: C.line, w: 1.5 }); fx(`tl${r}`, 'wipe', t0, 500, { dir: 'left' }); }
      text(`tn${r}`, nm, 122, y + 4, 380, 88, { f: tg ? 'semi' : 'body', sz: tg ? 25 : 23, c: tg ? C.ink : C.body, va: 'm', lh: 1.2 });
      fx(`tn${r}`, 'rise', t0, 550, { dy: 14 });
      v.forEach((val, j) => {
        for (let k = 0; k < 5; k++) {
          const n = `td${r}${j}${k}`;
          add({ k: 'oval', name: n, x: cx0 + j * cw + 19 + k * 21, y: y + 41, w: 14, h: 14, fill: k < val ? (tg ? C.cy : '9AA8B7') : C.line });
          fx(n, 'pop', t0 + 150 + j * 70 + k * 30, 300);
        }
      });
      const s = v.reduce((a, b) => a + b, 0);
      text(`ts${r}`, String(s), 1080, y + 4, 100, 88, { f: tg ? 'disp' : 'semi', sz: tg ? 34 : 26, c: tg ? C.cyt : C.body, align: 'c', va: 'm', lh: 1.1 });
      fx(`ts${r}`, 'scale', t0 + 500, 450, { from: 0.8 });
    });
    rise(['thl'], 2500, 600, 0); fx('thlt', 'pop', 2700, 450);
    L.sample('tsm', 120, 940, 2900);
    text('tsn', 'Ratings from 1 to 5; the score is their sum.', 212, 938, 800, 30, { sz: 17, c: C.mute, va: 'm', lh: 1.2 });
    fx('tsn', 'fade', 2900, 500);
    // the target
    add({ k: 'rect', name: 'tp', x: 1240, y: 410, w: 560, h: 560, r: 28, fill: C.surf });
    rise(['tp'], 3200, 700, 30);
    label('fu', 'FIRST USERS', 1276, 446, 480, { c: C.cyt });
    badge('fub', 'graduation-cap', 1276, 488, 64, 'solid');
    text('fut', 'IIT Hyderabad students', 1360, 488, 420, 64, { f: 'semi', sz: 27, c: C.ink, va: 'm', lh: 1.2 });
    fx('fu', 'fade', 3400, 400); [`fub`, `fub_i`].forEach((n) => fx(n, 'pop', 3500, 450)); fx('fut', 'rise', 3550, 600, { dy: 14 });
    label('la', 'LAUNCH AREA', 1276, 600, 480, { c: C.cyt });
    badge('la1', 'map-pin', 1276, 642, 56, 'tint');
    text('la1t', [{ t: 'Sangareddy and Patancheru\n', f: 'semi', sz: 24, c: C.ink }, { t: 'first', sz: 20, c: C.body }], 1350, 638, 430, 70, { lh: 1.3 });
    add({ k: 'line', name: 'lal', x1: 1304, y1: 706, x2: 1304, y2: 752, c: C.cy, w: 3, dash: 'dash' });
    badge('la2', 'map-pin', 1276, 758, 56, 'tint');
    text('la2t', [{ t: 'Hyderabad\n', f: 'semi', sz: 24, c: C.ink }, { t: 'next', sz: 20, c: C.body }], 1350, 754, 430, 70, { lh: 1.3 });
    fx('la', 'fade', 3900, 400); ['la1', 'la1_i'].forEach((n) => fx(n, 'pop', 4000, 450)); fx('la1t', 'fade', 4050, 450);
    fx('lal', 'wipe', 4350, 400, { dir: 'down' }); ['la2', 'la2_i'].forEach((n) => fx(n, 'pop', 4600, 450)); fx('la2t', 'fade', 4650, 450);
    label('nf', 'NOT THE FOCUS', 1276, 862, 480);
    text('nft', 'Office teams', 1276, 894, 480, 40, { f: 'semi', sz: 24, c: C.body, va: 'm', lh: 1.2 });
    fx('nf', 'fade', 5000, 400); fx('nft', 'fade', 5100, 400);
  }

  // =====================================================================
  // 21 · POSITIONING MAP
  L.slide({
    hold: 7800,
    notes: notes(`And for that target, HANGOUT takes a position no one else holds. On one axis, apps range from selling only a ticket or a slot to owning the whole outing; on the other, from charging venues commission to paying them upfront. The booking apps cluster at ticket-only and commission, while HANGOUT sits alone at whole outing and paid upfront: booking apps stop at the ticket, HANGOUT owns the whole outing. Next, how large is the market this position can reach?`, 'positioning, positioning map'),
  });
  chrome();
  eyebrow('MARKET · POSITIONING');
  title(['HANGOUT is positioned as the whole-outing', 'platform that pays venues upfront.'], { w: 1680 });
  {
    const X0 = 200, X1 = 1060, Y0 = 448, Y1 = 900, mx = (X0 + X1) / 2, my = (Y0 + Y1) / 2;
    add({ k: 'rect', name: 'pmq', x: mx, y: Y0, w: X1 - mx, h: my - Y0, r: 0, fill: C.cyl });
    add({ k: 'line', name: 'pmx', x1: X0, y1: my, x2: X1, y2: my, c: C.grey, w: 2 });
    add({ k: 'line', name: 'pmy', x1: mx, y1: Y0, x2: mx, y2: Y1, c: C.grey, w: 2 });
    fx('pmq', 'fade', 900, 600); fx('pmx', 'wipe', 300, 700, { dir: 'left' }); fx('pmy', 'wipe', 300, 700, { dir: 'up' });
    head('pmxh', X1 + 8, my, 0, 14, C.grey, 900); head('pmyh', mx, Y0 - 8, -Math.PI / 2, 14, C.grey, 900);
    text('ax1', 'Ticket or slot only', X0, my + 12, 300, 30, { f: 'semi', sz: 19, c: C.mute, lh: 1.1 });
    text('ax2', 'Whole outing', X1 - 300, my + 12, 300, 30, { f: 'semi', sz: 19, c: C.cyt, align: 'r', lh: 1.1 });
    text('ay1', 'Venues paid upfront', mx + 16, Y0 - 14, 300, 30, { f: 'semi', sz: 19, c: C.cyt, lh: 1.1 });
    text('ay2', 'Venues pay commission', mx + 16, Y1 - 28, 300, 30, { f: 'semi', sz: 19, c: C.mute, lh: 1.1 });
    ['ax1', 'ax2', 'ay1', 'ay2'].forEach((n) => fx(n, 'fade', 1000, 450));
    const apps = [['Playo', 250, 742], ['Swiggy Scenes', 300, 806], ['District', 470, 752], ['BookMyShow', 380, 864]];
    apps.forEach(([n, x, y], i) => {
      add({ k: 'oval', name: `ap${i}`, x: x - 13, y: y - 13, w: 26, h: 26, fill: '9AA8B7' });
      text(`apt${i}`, n, x + 22, y - 16, 220, 32, { f: 'semi', sz: 20, c: C.body, va: 'm', lh: 1.1 });
      fx(`ap${i}`, 'pop', 1400 + i * 200, 420); fx(`apt${i}`, 'fade', 1450 + i * 200, 420);
    });
    add({ k: 'oval', name: 'hg', x: 930 - 32, y: 540 - 32, w: 64, h: 64, fill: CYG, sh: 'glow' });
    add({ k: 'text', name: 'hgt', x: 640, y: 512, w: 250, h: 56, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 36, ls: -0.02, c: C.ink, align: 'r', va: 'm' });
    fx('hg', 'pop', 2400, 600); fx('hg', 'pulse', 3100, 900, { by: 1.08 }); fx('hgt', 'rise', 2500, 600, { dy: 14 });
    L.source('pms', 'Placement is qualitative, from public information, December 2026.', 120, 938, 940, 3000);
    // how to read it, and the line
    [['route', 'tint', 'Whole outing', 'Plans, books and rewards the whole trip'], ['hand-coins', 'deep', 'Paid upfront', 'Buys venue hours ahead, with no commission']].forEach(([ic, st, h, d], i) => {
      const y = 430 + i * 140, t0 = 3300 + i * 350;
      badge(`rb${i}`, ic, 1180, y, 72, st);
      text(`rt${i}`, [{ t: h + '\n', f: 'semi', sz: 28, c: C.ink }, { t: d, sz: 22, c: C.body }], 1276, y - 4, 520, 120, { lh: 1.36 });
      [`rb${i}`, `rb${i}_i`].forEach((n) => fx(n, 'pop', t0, 450)); fx(`rt${i}`, 'rise', t0 + 80, 600, { dy: 16 });
    });
    add({ k: 'rect', name: 'pl', x: 1180, y: 740, w: 620, h: 230, r: 28, fill: INKG, sh: 'card' });
    label('pll', 'POSITIONING LINE', 1216, 772, 500, { c: C.sky });
    text('plt', 'Booking apps stop at the ticket.\nHANGOUT owns the whole outing.', 1216, 812, 570, 120, { f: 'semi', sz: 32, c: C.white, lh: 1.3 });
    fx('pl', 'pop', 4300, 600); rise(['pll', 'plt'], 4500, 700, 18);
  }

  // =====================================================================
  // 22 · MARKET SIZE (reference nested circles)
  L.slide({
    hold: 7600,
    notes: notes(`Therefore we sized the reachable market bottom-up, from people to outings to spend. Inside the industry range shown earlier, Hyderabad's serviceable market is about ₹1,200 crore: about 25 lakh people aged 18 to 30, six outings a year, ₹800 an outing. In year one we can obtain about ₹21.6 lakh, from about 4,500 IITH and nearby students, 30% adoption and four outings of ₹400 each. Next, the competition for that spend, starting with the strongest rival.`, 'market size: TAM, SAM, SOM', ['Hyderabad serviceable market ≈ ₹1,200 Cr and its inputs (25 lakh people, 6 outings, ₹800)', 'year-one obtainable market ≈ ₹21.6 lakh and its inputs (4,500 students, 30% adoption, 4 outings, ₹400)']),
  });
  chrome();
  eyebrow('MARKET · SIZING');
  title(['The obtainable market starts small', 'inside a very large industry.']);
  {
    const cx = 470, bot = 990;
    const circ = [['tam', 600, C.cyl, 'TAM', 'India', C.ink], ['sam', 404, C.cyl2, 'SAM', '₹1,200 Cr', C.ink], ['som', 168, CYG, 'SOM', '₹21.6 L', C.white]];
    circ.forEach(([id, dd, f], i) => {
      add({ k: 'oval', name: id, x: cx - dd / 2, y: bot - dd, w: dd, h: dd, fill: f, sh: i === 2 ? 'glow' : undefined });
      fx(id, 'scale', 300 + i * 320, 900, { from: 0.5 });
    });
    circ.forEach(([id, dd, f, l, v, tc], i) => {
      const top = bot - dd, ly = i === 2 ? top + 40 : top + 34;
      add({ k: 'text', name: id + 'l', x: cx - 200, y: ly, w: 400, h: i === 2 ? 90 : 100, t: [{ t: l + '\n', f: 'bold', sz: i === 2 ? 15 : 18, ls: 0.14, c: i === 2 ? C.white : C.cyt }, { t: v, f: 'disp', sz: i === 2 ? 34 : 46, ls: -0.02, c: tc }], f: 'body', sz: 18, align: 'c', lh: 1.15 });
      fx(id + 'l', 'fade', 700 + i * 320, 500);
    });
    fx('som', 'pulse', 2000, 900, { by: 1.06 });
    const rows = [[C.cyl, 'TAM · Indoor amusement in India', 'The industry range shown earlier', null],
      [C.cyl2, 'SAM · Hyderabad, ages 18–30', 'About 25 lakh people × 6 outings a year × ₹800', 'sam'],
      [C.cy, 'SOM · Year one, IITH and nearby', 'About 4,500 students × 30% adoption × 4 outings × ₹400', 'som']];
    rows.forEach(([col, h, dd, sm], i) => {
      const y = 420 + i * 150, t0 = 600 + i * 320;
      add({ k: 'oval', name: `mk${i}`, x: 900, y: y + 8, w: 24, h: 24, fill: col, line: i === 2 ? null : { c: C.cyl2, w: 2 } });
      add({ k: 'text', name: `mt${i}`, x: 944, y, w: 860, h: 120, t: [{ t: h + '\n', f: 'semi', sz: 26, c: C.ink }, { t: dd, sz: 22, c: C.body }], f: 'body', sz: 22, lh: 1.36, pGap: 3 });
      fx(`mk${i}`, 'pop', t0, 450); fx(`mt${i}`, 'rise', t0 + 40, 700, { dy: 22 });
      if (sm) L.sample(`ms${i}`, 944 + Math.ceil(L.tw(h, 26, 'semi')) + 16, y + 4, t0 + 400);
    });
    add({ k: 'rect', name: 'proof', x: 900, y: 880, w: 900, h: 100, r: 22, fill: C.surf });
    add({ k: 'icon', name: 'proof_i', x: 926, y: 912, s: 36, icon: 'calculator', c: C.cyd, sw: 2.2 });
    text('proof_t', 'Built bottom-up: people × outings a year × spend per outing.', 984, 880, 790, 100, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.3 });
    ['proof', 'proof_i', 'proof_t'].forEach((n) => fx(n, 'rise', 1800, 700, { dy: 20 }));
  }

  // =====================================================================
  // 23 · COMPETITION (reference comparison matrix, 7 columns × 5 rows)
  L.slide({
    hold: 8400,
    notes: notes(`But the strongest rival for that spend is not an app: it is staying home, because travel, and time against money, make the sofa the easy choice. The booking apps are large, from District's ₹3,259 crore of orders in one quarter to Playo's 5 million players, yet each sells a ticket or a slot. None shows the live crowd, plans the whole outing with a group split, rewards the ride and food, or pays venues upfront, and that is the gap HANGOUT fills. Next, how we reach the first users, and how each booking brings the next.`, 'competitor and substitute analysis'),
  });
  chrome();
  eyebrow('MARKET · COMPETITION');
  title(['The strongest rival is staying home; booking apps', 'sell tickets but none plans the whole outing.'], { w: 1680 });
  {
    const cols = ['hangout', 'Staying home', 'Walking in', 'District', 'BookMyShow', 'Swiggy Scenes', 'Playo'];
    const rows = ['Activity venues', 'Live crowd and wait', 'Whole-outing planner with group split', 'Rewards for ride and food', 'Venue paid upfront, 0% commission'];
    const V = [['y', 'y', 'y', 'y', 'y'], ['n', 'n', 'n', 'n', 'n'], ['y', 'n', 'n', 'n', ['p', 'paid on the day']],
      [['p', 'some listed'], 'n', 'n', 'n', 'n'], [['p', 'some listed'], 'n', 'n', 'n', 'n'], [['p', 'events only'], 'n', 'n', 'n', 'n'], [['p', 'sports only'], 'n', 'n', 'n', 'n']];
    const x0 = 520, cw = 182, ry = (r) => 474 + r * 86, rh = 86;
    add({ k: 'rect', name: 'hcol', x: x0 + 10, y: 400, w: cw - 20, h: 530, r: 28, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'card' });
    fx('hcol', 'rise', 300, 750, { dy: 30 });
    add({ k: 'rect', name: 'scol', x: x0 + cw + 10, y: 400, w: cw - 20, h: 530, r: 28, fill: null, line: { c: C.faint, w: 2, dash: 'dash' } });
    fx('scol', 'fade', 500, 500);
    text('why', 'People stay home for two reasons: travel, and time versus money.', 122, 404, 370, 66, { f: 'semi', sz: 19, c: C.ink, lh: 1.3, va: 'm' });
    fx('why', 'fade', 700, 500);
    cols.forEach((c, i) => {
      const t = i === 0 ? [{ t: 'hangout' }, { t: '.', c: C.cy }] : i === 1 ? [{ t: 'Staying home\n', f: 'semi', sz: 20, c: C.ink }, { t: 'STRONGEST RIVAL', f: 'bold', sz: 13, ls: 0.1, c: C.cyt }] : c;
      text(`ch${i}`, t, x0 + i * cw, 404, cw, 66, { f: i === 0 ? 'disp' : 'semi', sz: i === 0 ? 30 : 20, c: i === 0 ? C.ink : C.mute, align: 'c', va: 'm', lh: 1.2 });
      fx(`ch${i}`, 'fade', 400 + i * 100, 450);
    });
    rows.forEach((h, r) => {
      add({ k: 'line', name: `hl${r}`, x1: 120, y1: ry(r), x2: 1800, y2: ry(r), c: C.line, w: 1.5 });
      fx(`hl${r}`, 'wipe', 500 + r * 100, 700, { dir: 'left' });
      maxLines(`rl${r}`, h, 22, 'semi', 372, 2);
      text(`rl${r}`, h, 120, ry(r), 380, rh, { f: 'semi', sz: 22, c: C.ink, va: 'm', lh: 1.25 });
      fx(`rl${r}`, 'rise', 700 + r * 160, 600, { dy: 18 });
      cols.forEach((c, i) => {
        const v = V[i][r], cx = x0 + i * cw + cw / 2, cyy = ry(r) + rh / 2, id = `mk${r}_${i}`;
        const t0 = i === 0 ? 1000 + r * 180 : 1900 + r * 90 + i * 40;
        if (v === 'y') {
          const dd = i === 0 ? 46 : 38;
          add({ k: 'oval', name: id, x: cx - dd / 2, y: cyy - dd / 2, w: dd, h: dd, fill: i === 0 ? CYG : C.grey2, sh: i === 0 ? 'glow' : undefined });
          add({ k: 'icon', name: id + 'i', x: cx - dd * 0.27, y: cyy - dd * 0.27, s: dd * 0.54, icon: 'check', c: i === 0 ? C.white : C.body, sw: 3 });
          fx(id, 'pop', t0, 480); fx(id + 'i', 'pop', t0 + 60, 480);
        } else if (v === 'n') {
          add({ k: 'rect', name: id, x: cx - 12, y: cyy - 1.5, w: 24, h: 3, r: 1.5, fill: C.faint });
          fx(id, 'fade', t0, 400);
        } else {
          add({ k: 'path', name: id, x: cx - 17, y: cyy - 28, w: 34, h: 34, geom: 'custom', vb: [34, 34], paths: [{ d: 'M17 2A15 15 0 1 1 17 32A15 15 0 1 1 17 2Z', fill: false }, { d: 'M17 2A15 15 0 0 0 17 32Z', stroke: false }], fill: C.mute, line: { c: C.mute, w: 2.5 } });
          text(id + 't', v[1], cx - cw / 2, cyy + 8, cw, 28, { sz: 16, c: C.mute, align: 'c', lh: 1.2 });
          fx(id, 'pop', t0, 450); fx(id + 't', 'fade', t0 + 80, 400);
        }
      });
    });
    add({ k: 'line', name: 'hl5', x1: 120, y1: ry(5), x2: 1800, y2: ry(5), c: C.line, w: 1.5 });
    fx('hl5', 'wipe', 1000, 700, { dir: 'left' });
    // footer: the booking apps' scale, under their own columns
    label('fl', 'THEIR SCALE', x0 + 2 * cw, 936, cw - 16, { align: 'r' });
    fx('fl', 'fade', 3000, 400);
    add({ k: 'oval', name: 'lg0', x: 122, y: 942, w: 16, h: 16, fill: C.grey2 });
    text('lg0t', 'Yes', 146, 934, 80, 32, { sz: 16, c: C.mute, va: 'm', lh: 1.1 });
    add({ k: 'path', name: 'lg1', x: 216, y: 942, w: 16, h: 16, geom: 'custom', vb: [16, 16], paths: [{ d: 'M8 1A7 7 0 1 1 8 15A7 7 0 1 1 8 1Z', fill: false }, { d: 'M8 1A7 7 0 0 0 8 15Z', stroke: false }], fill: C.mute, line: { c: C.mute, w: 1.6 } });
    text('lg1t', 'Partly', 240, 934, 90, 32, { sz: 16, c: C.mute, va: 'm', lh: 1.1 });
    add({ k: 'rect', name: 'lg2', x: 122, y: 984, w: 16, h: 3, r: 1.5, fill: C.faint });
    text('lg2t', 'No, or not public (Dec 2026)', 146, 970, 360, 32, { sz: 16, c: C.mute, va: 'm', lh: 1.1 });
    ['lg0', 'lg0t', 'lg1', 'lg1t', 'lg2', 'lg2t'].forEach((n) => fx(n, 'fade', 3000, 400));
    [[3, '₹3,259 Cr', 'orders, Jul–Sep 2026, +58%'], [4, '₹1,869 Cr', 'income, FY25'], [5, '₹1,529 Cr', 'order value with Dineout, Apr–Jun 2026'], [6, '5M+', 'players, sports only']].forEach(([i, n, s], k) => {
      const x = x0 + i * cw;
      text(`fn${k}`, [{ t: n + '\n', f: 'semi', sz: 21, c: C.ink }, { t: s, sz: 15, c: C.mute }], x + 4, 934, cw - 8, 80, { align: 'c', lh: 1.25 });
      fx(`fn${k}`, 'rise', 3150 + k * 150, 500, { dy: 12 });
    });
  }

  // =====================================================================
  // 24 · GO-TO-MARKET AND GROWTH LOOP (reference cycle style)
  L.slide({
    hold: 9000,
    notes: notes(`Therefore the go-to-market starts with channels we own, under one message: more than movies, the whole outing, sorted. Venue counter QRs and the priority line route walk-ins to the app, joined by campus fests, Ride + Play with a ride partner, and a documentary followed by creators. Then every booking feeds a loop: invites go out, farther venues show a lower price so a friend near the venue books for the group, and that friend becomes a new user, under a monthly discount cap and measured by users acquired through a friend's booking. That brings us to the promise HANGOUT makes to both sides.`, 'communication strategy, go-to-market, growth strategy'),
  });
  chrome();
  eyebrow('MARKET · GO-TO-MARKET');
  title(['Owned channels bring the first users,', 'and every booking brings the next.'], { w: 1680 });
  {
    add({ k: 'rect', name: 'cmp', x: 120, y: 404, w: 1680, h: 62, r: 31, fill: INKG });
    add({ k: 'icon', name: 'cmpi', x: 152, y: 420, s: 30, icon: 'megaphone', c: C.sky, sw: 2.2 });
    label('cmpl', 'CAMPAIGN', 198, 421, 160, { c: C.sky });
    text('cmpt', 'More than movies. The whole outing, sorted.', 360, 404, 1300, 62, { f: 'semi', sz: 27, c: C.white, va: 'm', lh: 1.2 });
    fx('cmp', 'pop', 300, 550); fx('cmpi', 'pop', 450, 450); fx('cmpl', 'fade', 500, 400); fx('cmpt', 'rise', 550, 650, { dy: 12 });
    // entry channels
    label('chl', 'WHERE THE FIRST USERS COME FROM', 122, 494, 560, { c: C.cyt });
    fx('chl', 'fade', 1000, 400);
    const ch = [['qr-code', 'Venue counter QR and priority line', 'Walk-ins are routed to the app'], ['tent', 'Campus fests', 'Games booked only on HANGOUT'], ['car', 'Ride + Play', 'With a ride partner (pitch planned)'], ['clapperboard', 'Documentary, then creators', 'On India’s arcade culture']];
    const yc = [];
    ch.forEach(([ic, h, s], i) => {
      const y = 530 + i * 114, t0 = 1150 + i * 260;
      yc.push(y + 50);
      add({ k: 'rect', name: `cc${i}`, x: 120, y, w: 560, h: 100, r: 24, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(`cb${i}`, ic, 144, y + 22, 56, 'tint');
      maxLines(`ct${i}`, h, 23, 'semi', 440, 1);
      text(`ct${i}`, [{ t: h + '\n', f: 'semi', sz: 23, c: C.ink }, { t: s, sz: 19, c: C.body }], 218, y + 14, 450, 76, { lh: 1.32 });
      rise([`cc${i}`, `cb${i}`, `cb${i}_i`, `ct${i}`], t0, 650, 22);
      add({ k: 'line', name: `cl${i}`, x1: 680, y1: y + 50, x2: 740, y2: y + 50, c: C.cy, w: 3 });
      fx(`cl${i}`, 'wipe', 2300, 300, { dir: 'left' });
    });
    const cx = 1300, cy = 749, R = 160, D = 84;
    add({ k: 'line', name: 'bus', x1: 740, y1: yc[0], x2: 740, y2: yc[3], c: C.cy, w: 3 });
    add({ k: 'line', name: 'main', x1: 740, y1: cy, x2: cx - R - D / 2 - 14, y2: cy, c: C.cy, w: 3 });
    fx('bus', 'wipe', 2550, 350, { dir: 'down' }); fx('main', 'wipe', 2850, 500, { dir: 'left' });
    head('mainh', cx - R - D / 2 - 4, cy, 0, 16, C.cy, 3300);
    text('mainl', 'FIRST USERS', 780, cy + 10, 260, 28, { f: 'bold', sz: 15, ls: 0.14, c: C.cyt, lh: 1.1 });
    fx('mainl', 'fade', 3200, 400);
    // the loop
    add({ k: 'oval', name: 'ring', x: cx - R, y: cy - R, w: 2 * R, h: 2 * R, fill: null, line: { c: C.line, w: 3 } });
    fx('ring', 'fade', 3300, 500);
    const P = (a, r = R) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
    const vb = [2 * R + 40, 2 * R + 40], ox = cx - R - 20, oy = cy - R - 20;
    const loc = ([x, y]) => `${(x - ox).toFixed(1)} ${(y - oy).toFixed(1)}`;
    let d = '', hd = '';
    for (const a of [-90, 0, 90, 180]) d += `M${loc(P(a + 21))} A${R} ${R} 0 0 1 ${loc(P(a + 69))} `;
    add({ k: 'path', name: 'arcs', x: ox, y: oy, w: vb[0], h: vb[1], geom: 'custom', vb, paths: [{ d, fill: false }], fill: null, line: { c: C.cy, w: 5, round: true } });
    for (const a of [-90, 0, 90, 180]) {
      const a1 = a + 69, [x, y] = P(a1), t = ((a1 + 90) * Math.PI) / 180;
      const tip = [x + 11 * Math.cos(t), y + 11 * Math.sin(t)], n = [Math.cos(t + Math.PI / 2), Math.sin(t + Math.PI / 2)];
      const b1 = [x - 7 * Math.cos(t) + 10 * n[0], y - 7 * Math.sin(t) + 10 * n[1]], b2 = [x - 7 * Math.cos(t) - 10 * n[0], y - 7 * Math.sin(t) - 10 * n[1]];
      hd += `M${loc(tip)} L${loc(b1)} L${loc(b2)} Z `;
    }
    add({ k: 'path', name: 'heads', x: ox, y: oy, w: vb[0], h: vb[1], geom: 'custom', vb, paths: [{ d: hd }], fill: C.cy, line: null });
    fx('arcs', 'wheel', 3500, 1800); fx('heads', 'wheel', 3500, 1800);
    add({ k: 'text', name: 'hub', x: cx - 120, y: cy - 34, w: 240, h: 68, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 40, ls: -0.03, c: C.ink, align: 'c', va: 'm' });
    fx('hub', 'scale', 3400, 700, { from: 0.85 });
    const nodes = [['calendar-check', 'A friend books an outing', -90, { x: cx - 220, y: 498, w: 440, h: 44, align: 'c', va: 'b' }],
      ['send', 'Group invites go out', 0, { x: cx + R + D / 2 + 14, y: cy - 22, w: 300, h: 44, align: 'l', va: 'm' }],
      ['map-pin', 'A friend near the venue books', 90, { x: cx - 220, y: cy + R + D / 2 + 8, w: 440, h: 40, align: 'c', va: 't' }],
      ['user-plus', 'A new user joins', 180, { x: cx - R - D / 2 - 250, y: cy - 52, w: 236, h: 40, align: 'r', va: 'b' }]];
    nodes.forEach(([ic, h, a, b], i) => {
      const [x, y] = P(a), t0 = 3500 + i * 450;
      badge(`ln${i}`, ic, x - D / 2, y - D / 2, D, 'ring');
      text(`lt${i}`, h, b.x, b.y, b.w, b.h, { f: 'semi', sz: 22, c: C.ink, align: b.align, va: b.va, lh: 1.2 });
      fx(`ln${i}`, 'pop', t0, 500); fx(`ln${i}_i`, 'pop', t0 + 60, 500); fx(`lt${i}`, 'rise', t0 + 120, 600, { dy: 14 });
    });
    // rules of the loop
    [['MONTHLY CAP', 'Total discount is capped each month', 512], ['MEASURE', 'Users acquired through a friend’s booking', 604], ['DISTANCE-BASED PRICING', 'Farther venues show a lower price, so a friend nearby books', 834]].forEach(([l, t, y], i) => {
      text(`rr${i}`, [{ t: l + '\n', f: 'bold', sz: 15, ls: 0.14, c: C.cyt }, { t, sz: 20, c: C.ink }], 1540, y, 262, i === 2 ? 112 : 84, { lh: 1.32 });
      fx(`rr${i}`, 'fade', 5400 + i * 250, 450);
    });
  }

  // =====================================================================
  // 25 · VALUE PROPOSITION STATEMENT (first slide of Value proposition; the heading is the statement)
  L.slide({
    hold: 9000,
    notes: notes(`The market section gave us a first target, an empty position and a way to reach it, so here is the promise in one line. For friend groups who want more than movies but find going out hard to plan, HANGOUT plans and books the whole outing below the walk-in price; unlike booking apps, it pays venues upfront and turns every outing into rewards and memories. Three proof points carry it: ₹200 an hour against ₹250 walking in, zero commission with venues paid upfront, and Adrenals that convert to ride credit, food coupons and money off. Next, the customer side of this promise in detail.`, 'unique value proposition, value proposition statement'),
  });
  chrome();
  eyebrow('VALUE PROPOSITION · STATEMENT');
  title(['The whole outing, planned in one app:', 'cheaper than walking in, rewarded for going out,', 'and venues paid upfront.'], { w: 1680, maxLines: 3 });
  {
    const k = (t) => ({ t, f: 'semi', c: C.ink });
    const s1 = [k('For '), { t: 'friend groups of students and young professionals who want more than movies but find going out hard to plan, ' }, k('HANGOUT is '), { t: 'the outing app that finds the place, shows the crowd, plans and splits the outing, and books it below the walk-in price.' }];
    const s2 = [k('Unlike '), { t: 'booking apps that stop at the ticket and charge venues commission, ' }, k('HANGOUT '), { t: 'buys venue hours upfront and turns every outing into rewards that pay for the ride and food, and memories that stay.' }];
    const plain = (r) => r.map((x) => x.t).join('');
    const n1 = nLines(plain(s1), 25, 'body', 1660), n2 = nLines(plain(s2), 25, 'body', 1660), lh = 25 * 1.48;
    text('stmt1', s1, 120, 494, 1680, Math.ceil(n1 * lh) + 8, { sz: 25, lh: 1.48 });
    const y2 = 494 + Math.ceil(n1 * lh) + 18;
    text('stmt2', s2, 120, y2, 1680, Math.ceil(n2 * lh) + 8, { sz: 25, lh: 1.48 });
    fx('stmt1', 'fade', 900, 700); fx('stmt2', 'fade', 2100, 700);
    if (y2 + n2 * lh > 740) L.warn.push(`slide ${L.SI}: statement runs to ${Math.round(y2 + n2 * lh)}`);
    const cards = [['indian-rupee', 'solid', [{ t: '₹200', f: 'disp', sz: 64, c: C.ink, ls: -0.03 }, { t: ' an hour', f: 'semi', sz: 26, c: C.ink }], 'vs ₹250 walking in'],
      ['hand-coins', 'deep', [{ t: '0%', f: 'disp', sz: 64, c: C.ink, ls: -0.03 }, { t: ' commission', f: 'semi', sz: 26, c: C.ink }], 'Venues paid upfront for their hours'],
      ['flask-round', 'solid', [{ t: 'Adrenals', f: 'disp', sz: 56, c: C.ink, ls: -0.03 }], 'Convert to ride credit, food coupons and money off']];
    cards.forEach(([ic, st, big, sub], i) => {
      const x = 120 + i * 573, t0 = 3200 + i * 350;
      add({ k: 'rect', name: `vc${i}`, x, y: 764, w: 534, h: 206, r: 28, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
      badge(`vb${i}`, ic, x + 32, 796, 64, st);
      text(`vv${i}`, big, x + 112, 786, 410, 84, { va: 'm', lh: 1.1 });
      maxLines(`vs${i}`, sub, 21, 'body', 462, 2);
      text(`vs${i}`, sub, x + 34, 884, 470, 64, { sz: 21, lh: 1.36 });
      rise([`vc${i}`], t0, 650, 26); [`vb${i}`, `vb${i}_i`].forEach((n) => fx(n, 'pop', t0 + 150, 450));
      fx(`vv${i}`, 'scale', t0 + 200, 600, { from: 0.9 }); fx(`vs${i}`, 'fade', t0 + 350, 450);
    });
  }
};
