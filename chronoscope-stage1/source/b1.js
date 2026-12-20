// Slides 1–13: cover, background, problem and validation. Sizes: 72 / 36 / 30 px only.
'use strict';
const path = require('path');
module.exports = (L) => {
  const { C, GG, INKG, S, B, LH } = L;
  const add = L.add;
  const E1 = '01 · BACKGROUND', E2 = '02 · PROBLEM AND VALIDATION';
  let y;

  // ============ 1 Cover (with contents) ============
  L.slide({ transition: { type: 'fade', dur: 700 } });
  add({ k: 'oval', name: 'cv_glow', x: 960, y: -120, w: 1100, h: 1100, fill: { rad: true, stops: [[0, 'E9F8EE'], [0.6, 'F5FCF7'], [1, 'FFFFFF']] } });
  add({ k: 'pic', name: 'cv_iith', x: 120, y: 64, w: 330, h: 108, src: path.join(__dirname, 'assets', 'iith-logo.png'), alt: 'Indian Institute of Technology Hyderabad' });
  L.chip('cv_tag', 'EM6085 · THESIS STAGE 1', 120, 250, { f: 'bold', ls: 0.06, style: 'tint' });
  L.mark('cv_mk', 172, 392, 46, { sw: 10 });
  add({ k: 'text', name: 'cv_title', x: 252, y: 344, w: 700, h: 96, t: 'Chronoscope', f: 'disp', sz: L.H, ls: -0.03, c: C.ink, va: 'm' });
  L.para('cv_sub', 'Structured storage and automated analysis of microscopy images', 120, 470, 800, { sz: S, lh: 1.25, c: C.body });
  // contents panel
  add({ k: 'rect', name: 'cv_ct', x: 1080, y: 120, w: 720, h: 520, r: 32, fill: C.white, line: { c: C.line, w: 2 }, sh: 'soft' });
  L.text('cv_ctl', 'Contents', 1128, 152, 400, 52, { f: 'bold', sz: S, c: C.ink, va: 'm' });
  [['01', 'Background', '2'], ['02', 'Problem and validation', '3–13'], ['03', 'Solution', '14–15'], ['04', 'Market analysis', '16–22'], ['05', 'Business model and financials', '23–31']].forEach(([n, t, r], i) => {
    const ry = 228 + i * 80;
    L.num(`cv_n${i}`, n, 1128, ry + 12, 56, i === 0 ? 'green' : 'tint');
    L.text(`cv_t${i}`, t, 1204, ry, 470, 80, { f: 'semi', c: C.ink, va: 'm' });
    L.text(`cv_r${i}`, r, 1640, ry, 120, 80, { c: C.mute, align: 'r', va: 'm' });
    if (i < 4) add({ k: 'line', name: `cv_l${i}`, x1: 1128, y1: ry + 80, x2: 1752, y2: ry + 80, c: C.line, w: 2 });
  });
  add({ k: 'line', name: 'cv_rule', x1: 120, y1: 700, x2: 1800, y2: 700, c: C.line, w: 2 });
  const who = [
    [120, 560, 'Presented by', 'Polisetti Likhit Sai', 'EM25MTECH11003\nM.Tech Techno-Entrepreneurship\nIIT Hyderabad'],
    [760, 520, 'Supervisor', 'Dr. Rana Pratap Maradana', ''],
    [1360, 440, 'Technical supervisor', 'Dr. Soumya Jana', ''],
  ];
  who.forEach(([x, w, lab, nm, det], i) => {
    L.text(`cv_wl${i}`, lab, x, 734, w, LH, { f: 'semi', c: C.gt, va: 'm' });
    L.sub(`cv_wn${i}`, nm, x, 780, w);
    if (det) L.para(`cv_wd${i}`, det, x, 836, w + 40, { c: C.body });
  });
  L.notes(`Chronoscope: structured storage and automated analysis of microscopy images. EM6085 · Thesis Stage 1.
Presented by Polisetti Likhit Sai (EM25MTECH11003), M.Tech Techno-Entrepreneurship, IIT Hyderabad.
Supervisor: Dr. Rana Pratap Maradana. Technical supervisor: Dr. Soumya Jana.
Contents: 01 Background · 02 Problem and validation · 03 Solution · 04 Market analysis · 05 Business model and financials.`);

  // ============ 2 Background and motivation ============
  L.slide();
  y = L.head(E1, 'Background and motivation') + 10;
  {
    const items = [
      ['graduation-cap', '2020 – 2024', 'B.Tech in Data Science and AI', 'IIIT Dharwad · built my expertise in AI and computer vision'],
      ['book-open', 'Since January 2026', 'Practical Challenges in Image Analysis', 'The course where I started this work; it laid the foundation for the idea'],
      ['users', 'Mentorship', 'University of Wisconsin mentors', 'They share real lab data for building image-analysis pipelines'],
    ];
    let yy = y; const ys = [];
    items.forEach(([ic, lab, t, d], i) => {
      ys.push(yy);
      L.badge(`bg_b${i}`, ic, 120, yy, 72, i === 2 ? 'solid' : 'tint');
      L.text(`bg_l${i}`, lab, 220, yy - 2, 800, LH, { f: 'semi', c: C.gt, va: 'm' });
      const th = L.sub(`bg_t${i}`, t, 220, yy + 40, 820);
      const dh = L.para(`bg_d${i}`, d, 220, yy + 38 + th, 820);
      yy += 38 + th + dh + 44;
    });
    ys.slice(1).forEach((v, i) => add({ k: 'line', name: `bg_c${i}`, x1: 156, y1: ys[i] + 84, x2: 156, y2: v - 12, c: C.gl2, w: 4 }));
    const px = 1140, pw = 660, ph = yy - 44 - y + 20;
    add({ k: 'rect', name: 'bg_fit', x: px, y: y - 10, w: pw, h: ph, r: 32, fill: C.gl, line: { c: C.gl2, w: 2 } });
    L.text('bg_fl', 'Bringing it together', px + 40, y + 22, 560, LH, { f: 'semi', c: C.gt, va: 'm' });
    L.sub('bg_ft', 'Entrepreneur fit', px + 40, y + 66, 560);
    const rows = ['Skills to build it', 'Knowledge of the problem', 'Access to real data and experts'];
    const top = y + 140, rh = 96, gap = (ph - 10 - 140 - 3 * rh - 30) / 2;
    rows.forEach((t, i) => {
      const ry = top + i * (rh + gap);
      add({ k: 'rect', name: `bg_kr${i}`, x: px + 32, y: ry, w: pw - 64, h: rh, r: 20, fill: C.white });
      L.check(`bg_k${i}`, px + 56, ry + 24, 48);
      L.text(`bg_kt${i}`, t, px + 124, ry, pw - 180, rh, { c: C.ink, f: 'semi', va: 'm' });
    });
  }
  L.notes(`2020 – 2024: B.Tech in Data Science and AI at IIIT Dharwad, which built my expertise in AI and computer vision.
Since January 2026: Practical Challenges in Image Analysis, the course where I started this work; it laid the foundation for the idea.
Mentorship: University of Wisconsin mentors share real lab data for building image-analysis pipelines.
Bringing it together, the entrepreneur fit: skills to build it, knowledge of the problem, and access to real data and experts.`);

  // ============ 3 Validation approach ============
  L.slide();
  y = L.head(E2, 'Validation approach', 'I started with researchers, the people who have the problem. Later I asked who would pay to solve it.');
  {
    const steps = [
      ['search', 'Secondary research', '2 recent reviews and today’s tools'],
      ['clipboard-list', 'Questionnaire', '23 questions; fewer than 10 responses'],
      ['messages-square', 'Interviews in labs', '35 people in academic and industry labs'],
      ['building-2', 'Industry check', 'Industry reports on who pays for image analysis'],
    ];
    const cw = 384, gap = (1680 - 4 * cw) / 3, pad = 30, iw = cw - 2 * pad;
    const by = y + 6;
    // grouping brackets
    const x3 = 120 + 3 * cw + 2 * gap;
    add({ k: 'line', name: 'va_br', x1: 140, y1: by + 26, x2: x3 - 20, y2: by + 26, c: C.gs, w: 3 });
    [140, x3 - 20].forEach((bx, i) => add({ k: 'line', name: `va_bt${i}`, x1: bx, y1: by + 26, x2: bx, y2: by + 52, c: C.gs, w: 3 }));
    const rw = Math.ceil(L.tw('Researchers', B, 'semi')) + 48;
    add({ k: 'rect', name: 'va_bm', x: (140 + x3 - 20) / 2 - rw / 2 - 12, y: by, w: rw + 24, h: 52, fill: C.white });
    L.chip('va_c1', 'Researchers', (140 + x3 - 20) / 2 - rw / 2, by, { style: 'tint' });
    const x4 = 120 + 3 * (cw + gap);
    add({ k: 'line', name: 'va_br4', x1: x4 + 20, y1: by + 26, x2: x4 + cw - 20, y2: by + 26, c: 'F3C77E', w: 3 });
    [x4 + 20, x4 + cw - 20].forEach((bx, i) => add({ k: 'line', name: `va_b4t${i}`, x1: bx, y1: by + 26, x2: bx, y2: by + 52, c: 'F3C77E', w: 3 }));
    const ww = Math.ceil(L.tw('Who pays?', B, 'semi')) + 48;
    add({ k: 'rect', name: 'va_bm4', x: x4 + cw / 2 - ww / 2 - 12, y: by, w: ww + 24, h: 52, fill: C.white });
    L.chip('va_c4', 'Who pays?', x4 + cw / 2 - ww / 2, by, { style: 'amber' });
    const cy = by + 80;
    const ths = steps.map(([, t]) => L.SHh(L.subLines(t, iw)));
    const dhs = steps.map(([, , d]) => L.BHh(L.lines(d, iw)));
    const ch = pad + 64 + 22 + Math.max(...ths) + Math.max(...dhs) + pad;
    steps.forEach(([ic, t, d], i) => {
      const x = 120 + i * (cw + gap);
      L.card(`va_k${i}`, x, cy, cw, ch, i === 3 ? { fill: 'FFFBF3', line: { c: 'F6DDB0', w: 2 } } : {});
      L.badge(`va_b${i}`, ic, x + pad, cy + pad, 64, i === 3 ? 'amber' : 'tint');
      L.num(`va_n${i}`, i + 1, x + cw - pad - 52, cy + pad + 6, 52, i === 3 ? 'grey' : 'ink');
      const th = L.sub(`va_t${i}`, t, x + pad, cy + pad + 86, iw);
      L.para(`va_d${i}`, d, x + pad, cy + pad + 86 + th - 2, iw);
      if (i < 3) L.arrow(`va_a${i}`, x + cw + 8, cy + ch / 2, x + cw + gap - 8, cy + ch / 2, { c: C.gs, w: 4, head: 14 });
    });
    L.band('va_order', 'Order', 'Steps 1–3 shaped the problem. Step 4 came later and shaped the business model.', 120, cy + ch + 36, 1680, 'surf');
  }
  L.notes(`I started with researchers, the people who have the problem. Later I asked who would pay to solve it.
1 Secondary research: 2 recent reviews and today's tools (researchers).
2 Questionnaire: 23 questions; fewer than 10 responses (researchers).
3 Interviews in labs: 35 people in academic and industry labs (researchers).
4 Industry check: industry reports on who pays for image analysis (who pays?).
Order: steps 1–3 shaped the problem. Step 4 came later and shaped the business model.`);

  // ============ 4 Secondary research ============
  L.slide();
  y = L.head(E2, 'Secondary research', 'Two recent reviews point to the same gap: turning microscopy images into usable answers.');
  {
    const qs = [
      ['j_cimini', '“The problem of quantification of microscopy images has emerged as a major roadblock for many researchers.”', 'Cimini, Journal of Microscopy (2024) · doi.org/10.1111/jmi.13288', 'https://doi.org/10.1111/jmi.13288'],
      ['j_yamauchi', '“While they can routinely acquire vast amounts of microscopy imaging data, they struggle to extract the wealth of information they contain.”', 'Yamauchi & Uhlmann, Patterns (2026) · doi.org/10.1016/j.patter.2026.101542', 'https://doi.org/10.1016/j.patter.2026.101542'],
    ];
    const cw = 816, pad = 30, iw = cw - 2 * pad, ih = Math.round(iw / (1471 / 509));
    const qh = Math.max(...qs.map(([, q]) => L.BHh(L.lines(q, iw - 64, B, 'semi'))));
    const sh = Math.max(...qs.map(([, , s]) => L.BHh(L.lines(s, iw))));
    const ch = pad + ih + 28 + qh + 14 + sh + pad;
    qs.forEach(([img, q, s, url], i) => {
      const x = 120 + i * (cw + 48), cy = y + 4;
      L.card(`sr_k${i}`, x, cy, cw, ch);
      L.photo(`sr_p${i}`, img, x + pad, cy + pad, iw, ih, { r: 16, line: { c: C.line, w: 2 }, alt: i ? 'Yamauchi and Uhlmann, Patterns (2026), first page' : 'Cimini, Journal of Microscopy (2024), first page' });
      add({ k: 'icon', name: `sr_q${i}`, x: x + pad, y: cy + pad + ih + 30, s: 44, icon: 'quote', c: C.g, sw: 2.4 });
      L.para(`sr_t${i}`, q, x + pad + 64, cy + pad + ih + 28, iw - 64, { f: 'semi', c: C.ink });
      L.para(`sr_s${i}`, s, x + pad, cy + pad + ih + 28 + qh + 14, iw, { c: C.mute, link: url });
    });
  }
  L.notes(`Two recent reviews point to the same gap: turning microscopy images into usable answers.
Cimini, Journal of Microscopy (2024), doi.org/10.1111/jmi.13288: "The problem of quantification of microscopy images has emerged as a major roadblock for many researchers."
Yamauchi & Uhlmann, Patterns (2026), doi.org/10.1016/j.patter.2026.101542: "While they can routinely acquire vast amounts of microscopy imaging data, they struggle to extract the wealth of information they contain."`);

  // ============ 5 Gaps in existing tools ============
  L.slide();
  y = L.head(E2, 'Gaps in existing tools');
  {
    const cw = 816, pad = 32, iw = cw - 2 * pad, cy = y + 4;
    let x = 120;
    const t1 = 'Deeper analysis needs expert setup', t2 = 'Deep learning: run, but not train';
    const th = L.SHh(Math.max(L.subLines(t1, iw - 76), L.subLines(t2, iw - 76)));
    const hdr = (p, n, t, xx) => { L.num(p + '_n', n, xx + pad, cy + pad - 2, 56, 'green'); L.sub(p + '_t', t, xx + pad + 76, cy + pad + 2, iw - 76); };
    const ch = 692;
    L.card('gp_k1', x, cy, cw, ch);
    hdr('gp1', 1, t1, x);
    let yy = cy + pad + Math.max(th, 56) + 12;
    L.para('gp1_cap', 'Example from my gene-therapy image analysis', x + pad, yy, iw, { c: C.mute });
    yy += L.BHh(1) + 12;
    const ph = 336;
    L.photo('gp1_img', 'fl_orig', x + pad, yy, ph, ph, { r: 18, alt: 'Fluorescence microscopy image from the gene-therapy experiment' });
    const rx = x + pad + ph + 32, rw = iw - ph - 32;
    let ry = yy + 10;
    L.text('gp1_l1', 'Today', rx, ry, rw, LH, { f: 'bold', c: C.mute, va: 'm' }); ry += LH + 2;
    ry += L.para('gp1_d1', [{ t: 'Basic metrics like the ' }, { t: 'spread area', f: 'bold', c: C.ink }, { t: ' are easy to get' }], rx, ry, rw) + 14;
    L.text('gp1_l2', 'What would help', rx, ry, rw, LH, { f: 'bold', c: C.gt, va: 'm' }); ry += LH + 2;
    L.para('gp1_d2', [{ t: 'Diluted vs concentrated spread', f: 'bold', c: C.ink }, { t: ' and more metrics, for deeper interpretation' }], rx, ry, rw);
    yy += ph + 24;
    L.band('gp1_note', '', 'ImageJ and CellProfiler can do this, but only with custom pipelines, plugins or code', x + pad, yy, iw, 'surf', { pad: 22 });
    x = 120 + cw + 48;
    L.card('gp_k2', x, cy, cw, ch);
    hdr('gp2', 2, t2, x);
    yy = cy + pad + Math.max(th, 56) + 18;
    const rows = [
      ['check', 'tint', 'Can do', C.gt, [{ t: 'Run ' }, { t: 'pre-trained', f: 'bold', c: C.ink }, { t: ' deep learning models in Fiji (deepImageJ), CellProfiler or QuPath' }]],
      ['x', 'coral', 'Can’t do', C.coral, [{ t: 'Train a new deep learning model', f: 'bold', c: C.ink }, { t: ' on your own images. That needs separate tools, code and GPUs' }]],
      ['triangle-alert', 'amber', 'Why it matters', C.amber, [{ t: 'Models trained elsewhere often ' }, { t: 'don’t work well', f: 'bold', c: C.ink }, { t: ' on images from a different lab, microscope or cell type' }]],
    ];
    rows.forEach(([ic, st, lab, lc, txt], i) => {
      L.badge(`gp2_b${i}`, ic, x + pad, yy, 52, st);
      L.text(`gp2_l${i}`, lab, x + pad + 72, yy + 4, iw - 72, LH, { f: 'bold', c: lc, va: 'm' });
      const h = L.para(`gp2_d${i}`, txt, x + pad + 72, yy + 4 + LH, iw - 72);
      yy += 4 + LH + h + 18;
    });
    L.para('gp2_cite', 'Gómez-de-Mariscal et al., Nature Methods (2021)', x + pad, cy + ch - pad - L.BHh(1) + 4, iw, { c: C.mute, link: 'https://doi.org/10.1038/s41592-021-01262-9' });
  }
  L.notes(`Gap 1, deeper analysis needs expert setup (example from my gene-therapy image analysis). Today, basic metrics like the spread area are easy to get. What would help: diluted vs concentrated spread and more metrics, for deeper interpretation. ImageJ and CellProfiler can do this, but only with custom pipelines, plugins or code.
Gap 2, deep learning: run, but not train. Can do: run pre-trained deep learning models in Fiji (deepImageJ), CellProfiler or QuPath. Can't do: train a new deep learning model on your own images; that needs separate tools, code and GPUs. Why it matters: models trained elsewhere often don't work well on images from a different lab, microscope or cell type (Gómez-de-Mariscal et al., Nature Methods, 2021).`);

  // ============ 6 Initial problem statement ============
  L.slide();
  y = L.head(E2, 'Initial problem statement');
  {
    L.chip('ip_tag', 'First problem statement · from secondary research', 120, y + 4, { style: 'tint' });
    const st = 'Preclinical researchers in industry labs and academic researchers find it difficult to analyse their experiment images. It takes a lot of time, manual effort and expertise to work on the images. Deeper analysis needs coding or trained models, which many researchers can’t set up on their own.';
    const cy = y + 92, tw2 = 1680 - 120;
    const n = L.lines(st, tw2);
    const ch = n * LH + 96;
    L.card('ip_k', 120, cy, 1680, ch);
    add({ k: 'rect', name: 'ip_bar', x: 120, y: cy, w: 12, h: ch, r: 6, fill: GG });
    L.para('ip_t', st, 180, cy + 48, tw2, { c: C.ink });
    const ty = cy + ch + 44, tws = (1680 - 3 * 24) / 4;
    [['clock', 'Time'], ['hand', 'Manual effort'], ['graduation-cap', 'Expertise'], ['code', 'Coding or trained models']].forEach(([ic, t], i) => {
      const x = 120 + i * (tws + 24);
      add({ k: 'rect', name: `ip_f${i}`, x, y: ty, w: tws, h: 124, r: 22, fill: C.surf });
      L.badge(`ip_fb${i}`, ic, x + 26, ty + 30, 64, 'white');
      L.text(`ip_ft${i}`, t, x + 110, ty, tws - 126, 124, { f: 'semi', c: C.ink, va: 'm' });
    });
    L.band('ip_h1', 'H1 · To validate', 'Researchers spend a lot of time analysing their images, and would use a tool that does it for them.', 120, ty + 124 + 44, 1680, 'ink', { pad: 32 });
  }
  L.notes(`First problem statement, from secondary research: preclinical researchers in industry labs and academic researchers find it difficult to analyse their experiment images. It takes a lot of time, manual effort and expertise to work on the images. Deeper analysis needs coding or trained models, which many researchers can't set up on their own.
H1, to validate: researchers spend a lot of time analysing their images, and would use a tool that does it for them.`);

  // ============ 7 Questionnaire survey ============
  L.slide();
  y = L.head(E2, 'Questionnaire survey');
  {
    const ih = 1010 - y - 4, iw = 540;
    L.photo('qs_p1', 'form_left', 120, y + 4, iw, ih, { r: 20, line: { c: C.line, w: 2 }, alt: 'Google Form: Survey on Microscopy Image Analysis Workflows and Challenges, page 1' });
    L.photo('qs_p2', 'form_right', 120 + iw + 24, y + 4, iw, ih, { r: 20, line: { c: C.line, w: 2 }, alt: 'Google Form questions on background, role and research area' });
    const rx = 120 + 2 * iw + 24 + 56, rw = 1800 - rx;
    let ry = y + 4;
    ry += L.chips('qs_c', ['Google Form', '23 questions'], rx, ry, rw, { style: ['tint', 'grey'] }) + 40;
    ry += L.sub('qs_h', 'How I shared it', rx, ry, rw) + 8;
    ry += L.bullets('qs_b', ['Shared with PhD researchers in life sciences I know', 'They shared it in their own research groups'], rx, ry, rw, { gap: 14 }) + 40;
    const oh = 1010 - ry;
    add({ k: 'rect', name: 'qs_o', x: rx, y: ry, w: rw, h: oh, r: 28, fill: C.amberl });
    L.text('qs_ol', 'Outcome', rx + 32, ry + 30, rw - 64, LH, { f: 'bold', c: C.amber, va: 'm' });
    L.text('qs_ov', '<10 responses', rx + 32, ry + 30 + LH + 6, rw - 64, 48, { f: 'bold', sz: S, c: C.ink, va: 'm' });
    L.para('qs_od', 'Got very few responses', rx + 32, ry + 30 + LH + 62, rw - 64);
  }
  L.notes(`Questionnaire: a Google Form with 23 questions, "Survey on Microscopy Image Analysis Workflows and Challenges".
How I shared it: with PhD researchers in life sciences I know, who shared it in their own research groups.
Outcome: fewer than 10 responses; got very few responses.`);

  // ============ 8 User interviews and industry lab visits ============
  L.slide();
  y = L.head(E2, 'User interviews and industry lab visits');
  {
    const bh = 2 * LH + 52, by = y + 2;
    add({ k: 'rect', name: 'ui_band', x: 120, y: by, w: 1680, h: bh, r: 24, fill: C.gl, line: { c: C.gl2, w: 2 } });
    L.chip('ui_date', 'Sep 2026', 150, by + (bh - 52) / 2, { style: 'solid' });
    const fw = Math.ceil(L.tw('Google Form', B, 'semi')) + Math.ceil(L.tw('User interviews', B, 'semi')) + 2 * 48 + 64;
    L.para('ui_bt', [{ t: 'Change of approach: ', f: 'bold', c: C.ink }, { t: 'people were not actively filling the form, so I chose to meet researchers in person.' }], 372, by + 26, 1800 - 372 - fw - 70, { c: C.body });
    const gx = 1800 - fw - 30;
    const g1 = L.chip('ui_f1', 'Google Form', gx, by + (bh - 52) / 2, { style: 'grey' });
    L.arrow('ui_fa', gx + g1 + 10, by + bh / 2, gx + g1 + 54, by + bh / 2, { c: C.gd, w: 4, head: 14 });
    L.chip('ui_f2', 'User interviews', gx + g1 + 64, by + (bh - 52) / 2, { style: 'ink' });
    const cy = by + bh + 36, cw = 816;
    L.sub('ui_lh', 'PhD labs visited', 120, cy, cw);
    L.chips('ui_lc', ['Biomedical Engineering', 'Biotechnology', 'MSME'], 120, cy + 58, cw, { style: 'tint' });
    const py = cy + 58 + 52 + 24, ph = 1010 - py - L.BHh(1) - 20;
    L.photo('ui_p1', 'int_1', 120, py, 396, ph, { alt: 'User interview with a researcher in a PhD lab' });
    L.photo('ui_p2', 'int_2', 120 + 420, py, 396, ph, { alt: 'User interview at a lab bench' });
    const rx = 120 + cw + 48;
    L.sub('ui_rh', 'Industry lab visits', rx, cy, cw);
    L.chips('ui_rc', ['Granules', 'Sigma HSE'], rx, cy + 58, cw, { style: 'tint' });
    const after = rx + Math.ceil(L.tw('Granules', B, 'semi')) + 48 + 12 + Math.ceil(L.tw('Sigma HSE', B, 'semi')) + 48 + 24;
    L.text('ui_trp', 'TRP, IIT Hyderabad', after, cy + 58, 1800 - after, 52, { c: C.mute, va: 'm' });
    const lw = Math.round(ph * 680 / 919);
    L.photo('ui_p3', 'ind_lab', rx, py, lw, ph, { alt: 'Inside an industry lab at the Technology Research Park' });
    L.photo('ui_p4', 'ind_talk', rx + lw + 24, py, cw - lw - 24, ph, { alt: 'Discussing the image workflow with an industry team' });
    const ey = py + ph + 16;
    L.para('ui_e', [{ t: 'Explored: ', f: 'bold', c: C.gt }, { t: 'how they ' }, { t: 'analyse', f: 'bold', c: C.ink }, { t: ' and ' }, { t: 'store', f: 'bold', c: C.ink }, { t: ' their images' }], rx, ey, cw);
  }
  L.notes(`September 2026, change of approach: people were not actively filling the form, so I chose to meet researchers in person (Google Form to user interviews).
PhD labs visited: Biomedical Engineering, Biotechnology and MSME.
Industry lab visits at the Technology Research Park (TRP), IIT Hyderabad: Granules and Sigma HSE. Photos: inside the lab, and discussing their image workflow.
What I explored: analysis (how they analyse their images) and storage (how they store their images).`);

  // ============ 9 Stakeholder map ============
  L.slide();
  y = L.head(E2, 'Stakeholder map');
  {
    const cx = 450, cyy = y + 340, R1 = 320, R2 = 200, R3 = 84;
    add({ k: 'oval', name: 'sm_o', x: cx - R1, y: cyy - R1, w: 2 * R1, h: 2 * R1, fill: C.gl, line: { c: C.gl2, w: 3 } });
    add({ k: 'oval', name: 'sm_i', x: cx - R2, y: cyy - R2, w: 2 * R2, h: 2 * R2, fill: C.gl2, line: { c: C.gs, w: 3 } });
    add({ k: 'oval', name: 'sm_c', x: cx - R3, y: cyy - R3, w: 2 * R3, h: 2 * R3, fill: GG });
    add({ k: 'icon', name: 'sm_ci', x: cx - 44, y: cyy - 44, s: 88, icon: 'microscope', c: C.white, sw: 1.9 });
    L.text('sm_ol', 'Secondary · 8', cx - 200, cyy - R1 + 36, 400, LH, { f: 'bold', c: C.gt, align: 'c', va: 'm' });
    L.text('sm_il', 'Primary · 27', cx - 200, cyy - R2 + 30, 400, LH, { f: 'bold', c: C.ink, align: 'c', va: 'm' });
    L.text('sm_cl', 'Chronoscope', cx - 200, cyy + R3 + 16, 400, LH, { f: 'semi', c: C.ink, align: 'c', va: 'm' });
    const rx = 880, rw = 920, pad = 36, iw = rw - 2 * pad;
    const cards = [
      ['Primary stakeholders', '27 of 35 interviewed', 'Researchers who capture and analyse microscopy images themselves, and would use Chronoscope in their day-to-day work.', ['PhD scholars', 'Research scientists', 'Research associates'], 'solid'],
      ['Secondary stakeholders', '8 of 35 interviewed', 'People who don’t use microscopy analysis day to day but influence, approve or inform it.', ['Professors & lab heads', 'Industry researchers', 'Adjacent & early-stage'], 'tint'],
    ];
    const hs = cards.map(([, , d, chips]) => {
      const dh = L.BHh(L.lines(d, iw));
      let cxx = 0, rows = 1; chips.forEach((t) => { const w = Math.ceil(L.tw(t, B, 'semi')) + 48; if (cxx && cxx + w > iw) { rows++; cxx = 0; } cxx += w + 12; });
      return pad + 52 + 14 + dh + 10 + rows * 52 + (rows - 1) * 12 + pad;
    });
    let ry = cyy - (hs[0] + hs[1] + 32) / 2;
    cards.forEach(([t, n, d, chips, st], i) => {
      const dh = L.BHh(L.lines(d, iw));
      L.card(`sm_k${i}`, rx, ry, rw, hs[i], i === 0 ? { line: { c: C.gs, w: 3 } } : {});
      L.text(`sm_t${i}`, t, rx + pad, ry + pad, iw - 340, 52, { f: 'bold', sz: S, c: C.ink, va: 'm' });
      L.chip(`sm_n${i}`, n, rx + rw - pad, ry + pad, { align: 'r', style: st });
      L.para(`sm_d${i}`, d, rx + pad, ry + pad + 66, iw);
      L.chips(`sm_c${i}_`, chips, rx + pad, ry + pad + 66 + dh + 10, iw, { style: 'grey' });
      ry += hs[i] + 32;
    });
  }
  L.notes(`Primary stakeholders, 27 of 35 interviewed: researchers who capture and analyse microscopy images themselves, mainly PhD scholars along with research scientists and associates, and who would use Chronoscope in their day-to-day work.
Secondary stakeholders, 8 of 35 interviewed: people who don't currently use microscopy analysis day to day but influence, approve or inform it, such as professors and lab heads, industry researchers, and researchers in adjacent or early-stage work.`);

  // ============ 10 Lab observations ============
  L.slide();
  y = L.head(E2, 'Lab observations');
  {
    const pw = (1680 - 3 * 20) / 4, ph = 250;
    const ph4 = [
      ['obs_bme', 'Biomedical', 'One year of work in 19 folders', 'Folders of a Biomedical PhD scholar'],
      ['obs_msme', 'MSME', '8 folders opened to reach one experiment', 'Folders opened by an MSME PhD scholar'],
      ['find_grid', 'MSME', 'One experiment, 100s of images', 'Grid of images from one experiment'],
      ['find_dish', 'MSME', 'Dilution label seen only after opening', 'Image opened to read its dilution label'],
    ];
    const capH = Math.max(...ph4.map(([, a, b]) => L.BHh(L.lines([{ t: a + ' · ', f: 'bold' }, { t: b }], pw - 8))));
    ph4.forEach(([k, a, b, alt], i) => {
      const x = 120 + i * (pw + 20);
      L.photo(`lo_p${i}`, k, x, y, pw, ph, { r: 20, alt });
      L.para(`lo_c${i}`, [{ t: a + ' · ', f: 'bold', c: C.gt }, { t: b, c: C.ink }], x, y + ph + 12, pw - 8);
    });
    const ry = y + ph + 12 + capH + 24, cw = 816;
    L.sub('lo_eh', 'How I engaged', 120, ry, cw);
    [['Observe', 'how they store and open images'], ['Engage', 'talked with PhD researchers'], ['Immerse', 'time in their labs, with their data']].forEach(([a, b], i) => {
      const yy = ry + 56 + i * (LH + 6);
      L.text(`lo_e${i}`, [{ t: a, f: 'bold', c: C.ink }, { t: '  ·  ' + b }], 120, yy, cw, LH, { va: 'm' });
    });
    const eh = 56 + 3 * LH + 12;
    const ix = 120 + cw + 48;
    add({ k: 'rect', name: 'lo_ib', x: ix, y: ry - 6, w: cw, h: eh + 6, r: 24, fill: C.gl, line: { c: C.gl2, w: 2 } });
    L.text('lo_il', 'Insight', ix + 30, ry + 12, cw - 60, LH, { f: 'bold', c: C.gt, va: 'm' });
    L.para('lo_it', 'Researchers spend more time opening folders and searching for one experiment.', ix + 30, ry + 12 + LH + 6, cw - 60, { c: C.ink, f: 'semi' });
    L.band('lo_h2', 'H2', 'Researchers find it hard to store and find their experiment images, and would use a tool that organises them by experiment.', 120, ry + eh + 22, 1680, 'ink', { pad: 22 });
  }
  L.notes(`How I engaged: observe how they store and open images; engage, talking with PhD researchers; immerse, spending time in their labs with their data.
A Biomedical PhD scholar kept one year of work in 19 folders. An MSME PhD scholar opened 8 folders to reach one experiment.
Observation, finding images (PhD scholar, Dept. of Materials Science & Metallurgical Engineering, IIT Hyderabad): one experiment, 100s of images; the dilution label is seen only after opening. He wanted to show me one specific image, opened image after image, checking each one for the dilution label.
Insight: researchers spend more time opening folders and searching for one experiment.
H2: researchers find it hard to store and find their experiment images, and would use a tool that organises them by experiment.`);

  // ============ 11 Interview results ============
  L.slide();
  y = L.head(E2, 'Interview results');
  {
    L.chips('ir_c', ['35 interviews', '27 primary · 8 secondary', 'Aug – Dec 2026'], 120, y - 14, 1680, { style: ['ink', 'tint', 'grey'] });
    const cy = y + 62, lw = 1100, pad = 28;
    const hyp = [
      ['H1', 'Analysis takes significant time and effort', '66%', [23, 10, 2], 'Primary users: 70% (19 of 27)'],
      ['H2', 'Storing and searching images is difficult', '54%', [19, 15, 1], 'Primary users: 67% (18 of 27)'],
    ];
    const cols = [C.g, C.grey, C.coral];
    const lcw = 600, rbx = 120 + pad + lcw + 40, rbw = 120 + lw - pad - rbx;
    const th = L.SHh(Math.max(...hyp.map(([, t]) => L.subLines(t, lcw - 104))));
    const ch = pad + th + LH + 4 + pad;
    hyp.forEach(([h, t, pct, n, prim], i) => {
      const ky = cy + i * (ch + 20);
      L.card(`ir_k${i}`, 120, ky, lw, ch);
      L.chip(`ir_h${i}`, h, 120 + pad, ky + pad, { style: 'ink' });
      L.sub(`ir_t${i}`, t, 120 + pad + 104, ky + pad, lcw - 104);
      L.para(`ir_p${i}`, prim, 120 + pad + 104, ky + pad + th, lcw - 104, { c: C.gt, f: 'semi' });
      L.text(`ir_v${i}`, [{ t: pct, f: 'bold', sz: S, c: C.gt }, { t: '  supported', c: C.body }], rbx, ky + pad, rbw, 52, { va: 'm' });
      const bw = rbw - 50, by = ky + pad + 72, tot = 35; let bx = rbx;
      n.forEach((v, j) => {
        const w = bw * v / tot;
        add({ k: 'rect', name: `ir_s${i}_${j}`, x: bx, y: by, w: Math.max(w - 3, 6), h: 48, r: 10, fill: cols[j] });
        if (w > 60) L.text(`ir_sn${i}_${j}`, String(v), bx, by, w - 3, 48, { f: 'bold', c: j === 1 ? C.ink : C.white, align: 'c', va: 'm' });
        bx += w;
      });
      L.text(`ir_sr${i}`, String(n[2]), bx + 8, by, 44, 48, { f: 'bold', c: C.coral, va: 'm' });
    });
    const ly = cy + 2 * ch + 20 + 16;
    let lx = 120;
    [['Supported', C.g], ['Neutral', C.grey], ['Rejected', C.coral]].forEach(([t, c], j) => {
      add({ k: 'rect', name: `ir_lg${j}`, x: lx, y: ly + 10, w: 20, h: 20, r: 5, fill: c });
      L.text(`ir_lt${j}`, t, lx + 30, ly, 200, LH, { c: C.body, va: 'm' });
      lx += 30 + Math.ceil(L.tw(t, B)) + 40;
    });
    const fx = 120 + lw + 40, fw = 1800 - fx, fh = ly + LH - cy;
    L.card('ir_f', fx, cy, fw, fh);
    L.sub('ir_fh', 'Most valued feature', fx + pad, cy + pad, fw - 2 * pad);
    const sh = L.para('ir_fs', '33 answered · more than one allowed', fx + pad, cy + pad + 50, fw - 2 * pad, { c: C.mute });
    const feats = [['Analysis', 27], ['Storage', 17], ['Search', 16], ['Reports', 12]];
    const top = cy + pad + 50 + sh + 6, rowH = (cy + fh - pad - top) / 4;
    const lab = 150, maxw = fw - 2 * pad - lab - 64;
    feats.forEach(([t, v], j) => {
      const yy = top + j * rowH + (rowH - 44) / 2;
      L.text(`ir_fl${j}`, t, fx + pad, yy, lab, 44, { f: 'semi', c: C.ink, va: 'm' });
      add({ k: 'rect', name: `ir_fb${j}`, x: fx + pad + lab, y: yy + 6, w: maxw * v / 27, h: 32, r: 8, fill: j === 0 ? GG : C.gs });
      L.text(`ir_fv${j}`, String(v), fx + pad + lab + maxw * v / 27 + 10, yy, 56, 44, { f: 'bold', c: C.ink, va: 'm' });
    });
    L.band('ir_take', 'Takeaway', 'Both hypotheses are supported, more strongly by primary users. Most neutral answers on H2 came from secondary stakeholders (7 of 8).', 120, ly + LH + 26, 1680, 'tint');
  }
  L.notes(`35 interviews: 27 primary and 8 secondary stakeholders, August to December 2026.
H1, analysis takes significant time and effort: 66% supported (23 supported, 10 neutral, 2 rejected). Primary users: 70% (19 of 27).
H2, storing and searching images is difficult: 54% supported (19 supported, 15 neutral, 1 rejected). Primary users: 67% (18 of 27).
Most valued feature (33 answered, more than one allowed): analysis 27, storage 17, search 16, reports 12.
Takeaway: both hypotheses are supported, more strongly by primary users. Most neutral answers on H2 came from secondary stakeholders (7 of 8).`);

  // ============ 12 User needs and updated problem statement ============
  L.slide();
  y = L.head(E2, 'User needs and updated problem statement');
  {
    const lw = 800, iw = lw - 84;
    let yy = y - 4;
    const group = (p, label, items) => {
      L.chip(p + '_g', label, 120, yy, { style: 'ink' });
      yy += 52 + 22;
      items.forEach(([ic, t, d], i) => {
        L.badge(`${p}_b${i}`, ic, 120, yy, 60, p === 'un2' ? 'solid' : 'tint');
        const th = L.sub(`${p}_t${i}`, t, 204, yy + 4, iw);
        const dh = L.para(`${p}_d${i}`, d, 204, yy + 2 + th, iw);
        yy += Math.max(64, th + dh) + 20;
      });
    };
    group('un1', 'H1 · Analysis', [
      ['scan', 'Customised segmentation models', 'For different use cases'],
      ['shapes', 'Models for morphology', 'To measure shape and structure'],
      ['shield-check', 'Accurate, reliable pipelines', 'Results they can trust'],
    ]);
    yy += 14;
    group('un2', 'H2 · Structured storage', [
      ['hard-drive', 'All data should stay on the local computer', 'Not interested in uploading images to the cloud because of privacy concerns'],
    ]);
    if (yy > 1030) L.warn.push(`slide 12: needs column ends at ${yy}`);
    const sx = 120 + lw + 60, sw = 1800 - sx, sy = y - 4, sh = 1010 - sy, pad = 48;
    const st = 'Researchers in life sciences generate hundreds of microscopy images in every experiment, yet these images are stored across scattered folders with no link to the experimental conditions behind them, so retrieving a specific image means searching through them manually. Extracting quantitative results from these images is equally demanding: it requires significant time, manual effort and domain expertise, and advanced analysis depends on coding skills or trained models that most researchers cannot set up on their own.';
    add({ k: 'rect', name: 'un_s', x: sx, y: sy, w: sw, h: sh, r: 32, fill: INKG });
    const n = L.lines(st, sw - 2 * pad), blk = LH + 18 + n * LH, top = sy + Math.round((sh - blk) / 2);
    L.text('un_sl', 'Updated problem statement', sx + pad, top, sw - 2 * pad, LH, { f: 'bold', c: C.gs, va: 'm' });
    const ty = top + LH + 18;
    if (ty + n * LH > sy + sh - 30) L.warn.push(`slide 12: statement needs ${n} lines`);
    L.para('un_st', st, sx + pad, ty, sw - 2 * pad, { c: C.white });
  }
  L.notes(`User needs. H1, analysis: customised segmentation models for different use cases; models for morphology, to measure shape and structure; accurate, reliable pipelines, with results they can trust. H2, structured storage: all data should stay on the local computer; they are not interested in uploading images to the cloud because of privacy concerns.
Updated problem statement: researchers in life sciences generate hundreds of microscopy images in every experiment, yet these images are stored across scattered folders with no link to the experimental conditions behind them, so retrieving a specific image means searching through them manually. Extracting quantitative results from these images is equally demanding: it requires significant time, manual effort and domain expertise, and advanced analysis depends on coding skills or trained models that most researchers cannot set up on their own.`);

  // ============ 13 Evolution of the idea ============
  L.slide();
  y = L.head(E2, 'Evolution of the idea');
  {
    const steps = [
      ['21 Jul 2026', 'Thesis Review 1', 'Proposed AI image analysis for gene therapy', 'Built on my work in the PCIA course'],
      ['07 Aug 2026', 'Meeting with guides & UW team', 'Apply the analysis beyond gene therapy', 'Oncology, pathology and wider applications'],
      ['Nov 2026', 'After user interviews', 'Chronoscope: a desktop app to store, search and analyse microscopy images', 'Storage and search added from lab observations'],
    ];
    const cw = 520, gap = (1680 - 3 * cw) / 2, ry = y + 14;
    add({ k: 'line', name: 'ev_rail', x1: 132, y1: ry + 12, x2: 1790, y2: ry + 12, c: C.gl2, w: 4 });
    const th = Math.max(...steps.map(([, , t]) => L.SHh(L.subLines(t, cw - 20))));
    steps.forEach(([d, e, t, s], i) => {
      const x = 120 + i * (cw + gap);
      add({ k: 'oval', name: `ev_n${i}`, x, y: ry, w: 24, h: 24, fill: i === 2 ? GG : C.white, line: { c: C.g, w: 4 } });
      L.text(`ev_d${i}`, d, x, ry + 40, cw, 48, { f: 'bold', sz: S, c: C.gt, va: 'm' });
      L.text(`ev_e${i}`, e, x, ry + 92, cw, LH, { f: 'semi', c: C.mute, va: 'm' });
      L.sub(`ev_t${i}`, t, x, ry + 140, cw - 20);
      L.para(`ev_s${i}`, s, x, ry + 140 + th + 2, cw - 20);
    });
    const fy = ry + 140 + th + 2 + L.BHh(1) + 56, fh = 236, pad = 32;
    const fw = 700, tx = 120 + fw + 120, tw2 = 1800 - tx;
    add({ k: 'rect', name: 'ev_from', x: 120, y: fy, w: fw, h: fh, r: 28, fill: C.surf });
    L.text('ev_fl', 'From · one domain', 120 + pad, fy + pad, fw - 2 * pad, LH, { f: 'bold', c: C.mute, va: 'm' });
    L.sub('ev_ft', 'AI image analysis for gene therapy', 120 + pad, fy + pad + LH + 6, fw - 2 * pad);
    L.chips('ev_fc', ['Gene therapy', 'Analysis'], 120 + pad, fy + fh - pad - 52, fw - 2 * pad, { style: 'grey' });
    L.arrow('ev_ar', 120 + fw + 24, fy + fh / 2, tx - 24, fy + fh / 2, { c: C.g, w: 6, head: 20 });
    add({ k: 'rect', name: 'ev_to', x: tx, y: fy, w: tw2, h: fh, r: 28, fill: C.gl, line: { c: C.gs, w: 3 } });
    L.text('ev_tl', 'To · Chronoscope', tx + pad, fy + pad, tw2 - 2 * pad, LH, { f: 'bold', c: C.gt, va: 'm' });
    L.sub('ev_tt', 'Desktop app for microscopy images', tx + pad, fy + pad + LH + 6, tw2 - 2 * pad);
    L.chips('ev_tc', ['All fields', 'Storage', 'Search', 'Analysis'], tx + pad, fy + fh - pad - 52, tw2 - 2 * pad, { style: ['white', 'solid', 'solid', 'solid'] });
  }
  L.notes(`21 July 2026, Thesis Review 1: proposed AI image analysis for gene therapy, built on my work in the PCIA course.
07 August 2026, meeting with guides and the UW team: apply the analysis beyond gene therapy, to oncology, pathology and wider applications.
November 2026, after user interviews: Chronoscope, a desktop app to store, search and analyse microscopy images; storage and search added from lab observations.
From one domain (AI image analysis for gene therapy) to Chronoscope, a desktop app for microscopy images: all fields, storage, search and analysis.`);
};
