// HANGOUT Stage 1 appendix: a separate, static 16:9 document in the deck's design system.
//   node appx/build.js            -> appx/out/scene.json (one slide per page, final state only, no motion)
// Pages are numbered A1, A2 … in the deck's slide-number spot. Every line break is set here, from the
// font metrics, so the browser never re-wraps text and nothing can run past its box.
'use strict';
const fs = require('fs'), path = require('path');
const { create } = require('../lib');
const CT = require('./content');
const L = create(path.join(__dirname, '..', 'out_clips'));
const { C, CYG, tw } = L;
const add = (o) => L.add(o);
const OUT = path.join(__dirname, 'out');
const WF = path.join(__dirname, 'wf'), IA = path.join(__dirname, 'ia');
const warn = (m) => L.warn.push(m);

// ---------- text measuring ----------
const lineH = (sz, lh) => sz * lh;
function wrap(str, sz, f, w, ls = 0) {
  const lines = [];
  let cur = '';
  // keep scale labels such as "1 = very easy," on one line
  str = String(str).replace(/\d = very \w+[,)]?/g, (m) => m.replace(/ /g, '\u00a0'));
  for (const wd of str.split(' ')) {
    const t = cur ? cur + ' ' + wd : wd;
    if (!cur || tw(t, sz, f, ls) <= w) cur = t;
    else { lines.push(cur); cur = wd; }
  }
  if (cur) lines.push(cur);
  lines.forEach((ln) => { if (tw(ln, sz, f, ls) > w) warn(`too wide: ${ln}`); });
  return lines;
}
// wrap a list of items joined by a separator, breaking only between items
function wrapItems(items, sep, sz, f, w) {
  const lines = [];
  let cur = '';
  for (const it of items) {
    const t = cur ? cur + sep + it : it;
    if (!cur || tw(t.trimEnd() + (sep.trim() ? ' ' + sep.trim() : ''), sz, f) <= w) cur = t;
    else { lines.push(cur.trimEnd() + (sep.trim() ? ' ' + sep.trim() : '')); cur = it; }
  }
  if (cur) lines.push(cur);
  lines.forEach((ln) => { if (tw(ln, sz, f) > w) warn(`too wide: ${ln}`); });
  return lines;
}
// break a URL into lines that fit, preferring a break just after / - _ ? & = .
function wrapURL(u, sz, f, w) {
  const lines = [];
  let rest = u;
  while (tw(rest, sz, f) > w) {
    let n = 1;
    while (n < rest.length && tw(rest.slice(0, n + 1), sz, f) <= w) n++;
    let cut = n;
    for (let i = n; i > n * 0.6; i--) if ('/-_?&=.'.includes(rest[i - 1])) { cut = i; break; }
    lines.push(rest.slice(0, cut));
    rest = rest.slice(cut);
  }
  lines.push(rest);
  return lines;
}

// ---------- page furniture (the deck's chrome, eyebrow and title, without motion) ----------
let PAGE = 0, NPAGES = 0;
function page(label) {
  PAGE++;
  L.slide({ transition: { type: 'fade', dur: 1 }, hold: 1000 });
  L.S.links = [];
  L.S.label = label;
  add({ k: 'text', name: '!!logo', x: 120, y: 50, w: 300, h: 52, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 36, ls: -0.02, c: C.ink, va: 'm' });
  add({ k: 'rect', name: '!!rail0', x: 1620, y: 74, w: 180, h: 4, r: 2, fill: C.line });
  add({ k: 'rect', name: '!!rail1', x: 1620, y: 74, w: Math.max(6, (180 * (PAGE - 1)) / (NPAGES - 1)), h: 4, r: 2, fill: C.cy });
  add({ k: 'text', name: '!!pgn', x: 1440, y: 60, w: 160, h: 32, t: [{ t: label, c: C.ink }], f: 'semi', sz: 19, align: 'r', va: 'm' });
}
const eyebrow = (t) => add({ k: 'text', name: 'eyebrow', x: 122, y: 172, w: 1100, h: 32, t, f: 'bold', sz: 19, ls: 0.14, c: C.cyt, va: 'm' });
// the deck's title: Inter Display Bold 72, at most two lines; returns the y just below it
function title(str, w = 1680) {
  let sz = 72, lines = wrap(str, sz, 'disp', w - 8, -0.025);
  if (lines.length > 2) { sz = 64; lines = wrap(str, sz, 'disp', w - 8, -0.025); }
  if (lines.length > 2) warn(`title over two lines: ${str}`);
  const h = Math.ceil(sz * 1.12 * lines.length) + 12;
  add({ k: 'text', name: 'title', x: 118, y: 210, w, h, t: lines.join('\n'), f: 'disp', sz, ls: -0.025, lh: 1.08, c: C.ink });
  return 210 + sz * 1.08 * lines.length + 10;
}
function para(name, lines, x, y, w, o) {
  const lh = o.lh || 1.35, h = Math.ceil(lineH(o.sz, lh) * lines.length) + 4;
  add(Object.assign({ k: 'text', name, x, y, w, h, t: lines.join('\n'), f: 'body', lh, c: C.body }, o));
  return y + lineH(o.sz, lh) * lines.length;
}
const hair = (name, x, y, w) => add({ k: 'rect', name, x, y, w, h: 1.5, fill: C.line });
// the deck's phone (slides 2, 48, 49), with a lighter shadow for a row of seven
function phone(p, x, y, k, src, alt) {
  add({ k: 'rect', name: p + '_body', x, y, w: 414 * k, h: 868 * k, r: 66 * k, fill: L.INKG, line: { c: '33465A', w: 1.5 }, sh: 'card' });
  add({ k: 'rect', name: p + '_bg', x: x + 12 * k, y: y + 12 * k, w: 390 * k, h: 844 * k, r: 54 * k, fill: C.white });
  add({ k: 'pic', name: p + '_scr', x: x + 12 * k, y: y + 12 * k, w: 390 * k, h: 844 * k, r: 54 * k, src, alt });
  add({ k: 'rect', name: p + '_isl', x: x + ((414 - 118) / 2) * k, y: y + 24 * k, w: 118 * k, h: 34 * k, r: 17 * k, fill: '05080C' });
}

