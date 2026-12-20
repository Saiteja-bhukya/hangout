// Slides 24–35: business model and financials, next steps, references, thank you, additional slide. Sizes: 72 / 36 / 30 px only.
'use strict';
const path = require('path');
const REFS = require('./refs');
module.exports = (L) => {
  const { C, GG, INKG, S, B, LH } = L;
  const add = L.add;
  const E5 = '05 · BUSINESS MODEL AND FINANCIALS';
  const url = (n) => REFS[n - 1][1];
  let y;

  // ============ 24 Why free for academic labs ============
  L.slide();
  y = L.head(E5, 'Why free for academic labs', 'Pipelines give Chronoscope its value, so the first goal is to build more of them with academic labs.');
  {
    const cards = [
      ['layers', 'Pipelines create value', '2 pipelines today', 'Each validated pipeline adds an assay we can offer, and more pipelines build reputation and trust with labs, CROs and partners.', [['Year 1 target: 5–8 pipelines', null]], true],
      ['flask-conical', 'Academia brings new assays', 'New assays', 'Academic labs keep starting new kinds of experiments. Each one needs its own analysis, so each adds a pipeline to the library.', [['Sivagurunathan et al. 2023 [33]', url(33)], ['Cimini 2024 [30]', url(30)]]],
      ['indian-rupee', 'Academia pays little', '₹0', 'Researchers already use free tools, so they expect not to pay for analysis software.', [['Interviews [11]', null]]],
    ];
    const gap = 24, cw = (1680 - 2 * gap) / 3, pad = 30, iw = cw - 2 * pad;
    const th = L.SHh(Math.max(...cards.map(([, t]) => L.subLines(t, iw - 76))));
    const dh = Math.max(...cards.map(([, , , d]) => L.BHh(L.lines(d, iw))));
    const fl = Math.max(...cards.map((c) => c[4].length));
    const ch = pad + th + 10 + 48 + 14 + dh + 14 + fl * LH + pad;
    cards.forEach(([ic, t, stat, d, foot, hi], i) => {
      const x = 120 + i * (cw + gap), cy = y + 4;
      L.card(`wf_k${i}`, x, cy, cw, ch);
      L.badge(`wf_b${i}`, ic, x + cw - pad - 60, cy + pad - 2, 60, i === 0 ? 'solid' : 'tint');
      L.sub(`wf_t${i}`, t, x + pad, cy + pad, iw - 76);
      L.text(`wf_s${i}`, stat, x + pad, cy + pad + th + 10, iw, 48, { f: 'bold', sz: S, c: C.gt, va: 'm' });
      L.para(`wf_d${i}`, d, x + pad, cy + pad + th + 72, iw);
      foot.forEach(([ft, u], j) => {
        const w = Math.ceil(L.tw(ft, B, hi ? 'semi' : 'body')) + 4;
        L.text(`wf_f${i}_${j}`, ft, x + pad, cy + ch - pad - (foot.length - j) * LH, w + 12, LH, { c: hi ? C.gt : C.mute, f: hi ? 'semi' : 'body', va: 'm', link: u || undefined });
      });
    });
    L.band('wf_h', 'Hypothesis', 'Academic sales would earn in lakhs; CRO contracts at ₹12–25 L per client a year can earn in crores.', 120, y + 4 + ch + 36, 1680, 'ink');
  }
  L.notes(`Pipelines give Chronoscope its value, so the first goal is to build more of them with academic labs.
Pipelines create value: 2 pipelines today. Each validated pipeline adds an assay we can offer, and more pipelines build reputation and trust with labs, CROs and partners. Year 1 target: 5–8 pipelines.
Academia brings new assays: academic labs keep starting new kinds of experiments; each one needs its own analysis, so each adds a pipeline to the library (Sivagurunathan et al. 2023 [33]; Cimini 2024 [30]).
Academia pays little: ₹0. Researchers already use free tools, so they expect not to pay for analysis software (interviews [11]).
Hypothesis: academic sales would earn in lakhs; CRO contracts at ₹12–25 L per client a year can earn in crores.`);

  // ============ 25 Industry demand for image analysis ============
  L.slide();
  y = L.head(E5, 'Industry demand for image analysis', 'From company sources: who analyses images in industry, and who pays');
  {
    const rows = [
      ['Pharma and biotech outsource image analysis', 'OracleBio, a specialist image-analysis CRO, serves pharma and biotech clients worldwide', [['OracleBio, Business Wire [35]', 35]]],
      ['CROs sell image analysis as a service', 'Charles River offers GLP-validated custom image analysis; Syngene offers advanced image analysis', [['Charles River [6]', 6], ['Syngene [8]', 8]]],
      ['CROs buy AI software from outside vendors', 'Charles River runs Deciphex’s AI pathology platform and Visiopharm software', [['Charles River [6] [7]', 7]]],
      ['CROs also bring in specialist partners', 'IQVIA Laboratories added OracleBio’s AI image analysis to its digital pathology services', [['IQVIA Laboratories [34]', 34]]],
    ];
    let yy = y + 2;
    const tx = 120 + 80, tw2 = 1800 - tx;
    const ys = [];
    rows.forEach(([t, d, src], i) => {
      ys.push(yy);
      L.num(`id_n${i}`, i + 1, 120, yy - 2, 56, 'green');
      L.text(`id_t${i}`, t, tx, yy, tw2 - 420, 48, { f: 'bold', sz: S, c: C.ink, va: 'm' });
      let sx = 1800;
      src.slice().reverse().forEach(([st, n], j) => {
        const w = Math.ceil(L.tw(st, B)) + 8;
        L.text(`id_s${i}_${j}`, st, sx - w, yy + 4, w + 4, LH, { c: C.mute, align: 'r', va: 'm', link: url(n) });
        sx -= w + 24;
      });
      const dh = L.para(`id_d${i}`, d, tx, yy + 50, tw2);
      yy += 50 + dh + 26;
    });
    ys.slice(1).forEach((v, i) => add({ k: 'line', name: `id_c${i}`, x1: 148, y1: ys[i] + 62, x2: 148, y2: v - 8, c: C.gl2, w: 4 }));
    L.band('id_ins', 'Insight', 'Pharma and biotech pay CROs and specialists to analyse their images, and CROs pay for AI tools and specialist partners to do it.', 120, yy + 8, 1680, 'ink');
  }
  L.notes(`From company sources: who analyses images in industry, and who pays.
1 Pharma and biotech outsource image analysis: OracleBio, a specialist image-analysis CRO, serves pharma and biotech clients worldwide (OracleBio, Business Wire [35]).
2 CROs sell image analysis as a service: Charles River offers GLP-validated custom image analysis; Syngene offers advanced image analysis (Charles River [6], Syngene [8]).
3 CROs buy AI software from outside vendors: Charles River runs Deciphex's AI pathology platform and Visiopharm software (Charles River [6] [7]).
4 CROs also bring in specialist partners: IQVIA Laboratories added OracleBio's AI image analysis to its digital pathology services (IQVIA Laboratories [34]).
Insight: pharma and biotech pay CROs and specialists to analyse their images, and CROs pay for AI tools and specialist partners to do it.`);

  // ============ 26 Revenue streams ============
  L.slide();
  y = L.head(E5, 'Revenue streams');
  {
    const st = [
      ['Stage 1', 'Year 1–2', 'Pipelines', 'Paid pilots and custom pipelines built for a client’s assay', 'w'],
      ['Stage 2', 'Year 2+', 'Analysis and reports', 'We run the analysis for CROs, biotech and labs abroad', 't'],
      ['Stage 3', 'Year 3+', 'Certified studies', 'GLP-ready analysis for larger pharma contracts', 'i'],
    ];
    const gap = 24, cw = (1680 - 2 * gap) / 3, pad = 30, iw = cw - 2 * pad;
    const dh = Math.max(...st.map(([, , , d]) => L.BHh(L.lines(d, iw))));
    const ch = pad + 52 + 12 + 48 + 6 + dh + pad - 4;
    st.forEach(([a, yr, t, d, k], i) => {
      const x = 120 + i * (cw + gap), cy = y + 4;
      const ink = k === 'i';
      add({ k: 'rect', name: `rs_k${i}`, x, y: cy, w: cw, h: ch, r: 28, fill: ink ? INKG : k === 't' ? C.gl : C.white, line: ink ? undefined : { c: k === 't' ? C.gs : C.line, w: 2 }, sh: k === 'w' ? 'soft' : undefined });
      L.text(`rs_a${i}`, a, x + pad, cy + pad, 200, 52, { f: 'bold', c: ink ? C.gs : C.gt, va: 'm' });
      L.chip(`rs_y${i}`, yr, x + cw - pad, cy + pad, { align: 'r', style: ink ? 'white' : k === 't' ? 'solid' : 'grey' });
      L.text(`rs_t${i}`, t, x + pad, cy + pad + 64, iw, 48, { f: 'bold', sz: S, c: ink ? C.white : C.ink, va: 'm' });
      L.para(`rs_d${i}`, d, x + pad, cy + pad + 118, iw, { c: ink ? 'D5DEE7' : C.body });
      if (i < 2) L.arrow(`rs_ar${i}`, x + cw + 2, cy + ch / 2, x + cw + gap - 2, cy + ch / 2, { c: C.g, w: 4, head: 10 });
    });
    const ty = y + 4 + ch + 40;
    L.table('rs_tb', 120, ty, [{ w: 620, h: 'Revenue stream' }, { w: 160, h: 'Stage', align: 'c' }, { w: 480, h: 'Who pays' }, { w: 420, h: 'Indicative price', align: 'r' }], [
      { cells: ['Paid pilot', '1', 'CRO, biotech', '₹3 – 5 L'], cc: [C.ink, C.body, C.body, C.ink] },
      { cells: ['Custom pipeline', '1', 'Any industry client', '₹8 – 12 L each'], cc: [C.ink, C.body, C.body, C.ink] },
      { cells: ['Analysis projects and reports', '2', 'CRO, biotech, pharma', '₹12 – 25 L / client / yr'], cc: [C.ink, C.body, C.body, C.ink] },
      { cells: ['International lab projects', '2', 'Labs abroad', '~₹20 L / yr'], cc: [C.ink, C.body, C.body, C.ink] },
    ], { vp: 9 });
  }
  L.notes(`Stage 1 (Year 1–2), pipelines: paid pilots and custom pipelines built for a client's assay.
Stage 2 (Year 2+), analysis and reports: we run the analysis for CROs, biotech and labs abroad.
Stage 3 (Year 3+), certified studies: GLP-ready analysis for larger pharma contracts.
Indicative prices: paid pilot (stage 1, CRO or biotech) ₹3 – 5 L; custom pipeline (stage 1, any industry client) ₹8 – 12 L each; analysis projects and reports (stage 2, CRO, biotech, pharma) ₹12 – 25 L per client per year; international lab projects (stage 2, labs abroad) ~₹20 L a year.`);

  // ============ 27 Three-year strategy ============
  L.slide();
  y = L.head(E5, 'Three-year strategy');
  {
    const yrs = [
      ['Year 1', 'Build trust', 'Free for academic labs', ['10–15 partner labs under data-sharing agreements', '5–8 validated pipelines', '1–2 papers with partners', '2 paid pilots alongside'], 'w'],
      ['Year 2', 'Approach CROs', 'Analysis partner to industry', ['Partner with 2–3 Indian CROs', '4+ biotech and CRO clients', 'Data-security readiness (ISO 27001)', 'Grow the analyst team'], 't'],
      ['Year 3+', 'Scale', 'Certified, trusted partner', ['Data-integrity validation, then GLP', '10–30 industry clients', 'Larger pharma contracts', 'International clients'], 'i'],
    ];
    const gap = 24, cw = (1680 - 2 * gap) / 3, pad = 30, iw = cw - 2 * pad;
    const bh = Math.max(...yrs.map(([, , , bl]) => bl.reduce((a, t) => a + L.BHh(L.lines(t, iw - 26)) - 4 + 12, 0) - 12));
    const ch = pad + 52 + 14 + 48 + 4 + LH + 22 + bh + pad;
    yrs.forEach(([yr, t, sub, bl, k], i) => {
      const x = 120 + i * (cw + gap), cy = y + 4, ink = k === 'i';
      add({ k: 'rect', name: `ty_k${i}`, x, y: cy, w: cw, h: ch, r: 28, fill: ink ? INKG : k === 't' ? C.gl : C.white, line: ink ? undefined : { c: k === 't' ? C.gs : C.line, w: 2 }, sh: k === 'w' ? 'soft' : undefined });
      L.chip(`ty_y${i}`, yr, x + pad, cy + pad, { style: ink ? 'white' : k === 't' ? 'solid' : 'ink' });
      L.text(`ty_t${i}`, t, x + pad, cy + pad + 66, iw, 48, { f: 'bold', sz: S, c: ink ? C.white : C.ink, va: 'm' });
      L.text(`ty_s${i}`, sub, x + pad, cy + pad + 118, iw, LH, { f: 'semi', c: ink ? C.gs : C.gt, va: 'm' });
      add({ k: 'line', name: `ty_l${i}`, x1: x + pad, y1: cy + pad + 118 + LH + 10, x2: x + cw - pad, y2: cy + pad + 118 + LH + 10, c: ink ? '33465A' : k === 't' ? C.gl2 : C.line, w: 2 });
      L.bullets(`ty_b${i}`, bl, x + pad, cy + pad + 118 + LH + 22, iw, { gap: 12, c: ink ? C.white : C.body, dot: ink ? C.gs : C.g });
      if (i < 2) L.arrow(`ty_ar${i}`, x + cw + 2, cy + 56, x + cw + gap - 2, cy + 56, { c: C.g, w: 4, head: 10 });
    });
    L.band('ty_why', 'Why parallel', 'Paid pilots start in Year 1, alongside free academic use, so there is no long period without income.', 120, y + 4 + ch + 36, 1680, 'tint');
  }
  L.notes(`Year 1, build trust (free for academic labs): 10–15 partner labs under data-sharing agreements; 5–8 validated pipelines; 1–2 papers with partners; 2 paid pilots alongside.
Year 2, approach CROs (analysis partner to industry): partner with 2–3 Indian CROs; 4+ biotech and CRO clients; data-security readiness (ISO 27001); grow the analyst team.
Year 3+, scale (certified, trusted partner): data-integrity validation, then GLP; 10–30 industry clients; larger pharma contracts; international clients.
Why parallel: paid pilots start in Year 1, alongside free academic use, so there is no long period without income.`);

  // ============ 28 Sales forecast ============
  L.slide();
  y = L.head(E5, 'Sales forecast');
  {
    const data = { a: [6, 48, 200, 396, 750], c: [4, 24, 50, 88, 120], i: [0, 20, 42, 63, 84] };
    const tot = [10, 92, 292, 547, 954], lab = ['₹10 L', '₹92 L', '₹2.9 cr', '₹5.5 cr', '₹9.5 cr'];
    const col = { a: C.g, c: C.gs, i: C.gd };
    const cx0 = 150, cw = 640, base = 940, maxH = 520, k = maxH / 954, bw = 84, step = cw / 5;
    add({ k: 'line', name: 'sf_base', x1: 120, y1: base, x2: 120 + cw + 20, y2: base, c: C.faint, w: 2 });
    tot.forEach((t, i) => {
      const bx = cx0 + i * step + (step - bw) / 2;
      let top = base;
      ['a', 'c', 'i'].forEach((s) => {
        const h = data[s][i] * k;
        if (h > 0.5) { add({ k: 'rect', name: `sf_${s}${i}`, x: bx, y: top - h, w: bw, h: Math.max(h, 2), fill: col[s] }); top -= h; }
      });
      L.text(`sf_t${i}`, lab[i], bx - 50, top - 48, bw + 100, LH, { f: 'bold', c: C.ink, align: 'c', va: 'm' });
      L.text(`sf_x${i}`, `Y${i + 1}`, bx - 20, base + 10, bw + 40, LH, { f: 'semi', c: C.mute, align: 'c', va: 'm' });
    });
    const tx = 860, cols = [{ w: 348, h: '₹ lakh' }, { w: 144, h: 'Y1', align: 'r' }].concat([2, 3, 4, 5].map((n) => ({ w: 112, h: `Y${n}`, align: 'r' })));
    const R = (cells, o = {}) => Object.assign({ cells, cc: [C.ink, C.body, C.body, C.body, C.body, C.body] }, o);
    const th = L.table('sf_tb', tx, y - 4, cols, [
      R(['Analysis clients', '2 pilots', '4', '10', '18', '30'], { dot: col.a }),
      R(['Revenue', '6', '48', '200', '396', '750']),
      R(['Custom pipelines', '1', '3', '5', '8', '10'], { dot: col.c }),
      R(['Revenue', '4', '24', '50', '88', '120']),
      R(['International labs', '0', '1', '2', '3', '4'], { dot: col.i }),
      R(['Revenue', '0', '20', '42', '63', '84']),
      { cells: ['Total revenue', '10', '92', '292', '547', '954'], f: 'bold', c: C.ink, fill: C.gl },
    ], { vp: 7 });
    L.para('sf_note', 'Average price per analysis client rises from ₹12 L (Y2) to ₹25 L (Y5); pilots ₹3 L each. All figures are assumptions to validate.', tx, y - 4 + th + 22, 1800 - tx, { c: C.mute });
  }
  L.notes(`Sales forecast, ₹ lakh, Y1 to Y5. Total revenue: ₹10 L, ₹92 L, ₹2.9 cr, ₹5.5 cr, ₹9.5 cr (10, 92, 292, 547, 954 lakh).
Analysis clients: 2 pilots, 4, 10, 18, 30; revenue 6, 48, 200, 396, 750.
Custom pipelines: 1, 3, 5, 8, 10; revenue 4, 24, 50, 88, 120.
International labs: 0, 1, 2, 3, 4; revenue 0, 20, 42, 63, 84.
Average price per analysis client rises from ₹12 L (Y2) to ₹25 L (Y5); pilots ₹3 L each. All figures are assumptions to validate.`);

  // ============ 29 Start-up and operating expenses ============
  L.slide();
  y = L.head(E5, 'Start-up and operating expenses');
  {
    const lw = 650;
    L.sub('ex_sh', 'Start-up costs · one time', 120, y - 6, lw);
    L.table('ex_st', 120, y + 52, [{ w: 490, h: 'Item' }, { w: 160, h: '₹', align: 'r' }], [
      ['Company registration, legal', '₹0.5 L'],
      ['Laptops + GPU workstation', '₹4.5 L'],
      ['Website, brand, trademark', '₹1.0 L'],
      ['Initial data annotation', '₹1.0 L'],
      { cells: ['Total', '₹7.0 L'], f: 'bold', fill: C.gl, c: C.ink },
    ], { vp: 8 });
    const tx = 120 + lw + 56, tw2 = 1800 - tx;
    L.sub('ex_oh', 'Operating costs', tx, y - 6, tw2);
    const cols = [{ w: tw2 - 5 * 104, h: '₹ lakh' }].concat([1, 2, 3, 4, 5].map((n) => ({ w: 104, h: `Y${n}`, align: 'r' })));
    const th = L.table('ex_op', tx, y + 52, cols, [
      ['Team salaries', '18', '55', '110', '170', '300'],
      ['Office, incubator', '1.2', '3', '8', '12', '18'],
      ['Software, data security', '2', '4', '8', '12', '15'],
      ['Sales, conferences', '3', '6', '15', '25', '35'],
      ['Certification, legal', '1', '6', '15', '25', '30'],
      ['Admin, accounting', '1.5', '3', '6', '9', '12'],
      { cells: ['Fixed costs', '26.7', '77', '162', '253', '410'], f: 'bold', fill: C.gl, c: C.ink },
      ['Variable: cloud GPU, project analysts (25% of revenue)', '2.5', '23', '73', '137', '239'],
    ], { vp: 7 });
    L.band('ex_note', '', 'Team grows from 2 founders + 1 engineer (Y1) to ~25 people (Y5). Cloud credits cover most Y1 compute.', 120, Math.min(y + 52 + th + 30, 900), 1680, 'surf');
  }
  L.notes(`Start-up costs (one time): company registration and legal ₹0.5 L; laptops and a GPU workstation ₹4.5 L; website, brand and trademark ₹1.0 L; initial data annotation ₹1.0 L; total ₹7.0 L.
Operating costs (₹ lakh, Y1 to Y5): team salaries 18, 55, 110, 170, 300; office and incubator 1.2, 3, 8, 12, 18; software and data security 2, 4, 8, 12, 15; sales and conferences 3, 6, 15, 25, 35; certification and legal 1, 6, 15, 25, 30; admin and accounting 1.5, 3, 6, 9, 12. Fixed costs 26.7, 77, 162, 253, 410.
Variable costs (cloud GPU and project analysts, 25% of revenue): 2.5, 23, 73, 137, 239.
The team grows from 2 founders and 1 engineer (Y1) to about 25 people (Y5). Cloud credits cover most Y1 compute.`);

  // ============ 30 Profit and cash flow projection ============
  L.slide();
  y = L.head(E5, 'Profit and cash flow projection');
  {
    const cols = [{ w: 1680 - 5 * 200, h: '₹ lakh' }].concat([1, 2, 3, 4, 5].map((n) => ({ w: 200, h: `Year ${n}`, align: 'r' })));
    const neg = (v) => (String(v).startsWith('–') ? C.coral : C.ink);
    const th = L.table('pc_tb', 120, y - 4, cols, [
      ['Revenue', '10', '92', '292', '547', '954'],
      ['Fixed costs', '26.7', '77', '162', '253', '410'],
      ['Variable costs (25%)', '2.5', '23', '73', '136.8', '238.5'],
      ['Start-up costs', '7', '–', '–', '–', '–'],
      { cells: ['Operating profit (before tax)', '–26.2', '–8.0', '57.0', '157.2', '305.5'], f: 'bold', fill: C.gl, cc: [C.ink].concat(['–26.2', '–8.0', '57.0', '157.2', '305.5'].map(neg)) },
      ['Operating margin', '–', '–9%', '20%', '29%', '32%'],
      ['Grants received', '30', '50', '–', '–', '–'],
      { cells: ['Closing cash balance', '3.8', '45.8', '102.8', '260.1', '565.5'], f: 'bold', fill: C.gl, c: C.ink },
    ], { vp: 6 });
    const gap = 24, kw = (1680 - 2 * gap) / 3, pad = 28, ky = y - 4 + th + 30, kh = 1010 - ky;
    const kp = [['piggy-bank', 'Lowest cash', '₹3.8 L', 'at end of Year 1'], ['trending-up', 'First profitable year', 'Year 3', ''], ['landmark', 'Grants needed', '₹80 L', 'no equity in Years 1–2']];
    kp.forEach(([ic, l, v, d], i) => {
      const kx = 120 + i * (kw + gap);
      L.card(`pc_k${i}`, kx, ky, kw, kh, i === 1 ? { fill: C.gl, line: { c: C.gs, w: 2 } } : {});
      L.badge(`pc_b${i}`, ic, kx + pad, ky + (kh - 64) / 2, 64, i === 1 ? 'solid' : 'tint');
      const tx = kx + pad + 88, tw3 = kw - 2 * pad - 88, blk = LH + 48 + (d ? LH : 0), ty = ky + (kh - blk) / 2;
      L.text(`pc_l${i}`, l, tx, ty, tw3, LH, { f: 'semi', c: C.mute, va: 'm' });
      L.text(`pc_v${i}`, v, tx, ty + LH, tw3, 48, { f: 'bold', sz: S, c: C.gt, va: 'm' });
      if (d) L.text(`pc_d${i}`, d, tx, ty + LH + 48, tw3, LH, { c: C.body, va: 'm' });
    });
  }
  L.notes(`Profit and cash flow projection, ₹ lakh, Year 1 to Year 5.
Revenue 10, 92, 292, 547, 954. Fixed costs 26.7, 77, 162, 253, 410. Variable costs (25%) 2.5, 23, 73, 136.8, 238.5. Start-up costs 7 in Year 1.
Operating profit (before tax) –26.2, –8.0, 57.0, 157.2, 305.5; operating margin –9% in Year 2, then 20%, 29%, 32%.
Grants received 30 (Year 1) and 50 (Year 2). Closing cash balance 3.8, 45.8, 102.8, 260.1, 565.5.
Lowest cash: ₹3.8 L at the end of Year 1. First profitable year: Year 3. Grants needed: ₹80 L, no equity in Years 1–2.`);

  // ============ 31 Sources of funds ============
  L.slide();
  y = L.head(E5, 'Sources of funds');
  {
    const cols = [
      ['landmark', 'Government grants', [
        ['Startup India Seed Fund (SISFS)', 'Up to ₹20 L grant for proof of concept, through an incubator [25]', 25],
        ['BIRAC BIG', 'Up to ₹50 L grant over 18 months for biotech ideas [24]', 24],
        ['IIT Hyderabad incubator', 'Space, mentoring and access to SISFS', null],
      ]],
      ['cloud', 'Cloud and GPU credits', [
        ['AWS Activate', '$1,000 self-funded; more through incubator partners [26]', 26],
        ['Google for Startups Cloud', 'Up to $2,000 to start; $200K+ once funded [27]', 27],
        ['Microsoft for Startups · NVIDIA Inception', 'Up to $5,000 Azure credits [28]; free GPU-partner credits [29]', 28],
      ]],
    ];
    const cw = 816, pad = 32, iw = cw - 2 * pad, cy = y + 4;
    const ih = (items) => items.reduce((a, [t, d]) => a + L.SHh(L.subLines(t, iw)) - 2 + L.BHh(L.lines(d, iw)) + 20, 0) - 20;
    const ch = pad + 60 + 22 + Math.max(...cols.map((c) => ih(c[2]))) + pad;
    cols.forEach(([ic, t, items], i) => {
      const x = 120 + i * (cw + 48);
      L.card(`sf2_k${i}`, x, cy, cw, ch);
      L.badge(`sf2_b${i}`, ic, x + pad, cy + pad, 60, i ? 'tint' : 'solid');
      L.text(`sf2_t${i}`, t, x + pad + 80, cy + pad, iw - 80, 60, { f: 'bold', sz: S, c: C.ink, va: 'm' });
      let yy = cy + pad + 60 + 22;
      items.forEach(([a, d, n], j) => {
        if (j) add({ k: 'line', name: `sf2_l${i}_${j}`, x1: x + pad, y1: yy - 10, x2: x + cw - pad, y2: yy - 10, c: C.line, w: 2 });
        const th = L.sub(`sf2_it${i}_${j}`, a, x + pad, yy, iw, { f: 'semi' });
        const dh = L.para(`sf2_id${i}_${j}`, d, x + pad, yy + th - 2, iw, n ? { link: url(n) } : {});
        yy += th - 2 + dh + 20;
      });
    });
    L.band('sf2_plan', 'Plan', 'SISFS + incubator support (₹30 L) in Year 1, BIRAC BIG (₹50 L) in Year 2, pilot revenue from Year 1; seed investment only to scale faster.', 120, cy + ch + 36, 1680, 'ink');
  }
  L.notes(`Government grants: Startup India Seed Fund (SISFS), up to ₹20 L grant for proof of concept, through an incubator [25]; BIRAC BIG, up to ₹50 L grant over 18 months for biotech ideas [24]; IIT Hyderabad incubator, for space, mentoring and access to SISFS.
Cloud and GPU credits: AWS Activate, $1,000 self-funded, more through incubator partners [26]; Google for Startups Cloud, up to $2,000 to start and $200K+ once funded [27]; Microsoft for Startups, up to $5,000 Azure credits [28]; NVIDIA Inception, free GPU-partner credits [29].
Plan: SISFS and incubator support (₹30 L) in Year 1, BIRAC BIG (₹50 L) in Year 2, pilot revenue from Year 1; seed investment only to scale faster.`);

  // ============ 32 Next steps ============
  L.slide();
  y = L.head('NEXT STEPS · THESIS STAGE 2', 'Next steps');
  {
    const st = [
      ['Validate industry demand', 'Interview 5–8 CRO and biotech teams, including willingness to pay'],
      ['Build the desktop MVP', 'Local storage, parameter search and two pipelines (DBSCAN, fundus U-Net)'],
      ['Onboard 3–5 academic partner labs', 'Under data-sharing agreements, with credit on joint papers'],
      ['Run the first paid pilot', 'With a Hyderabad CRO or biotech company'],
      ['Incorporate and apply for grants', 'DPIIT recognition, Startup India Seed Fund, BIRAC BIG'],
    ];
    const rh = (1000 - y) / 5;
    st.forEach(([t, d], i) => {
      const yy = y + i * rh;
      if (i < 4) add({ k: 'line', name: `ns_c${i}`, x1: 152, y1: yy + 72, x2: 152, y2: yy + rh + 4, c: C.gl2, w: 4 });
      L.num(`ns_n${i}`, i + 1, 120, yy + 4, 64, i === 0 ? 'green' : 'tint');
      L.text(`ns_t${i}`, t, 220, yy, 760, 72, { f: 'bold', sz: S, c: C.ink, va: 'm' });
      L.para(`ns_d${i}`, d, 1000, yy + 16, 800, { c: C.body });
      if (i < 4) add({ k: 'line', name: `ns_l${i}`, x1: 220, y1: yy + rh - 12, x2: 1800, y2: yy + rh - 12, c: C.line, w: 2 });
    });
  }
  L.notes(`Next steps for Thesis Stage 2:
1 Validate industry demand: interview 5–8 CRO and biotech teams, including willingness to pay.
2 Build the desktop MVP: local storage, parameter search and two pipelines (DBSCAN, fundus U-Net).
3 Onboard 3–5 academic partner labs, under data-sharing agreements, with credit on joint papers.
4 Run the first paid pilot, with a Hyderabad CRO or biotech company.
5 Incorporate and apply for grants: DPIIT recognition, Startup India Seed Fund, BIRAC BIG.`);

  // ============ 33 References ============
  L.slide();
  y = L.head('REFERENCES', 'References');
  {
    const SHORT = [
      'Market Research Future · India CRO market',
      'Mordor Intelligence · India preclinical CROs',
      'Preclinical imaging market report, Aug 2026',
      'OMR Global · India digital pathology',
      'MarketsandMarkets · India microscopy software',
      'Charles River · Digital pathology services',
      'Charles River and Deciphex partnership, 2025',
      'Syngene · Image analysis capabilities',
      'Aiforia · Charles River lung fibrosis study',
      'Medicines Discovery Catapult · OracleBio',
      'Primary research · 35 user interviews',
      'MarketsandMarkets · Microscopy software',
      'DataHorizzon · Microscopy image analysis',
      'BioSpectrum India · Bioeconomy, Mar 2026',
      'PIB · India Bioeconomy Report 2026',
      'Siemens Xcelerator · IKOSA platform',
      'KML Vision · IKOSA plans and pricing',
      'Y Combinator · Biodock',
      'Aiforia · Research solutions',
      'Leica Microsystems · Aivia',
      'ZEISS · arivis Cloud',
      'CellCarta · Digital pathology solutions',
      'DST · GLP certified test facilities',
      'myScheme · Biotechnology Ignition Grant',
      'myScheme · Startup India Seed Fund',
      'AWS · Activate credits for startups',
      'Google for Startups Cloud Program',
      'Microsoft for Startups',
      'NVIDIA Inception',
      'Cimini (2024) · Journal of Microscopy',
      'Yamauchi & Uhlmann (2026) · Patterns',
      'Gómez-de-Mariscal et al. (2021) · Nat. Methods',
      'Sivagurunathan et al. (2023) · J. Microscopy',
      'IQVIA Laboratories · OracleBio collaboration',
      'OracleBio · GCP image analysis, 2021',
    ];
    const half = 18, cw = 820, rh = (1012 - (y - 14)) / half;
    SHORT.forEach((t, i) => {
      const c = i < half ? 0 : 1, r = i < half ? i : i - half;
      const x = 120 + c * (cw + 40), yy = y - 14 + r * rh, u = REFS[i][1];
      L.text(`rf_n${i}`, `[${i + 1}]`, x, yy, 72, rh, { f: 'semi', c: C.gt, va: 'm' });
      if (L.tw(t, B) > cw - 112) L.warn.push(`ref ${i + 1} too long`);
      L.text(`rf_t${i}`, t, x + 72, yy, cw - 100, rh, Object.assign({ c: C.ink, va: 'm' }, u ? { link: u } : {}));
      if (u) add({ k: 'icon', name: `rf_i${i}`, x: x + cw - 26, y: yy + (rh - 26) / 2, s: 26, icon: 'external-link', c: C.gd, sw: 2.2, link: u });
    });
    L.notes(REFS.map(([t, u], i) => `[${i + 1}] ${t}${u ? ' ' + u : ''}`).join('\n'));
  }

  // ============ 34 Thank you ============
  L.slide({ transition: { type: 'fade', dur: 700 } });
  add({ k: 'oval', name: 'cv_glow', x: 960, y: -120, w: 1100, h: 1100, fill: { rad: true, stops: [[0, 'E9F8EE'], [0.6, 'F5FCF7'], [1, 'FFFFFF']] } });
  add({ k: 'pic', name: 'cv_iith', x: 120, y: 64, w: 330, h: 108, src: path.join(__dirname, 'assets', 'iith-logo.png'), alt: 'Indian Institute of Technology Hyderabad' });
  L.chip('cv_tag', 'CHRONOSCOPE · THESIS STAGE 1', 120, 250, { f: 'bold', ls: 0.06, style: 'tint' });
  add({ k: 'text', name: 'cv_title', x: 116, y: 344, w: 900, h: 96, t: 'Thank you', f: 'disp', sz: L.H, ls: -0.03, c: C.ink, va: 'm' });
  L.para('cv_sub', 'Questions and feedback are welcome', 120, 456, 860, { sz: S, lh: 1.25, c: C.body });
  L.mark('ty_mk', 1440, 400, 190, { sw: 30 });
  add({ k: 'line', name: 'cv_rule', x1: 120, y1: 700, x2: 1800, y2: 700, c: C.line, w: 2 });
  L.text('ty_wl', 'Presented by', 120, 734, 800, LH, { f: 'semi', c: C.gt, va: 'm' });
  L.sub('ty_wn', 'Polisetti Likhit Sai', 120, 780, 800);
  L.para('ty_wd', 'EM25MTECH11003\nM.Tech Techno-Entrepreneurship\nIIT Hyderabad', 120, 836, 800);
  L.notes('Thank you. Questions and feedback are welcome. Polisetti Likhit Sai · EM25MTECH11003, M.Tech Techno-Entrepreneurship, IIT Hyderabad.');

  // ============ 35 Additional slide: applications of microscopy ============
  L.slide();
  y = L.head('ADDITIONAL SLIDE', 'Applications of microscopy');
  {
    const lw = 640, pad = 32;
    const qs = [['image', 'What are microscopy images?', 'Magnified pictures of cells, tissues or materials, captured with light, fluorescence or electron microscopes.'], ['eye', 'Why they matter', 'They reveal structure and change too small to see by eye, and are often the main evidence that an experiment worked.']];
    let yy = y + 4;
    qs.forEach(([ic, t, d], i) => {
      const dh = L.BHh(L.lines(d, lw - 2 * pad)), h = pad + 56 + 16 + L.SHh(1) + dh + pad - 6;
      add({ k: 'rect', name: `ap_q${i}`, x: 120, y: yy, w: lw, h, r: 28, fill: i ? C.gl : C.surf });
      L.badge(`ap_qb${i}`, ic, 120 + pad, yy + pad, 56, 'white');
      L.sub(`ap_qt${i}`, t, 120 + pad, yy + pad + 72, lw - 2 * pad);
      L.para(`ap_qd${i}`, d, 120 + pad, yy + pad + 70 + L.SHh(1), lw - 2 * pad);
      yy += h + 24;
    });
    const rx = 120 + lw + 48, rw = 1800 - rx;
    L.text('ap_fl', 'Our focus · life sciences', rx, y + 4, rw, LH, { f: 'bold', c: C.gt, va: 'm' });
    const fs = [
      ['dna', 'Biotechnology · BT', 'Gene expression, cell counts and protein location'],
      ['bone', 'Biomedical · BME', 'Cell growth on implants, scaffolds and tissue'],
      ['pill', 'Drug discovery', 'How cells respond to new drug candidates'],
      ['microscope', 'Pathology', 'Stained tissue sections to detect disease'],
    ];
    const gw = (rw - 24) / 2, iw = gw - 2 * pad;
    const ch = pad + 60 + 16 + L.SHh(Math.max(...fs.map(([, t]) => L.subLines(t, iw)))) + Math.max(...fs.map(([, , d]) => L.BHh(L.lines(d, iw)))) + pad - 8;
    fs.forEach(([ic, t, d], i) => {
      const x = rx + (i % 2) * (gw + 24), cy = y + 4 + LH + 18 + Math.floor(i / 2) * (ch + 24);
      L.card(`ap_k${i}`, x, cy, gw, ch);
      L.badge(`ap_b${i}`, ic, x + pad, cy + pad, 60, 'tint');
      const th = L.sub(`ap_t${i}`, t, x + pad, cy + pad + 76, iw);
      L.para(`ap_d${i}`, d, x + pad, cy + pad + 74 + th, iw);
    });
  }
  L.notes(`What are microscopy images? Magnified pictures of cells, tissues or materials, captured with light, fluorescence or electron microscopes.
Why they matter: they reveal structure and change too small to see by eye, and are often the main evidence that an experiment worked.
Our focus, life sciences: biotechnology (gene expression, cell counts and protein location); biomedical (cell growth on implants, scaffolds and tissue); drug discovery (how cells respond to new drug candidates); pathology (stained tissue sections to detect disease).`);
};
