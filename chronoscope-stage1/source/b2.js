// Slides 14–23: solution, value proposition, market analysis, Business Model Canvas. Sizes: 72 / 36 / 30 px only.
'use strict';
const REFS = require('./refs');
module.exports = (L) => {
  const { C, GG, INKG, S, B, LH } = L;
  const add = L.add;
  const E3 = '03 · SOLUTION', E4 = '04 · MARKET ANALYSIS', E5 = '05 · BUSINESS MODEL AND FINANCIALS';
  const url = (n) => REFS[n - 1][1];
  let y;

  // ============ 14 Proposed solution ============
  L.slide();
  y = L.head(E3, 'Proposed solution', 'Chronoscope, a desktop tool for researchers in academic labs and CROs.');
  {
    const cols = [
      ['folder-search', 'Store and find', [
        ['folder-tree', 'Experiment-organised storage', 'Time-series, single time point and multiple conditions'],
        ['search', 'Search by parameters', 'Find any experiment or image by vector, dose, dilution or time point'],
        ['lock', 'Data stays on their computer', 'Local storage; images are encrypted and deleted after any cloud analysis'],
      ]],
      ['chart-scatter', 'Analyse', [
        ['badge-check', 'Validated pipelines', 'Ready pipelines from our library, no code needed'],
        ['wrench', 'Custom pipelines', 'Built and validated for a lab’s own assay'],
        ['file-text', 'Reports with a full run record', 'Measurements, figures and fair-comparison checks'],
      ]],
    ];
    const cw = 816, pad = 32, cy = y + 4, hh = 96;
    const ih = cols.map(([, , items]) => items.reduce((a, [, t, d]) => a + Math.max(60, L.SHh(L.subLines(t, cw - 2 * pad - 84)) + L.BHh(L.lines(d, cw - 2 * pad - 84)) - 2) + 26, 0));
    const ch = hh + 28 + Math.max(...ih) - 26 + pad;
    cols.forEach(([ic, t, items], i) => {
      const x = 120 + i * (cw + 48);
      L.card(`ps_k${i}`, x, cy, cw, ch);
      add({ k: 'rect', name: `ps_h${i}`, x, y: cy, w: cw, h: hh, r: 28, fill: i ? C.gd : C.ink });
      add({ k: 'rect', name: `ps_hf${i}`, x, y: cy + hh - 28, w: cw, h: 28, fill: i ? C.gd : C.ink });
      add({ k: 'icon', name: `ps_hi${i}`, x: x + pad, y: cy + 26, s: 44, icon: ic, c: C.white, sw: 2.2 });
      L.text(`ps_ht${i}`, t, x + pad + 64, cy, cw - 2 * pad - 64, hh, { f: 'bold', sz: S, c: C.white, va: 'm' });
      let yy = cy + hh + 28;
      items.forEach(([ic2, t2, d2], j) => {
        yy += L.item(`ps_i${i}_${j}`, ic2, t2, d2, x + pad, yy, cw - 2 * pad, { d: 60, tdy: 2 }) + 26;
      });
    });
  }
  L.notes(`Chronoscope is a desktop tool for researchers in academic labs and CROs.
Store and find: experiment-organised storage (time-series, single time point and multiple conditions); search by parameters (find any experiment or image by vector, dose, dilution or time point); data stays on their computer (local storage; images are encrypted and deleted after any cloud analysis).
Analyse: validated pipelines (ready pipelines from our library, no code needed); custom pipelines (built and validated for a lab's own assay); reports with a full run record (measurements, figures and fair-comparison checks).`);

  // ============ 15 Value proposition ============
  L.slide();
  y = L.head(E3, 'Value proposition');
  {
    const st = 'For researchers who spend a lot of time finding and analysing microscopy images, Chronoscope is a desktop tool that organises experiments, finds any image by its parameters and runs validated analysis pipelines, with data kept on their own computer, unlike scattered folders, manual analysis or software that needs coding and model training.';
    const n = L.lines(st, 1680 - 96), sh = n * LH + 36;
    L.card('vp_k', 120, y - 6, 1680, sh);
    add({ k: 'rect', name: 'vp_bar', x: 120, y: y - 6, w: 12, h: sh, r: 6, fill: GG });
    L.para('vp_t', st, 168, y - 6 + 18, 1680 - 96, { c: C.ink });
    // value proposition canvas as a fit table
    const hy = y - 6 + sh + 24, lw = 870, mw = 80, rx = 120 + lw + mw, rw = 1800 - rx;
    add({ k: 'rect', name: 'vp_sq', x: 120, y: hy + 10, w: 28, h: 28, r: 4, fill: C.white, line: { c: C.g, w: 4 } });
    L.text('vp_lh', [{ t: 'Value map', f: 'bold', sz: S, c: C.ink }, { t: ' · Chronoscope', f: 'semi', c: C.mute }], 160, hy, lw - 40, 48, { va: 'm' });
    add({ k: 'oval', name: 'vp_ci', x: rx + 10, y: hy + 10, w: 28, h: 28, fill: C.white, line: { c: C.g, w: 4 } });
    L.text('vp_rh', [{ t: 'Customer profile', f: 'bold', sz: S, c: C.ink }, { t: ' · Life science researchers', f: 'semi', c: C.mute }], rx + 48, hy, rw - 40, 48, { va: 'm' });
    const rows = [
      ['Products & services', 'Desktop app · Experiment-organised storage · Search by parameters · Validated and custom pipelines · Analysis reports', 'Customer jobs', 'Store and find images · Quantify results for papers and reports · Compare conditions and time points'],
      ['Gain creators', 'Ready figures and measurements · Full, auditable run record', 'Gains', 'Find any image in seconds · Results they can trust and defend'],
      ['Pain relievers', 'Images organised by experiment · No-code, validated analysis · Data stays on their computer', 'Pains', 'Scattered folders · Slow, expert-only analysis · Data-sharing worries'],
    ];
    const pad = 16, iw = lw - 2 * pad, irw = rw - 2 * pad;
    let ry = hy + 60;
    rows.forEach(([a, at, b, bt], i) => {
      const ra = [{ t: a + '   ', f: 'bold', c: C.gt }, { t: at, c: C.ink }], rb = [{ t: b + '   ', f: 'bold', c: C.gt }, { t: bt, c: C.ink }];
      const nl = Math.max(L.lines(ra, iw), L.lines(rb, irw)), rh = nl * LH + 2 * pad;
      add({ k: 'rect', name: `vp_a${i}`, x: 120, y: ry, w: lw, h: rh, r: 20, fill: C.surf });
      L.para(`vp_at${i}`, ra, 120 + pad, ry + pad, iw);
      add({ k: 'rect', name: `vp_b${i}`, x: rx, y: ry, w: rw, h: rh, r: 20, fill: C.gl });
      L.para(`vp_bt${i}`, rb, rx + pad, ry + pad, irw);
      L.arrow(`vp_r${i}`, 120 + lw + 14, ry + rh / 2, rx - 14, ry + rh / 2, { c: C.g, w: 4, head: 12 });
      ry += rh + 10;
    });
    if (ry - 10 > 1012) L.warn.push(`slide 15: canvas ends at ${ry - 10}`);
    L.chip('vp_fit', 'FIT', 120 + lw + 2, hy - 2, { style: 'solid', f: 'bold', ls: 0.04, pad: 12 });
  }
  L.notes(`Value proposition statement: for researchers who spend a lot of time finding and analysing microscopy images, Chronoscope is a desktop tool that organises experiments, finds any image by its parameters and runs validated analysis pipelines, with data kept on their own computer, unlike scattered folders, manual analysis or software that needs coding and model training.
Value proposition canvas. Value map (Chronoscope): products and services are the desktop app, experiment-organised storage, search by parameters, validated and custom pipelines, and analysis reports; gain creators are ready figures and measurements and a full, auditable run record; pain relievers are images organised by experiment, no-code validated analysis, and data that stays on their computer.
Customer profile (life science researchers): jobs are to store and find images, quantify results for papers and reports, and compare conditions and time points; gains are finding any image in seconds and results they can trust and defend; pains are scattered folders, slow expert-only analysis and data-sharing worries.`);

  // ============ 16 Market insights ============
  L.slide();
  y = L.head(E4, 'Market insights');
  {
    const cards = [
      ['building-2', 'India CRO market', '$6.7B → $12.0B', '2025 to 2035, driven by rising demand for outsourcing from pharma and biotech', 'Market Research Future, Aug 2026 [1]', 1],
      ['flask-conical', 'India preclinical CROs', '$221M → $301M', '2025 to 2030; the research stage where our image analysis fits', 'Mordor Intelligence [2]', 2],
      ['scan-eye', 'Preclinical imaging', 'Fastest', 'Services, including AI-based analysis, are the fastest-growing segment as drug developers outsource', 'Market report, Aug 2026 [3]', 3],
      ['microscope', 'India digital pathology', '25.2% CAGR', '$30.2M (2025) to $284.6M (2035); pharma and biotech use it for drug development', 'OMR Global [4]', 4],
      ['monitor', 'India microscopy software', '16% CAGR', '$74.8M (2026) to $157.1M (2031), faster than the global market', 'MarketsandMarkets [5]', 5],
    ];
    const pad = 28, gap = 24;
    const top = cards.slice(0, 3), bot = cards.slice(3);
    const w3 = (1680 - 2 * gap) / 3, w2 = (1680 - gap) / 2;
    const hOf = (c, w) => pad + LH + 8 + 48 + 10 + L.BHh(L.lines(c[3], w - 2 * pad)) + 6 + L.lines(c[4], w - 2 * pad) * LH + pad;
    const h3 = Math.max(...top.map((c) => hOf(c, w3))), h2 = Math.max(...bot.map((c) => hOf(c, w2)));
    const draw = (c, x, yy, w, h, i) => {
      const [ic, lab, stat, d, src, ref] = c;
      L.card(`mi_k${i}`, x, yy, w, h);
      L.badge(`mi_b${i}`, ic, x + w - pad - 56, yy + pad, 56, 'tint');
      L.text(`mi_l${i}`, lab, x + pad, yy + pad, w - 2 * pad - 70, LH, { f: 'semi', c: C.mute, va: 'm' });
      L.text(`mi_s${i}`, stat, x + pad, yy + pad + LH + 8, w - 2 * pad - 70, 48, { f: 'bold', sz: S, c: C.gt, va: 'm' });
      L.para(`mi_d${i}`, d, x + pad, yy + pad + LH + 66, w - 2 * pad, { c: C.ink });
      const sl = L.lines(src, w - 2 * pad);
      L.para(`mi_r${i}`, src, x + pad, yy + h - pad - sl * LH, w - 2 * pad, { c: C.mute, link: url(ref) });
    };
    top.forEach((c, i) => draw(c, 120 + i * (w3 + gap), y + 4, w3, h3, i));
    bot.forEach((c, i) => draw(c, 120 + i * (w2 + gap), y + 4 + h3 + gap, w2, h2, i + 3));
  }
  L.notes(`India CRO market: $6.7B to $12.0B, 2025 to 2035, driven by rising demand for outsourcing from pharma and biotech (Market Research Future, Aug 2026 [1]).
India preclinical CROs: $221M to $301M, 2025 to 2030; the research stage where our image analysis fits (Mordor Intelligence [2]).
Preclinical imaging: services, including AI-based analysis, are the fastest-growing segment as drug developers outsource (market report, Aug 2026 [3]).
India digital pathology: 25.2% CAGR, $30.2M (2025) to $284.6M (2035); pharma and biotech use it for drug development (OMR Global [4]).
India microscopy software: 16% CAGR, $74.8M (2026) to $157.1M (2031), faster than the global market (MarketsandMarkets [5]).`);

  // ============ 17 Market size ============
  L.slide();
  y = L.head(E4, 'Market size: TAM, SAM and SOM');
  {
    const cx = 330, R = 210, base = y + 2 * R + 6;
    [[R, C.gl, C.gl2, 'TAM'], [140, C.gl2, C.gs, 'SAM'], [68, GG, null, 'SOM']].forEach(([r, f, ln, t], i) => {
      add({ k: 'oval', name: `ms_c${i}`, x: cx - r, y: base - 2 * r, w: 2 * r, h: 2 * r, fill: f, line: ln ? { c: ln, w: 3 } : undefined });
      const ty = i === 2 ? base - r - LH / 2 : base - 2 * r + 20;
      L.text(`ms_ct${i}`, t, cx - 100, ty, 200, LH, { f: 'bold', c: i === 2 ? C.white : C.gt, align: 'c', va: 'm' });
    });
    const rx = cx + R + 90, rw = 1800 - rx;
    const NB = (t) => t.replace(/ – /g, '\u00A0–\u00A0').replace(/(\d) (cr|L|M|B)\b/g, '$1\u00A0$2');
    const rows = [
      ['TAM', 'USD 1.7 – 2.9 B', 'Global microscopy image-analysis software, 2025 [12][13]', 'tint'],
      ['SAM', 'USD 12 – 30 M', NB('Image analysis paid for by industry labs in India (₹100 – 250 cr)'), 'tint'],
      ['SOM', '₹2.9 cr → ₹9.5 cr', 'Year 3 to Year 5, from 17 to 44 engagements', 'solid'],
    ];
    let ry = y;
    rows.forEach(([k, v, d, st], i) => {
      L.chip(`ms_k${i}`, k, rx, ry + 2, { style: st, f: 'bold' });
      L.text(`ms_v${i}`, v, rx + 130, ry, rw - 130, 52, { f: 'bold', sz: S, c: C.ink, va: 'm' });
      const dh = L.para(`ms_d${i}`, d, rx + 130, ry + 54, rw - 130, { c: C.body });
      ry += 54 + dh + 16;
      if (i < 2) add({ k: 'line', name: `ms_l${i}`, x1: rx, y1: ry - 8, x2: 1800, y2: ry - 8, c: C.line, w: 2 });
    });
    const hy = Math.max(base, ry) + 30, pad = 30, iw = 1680 - 2 * pad;
    const bl = [
      'SAM top-down: India microscopy software, $74.8M in 2026 [5], × ~40% industry R&D share',
      'SAM bottom-up: ~600 image-based biotech startups × ₹5 L, plus ~150 CROs and pharma R&D × ₹50 L [14]',
      'SOM: built from client numbers in our sales forecast; ~1 – 8% of SAM',
    ];
    const bh = bl.reduce((a, t) => a + L.BHh(L.lines(t, iw - 26)) - 4 + 8, 0) - 8;
    const ch = pad + 52 + 12 + bh + pad - 6;
    add({ k: 'rect', name: 'ms_how', x: 120, y: hy, w: 1680, h: ch, r: 28, fill: C.surf });
    L.text('ms_hh', 'How we sized it', 120 + pad, hy + pad, 600, 52, { f: 'bold', sz: S, c: C.ink, va: 'm' });
    L.chip('ms_fx', 'Assumptions to validate · ₹85 = $1', 1800 - pad, hy + pad, { style: 'amber', align: 'r' });
    L.bullets('ms_hb', bl, 120 + pad, hy + pad + 64, iw, { gap: 8 });
    if (hy + ch > 1012) L.warn.push(`slide 17 ends at ${hy + ch}`);
  }
  L.notes(`TAM: USD 1.7 – 2.9 B, global microscopy image-analysis software, 2025 [12][13].
SAM: USD 12 – 30 M, image analysis paid for by industry labs in India (₹100 – 250 cr).
SOM: ₹2.9 cr to ₹9.5 cr, Year 3 to Year 5, from 17 to 44 engagements.
How we sized it. SAM top-down: India microscopy software, $74.8M in 2026 [5], × ~40% industry R&D share. SAM bottom-up: ~600 image-based biotech startups × ₹5 L, plus ~150 CROs and pharma R&D × ₹50 L [14]. SOM: built from client numbers in our sales forecast; ~1 – 8% of SAM.
Assumptions to validate; ₹85 = $1.`);

  // ============ 18 Target customers ============
  L.slide();
  y = L.head(E4, 'Target customers');
  {
    const cols = [
      ['Users', 'Free', 'tint', [
        ['PhD scholars and postdocs', 'Daily users who store, search and analyse images'],
        ['Research scientists', 'Run experiments and pipelines across projects'],
        ['Lab heads and PIs', 'Approve tools and share images under data-sharing agreements'],
      ], 'Life-science labs at IIT Hyderabad and peer institutes'],
      ['Payers', 'Paid', 'solid', [
        ['Preclinical CROs', 'Image analysis partner for their studies'],
        ['Biotech startups and pharma R&D', '11,855 biotech startups in India by 2025 [14]'],
        ['International research labs', 'Collaborators such as our UW partners'],
      ], 'CROs and biotech in Hyderabad’s Genome Valley'],
    ];
    const cw = 816, pad = 34, iw = cw - 2 * pad - 72, cy = y + 4;
    const itemH = (items) => items.reduce((a, [t, d]) => a + L.SHh(L.subLines(t, iw)) - 2 + L.BHh(L.lines(d, iw)) + 22, 0);
    const bandH = (t) => L.lines([{ t: 'Beachhead   ', f: 'bold' }, { t }], cw - 2 * pad - 52) * LH + 48;
    const ch = pad + 52 + 26 + Math.max(...cols.map((c) => itemH(c[3]))) + 4 + Math.max(...cols.map((c) => bandH(c[4]))) + pad;
    cols.forEach(([t, tag, st, items, beach], i) => {
      const x = 120 + i * (cw + 48);
      L.card(`tc_k${i}`, x, cy, cw, ch, i ? { line: { c: C.gs, w: 3 } } : {});
      L.text(`tc_t${i}`, t, x + pad, cy + pad, 300, 52, { f: 'bold', sz: S, c: C.ink, va: 'm' });
      L.chip(`tc_c${i}`, tag, x + cw - pad, cy + pad, { align: 'r', style: st });
      let yy = cy + pad + 52 + 26;
      items.forEach(([a, d], j) => {
        L.num(`tc_n${i}_${j}`, j + 1, x + pad, yy, 48, i ? 'green' : 'tint');
        const th = L.sub(`tc_it${i}_${j}`, a, x + pad + 72, yy + 2, iw);
        const dh = L.para(`tc_id${i}_${j}`, d, x + pad + 72, yy + th, iw);
        yy += th - 2 + dh + 22;
      });
      const bh = ch - (yy - cy) - pad + 4;
      L.band(`tc_b${i}`, 'Beachhead', beach, x + pad, cy + ch - pad - bh, cw - 2 * pad, i ? 'tint' : 'surf', { h: bh, pad: 24 });
    });
  }
  L.notes(`Users (free): 1 PhD scholars and postdocs, daily users who store, search and analyse images; 2 research scientists, who run experiments and pipelines across projects; 3 lab heads and PIs, who approve tools and share images under data-sharing agreements. Beachhead: life-science labs at IIT Hyderabad and peer institutes.
Payers (paid): 1 preclinical CROs, who need an image analysis partner for their studies; 2 biotech startups and pharma R&D, with 11,855 biotech startups in India by 2025 [14]; 3 international research labs, collaborators such as our UW partners. Beachhead: CROs and biotech in Hyderabad's Genome Valley.`);

  // ============ 19 Competitive landscape ============
  L.slide();
  y = L.head(E4, 'Competitive landscape');
  {
    const qx = 330, qw = (1800 - qx - 24) / 2, hy = y - 6;
    L.text('cl_c1', 'Client does the analysis', qx, hy, qw, LH, { f: 'bold', c: C.mute, align: 'c', va: 'm' });
    L.text('cl_c2', 'We do the analysis', qx + qw + 24, hy, qw, LH, { f: 'bold', c: C.mute, align: 'c', va: 'm' });
    const top = hy + LH + 16, qh = (1010 - top - 24) / 2, pad = 28;
    ['Global', 'India'].forEach((t, i) => {
      const ry = top + i * (qh + 24);
      add({ k: 'rect', name: `cl_r${i}`, x: 120, y: ry, w: 186, h: qh, r: 24, fill: i ? C.gl : C.surf });
      L.text(`cl_rt${i}`, t, 120, ry, 186, qh, { f: 'bold', sz: S, c: i ? C.gt : C.ink, align: 'c', va: 'm' });
    });
    const quads = [
      ['Self-service AI software', ['IKOSA', 'Biodock', 'Aiforia', 'Aivia (Leica)', 'ZEISS arivis'], 'Some also build custom models on request', 0, 0],
      ['Image-analysis CROs', ['OracleBio', 'CellCarta', 'Charles River', 'Labcorp'], 'Validated results and reports, at Western prices', 1, 0],
      ['Doing it themselves', ['ImageJ / Fiji', 'Microscope software', 'In-house teams'], 'Free, but manual, biased and slow', 0, 1],
      ['Open space', ['Chronoscope', 'Syngene / Aurigene teams (partners)'], 'No India-based AI image-analysis service found in our search', 1, 1],
    ];
    quads.forEach(([t, names, note, cxi, ryi], i) => {
      const x = qx + cxi * (qw + 24), yy = top + ryi * (qh + 24), open = i === 3;
      add({ k: 'rect', name: `cl_q${i}`, x, y: yy, w: qw, h: qh, r: 24, fill: open ? C.gl : C.white, line: { c: open ? C.g : C.line, w: open ? 3 : 2 }, sh: open ? undefined : 'soft' });
      L.sub(`cl_qt${i}`, t, x + pad, yy + pad, qw - 2 * pad);
      L.chips(`cl_qc${i}_`, names, x + pad, yy + pad + 62, qw - 2 * pad, { style: open ? names.map((n, j) => (j ? 'white' : 'solid')) : 'grey' });
      L.para(`cl_qn${i}`, note, x + pad, yy + qh - pad - L.BHh(L.lines(note, qw - 2 * pad)) + 4, qw - 2 * pad, { c: open ? C.gt : C.body, f: open ? 'semi' : 'body' });
    });
  }
  L.notes(`Competitive landscape, by who does the analysis and where.
Global, client does the analysis: self-service AI software such as IKOSA, Biodock, Aiforia, Aivia (Leica) and ZEISS arivis; some also build custom models on request.
Global, we do the analysis: image-analysis CROs such as OracleBio, CellCarta, Charles River and Labcorp; validated results and reports, at Western prices.
India, client does the analysis: doing it themselves with ImageJ / Fiji, microscope software or in-house teams; free, but manual, biased and slow.
India, we do the analysis: the open space for Chronoscope, with Syngene / Aurigene teams as partners. No India-based AI image-analysis service was found in our search.`);

  // ============ 20 Competitor profiles ============
  L.slide();
  y = L.head(E4, 'Competitor profiles');
  {
    const cols = [{ w: 214, h: 'Company' }, { w: 290, h: 'Type' }, { w: 440, h: 'What they offer' }, { w: 316, h: 'Customers' }, { w: 420, h: 'Gap we address' }];
    const rows = [
      ['IKOSA', 'Platform · Swiss', 'No-code AI training, ready apps, custom models', 'Pharma, organ-on-chip', 'Delivers apps and models; per-gigapixel quotes'],
      ['Biodock', 'Platform · US', 'Cloud labelling, training and analysis', 'US pharma, biotech', 'Cloud only; US focus'],
      ['Aiforia', 'Platform · Finland', 'Cloud AI for pathology, custom models', 'Pathology, pharma', 'Built for pathology slides first'],
      ['Aivia', 'Software · Leica', 'Self-service AI analysis subscription', 'Labs, core facilities', 'Client does the work; tied to one vendor'],
      ['OracleBio', 'Image-analysis CRO · UK', 'Quantitative digital pathology analysis', 'Pharma R&D', 'Western pricing; far from Indian CROs'],
      ['CellCarta', 'CRO · global', 'Accredited labs, custom algorithms', 'Clinical-trial sponsors', 'Clinical-trial focus; Western pricing'],
    ].map((r) => ({ cells: r, cc: [C.ink, C.body, C.ink, C.body, C.gt] }));
    rows.forEach((r) => { r.cells[0] = [{ t: r.cells[0], f: 'bold' }]; });
    const th = L.table('cp', 120, y - 4, cols, rows, { vp: 10 });
    L.para('cp_src', 'Sources: [16]–[22], [9], [10]', 120, y - 4 + th + 18, 1680, { c: C.mute });
  }
  L.notes(`IKOSA (platform, Swiss): no-code AI training, ready apps and custom models for pharma and organ-on-chip; delivers apps and models, with per-gigapixel quotes.
Biodock (platform, US): cloud labelling, training and analysis for US pharma and biotech; cloud only, US focus.
Aiforia (platform, Finland): cloud AI for pathology and custom models for pathology and pharma; built for pathology slides first.
Aivia (software, Leica): self-service AI analysis subscription for labs and core facilities; the client does the work, tied to one vendor.
OracleBio (image-analysis CRO, UK): quantitative digital pathology analysis for pharma R&D; Western pricing, far from Indian CROs.
CellCarta (CRO, global): accredited labs and custom algorithms for clinical-trial sponsors; clinical-trial focus, Western pricing.
Sources: [16]–[22], [9], [10].`);

  // ============ 21 PESTEL ============
  L.slide();
  y = L.head(E4, 'PESTEL analysis');
  {
    const items = [
      ['P', 'Political', 'BioE3 policy and BIRAC back biotech startups; Startup India grants'],
      ['E', 'Economic', [{ t: 'Bioeconomy at $195.3B in 2025, up 18% ' }, { t: '[15]' }, { t: '; India’s cost advantage draws outsourcing' }]],
      ['S', 'Social', 'Shortage of image-analysis skills; researchers want their data kept local'],
      ['T', 'Technological', 'Pretrained models and cloud GPUs cut build time; fast change needs constant updates'],
      ['E', 'Environmental', 'Reliable analysis means fewer repeated experiments and animal studies; GPUs use energy'],
      ['L', 'Legal', [{ t: 'DPDP Act on data; GLP and data-integrity rules for regulated studies ' }, { t: '[23]' }]],
    ];
    const gap = 24, cw = (1680 - 2 * gap) / 3, pad = 28, iw = cw - 2 * pad;
    const ch = pad + 60 + 16 + Math.max(...items.map(([, , d]) => L.BHh(L.lines(d, iw)))) + pad - 4;
    items.forEach(([l, t, d], i) => {
      const x = 120 + (i % 3) * (cw + gap), yy = y + 4 + Math.floor(i / 3) * (ch + gap);
      L.card(`pe_k${i}`, x, yy, cw, ch);
      add({ k: 'oval', name: `pe_o${i}`, x: x + pad, y: yy + pad, w: 60, h: 60, fill: GG });
      L.text(`pe_l${i}`, l, x + pad, yy + pad, 60, 60, { f: 'bold', sz: S, c: C.white, align: 'c', va: 'm' });
      L.text(`pe_t${i}`, t, x + pad + 80, yy + pad, iw - 80, 60, { f: 'bold', sz: S, c: C.ink, va: 'm' });
      L.para(`pe_d${i}`, d, x + pad, yy + pad + 76, iw);
    });
    L.band('pe_so', 'So what', 'Policy and market growth favour us; data protection and certification are the requirements we must plan for.', 120, y + 4 + 2 * ch + gap + 32, 1680, 'ink');
  }
  L.notes(`Political: BioE3 policy and BIRAC back biotech startups; Startup India grants.
Economic: the bioeconomy was $195.3B in 2025, up 18% [15]; India's cost advantage draws outsourcing.
Social: shortage of image-analysis skills; researchers want their data kept local.
Technological: pretrained models and cloud GPUs cut build time; fast change needs constant updates.
Environmental: reliable analysis means fewer repeated experiments and animal studies; GPUs use energy.
Legal: DPDP Act on data; GLP and data-integrity rules for regulated studies [23].
So what: policy and market growth favour us; data protection and certification are the requirements we must plan for.`);

  // ============ 22 Porter's five forces ============
  L.slide();
  y = L.head(E4, 'Porter’s five forces');
  {
    const lv = { Low: 'tint', Medium: 'amber', High: 'coral' };
    const pad = 24;
    const card = (p, t, level, d, x, yy, w, center) => {
      const iw = w - 2 * pad, dh = L.BHh(L.lines(d, iw)), h = pad + 52 + 8 + dh + pad - 4;
      add({ k: 'rect', name: p, x, y: yy, w, h, r: 24, fill: center ? INKG : C.white, line: center ? undefined : { c: C.line, w: 2 }, sh: center ? undefined : 'soft' });
      L.text(p + '_t', t, x + pad, yy + pad, iw - 170, 52, { f: 'bold', sz: S, c: center ? C.white : C.ink, va: 'm' });
      L.chip(p + '_c', level, x + w - pad, yy + pad, { align: 'r', style: lv[level] });
      L.para(p + '_d', d, x + pad, yy + pad + 60, iw, { c: center ? 'D5DEE7' : C.body });
      return h;
    };
    const wide = 1000, wx = 120 + (1680 - wide) / 2;
    const h1 = card('pf_ne', 'New entrants', 'Medium', 'AI tools lower the barrier; trust and certification raise it', wx, y - 4, wide);
    const my = y - 4 + h1 + 36, sw = 520, mw = 1680 - 2 * sw - 2 * 56;
    const hs = card('pf_su', 'Suppliers', 'Low', 'Cloud GPUs and open-source models from many providers', 120, my, sw);
    const hr = card('pf_ri', 'Rivalry', 'Medium', 'Strong globally; few India-based image-analysis services', 120 + sw + 56, my, mw, true);
    card('pf_bu', 'Buyers', 'High', 'Pharma and CROs negotiate hard and demand proof', 1800 - sw, my, sw);
    const mh = Math.max(hs, hr);
    const by = my + mh + 36;
    const h5 = card('pf_sb', 'Substitutes', 'High', 'Free ImageJ and in-house teams', wx, by, wide);
    const cxm = 120 + sw + 56 + mw / 2;
    L.arrow('pf_a1', cxm, y - 4 + h1 + 4, cxm, my - 6, { c: C.gs, w: 4, head: 14 });
    L.arrow('pf_a2', cxm, by - 4, cxm, my + hr + 6, { c: C.gs, w: 4, head: 14 });
    L.arrow('pf_a3', 120 + sw + 6, my + mh / 2, 120 + sw + 50, my + mh / 2, { c: C.gs, w: 4, head: 14 });
    L.arrow('pf_a4', 1800 - sw - 6, my + mh / 2, 1800 - sw - 50, my + mh / 2, { c: C.gs, w: 4, head: 14 });
    L.band('pf_resp', 'Response', 'Beat substitutes with validated, faster results; earn buyer trust through pilots, publications and certification.', 120, by + h5 + 30, 1680, 'tint');
  }
  L.notes(`New entrants, medium: AI tools lower the barrier; trust and certification raise it.
Suppliers, low: cloud GPUs and open-source models from many providers.
Rivalry, medium: strong globally; few India-based image-analysis services.
Buyers, high: pharma and CROs negotiate hard and demand proof.
Substitutes, high: free ImageJ and in-house teams.
Response: beat substitutes with validated, faster results; earn buyer trust through pilots, publications and certification.`);

  // ============ 23 Business Model Canvas ============
  L.slide();
  y = L.head(E5, 'Business Model Canvas');
  {
    const gap = 12, cw = (1680 - 2 * gap) / 3, pad = 18, iw = cw - 2 * pad;
    const cols = [
      [['handshake', 'Key partners', 'UW research group · IIT Hyderabad: guides, incubator · Academic partner labs · Indian CROs · Cloud providers (credits)'],
        ['activity', 'Key activities', 'Build and validate pipelines · Run analysis projects · Develop the desktop app'],
        ['database', 'Key resources', 'Pipeline portfolio · Annotated datasets · Image-analysis expertise']],
      [['gift', 'Value propositions', 'Academia: free, local, experiment-organised storage with validated pipelines · Industry: custom pipelines and validated reports from India', 'vp'],
        ['heart-handshake', 'Customer relationships', 'Co-development with labs · Pilots, then contracts · Dedicated project lead'],
        ['megaphone', 'Channels', 'Campus demos, referrals · Conferences, papers · Direct sales to CROs']],
      [['users', 'Customer segments', 'Users: PhD scholars, scientists, lab heads · Payers: preclinical CROs, biotech, pharma R&D, international labs'],
        ['indian-rupee', 'Revenue streams', 'Analysis projects and reports (per study or contract) · Custom pipeline development; paid pilots · academic use is free', 'money'],
        ['receipt', 'Cost structure', 'Team: engineers, analysts, biologists · Cloud GPU and storage; certification', 'money']],
    ];
    const avail = 1010 - (y - 8);
    cols.forEach((blocks, ci) => {
      const x = 120 + ci * (cw + gap);
      const hs = blocks.map(([, , t]) => pad + 48 + 2 + L.lines(t, iw) * LH + pad);
      const extra = (avail - hs.reduce((a, b) => a + b, 0) - 2 * gap);
      if (extra < 0) L.warn.push(`slide 23: column ${ci + 1} overflows by ${-extra}`);
      let yy = y - 8;
      blocks.forEach(([ic, t, txt, kind], bi) => {
        const h = hs[bi] + Math.max(0, extra) / 3;
        const fill = kind === 'vp' ? C.gl : kind === 'money' ? C.surf : C.white;
        add({ k: 'rect', name: `bm_k${ci}${bi}`, x, y: yy, w: cw, h, r: 20, fill, line: { c: kind === 'vp' ? C.gs : C.line, w: 2 } });
        add({ k: 'icon', name: `bm_i${ci}${bi}`, x: x + cw - pad - 36, y: yy + pad + 6, s: 36, icon: ic, c: C.gd, sw: 2.2 });
        L.text(`bm_t${ci}${bi}`, t, x + pad, yy + pad, iw - 50, 48, { f: 'bold', sz: S, c: C.ink, va: 'm' });
        L.para(`bm_d${ci}${bi}`, txt, x + pad, yy + pad + 50, iw, { c: C.body });
        yy += h + gap;
      });
    });
  }
  L.notes(`Key partners: UW research group; IIT Hyderabad guides and incubator; academic partner labs; Indian CROs; cloud providers (credits).
Key activities: build and validate pipelines; run analysis projects; develop the desktop app.
Key resources: pipeline portfolio; annotated datasets; image-analysis expertise.
Value propositions: for academia, free, local, experiment-organised storage with validated pipelines; for industry, custom pipelines and validated reports from India.
Customer relationships: co-development with labs; pilots, then contracts; a dedicated project lead.
Channels: campus demos and referrals; conferences and papers; direct sales to CROs.
Customer segments: users are PhD scholars, scientists and lab heads; payers are preclinical CROs, biotech, pharma R&D and international labs.
Cost structure: team of engineers, analysts and biologists; cloud GPU and storage; certification.
Revenue streams: analysis projects and reports (per study or contract); custom pipeline development; paid pilots. Academic use is free.`);
};
