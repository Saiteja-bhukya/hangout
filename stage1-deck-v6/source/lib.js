// HANGOUT · M.Tech Stage 1 deck (v6, 58 slides). Design system = the hangout pitch deck, unchanged:
// white + cyan, Inter / Inter Display, the "hangout." wordmark, page counter with progress rail.
// Helpers below are copied from pitch-deck/source/deck.js; additions are marked NEW.
'use strict';
const fs = require('fs'), path = require('path');
const opentype = require('opentype.js');
const { Deck } = require('./pptx');
// Inter for text measuring: the system copy if installed, else the deck's own fonts/ folder.
const fontFile = (f) => ['/usr/share/fonts/opentype/inter', path.join(__dirname, '..', 'fonts')].map((d) => path.join(d, f)).find((p) => fs.existsSync(p));

const C = {
  ink: '0B1A2B', body: '4A5B6E', mute: '8494A7', faint: 'B6C2CE', line: 'E4EBF2', surf: 'F4F8FB',
  cy: '00B4E6', cyd: '0089C2', cyt: '0079AD', cyl: 'E6F8FD', cyl2: 'C9EFFB', sky: '7FDBF5', deep: '0B5FA5',
  grey: 'C3CDD7', grey2: 'DDE4EB', coral: 'EE6B67', white: 'FFFFFF',
};
const CYG = { lin: 45, stops: [[0, '22CBF2'], [1, '0090D4']] };
const INKG = { lin: 90, stops: [[0, '1E2C3B'], [1, '0B1A2B']] };
const N = 58;

// exact text widths from the font files (used for layout and the fit report)
const FONT_FILES = {
  disp: fontFile('InterDisplay-Bold.otf'), bold: fontFile('Inter-Bold.otf'),
  semi: fontFile('Inter-SemiBold.otf'), body: fontFile('Inter-Regular.otf'),
};
const FC = {};
const font = (f) => {
  if (!FC[f]) { const b = fs.readFileSync(FONT_FILES[f] || FONT_FILES.body); FC[f] = opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); }
  return FC[f];
};
function tw(str, sz, f = 'body', ls = 0) {
  const fo = font(f), k = sz / fo.unitsPerEm;
  let w = 0, prev = null;
  for (const ch of String(str)) {
    const g = fo.charToGlyph(ch);
    w += (g.advanceWidth || 0) * k;
    if (prev) { try { w += fo.getKerningValue(prev, g) * k; } catch (e) { /* no kerning */ } }
    prev = g;
  }
  return w + ls * sz * [...String(str)].length;
}

