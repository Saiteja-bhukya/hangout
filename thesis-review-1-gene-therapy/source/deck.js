// "AI Image Analysis Software for Gene Therapy" – Thesis Review 1 deck generator.
// White background, black text, fluorescence green (sampled from the sample image) as the primary colour.
// No animations or transitions. All text is native and editable; diagrams are native shapes;
// icons and illustrations are high-density PNGs (≥ 4K at their placed size).
const path = require('path');
const pptxgen = require('pptxgenjs');
const { applyTheme } = require(process.env.PPTX_SKILL + '/scripts/apply_theme.js');

const A = path.resolve(__dirname, 'assets');
const OUT = process.argv[2] || path.resolve(__dirname, '../out/deck.pptx');

const THEME = {
  name: 'Fluorescence',
  headFontFace: 'Arial',
  bodyFontFace: 'Arial',
  colors: {
    dk1: '000000', lt1: 'FFFFFF', dk2: '1F1F1F', lt2: 'F3F4F3',
    accent1: '08E408', // fluorescence green, median of the green signal in the sample image
    accent2: '067A06', // same hue, dark
    accent3: 'B9F5B9', // same hue, light
    accent4: 'E8FBE8', // same hue, tint
    accent5: '626562', // secondary text grey
    accent6: 'D3D6D3', // hairlines
    hlink: '000000', folHlink: '3A3A3A',
  },
};

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = 'AI Image Analysis Software for Gene Therapy – Thesis Review 1';
pres.subject = 'Market research';
pres.author = '';
const C = pres.SchemeColor;
const S = pres.shapes;
const GREEN_HEX = THEME.colors.accent1;

// ---------------------------------------------------------------- layouts
const L = { x: 0.6, r: 12.733, w: 12.133 };
const FOOTER = 'AI Image Analysis Software for Gene Therapy  |  Thesis Review 1';
const CHAPTERS = [
  { key: 'PROBLEM', label: 'Problem', w: 0.86 },
  { key: 'SOLUTION', label: 'Solution', w: 0.9 },
  { key: 'MARKET', label: 'Market', w: 0.8 },
  { key: 'STRATEGY', label: 'Strategy', w: 0.9 },
  { key: 'NEXT', label: 'Next steps', w: 1.04 },
];

function tracker(current) {
  const gap = 0.06;
  const total = CHAPTERS.reduce((a, c) => a + c.w, 0) + gap * (CHAPTERS.length - 1);
  let x = L.r - total;
  const objs = [];
  for (const c of CHAPTERS) {
    const on = c.key === current;
    objs.push({
      text: {
        text: c.label,
        options: {
          x, y: 0.37, w: c.w, h: 0.3, fontSize: 10.5, bold: on, color: on ? C.text1 : C.accent5,
          align: 'center', valign: 'middle', margin: 0,
          shape: S.ROUNDED_RECTANGLE, rectRadius: 0.15,
          fill: { color: on ? C.accent1 : C.background1 },
        },
      },
    });
    x += c.w + gap;
  }
  return objs;
}

function contentLayout(title, current) {
  pres.defineSlideMaster({
    title,
    background: { color: C.background1 },
    objects: [
      { rect: { x: L.x, y: 0.455, w: 0.13, h: 0.13, fill: { color: C.accent1 } } },
      { placeholder: { options: { name: 'topic', type: 'body', x: 0.83, y: 0.355, w: 6.6, h: 0.33, fontSize: 13, bold: true, color: C.text1, valign: 'middle', margin: 0 }, text: '' } },
      { placeholder: { options: { name: 'title', type: 'title', x: L.x, y: 0.78, w: L.w, h: 0.6, fontSize: 28, bold: true, color: C.text1, align: 'left', valign: 'top', margin: 0 }, text: '' } },
      { text: { text: FOOTER, options: { x: L.x, y: 7.03, w: 8, h: 0.24, fontSize: 9, color: C.accent5, margin: 0, valign: 'middle' } } },
      ...(current ? tracker(current) : []),
    ],
    slideNumber: { x: 12.13, y: 7.03, w: 0.6, h: 0.24, fontSize: 9, color: C.accent5, align: 'right', margin: 0 },
  });
}
contentLayout('Content', null);
for (const c of CHAPTERS) contentLayout('Content – ' + c.label, c.key);
pres.defineSlideMaster({ title: 'Cover', background: { color: C.background1 }, objects: [] });

// ---------------------------------------------------------------- helpers
let nameCount = 0;
const nm = (n) => `${n} ${++nameCount}`;
function T(s, text, o) {
  return s.addText(text, Object.assign({ isTextBox: true, margin: 0, valign: 'top', fontSize: 14, color: C.text1, objectName: nm('Text') }, o));
}
function box(s, x, y, w, h, fill, o = {}) {
  return s.addShape(S.ROUNDED_RECTANGLE, Object.assign({ x, y, w, h, rectRadius: 0.14, fill: { color: fill }, line: { type: 'none' }, objectName: nm('Panel') }, o));
}
function rect(s, x, y, w, h, fill, o = {}) {
  return s.addShape(S.RECTANGLE, Object.assign({ x, y, w, h, fill: { color: fill }, line: { type: 'none' }, objectName: nm('Rectangle') }, o));
}
function dot(s, x, y, d, fill, o = {}) {
  return s.addShape(S.OVAL, Object.assign({ x, y, w: d, h: d, fill: { color: fill }, line: { type: 'none' }, objectName: nm('Circle') }, o));
}
function icon(s, name, x, y, d, fill = C.accent1) {
  dot(s, x, y, d, fill, { objectName: nm('Icon circle ' + name) });
  const k = d * 0.6;
  s.addImage({ path: `${A}/icons/${name}.png`, x: x + (d - k) / 2, y: y + (d - k) / 2, w: k, h: k, altText: name + ' icon', objectName: nm('Icon ' + name) });
}
function hline(s, x, y, w, o = {}) {
  return s.addShape(S.LINE, Object.assign({ x, y, w, h: 0, line: { color: C.accent6, width: 1 }, objectName: nm('Line') }, o));
}
function vline(s, x, y, h, o = {}) {
  return s.addShape(S.LINE, Object.assign({ x, y, w: 0, h, line: { color: C.accent6, width: 1 }, objectName: nm('Line') }, o));
}
function arrow(s, x, y, w, o = {}) {
  return s.addShape(S.LINE, { x, y, w, h: 0, line: Object.assign({ color: C.text1, width: 1.75, endArrowType: 'triangle' }, o), objectName: nm('Arrow') });
}
function pill(s, text, x, y, w, h, fill = C.accent1, o = {}) {
  return s.addText(text, Object.assign({ x, y, w, h, shape: S.ROUNDED_RECTANGLE, rectRadius: h / 2, fill: { color: fill }, line: { type: 'none' }, fontSize: 12, bold: true, color: C.text1, align: 'center', valign: 'middle', margin: 0, objectName: nm('Pill') }, o));
}
function content(master, section, topic, title, notes) {
  const s = pres.addSlide({ masterName: master, sectionTitle: section });
  s.addText(topic, { placeholder: 'topic' });
  s.addText(title, { placeholder: 'title' });
  if (notes) s.addNotes(notes);
  return s;
}
// rich text: [['bold part', {bold:true}], ' plain part'] -> runs
const R = (...parts) => parts.map((p) => (typeof p === 'string' ? { text: p } : { text: p[0], options: p[1] || {} }));

