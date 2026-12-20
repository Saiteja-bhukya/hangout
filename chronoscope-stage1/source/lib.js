// Chronoscope · Thesis Stage 1 deck. Design system = the HANGOUT Stage 1 deck (white, Inter / Inter Display,
// wordmark top left, page counter with progress rail top right, tracked-caps eyebrow, Inter Display headline),
// recoloured to iOS green. Type rule: exactly three sizes on the 1920 x 1080 canvas (1 px = 0.5 pt):
// headings 72 px (36 pt), subheadings 36 px (18 pt), all other text 30 px (15 pt).
'use strict';
const fs = require('fs'), path = require('path');
const opentype = require('opentype.js');
const { Deck } = require('./pptx');
const fontFile = (f) => ['/usr/share/fonts/opentype/inter', path.join(__dirname, 'fonts')].map((d) => path.join(d, f)).find((p) => fs.existsSync(p));

const C = {
  ink: '0B1A2B', body: '3F4E5F', mute: '6F7E8E', faint: 'AEB9C4', line: 'E2E8E4', surf: 'F5F7F6', grey: 'C9D1D9', grey2: 'E9EDF0',
  g: '34C759',   // iOS system green: the accent
  gd: '248A3D',  // iOS accessible dark green: icons and strokes on white
  gt: '1F8B3C',  // green for text on white (≥ 4.4:1)
  gl: 'EAF8EE', gl2: 'CDEFD7', gs: '8FDFA5',
  amber: 'B26B00', amberl: 'FFF4E0', coral: 'D64545', coral_l: 'FDECEC', white: 'FFFFFF',
};
const GG = { lin: 45, stops: [[0, '4CD964'], [1, '2AB04F']] };
const INKG = { lin: 90, stops: [[0, '1E2C3B'], [1, '0B1A2B']] };
const H = 72, S = 36, B = 30, MIN = B;
const SIZES = new Set([H, S, B]);
const N = 35;

const FONT_FILES = { disp: fontFile('InterDisplay-Bold.otf'), bold: fontFile('Inter-Bold.otf'), semi: fontFile('Inter-SemiBold.otf'), body: fontFile('Inter-Regular.otf') };
const FC = {};
const font = (f) => { if (!FC[f]) { const b = fs.readFileSync(FONT_FILES[f] || FONT_FILES.body); FC[f] = opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); } return FC[f]; };
function tw(str, sz, f = 'body', ls = 0) {
  const fo = font(f), k = sz / fo.unitsPerEm;
  let w = 0, prev = null;
  for (const ch of String(str)) {
    const g = fo.charToGlyph(ch);
    w += (g.advanceWidth || 0) * k;
    if (prev) { try { w += fo.getKerningValue(prev, g) * k; } catch (e) { /* none */ } }
    prev = g;
  }
  return w + ls * sz * [...String(str)].length;
}
// greedy word wrap over styled runs; returns runs with '\n' inserted and the line count
function wrapRuns(runs, w, base) {
  const width = (t) => tw(t.t, t.sz || base.sz, t.f || base.f, t.ls !== undefined ? t.ls : base.ls || 0);
  // words: pieces of consecutive non-space text (may cross runs); spaces between words; '\n' forces a break
  const words = []; let cur = null, pendingSpace = null;
  runs.forEach((r) => String(r.t).split(/(\n|[ \t]+)/).forEach((p) => {
    if (p === '') return;
    if (p === '\n') { words.push({ br: true }); cur = null; pendingSpace = null; return; }
    if (/^[ \t]+$/.test(p)) { pendingSpace = Object.assign({}, r, { t: ' ' }); cur = null; return; }
    if (!cur) { cur = { pieces: [], sp: pendingSpace }; words.push(cur); pendingSpace = null; }
    cur.pieces.push(Object.assign({}, r, { t: p }));
  }));
  const lines = [[]]; let lw = 0;
  for (const wd of words) {
    if (wd.br) { lines.push([]); lw = 0; continue; }
    const ww = wd.pieces.reduce((a, t) => a + width(t), 0), sw = wd.sp ? width(wd.sp) : 0;
    const line = lines[lines.length - 1];
    if (line.length && lw + sw + ww > w) { lines.push([wd.pieces]); lw = ww; continue; }
    line.push(line.length && wd.sp ? [wd.sp].concat(wd.pieces) : wd.pieces); lw += (line.length > 1 ? sw : 0) + ww;
  }
  const out = [];
  const push = (t) => { const last = out[out.length - 1]; if (last && !last.br && last.f === t.f && last.c === t.c && last.sz === t.sz && last.b === t.b && last.i === t.i) last.t += t.t; else out.push(Object.assign({}, t)); };
  lines.forEach((ln, i) => { ln.forEach((ps) => ps.forEach(push)); if (i < lines.length - 1) out.push({ t: '\n', br: true }); });
  out.forEach((r) => delete r.br);
  const lws = lines.map((ln) => ln.reduce((a, ps) => a + ps.reduce((b, t) => b + width(t), 0), 0));
  return { runs: out, n: lines.length, w: Math.max(0, ...lws) };
}
const asRuns = (t) => (Array.isArray(t) ? t : [{ t: String(t) }]);