function create(clipsDir) {
  const CM = JSON.parse(fs.readFileSync(path.join(clipsDir, 'clips.json'), 'utf8'));
  const deck = new Deck();
  const L = { C, CYG, INKG, N, CM, deck, S: null, SI: 0, tw, warn: [], clipsDir };

  L.slide = (opts) => { L.SI++; L.S = deck.slide(Object.assign({ transition: { type: 'morph', dur: 900 } }, opts)); return L.S; };
  const add = L.add = (o) => L.S.add(o);
  const fx = L.fx = (name, f, delay, dur, o) => L.S.anim(name, f, delay, dur, o);

  L.chrome = () => {
    const SI = L.SI;
    add({ k: 'text', name: '!!logo', x: 120, y: 50, w: 300, h: 52, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 36, ls: -0.02, c: C.ink, va: 'm' });
    add({ k: 'rect', name: '!!rail0', x: 1620, y: 74, w: 180, h: 4, r: 2, fill: C.line });
    add({ k: 'rect', name: '!!rail1', x: 1620, y: 74, w: Math.max(6, 180 * (SI - 1) / (N - 1)), h: 4, r: 2, fill: C.cy });
    add({ k: 'text', name: '!!pgn', x: 1440, y: 60, w: 160, h: 32, t: [{ t: String(SI).padStart(2, '0'), c: C.ink }, { t: ` / ${N}`, c: C.faint }], f: 'semi', sz: 19, align: 'r', va: 'm' });
  };
  L.eyebrow = (text, color = C.cyt, x = 122, y = 172, d = 0) => {
    add({ k: 'text', name: 'eyebrow', x, y, w: 1100, h: 32, t: text, f: 'bold', sz: 19, ls: 0.14, c: color, va: 'm' });
    fx('eyebrow', 'fade', d, 500);
  };
  L.title = (lines, o = {}) => {
    const sz = o.sz || 72, w = o.w || 1140;
    lines.forEach((ln) => { const lw = tw(ln, sz, 'disp', -0.025); if (lw > w - 8) L.warn.push(`slide ${L.SI}: title line too wide (${Math.round(lw)} > ${w}): ${ln}`); });
    if (lines.length > (o.maxLines || 2)) L.warn.push(`slide ${L.SI}: title has ${lines.length} lines`);
    add({ k: 'text', name: 'title', x: o.x || 118, y: o.y || 210, w, h: o.h || Math.ceil(sz * 1.12 * (lines.length || 1)) + 12, t: o.runs || lines.join('\n'), f: 'disp', sz, ls: -0.025, lh: 1.08, c: C.ink });
    fx('title', 'rise', o.d !== undefined ? o.d : 80, 800, { dy: 40 });
  };
  L.text = (name, t, x, y, w, h, o = {}) => { add(Object.assign({ k: 'text', name, x, y, w, h, t, f: 'body', sz: 24, lh: 1.42, c: C.body }, o)); return name; };
  L.badge = (name, icon, x, y, d, style = 'tint') => {
    const st = {
      tint: { fill: C.cyl, ic: C.cyd }, grey: { fill: 'EEF2F6', ic: C.mute }, solid: { fill: CYG, ic: C.white },
      ring: { fill: C.white, ic: C.cyd, line: { c: C.cy, w: 3 } }, off: { fill: C.white, ic: C.faint, line: { c: C.line, w: 2.5 } },
      done: { fill: C.cyl, ic: C.cyd, line: { c: C.cyl2, w: 2 } },
      // NEW (venue side, agreed): deep-blue tints of the same badge shapes
      deep: { fill: C.deep, ic: C.white }, deept: { fill: C.surf, ic: C.deep, line: { c: C.line, w: 2 } },
    }[style];
    add({ k: 'oval', name, x, y, w: d, h: d, fill: st.fill, line: st.line, sh: style === 'ring' ? 'soft' : undefined });
    const s = Math.round(d * 0.46);
    add({ k: 'icon', name: name + '_i', x: x + (d - s) / 2, y: y + (d - s) / 2, s, icon, c: st.ic, sw: 2 });
    return [name, name + '_i'];
  };
  L.phone = (x, y, screen, o = {}) => {
    const k = o.k || 1, p = o.p || '!!ph';
    add({ k: 'rect', name: p + '_body', x, y, w: 414 * k, h: 868 * k, r: 66 * k, fill: INKG, line: { c: '33465A', w: 1.5 }, sh: 'phone' });
    const sx = x + 12 * k, sy = y + 12 * k, sw = 390 * k, sh = 844 * k;
    add({ k: 'rect', name: p + '_bg', x: sx, y: sy, w: sw, h: sh, r: 54 * k, fill: C.white });
    let scr;
    if (screen.clip) {
      const m = CM[screen.clip];
      scr = add({ k: 'video', name: 'vid_' + screen.clip, x: sx, y: sy, w: sw, h: sh, geom: 'roundRect', r: 54 * k, adj: undefined, mp4: path.join(clipsDir, m.mp4), poster: path.join(clipsDir, screen.clip, 'poster.png'), dur: m.dur, clip: screen.clip, alt: screen.alt || '' });
    } else if (screen.src) {
      scr = add({ k: 'pic', name: p + '_scr', x: sx, y: sy, w: sw, h: sh, r: 54 * k, src: screen.src, alt: screen.alt || '' });
    } else {
      // NEW: empty frame until the wireframe exports arrive (Part B)
      scr = p + '_scr';
      add({ k: 'text', name: scr, x: sx, y: sy + sh / 2 - 30, w: sw, h: 60, t: '[screen to come]', f: 'semi', sz: 20 * Math.max(1, k), c: C.faint, align: 'c', va: 'm' });
    }
    add({ k: 'rect', name: p + '_isl', x: x + (414 - 118) / 2 * k, y: y + 24 * k, w: 118 * k, h: 34 * k, r: 17 * k, fill: '05080C' });
    return { body: p + '_body', bg: p + '_bg', scr, isl: p + '_isl' };
  };
  L.phoneIn = (ph, d, dy = 70) => { [ph.body, ph.bg, ph.scr, ph.isl].forEach((n) => fx(n, 'rise', d, 1000, { dy })); };
  // odometer (reference): call FIRST on a slide, never two in one column; white masks hide the strips
  L.odometer = (id, digits, x, y, sz, o = {}) => {
    const Lh = Math.round(sz * 1.22), colW = Math.round(sz * (o.colK || 0.6)), n = digits.length;
    const W = colW * n;
    add({ k: 'rect', name: `${id}_mt`, x: x - 40, y: -10, w: W + 80, h: y + 10, fill: C.white });
    add({ k: 'rect', name: `${id}_mb`, x: x - 40, y: y + Lh, w: W + 80, h: 1100 - (y + Lh), fill: C.white });
    const strips = [];
    [...digits].forEach((ch, j) => {
      const d = Number(ch), cyc = Math.min(2, j), kk = d + 10 * cyc;
      const lines = Array.from({ length: kk + 1 }, (_, i) => String(i % 10)).join('\n');
      const nm = `${id}_d${j}`;
      L.S.els.splice(L.S.els.findIndex((e) => e.name === `${id}_mt`), 0, { k: 'text', name: nm, x: x + j * colW, y: y - kk * Lh, w: colW, h: (kk + 1) * Lh, t: lines, f: 'disp', sz, lhPx: Lh, align: 'c', c: o.c || C.ink, odo: { L: Lh, k: kk } });
      strips.push([nm, kk * Lh]);
    });
    strips.forEach(([nm, dy], j) => fx(nm, 'odo', (o.d || 0) + j * 90, (o.dur || 1700) + j * 120, { dy }));
    return { W, L: Lh };
  };
  L.stepper = (active) => {
    const icons = ['compass', 'activity', 'route', 'users', 'qr-code', 'trophy'];
    const x0 = 140, gap = 92, cy = 992;
    add({ k: 'rect', name: '!!rail_b', x: x0 + 22, y: cy - 1.5, w: gap * 5, h: 3, r: 1.5, fill: C.line });
    add({ k: 'rect', name: '!!rail_p', x: x0 + 22, y: cy - 1.5, w: Math.max(1, gap * active), h: 3, r: 1.5, fill: C.cy });
    icons.forEach((ic, i) => {
      const style = i === active ? 'solid' : i < active ? 'done' : 'off';
      const d = i === active ? 52 : 44;
      const st = { solid: { fill: CYG, c: C.white }, done: { fill: C.cyl, c: C.cyd, line: { c: C.cyl2, w: 2 } }, off: { fill: C.white, c: C.faint, line: { c: C.line, w: 2.5 } } }[style];
      add({ k: 'oval', name: `!!node${i}`, x: x0 + i * gap + 22 - d / 2, y: cy - d / 2, w: d, h: d, fill: st.fill, line: st.line, sh: i === active ? 'glow' : undefined });
      const s = Math.round(d * 0.46);
      add({ k: 'icon', name: `!!nic${i}`, x: x0 + i * gap + 22 - s / 2, y: cy - s / 2, s, icon: ic, c: st.c, sw: 2.2 });
    });
    const labels = ['Discover', 'Check live', 'Plan', 'Decide together', 'Book & check in', 'Earn & relive'];
    add({ k: 'text', name: 'steplbl', x: x0 + 5 * gap + 70, y: cy - 18, w: 420, h: 36, t: [{ t: `Step ${active + 1} of 6 · `, c: C.mute }, { t: labels[active], c: C.ink }], f: 'semi', sz: 20, va: 'm' });
    fx('steplbl', 'fade', 600, 500);
  };

  // NEW: small label in the reference's eyebrow style (bold, tracked caps), used inside content areas
  L.label = (name, t, x, y, w, o = {}) => L.text(name, t, x, y, w, 28, Object.assign({ f: 'bold', sz: 17, ls: 0.14, c: C.mute, va: 'm', lh: 1.1 }, o));
  // NEW: tiny "sample" tag (Part D, rule 12)
  L.sample = (name, x, y, d = 0) => {
    add({ k: 'rect', name, x, y, w: 78, h: 26, r: 13, fill: C.white, line: { c: C.faint, w: 1.5, dash: 'dash' }, t: 'sample', f: 'semi', sz: 15, c: C.mute, align: 'c', va: 'm' });
    fx(name, 'fade', d, 400);
    return name;
  };
  // NEW: source line in the reference chart-note style
  L.source = (name, t, x, y, w, d = 0, o = {}) => { L.text(name, t, x, y, w, 28, Object.assign({ sz: 17, c: C.mute, lh: 1.3 }, o)); fx(name, 'fade', d, 500); return name; };
  // NEW: photo placeholder (slide 4 meetup photo)
  L.photo = (name, x, y, w, h, caption, d = 0) => {
    add({ k: 'rect', name, x, y, w, h, r: 28, fill: C.surf, line: { c: C.faint, w: 2, dash: 'dash' } });
    add({ k: 'icon', name: name + '_i', x: x + w / 2 - 30, y: y + h / 2 - 52, s: 60, icon: 'image', c: C.faint, sw: 1.6 });
    L.text(name + '_c', caption, x + 30, y + h / 2 + 22, w - 60, 32, { f: 'semi', sz: 19, c: C.mute, align: 'c', va: 'm' });
    [name, name + '_i', name + '_c'].forEach((n) => fx(n, 'fade', d, 700));
  };
  L.video = (name, clip, x, y, w, h, alt) => {
    const m = CM[clip];
    if (!m) throw new Error('missing clip ' + clip);
    return add({ k: 'video', name, x, y, w, h, mp4: path.join(clipsDir, m.mp4), poster: path.join(clipsDir, clip, 'poster.png'), dur: m.dur, clip, alt });
  };
  // speaker notes: what to say, then Covers and Sample values (Part 6)
  L.notes = (say, covers, samples) => `${say.trim()}\n\nCovers: ${covers}${samples && samples.length ? `\n\nSample values: ${samples.join('; ')}.` : ''}`;
  // NEW: phone caption (Part 4, rule 2)
  L.phoneCap = (name, x, y, w, d) => { L.text(name, 'Illustrative app design · sample data', x, y, w, 28, { sz: 17, c: C.mute, align: 'c', va: 'm', lh: 1.2 }); fx(name, 'fade', d, 500); return name; };
  // NEW: kinetic counter in the reference odometer style. Digits roll up on strips; other characters stay still.
  // Strips and their masks live only while rolling: the masks sit at the bottom of the stack (with the panel
  // behind the number, if any), appear when the roll starts and leave when it ends, when static digits take over.
  //   L.counter(id, '₹5,090', x, y, sz, { d, dur, stagger, c, align: 'l'|'c'|'r', panel: name, bg, order: 'ltr'|'rtl' })
  L.counter = (id, str, x, y, sz, o = {}) => {
    const f = 'disp', ls = o.ls !== undefined ? o.ls : -0.02, Lh = Math.round(sz * 1.22), col = o.c || C.ink;
    const chars = [...String(str)];
    const adv = (ch) => tw(ch, sz, f) + ls * sz;
    const W = chars.reduce((a, ch) => a + adv(ch), 0);
    let cx = o.align === 'c' ? x - W / 2 : o.align === 'r' ? x - W : x;
    const x0 = cx;
    const d0 = o.d || 0, dur = o.dur || 1500, stg = o.stagger !== undefined ? o.stagger : 90;
    const digits = chars.map((ch, i) => (/\d/.test(ch) ? i : -1)).filter((i) => i >= 0);
    const els = L.S.els;
    // where the strips go: just above the panel (moved to the bottom) or at the very bottom
    let at = 0;
    if (o.panel) {
      const pi = els.findIndex((e) => e.name === o.panel);
      const [pe] = els.splice(pi, 1);
      els.splice(0, 0, pe);
      at = 1;
    }
    const ins = [], timing = [];
    let maxK = 0, endAll = 0;
    chars.forEach((ch, i) => {
      const w = adv(ch), xx = cx;
      cx += w;
      if (!/\d/.test(ch)) {
        add({ k: 'text', name: `${id}_s${i}`, x: xx - 2, y, w: w + 4, h: Lh, t: ch, f, sz, ls, lhPx: Lh, align: 'c', c: col, cnt: id, val: i === 0 ? str : undefined });
        fx(`${id}_s${i}`, 'fade', d0, 400);
        return;
      }
      const j = digits.indexOf(i), rank = o.order === 'rtl' ? digits.length - 1 - j : j;
      const dv = Number(ch), cyc = Math.min(2, rank), kk = dv + 10 * cyc;
      maxK = Math.max(maxK, kk);
      const lines = Array.from({ length: kk + 1 }, (_, q) => String(q % 10)).join('\n');
      const t0 = d0 + rank * stg, dd = dur + rank * 120;
      endAll = Math.max(endAll, t0 + dd);
      ins.push({ k: 'text', name: `${id}_d${i}`, x: xx - sz * 0.1, y: y - kk * Lh, w: w + sz * 0.2, h: (kk + 1) * Lh, t: lines, f, sz, ls, lhPx: Lh, align: 'c', c: col, odo: { L: Lh, k: kk } });
      timing.push([`${id}_d${i}`, t0, dd, kk * Lh]);
      add({ k: 'text', name: `${id}_f${i}`, x: xx - sz * 0.1, y, w: w + sz * 0.2, h: Lh, t: ch, f, sz, ls, lhPx: Lh, align: 'c', c: col, cnt: id, val: i === digits[0] && chars[0] === ch ? str : undefined });
      fx(`${id}_f${i}`, 'fade', t0 + dd, 1);
    });
    // masks: cover the strips' travel above and below the number band, in the panel colour where they overlap the panel
    const mx = x0 - sz * 0.25, mw = W + sz * 0.5, bg = o.bg || C.white;
    const top = Math.max(-10, y - maxK * Lh - 4), bot = Math.min(1100, y + (maxK + 1) * Lh + 4);
    const panel = o.panel ? els.find((e) => e.name === o.panel) : null;
    const masks = [];
    const mrect = (nm, yy, hh, fill) => { if (hh > 0) masks.push({ k: 'rect', name: nm, x: mx, y: yy, w: mw, h: hh, fill }); };
    if (panel) {
      mrect(`${id}_mtw`, top, panel.y - top, C.white);
      mrect(`${id}_mt`, Math.max(top, panel.y), y - Math.max(top, panel.y), bg);
      mrect(`${id}_mb`, y + Lh, Math.min(bot, panel.y + panel.h) - (y + Lh), bg);
      mrect(`${id}_mbw`, panel.y + panel.h, bot - (panel.y + panel.h), C.white);
    } else {
      mrect(`${id}_mt`, top, y - top, bg);
      mrect(`${id}_mb`, y + Lh, bot - (y + Lh), bg);
    }
    els.splice(at, 0, ...ins, ...masks);
    timing.forEach(([nm, t0, dd, dy]) => { fx(nm, 'odo', t0, dd, { dy }); fx(nm, 'out', t0 + dd, 1); });
    masks.forEach((m) => { fx(m.name, 'fade', d0, 1); fx(m.name, 'out', endAll, 1); });
    return { W, L: Lh, x0, end: endAll };
  };
  return L;
}

module.exports = { create, C, CYG, INKG, N, tw };