// ================================================================ 1. Cover
pres.addSection({ title: 'Opening' });
{
  const s = pres.addSlide({ masterName: 'Cover', sectionTitle: 'Opening' });
  s.addImage({ path: `${A}/iith_logo.png`, x: L.x, y: 0.55, h: 0.66, w: 0.66 * 1386 / 454, altText: 'Indian Institute of Technology Hyderabad logo', objectName: 'IITH logo' });
  s.addImage({ path: `${A}/helix_cover.png`, x: 8.15, y: -0.2, w: 7.9 * 2880 / 4320, h: 7.9, altText: 'DNA double helix with a highlighted, detected segment', objectName: 'Helix illustration' });
  pill(s, 'Thesis Review 1', L.x, 2.05, 1.85, 0.4, C.accent1, { fontSize: 13 });
  T(s, '7 August 2026', { x: 2.65, y: 2.05, w: 3, h: 0.4, valign: 'middle', fontSize: 14, color: C.accent5 });
  T(s, 'AI Image Analysis\nSoftware for\nGene Therapy', { x: L.x, y: 2.72, w: 7.4, h: 2.15, fontSize: 44, bold: true, lineSpacingMultiple: 0.95, objectName: 'Cover title' });
  T(s, 'Market research', { x: L.x, y: 4.95, w: 6, h: 0.45, fontSize: 22 });
  hline(s, L.x, 5.72, 6.6);
  T(s, 'Supervisor', { x: L.x, y: 5.92, w: 2.2, h: 0.32, fontSize: 12, color: C.accent5, valign: 'middle' });
  T(s, 'Dr. Rana Pratap Maradana', { x: 2.85, y: 5.92, w: 4.4, h: 0.32, fontSize: 15, bold: true, valign: 'middle' });
  T(s, 'Technical supervisor', { x: L.x, y: 6.32, w: 2.2, h: 0.32, fontSize: 12, color: C.accent5, valign: 'middle' });
  T(s, 'Dr. Soumya Jana', { x: 2.85, y: 6.32, w: 4.4, h: 0.32, fontSize: 15, bold: true, valign: 'middle' });
  s.addNotes('Good morning. My thesis is on AI image analysis software for gene therapy. This first review covers the market research: the problem, the solution, the market, the go-to-market strategy and the next steps. My supervisor is Dr. Rana Pratap Maradana, and my technical supervisor is Dr. Soumya Jana.');
}

// ================================================================ 2. Supervisors
{
  const s = content('Content', 'Opening', 'Thesis supervisors', 'Guidance across entrepreneurship and AI',
    'This work is guided by two supervisors. Dr. Rana Pratap Maradana is an Assistant Professor in Entrepreneurship and Management, with a Ph.D. from IIT Kharagpur. Dr. Soumya Jana is a Professor in Electrical Engineering and Artificial Intelligence, with a Ph.D. from the University of Illinois Urbana-Champaign. Together they cover the business and the technical sides of the project.');
  const people = [
    { role: 'Supervisor', name: 'Dr. Rana Pratap\nMaradana', photo: 'photo_rana.png', rows: [['Designation', 'Assistant Professor'], ['Department', 'Entrepreneurship and Management'], ['Ph.D.', 'IIT Kharagpur']] },
    { role: 'Technical supervisor', name: 'Dr. Soumya Jana', photo: 'photo_soumya.png', rows: [['Designation', 'Professor'], ['Department', 'Electrical Engineering, Artificial Intelligence'], ['Ph.D.', 'University of Illinois Urbana-Champaign']] },
  ];
  const cw = (L.w - 0.4) / 2;
  people.forEach((p, i) => {
    const x = L.x + i * (cw + 0.4), y = 1.85, h = 4.85;
    box(s, x, y, cw, h, C.background2, { rectRadius: 0.18 });
    dot(s, x + 0.42, y + 0.42, 2.06, C.accent1, { objectName: nm('Photo ring') });
    s.addImage({ path: `${A}/${p.photo}`, x: x + 0.5, y: y + 0.5, w: 1.9, h: 1.9, altText: 'Photo of ' + p.name.replace('\n', ' '), objectName: nm('Photo') });
    pill(s, p.role, x + 2.85, y + 0.78, p.role.length > 12 ? 2.05 : 1.25, 0.32, C.accent1, { fontSize: 11.5 });
    T(s, p.name, { x: x + 2.85, y: y + 1.25, w: cw - 3.2, h: 0.95, fontSize: 22, bold: true, lineSpacingMultiple: 0.95 });
    hline(s, x + 0.42, y + 2.78, cw - 0.84);
    let ry = y + 3.0;
    p.rows.forEach(([k, v]) => {
      const rh = v.length > 34 ? 0.62 : 0.4;
      T(s, k, { x: x + 0.42, y: ry, w: 1.45, h: rh, fontSize: 12, color: C.accent5 });
      T(s, v, { x: x + 1.9, y: ry - 0.02, w: cw - 2.3, h: rh, fontSize: 15 });
      ry += rh + 0.08;
    });
  });
}

