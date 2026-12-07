// Design system for the HANGOUT Stage 1 deck, v2 (1920x1080 design space).
// Palette and type are fixed by the brief. See design/DESIGN_PLAN.md.
'use strict';
const fs = require('fs'), path = require('path');
const opentype = require('opentype.js');
const { Deck } = require('./pptx');

const C = {
  paper: 'F8FBFB', ink: '0D2732', body: '44575F', cy: '16C3D2', teal: '0B7C86', cyc: 'E2F6F8', peach: 'FFF1E7', or: 'B4501C',
  hair: 'D3E2E5', quiet: '6E838B', cyl: '9FE3EA', pl: 'F2CFB8', pd: 'F7DCC8', white: 'FFFFFF', surf: 'EEF4F5', cyd: '0FA9B7',
};

// exact text widths from the real font files
const FONT_FILES = {
  disp: path.join(process.env.HOME, '.fonts/SpaceGrotesk-Bold.ttf'), lab: path.join(process.env.HOME, '.fonts/SpaceGrotesk-Bold.ttf'),
  sgm: path.join(process.env.HOME, '.fonts/SpaceGrotesk-Medium.ttf'), sgr: path.join(process.env.HOME, '.fonts/SpaceGrotesk-Regular.ttf'),
  body: '/usr/share/fonts/opentype/inter/Inter-Regular.otf', semi: '/usr/share/fonts/opentype/inter/Inter-SemiBold.otf', bold: '/usr/share/fonts/opentype/inter/Inter-Bold.otf',
};
const FC = {};
const font = (f) => {
  if (!FC[f]) { const b = fs.readFileSync(FONT_FILES[f] || FONT_FILES.body); FC[f] = opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); }
  return FC[f];
};
function tw(str, sz, f = 'body', ls = 0, caps = false) {
  const s = caps ? String(str).toUpperCase() : String(str);
  const fo = font(f), k = sz / fo.unitsPerEm;
  let w = 0, prev = null;
  for (const ch of s) {
    const g = fo.charToGlyph(ch);
    w += (g.advanceWidth || 0) * k;
    if (prev) { try { w += fo.getKerningValue(prev, g) * k; } catch (e) { /* no kerning table */ } }
    prev = g;
  }
  return w + ls * sz * [...s].length;
}

const STEPS = ['Find', 'Plan', 'Travel', 'Play', 'Remember'];
const EV = [['1', 'meetup'], ['250+', 'responses'], ['~60', 'user talks'], ['~30', 'venues'], ['4', 'agreed']];