// ---------- the page plan ----------
// Information architecture: one page per IA page, or two (a, b) when appx/ia/layout.json says to split it.
const iaLayout = fs.existsSync(path.join(IA, 'layout.json')) ? JSON.parse(fs.readFileSync(path.join(IA, 'layout.json'), 'utf8')) : null;
const iaPages = CT.ia.map((d, i) => {
  const parts = iaLayout ? iaLayout[i].parts : [{ src: null }];
  return parts.map((pt, j) => ({ d, i, src: pt.src ? path.join(IA, pt.src) : null, sub: parts.length > 1 ? 'ab'[j] : '', note: pt.note }));
});
// Sources: rows measured first so the table can be spread evenly over as few pages as fit
const SRC = { x: 120, w: 1680, tx: 144, tw: 600, lx: 788, lw: 990, sz: 17, lh: 1.3, pad: 9, top: 356, bot: 1036 };
const rows = CT.sources.map(([t, u]) => {
  const tl = wrap(t, SRC.sz, 'semi', SRC.tw), ul = wrapURL(u, SRC.sz, 'body', SRC.lw);
  const n = Math.max(tl.length, ul.length);
  return { t, u, tl, ul, h: Math.ceil(n * SRC.sz * SRC.lh) + 2 * SRC.pad };
});
const avail = SRC.bot - SRC.top;
let nSrc = 1;
for (;;) { // smallest page count where an even split fits
  const target = rows.reduce((a, r) => a + r.h, 0) / nSrc;
  const pages = []; let cur = [], hh = 0;
  rows.forEach((r) => { if (cur.length && (hh + r.h > avail || (hh >= target - r.h / 2 && pages.length < nSrc - 1))) { pages.push(cur); cur = []; hh = 0; } cur.push(r); hh += r.h; });
  pages.push(cur);
  if (pages.length === nSrc && pages.every((p) => p.reduce((a, r) => a + r.h, 0) <= avail)) { SRC.pages = pages; break; }
  nSrc++;
}
const srcLabels = SRC.pages.map((_, i) => `A${9 + i}`);
const iaLabel = (i) => (iaPages[i].length > 1 ? `A${2 + i}a–A${2 + i}b` : `A${2 + i}`);
const span = (a) => (a.length > 1 ? `${a[0]}–${a[a.length - 1]}` : a[0]);
NPAGES = 1 + iaPages.flat().length + 2 + 3 + SRC.pages.length;

// ---------- A1 · cover ----------
page('A1');
{
  // the A's artwork starts a few px into its box; shift it so it lines up with the small line below (x 124)
  const fb = fs.readFileSync('/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf'), fo = require('opentype.js').parse(fb.buffer.slice(fb.byteOffset, fb.byteOffset + fb.byteLength));
  const g = fo.charToGlyph('A').getMetrics(), CTX = 126 - (g.xMin * 180) / fo.unitsPerEm; // 126 = the visible edge of the H in the small line
  add({ k: 'text', name: 'ctitle', x: CTX, y: 398, w: 900, h: 210, t: CT.cover.title, f: 'disp', sz: 180, ls: -0.035, c: C.ink, va: 'm' });
  para('cline', wrap(CT.cover.line, 24, 'semi', 880), 124, 632, 900, { sz: 24, f: 'semi', c: C.body, lh: 1.35 });
  const X = 1040, Y = 250, W = 760, RH = 96, pads = 44;
  const refs = [iaLabel(0).split('–')[0] + '–' + iaLabel(1).split('–').pop(), 'A4–A5', 'A6', 'A7', 'A8', span(srcLabels)];
  add({ k: 'rect', name: 'cpanel', x: X, y: Y, w: W, h: pads * 2 + RH * 6, r: 28, fill: C.surf });
  CT.cover.list.forEach((it, i) => {
    const y = Y + pads + i * RH;
    if (i) hair(`chr${i}`, X + 40, y, W - 80);
    add({ k: 'text', name: `cref${i}`, x: X + 40, y, w: 170, h: RH, t: refs[i], f: 'semi', sz: 22, c: C.cyt, va: 'm' });
    add({ k: 'text', name: `citem${i}`, x: X + 220, y, w: W - 260, h: RH, t: it, f: 'semi', sz: 30, c: C.ink, va: 'm' });
  });
}