// ================================================================ 3. Agenda
{
  const s = content('Content', 'Opening', 'Agenda', 'From problem to plan in five steps',
    'The review follows five steps. First, the problem researchers face today and the gap we found. Second, our solution. Third, the market: how big it is and what share we can realistically reach. Fourth, the strategy: who we sell to, who we compete with, why the opportunity is attractive and how we make money. I close with the next steps.');
  const cols = [
    ['01', 'Problem', ['Problem statement', 'Opportunity discovery'], 'Slides 4–5'],
    ['02', 'Solution', ['The platform', 'Future scalability'], 'Slide 6'],
    ['03', 'Market', ['Market insights', 'Market feasibility: TAM, SAM, SOM'], 'Slides 7–8'],
    ['04', 'Strategy', ['Target customers', 'Competitive landscape', 'Opportunity characteristics', 'Business model'], 'Slides 9–12'],
    ['05', 'Next steps', ['User research', 'Need–want–demand survey', 'Pipeline robustness tests'], 'Slide 13'],
  ];
  const gap = 0.25, cw = (L.w - gap * 4) / 5, nd = 0.78, ny = 1.9;
  hline(s, L.x + nd / 2, ny + nd / 2, (cw + gap) * 4, { line: { color: C.text1, width: 1.5 } });
  cols.forEach(([n, head, items, ref], i) => {
    const x = L.x + i * (cw + gap);
    dot(s, x, ny, nd, C.accent1);
    T(s, n, { x, y: ny, w: nd, h: nd, fontSize: 18, bold: true, align: 'center', valign: 'middle' });
    box(s, x, 3.0, cw, 3.7, C.background2);
    T(s, head, { x: x + 0.22, y: 3.22, w: cw - 0.44, h: 0.45, fontSize: 20, bold: true });
    T(s, items.map((t, k) => ({ text: t, options: { bullet: { indent: 14 }, breakLine: k < items.length - 1 } })), { x: x + 0.22, y: 3.8, w: cw - 0.44, h: 2.3, fontSize: 14, paraSpaceAfter: 6 });
    T(s, ref, { x: x + 0.22, y: 6.22, w: cw - 0.44, h: 0.3, fontSize: 12, color: C.accent5 });
  });
}

// ================================================================ 4. Problem statement
pres.addSection({ title: 'Problem' });
{
  const s = content('Content – Problem', 'Problem', 'Problem statement', 'Gene therapy images are still judged by eye',
    'In pre-clinical gene therapy research, results are often read from fluorescence images like this one: the green fluorescence is the signal researchers look at after a therapy. Today they mostly estimate it by eye. That is highly subjective, prone to human bias and very slow. There is also no accessible tool that turns these images into numbers, so decisions about whether a therapy worked are not data-driven. Next, what we found when we looked at the tools labs use today.');
  T(s, 'Pre-clinical researchers evaluating fluorescence images in gene therapy rely heavily on manual, visual estimates.', { x: L.x, y: 1.8, w: 5.75, h: 0.95, fontSize: 18, lineSpacingMultiple: 1.05 });
  const rows = [
    ['opinions', 'Highly subjective', 'The same image can be read differently by different people.'],
    ['scale', 'Prone to human bias', 'A visual estimate carries the observer’s bias.'],
    ['hourglass', 'Slow', 'Manual review takes an immense amount of time.'],
    ['nodata', 'No quantitative insight', 'No accessible tools extract numbers from post-therapy images.'],
  ];
  rows.forEach(([ic, h, d], i) => {
    const y = 2.98 + i * 0.93;
    icon(s, ic, L.x, y, 0.62);
    T(s, R([h, { bold: true, fontSize: 16, breakLine: true }], d), { x: 1.42, y: y - 0.02, w: 4.9, h: 0.78, fontSize: 14, lineSpacingMultiple: 1.05 });
  });
  // right: how a therapy is judged today
  const fx = 6.75, fw = L.r - fx;
  box(s, fx, 1.8, fw, 4.9, C.background2, { rectRadius: 0.18 });
  T(s, 'How a therapy is judged today', { x: fx + 0.35, y: 2.02, w: fw - 0.7, h: 0.35, fontSize: 15, bold: true });
  const sw = 1.38, ag = (fw - 0.7 - sw * 3) / 2, sy = 2.6;
  const sx = [fx + 0.35, fx + 0.35 + sw + ag, fx + 0.35 + 2 * (sw + ag)];
  s.addImage({ path: `${A}/fluor.png`, x: sx[0], y: sy, w: sw, h: sw, altText: 'Post-therapy fluorescence image with green signal', objectName: 'Fluorescence image' });
  icon(s, 'eye', sx[1] + (sw - 1.0) / 2, sy + (sw - 1.0) / 2, 1.0);
  icon(s, 'question', sx[2] + (sw - 1.0) / 2, sy + (sw - 1.0) / 2, 1.0);
  arrow(s, sx[0] + sw + 0.12, sy + sw / 2, ag - 0.24);
  arrow(s, sx[1] + sw + 0.12, sy + sw / 2, ag - 0.24);
  [['Fluorescence image', 'after therapy'], ['Visual estimate', 'by a researcher'], ['Subjective call', 'on therapy success']].forEach(([a, b], i) =>
    T(s, R([a, { bold: true, breakLine: true }], b), { x: sx[i] - 0.2, y: sy + sw + 0.15, w: sw + 0.4, h: 0.55, fontSize: 13, align: 'center' }));
  // missing piece
  const my = 4.95;
  s.addShape(S.ROUNDED_RECTANGLE, { x: fx + 0.35, y: my, w: fw - 0.7, h: 0.62, rectRadius: 0.1, fill: { color: C.background1 }, line: { color: C.text1, width: 1.25, dashType: 'dash' }, objectName: 'Missing step' });
  T(s, R(['Missing: ', { bold: true }], 'quantitative metrics from these images'), { x: fx + 0.6, y: my, w: fw - 1.2, h: 0.62, fontSize: 14, valign: 'middle' });
  box(s, fx + 0.35, 5.8, fw - 0.7, 0.66, C.accent1, { rectRadius: 0.1 });
  T(s, 'Result: no data-driven decision on whether a therapy worked', { x: fx + 0.6, y: 5.8, w: fw - 1.2, h: 0.66, fontSize: 14.5, bold: true, valign: 'middle' });
}