function create(clipsDir) {
  const CM = fs.existsSync(path.join(clipsDir, 'clips.json')) ? JSON.parse(fs.readFileSync(path.join(clipsDir, 'clips.json'), 'utf8')) : {};
  const deck = new Deck();
  const L = { C, CM, deck, S: null, SI: 0, TOTAL: 32, tw, STEPS, EV, bgc: C.paper, evPrev: 0, warn: [] };

  L.slide = (opts = {}) => {
    L.SI++;
    L.bgc = opts.peach ? C.peach : opts.bg || C.paper;
    L.S = deck.slide(Object.assign({ transition: { type: 'morph', dur: 900 } }, opts, { bg: L.bgc }));
    return L.S;
  };
  const nb = (v) => (typeof v === 'string' ? v.replace(/n = (\d)/g, 'n = $1') : v);
  L.add = (o) => {
    if (typeof o.t === 'string') o.t = nb(o.t);
    else if (Array.isArray(o.t)) o.t = o.t.map((r) => Object.assign({}, r, { t: nb(r.t) }));
    // guard the 24 px floor
    const szs = [o.sz, ...(Array.isArray(o.t) ? o.t.map((r) => r.sz) : [])].filter(Boolean);
    if (o.t && o.k !== 'icon' && !o.odo && szs.some((s) => s < 24)) L.warn.push(`slide ${L.SI}: ${o.name} text ${Math.min(...szs)} px`);
    return L.S.add(o);
  };
  L.fx = (name, f, delay, dur, o) => L.S.anim(name, f, delay, dur, o);
  L.fxAll = (names, f, delay, dur, o) => names.forEach((n) => L.fx(n, f, delay, dur, o));
  // stagger a list of element-name groups from t0 by step
  L.stag = (groups, t0, step, f = 'rise', dur = 450, o = { dy: 18 }) => groups.forEach((g, i) => (Array.isArray(g) ? g : [g]).forEach((n) => L.fx(n, f, t0 + i * step, dur, o)));

  // ---------- primitives ----------
  L.text = (name, t, x, y, w, h, o = {}) => { L.add(Object.assign({ k: 'text', name, x, y, w, h, t, f: 'body', sz: 26, lh: 1.35, c: C.body }, o)); return name; };
  L.rect = (name, x, y, w, h, o = {}) => { L.add(Object.assign({ k: 'rect', name, x, y, w, h }, o)); return name; };
  L.oval = (name, x, y, w, h, o = {}) => { L.add(Object.assign({ k: 'oval', name, x, y, w, h }, o)); return name; };
  L.line = (name, x1, y1, x2, y2, o = {}) => { L.add(Object.assign({ k: 'line', name, x1, y1, x2, y2, c: C.hair, w: 2 }, o)); return name; };
  L.path = (name, x, y, w, h, d, o = {}) => { L.add(Object.assign({ k: 'path', name, x, y, w, h, geom: 'custom', vb: [w, h], paths: [{ d, fill: o.open ? false : undefined }], fill: o.open ? null : (o.fill || C.cy), line: o.line || null }, o.extra || {})); return name; };
  L.icon = (name, ic, x, y, s, c, sw = 2) => { L.add({ k: 'icon', name, x, y, s, icon: ic, c, sw }); return name; };
  L.label = (name, t, x, y, o = {}) => L.text(name, t, x, y, o.w || Math.ceil(tw(t, o.sz || 24, 'lab', 0.08, true)) + 8, o.h || 32, Object.assign({ f: 'lab', sz: 24, ls: 0.08, caps: true, c: C.teal, lh: 1, va: 'm' }, o));
  L.poly = (pts) => `M${pts.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' L')} Z`;
  // pill sized to its text
  L.chip = (name, t, x, y, o = {}) => {
    const sz = o.sz || 24, f = o.f || 'semi', h = o.h || Math.round(sz * 1.75);
    const w = o.w || Math.round(tw(t, sz, f, o.ls || 0, o.caps) + (o.pad || 2 * Math.round(h * 0.5)));
    const xx = o.align === 'r' ? x - w : o.align === 'c' ? x - w / 2 : x;
    L.add({ k: 'rect', name, x: xx, y, w, h, r: h / 2, fill: o.fill || C.cyc, line: o.line, t, f, sz, c: o.c || C.teal, align: 'c', va: 'm', ls: o.ls, caps: o.caps, inset: o.inset });
    return { name, x: xx, w, h };
  };
  // the small "sample" tag that marks placeholder data. (x, y) is the top-right corner.
  L.sample = (name, x, y, o = {}) => L.chip(name, 'sample', x, y, Object.assign({ align: 'r', h: 34, sz: 24, f: 'semi', fill: C.white, c: C.body, line: { c: C.quiet, w: 1.5, dash: 'dash' }, pad: 26 }, o));
  // arrowhead triangle at (x,y) pointing in direction deg (0 = right)
  L.head = (name, x, y, deg, s, fill) => {
    const a = (deg * Math.PI) / 180, p = (dx, dy) => [x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a)];
    const pts = [p(s * 0.55, 0), p(-s * 0.45, -s * 0.5), p(-s * 0.45, s * 0.5)];
    const minx = Math.min(...pts.map((q) => q[0])) - 1, miny = Math.min(...pts.map((q) => q[1])) - 1;
    const maxx = Math.max(...pts.map((q) => q[0])) + 1, maxy = Math.max(...pts.map((q) => q[1])) + 1;
    const d = `M${pts.map((q) => `${(q[0] - minx).toFixed(1)} ${(q[1] - miny).toFixed(1)}`).join(' L')} Z`;
    L.add({ k: 'path', name, x: minx, y: miny, w: maxx - minx, h: maxy - miny, geom: 'custom', vb: [maxx - minx, maxy - miny], paths: [{ d }], fill, line: null });
    return name;
  };
  // round icon badge
  L.badge = (name, ic, x, y, d, fill, c, o = {}) => {
    L.add({ k: 'oval', name, x, y, w: d, h: d, fill, line: o.line });
    const s = Math.round(d * (o.k || 0.5));
    L.add({ k: 'icon', name: name + '_i', x: x + (d - s) / 2, y: y + (d - s) / 2, s, icon: ic, c, sw: o.sw || 2 });
    return [name, name + '_i'];
  };
  // a field of n dots packed in columns from the bottom-left, filling upward. One shape for the whole field.
  L.dots = (name, n, o) => {
    const { x, yb, cols, d, gap } = o, p = d + gap;
    const rows = Math.ceil(n / cols), w = cols * p - gap, h = rows * p - gap;
    let dd = '';
    for (let i = 0; i < n; i++) {
      const c = i % cols, r = Math.floor(i / cols);
      const cx = c * p + d / 2, cy = h - (r * p + d / 2), rr = d / 2;
      dd += `M${cx - rr} ${cy}A${rr} ${rr} 0 1 0 ${cx + rr} ${cy}A${rr} ${rr} 0 1 0 ${cx - rr} ${cy}Z`;
    }
    if (o.hollow) L.add({ k: 'path', name, x, y: yb - h, w, h, geom: 'custom', vb: [w, h], paths: [{ d: dd, fill: false }], fill: null, line: { c: o.fill, w: o.lw || 2 } });
    else L.add({ k: 'path', name, x, y: yb - h, w, h, geom: 'custom', vb: [w, h], paths: [{ d: dd }], fill: o.fill, line: null });
    return { w, h, top: yb - h };
  };

  // ---------- chrome ----------
  L.bar = () => { L.rect('!!bar', 0, 0, 1920, 14, { fill: C.cy }); };
  L.num = () => L.text('!!num', String(L.SI).padStart(2, '0'), 1700, 1010, 124, 40, { f: 'lab', sz: 24, ls: 0.06, c: C.quiet, align: 'r', va: 'm' });
  L.src = (t, o = {}) => {
    L.text('src', t, 96, o.y || 1010, o.w || 1560, o.h || 40, { sz: 24, c: C.quiet, va: 'm', lh: 1.2 });
    L.fx('src', 'fade', o.d || 600, 500);
  };
  // title: a plain story sentence
  L.title = (t, o = {}) => {
    const sz = o.sz || 60, lines = o.lines || 1, h = Math.ceil(sz * 1.1 * lines) + 10;
    L.text('title', t, o.x || 96, o.y || 112, o.w || 1600, h, { f: 'disp', sz, ls: -0.02, lh: 1.08, c: o.c || C.ink, align: o.align || 'l' });
    L.fx('title', 'rise', o.d || 0, 500, { dy: 22 });
    return (o.y || 112) + h;
  };

  // ---------- the outing line ----------
  // states per step: 'off' | 'ink' (the problem, before the solution) | 'soft' (solved) | 'cy' (solved, this slide's step) | 'orx' (venue slide)
  const ST = {
    off: { fill: null, line: { c: C.hair, w: 2 }, c: C.quiet },
    ink: { fill: C.ink, line: null, c: C.white },
    soft: { fill: C.cyc, line: null, c: C.teal },
    cy: { fill: C.cy, line: null, c: C.ink },
  };
  L.olGeom = (o = {}) => {
    const sz = o.sz || 24, h = o.h || 46, padX = o.pad || 16, gap = o.gap || 24;
    const ws = STEPS.map((s) => Math.ceil(tw(s, sz, 'lab', 0.06, true)) + 2 * padX);
    const total = ws.reduce((a, b) => a + b, 0) + gap * 4;
    let x = o.cx !== undefined ? o.cx - total / 2 : (o.x || 96);
    const out = [];
    ws.forEach((w, i) => { out.push({ x, w }); x += w + gap; });
    return { sz, h, gap, ws, total, pos: out, y: o.y || 32 };
  };
  L.outing = (states, o = {}) => {
    const g = L.olGeom(o);
    g.pos.forEach((p, i) => {
      const s = ST[states[i] || 'off'];
      L.add({ k: 'rect', name: `!!ol_p${i}`, x: p.x, y: g.y, w: p.w, h: g.h, r: g.h / 2, fill: s.fill, line: s.line, t: STEPS[i], f: 'lab', sz: g.sz, ls: 0.06, caps: true, c: s.c, align: 'c', va: 'm' });
      if (i < 4) {
        const ic = Math.round(g.h * 0.5);
        L.icon(`!!ol_a${i}`, 'chevron-right', p.x + p.w + (g.gap - ic) / 2, g.y + (g.h - ic) / 2, ic, C.quiet, 2.4);
      }
    });
    if (o.enter) {
      g.pos.forEach((p, i) => { L.fx(`!!ol_p${i}`, 'rise', o.enter + i * 90, 420, { dy: 14 }); if (i < 4) L.fx(`!!ol_a${i}`, 'fade', o.enter + i * 90 + 120, 300); });
    }
    return g;
  };
  // overlay pills that change a step's state during the slide (for "lights up one by one")
  L.olLight = (i, state, delay, o = {}) => {
    const g = L.olGeom(o), p = g.pos[i], s = ST[state];
    const n = `olx${i}_${state}`;
    L.add({ k: 'rect', name: n, x: p.x, y: g.y, w: p.w, h: g.h, r: g.h / 2, fill: s.fill, line: s.line, t: STEPS[i], f: 'lab', sz: g.sz, ls: 0.06, caps: true, c: s.c, align: 'c', va: 'm' });
    L.fx(n, 'fade', delay, 350);
    return n;
  };

  // ---------- the evidence counter (top right, only grows) ----------
  L.evidence = (n, o = {}) => {
    const right = 1824, y = 32, h = 46, pad = 20, gapI = 26, nsz = 26, wsz = 24;
    const items = EV.slice(0, n).map(([a, b]) => ({ a, b, w: Math.ceil(tw(a, nsz, 'disp') + 8 + tw(b, wsz, 'body')) + 2 }));
    const lab = 'Evidence', lw = Math.ceil(tw(lab, 24, 'lab', 0.06, true)) + 4;
    const iw = items.reduce((s, it) => s + it.w, 0) + gapI * (items.length - 1);
    const W = pad + lw + 20 + iw + pad, x0 = right - W;
    L.rect('!!ev_bg', x0, y, W, h, { r: h / 2, fill: L.bgc === C.peach ? C.white : C.cyc });
    L.text('!!ev_lab', lab, x0 + pad, y, lw, h, { f: 'lab', sz: 24, ls: 0.06, caps: true, c: C.teal, va: 'm', lh: 1 });
    let x = x0 + pad + lw + 20;
    items.forEach((it, k) => {
      if (k) { L.line(`!!ev_d${k}`, x - gapI / 2, y + 12, x - gapI / 2, y + h - 12, { c: C.cyl, w: 2 }); }
      L.text(`!!ev_i${k}`, [{ t: it.a + ' ', f: 'disp', sz: nsz, c: C.ink }, { t: it.b, f: 'body', sz: wsz, c: C.body }], x, y, it.w + 6, h, { va: 'm', lh: 1, nowrap: true });
      const isNew = k >= (o.from !== undefined ? o.from : L.evPrev);
      if (isNew && o.animate !== false) {
        const d = (o.d || 300) + (k - (o.from !== undefined ? o.from : L.evPrev)) * (o.step || 260);
        L.fx(`!!ev_i${k}`, 'pop', d, 450);
        if (k) L.fx(`!!ev_d${k}`, 'fade', d, 300);
      }
      x += it.w + gapI;
    });
    L.evPrev = n;
    return { x0, W };
  };

  // ---------- counting numbers (odometer strips behind masks) ----------
  // Call BEFORE adding anything else in the same columns, so later elements draw over the masks.
  L.odo = (id, str, x, y, sz, o = {}) => {
    const Lh = Math.round(sz * 1.2), f = o.f || 'disp', fnt = font(f);
    const adv = (ch) => (fnt.charToGlyph(ch).advanceWidth || 0) * sz / fnt.unitsPerEm;
    const dw = Math.max(...'0123456789'.split('').map(adv));
    let cx = x, j = 0;
    const strips = [], statics = [];
    for (const ch of str) {
      if (/[0-9]/.test(ch)) { strips.push([ch, cx, j++]); cx += dw; }
      else { const w = adv(ch) + (ch === ' ' ? 0 : 2); statics.push([ch, cx, w]); cx += w; }
    }
    const W = cx - x, col = o.c || C.ink, bgc = o.bg || L.bgc;
    const top = o.top || [[-10, y, bgc]], bot = o.bot || [[y + Lh, 1100, bgc]];
    strips.forEach(([ch, sx, k]) => {
      const dg = Number(ch), kk = dg + 10;
      const lines = Array.from({ length: kk + 1 }, (_, i) => String(i % 10)).join('\n');
      L.add({ k: 'text', name: `${id}_d${k}`, x: sx, y: y - kk * Lh, w: dw, h: (kk + 1) * Lh, t: lines, f, sz, lhPx: Lh, align: 'c', c: col, odo: { L: Lh, k: kk } });
      L.fx(`${id}_d${k}`, 'odo', (o.d || 0) + k * 60, (o.dur || 1100) + k * 80, { dy: kk * Lh });
    });
    top.forEach(([a, b, c], i) => L.add({ k: 'rect', name: `${id}_mt${i}`, x: x - 24, y: a, w: W + 48, h: b - a, fill: c }));
    bot.forEach(([a, b, c], i) => L.add({ k: 'rect', name: `${id}_mb${i}`, x: x - 24, y: a, w: W + 48, h: b - a, fill: c }));
    statics.forEach(([ch, sx, w], i) => {
      L.add({ k: 'text', name: `${id}_s${i}`, x: sx, y, w: w + 2, h: Lh, t: ch, f, sz, lhPx: Lh, align: 'c', c: o.unitC || col });
      L.fx(`${id}_s${i}`, 'fade', (o.d || 0) + 150, 400);
    });
    return { W, L: Lh, end: x + W };
  };
  // static big number with the same metrics as odo (for non-counting values)
  L.big = (name, str, x, y, sz, o = {}) => {
    const w = Math.ceil(tw(str, sz, o.f || 'disp')) + 6;
    L.text(name, str, x, y, o.w || w, Math.round(sz * 1.2), Object.assign({ f: 'disp', sz, c: C.ink, lh: 1, va: 'm', nowrap: true }, o));
    return { W: w };
  };

  L.video = (name, clip, x, y, w, h, alt, o = {}) => {
    const m = CM[clip];
    if (!m) throw new Error('missing clip ' + clip);
    L.add(Object.assign({ k: 'video', name, x, y, w, h, mp4: path.join(clipsDir, m.mp4), poster: path.join(clipsDir, clip, 'poster.png'), dur: m.dur, clip, alt }, o));
    return name;
  };
  // speaker notes: what to say, then Covers and Sample values
  L.notes = (say, covers, samples) => `${say.trim()}\n\nCovers: ${covers}${samples && samples.length ? `\n\nSample values on this slide: ${samples.join('; ')}.` : ''}`;
  return L;
}
module.exports = { create, C, tw, STEPS, EV };