function create() {
  const deck = new Deck();
  const L = { C, GG, INKG, N, MIN, H, S, B, deck, SL: null, SI: 0, tw, warn: [], wrapRuns };
  L.slide = (opts = {}) => { L.SI++; L.SL = deck.slide(Object.assign({ transition: { type: 'morph', dur: 700 } }, opts)); return L.SL; };
  const add = L.add = (o) => {
    if (o.k === 'text' && o.t !== undefined) {
      const sizes = [o.sz || 18].concat(asRuns(o.t).filter((r) => r.sz).map((r) => r.sz));
      sizes.forEach((z) => { if (!SIZES.has(z)) throw new Error(`slide ${L.SI}: ${o.name} uses ${z}px; allowed sizes are 72, 36, 30`); });
    }
    return L.SL.add(o);
  };

  // ---------- chrome (HANGOUT layout) ----------
  L.chrome = () => {
    const SI = L.SI;
    add({ k: 'text', name: '!!logo', x: 120, y: 44, w: 420, h: 52, t: [{ t: 'chronoscope' }, { t: '.', c: C.g }], f: 'disp', sz: S, ls: -0.02, c: C.ink, va: 'm' });
    add({ k: 'rect', name: '!!rail0', x: 1620, y: 67, w: 180, h: 6, r: 3, fill: C.line });
    add({ k: 'rect', name: '!!rail1', x: 1620, y: 67, w: Math.max(8, 180 * (SI - 1) / (N - 1)), h: 6, r: 3, fill: C.g });
    add({ k: 'text', name: '!!pgn', x: 1300, y: 50, w: 296, h: 40, t: [{ t: String(SI).padStart(2, '0'), c: C.ink }, { t: ` / ${N}`, c: C.faint }], f: 'semi', sz: B, align: 'r', va: 'm' });
  };
  L.eyebrow = (text, color = C.gt) => add({ k: 'text', name: 'eyebrow', x: 122, y: 128, w: 1500, h: 40, t: text, f: 'bold', sz: B, ls: 0.1, c: color, va: 'm' });
  L.title = (text, o = {}) => {
    const sz = H, w = o.w || 1680;
    const lw = tw(text, sz, 'disp', -0.025);
    if (lw > w - 6) L.warn.push(`slide ${L.SI}: title too wide (${Math.round(lw)} > ${w}): ${text}`);
    add({ k: 'text', name: 'title', x: o.x || 118, y: o.y || 170, w, h: 86, t: o.runs || text, f: 'disp', sz, ls: -0.025, lh: 1.08, c: C.ink });
  };
  // standard head: eyebrow, title, optional one-line subtitle; returns the y where content can start
  L.head = (eb, ti, sub) => {
    L.chrome(); L.eyebrow(eb); L.title(ti);
    if (!sub) return 300;
    const h = L.para('sub', sub, 120, 270, 1680, { c: C.body, maxLines: 2 });
    return 270 + h + 26;
  };
  // wrapped paragraph: explicit line breaks from the font metrics so PowerPoint and the PDF wrap alike
  L.para = (name, t, x, y, w, o = {}) => {
    const sz = o.sz || B, f = o.f || 'body', lh = o.lh || 1.3;
    const wr = wrapRuns(asRuns(t), w, { sz, f, ls: o.ls || 0 });
    if (o.maxLines && wr.n > o.maxLines) L.warn.push(`slide ${L.SI}: ${name} wraps to ${wr.n} lines (max ${o.maxLines})`);
    const h = Math.ceil(wr.n * sz * lh) + 4;
    add(Object.assign({ k: 'text', name, x, y, w: w + 12, h: o.h || h, t: wr.runs, f, sz, lh, c: C.body }, o, { t: wr.runs, w: w + 12, h: o.h || h, sz }));
    return h;
  };
  L.lines = (t, w, sz = B, f = 'body') => wrapRuns(asRuns(t), w, { sz, f }).n;
  L.text = (name, t, x, y, w, h, o = {}) => add(Object.assign({ k: 'text', name, x, y, w, h, t, f: 'body', sz: B, lh: 1.3, c: C.body }, o));

  // ---------- components ----------
  L.card = (name, x, y, w, h, o = {}) => add(Object.assign({ k: 'rect', name, x, y, w, h, r: 28, fill: C.white, line: { c: C.line, w: 2 }, sh: 'soft' }, o));
  L.panel = (name, x, y, w, h, fill = C.surf, o = {}) => add(Object.assign({ k: 'rect', name, x, y, w, h, r: 28, fill }, o));
  L.badge = (name, icon, x, y, d, style = 'tint') => {
    const st = {
      tint: { fill: C.gl, ic: C.gd }, solid: { fill: GG, ic: C.white }, ink: { fill: C.ink, ic: C.white },
      white: { fill: C.white, ic: C.gd, line: { c: C.gl2, w: 2 } }, grey: { fill: C.grey2, ic: C.mute },
      coral: { fill: C.coral_l, ic: C.coral }, amber: { fill: C.amberl, ic: C.amber },
    }[style];
    add({ k: 'oval', name, x, y, w: d, h: d, fill: st.fill, line: st.line });
    const s = Math.round(d * 0.5);
    add({ k: 'icon', name: name + '_i', x: x + (d - s) / 2, y: y + (d - s) / 2, s, icon, c: st.ic, sw: 2 });
  };
  L.num = (name, n, x, y, d = 56, style = 'ink') => {
    const st = { ink: [C.ink, C.white], green: [GG, C.white], tint: [C.gl, C.gt], grey: [C.grey2, C.body] }[style];
    add({ k: 'oval', name, x, y, w: d, h: d, fill: st[0] });
    add({ k: 'text', name: name + '_t', x, y, w: d, h: d, t: String(n), f: 'disp', sz: B, c: st[1], align: 'c', va: 'm' });
  };
  // pill: returns its width
  L.chip = (name, t, x, y, o = {}) => {
    const sz = B, f = o.f || 'semi', pad = o.pad || 22, h = o.h || 52;
    const w = Math.ceil(tw(t, sz, f, o.ls || 0)) + 2 * pad + 4;
    const sty = { tint: [C.gl, C.gt], grey: [C.grey2, C.body], solid: [GG, C.white], ink: [C.ink, C.white], white: [C.white, C.ink], amber: [C.amberl, C.amber], coral: [C.coral_l, C.coral], line: [C.white, C.gt] }[o.style || 'tint'];
    add({ k: 'text', name, x: o.align === 'r' ? x - w : x, y, w, h, t, f, sz, ls: o.ls || 0, c: o.c || sty[1], fill: sty[0], r: h / 2, align: 'c', va: 'm', line: o.line });
    return w;
  };
  L.chips = (prefix, items, x, y, maxW, o = {}) => {
    let cx = x, cy = y; const gap = o.gap || 12, h = o.h || 52;
    items.forEach((t, i) => {
      const w = Math.ceil(tw(t, B, o.f || 'semi')) + 2 * (o.pad || 22) + 4;
      if (cx > x && cx + w > x + maxW) { cx = x; cy += h + gap; }
      L.chip(`${prefix}${i}`, t, cx, cy, Object.assign({}, o, { style: Array.isArray(o.style) ? o.style[i] : o.style }));
      cx += w + gap;
    });
    return cy + h - y;
  };
  // image fitted by cover-crop (crop files made by crop.py from out/crops.json)
  L.crops = [];
  L.photo = (name, key, x, y, w, h, o = {}) => {
    const out = path.join(__dirname, 'assets', 'fit', `${key}_${Math.round(w)}x${Math.round(h)}.png`);
    L.crops.push({ src: path.join(__dirname, 'assets', 'img', key + '.png'), out, w: Math.round(w), h: Math.round(h), fx: o.fx === undefined ? 0.5 : o.fx, fy: o.fy === undefined ? 0.5 : o.fy, contain: !!o.contain });
    add({ k: 'pic', name, x, y, w, h, r: o.r === undefined ? 24 : o.r, src: fs.existsSync(out) ? out : path.join(__dirname, 'assets', 'iith-logo.png'), alt: o.alt || '', sh: o.sh, line: o.line });
  };
  L.notes = (t) => { L.SL.notes = t.trim(); };
  L.check = (name, x, y, d = 44) => { add({ k: 'oval', name, x, y, w: d, h: d, fill: C.gl }); add({ k: 'icon', name: name + '_i', x: x + d * 0.22, y: y + d * 0.22, s: d * 0.56, icon: 'check', c: C.gd, sw: 2.6 }); };
  L.arrow = (name, x1, y1, x2, y2, o = {}) => {
    add({ k: 'line', name, x1, y1, x2, y2, c: o.c || C.faint, w: o.w || 4, dash: o.dash });
    const ang = Math.atan2(y2 - y1, x2 - x1), s = o.head || 16;
    const p = (a, r) => [x2 - r * Math.cos(ang + a), y2 - r * Math.sin(ang + a)];
    const [ax, ay] = p(0.5, s), [bx, by] = p(-0.5, s);
    const minx = Math.min(x2, ax, bx), miny = Math.min(y2, ay, by), maxx = Math.max(x2, ax, bx), maxy = Math.max(y2, ay, by);
    add({ k: 'path', geom: 'custom', name: name + '_h', x: minx, y: miny, w: Math.max(1, maxx - minx), h: Math.max(1, maxy - miny), vb: [Math.max(1, maxx - minx), Math.max(1, maxy - miny)], paths: [{ d: `M${ax - minx} ${ay - miny}L${x2 - minx} ${y2 - miny}L${bx - minx} ${by - miny}Z` }], fill: o.c || C.faint });
  };
  // Chronoscope mark: three arcs (one with an arrowhead) around a microscope, redrawn as vectors in the deck green
  L.mark = (p, cx, cy, R, o = {}) => {
    const sw = o.sw || Math.max(10, R * 0.14), pad = sw * 2, S0 = 2 * (R + pad);
    const pt = (deg) => { const t = (deg * Math.PI) / 180; return [pad + R + R * Math.sin(t), pad + R - R * Math.cos(t)]; };
    const arc = (a0, a1) => { const [x0, y0] = pt(a0), [x1, y1] = pt(a1); return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
    const segs = [[206, 338, C.g], [22, 112, C.gs], [134, 186, '6FD58C']];
    segs.forEach(([a0, a1, col], i) => add({ k: 'path', geom: 'custom', name: `${p}_a${i}`, x: cx - R - pad, y: cy - R - pad, w: S0, h: S0, vb: [S0, S0], paths: [{ d: arc(a0, a1), fill: false }], line: { c: col, w: sw, round: true } }));
    // arrowhead at the end of the first arc, pointing clockwise
    const te = (350 * Math.PI) / 180, [ex, ey] = pt(350), tx = Math.cos(te), ty = Math.sin(te), nx = Math.sin(te), ny = -Math.cos(te);
    const L1 = sw * 1.5, W1 = sw * 1.25;
    const tri = [[ex + tx * L1 * 0.55, ey + ty * L1 * 0.55], [ex - tx * L1 * 0.45 + nx * W1, ey - ty * L1 * 0.45 + ny * W1], [ex - tx * L1 * 0.45 - nx * W1, ey - ty * L1 * 0.45 - ny * W1]];
    add({ k: 'path', geom: 'custom', name: `${p}_ah`, x: cx - R - pad, y: cy - R - pad, w: S0, h: S0, vb: [S0, S0], paths: [{ d: `M${tri.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')}Z` }], fill: C.g, line: { c: C.g, w: Math.max(2, sw * 0.18), round: true } });
    const s = R * (o.ik || 1.12);
    add({ k: 'icon', name: `${p}_m`, x: cx - s / 2, y: cy - s / 2, s, icon: 'microscope', c: o.ic || C.ink, sw: o.isw || 1.9 });
  };
  // ---------- shared blocks (only the three sizes) ----------
  const LH = Math.round(B * 1.3); // 39 px body line
  L.LH = LH;
  L.SHh = (n = 1) => Math.ceil(n * S * 1.2) + 4; // height of n subheading lines
  L.BHh = (n = 1) => Math.ceil(n * LH) + 4; // height of n body lines
  L.sub = (name, t, x, y, w, o = {}) => L.para(name, t, x, y, w, Object.assign({ sz: S, f: 'bold', c: C.ink, lh: 1.2 }, o));
  L.subLines = (t, w, f = 'bold') => wrapRuns(asRuns(t), w, { sz: S, f }).n;
  // green-dot bullets; returns the height
  L.bullets = (p, items, x, y, w, o = {}) => {
    let yy = y; const gap = o.gap === undefined ? 10 : o.gap;
    items.forEach((t, i) => {
      add({ k: 'oval', name: `${p}_d${i}`, x, y: yy + 15, w: 10, h: 10, fill: o.dot || C.g });
      const h = L.para(`${p}_t${i}`, t, x + 26, yy, w - 26, { c: o.c || C.body });
      yy += h - 4 + gap;
    });
    return yy - y - gap;
  };
  // rounded band: bold label then text; style tint | ink | white | amber | surf
  L.band = (p, label, text, x, y, w, style = 'tint', o = {}) => {
    const fill = { tint: C.gl, ink: INKG, white: C.white, amber: C.amberl, surf: C.surf }[style];
    const tc = style === 'ink' ? C.white : C.ink, lc = style === 'ink' ? C.gs : style === 'amber' ? C.amber : C.gt;
    const pad = o.pad || 26, lw = label ? Math.ceil(tw(label, B, 'bold')) + 30 : 0, inner = w - 2 * pad - lw;
    const n = L.lines(text, inner);
    const h = o.h || n * LH + 2 * pad;
    add({ k: 'rect', name: p, x, y, w, h, r: 24, fill, line: style === 'tint' ? { c: C.gl2, w: 2 } : style === 'white' ? { c: C.line, w: 2 } : undefined });
    const ty = y + Math.round((h - n * LH) / 2);
    if (label) add({ k: 'text', name: p + '_l', x: x + pad, y: ty, w: lw, h: LH, t: label, f: 'bold', sz: B, c: lc, va: 'm' });
    L.para(p + '_t', text, x + pad + lw, ty, inner, { c: tc, h: n * LH + 4 });
    return h;
  };
  // icon badge + subheading + body; returns the height
  L.item = (p, icon, title, desc, x, y, w, o = {}) => {
    const d = o.d || 64;
    L.badge(p + '_b', icon, x, y, d, o.style || 'tint');
    const tx = x + d + 24, w2 = w - d - 24, ty = y + (o.tdy === undefined ? 6 : o.tdy);
    const th = L.sub(p + '_t', title, tx, ty, w2, { f: o.tf || 'bold' });
    const dh = desc ? L.para(p + '_d', desc, tx, ty + th - 2, w2, { c: o.dc || C.body }) : 0;
    return Math.max(d, ty - y + th - 2 + dh);
  };
  // table: cols [{w, align, h}], rows: arrays or {cells, f, c, fill, dot}
  L.table = (p, x, y, cols, rows, o = {}) => {
    const pad = o.pad || 16, vp = o.vp === undefined ? 7 : o.vp;
    const W = cols.reduce((a, c) => a + c.w, 0);
    let yy = y;
    const all = (o.head === false ? [] : [{ cells: cols.map((c) => c.h || ''), f: 'bold', c: C.gt, fill: C.gl, head: true }]).concat(rows.map((r) => (Array.isArray(r) ? { cells: r } : r)));
    all.forEach((r, ri) => {
      const f = r.f || 'body';
      const xs = []; let cx = x; cols.forEach((c) => { xs.push(cx); cx += c.w; });
      const wr = r.cells.map((t, ci) => wrapRuns(asRuns(t), cols[ci].w - 2 * pad - (ci === 0 && r.dot ? 30 : 0), { sz: B, f }));
      const n = Math.max(1, ...wr.map((q) => q.n));
      const h = n * LH + 2 * vp;
      if (r.fill) add({ k: 'rect', name: `${p}_bg${ri}`, x, y: yy, w: W, h, r: 12, fill: r.fill });
      if (r.dot) add({ k: 'rect', name: `${p}_dot${ri}`, x: x + pad, y: yy + vp + 10, w: 20, h: 20, r: 5, fill: r.dot });
      r.cells.forEach((t, ci) => {
        const c = cols[ci], al = c.align || 'l', dx = ci === 0 && r.dot ? 30 : 0;
        const bx = al === 'r' ? xs[ci] + pad - 12 : al === 'c' ? xs[ci] + pad - 6 : xs[ci] + pad + dx;
        add({ k: 'text', name: `${p}_${ri}_${ci}`, x: bx, y: yy + vp, w: c.w - 2 * pad + 12 - dx, h: n * LH, t: wr[ci].runs, f, sz: B, lh: 1.3, c: (r.cc && r.cc[ci]) || r.c || c.c || C.ink, align: al, va: 'm', link: r.links && r.links[ci] });
      });
      if (!r.fill && !r.noLine) add({ k: 'line', name: `${p}_ln${ri}`, x1: x, y1: yy + h, x2: x + W, y2: yy + h, c: C.line, w: 2 });
      yy += h;
    });
    return yy - y;
  };
  return L;
}

module.exports = { create, C, GG, INKG, N, MIN, H, S, B, tw, wrapRuns };