// ================================================================ 5. Discovery
{
  const s = content('Content – Problem', 'Problem', 'Opportunity identification: discovery', 'Labs sit between basic viewers and clinical AI',
    'When we looked deeper, we found two things. First, labs spend a lot of time validating images by hand and still cannot extract the numbers they need, which slows down judging whether a treatment worked. Second, existing tools do not close this gap: basic tools are mostly image viewers that need heavy manual work, while commercial AI platforms target clinical diagnostics, a larger user base. Pre-clinical research labs sit in between, and that is the opportunity. Here is our solution.');
  const colw = (L.w - 0.5) / 2;
  [
    ['1', 'The existing problem', 'Research labs spend excessive time manually validating images and cannot extract critical quantitative metrics from post-therapy fluorescence images: a major bottleneck in evaluating treatment success.'],
    ['2', 'The solution gap', 'Existing tools demand heavy manual effort and act mostly as basic image viewers. Most commercial AI platforms prioritise clinical diagnostics for a larger end-user base, ignoring the complex analytical needs of research labs.'],
  ].forEach(([n, h, b], i) => {
    const x = L.x + i * (colw + 0.5);
    dot(s, x, 1.85, 0.46, C.accent1);
    T(s, n, { x, y: 1.85, w: 0.46, h: 0.46, fontSize: 15, bold: true, align: 'center', valign: 'middle' });
    T(s, h, { x: x + 0.65, y: 1.85, w: colw - 0.65, h: 0.46, fontSize: 19, bold: true, valign: 'middle' });
    T(s, b, { x: x + 0.65, y: 2.45, w: colw - 0.65, h: 1.3, fontSize: 15, lineSpacingMultiple: 1.08 });
  });
  // gap diagram
  const y = 4.15, h = 2.5, sideW = 3.75, midW = L.w - 2 * sideW - 0.5;
  const blocks = [
    { x: L.x, w: sideW, fill: C.background2, ic: 'eye', icFill: C.accent1, tag: 'Too manual', head: 'Basic image viewers', body: 'Heavy manual effort; mostly used to view images, not to measure them.' },
    { x: L.x + sideW + 0.25, w: midW, fill: C.accent1, ic: 'flask', icFill: C.background1, tag: 'The gap', head: 'Pre-clinical research labs', body: 'Need automated, quantitative analysis of post-therapy fluorescence images.' },
    { x: L.x + sideW + midW + 0.5, w: sideW, fill: C.background2, ic: 'shield', icFill: C.accent1, tag: 'Wrong focus', head: 'Clinical AI platforms', body: 'Built for clinical diagnostics and a larger end-user base.' },
  ];
  blocks.forEach((b, i) => {
    box(s, b.x, y, b.w, h, b.fill, { rectRadius: 0.18 });
    icon(s, b.ic, b.x + 0.3, y + 0.3, 0.62, b.icFill);
    pill(s, b.tag, b.x + b.w - 0.3 - 1.35, y + 0.42, 1.35, 0.36, i === 1 ? C.background1 : C.background1, { fontSize: 12 });
    T(s, b.head, { x: b.x + 0.3, y: y + 1.12, w: b.w - 0.6, h: 0.42, fontSize: 18, bold: true });
    T(s, b.body, { x: b.x + 0.3, y: y + 1.58, w: b.w - 0.6, h: 0.8, fontSize: 14 });
  });
}

// ================================================================ 6. Solution
pres.addSection({ title: 'Solution' });
{
  const s = content('Content – Solution', 'Solution', 'The solution', 'Upload an image, get a quantitative report',
    'Our solution is a ready-to-use software platform. A scientist uploads a post-therapy fluorescence image, a computer vision pipeline analyses it automatically, and the platform returns a complete quantitative report. The report shown is a mock-up; the green region in it is the signal detected in this sample image. Because the pipeline is general, it can later be extended to cell-imaging analysis in pathology, oncology and stem cell research. Next, the size of the market.');
  T(s, 'A ready-to-use platform: scientists upload gene therapy images and instantly get automated, quantitative reports.', { x: L.x, y: 1.72, w: L.w, h: 0.4, fontSize: 16 });
  const iy = 2.5, isz = 3.0;
  s.addImage({ path: `${A}/fluor.png`, x: 0.9, y: iy, w: isz, h: isz, altText: 'Input: post-therapy fluorescence image', objectName: 'Input image' });
  // pipeline block
  const px = 5.15, pw = 3.05, py = 2.75, ph = 2.5;
  box(s, px, py, pw, ph, C.accent1, { rectRadius: 0.2 });
  s.addImage({ path: `${A}/icons/detect.png`, x: px + (pw - 1.0) / 2, y: py + 0.3, w: 1.0, h: 1.0, altText: 'Computer vision icon', objectName: 'Pipeline icon' });
  T(s, 'Computer vision\npipeline', { x: px + 0.2, y: py + 1.38, w: pw - 0.4, h: 0.68, fontSize: 18, bold: true, align: 'center', lineSpacingMultiple: 0.95 });
  T(s, 'Automated analysis', { x: px + 0.2, y: py + 2.06, w: pw - 0.4, h: 0.3, fontSize: 13, align: 'center' });
  arrow(s, 0.9 + isz + 0.2, iy + isz / 2, px - (0.9 + isz) - 0.4, { width: 2 });
  const rh = 3.53, rw = rh * 0.8, rx = 9.55;
  arrow(s, px + pw + 0.2, iy + isz / 2, rx - (px + pw) - 0.25, { width: 2 });
  s.addImage({ path: `${A}/report.png`, x: rx - 0.09, y: iy - 0.17, w: rw, h: rh, altText: 'Mock-up of the quantitative report, with the detected green signal highlighted', objectName: 'Report mock-up' });
  T(s, R(['Input', { bold: true, breakLine: true }], 'Post-therapy fluorescence image'), { x: 0.9, y: 5.62, w: isz, h: 0.55, fontSize: 13, align: 'center' });
  T(s, R(['Output', { bold: true, breakLine: true }], 'Complete quantitative report'), { x: rx - 0.2, y: 5.62, w: rw + 0.4, h: 0.55, fontSize: 13, align: 'center' });
  // future scalability band
  box(s, L.x, 6.28, L.w, 0.48, C.accent4, { rectRadius: 0.1 });
  T(s, R(['Future scalability: ', { bold: true }], 'the pipeline can extend to microscopic cell-imaging analysis in'), { x: L.x + 0.25, y: 6.28, w: 7.4, h: 0.48, fontSize: 13.5, valign: 'middle' });
  let cx = L.r - 0.12 - (1.2 + 1.15 + 1.8 + 0.2);
  [['Pathology', 1.2], ['Oncology', 1.15], ['Stem cell research', 1.8]].forEach(([t, w]) => { pill(s, t, cx, 6.355, w, 0.33, C.accent1, { fontSize: 12 }); cx += w + 0.1; });
}

