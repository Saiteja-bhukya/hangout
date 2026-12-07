// Design system and helpers for the HANGOUT Stage 1 deck (1920x1080 design space).
'use strict';
const fs = require('fs'), path = require('path');
const { Deck } = require('./pptx');

const C = {
  ink: '0B1A2B', body: '4A5B6E', mute: '7A8A9C', faint: 'B6C2CE', line: 'E4EBF2', surf: 'F4F8FB', surf2: 'EEF3F7',
  cy: '00B4E6', cyd: '0089C2', cyt: '0079AD', cyl: 'E6F8FD', cyl2: 'C9EFFB', sky: '7FDBF5', deep: '0B5FA5',
  white: 'FFFFFF', coral: 'E5534B', coralL: 'FDECEB', green: '17A673', greenL: 'E3F6EE', amber: 'E0A019', amberL: 'FFF4DA', grey: '9AA8B7', greyL: 'EEF2F6',
  // dark (re-hook) slides
  dbg: '0A1622', dsurf: '12233A', dline: '22364E', dtext: 'A9B8C8', dmute: '6F849A',
};
const CYG = { lin: 45, stops: [[0, '22CBF2'], [1, '0090D4']] };
const INKG = { lin: 90, stops: [[0, '1E2C3B'], [1, '0B1A2B']] };

