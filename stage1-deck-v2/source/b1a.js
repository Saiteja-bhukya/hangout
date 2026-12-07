// Batch 1, slides 1–8 (Act 1: why they don't meet).
'use strict';
module.exports = (L) => {
  const { C } = L;
  const T = L.text, R = L.rect, fx = L.fx;
  const FADE = { type: 'fade', dur: 700 }, MORPH = { type: 'morph', dur: 900 };

  // ================================================================ 1 cover
  L.slide({ transition: FADE, notes: L.notes(
    'Good morning, everyone. I am Sai Teja Bhukya, and my thesis is HANGOUT, a gamified ecosystem for real-world entertainment. It helps friend groups go out for real-world fun, like arcades, bowling and go-karting, and it helps those venues fill their empty hours. My thesis guide is Dr. Jayshree Pattnaik, and my technical guide is Dr. Anusmita Das from the Department of Design. Let me start with how this idea began.',
    'title') });
  R('!!bar', 0, 0, 1920, 96, { fill: C.cy });
  T('band_l', 'M.Tech thesis, Stage 1: Concept Testing', 112, 0, 900, 96, { f: 'lab', sz: 24, ls: 0.08, caps: true, c: C.ink, va: 'm', lh: 1 });
  T('band_r', '11 December 2026', 1324, 0, 500, 96, { f: 'lab', sz: 24, ls: 0.08, caps: true, c: C.ink, va: 'm', align: 'r', lh: 1 });
  R('edge', 0, 96, 16, 984, { fill: C.ink });
  L.video('vid_cover', 'cover2', 960, 96, 960, 984, 'A location pin drops on a city map, five friends converge on it and nine nearby activities light up around them: arcade, go-karting, bowling, box cricket, VR gaming, laser tag, escape room, trampoline and game zone.');
  fx('vid_cover', 'play', 0);
  let tsz = 200;
  while (L.tw('Hangout.', tsz, 'disp', -0.03) > 800) tsz -= 4;
  T('cv_title', [{ t: 'Hangout' }, { t: '.', c: C.cy }], 104, 236, 840, Math.round(tsz * 1.12), { f: 'disp', sz: tsz, ls: -0.03, c: C.ink, lh: 1, va: 'm' });
  T('cv_sub', 'A gamified ecosystem\nfor real-world entertainment', 112, 478, 820, 120, { f: 'sgm', sz: 46, c: C.ink, lh: 1.15, ls: -0.01 });
  R('cv_rule', 112, 640, 96, 6, { fill: C.cy, r: 3 });
  T('cv_name', [{ t: 'Sai Teja Bhukya', f: 'disp', sz: 34, c: C.ink }, { t: '\nEM25MTECH11005', sz: 26 }, { t: '\nM.Tech Techno-Entrepreneurship, IIT Hyderabad', sz: 26 }], 112, 672, 820, 132, { lh: 1.4 });
  T('cv_guides', [{ t: 'Thesis guide: ', f: 'semi', c: C.ink }, { t: 'Dr. Jayshree Pattnaik' }, { t: '\nTechnical guide: ', f: 'semi', c: C.ink }, { t: 'Dr. Anusmita Das, Department of Design' }], 112, 830, 820, 100, { lh: 1.45 });
  fx('cv_title', 'rise', 100, 600, { dy: 30 });
  fx('cv_sub', 'rise', 250, 500, { dy: 20 });
  fx('cv_rule', 'wipe', 450, 400, { dir: 'left' });
  fx('cv_name', 'rise', 500, 500, { dy: 16 });
  fx('cv_guides', 'rise', 620, 500, { dy: 16 });

  // ================================================================ 2 Lulu Mall
  L.slide({ transition: MORPH, notes: L.notes(
    'Before HANGOUT, every outing started with phone calls to venues, asking about the crowd and the rates, and after playing nothing was kept. In May 2025, I organised an arcade meetup at Lulu Mall, and 50 to 60 people came, each with ₹400 of tokens. Everyone played and called it the best meetup ever, but there was no plan for food, I paid for it myself, and getting there was a hassle. The most important line was this: they said they would pay with their own money next time. That one evening is where HANGOUT started.',
    'background, idea origin',
    ['the three quotes under the photo ("Best meetup ever.", "Next time, we\'ll pay for it ourselves.", "Where do we eat after this?") are sample text until you send the real ones']) });
  // numbers first (their masks must sit under everything else)
  L.odo('s2a', '50–60+', 96, 520, 104, { d: 350 });
  L.odo('s2b', '₹400', 560, 520, 104, { d: 450 });
  T('s2a_c', 'people came', 96, 650, 400, 36, { va: 'm', lh: 1 });
  T('s2b_c', 'of tokens each', 560, 650, 400, 36, { va: 'm', lh: 1 });
  L.bar(); L.num(); L.evidence(1, { d: 700 });
  L.title('It started on a Saturday at Lulu Mall.');
  R('s2_sp', 96, 236, 6, 150, { fill: C.cy, r: 3 });
  T('s2_spl', 'Before any of this', 128, 232, 600, 32, { f: 'lab', sz: 24, ls: 0.08, caps: true, c: C.teal, va: 'm', lh: 1 });
  T('s2_spt', 'I had to phone venues to ask about crowds and rates. Waiting lists lived in a notebook. After we played, nothing was kept: no scores, no photos.', 128, 272, 740, 120, { sz: 26 });
  L.label('s2_ml', 'May 2025, Lulu Mall, Hyderabad', 96, 474);
  const outs = [
    ['circle-check', C.cy, 'Everyone played, and called it the best meetup ever.'],
    ['circle-minus', C.ink, 'No plan for food. I paid for it myself.'],
    ['circle-minus', C.ink, 'Getting there was a hassle.'],
    ['circle-check', C.cy, 'They said they would pay with their own money next time.'],
  ];
  outs.forEach(([ic, c, t], i) => {
    const y = 720 + i * 66;
    L.icon(`s2o${i}i`, ic, 96, y + 6, 34, c, 2.4);
    T(`s2o${i}`, t, 146, y, 760, 46, { sz: 26, c: C.ink, va: 'm', lh: 1.2 });
    fx(`s2o${i}i`, 'pop', 520 + i * 90, 350); fx(`s2o${i}`, 'rise', 520 + i * 90, 420, { dy: 12 });
  });
  // photo area
  R('s2_ph', 960, 236, 864, 500, { r: 28, fill: C.cyc, line: { c: C.cyl, w: 2, dash: 'dash' } });
  L.icon('s2_phi', 'image', 1360, 410, 64, C.teal, 1.8);
  T('s2_pht', 'Meetup photo, Lulu Mall, May 2025', 960, 494, 864, 40, { f: 'semi', c: C.teal, align: 'c', va: 'm', lh: 1 });
  T('s2_phs', 'Place your photo here', 960, 538, 864, 36, { sz: 24, c: C.quiet, align: 'c', va: 'm', lh: 1 });
  const quotes = ['“Best meetup ever.”', '“Next time, we’ll pay for it ourselves.”', '“Where do we eat after this?”'];
  quotes.forEach((q, i) => {
    const x = 960 + i * 296;
    R(`s2q${i}`, x, 768, 272, 196, { r: 20, fill: C.white, line: { c: C.hair, w: 1.5 } });
    L.icon(`s2q${i}i`, 'quote', x + 24, 790, 30, C.cy, 2.2);
    T(`s2q${i}t`, q, x + 24, 832, 228, 120, { f: 'semi', sz: 26, c: C.ink, lh: 1.25 });
    L.sample(`s2q${i}s`, x + 260, 782);
    fx(`s2q${i}`, 'rise', 600 + i * 100, 450, { dy: 18 }); fx(`s2q${i}i`, 'fade', 650 + i * 100, 300); fx(`s2q${i}t`, 'fade', 650 + i * 100, 400); fx(`s2q${i}s`, 'fade', 800 + i * 100, 300);
  });
  L.src('Source: meetup organised by the founder, Lulu Mall, Hyderabad, May 2025.');
  fx('s2_sp', 'wipe', 150, 400, { dir: 'up' }); fx('s2_spl', 'fade', 150, 400); fx('s2_spt', 'rise', 200, 450, { dy: 14 });
  fx('s2_ml', 'fade', 300, 400); fx('s2a_c', 'fade', 500, 400); fx('s2b_c', 'fade', 600, 400);
  fx('s2_ph', 'rise', 150, 500, { dy: 20 }); fx('s2_phi', 'fade', 350, 400); fx('s2_pht', 'fade', 400, 400); fx('s2_phs', 'fade', 450, 400);

  // ================================================================ 3 one Tuesday evening
  L.slide({ transition: FADE, notes: L.notes(
    'Now picture one Tuesday evening. On one side, Arjun and his friends are on the sofa, scrolling, asking "where do we even go?" Across town, Ravi\'s game zone is open, lit and completely empty. Our biggest competitor is not another app; it is the sofa, because the trip feels long and the time does not feel worth the money. Every outing has five steps, find, plan, travel, play and remember, and today both sides are stuck at the very first one.',
    'problem statement') });
  L.bar(); L.num(); L.evidence(1);
  L.title('One Tuesday evening, two sides of the same problem.');
  L.video('vid_sofa', 'sofa', 96, 230, 852, 470, 'Tuesday 7:40 pm: four friends on a sofa, each scrolling a phone, under a speech bubble that reads "where do we even go?"', { geom: 'roundRect', r: 28 });
  L.video('vid_idle', 'idle', 972, 230, 852, 470, 'The same Tuesday at 7:40 pm: an open game zone with five arcade machines, an air-hockey table and a counter with a notebook, and nobody playing.', { geom: 'roundRect', r: 28 });
  fx('vid_sofa', 'rise', 100, 500, { dy: 20 }); fx('vid_idle', 'rise', 220, 500, { dy: 20 });
  fx('vid_sofa', 'play', 400); fx('vid_idle', 'play', 520);
  L.label('s3_ll', 'Arjun’s friend group, at home', 96, 724);
  T('s3_lt', 'Four friends, four phones, no plan. Staying in wins: the trip feels long, and the evening never feels worth the money.', 96, 762, 852, 80, { sz: 26, lh: 1.3 });
  L.label('s3_rl', 'Ravi’s game zone, across town', 972, 724, { c: C.or });
  T('s3_rt', 'Open, lit and ready. Every machine is idle, and the waiting list in the notebook is empty.', 972, 762, 852, 80, { sz: 26, lh: 1.3 });
  L.stag([['s3_ll', 's3_lt'], ['s3_rl', 's3_rt']], 450, 120, 'rise', 450, { dy: 12 });
  T('s3_ol', 'Every outing, for both of them', 0, 868, 1920, 32, { f: 'lab', sz: 24, ls: 0.08, caps: true, c: C.teal, align: 'c', va: 'm', lh: 1 });
  fx('s3_ol', 'fade', 650, 400);
  L.outing(['off', 'off', 'off', 'off', 'off'], { cx: 960, y: 912, sz: 32, h: 64, pad: 30, gap: 52, enter: 700 });

  // ================================================================ 4 market
  L.slide({ transition: MORPH, notes: L.notes(
    'India already has the venues: published estimates put this market between ₹5,090 crore and about ₹15,000 crore. Organised chains like Timezone are growing, but small independent venues struggle, and those are exactly the venues we serve. ANAROCK found that 52.4% of people visit entertainment venues monthly or more, yet high prices and crowds keep many away. Abroad, venues that do well run repeat-visit systems: online bookings bring 45% of revenue, and members visit 4.9 times a year instead of 1.3. So the gap is not the games; it is the outing around them.',
    'background, market insight, opportunity identification') });
  const XA = 96, XB = 936, XC = 1424, NY = 286;
  L.odo('s4m', '₹5,090–15,000 Cr', XA, NY, 86, { d: 250 });
  L.odo('s4a', '52.4%', XB, NY, 86, { d: 450 });
  L.odo('s4b', '45%', XC, NY, 86, { d: 550 });
  L.bar(); L.num(); L.evidence(1);
  L.outing(['ink', 'ink', 'ink', 'off', 'ink']);
  L.title('India has the venues. People still don’t go.');
  L.label('s4_ml', 'Market size, two estimates', XA, 240);
  L.label('s4_at', 'In India today', XB, 240);
  L.label('s4_bt', 'Abroad', XC, 240);
  T('s4_mc', '₹5,090 Cr (IPO RHP, FY2025) to about ₹15,000 Cr (ANAROCK–IAAPI, March 2026)', XA, 398, 760, 76, { sz: 26, lh: 1.3 });
  T('s4_al', 'visit entertainment venues monthly or more (ANAROCK survey)', XB, 398, 400, 76, { sz: 26, lh: 1.3 });
  T('s4_bl', 'of venue revenue comes from online bookings, from 33% of bookings (ROLLER 2026)', XC, 398, 400, 110, { sz: 26, lh: 1.3 });
  R('s4_div', 96, 520, 1728, 2, { fill: C.hair });
  // chains
  T('s4_cl', 'Organised chains are growing', XA, 548, 760, 36, { f: 'semi', c: C.ink, va: 'm', lh: 1 });
  T('s4_c1', 'Timezone India runs about 93 venues.', XA, 592, 760, 36, { sz: 26, va: 'm', lh: 1 });
  T('s4_c2l', 'Indoor amusement space (JLL)', XA, 642, 760, 34, { sz: 24, va: 'm', lh: 1, c: C.quiet });
  const BW = 520;
  R('s4_c2a', XA, 688, Math.round(BW * 6.6 / 11), 26, { r: 13, fill: C.hair });
  R('s4_c2b', XA, 726, BW, 26, { r: 13, fill: C.ink });
  T('s4_c2at', '6.6 M sq ft', XA + Math.round(BW * 6.6 / 11) + 14, 682, 220, 38, { f: 'disp', sz: 26, c: C.body, va: 'm', lh: 1 });
  T('s4_c2bt', '11 M sq ft by 2028', XA + BW + 14, 720, 240, 38, { f: 'disp', sz: 26, c: C.ink, va: 'm', lh: 1 });
  T('s4_c3', 'The ones that struggle are small, independent venues. Those are the venues HANGOUT serves.', XA, 776, 760, 76, { sz: 26, lh: 1.3, c: C.ink });
  // India: what keeps people away
  T('s4_dl', 'What keeps people away', XB, 548, 400, 36, { f: 'semi', c: C.ink, va: 'm', lh: 1 });
  const hb = (p, lab, v, y) => {
    T(p + 't', lab, XB, y, 300, 34, { sz: 24, va: 'm', lh: 1 });
    T(p + 'v', `${Math.round(v * 100)}%`, XB + 300, y, 100, 34, { f: 'disp', sz: 26, c: C.ink, va: 'm', lh: 1, align: 'r' });
    R(p + 'b0', XB, y + 40, 400, 20, { r: 10, fill: C.surf });
    R(p + 'b', XB, y + 40, Math.round(400 * v), 20, { r: 10, fill: C.cy });
    return [p + 't', p + 'v', p + 'b0', p + 'b'];
  };
  const d1 = hb('s4d1', 'High prices', 0.5, 592), d2 = hb('s4d2', 'Crowding', 0.2, 676);
  T('s4_sp', 'More than half spend over ₹1,000 a visit beyond tickets.', XB, 764, 400, 76, { sz: 24, lh: 1.3 });
  // abroad: repeat visits
  T('s4_ml2', 'Visits a year', XC, 548, 400, 36, { f: 'semi', c: C.ink, va: 'm', lh: 1 });
  const vb = (p, lab, v, y, c) => {
    T(p + 't', lab, XC, y, 300, 34, { sz: 24, va: 'm', lh: 1 });
    T(p + 'v', `${v}×`, XC + 300, y, 100, 34, { f: 'disp', sz: 26, c: C.ink, va: 'm', lh: 1, align: 'r' });
    R(p + 'b', XC, y + 40, Math.round(400 * v / 4.9), 20, { r: 10, fill: c });
    return [p + 't', p + 'v', p + 'b'];
  };
  const v1 = vb('s4v1', 'Members', 4.9, 592, C.ink), v2 = vb('s4v2', 'Everyone else', 1.3, 676, C.quiet);
  T('s4_mem', '56.7% of these venues offer memberships.', XC, 764, 400, 76, { sz: 24, lh: 1.3 });
  R('s4_msg', 96, 880, 1728, 92, { r: 22, fill: C.ink });
  T('s4_msgt', 'The gap is not the games. It is the outing around them.', 140, 880, 1640, 92, { f: 'disp', sz: 38, c: C.white, va: 'm', lh: 1 });
  L.src('Sources: IPO RHP (FY2025); ANAROCK–IAAPI (Mar 2026); ANAROCK consumer survey; ROLLER 2026 global venue benchmark; JLL.');
  L.stag([['s4_ml', 's4_at', 's4_bt']], 120, 0, 'fade', 400);
  L.stag(['s4_mc', 's4_al', 's4_bl'], 450, 80, 'fade', 400);
  fx('s4_div', 'wipe', 350, 500, { dir: 'left' });
  L.stag(['s4_cl', 's4_c1', ['s4_c2l', 's4_c2a', 's4_c2at'], ['s4_c2b', 's4_c2bt'], 's4_c3'], 500, 70, 'rise', 400, { dy: 10 });
  L.stag(['s4_dl', d1, d2, 's4_sp'], 560, 70, 'rise', 400, { dy: 10 });
  L.stag(['s4_ml2', v1, v2, 's4_mem'], 620, 70, 'rise', 400, { dy: 10 });
  fx('s4_msg', 'rise', 850, 450, { dy: 16 }); fx('s4_msgt', 'fade', 950, 400);

  // ================================================================ 5 we listened
  L.slide({ transition: FADE, notes: L.notes(
    'So we went and listened, one step at a time. It started with the meetup, then Survey Form A with 56 responses, and Survey Form B with more than 200 responses on gamification and pain points. I also had about 60 one-to-one talks with users, and about 30 venue interviews in person, which will reach 51 by 8 December. At the PlaySphere workshop with E-Cell IITH, three student teams found 22 pain points, 12 on the customer side and 10 on the venue side. Every dot on this slide is one real response, talk or interview.',
    'immerse, observe, engage') });
  const cols5 = [
    { n: '1', lab: 'meetup', det: 'Lulu Mall, May 2025, with 50–60+ people', kind: 'one' },
    { n: '56', lab: 'Form A responses', det: 'The first survey, on finding and planning', dots: [[56, C.cy]] },
    { n: '200+', lab: 'Form B responses', det: 'Gamification and pain points, Jul–Nov', dots: [[200, C.cy]] },
    { n: '~60', lab: 'user talks', det: 'One to one, mostly students and young professionals', dots: [[60, C.cy]] },
    { n: '~30', lab: 'venue interviews', det: 'In person, at the venue. 51 by 8 Dec', dots: [[51, C.or, true], [30, C.or]] },
    { n: '22', lab: 'pain points', det: 'PlaySphere workshop, E-Cell IITH: 3 teams', dots: [[22, C.or], [12, C.cy]] },
  ];
  const BASE = 704, CW = 288;
  cols5.forEach((c, i) => L.odo(`s5n${i}`, c.n, 96 + i * CW, BASE + 20, 64, { d: 250 + i * 110, dur: 900 }));
  L.bar(); L.num(); L.evidence(4, { from: 1, d: 700, step: 220 });
  L.outing(['off', 'off', 'off', 'off', 'off']);
  L.title('So we went and listened.');
  // legend
  const lg = [['cy', 'friend groups'], ['or', 'venues'], ['orh', 'planned by 8 Dec']];
  let lx = 96;
  lg.forEach(([k, t], i) => {
    const hollow = k === 'orh';
    L.oval(`s5lg${i}`, lx, 250, 18, 18, hollow ? { fill: null, line: { c: C.or, w: 2 } } : { fill: k === 'cy' ? C.cy : C.or });
    T(`s5lg${i}t`, t, lx + 28, 240, 300, 38, { sz: 24, va: 'm', lh: 1 });
    fx(`s5lg${i}`, 'fade', 200, 300); fx(`s5lg${i}t`, 'fade', 200, 300);
    lx += 28 + Math.ceil(L.tw(t, 24)) + 44;
  });
  R('s5_base', 96, BASE, 1728, 3, { fill: C.ink });
  fx('s5_base', 'wipe', 150, 600, { dir: 'left' });
  cols5.forEach((c, i) => {
    const x = 96 + i * CW;
    if (c.kind === 'one') {
      L.oval(`s5f${i}`, x, BASE - 74, 64, 64, { fill: C.cy });
      L.icon(`s5f${i}i`, 'users', x + 16, BASE - 58, 32, C.ink, 2.2);
      fx(`s5f${i}`, 'pop', 200, 450); fx(`s5f${i}i`, 'fade', 350, 300);
    } else {
      c.dots.forEach(([n, col, hollow], k) => {
        L.dots(`s5f${i}_${k}`, n, { x, yb: BASE - 12, cols: 12, d: 13, gap: 5, fill: col, hollow, lw: 2 });
        fx(`s5f${i}_${k}`, 'wipe', 200 + i * 110 + (hollow ? 0 : 60), 700, { dir: 'down' });
      });
    }
    T(`s5l${i}`, c.lab, x, BASE + 104, CW - 24, 36, { f: 'semi', sz: 26, c: C.ink, va: 'm', lh: 1 });
    T(`s5d${i}`, c.det, x, BASE + 148, CW - 30, 110, { sz: 24, lh: 1.3 });
    fx(`s5l${i}`, 'rise', 300 + i * 110, 400, { dy: 10 }); fx(`s5d${i}`, 'fade', 380 + i * 110, 400);
    if (i < 5) { L.icon(`s5a${i}`, 'chevron-right', x + CW - 34, BASE + 36, 28, C.quiet, 2.4); fx(`s5a${i}`, 'fade', 400 + i * 110, 300); }
  });
  L.src('Sources: HANGOUT field research, May 2025 to Dec 2026; PlaySphere workshop, E-Cell IITH (around 31 Oct 2026).');

  // ================================================================ 6 friend groups
  L.slide({ transition: FADE, notes: L.notes(
    'Here is what friend groups told us, and each number sits on one step of the outing. 69.6% missed a good place only because they did not know about it; that is Find. 55.4% take more than 20 minutes just to decide, and 76.8% say group planning is hard; that is Plan. 75% will wait at most 20 minutes, so time on the way and in the queue matters. And 71% feel a game zone is poor value per minute, because ₹300 buys about three hours of cinema but only about 30 minutes of play.',
    'customer research, evidence for H1 (discovery), H2 (crowd and wait) and H3 (group planning)',
    ['71% "poor value per minute" (Form B, to verify on the export)']) });
  const W6 = 326, X6 = [0, 1, 2, 3, 4].map((i) => 96 + i * 350);
  const nums6 = [['69.6%', 0.696, 'missed a good place because they did not know about it', 0], ['55.4%', 0.554, 'take 20+ minutes to decide where to go', 1],
    ['76.8%', 0.768, 'find group planning hard (4 or 5 out of 5)', 1], ['75.0%', 0.75, 'will wait at most 20 minutes', 2], ['71%', 0.71, 'say a game zone feels poor value per minute', 3]];
  nums6.forEach(([n], i) => L.odo(`s6n${i}`, n, X6[i], 316, 96, { d: 250 + i * 170 }));
  L.bar(); L.num(); L.evidence(4);
  L.outing(['off', 'off', 'off', 'off', 'off']);
  L.title('What friend groups told us.');
  const heads = [[0, 0], [1, 1], [3, 2], [4, 3]];
  heads.forEach(([col, st], k) => {
    const d = 200 + col * 170;
    L.chip(`s6h${k}`, L.STEPS[st], X6[col], 248, { f: 'lab', sz: 24, ls: 0.06, caps: true, h: 44, fill: C.ink, c: C.white });
    fx(`s6h${k}`, 'rise', d, 400, { dy: 10 });
    L.olLight(st, 'ink', d);
  });
  R('s6h1x', X6[1] + 120, 269, 350 + W6 - 120, 3, { fill: C.ink });
  fx('s6h1x', 'wipe', 450, 400, { dir: 'left' });
  nums6.forEach(([n, v, t], i) => {
    const d = 250 + i * 170;
    R(`s6b${i}0`, X6[i], 438, W6, 16, { r: 8, fill: C.surf }); R(`s6b${i}`, X6[i], 438, Math.round(W6 * v), 16, { r: 8, fill: C.cy });
    T(`s6t${i}`, t, X6[i], 470, W6, 110, { sz: 26, c: C.ink, lh: 1.3 });
    fx(`s6b${i}0`, 'fade', d, 300); fx(`s6b${i}`, 'wipe', d + 100, 700, { dir: 'left' }); fx(`s6t${i}`, 'fade', d + 100, 400);
  });
  L.sample('s6s', X6[4] + W6, 250);
  fx('s6s', 'fade', 1000, 300);
  R('s6div', 96, 610, 1728, 2, { fill: C.hair });
  fx('s6div', 'wipe', 700, 500, { dir: 'left' });
  // value per minute, drawn to scale (minutes)
  T('s6vl', 'Value per minute decides the outing. What ₹300 buys:', 96, 640, 1000, 40, { f: 'semi', sz: 28, c: C.ink, va: 'm', lh: 1 });
  const VW = 960;
  T('s6v1t', 'Cinema', 96, 704, 220, 40, { sz: 26, va: 'm', lh: 1 });
  R('s6v1', 300, 708, VW, 32, { r: 16, fill: C.ink });
  T('s6v1v', 'about 3 hours', 300 + VW - 260, 704, 244, 40, { f: 'disp', sz: 26, c: C.white, va: 'm', lh: 1, align: 'r' });
  T('s6v2t', 'Game zone', 96, 764, 220, 40, { sz: 26, va: 'm', lh: 1 });
  R('s6v2', 300, 768, Math.round(VW / 6), 32, { r: 16, fill: C.cy });
  T('s6v2v', 'about 30 minutes', 300 + Math.round(VW / 6) + 16, 764, 300, 40, { f: 'disp', sz: 26, c: C.ink, va: 'm', lh: 1 });
  T('s6v3', 'And the trip there often takes longer than the game.', 300, 820, 960, 40, { sz: 26, va: 'm', lh: 1 });
  fx('s6vl', 'fade', 900, 400);
  L.stag([['s6v1t', 's6v1'], 's6v1v', ['s6v2t', 's6v2'], 's6v2v', 's6v3'], 950, 70, 'fade', 350);
  fx('s6v1', 'wipe', 950, 700, { dir: 'left' }); fx('s6v2', 'wipe', 1090, 400, { dir: 'left' });
  // the 20-minute limit
  const ccx = 1460, ccy = 760, cr = 88;
  L.oval('s6clk', ccx - cr, ccy - cr, 2 * cr, 2 * cr, { fill: C.white, line: { c: C.hair, w: 3 } });
  const ex = ccx + cr * Math.sin(Math.PI * 2 / 3), ey = ccy - cr * Math.cos(Math.PI * 2 / 3);
  L.path('s6clw', ccx - cr, ccy - cr, 2 * cr, 2 * cr, `M${cr} ${cr} L${cr} 0 A${cr} ${cr} 0 0 1 ${(ex - ccx + cr).toFixed(1)} ${(ey - ccy + cr).toFixed(1)} Z`, { fill: C.cy });
  L.oval('s6clc', ccx - 8, ccy - 8, 16, 16, { fill: C.ink });
  T('s6clt', [{ t: '20 minutes', f: 'disp', sz: 34, c: C.ink }, { t: '\nis the limit, for the wait and for the decision', sz: 26 }], ccx + cr + 30, ccy - 80, 1824 - (ccx + cr + 30), 160, { va: 'm', lh: 1.3 });
  fx('s6clk', 'scale', 950, 400, { from: 0.8 }); fx('s6clw', 'wheel', 1050, 600); fx('s6clc', 'fade', 1050, 300); fx('s6clt', 'fade', 1100, 400);
  L.src('Sources: Survey Form A (n = 56); Survey Form B (about 200+ responses, Jul–Nov 2026).');

  // ================================================================ 7 venue owners (peach)
  L.slide({ peach: true, transition: FADE, notes: L.notes(
    'Now the venue side. Weekends are full, but weekdays are empty: Bounsee gets 2 to 4 visitors on a weekday and 20 to 40 on weekends, and the Palace arcade zone gets 30 to 50 against 100 to 200. Every owner wants to be listed with online booking, the waiting list still lives in a notebook, and most owners do not want their price compared with a rival\'s. Booking apps take about 10%, and no owner is happy with commission. Owners trusted us with these real numbers only after repeat visits and a promise of confidentiality.',
    'venue research, evidence for H6 (venues collaborate if footfall rises) and H7 (venues want engagement tools)',
    ['commission owners would accept: 0–3% 50%, 3–5% 32%, 5%+ 18% (until the venue form export)', 'the three venue-form tiles: share that want online booking, share with a weekday slump, average weekday occupancy (values to come)']) });
  L.bar(); L.num(); L.evidence(4);
  L.outing(['ink', 'off', 'off', 'ink', 'off']);
  L.title('What venue owners told us.');
  // weekday vs weekend chart
  L.label('s7_cl', 'Visitors a day, owner-reported', 96, 234, { c: C.or });
  const ven = [['Bounsee, Sangareddy', 2, 4, 20, 40], ['Hotel The Palace arcade zone, Rudraram', 30, 50, 100, 200]];
  ven.forEach(([nm, a, b, c, d], i) => {
    const y = 290 + i * 200, x0 = 280, W = 460;
    T(`s7v${i}`, nm, 96, y, 760, 38, { f: 'semi', sz: 26, c: C.ink, va: 'm', lh: 1 });
    const row = (k, lab, lo, hi, col) => {
      const yy = y + 52 + k * 58;
      T(`s7v${i}r${k}`, lab, 96, yy, 180, 40, { sz: 24, va: 'm', lh: 1 });
      R(`s7v${i}h${k}`, x0, yy + 6, Math.round(W * hi / d), 28, { r: 14, fill: col === C.or ? C.pl : C.pd });
      R(`s7v${i}l${k}`, x0, yy + 6, Math.max(28, Math.round(W * lo / d)), 28, { r: 14, fill: col });
      T(`s7v${i}t${k}`, `${lo}–${hi}`, x0 + Math.round(W * hi / d) + 16, yy, 140, 40, { f: 'disp', sz: 28, c: C.ink, va: 'm', lh: 1 });
      [`s7v${i}r${k}`, `s7v${i}t${k}`].forEach((n) => fx(n, 'fade', 300 + i * 200 + k * 80, 400));
      fx(`s7v${i}h${k}`, 'wipe', 300 + i * 200 + k * 80, 600, { dir: 'left' }); fx(`s7v${i}l${k}`, 'wipe', 300 + i * 200 + k * 80, 500, { dir: 'left' });
    };
    row(0, 'Weekday', a, b, 'E08A55'); row(1, 'Weekend', c, d, C.or);
    fx(`s7v${i}`, 'rise', 250 + i * 200, 400, { dy: 10 });
  });
  // findings
  const fnd = [
    ['notebook-pen', 'The waiting list lives in a notebook.'],
    ['smartphone', 'Every owner wants to be listed with online booking. Many venues are far away or hidden on upper mall floors.'],
    ['scale', 'Most owners do not want their price shown next to a rival’s.'],
    ['percent', 'Booking apps take about 10%. No owner is happy with commission.'],
  ];
  let fy = 234;
  fnd.forEach(([ic, t], i) => {
    const h = t.length > 60 ? 108 : 74;
    R(`s7f${i}`, 960, fy, 864, h, { r: 18, fill: C.white });
    L.badge(`s7f${i}b`, ic, 984, fy + (h - 48) / 2, 48, C.peach, C.or);
    T(`s7f${i}t`, t, 1052, fy, 750, h, { sz: 26, c: C.ink, va: 'm', lh: 1.28 });
    L.stag([[`s7f${i}`, `s7f${i}b`, `s7f${i}b_i`, `s7f${i}t`]], 300 + i * 100, 0, 'rise', 420, { dy: 12 });
    fy += h + 14;
  });
  // commission split (sample)
  L.label('s7_kl', 'Commission owners would accept', 96, 706, { c: C.or });
  const split = [[0.5, '0–3%', C.or], [0.32, '3–5%', 'E08A55'], [0.18, '5% or more', C.pl]];
  let sx = 96;
  split.forEach(([v, lab, col], i) => {
    const w = Math.round(784 * v) - (i < 2 ? 6 : 0);
    R(`s7k${i}`, sx, 752, w, 56, { r: 12, fill: col, t: `${Math.round(v * 100)}%`, f: 'disp', sz: 28, c: i === 2 ? C.ink : C.white, align: 'c', va: 'm' });
    T(`s7k${i}t`, lab, sx, 816, w + 40, 34, { sz: 24, va: 'm', lh: 1 });
    fx(`s7k${i}`, 'wipe', 600 + i * 120, 450, { dir: 'left' }); fx(`s7k${i}t`, 'fade', 650 + i * 120, 300);
    sx += w + 6;
  });
  L.sample('s7ks', 880, 704);
  fx('s7_kl', 'fade', 550, 300); fx('s7ks', 'fade', 900, 300);
  // venue-form tiles (sample until the export)
  const tiles = ['want online booking', 'have a weekday slump', 'average weekday occupancy'];
  tiles.forEach((t, i) => {
    const x = 960 + i * 296;
    R(`s7s${i}`, x, 706, 272, 156, { r: 18, fill: C.white, line: { c: C.pl, w: 1.5 } });
    T(`s7s${i}v`, 'XX%', x + 22, 718, 160, 64, { f: 'disp', sz: 48, c: C.quiet, va: 'm', lh: 1 });
    T(`s7s${i}t`, t, x + 22, 786, 236, 66, { sz: 24, lh: 1.25 });
    L.sample(`s7s${i}s`, x + 260, 720);
    L.stag([[`s7s${i}`, `s7s${i}v`, `s7s${i}t`, `s7s${i}s`]], 650 + i * 100, 0, 'rise', 420, { dy: 12 });
  });
  // trust
  R('s7_tr', 96, 890, 1728, 96, { r: 20, fill: C.or });
  L.icon('s7_tri', 'handshake', 128, 914, 48, C.white, 2);
  T('s7_trt', 'Owners trusted us with their real numbers, after repeat visits and a promise to keep them confidential.', 200, 890, 1600, 96, { f: 'semi', sz: 28, c: C.white, va: 'm', lh: 1.2 });
  fx('s7_tr', 'rise', 850, 450, { dy: 14 }); fx('s7_tri', 'fade', 950, 300); fx('s7_trt', 'fade', 950, 400);
  L.src('Source: in-person venue interviews (about 30 so far). Visitor numbers are owner-reported.');

  // ================================================================ 8 inside the group chat
  L.slide({ transition: FADE, notes: L.notes(
    'Let us step inside Arjun\'s evening. He types "anyone free Saturday?", but inside he thinks it will cost too much and nobody will agree. He scrolls three apps, gives up, and watches a movie at home. He feels bored, and a bit left out. Across town on the same evening, Ravi checks his notebook and waits for customers who do not come.',
    'empathy map (customer and venue)') });
  L.bar(); L.num(); L.evidence(4);
  L.outing(['off', 'ink', 'off', 'off', 'off']);
  L.title('Inside the group chat.');
  const QX = [96, 984], QY = [236, 520], QW = 840, QH = 260;
  // centre: Arjun
  L.line('s8_v', 960, 240, 960, 776, { c: C.hair, w: 2 });
  L.line('s8_h', 96, 508, 1824, 508, { c: C.hair, w: 2 });
  fx('s8_v', 'wipe', 100, 500, { dir: 'up' }); fx('s8_h', 'wipe', 100, 500, { dir: 'left' });
  L.oval('s8_av', 890, 438, 140, 140, { fill: C.cy, line: { c: C.paper, w: 8 } });
  T('s8_avt', 'A', 890, 438, 140, 140, { f: 'disp', sz: 64, c: C.ink, align: 'c', va: 'm', lh: 1 });
  fx('s8_av', 'pop', 150, 450); fx('s8_avt', 'fade', 300, 300);
  // says: a chat bubble
  R('s8_sb', 120, 300, 520, 96, { r: 30, fill: C.white, line: { c: C.hair, w: 1.5 } });
  T('s8_sbt', 'anyone free Saturday?', 152, 300, 470, 96, { f: 'disp', sz: 36, c: C.ink, va: 'm', lh: 1 });
  L.path('s8_sbtail', 150, 390, 40, 30, 'M0 0 L40 0 L4 30 Z', { fill: C.white });
  T('s8_sbm', 'Seen by everyone. No replies.', 152, 414, 600, 36, { sz: 24, c: C.quiet, va: 'm', lh: 1 });
  L.stag([['s8_sb', 's8_sbtail'], 's8_sbt', 's8_sbm'], 250, 100, 'rise', 420, { dy: 12 });
  // thinks: a thought cloud
  const cl = 'M60 120 C10 120 0 70 40 58 C30 18 90 4 120 30 C140 0 210 0 228 34 C270 10 330 30 320 72 C370 80 370 128 320 132 C320 160 270 170 240 150 C210 180 140 176 120 152 C90 172 40 160 60 120 Z';
  L.path('s8_th', 1030, 250, 740, 200, cl.replace(/(-?\d+(\.\d+)?) (-?\d+(\.\d+)?)/g, (m, a, _, b) => `${(a * 2).toFixed(0)} ${(b * 1.15).toFixed(0)}`), { fill: C.cyc });
  T('s8_tht', 'It’ll cost too much.\nNobody will agree.', 1110, 290, 560, 120, { f: 'disp', sz: 34, c: C.ink, va: 'm', align: 'c', lh: 1.15 });
  L.oval('s8_th1', 1060, 462, 22, 22, { fill: C.cyc }); L.oval('s8_th2', 1030, 488, 12, 12, { fill: C.cyc });
  L.stag([['s8_th', 's8_th1', 's8_th2'], 's8_tht'], 350, 100, 'rise', 420, { dy: 12 });
  // does: three apps, a cross, a movie
  const appIc = ['map-pin', 'search', 'ticket'];
  appIc.forEach((ic, i) => {
    R(`s8_ap${i}`, 140 + i * 104, 580, 84, 84, { r: 22, fill: C.white, line: { c: C.hair, w: 1.5 } });
    L.icon(`s8_ap${i}i`, ic, 162 + i * 104, 602, 40, C.quiet, 2);
    L.stag([[`s8_ap${i}`, `s8_ap${i}i`]], 450 + i * 90, 0, 'pop', 380);
  });
  L.icon('s8_dx', 'x', 470, 598, 48, C.ink, 2.6);
  L.icon('s8_dar', 'arrow-right', 548, 598, 48, C.quiet, 2.4);
  R('s8_mv', 630, 572, 100, 100, { r: 24, fill: C.ink });
  L.icon('s8_mvi', 'clapperboard', 655, 597, 50, C.white, 2);
  T('s8_dt', 'Scrolls three apps, gives up, watches a movie at home.', 140, 692, 800, 40, { sz: 26, c: C.ink, va: 'm', lh: 1 });
  fx('s8_dx', 'pop', 750, 380); fx('s8_dar', 'fade', 800, 300); fx('s8_mv', 'pop', 850, 400); fx('s8_mvi', 'fade', 900, 300); fx('s8_dt', 'fade', 900, 400);
  // feels
  L.icon('s8_fe', 'frown', 1040, 572, 120, C.cy, 1.6);
  T('s8_fet', 'Bored, and a bit left out.', 1200, 576, 600, 110, { f: 'disp', sz: 40, c: C.ink, va: 'm', lh: 1.1 });
  fx('s8_fe', 'pop', 600, 450); fx('s8_fet', 'rise', 650, 420, { dy: 12 });
  // Ravi's version
  R('s8_rv', 96, 800, 1728, 186, { r: 24, fill: C.peach });
  L.label('s8_rvl', 'Ravi, the same evening', 128, 818, { c: C.or });
  const rv = [['message-circle', '“We’re open. Come any time.”'], ['cloud', 'Will anyone come today?'], ['notebook-pen', 'Checks the notebook, waits at the counter.'], ['frown', 'Worried about the empty floor.']];
  rv.forEach(([ic, t], i) => {
    const x = 128 + i * 424;
    L.icon(`s8_r${i}i`, ic, x, 878, 34, C.or, 2.2);
    T(`s8_r${i}`, t, x + 48, 864, 352, 100, { sz: 26, c: C.ink, lh: 1.25 });
    fx(`s8_r${i}i`, 'fade', 900 + i * 70, 300); fx(`s8_r${i}`, 'fade', 900 + i * 70, 400);
  });
  fx('s8_rv', 'rise', 820, 450, { dy: 14 }); fx('s8_rvl', 'fade', 880, 300);
};