// ================================================================ 7. Market insights
pres.addSection({ title: 'Market' });
{
  const s = content('Content – Market', 'Market', 'Market insights', 'AI imaging and gene therapy are growing fast',
    'Two markets matter for us. AI in medical imaging is expected to grow from 1.88 billion US dollars in 2025 to 29.95 billion in 2034, a 36.91 percent CAGR, according to Fortune Business Insights. Gene therapy is projected to grow from 5.54 billion dollars in 2023 to 18.20 billion in 2030, according to Grand View Research, which raises the demand for advanced image analysis tools. Over 2,000 gene therapies are in development worldwide, according to the American Society of Gene and Cell Therapy. But most commercial AI imaging is built for clinical use such as radiology, pathology and oncology. Next, how much of this market we can address.');
  const cy = 1.8, ch = 3.75, cw = 3.95, g = 0.3;
  const charts = [
    { x: L.x, head: 'AI in medical imaging, global', labels: ['2025', '2034'], values: [1.88, 29.95], max: 36, tag: 'CAGR 36.91%', src: 'Source: Fortune Business Insights' },
    { x: L.x + cw + g, head: 'Gene therapy, global', labels: ['2023', '2030'], values: [5.54, 18.2], max: 22, tag: null, src: 'Source: Grand View Research' },
  ];
  charts.forEach((c) => {
    box(s, c.x, cy, cw, ch, C.background2, { rectRadius: 0.16 });
    T(s, c.head, { x: c.x + 0.28, y: cy + 0.25, w: cw - 0.56, h: 0.34, fontSize: 15, bold: true });
    T(s, 'Market size, USD billion', { x: c.x + 0.28, y: cy + 0.6, w: 2.4, h: 0.28, fontSize: 12, color: C.accent5 });
    s.addChart(pres.charts.BAR, [{ name: c.head, labels: c.labels, values: c.values }], {
      x: c.x + 0.2, y: cy + 1.0, w: cw - 0.4, h: ch - 1.5, barDir: 'col', barGapWidthPct: 70,
      chartColors: [GREEN_HEX], showLegend: false, showTitle: false,
      showValue: true, dataLabelPosition: 'outEnd', dataLabelFormatCode: '0.00', dataLabelFontSize: 15, dataLabelFontBold: true, dataLabelColor: '000000', dataLabelFontFace: '+mn-lt',
      valAxisHidden: true, valAxisMinVal: 0, valAxisMaxVal: c.max, valGridLine: { style: 'none' }, catGridLine: { style: 'none' },
      catAxisLabelFontSize: 13, catAxisLabelColor: '000000', catAxisLabelFontFace: '+mn-lt', catAxisLineShow: true, catAxisLineColor: '000000',
      objectName: nm('Chart'), altText: c.head + ': ' + c.labels.map((l, i) => `${l} USD ${c.values[i].toFixed(2)} billion`).join(', '),
    });
    if (c.tag) pill(s, c.tag, c.x + 0.42, cy + 1.2, 1.55, 0.34, C.accent1, { fontSize: 12 });
    T(s, c.src, { x: c.x + 0.28, y: cy + ch - 0.42, w: cw - 0.56, h: 0.26, fontSize: 10.5, color: C.accent5 });
  });
  // stat card
  const sx = L.x + 2 * (cw + g), sw = L.r - sx;
  box(s, sx, cy, sw, ch, C.accent1, { rectRadius: 0.16 });
  T(s, '2,000+', { x: sx + 0.32, y: cy + 0.45, w: sw - 0.64, h: 1.0, fontSize: 60, bold: true });
  T(s, 'gene therapies in development worldwide', { x: sx + 0.32, y: cy + 1.55, w: sw - 0.64, h: 0.7, fontSize: 18, bold: true });
  T(s, 'This highlights the rapid growth of gene therapy research and innovation.', { x: sx + 0.32, y: cy + 2.3, w: sw - 0.64, h: 0.75, fontSize: 14 });
  T(s, 'Source: American Society of Gene & Cell Therapy', { x: sx + 0.32, y: cy + ch - 0.66, w: sw - 0.64, h: 0.5, fontSize: 10.5, valign: 'bottom' });
  // current focus band
  const by = 5.82;
  box(s, L.x, by, L.w, 0.88, C.background2, { rectRadius: 0.14 });
  icon(s, 'shield', L.x + 0.22, by + 0.16, 0.56);
  T(s, R(['Current AI market focus: ', { bold: true }], 'most commercial AI imaging solutions are designed for clinical applications such as radiology, pathology and oncology, where adoption is already well established.'), { x: L.x + 1.0, y: by, w: 7.75, h: 0.88, fontSize: 13.5, valign: 'middle' });
  vline(s, 9.55, by + 0.17, 0.54, { line: { color: C.accent6, width: 1 } });
  T(s, 'Very few AI solutions are designed for pre-clinical gene therapy.', { x: 9.8, y: by, w: L.r - 9.8 - 0.25, h: 0.88, fontSize: 14, bold: true, valign: 'middle' });
}

// ================================================================ 8. Market feasibility
{
  const s = content('Content – Market', 'Market', 'Market feasibility', 'A ₹3,360 Cr market and a ₹1.68 Cr first target',
    'To size the market: the total addressable market is AI microscopy software used by life-science research labs, about 3,360 crore rupees, based on Grand View Research. Our serviceable available market is pre-clinical gene therapy and closely related research, about 5 percent of that, or 168 crore rupees. In the near term we target 1 percent of the serviceable market, 1.68 crore rupees: a realistic share for a specialised platform. Next, who exactly those customers are.');
  const cx = 3.05;
  const circles = [
    { d: 4.7, fill: C.accent4, line: C.accent3, lab: 'TAM', ly: 2.62 },
    { d: 3.15, fill: C.accent3, line: C.accent3, lab: 'SAM', ly: 4.12 },
    { d: 1.6, fill: C.accent1, line: C.accent1, lab: 'SOM', ly: 5.72 },
  ];
  const bottom = 6.62;
  circles.forEach((c) => s.addShape(S.OVAL, { x: cx - c.d / 2, y: bottom - c.d, w: c.d, h: c.d, fill: { color: c.fill }, line: { color: c.line, width: 1 }, objectName: nm(c.lab + ' circle') }));
  const rows = [
    { lab: 'TAM', name: 'Total addressable market', val: '₹3,360 Cr', desc: 'AI microscopy software for life-science research labs: gene therapy, stem cell, oncology, pathology and drug discovery research.', src: 'Source: Grand View Research' },
    { lab: 'SAM', name: 'Serviceable available market', val: '₹168 Cr', desc: 'Pre-clinical gene therapy and closely related specialised research sub-sectors: about 5% of TAM.' },
    { lab: 'SOM', name: 'Serviceable obtainable market', val: '₹1.68 Cr', desc: 'A projected 1% capture of SAM: a realistic, targeted share for a specialised pre-clinical gene therapy AI platform.' },
  ];
  rows.forEach((r, i) => {
    const ly = circles[i].ly;
    T(s, r.lab, { x: cx - 0.6, y: ly - 0.22, w: 1.2, h: 0.44, fontSize: 18, bold: true, align: 'center', valign: 'middle' });
    s.addShape(S.LINE, { x: cx + 0.55, y: ly, w: 6.05 - (cx + 0.55), h: 0, line: { color: C.text1, width: 1, dashType: 'sysDot' }, objectName: nm('Leader') });
    dot(s, 6.0, ly - 0.06, 0.12, C.text1);
    T(s, r.val, { x: 6.3, y: ly - 0.33, w: 2.55, h: 0.5, fontSize: 28, bold: true, valign: 'middle' });
    T(s, r.name, { x: 6.3, y: ly + 0.2, w: 2.55, h: 0.3, fontSize: 12, color: C.accent5 });
    T(s, r.desc, { x: 8.95, y: ly - 0.33, w: L.r - 8.95, h: 1.0, fontSize: 13.5, lineSpacingMultiple: 1.05 });
    if (r.src) T(s, r.src, { x: 6.3, y: ly + 0.52, w: 2.55, h: 0.24, fontSize: 10.5, color: C.accent5 });
    if (i < 2) hline(s, 6.3, (circles[i].ly + circles[i + 1].ly) / 2 + 0.06, L.r - 6.3);
  });
}

