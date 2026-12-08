// HANGOUT · M.Tech Stage 1 deck (v3). Design system = the hangout pitch deck, unchanged:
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
const N = 55;

// NEW: section tracker (Part C, rule 5)
const SECTIONS = [
  [1, 3, 'Opening'], [4, 10, 'Problem'], [11, 19, 'Design thinking'], [20, 24, 'Market'], [25, 27, 'Value proposition'],
  [28, 31, 'Hypotheses'], [32, 40, 'Strategy'], [41, 43, 'Financials'], [44, 54, 'Proof of concept'], [55, 55, 'Closing'],
];
const sectionOf = (i) => (SECTIONS.find(([a, b]) => i >= a && i <= b) || [0, 0, ''])[2];

// NEW: QR targets (Part G). null = placeholder square "QR: link to come".
const QR_URLS = { demo: null, venues: null };
const QR_CAPTION = { demo: 'Watch the app demo', venues: 'Meet the venues' };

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
    const pg = String(SI).padStart(2, '0'), tot = ` / ${N}`;
    add({ k: 'text', name: '!!pgn', x: 1440, y: 60, w: 160, h: 32, t: [{ t: pg, c: C.ink }, { t: tot, c: C.faint }], f: 'semi', sz: 19, align: 'r', va: 'm' });
    // NEW: section name beside the counter, same size and weight, separated by a hairline
    const pw = tw(pg + tot, 19, 'semi');
    const divX = Math.round(1600 - pw - 18);
    add({ k: 'rect', name: '!!secdiv', x: divX, y: 66, w: 2, h: 20, r: 1, fill: C.line });
    add({ k: 'text', name: '!!sec', x: divX - 18 - 420, y: 60, w: 420, h: 32, t: sectionOf(SI), f: 'semi', sz: 19, c: C.mute, align: 'r', va: 'm' });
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
  // NEW: QR code (Part G). Small = 160 px in the bottom-right corner; large >= 300 px.
  L.qr = (kind, o = {}) => {
    const big = o.size === 'large';
    const s = o.s || (big ? 320 : 160);
    const x = o.x !== undefined ? o.x : 1640, y = o.y !== undefined ? o.y : 796;
    const id = `qr_${kind}`, url = QR_URLS[kind];
    add({ k: 'rect', name: id, x, y, w: s, h: s, r: big ? 24 : 16, fill: C.white, line: url ? { c: C.line, w: 2 } : { c: C.faint, w: 2, dash: 'dash' } });
    if (url) {
      const QR = require('qrcode');
      const q = QR.create(url, { errorCorrectionLevel: 'M' });
      const n = q.modules.size, pad = 4, cells = n + 2 * pad;
      let d = '';
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.modules.get(r, c)) d += `M${c + pad} ${r + pad}h1v1h-1Z`;
      add({ k: 'path', name: id + '_code', x: x + 6, y: y + 6, w: s - 12, h: s - 12, geom: 'custom', vb: [cells, cells], paths: [{ d }], fill: C.ink, line: null });
    } else {
      const is = big ? 72 : 40;
      add({ k: 'icon', name: id + '_i', x: x + (s - is) / 2, y: y + s / 2 - is + (big ? -6 : 0), s: is, icon: 'qr-code', c: C.faint, sw: 1.8 });
      L.text(id + '_ph', 'QR: link to come', x, y + s / 2 + (big ? 14 : 6), s, 28, { f: 'semi', sz: big ? 19 : 15, c: C.mute, align: 'c', va: 'm', lh: 1.1 });
    }
    L.text(id + '_cap', QR_CAPTION[kind], x - 20, y + s + 10, s + 40, 28, { f: 'semi', sz: big ? 22 : 17, c: C.ink, align: 'c', va: 'm', lh: 1.1 });
    const t0 = o.d !== undefined ? o.d : 1200;
    [id, id + '_code', id + '_i', id + '_ph', id + '_cap'].forEach((nm) => { if (L.S.els.find((e) => e.name === nm)) fx(nm, 'fade', t0, 600); });
    return { x, y, s };
  };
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
  // speaker notes: what to say, then Covers and Sample values (Part I)
  L.notes = (say, covers, samples) => `${say.trim()}\n\nCovers: ${covers}${samples && samples.length ? `\n\nSample values on this slide: ${samples.join('; ')}.` : ''}`;
  return L;
}

module.exports = { create, C, CYG, INKG, N, tw, sectionOf };