function create(clipsDir) {
  const CM = JSON.parse(fs.readFileSync(path.join(clipsDir, 'clips.json'), 'utf8'));
  const deck = new Deck();
  const L = { C, CYG, INKG, CM, deck, S: null, SI: 0, dark: false, MAIN: 28 };

  L.slide = (opts) => {
    L.SI++;
    L.dark = !!opts.dark;
    L.S = deck.slide(Object.assign({ transition: { type: 'morph', dur: 900 } }, opts, { bg: opts.dark ? C.dbg : 'FFFFFF' }));
    L.S.meta = { label: opts.label, act: opts.act };
    return L.S;
  };
  // keep "n = 56" together on one line
  const nb = (v) => (typeof v === 'string' ? v.replace(/n = (\d)/g, 'n\u00A0=\u00A0$1') : v);
  L.add = (o) => {
    if (typeof o.t === 'string') o.t = nb(o.t);
    else if (Array.isArray(o.t)) o.t = o.t.map((r) => Object.assign({}, r, { t: nb(r.t) }));
    return L.S.add(o);
  };
  L.fx = (name, f, delay, dur, o) => L.S.anim(name, f, delay, dur, o);
  L.bg = () => (L.dark ? C.dbg : C.white);
  L.ink = () => (L.dark ? C.white : C.ink);
  L.body = () => (L.dark ? C.dtext : C.body);
  L.mute = () => (L.dark ? C.dmute : C.mute);

  // rough text width (px) for sizing chips and pills
  L.tw = (str, sz, f = 'semi') => {
    let w = 0;
    for (const ch of String(str)) {
      if ('il.,:;|!\'’ '.includes(ch)) w += 0.28;
      else if ('mwMW@%'.includes(ch)) w += 0.86;
      else if (/[A-Z]/.test(ch)) w += 0.66;
      else if (/[0-9]/.test(ch)) w += 0.58;
      else if ('–—'.includes(ch)) w += 0.6;
      else w += 0.53;
    }
    return w * sz * (f === 'bold' || f === 'disp' ? 1.05 : 1);
  };

  // ---------- chrome ----------
  // top-left wordmark, top-right Stage 1 tag, footer: act (left) + slide number (right)
  L.chrome = (tag, act, num) => {
    const d = L.dark;
    L.add({ k: 'text', name: '!!logo', x: 100, y: 42, w: 300, h: 44, t: [{ t: 'HANGOUT' }, { t: '.', c: C.cy }], f: 'disp', sz: 26, ls: 0.06, c: d ? C.white : C.ink, va: 'm' });
    if (tag) {
      const w = Math.round(L.tw(tag, 17) + 44);
      L.add({ k: 'rect', name: '!!tag', x: 1820 - w, y: 44, w, h: 40, r: 20, fill: d ? C.dsurf : C.greyL, t: tag, f: 'semi', sz: 17, c: d ? C.dtext : '5F6F81', align: 'c', va: 'm' });
      L.fx('!!tag', 'fade', 150, 500);
    }
    L.add({ k: 'text', name: '!!act', x: 100, y: 1018, w: 700, h: 30, t: act, f: 'semi', sz: 17, c: d ? C.dmute : C.mute, va: 'm' });
    L.add({ k: 'text', name: '!!num', x: 1520, y: 1018, w: 300, h: 30, t: num || [{ t: String(L.SI).padStart(2, '0'), c: d ? C.white : C.ink }, { t: ` / ${L.MAIN}`, c: d ? C.dmute : C.faint }], f: 'semi', sz: 17, align: 'r', va: 'm' });
  };
  // split "[...]" placeholders out as amber runs
  L.pr = (str, o = {}) => String(str).split(/(\[[^\]]*\])/).filter(Boolean).map((t) => (t.startsWith('[') ? Object.assign({ t, c: L.dark ? 'F5C451' : 'A86F00' }, o.ph || {}) : Object.assign({ t }, o.run || {})));
  L.src = (t, o = {}) => {
    if (typeof t === 'string' && t.includes('[')) t = L.pr(t);
    L.add({ k: 'text', name: 'src', x: o.x || 100, y: o.y || 972, w: o.w || 1720, h: 30, t, f: 'body', sz: 16, c: L.mute(), va: 'm' });
    L.fx('src', 'fade', o.d || 900, 600);
  };
  // action title: runs allow accent words; returns bottom y
  L.title = (runs, o = {}) => {
    const sz = o.sz || 54, lines = o.lines || 2;
    const h = Math.ceil(sz * 1.12 * lines) + 8;
    L.add({ k: 'text', name: 'title', x: o.x || 100, y: o.y || 104, w: o.w || 1720, h, t: runs, f: 'disp', sz, ls: -0.02, lh: 1.08, c: o.c || L.ink(), align: o.align || 'l' });
    L.fx('title', 'rise', o.d !== undefined ? o.d : 60, 800, { dy: 34 });
    return (o.y || 104) + h;
  };
  L.text = (name, t, x, y, w, h, o = {}) => { L.add(Object.assign({ k: 'text', name, x, y, w, h, t, f: 'body', sz: 22, lh: 1.32, c: L.body() }, o)); return name; };
  L.rect = (name, x, y, w, h, o = {}) => { L.add(Object.assign({ k: 'rect', name, x, y, w, h }, o)); return name; };
  L.oval = (name, x, y, w, h, o = {}) => { L.add(Object.assign({ k: 'oval', name, x, y, w, h }, o)); return name; };
  L.line = (name, x1, y1, x2, y2, o = {}) => { L.add(Object.assign({ k: 'line', name, x1, y1, x2, y2, c: C.line, w: 2 }, o)); return name; };
  L.path = (name, x, y, w, h, d, o = {}) => { L.add(Object.assign({ k: 'path', name, x, y, w, h, geom: 'custom', vb: [w, h], paths: [{ d, fill: o.open ? false : undefined }], fill: o.open ? null : (o.fill || C.cy), line: o.line || null })); return name; };
  L.icon = (name, ic, x, y, s, c, sw = 2) => { L.add({ k: 'icon', name, x, y, s, icon: ic, c, sw }); return name; };
  // pill chip sized to its text
  L.chip = (name, t, x, y, o = {}) => {
    const sz = o.sz || 16, h = o.h || Math.round(sz * 2.1), w = o.w || Math.round(L.tw(t, sz, o.f || 'semi') + (o.pad || 30));
    const xx = o.align === 'r' ? x - w : o.align === 'c' ? x - w / 2 : x;
    L.add({ k: 'rect', name, x: xx, y, w, h, r: h / 2, fill: o.fill || C.cyl, line: o.line, t, f: o.f || 'semi', sz, c: o.c || C.cyt, align: 'c', va: 'm', ls: o.ls, inset: o.inset });
    return { name, x: xx, w, h };
  };
  // visible placeholder for a value Sai must fill: amber, dashed outline
  L.ph = (name, t, x, y, o = {}) => L.chip(name, t, x, y, Object.assign({ fill: L.dark ? '3A2E10' : C.amberL, c: L.dark ? 'F5C451' : '8A5A00', line: { c: C.amber, w: 1.5, dash: 'dash' }, f: 'semi' }, o));
  // regular polygon / wedge helpers return path strings in local coordinates
  L.poly = (pts) => `M${pts.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' L')} Z`;
  // round icon badge
  L.badge = (name, ic, x, y, d, style = 'tint') => {
    const S = {
      tint: { fill: C.cyl, ic: C.cyd }, solid: { fill: CYG, ic: C.white }, grey: { fill: C.greyL, ic: C.mute },
      ring: { fill: C.white, ic: C.cyd, line: { c: C.cy, w: 3 } }, dark: { fill: C.dsurf, ic: C.sky }, green: { fill: C.greenL, ic: C.green },
      amber: { fill: C.amberL, ic: C.amber }, coral: { fill: C.coralL, ic: C.coral }, ink: { fill: INKG, ic: C.white },
    }[style];
    L.add({ k: 'oval', name, x, y, w: d, h: d, fill: S.fill, line: S.line, sh: style === 'ring' ? 'soft' : style === 'solid' ? 'glow' : undefined });
    const s = Math.round(d * 0.48);
    L.add({ k: 'icon', name: name + '_i', x: x + (d - s) / 2, y: y + (d - s) / 2, s, icon: ic, c: S.ic, sw: 2 });
    return [name, name + '_i'];
  };
  L.fxAll = (names, f, delay, dur, o) => names.forEach((n) => L.fx(n, f, delay, dur, o));
  // arrowhead triangle at (x,y) pointing in direction (deg; 0 = right)
  L.head = (name, x, y, deg, s, fill) => {
    const a = (deg * Math.PI) / 180, p = (dx, dy) => [x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a)];
    const pts = [p(s * 0.55, 0), p(-s * 0.45, -s * 0.5), p(-s * 0.45, s * 0.5)];
    const minx = Math.min(...pts.map((q) => q[0])) - 1, miny = Math.min(...pts.map((q) => q[1])) - 1;
    const maxx = Math.max(...pts.map((q) => q[0])) + 1, maxy = Math.max(...pts.map((q) => q[1])) + 1;
    const d = `M${pts.map((q) => `${(q[0] - minx).toFixed(1)} ${(q[1] - miny).toFixed(1)}`).join(' L')} Z`;
    L.add({ k: 'path', name, x: minx, y: miny, w: maxx - minx, h: maxy - miny, geom: 'custom', vb: [maxx - minx, maxy - miny], paths: [{ d }], fill, line: null });
    return name;
  };

  // ---------- odometer number ----------
  // digits roll up into place; masks in the background colour hide the rest of each strip.
  // o.bands: [[y0, y1, colour]] mask colours above/below (default: slide background); o.c text colour
  // Call it BEFORE adding anything else that sits in the same columns, so later elements draw over the masks.
  L.odo = (id, str, x, y, sz, o = {}) => {
    const Lh = Math.round(sz * 1.22), dw = sz * 0.6;
    const widths = { '.': 0.3, ',': 0.3, '%': 0.86, '–': 0.62, '-': 0.42, '+': 0.62, '₹': 0.64, ' ': 0.26, L: 0.58 };
    let cx = x, j = 0;
    const strips = [], statics = [];
    for (const ch of str) {
      if (/[0-9]/.test(ch)) { strips.push([ch, cx, j++]); cx += dw; }
      else { const w = (widths[ch] || 0.6) * sz; statics.push([ch, cx, w]); cx += w; }
    }
    const W = cx - x, col = o.c || L.ink(), bgc = L.bg();
    const top = o.top || [[-10, y, bgc]], bot = o.bot || [[y + Lh, 1100, bgc]];
    // strips first, then masks (so masks sit above the strips)
    strips.forEach(([ch, sx, k]) => {
      const d = Number(ch), cyc = Math.min(1, k), kk = d + 10 * cyc;
      const lines = Array.from({ length: kk + 1 }, (_, i) => String(i % 10)).join('\n');
      L.add({ k: 'text', name: `${id}_d${k}`, x: sx, y: y - kk * Lh, w: dw, h: (kk + 1) * Lh, t: lines, f: 'disp', sz, lhPx: Lh, align: 'c', c: col, odo: { L: Lh, k: kk } });
      L.fx(`${id}_d${k}`, 'odo', (o.d || 0) + k * 90, (o.dur || 1500) + k * 120, { dy: kk * Lh });
    });
    top.forEach(([a, b, c], i) => L.add({ k: 'rect', name: `${id}_mt${i}`, x: x - 30, y: a, w: W + 60, h: b - a, fill: c }));
    bot.forEach(([a, b, c], i) => L.add({ k: 'rect', name: `${id}_mb${i}`, x: x - 30, y: a, w: W + 60, h: b - a, fill: c }));
    statics.forEach(([ch, sx, w], i) => {
      L.add({ k: 'text', name: `${id}_s${i}`, x: sx, y, w, h: Lh, t: ch, f: 'disp', sz: ch === '%' || ch === 'L' ? sz * (o.unitK || 1) : sz, lhPx: Lh, align: 'c', c: o.unitC || col });
      L.fx(`${id}_s${i}`, 'fade', (o.d || 0) + 200, 500);
    });
    return { W, L: Lh };
  };

  // ---------- phone ----------
  L.phone = (x, y, screen, o = {}) => {
    const k = o.k || 1, p = o.p || 'ph';
    L.add({ k: 'rect', name: p + '_body', x, y, w: 414 * k, h: 868 * k, r: 66 * k, fill: INKG, line: { c: '33465A', w: 1.5 }, sh: 'phone' });
    const sx = x + 12 * k, sy = y + 12 * k, sw = 390 * k, sh = 844 * k;
    L.add({ k: 'rect', name: p + '_bg', x: sx, y: sy, w: sw, h: sh, r: 54 * k, fill: C.white });
    let scr = null;
    if (screen && screen.clip) {
      const m = CM[screen.clip];
      scr = 'vid_' + screen.clip;
      L.add({ k: 'video', name: scr, x: sx, y: sy, w: sw, h: sh, geom: 'roundRect', r: 54 * k, mp4: path.join(clipsDir, m.mp4), poster: path.join(clipsDir, screen.clip, 'poster.png'), dur: m.dur, clip: screen.clip, alt: screen.alt || '' });
    }
    L.add({ k: 'rect', name: p + '_isl', x: x + ((414 - 118) / 2) * k, y: y + 24 * k, w: 118 * k, h: 34 * k, r: 17 * k, fill: '05080C' });
    return { names: [p + '_body', p + '_bg', ...(scr ? [scr] : []), p + '_isl'], sx, sy, sw, sh, scr };
  };
  L.video = (name, clip, x, y, w, h, alt) => {
    const m = CM[clip];
    L.add({ k: 'video', name, x, y, w, h, mp4: path.join(clipsDir, m.mp4), poster: path.join(clipsDir, clip, 'poster.png'), dur: m.dur, clip, alt });
    return name;
  };
  // speaker notes: planned time, word-for-word script, the transition into the next slide
  L.notes = (time, script, next) => `TIME ${time}\n\n${script}${next ? `\n\nNEXT: ${next}` : ''}`;
  return L;
}
module.exports = { create, C, CYG, INKG };