// ================================================================ 9. Target customers
pres.addSection({ title: 'Strategy' });
{
  const s = content('Content – Strategy', 'Strategy', 'Target customers', 'Pre-clinical labs first: no clinical clearance',
    'Our first customers are research laboratories and academic institutes running pre-clinical trials for cell and gene therapies: university labs, biotechnology research centres and contract research organisations. Focusing on pre-clinical research also gives a regulatory advantage. A clinical diagnostic tool needs FDA or CE clearance before it can be sold; a pre-clinical research tool does not. That means a significantly faster time to market and immediate revenue potential. Next, who else serves these labs today.');
  // primary focus
  box(s, L.x, 1.8, 4.55, 2.3, C.accent1, { rectRadius: 0.18 });
  T(s, 'Primary focus', { x: L.x + 0.3, y: 2.0, w: 3.9, h: 0.3, fontSize: 13, bold: true });
  T(s, 'Research laboratories and academic institutes actively conducting pre-clinical trials for cell and gene therapies.', { x: L.x + 0.3, y: 2.38, w: 3.95, h: 1.5, fontSize: 17, bold: true, lineSpacingMultiple: 1.05 });
  // segments
  T(s, 'Target segments', { x: 5.45, y: 1.8, w: 4, h: 0.3, fontSize: 13, bold: true });
  const tw = (L.r - 5.45 - 0.4) / 3;
  [['university', 'University labs'], ['flask', 'Biotechnology research centres'], ['clipboard', 'Contract research organisations (CROs)']].forEach(([ic, t], i) => {
    const x = 5.45 + i * (tw + 0.2);
    box(s, x, 2.2, tw, 1.9, C.background2);
    icon(s, ic, x + 0.25, 2.42, 0.62);
    T(s, t, { x: x + 0.25, y: 3.18, w: tw - 0.5, h: 0.8, fontSize: 15, bold: true });
  });
  // regulatory advantage
  T(s, 'Regulatory advantage', { x: L.x, y: 4.42, w: 4, h: 0.3, fontSize: 13, bold: true });
  const lane = (y, label, steps) => {
    T(s, label, { x: L.x, y, w: 2.55, h: 0.62, fontSize: 13.5, bold: true, valign: 'middle' });
    let x = 3.3;
    steps.forEach(([t, w, fill], k) => {
      s.addText(t, { x, y, w, h: 0.62, shape: S.ROUNDED_RECTANGLE, rectRadius: 0.1, fill: { color: fill }, line: { type: 'none' }, fontSize: 14, bold: true, color: C.text1, align: 'center', valign: 'middle', margin: 0, objectName: nm('Step') });
      x += w;
      if (k < steps.length - 1) { arrow(s, x + 0.08, y + 0.31, 0.5); x += 0.66; }
    });
    return x;
  };
  lane(4.82, 'Clinical diagnostic AI', [['Build', 1.55, C.background2], ['FDA / CE clearance', 2.5, C.background2], ['Market', 1.55, C.background2]]);
  const end = lane(5.62, 'Pre-clinical research tool', [['Build', 1.55, C.accent1], ['Market', 1.55, C.accent1]]);
  T(s, R(['No FDA or CE clearance step: ', { bold: true }], 'a significantly faster time-to-market and immediate revenue potential.'), { x: end + 0.35, y: 5.62, w: L.r - end - 0.35, h: 0.62, fontSize: 13.5, valign: 'middle' });
  T(s, 'Targeting pre-clinical laboratories removes the need for medical regulatory approvals such as FDA or CE clearance.', { x: L.x, y: 6.4, w: L.w, h: 0.3, fontSize: 12, color: C.accent5 });
}

// ================================================================ 10. Competitive landscape
{
  const s = content('Content – Strategy', 'Strategy', 'Competitive landscape', 'Existing tools are general-purpose or clinic-first',
    'Direct competitors are open-source and specialised image analysis platforms: ImageJ, CellProfiler, Biodock and IKOSA AI. Indirect competitors are AI platforms focused on clinical pathology, oncology and broader life-science imaging: PathAI, Aiforia and Mindpeak. Our position is a platform built specifically for pre-clinical gene therapy fluorescence images: automated, quantitative and designed for research labs. Next, why this opportunity is attractive.');
  const top = 1.8, ph = 3.95;
  const lw = 6.55, rx = L.x + lw + 0.3, rw = L.r - rx;
  box(s, L.x, top, lw, ph, C.background2, { rectRadius: 0.18 });
  box(s, rx, top, rw, ph, C.background2, { rectRadius: 0.18 });
  T(s, 'Direct competitors', { x: L.x + 0.3, y: top + 0.25, w: lw - 0.6, h: 0.38, fontSize: 18, bold: true });
  T(s, 'Open-source and specialised image analysis platforms', { x: L.x + 0.3, y: top + 0.65, w: lw - 0.6, h: 0.3, fontSize: 13, color: C.accent5 });
  T(s, 'Indirect competitors', { x: rx + 0.3, y: top + 0.25, w: rw - 0.6, h: 0.38, fontSize: 18, bold: true });
  T(s, 'AI platforms for clinical pathology, oncology and broader life-science imaging', { x: rx + 0.3, y: top + 0.65, w: rw - 0.6, h: 0.3, fontSize: 13, color: C.accent5 });
  const tile = (x, y, w, h, name, desc) => {
    box(s, x, y, w, h, C.background1, { rectRadius: 0.12 });
    T(s, name, { x: x + 0.25, y: y + 0.14, w: w - 0.5, h: 0.36, fontSize: 17, bold: true });
    T(s, desc, { x: x + 0.25, y: y + 0.5, w: w - 0.5, h: 0.48, fontSize: 13, color: C.accent5 });
  };
  const tw = (lw - 0.6 - 0.2) / 2, th = (ph - 1.35 - 0.25 - 0.18) / 2;
  [['ImageJ', 'Open-source image analysis software'], ['CellProfiler', 'Open-source cell image analysis software'], ['Biodock', 'AI image analysis platform for life science'], ['IKOSA AI', 'AI image analysis platform for microscopy']].forEach(([n, d], i) =>
    tile(L.x + 0.3 + (i % 2) * (tw + 0.2), top + 1.35 + Math.floor(i / 2) * (th + 0.18), tw, th, n, d));
  const th2 = (ph - 1.35 - 0.25 - 0.24) / 3;
  [['PathAI', 'AI-powered pathology'], ['Aiforia', 'AI image analysis for pathology'], ['Mindpeak', 'AI for clinical pathology']].forEach(([n, d], i) => {
    const y = top + 1.35 + i * (th2 + 0.12);
    box(s, rx + 0.3, y, rw - 0.6, th2, C.background1, { rectRadius: 0.12 });
    T(s, n, { x: rx + 0.55, y, w: 1.7, h: th2, fontSize: 17, bold: true, valign: 'middle' });
    T(s, d, { x: rx + 2.3, y, w: rw - 2.85, h: th2, fontSize: 13, color: C.accent5, valign: 'middle' });
  });
  // our position
  const by = 6.0;
  box(s, L.x, by, L.w, 0.72, C.accent1, { rectRadius: 0.14 });
  s.addImage({ path: `${A}/icons/detect.png`, x: L.x + 0.25, y: by + 0.125, w: 0.47, h: 0.47, altText: 'Detection icon', objectName: 'Position icon' });
  T(s, R(['Our position: ', { bold: true }], 'built for pre-clinical gene therapy fluorescence images: automated, quantitative, research-first.'), { x: L.x + 0.95, y: by, w: L.w - 1.2, h: 0.72, fontSize: 15, valign: 'middle' });
}