// ---------- A2, A3 · information architecture ----------
iaPages.forEach((parts, i) => parts.forEach((pg) => {
  page(`A${2 + i}${pg.sub}`);
  eyebrow('INFORMATION ARCHITECTURE');
  let y = title(pg.d.heading);
  const sl = wrapItems(pg.d.line.split(/ (?=→ )|(?<= ·) /), ' ', 21, 'body', 1680);
  y = para('iline', sl, 122, y + 14, 1680, { sz: 21, c: C.body, lh: 1.4 }) + 30;
  if (pg.note) y = para('inote', [pg.note], 122, y - 18, 1680, { sz: 17, c: C.mute, lh: 1.3 }) + 14;
  const AX = 120, AW = 1680, AH = 1030 - y;
  if (pg.src) {
    const { w: iw, h: ih } = require('./imgsize')(pg.src);
    let w = AW, h = (AW * ih) / iw;
    if (h > AH) { h = AH; w = (AH * iw) / ih; }
    add({ k: 'pic', name: 'iaimg', x: AX + (AW - w) / 2, y, w, h, src: pg.src, alt: `Information architecture, page ${pg.d.page} of HANGOUT_IA.pdf` });
  } else {
    add({ k: 'rect', name: 'iaph', x: AX, y, w: AW, h: AH, r: 28, fill: C.surf, line: { c: C.faint, w: 2, dash: 'dash' } });
    add({ k: 'text', name: 'iapht', x: AX, y: y + AH / 2 - 20, w: AW, h: 40, t: `Page ${pg.d.page} of HANGOUT_IA.pdf goes here (file not received yet)`, f: 'semi', sz: 21, c: C.mute, align: 'c', va: 'm' });
  }
}));

// ---------- A4, A5 · wireframes ----------
CT.wireframes.forEach((d, i) => {
  page(`A${4 + i}`);
  eyebrow('WIREFRAMES');
  const y0 = Math.max(title(d.heading) + 40, 440);
  const G = 24, k = (1680 - 6 * G) / 7 / 414, pw = 414 * k, phh = 868 * k;
  let lsz = 19;
  while (d.screens.some(([, t]) => tw(t, lsz, 'semi') > pw + G - 6) && lsz > 15) lsz--;
  d.screens.forEach(([p, lab], j) => {
    const x = 120 + j * (pw + G);
    phone(`ph${j}`, x, y0, k, path.join(WF, `p${p}.png`), `Wireframe, page ${p}: ${lab}`);
    add({ k: 'text', name: `pl${j}`, x: x - G / 2 + 2, y: y0 + phh + 18, w: pw + G - 4, h: 30, t: lab, f: 'semi', sz: lsz, c: C.ink, align: 'c', va: 'm' });
  });
  if (d.caption) para('wcap', [d.caption], 122, y0 + phh + 78, 1680, { sz: 18, c: C.mute, lh: 1.3 });
});