// ================================================================ 11. Characteristics of the opportunity
{
  const s = content('Content – Strategy', 'Strategy', 'Characteristics of the opportunity', 'A niche market, scalable tech, immediate value',
    'Three characteristics make this opportunity attractive. It is a niche: pre-clinical gene therapy is specialised and emerging, and very few AI solutions are built for it, so the market is largely untapped. The technology scales: the same computer vision pipeline can be adapted to other life-science domains such as pathology and stem cell research. And it adds value immediately, by removing manual bottlenecks and significantly reducing analysis time. Next, how we make money.');
  const g = 0.3, cw = (L.w - 2 * g) / 3, y = 1.85, h = 4.85;
  [
    ['target', 'Niche market', 'Pre-clinical gene therapy is a specialised and emerging field, with very few AI solutions designed specifically for it.', 'A largely untapped market'],
    ['branch', 'Scalable technology', 'Computer vision pipelines developed for gene therapy can be adapted to other life-science domains such as pathology and stem cell research.', 'One pipeline, many domains'],
    ['stopwatch', 'Immediate value add', 'AI-powered image analysis eliminates manual bottlenecks, significantly reducing analysis time and accelerating overall research workflows.', 'Faster research workflows'],
  ].forEach(([ic, head, body, take], i) => {
    const x = L.x + i * (cw + g);
    box(s, x, y, cw, h, C.background2, { rectRadius: 0.18 });
    icon(s, ic, x + 0.35, y + 0.4, 0.92);
    T(s, head, { x: x + 0.35, y: y + 1.6, w: cw - 0.7, h: 0.45, fontSize: 21, bold: true });
    T(s, body, { x: x + 0.35, y: y + 2.18, w: cw - 0.7, h: 1.75, fontSize: 15, lineSpacingMultiple: 1.08 });
    hline(s, x + 0.35, y + 3.98, cw - 0.7, { line: { color: C.accent6, width: 1 } });
    dot(s, x + 0.35, y + 4.3, 0.16, C.accent1);
    T(s, take, { x: x + 0.62, y: y + 4.18, w: cw - 0.97, h: 0.4, fontSize: 14, bold: true, valign: 'middle' });
  });
}

// ================================================================ 12. Business model
{
  const s = content('Content – Strategy', 'Strategy', 'Business model: B2B SaaS', 'Start free, then license the lab or pay per use',
    'We follow a B2B SaaS model with three options. Freemium is the entry point: a free basic version with limited usage capacity and basic image insights, designed to attract and acquire new customers. From there, labs choose how to pay. A premium lab license is a single annual payment for the whole lab, so every team member can automatically process large amounts of images and unlock deep data insights. Pay-per-use is a flexible pay-as-you-go option for smaller labs that only run heavy data analysis occasionally, without committing to a yearly plan. Finally, the next steps.');
  // freemium
  const fx = L.x, fy = 1.9, fw = 4.35, fh = 4.75;
  box(s, fx, fy, fw, fh, C.accent1, { rectRadius: 0.2 });
  icon(s, 'tag', fx + 0.35, fy + 0.38, 0.85, C.background1);
  pill(s, 'Entry point', fx + fw - 0.35 - 1.4, fy + 0.6, 1.4, 0.34, C.background1, { fontSize: 12 });
  T(s, R(['1  ', { color: C.text1 }], 'Freemium'), { x: fx + 0.35, y: fy + 1.5, w: fw - 0.7, h: 0.5, fontSize: 24, bold: true });
  T(s, 'Free basic version with limited usage capacity and basic image insights.', { x: fx + 0.35, y: fy + 2.15, w: fw - 0.7, h: 1.1, fontSize: 16 });
  hline(s, fx + 0.35, fy + 3.45, fw - 0.7, { line: { color: C.text1, width: 0.75 } });
  T(s, R(['Purpose', { bold: true, breakLine: true }], 'Attract and acquire new customers.'), { x: fx + 0.35, y: fy + 3.65, w: fw - 0.7, h: 0.8, fontSize: 15 });
  // branching connector
  const jx = fx + fw + 0.45, rx = jx + 0.55, rw = L.r - rx, ch = 2.25, c1 = 1.9, c2 = c1 + ch + 0.3;
  const y1 = c1 + ch / 2, y2 = c2 + ch / 2;
  s.addShape(S.LINE, { x: fx + fw, y: fy + fh / 2, w: jx - fx - fw, h: 0, line: { color: C.text1, width: 1.75 }, objectName: 'Connector' });
  s.addShape(S.LINE, { x: jx, y: y1, w: 0, h: y2 - y1, line: { color: C.text1, width: 1.75 }, objectName: 'Connector' });
  arrow(s, jx, y1, rx - jx - 0.05);
  arrow(s, jx, y2, rx - jx - 0.05);
  const card = (y, ic, n, head, body, best) => {
    box(s, rx, y, rw, ch, C.background2, { rectRadius: 0.2 });
    icon(s, ic, rx + 0.35, y + 0.35, 0.78);
    T(s, R([n + '  ', {}], head), { x: rx + 1.35, y: y + 0.4, w: rw - 1.7, h: 0.45, fontSize: 21, bold: true });
    T(s, body, { x: rx + 1.35, y: y + 0.92, w: rw - 1.7, h: 0.75, fontSize: 14.5 });
    T(s, R(['Best for: ', { bold: true }], best), { x: rx + 1.35, y: y + 1.78, w: rw - 1.7, h: 0.32, fontSize: 13, color: C.accent5 });
  };
  card(c1, 'key', '2', 'Premium lab license', 'One annual payment for the whole lab. All team members can automatically process large amounts of images and unlock deep data insights.', 'labs with regular, high-volume image analysis');
  card(c2, 'gauge', '3', 'Pay-per-use', 'A flexible, pay-as-you-go model for labs that only need to run heavy data analysis occasionally, without committing to a yearly plan.', 'smaller labs with occasional heavy analysis');
}

// ================================================================ 13. Next steps
pres.addSection({ title: 'Next steps' });
{
  const s = content('Content – Next steps', 'Next steps', 'Next steps', 'Talk to users, measure demand, test the pipeline',
    'Three next steps. First, user research: talking with people who work with microscopy images, to understand how they analyse images today. Second, a survey questionnaire for need, want and demand analysis, to measure how strong the demand is. Third, testing the computer vision pipeline on different kinds of datasets, to check that it is robust beyond the images we have used so far.');
  T(s, 'Step', { x: L.x, y: 1.75, w: 1, h: 0.28, fontSize: 12, color: C.accent5 });
  T(s, 'What we will do', { x: 2.75, y: 1.75, w: 5, h: 0.28, fontSize: 12, color: C.accent5 });
  T(s, 'What it tells us', { x: 9.0, y: 1.75, w: 3.7, h: 0.28, fontSize: 12, color: C.accent5 });
  hline(s, L.x, 2.1, L.w, { line: { color: C.text1, width: 1 } });
  [
    ['01', 'users', 'User research', 'Interact with people working in the space of microscopy images.', 'How labs analyse images today, and where it hurts'],
    ['02', 'survey', 'Need–want–demand survey', 'Make a survey questionnaire for need–want–demand analysis.', 'How strong the demand is, and for what'],
    ['03', 'images', 'Robustness testing', 'Work with different kinds of datasets to test the robustness of the computer vision pipeline.', 'Whether the pipeline works beyond one dataset'],
  ].forEach(([n, ic, head, body, out], i) => {
    const y = 2.28 + i * 1.47;
    dot(s, L.x, y + 0.2, 0.78, C.accent1);
    T(s, n, { x: L.x, y: y + 0.2, w: 0.78, h: 0.78, fontSize: 18, bold: true, align: 'center', valign: 'middle' });
    s.addImage({ path: `${A}/icons/${ic}.png`, x: 1.72, y: y + 0.27, w: 0.64, h: 0.64, altText: head + ' icon', objectName: nm('Step icon') });
    T(s, head, { x: 2.75, y: y + 0.14, w: 5.9, h: 0.42, fontSize: 19, bold: true });
    T(s, body, { x: 2.75, y: y + 0.6, w: 5.9, h: 0.65, fontSize: 15 });
    box(s, 9.0, y + 0.16, L.r - 9.0, 0.95, C.accent4, { rectRadius: 0.12 });
    T(s, out, { x: 9.25, y: y + 0.16, w: L.r - 9.5, h: 0.95, fontSize: 14, bold: true, valign: 'middle' });
    if (i < 2) hline(s, L.x, y + 1.37, L.w);
  });
}

// ================================================================ 14. References
pres.addSection({ title: 'Close' });
{
  const s = content('Content', 'Close', 'Sources', 'References',
    'These are the sources for the market figures in this review.');
  const refs = [
    ['American Society of Gene & Cell Therapy. (n.d.). ', 'What is gene therapy?', ' ASGCT Patient Education.', 'https://patienteducation.asgct.org/understanding-cell-gene-therapy/what-is-gene-therapy'],
    ['Fortune Business Insights. (2026, June 22). ', 'AI in medical imaging market size, share & growth report [2026–2034].', ' Fortune Business Insights.', 'https://www.fortunebusinessinsights.com/ai-in-medical-imaging-market-111496'],
    ['Grand View Research. (2025, November). ', 'Gene therapy market size, share & trends report, 2030.', ' Grand View Research.', 'https://www.grandviewresearch.com/industry-analysis/gene-therapy-market'],
    ['American Society of Gene & Cell Therapy. (2025). ', 'ASGCT impact report.', ' ASGCT.', 'https://www.asgct.org/news-publications/asgct-impact-report'],
    ['Grand View Research. (2026). ', 'AI in microscopy market size & share report, 2026–2033.', ' Grand View Research.', 'https://www.grandviewresearch.com/industry-analysis/artificial-intelligence-ai-microscopy-market-report'],
  ];
  const hs = refs.map(([a, t, b]) => ((a + t + b).length > 118 ? 1.06 : 0.78));
  let y = 1.85;
  refs.forEach(([a, t, b, url], i) => {
    dot(s, L.x, y + 0.03, 0.44, C.accent1);
    T(s, String(i + 1), { x: L.x, y: y + 0.03, w: 0.44, h: 0.44, fontSize: 14, bold: true, align: 'center', valign: 'middle' });
    T(s, [
      { text: a }, { text: t, options: { italic: true } }, { text: b, options: { breakLine: true } },
      { text: url, options: { hyperlink: { url }, color: C.text1, underline: { style: 'sng' } } },
    ], { x: 1.3, y, w: L.r - 1.3, h: hs[i], fontSize: 14, lineSpacingMultiple: 1.1 });
    if (i < refs.length - 1) hline(s, 1.3, y + hs[i] + 0.09, L.r - 1.3);
    y += hs[i] + 0.2;
  });
}

// ================================================================ 15. Thank you
{
  const s = pres.addSlide({ masterName: 'Cover', sectionTitle: 'Close' });
  s.addImage({ path: `${A}/iith_logo.png`, x: L.x, y: 0.55, h: 0.66, w: 0.66 * 1386 / 454, altText: 'Indian Institute of Technology Hyderabad logo', objectName: 'IITH logo' });
  s.addImage({ path: `${A}/helix_cover.png`, x: 8.15, y: -0.2, w: 7.9 * 2880 / 4320, h: 7.9, altText: 'DNA double helix with a highlighted, detected segment', objectName: 'Helix illustration' });
  T(s, 'Thank you', { x: L.x, y: 2.75, w: 7.2, h: 1.1, fontSize: 60, bold: true, objectName: 'Closing title' });
  T(s, 'Questions and feedback are welcome.', { x: L.x, y: 3.95, w: 7.2, h: 0.5, fontSize: 22 });
  hline(s, L.x, 5.72, 6.6);
  T(s, 'AI Image Analysis Software for Gene Therapy', { x: L.x, y: 5.92, w: 7.2, h: 0.32, fontSize: 15, bold: true, valign: 'middle' });
  T(s, 'Thesis Review 1  |  Market research  |  7 August 2026', { x: L.x, y: 6.32, w: 7.2, h: 0.32, fontSize: 12, color: C.accent5, valign: 'middle' });
  s.addNotes('Thank you. I am happy to take questions and feedback.');
}

(async () => {
  require('fs').mkdirSync(path.dirname(OUT), { recursive: true });
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log('wrote', OUT);
})();