// ---------- A6, A7, A8 · questions (two columns, numbered, hairlines between) ----------
function questionPage(label, eb, d, kind) {
  page(label);
  eyebrow(eb);
  let y = title(d.title);
  y = para('qsub', wrap(d.subtitle, 22, 'body', 1680), 122, y + 8, 1680, { sz: 22, c: C.body, lh: 1.35 }) + 34;
  const top = y, bot = 1032, CW = 800, XS = [120, 1000], NW = 46;
  // pick the largest type that fits two balanced columns
  // the largest type, then the most air between questions, that fits two balanced columns
  const tries = { opts: [[21, 14], [20, 14], [20, 11], [19, 11], [18, 10]], short: [[25, 20], [24, 20], [23, 18], [22, 16]], plain: [[22, 14], [21, 13], [21, 11], [20, 11], [20, 9], [19, 9]] }[kind];
  for (const [qs, gap] of tries) {
    const os = qs - 2;
    const items = d.q.map((q, i) => {
      if (kind === 'opts') {
        const ql = wrap(q[0], qs, 'semi', CW - NW), ol = wrapItems(q[1], ' · ', os, 'body', CW - NW);
        return { i, ql, ol, h: ql.length * qs * 1.32 + 6 + ol.length * os * 1.38 + 2 * gap };
      }
      const ql = wrap(q, qs, 'body', CW - NW);
      return { i, ql, h: ql.length * qs * 1.36 + 2 * gap };
    });
    const total = items.reduce((a, it) => a + it.h, 0);
    let acc = 0, split = items.length;
    for (let j = 0; j < items.length; j++) { if (acc + items[j].h / 2 > total / 2) { split = j; break; } acc += items[j].h; }
    const cols = [items.slice(0, split), items.slice(split)];
    const hs = cols.map((c) => c.reduce((a, it) => a + it.h, 0));
    if (Math.max(...hs) > bot - top && [qs, gap].join() !== tries[tries.length - 1].join()) continue;
    if (Math.max(...hs) > bot - top) warn(`${label}: questions overflow by ${Math.round(Math.max(...hs) - (bot - top))} px`);
    cols.forEach((col, c) => {
      let yy = top;
      col.forEach((it, j) => {
        if (j) hair(`qh${it.i}`, XS[c], yy, CW);
        const ty = yy + gap;
        add({ k: 'text', name: `qn${it.i}`, x: XS[c], y: ty, w: NW, h: Math.ceil(qs * 1.36) + 2, t: `${it.i + 1}`, f: 'semi', sz: qs, c: C.cyt, lh: kind === 'opts' ? 1.32 : 1.36 });
        if (kind === 'opts') {
          const yq = para(`qq${it.i}`, it.ql, XS[c] + NW, ty, CW - NW, { sz: qs, f: 'semi', c: C.ink, lh: 1.32 });
          para(`qo${it.i}`, it.ol, XS[c] + NW, yq + 6, CW - NW, { sz: os, c: C.body, lh: 1.38 });
        } else para(`qq${it.i}`, it.ql, XS[c] + NW, ty, CW - NW, { sz: qs, c: C.ink, lh: 1.36 });
        yy += it.h;
      });
    });
    L.S.qsize = `${qs}px/${gap}`;
    break;
  }
}
questionPage('A6', 'CUSTOMER RESEARCH', CT.survey1, 'plain');
questionPage('A7', 'CUSTOMER RESEARCH', CT.survey2, 'opts');
questionPage('A8', 'VENUE RESEARCH', CT.venue, 'short');

// ---------- A9 onwards · sources ----------
SRC.pages.forEach((rs, pi) => {
  page(srcLabels[pi]);
  eyebrow('REFERENCES');
  title('Sources');
  [['TITLE', SRC.tx], ['LINK', SRC.lx]].forEach(([h, x], j) => add({ k: 'text', name: `sth${j}`, x, y: SRC.top - 38, w: 400, h: 28, t: h, f: 'bold', sz: 15, ls: 0.14, c: C.mute, va: 'm', lh: 1.1 }));
  let y = SRC.top;
  rs.forEach((r, j) => {
    if (j % 2 === 0) add({ k: 'rect', name: `sb${j}`, x: SRC.x, y, w: SRC.w, h: r.h, r: 14, fill: C.surf });
    para(`st${j}`, r.tl, SRC.tx, y + SRC.pad, SRC.tw + 6, { sz: SRC.sz, f: 'semi', c: C.ink, lh: SRC.lh });
    para(`su${j}`, r.ul, SRC.lx, y + SRC.pad, SRC.lw + 6, { sz: SRC.sz, c: C.cyt, lh: SRC.lh });
    const lw = Math.max(...r.ul.map((s) => tw(s, SRC.sz, 'body')));
    L.S.links.push({ x: SRC.lx - 2, y: y + SRC.pad - 2, w: lw + 4, h: r.ul.length * SRC.sz * SRC.lh + 4, href: r.u });
    y += r.h;
  });
});

// ---------- write ----------
if (L.warn.length) { console.log('WARNINGS'); L.warn.forEach((w) => console.log('  ' + w)); }
fs.mkdirSync(OUT, { recursive: true });
const scene = L.deck.slides.map((s) => ({ els: s.els, fx: s.fx, transition: s.transition, hold: s.hold, bg: s.bg, notes: '', label: s.label, links: s.links || [] }));
fs.writeFileSync(path.join(OUT, 'scene.json'), JSON.stringify({ W: 1920, H: 1080, C: L.C, slides: scene }, (k, v) => (k === 'buf' ? undefined : v)));
console.log('pages', scene.length, scene.map((s) => s.label).join(' '), '| sources per page', SRC.pages.map((p) => p.length).join('/'), '| question sizes', L.deck.slides.filter((s) => s.qsize).map((s) => s.qsize).join('/'));
