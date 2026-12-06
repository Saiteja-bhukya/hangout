// hangout pitch deck — white + cyan, 1920x1080 design space.
// One spec drives the PowerPoint build, the 4K preview video and the Figma design file.
//   node deck.js <out.pptx> <clipsDir>
'use strict';
const fs = require('fs'), path = require('path');
const { Deck, write } = require('./pptx');

const OUT = process.argv[2] || 'hangout.pptx';
const CLIPS = process.argv[3] || path.join(__dirname, 'out_clips');
const CM = JSON.parse(fs.readFileSync(path.join(CLIPS, 'clips.json'), 'utf8'));
const OLD = JSON.parse(fs.readFileSync(path.join(__dirname, 'speaker_notes.json'), 'utf8'));

const C = {
  ink: '0B1A2B', body: '4A5B6E', mute: '8494A7', faint: 'B6C2CE', line: 'E4EBF2', surf: 'F4F8FB',
  cy: '00B4E6', cyd: '0089C2', cyt: '0079AD', cyl: 'E6F8FD', cyl2: 'C9EFFB', sky: '7FDBF5', deep: '0B5FA5',
  grey: 'C3CDD7', grey2: 'DDE4EB', coral: 'EE6B67', white: 'FFFFFF',
};
const CYG = { lin: 45, stops: [[0, '22CBF2'], [1, '0090D4']] };          // cyan gradient (PPT angle: 45 = to bottom-right)
const INKG = { lin: 90, stops: [[0, '1E2C3B'], [1, '0B1A2B']] };
const N = 18;
const deck = new Deck();

// ---------- helpers ----------
let S, SI = 0; // current slide + index (1-based)
function slide(opts) { SI++; S = deck.slide(Object.assign({ transition: { type: 'morph', dur: 900 } }, opts)); return S; }
const add = (o) => S.add(o);
const fx = (name, f, delay, dur, o) => S.anim(name, f, delay, dur, o);

function chrome() {
  add({ k: 'text', name: '!!logo', x: 120, y: 50, w: 300, h: 52, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 36, ls: -0.02, c: C.ink, va: 'm' });
  add({ k: 'rect', name: '!!rail0', x: 1620, y: 74, w: 180, h: 4, r: 2, fill: C.line });
  add({ k: 'rect', name: '!!rail1', x: 1620, y: 74, w: Math.max(6, 180 * (SI - 1) / (N - 1)), h: 4, r: 2, fill: C.cy });
  add({ k: 'text', name: '!!pgn', x: 1440, y: 60, w: 160, h: 32, t: [{ t: String(SI).padStart(2, '0'), c: C.ink }, { t: ` / ${N}`, c: C.faint }], f: 'semi', sz: 19, align: 'r', va: 'm' });
}
function eyebrow(text, color = C.cyt, x = 122, y = 172, d = 0) {
  add({ k: 'text', name: 'eyebrow', x, y, w: 1100, h: 32, t: text, f: 'bold', sz: 19, ls: 0.14, c: color, va: 'm' });
  fx('eyebrow', 'fade', d, 500);
}
function title(lines, o = {}) {
  const sz = o.sz || 72;
  add({ k: 'text', name: 'title', x: o.x || 118, y: o.y || 210, w: o.w || 1140, h: o.h || Math.ceil(sz * 1.12 * (lines.length || 1)) + 12, t: o.runs || lines.join('\n'), f: 'disp', sz, ls: -0.025, lh: 1.08, c: C.ink });
  fx('title', 'rise', o.d !== undefined ? o.d : 80, 800, { dy: 40 });
}
function text(name, t, x, y, w, h, o = {}) {
  add(Object.assign({ k: 'text', name, x, y, w, h, t, f: 'body', sz: 24, lh: 1.42, c: C.body }, o));
  return name;
}
function badge(name, icon, x, y, d, style = 'tint') {
  const st = {
    tint: { fill: C.cyl, ic: C.cyd }, grey: { fill: 'EEF2F6', ic: C.mute }, solid: { fill: CYG, ic: C.white },
    ring: { fill: C.white, ic: C.cyd, line: { c: C.cy, w: 3 } }, off: { fill: C.white, ic: C.faint, line: { c: C.line, w: 2.5 } },
    done: { fill: C.cyl, ic: C.cyd, line: { c: C.cyl2, w: 2 } },
  }[style];
  add({ k: 'oval', name, x, y, w: d, h: d, fill: st.fill, line: st.line, sh: style === 'ring' ? 'soft' : undefined });
  const s = Math.round(d * 0.46);
  add({ k: 'icon', name: name + '_i', x: x + (d - s) / 2, y: y + (d - s) / 2, s, icon, c: st.ic, sw: 2 });
  return [name, name + '_i'];
}
function phone(x, y, screen, o = {}) {
  const k = o.k || 1, p = o.p || '!!ph';
  add({ k: 'rect', name: p + '_body', x, y, w: 414 * k, h: 868 * k, r: 66 * k, fill: INKG, line: { c: '33465A', w: 1.5 }, sh: 'phone' });
  const sx = x + 12 * k, sy = y + 12 * k, sw = 390 * k, sh = 844 * k;
  // white screen base: keeps screen crossfades bright instead of dipping to the dark body
  add({ k: 'rect', name: p + '_bg', x: sx, y: sy, w: sw, h: sh, r: 54 * k, fill: C.white });
  let scr;
  if (screen.clip) {
    const m = CM[screen.clip];
    scr = add({ k: 'video', name: 'vid_' + screen.clip, x: sx, y: sy, w: sw, h: sh, geom: 'roundRect', r: 54 * k, adj: undefined, mp4: path.join(CLIPS, m.mp4), poster: path.join(CLIPS, screen.clip, 'poster.png'), dur: m.dur, clip: screen.clip, alt: screen.alt || '' });
  } else {
    scr = add({ k: 'pic', name: p + '_scr', x: sx, y: sy, w: sw, h: sh, r: 54 * k, src: screen.src, alt: screen.alt || '' });
  }
  add({ k: 'rect', name: p + '_isl', x: x + (414 - 118) / 2 * k, y: y + 24 * k, w: 118 * k, h: 34 * k, r: 17 * k, fill: '05080C' });
  return { body: p + '_body', bg: p + '_bg', scr, isl: p + '_isl' };
}
function phoneIn(ph, d, dy = 70) { [ph.body, ph.bg, ph.scr, ph.isl].forEach((n) => fx(n, 'rise', d, 1000, { dy })); }
// odometer: digit strips that roll into place; white masks above/below hide the rest (white background only)
function odometer(id, digits, x, y, sz, o = {}) {
  const L = Math.round(sz * 1.22), colW = Math.round(sz * (o.colK || 0.6)), n = digits.length;
  const W = colW * n;
  add({ k: 'rect', name: `${id}_mt`, x: x - 40, y: -10, w: W + 80, h: y + 10, fill: C.white });
  add({ k: 'rect', name: `${id}_mb`, x: x - 40, y: y + L, w: W + 80, h: 1100 - (y + L), fill: C.white });
  const strips = [];
  [...digits].forEach((ch, j) => {
    const d = Number(ch), cyc = Math.min(2, j), kk = d + 10 * cyc;
    const lines = Array.from({ length: kk + 1 }, (_, i) => String(i % 10)).join('\n');
    const nm = `${id}_d${j}`;
    S.els.splice(S.els.findIndex((e) => e.name === `${id}_mt`), 0, { k: 'text', name: nm, x: x + j * colW, y: y - kk * L, w: colW, h: (kk + 1) * L, t: lines, f: 'disp', sz, lhPx: L, align: 'c', c: o.c || C.ink, odo: { L, k: kk } });
    strips.push([nm, kk * L]);
  });
  strips.forEach(([nm, dy], j) => fx(nm, 'odo', (o.d || 0) + j * 90, (o.dur || 1700) + j * 120, { dy }));
  return { W, L };
}
function stepper(active) {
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
}
const notes = (n) => (typeof n === 'number' ? OLD[n - 1] : n);

// =====================================================================
// 1 · COVER
slide({ transition: { type: 'fade', dur: 1000 }, hold: 6600, notes: notes(1) });
add({ k: 'video', name: 'vid_cover', x: 960, y: 0, w: 960, h: 1080, mp4: path.join(CLIPS, CM.cover.mp4), poster: path.join(CLIPS, 'cover', 'poster.png'), dur: CM.cover.dur, clip: 'cover', alt: 'A location pin drops on the city map, five friends converge on it and nine nearby activities light up around them.' });
add({ k: 'text', name: 'eyebrow', x: 126, y: 318, w: 700, h: 32, t: 'PITCH DECK · 2026', f: 'bold', sz: 19, ls: 0.14, c: C.cyt, va: 'm' });
add({ k: 'text', name: '!!logo', x: 112, y: 352, w: 860, h: 214, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 196, ls: -0.035, c: C.ink, va: 'm' });
text('tagline', 'Step out, together.', 124, 580, 820, 80, { f: 'semi', sz: 58, c: C.ink, ls: -0.02, lh: 1.1 });
text('sub', 'Discover, plan and book group outings in one app, and help venues fill every slot.', 126, 676, 660, 110, { sz: 28 });
fx('vid_cover', 'play', 0);
fx('eyebrow', 'fade', 250, 600);
fx('!!logo', 'rise', 300, 1000, { dy: 60 });
fx('tagline', 'rise', 700, 800);
fx('sub', 'rise', 860, 800);

// 2 · PROBLEM — friends
slide({ hold: 6400, notes: notes(2) });
chrome();
eyebrow('THE PROBLEM', C.mute);
title(['Going out with friends', 'takes too much planning']);
const ph2 = phone(1290, 106, { clip: 'chat', alt: 'A group chat floods with 147 unread messages about where to go, what it costs and who pays, until a friend leaves the group.' });
phoneIn(ph2, 200);
fx(ph2.scr, 'play', 900);
[['map-pinned', 'Scattered discovery', 'What’s open, what it costs and how far it is lives across maps, reels and phone calls.'],
 ['eye-off', 'Blind visits', 'Nobody knows how crowded a place is or how long the wait will be until they get there.'],
 ['messages-square', 'Group-chat gridlock', 'Date, venue and budget get debated for days, and one person ends up paying for everyone.']].forEach(([ic, h, d], i) => {
  const y = 450 + i * 168;
  const [b, bi] = badge(`p${i}`, ic, 120, y, 76, 'grey');
  text(`p${i}h`, h, 224, y + 2, 880, 40, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
  text(`p${i}d`, d, 224, y + 46, 860, 76, { sz: 24 });
  [b, bi].forEach((n) => fx(n, 'pop', 500 + i * 170, 500));
  fx(`p${i}h`, 'rise', 560 + i * 170, 700, { dy: 24 });
  fx(`p${i}d`, 'rise', 620 + i * 170, 700, { dy: 24 });
});

// 3 · PROBLEM — venues
slide({ hold: 5200, notes: 'Meanwhile, venues have the opposite problem from friends: weekday and off-peak slots sit empty while weekend evenings overflow and customers get turned away. Most run bookings, walk-ins and staff on phone calls, registers and chat groups, so they have no view of demand or of who comes back. The chart is illustrative, not venue data.' });
chrome();
eyebrow('MEANWHILE, FOR VENUES', C.mute);
title(['Weekdays sit empty.', 'Weekends overflow.']);
{
  const base = 870, full = 430, bw = 74, gap = 38, x0 = 1056;
  const days = [['Mon', 0.30], ['Tue', 0.26], ['Wed', 0.33], ['Thu', 0.40], ['Fri', 0.72], ['Sat', 1.18], ['Sun', 1.10]];
  add({ k: 'line', name: 'cap', x1: 1010, y1: base - full, x2: 1830, y2: base - full, c: C.body, w: 2, dash: 'dash' });
  text('capl', 'Capacity', 1012, base - full - 40, 200, 32, { f: 'semi', sz: 19, c: C.body });
  add({ k: 'line', name: 'axis', x1: 1010, y1: base, x2: 1830, y2: base, c: C.line, w: 2 });
  fx('axis', 'fade', 300, 500); fx('cap', 'wipe', 700, 900, { dir: 'left' }); fx('capl', 'fade', 1200, 500);
  days.forEach(([dname, v], i) => {
    const x = x0 + i * (bw + gap), h = Math.min(1, v) * full;
    add({ k: 'rect', name: `bar${i}`, x, y: base - h, w: bw, h, r: 10, fill: v >= 1 ? '9AA8B7' : v > 0.6 ? 'B6C2CE' : C.grey2 });
    fx(`bar${i}`, 'wipe', 450 + i * 90, 700, { dir: 'down' });
    if (v > 1) {
      const oh = (v - 1) * full;
      add({ k: 'rect', name: `ovf${i}`, x, y: base - full - oh - 6, w: bw, h: oh, r: 10, fill: C.coral });
      fx(`ovf${i}`, 'pop', 1450 + (i - 5) * 150, 500);
    }
    text(`day${i}`, dname, x - 10, base + 14, bw + 20, 32, { f: 'semi', sz: 20, c: C.mute, align: 'c' });
    fx(`day${i}`, 'fade', 450 + i * 90, 400);
  });
  text('ovl', 'Turned away', x0 + 5 * (bw + gap) - 30, base - full - 0.18 * full - 52, 220, 32, { f: 'semi', sz: 19, c: C.coral, align: 'c' });
  fx('ovl', 'fade', 1800, 500);
  add({ k: 'rect', name: 'wkband', x: x0 - 16, y: base - full + 40, w: 4 * (bw + gap) - gap + 32, h: full - 40, r: 18, fill: { c: C.surf } });
  S.els.splice(S.els.findIndex((e) => e.name === 'bar0'), 0, S.els.pop());
  text('wkl', 'Quiet weekday slots', x0 - 16, base - full + 56, 4 * (bw + gap) - gap + 32, 30, { f: 'semi', sz: 19, c: C.mute, align: 'c' });
  fx('wkband', 'fade', 1500, 600); fx('wkl', 'fade', 1600, 600);
  text('chartnote', 'Illustrative footfall at an activity venue across one week', 1010, base + 66, 820, 30, { sz: 18, c: C.mute });
  fx('chartnote', 'fade', 1900, 500);
}
[['calendar-x', 'Quiet weekday slots', 'Off-peak hours sit empty while weekend evenings overflow.'],
 ['notebook-pen', 'Run on calls and notebooks', 'Bookings, walk-ins and staff live in registers and chats, with no view of who comes back.']].forEach(([ic, h, d], i) => {
  const y = 470 + i * 190;
  const [b, bi] = badge(`v${i}`, ic, 120, y, 76, 'grey');
  text(`v${i}h`, h, 224, y + 2, 700, 40, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
  text(`v${i}d`, d, 224, y + 46, 660, 80, { sz: 24 });
  [b, bi].forEach((n) => fx(n, 'pop', 500 + i * 180, 500));
  fx(`v${i}h`, 'rise', 560 + i * 180, 700, { dy: 24 });
  fx(`v${i}d`, 'rise', 620 + i * 180, 700, { dy: 24 });
});

// 4 · SOLUTION
slide({ hold: 7000, notes: notes(3) });
add({ k: 'oval', name: 'glow', x: 840, y: 20, w: 1160, h: 1100, fill: { rad: true, stops: [[0, C.cy, 0.17], [0.38, C.cy, 0.07], [0.68, C.cy, 0], [1, C.cy, 0]] } });
fx('glow', 'fade', 200, 1400);
chrome();
eyebrow('THE SOLUTION');
title([], { runs: [{ t: 'Meet ' }, { t: 'hangout' }, { t: '.', c: C.cy }], sz: 92, h: 116 });
text('sub', 'One app to discover, plan, book and relive outings with friends, plus a partner app that runs the venue behind every booking.', 122, 346, 780, 130, { sz: 28 });
fx('sub', 'rise', 260, 800, { dy: 28 });
[['smartphone', 'Customer app', '67 screens across 10 flows, from discovery and group planning to booking, check-in and rewards.'],
 ['store', 'Partner app', '88 screens across 9 modules, from listings and slots to live status, promotions, payouts and staff.']].forEach(([ic, h, d], i) => {
  const y = 540 + i * 196;
  add({ k: 'rect', name: `card${i}`, x: 120, y, w: 780, h: 172, r: 26, fill: C.surf });
  badge(`cb${i}`, ic, 150, y + 30, 72, 'solid');
  text(`ch${i}`, h, 250, y + 28, 600, 40, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
  text(`cd${i}`, d, 250, y + 72, 620, 80, { sz: 22 });
  [`card${i}`, `cb${i}`, `cb${i}_i`, `ch${i}`, `cd${i}`].forEach((n) => fx(n, 'rise', 700 + i * 160, 800, { dy: 30 }));
});
const ph4b = phone(1452, 188, { src: path.join(CLIPS, 'partner', 'final.png'), alt: 'The partner app home: live status, today’s bookings, revenue and upcoming slots.' }, { k: 0.86, p: '!!ph2' });
const ph4 = phone(1018, 106, { clip: 'solve', alt: 'The chaotic group chat collapses into a single hangout plan card, then the hangout home screen builds around it.' });
phoneIn(ph4, 300, 90); phoneIn(ph4b, 520, 90);
fx(ph4.scr, 'play', 1100);

// 5 · HOW IT WORKS
slide({ hold: 5200, notes: notes(4) });
chrome();
eyebrow('HOW IT WORKS');
title(['One app for the whole outing']);
{
  const steps = [['compass', 'Discover', 'Nine activity types near you, on a list or a map'], ['activity', 'Check live', 'Crowd level and wait time before you leave'], ['route', 'Plan', 'Itineraries that fit your time and budget'],
    ['users', 'Decide together', 'Invite friends, vote and split the bill'], ['qr-code', 'Book & check in', 'Pick a slot, pay, scan a QR pass at the door'], ['trophy', 'Earn & relive', 'XP, badges and memories from every visit']];
  const x0 = 250, gap = 284, cy = 560, d = 112;
  add({ k: 'rect', name: '!!rail_b', x: x0, y: cy - 2, w: gap * 5, h: 4, r: 2, fill: C.line });
  add({ k: 'rect', name: '!!rail_p', x: x0, y: cy - 2, w: gap * 5, h: 4, r: 2, fill: C.cy });
  fx('!!rail_b', 'fade', 200, 500); fx('!!rail_p', 'wipe', 350, 1900, { dir: 'left' });
  steps.forEach(([ic, h, dsc], i) => {
    const cx = x0 + i * gap;
    add({ k: 'oval', name: `!!node${i}`, x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: C.white, line: { c: C.cy, w: 3 }, sh: 'soft' });
    add({ k: 'icon', name: `!!nic${i}`, x: cx - 25, y: cy - 25, s: 50, icon: ic, c: C.cyd, sw: 2 });
    text(`num${i}`, String(i + 1).padStart(2, '0'), cx - 60, cy - 112, 120, 30, { f: 'bold', sz: 19, ls: 0.12, c: C.cyt, align: 'c' });
    text(`sh${i}`, h, cx - 140, cy + 82, 280, 40, { f: 'semi', sz: 28, c: C.ink, align: 'c', lh: 1.2 });
    text(`sd${i}`, dsc, cx - 130, cy + 126, 260, 100, { sz: 21, align: 'c', lh: 1.4 });
    const t0 = 350 + i * 330;
    fx(`!!node${i}`, 'pop', t0, 550); fx(`!!nic${i}`, 'pop', t0 + 60, 550);
    fx(`num${i}`, 'fade', t0 + 100, 400);
    fx(`sh${i}`, 'rise', t0 + 120, 650, { dy: 20 }); fx(`sd${i}`, 'rise', t0 + 180, 650, { dy: 20 });
  });
}

// 6 · LIVE STATUS
const FEAT_PHONE = [1290, 106];
slide({ hold: 6600, notes: notes(5) });
chrome();
eyebrow('DISCOVER · LIVE STATUS');
title(['Know the crowd', 'before you leave']);
{
  const ph = phone(...FEAT_PHONE, { clip: 'live', alt: 'Venue page: a live crowd gauge swings to Moderate, the wait counts up to 5–10 minutes and an hourly chart shows 1–4 PM as the best time.' });
  phoneIn(ph, 150, 60); fx(ph.scr, 'play', 500);
  add({ k: 'text', name: 'big', x: 116, y: 388, w: 1000, h: 190, t: [{ t: '5–10', sz: 172 }, { t: ' min', sz: 58, f: 'semi', c: C.body }], f: 'disp', sz: 172, ls: -0.03, c: C.ink, va: 'b' });
  fx('big', 'scale', 300, 800, { from: 0.92 });
  text('bigc', 'estimated wait right now at Pitstop Go-Karting Arena', 124, 588, 900, 36, { sz: 24 });
  fx('bigc', 'fade', 600, 500);
  add({ k: 'oval', name: 'lvdot', x: 124, y: 656, w: 14, h: 14, fill: C.cy });
  fx('lvdot', 'pulse', 900, 700, { by: 1.6 });
  text('lvl', 'LIVE CROWD LEVEL', 150, 648, 400, 30, { f: 'bold', sz: 18, ls: 0.14, c: C.cyt });
  fx('lvl', 'fade', 700, 400);
  ['Quiet', 'Moderate', 'Busy', 'Peak'].forEach((l, i) => {
    const on = i === 1, x = 120 + i * 214;
    add({ k: 'rect', name: `cr${i}`, x, y: 690, w: 202, h: 60, r: 30, fill: on ? CYG : i === 0 ? C.cyl : C.surf, sh: on ? 'glow' : undefined, t: l, f: 'semi', sz: 22, c: on ? C.white : i === 0 ? C.cyt : C.mute, align: 'c', va: 'm' });
    fx(`cr${i}`, on ? 'pop' : 'rise', on ? 1150 : 700 + i * 90, on ? 550 : 600, { dy: 16 });
  });
  text('crc', 'Posted by the venue from the partner app and refreshed through the day', 124, 762, 900, 30, { sz: 19, c: C.mute });
  fx('crc', 'fade', 1200, 500);
  add({ k: 'rect', name: 'bt', x: 120, y: 812, w: 860, h: 110, r: 24, fill: C.cyl });
  badge('bti', 'clock-3', 144, 834, 66, 'ring');
  text('btt', 'Best time today: 1 PM – 4 PM', 232, 832, 720, 36, { f: 'semi', sz: 26, c: C.ink });
  text('btd', 'Waits under 5 minutes, plus off-peak rates that save 20%.', 232, 870, 720, 34, { sz: 21 });
  ['bt', 'bti', 'bti_i', 'btt', 'btd'].forEach((n) => fx(n, 'rise', 1400, 700, { dy: 24 }));
}
stepper(1);

// 7 · PLANNER
slide({ hold: 7000, notes: notes(6) });
chrome();
eyebrow('PLAN · OUTING PLANNER');
title(['Set your time and budget.', 'Get a ready-made plan.']);
{
  const ph = phone(...FEAT_PHONE, { clip: 'plan', alt: 'Planner: the user sets 3 hours, ₹800 and Kondapur; a route draws between Game Zone Arena and Striker’s Bowling Alley and the plan totals 2h 25m, ₹650 and 3.2 km.' });
  fx(ph.scr, 'play', 200);
  text('ys', 'YOU SET', 122, 410, 300, 30, { f: 'bold', sz: 18, ls: 0.14, c: C.mute });
  fx('ys', 'fade', 300, 400);
  let x = 120;
  [['clock-3', '3 hours', 196], ['wallet', '₹800 per person', 292], ['map-pin', 'Kondapur', 222]].forEach(([ic, l, w], i) => {
    add({ k: 'rect', name: `in${i}`, x, y: 448, w, h: 64, r: 32, fill: C.white, line: { c: C.line, w: 2 } });
    add({ k: 'icon', name: `in${i}_i`, x: x + 22, y: 467, s: 26, icon: ic, c: C.cyd, sw: 2.2 });
    text(`in${i}_t`, l, x + 58, 448, w - 70, 64, { f: 'semi', sz: 23, c: C.ink, va: 'm', lh: 1.1 });
    [`in${i}`, `in${i}_i`, `in${i}_t`].forEach((n) => fx(n, 'pop', 400 + i * 150, 500));
    x += w + 14;
  });
  add({ k: 'line', name: 'flow', x1: 152, y1: 520, x2: 152, y2: 590, c: C.cy, w: 3, dash: 'sysDot' });
  fx('flow', 'wipe', 900, 500, { dir: 'up' });
  text('hs', 'HANGOUT SUGGESTS', 178, 560, 400, 30, { f: 'bold', sz: 18, ls: 0.14, c: C.cyt });
  fx('hs', 'fade', 1000, 400);
  add({ k: 'rect', name: 'res', x: 120, y: 604, w: 900, h: 320, r: 28, fill: C.surf });
  add({ k: 'rect', name: 'bm', x: 150, y: 634, w: 236, h: 40, r: 20, fill: CYG, t: 'BEST MATCH · 98%', f: 'bold', sz: 16, ls: 0.1, c: C.white, align: 'c', va: 'm' });
  text('rt', 'Arcade thrill + bowling', 150, 686, 800, 46, { f: 'semi', sz: 34, c: C.ink, lh: 1.15 });
  ['res', 'bm', 'rt'].forEach((n) => fx(n, 'rise', 1150, 750, { dy: 30 }));
  [['2h 25m', 'of a 3-hour window'], ['₹650', 'per person, under budget'], ['3.2 km', 'total travel']].forEach(([v, l], i) => {
    const xx = 150 + i * 290;
    text(`sv${i}`, v, xx, 760, 280, 70, { f: 'disp', sz: 56, c: C.ink, ls: -0.02, lh: 1.1 });
    text(`sl${i}`, l, xx + 2, 836, 270, 64, { sz: 21, lh: 1.35 });
    fx(`sv${i}`, 'scale', 1450 + i * 160, 700, { from: 0.9 }); fx(`sl${i}`, 'fade', 1550 + i * 160, 500);
  });
}
stepper(2);

// 8 · TOGETHER
slide({ hold: 7200, notes: notes(7) });
chrome();
eyebrow('TOGETHER · GROUP ROOMS');
title(['Decide as a group,', 'without the group-chat chaos']);
{
  const ph = phone(...FEAT_PHONE, { clip: 'poll', alt: 'Group room: four friends vote, Go-karting wins with 3 of 4 votes, then ₹3,400 splits into ₹850 each and reminders go out on WhatsApp.' });
  fx(ph.scr, 'play', 200);
  [['users', 'Plan in a group room', 'Saturday Gang Outing: 4 friends, Sat 3:30 PM, up to ₹800 each'],
   ['vote', 'Vote on where to go', 'Go-karting wins with 3 of 4 votes, with no 147-message thread'],
   ['split', 'Split the bill', '₹3,400 split four ways is ₹850 each, with WhatsApp reminders to pay']].forEach(([ic, h, d], i) => {
    const y = 440 + i * 168;
    add({ k: 'rect', name: `t${i}`, x: 120, y, w: 960, h: 148, r: 26, fill: i === 1 ? C.cyl : C.surf });
    badge(`tb${i}`, ic, 150, y + 34, 80, i === 1 ? 'solid' : 'tint');
    text(`th${i}`, h, 262, y + 30, 780, 40, { f: 'semi', sz: 30, c: C.ink, lh: 1.2 });
    text(`td${i}`, d, 262, y + 76, 780, 40, { sz: 23 });
    [`t${i}`, `tb${i}`, `tb${i}_i`, `th${i}`, `td${i}`].forEach((n) => fx(n, 'rise', 400 + i * 220, 750, { dy: 30 }));
  });
}
stepper(3);

// 9 · REWARDS
slide({ hold: 7200, notes: notes(8) });
chrome();
eyebrow('CHECK IN · EARN');
title(['Rewards that', 'bring friends back']);
{
  const ph = phone(...FEAT_PHONE, { clip: 'rewards', alt: 'Check-in: a QR pass is scanned, +120 XP flies into the level bar (2,630 of 3,000) and a First Lap badge unlocks with confetti.' });
  fx(ph.scr, 'play', 200);
  add({ k: 'rect', name: 'xc', x: 120, y: 430, w: 960, h: 210, r: 28, fill: C.surf });
  add({ k: 'rect', name: 'lv', x: 150, y: 460, w: 92, h: 92, r: 24, fill: INKG, t: '04', f: 'disp', sz: 38, c: C.white, align: 'c', va: 'm' });
  text('lvc', 'LEVEL 04', 268, 462, 400, 28, { f: 'bold', sz: 17, ls: 0.14, c: C.mute });
  text('lvn', 'Speed Demon', 266, 490, 500, 52, { f: 'semi', sz: 38, c: C.ink, lh: 1.15 });
  add({ k: 'text', name: 'xpn', x: 640, y: 470, w: 410, h: 40, t: [{ t: '2,630', c: C.ink }, { t: ' / 3,000 XP', c: C.mute }], f: 'semi', sz: 24, align: 'r', va: 'm' });
  add({ k: 'rect', name: 'xpt', x: 150, y: 574, w: 900, h: 16, r: 8, fill: C.line });
  add({ k: 'rect', name: 'xpf', x: 150, y: 574, w: 900 * 2630 / 3000, h: 16, r: 8, fill: { lin: 0, stops: [[0, '22CBF2'], [1, '0090D4']] } });
  text('xpc', '370 XP to Level 05: Master Racer', 150, 600, 700, 30, { sz: 20, c: C.body });
  ['xc', 'lv', 'lvc', 'lvn', 'xpn', 'xpt'].forEach((n) => fx(n, 'rise', 300, 750, { dy: 30 }));
  fx('xpf', 'wipe', 900, 1300, { dir: 'left' }); fx('xpc', 'fade', 1300, 500);
  [['trophy', 'XP is status', 'Unlocks levels and perks. Never spent.'], ['wallet', 'Credits are cash', 'Wallet credits redeem against bookings.']].forEach(([ic, h, d], i) => {
    const x = 120 + i * 490;
    badge(`rb${i}`, ic, x, 680, 68, 'tint');
    text(`rh${i}`, h, x + 90, 682, 380, 40, { f: 'semi', sz: 28, c: C.ink, lh: 1.2 });
    text(`rd${i}`, d, x + 90, 724, 370, 64, { sz: 22 });
    [`rb${i}`, `rb${i}_i`, `rh${i}`, `rd${i}`].forEach((n) => fx(n, 'rise', 1100 + i * 180, 700, { dy: 24 }));
  });
  let x = 120;
  [['Missions', 152], ['Badges', 140], ['Referrals', 160], ['Leaderboard', 196]].forEach(([l, w], i) => {
    add({ k: 'rect', name: `rc${i}`, x, y: 838, w, h: 54, r: 27, fill: C.white, line: { c: C.line, w: 2 }, t: l, f: 'semi', sz: 21, c: C.body, align: 'c', va: 'm' });
    fx(`rc${i}`, 'pop', 1500 + i * 110, 480);
    x += w + 12;
  });
}
stepper(5);

// 10 · PARTNER APP
slide({ hold: 7000, notes: notes(9) });
chrome();
eyebrow('FOR VENUES');
title(['A partner app that', 'runs the whole venue']);
{
  const ph = phone(...FEAT_PHONE, { clip: 'partner', alt: 'Partner app: the venue switches live status from Moderate to Busy, a new booking arrives and today’s bookings and revenue tick up.' });
  fx(ph.scr, 'play', 300);
  [['tags', 'Listings & pricing', 'Activities, packages and combo deals'], ['calendar-clock', 'Slots & capacity', 'Weekly hours, peak pricing, blocked dates'],
   ['calendar-check', 'Bookings', 'Confirm, reschedule, cancel and refund'], ['scan-line', 'QR check-in', 'Scan passes, add walk-ins, track no-shows'],
   ['activity', 'Live status', 'Post the crowd level and wait customers see'], ['megaphone', 'Promotions', 'Off-peak deals, coupons and group offers'],
   ['chart-no-axes-combined', 'Analytics & payouts', 'Revenue, demand insights and settlements'], ['user-cog', 'Staff & roles', 'Invite staff, set permissions, plan shifts']].forEach(([ic, h, d], i) => {
    const c = i % 2, r = Math.floor(i / 2), x = 120 + c * 492, y = 420 + r * 138;
    add({ k: 'rect', name: `m${i}`, x, y, w: 472, h: 122, r: 22, fill: C.white, line: { c: C.line, w: 1.5 }, sh: 'soft' });
    badge(`mb${i}`, ic, x + 20, y + 24, 60, i === 4 ? 'solid' : 'tint');
    text(`mh${i}`, h, x + 98, y + 22, 360, 36, { f: 'semi', sz: 24, c: C.ink, lh: 1.2 });
    text(`md${i}`, d, x + 98, y + 60, 360, 56, { sz: 19, lh: 1.35 });
    [`m${i}`, `mb${i}`, `mb${i}_i`, `mh${i}`, `md${i}`].forEach((n) => fx(n, 'rise', 350 + i * 85, 650, { dy: 24 }));
  });
}

// 11 · FLYWHEEL
slide({ hold: 6400, notes: notes(10) });
chrome();
eyebrow('WHY IT COMPOUNDS');
title(['Every booking makes', 'the next plan better']);
{
  const cx = 1290, cy = 610, R = 250;
  add({ k: 'oval', name: 'ring', x: cx - R, y: cy - R, w: 2 * R, h: 2 * R, fill: null, line: { c: C.line, w: 3 } });
  fx('ring', 'fade', 200, 600);
  // four arrows as one path so the clockwise "wheel" reveal sweeps around the ring centre
  const P = (a, r = R) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  let d = '';
  const vb = [2 * R + 40, 2 * R + 40], ox = cx - R - 20, oy = cy - R - 20;
  const loc = ([x, y]) => `${(x - ox).toFixed(1)} ${(y - oy).toFixed(1)}`;
  for (const a of [-90, 0, 90, 180]) {
    const a0 = a + 17, a1 = a + 73;
    d += `M${loc(P(a0))} A${R} ${R} 0 0 1 ${loc(P(a1))} `;
  }
  add({ k: 'path', name: 'arcs', x: ox, y: oy, w: vb[0], h: vb[1], geom: 'custom', vb, paths: [{ d, fill: false }], fill: null, line: { c: C.cy, w: 6, round: true } });
  let hd = '';
  for (const a of [-90, 0, 90, 180]) {
    const a1 = a + 73, [x, y] = P(a1), t = ((a1 + 90) * Math.PI) / 180; // tangent direction (clockwise)
    const tip = [x + 12 * Math.cos(t), y + 12 * Math.sin(t)], n = [Math.cos(t + Math.PI / 2), Math.sin(t + Math.PI / 2)];
    const b1 = [x - 8 * Math.cos(t) + 11 * n[0], y - 8 * Math.sin(t) + 11 * n[1]], b2 = [x - 8 * Math.cos(t) - 11 * n[0], y - 8 * Math.sin(t) - 11 * n[1]];
    hd += `M${loc(tip)} L${loc(b1)} L${loc(b2)} Z `;
  }
  add({ k: 'path', name: 'heads', x: ox, y: oy, w: vb[0], h: vb[1], geom: 'custom', vb, paths: [{ d: hd }], fill: C.cy, line: null });
  fx('arcs', 'wheel', 500, 1800); fx('heads', 'wheel', 500, 1800);
  add({ k: 'text', name: 'hub', x: cx - 150, y: cy - 40, w: 300, h: 80, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 50, ls: -0.03, c: C.ink, align: 'c', va: 'm' });
  fx('hub', 'scale', 300, 700, { from: 0.85 });
  const nodes = [['users', 'More friends plan here', 'The planner and group rooms make hangout the default.', -90],
    ['calendar-check', 'More bookings for venues', 'Prepaid slots and fewer no-shows.', 0],
    ['radio', 'Venues share live data and deals', 'Crowd levels, waits and off-peak offers.', 90],
    ['sparkles', 'Smarter, cheaper plans', 'Itineraries that skip queues and fit the budget.', 180]];
  nodes.forEach(([ic, h, dd, a], i) => {
    const [x, y] = P(a);
    badge(`fn${i}`, ic, x - 50, y - 50, 100, 'ring');
    const t0 = 500 + i * 450;
    fx(`fn${i}`, 'pop', t0, 550); fx(`fn${i}_i`, 'pop', t0 + 60, 550);
    let box;
    if (a === -90) box = { x: x - 260, y: y - 178, w: 520, h: 116, align: 'c' };
    if (a === 0) box = { x: x + 72, y: y - 56, w: 300, h: 140, align: 'l' };
    if (a === 90) box = { x: x - 260, y: y + 66, w: 520, h: 116, align: 'c' };
    if (a === 180) box = { x: x - 372, y: y - 56, w: 300, h: 140, align: 'r' };
    add({ k: 'text', name: `fl${i}`, x: box.x, y: box.y, w: box.w, h: box.h, t: [{ t: h + '\n', f: 'semi', sz: 25, c: C.ink }, { t: dd, sz: 20, c: C.body }], f: 'body', sz: 20, lh: 1.32, align: box.align, va: a === -90 ? 'b' : 't', pGap: 4 });
    fx(`fl${i}`, 'rise', t0 + 120, 650, { dy: 18 });
  });
  add({ k: 'group', name: 'orbit', x: cx - R - 13, y: cy - R - 13, w: 2 * R + 26, h: 2 * R + 26, kids: [
    { k: 'oval', name: 'orb_frame', x: cx - R - 13, y: cy - R - 13, w: 2 * R + 26, h: 2 * R + 26, fill: null, line: null },
    { k: 'oval', name: 'orb_dot', x: cx + R * Math.cos(Math.PI / 4) - 13, y: cy - R * Math.sin(Math.PI / 4) - 13, w: 26, h: 26, fill: CYG, line: { c: C.white, w: 4 }, sh: 'glow' },
  ] });
  fx('orbit', 'fade', 2300, 400); fx('orbit', 'spin', 2300, 9000);
}

// 12 · MARKET
slide({ hold: 6800, notes: notes(11) });
chrome();
eyebrow('MARKET SIZE');
title(['A ₹8,400 Cr market', 'growing 11% a year']);
{
  const cx = 470, bot = 990;
  const circ = [['tam', 600, C.cyl, 'TAM', '₹8,400 Cr', C.ink], ['sam', 404, C.cyl2, 'SAM', '₹5,000 Cr', C.ink], ['som', 168, CYG, 'SOM', '₹12 Cr', C.white]];
  circ.forEach(([id, dd, f, l, v, tc], i) => {
    add({ k: 'oval', name: id, x: cx - dd / 2, y: bot - dd, w: dd, h: dd, fill: f, sh: i === 2 ? 'glow' : undefined });
    fx(id, 'scale', 300 + i * 320, 900, { from: 0.5 });
  });
  circ.forEach(([id, dd, f, l, v, tc], i) => {
    const top = bot - dd;
    const ly = i === 2 ? top + 40 : top + 34;
    add({ k: 'text', name: id + 'l', x: cx - 200, y: ly, w: 400, h: i === 2 ? 90 : 100, t: [{ t: l + '\n', f: 'bold', sz: i === 2 ? 15 : 18, ls: 0.14, c: i === 2 ? C.white : C.cyt }, { t: v, f: 'disp', sz: i === 2 ? 34 : 46, ls: -0.02, c: tc }], f: 'body', sz: 18, align: 'c', lh: 1.15 });
    fx(id + 'l', 'fade', 700 + i * 320, 500);
  });
  fx('som', 'pulse', 2000, 900, { by: 1.06 });
  const rows = [[C.cyl, 'TAM · Indoor amusement centres in India', '₹8,400 Cr in 2024, heading to ₹15,600 Cr by 2030 (11.3% a year)', 'Source: ANAROCK–IAAPI, 2026'],
    [C.cyl2, 'SAM · Top 8 cities, Hyderabad included', 'About 60% of indoor amusement centres sit in the top 8 cities: roughly ₹5,000 Cr', 'Source: JLL, 2024; share applied to TAM is our estimate'],
    [C.cy, 'SOM · Hyderabad, years 2–3', '100 partner venues × ₹1 L of bookings a month = ₹12 Cr GMV, about ₹1 Cr revenue at 8%', 'Our target']];
  rows.forEach(([col, h, dd, src], i) => {
    const y = 410 + i * 158;
    add({ k: 'oval', name: `mk${i}`, x: 900, y: y + 8, w: 24, h: 24, fill: col, line: i === 2 ? null : { c: C.cyl2, w: 2 } });
    add({ k: 'text', name: `mt${i}`, x: 944, y, w: 860, h: 146, t: [{ t: h + '\n', f: 'semi', sz: 26, c: C.ink }, { t: dd + '\n', sz: 21, c: C.body }, { t: src, sz: 17, c: C.mute }], f: 'body', sz: 21, lh: 1.32, pGap: 3 });
    fx(`mk${i}`, 'pop', 600 + i * 320, 450); fx(`mt${i}`, 'rise', 640 + i * 320, 700, { dy: 22 });
  });
  add({ k: 'rect', name: 'proof', x: 900, y: 890, w: 900, h: 100, r: 22, fill: C.surf });
  add({ k: 'icon', name: 'proof_i', x: 926, y: 922, s: 36, icon: 'trending-up', c: C.cyd, sw: 2.2 });
  text('proof_t', 'Going out is already a habit: District’s net order value hit ₹3,259 Cr in one quarter, up 58% year on year (Eternal, Q2 FY27).', 984, 902, 790, 80, { sz: 19, lh: 1.35, va: 'm' });
  ['proof', 'proof_i', 'proof_t'].forEach((n) => fx(n, 'rise', 1700, 700, { dy: 20 }));
}

// 13 · BUSINESS MODEL
slide({ hold: 7200, notes: notes(12) });
chrome();
eyebrow('BUSINESS MODEL');
title(['We earn when venues', 'fill their slots']);
{
  add({ k: 'rect', name: 'fa', x: 120, y: 430, w: 300, h: 150, r: 28, fill: INKG, t: [{ t: '₹1,000\n', f: 'disp', sz: 50, c: C.white }, { t: 'customer books a slot', sz: 19, c: 'B6C2CE' }], f: 'body', sz: 19, align: 'c', va: 'm', lh: 1.15 });
  fx('fa', 'scale', 300, 700, { from: 0.9 });
  const top = 'M0 0 C380 0 380 -70 760 -70 L760 68 C380 68 380 138 0 138 Z';
  add({ k: 'path', name: 'bandv', x: 420, y: 360, w: 760, h: 208, geom: 'custom', vb: [760, 208], paths: [{ d: 'M0 70 C380 70 380 0 760 0 L760 138 C380 138 380 208 0 208 Z' }], fill: { lin: 0, stops: [[0, 'C9D4DE'], [1, 'E4EBF2']] }, line: null });
  add({ k: 'path', name: 'bandh', x: 420, y: 568, w: 760, h: 103, geom: 'custom', vb: [760, 103], paths: [{ d: 'M0 0 C380 0 380 91 760 91 L760 103 C380 103 380 12 0 12 Z' }], fill: { lin: 0, stops: [[0, '7FDBF5'], [1, C.cy]] }, line: null });
  fx('bandv', 'wipe', 700, 1100, { dir: 'left' }); fx('bandh', 'wipe', 850, 1100, { dir: 'left' });
  text('bvl', '92% goes to the venue', 560, 440, 400, 34, { f: 'semi', sz: 21, c: C.body });
  text('bhl', '8% to hangout', 432, 596, 240, 30, { f: 'bold', sz: 20, c: C.cyt });
  fx('bvl', 'fade', 1400, 500); fx('bhl', 'fade', 1500, 500);
  add({ k: 'rect', name: 'fb', x: 1180, y: 360, w: 330, h: 138, r: 24, fill: C.surf, t: [{ t: '₹920\n', f: 'disp', sz: 46, c: C.ink }, { t: 'paid out to the venue', sz: 19, c: C.body }], f: 'body', sz: 19, align: 'c', va: 'm', lh: 1.15 });
  add({ k: 'rect', name: 'fc', x: 1180, y: 604, w: 330, h: 124, r: 24, fill: CYG, sh: 'glow', t: [{ t: '₹80\n', f: 'disp', sz: 46, c: C.white }, { t: 'hangout commission', sz: 19, c: 'E6F8FD' }], f: 'body', sz: 19, align: 'c', va: 'm', lh: 1.15 });
  fx('fb', 'rise', 1600, 700, { dy: 20, dx: -30 }); fx('fc', 'pop', 1800, 600);
  add({ k: 'rect', name: 'fd', x: 1580, y: 604, w: 220, h: 124, r: 24, fill: C.white, line: { c: C.cy, w: 2, dash: 'dash' }, t: [{ t: '+ Promoted\nplacement', f: 'semi', sz: 21, c: C.ink }], f: 'body', sz: 21, align: 'c', va: 'm', lh: 1.15 });
  add({ k: 'line', name: 'fdl', x1: 1578, y1: 666, x2: 1514, y2: 666, c: C.cy, w: 3 });
  fx('fd', 'rise', 2100, 600, { dy: 0, dx: 30 }); fx('fdl', 'wipe', 2300, 400, { dir: 'right' });
  // three columns
  add({ k: 'text', name: 'k1', x: 120, y: 800, w: 500, h: 210, t: [{ t: '8%  ', f: 'disp', sz: 44, c: C.cy }, { t: 'Booking commission\n', f: 'semi', sz: 25, c: C.ink }, { t: 'Charged on each booking’s subtotal and itemised in the partner’s settlement report, with no hidden deductions.', sz: 19, c: C.body }], f: 'body', sz: 19, lh: 1.38, pGap: 6 });
  add({ k: 'text', name: 'k2', x: 680, y: 818, w: 520, h: 190, t: [{ t: 'Promoted placement\n', f: 'semi', sz: 25, c: C.ink }, { t: 'Venues pay to feature offers on the home screen, in search results and in the off-peak deals carousel.', sz: 19, c: C.body }], f: 'body', sz: 19, lh: 1.38, pGap: 10 });
  add({ k: 'line', name: 'kdiv1', x1: 650, y1: 810, x2: 650, y2: 990, c: C.line, w: 2 });
  add({ k: 'line', name: 'kdiv2', x1: 1240, y1: 810, x2: 1240, y2: 990, c: C.line, w: 2 });
  text('k3h', 'WHY VENUES SAY YES', 1272, 812, 520, 28, { f: 'bold', sz: 17, ls: 0.14, c: C.cyt });
  ['Fill quiet hours with off-peak deals', 'Prepaid bookings and QR check-in cut no-shows', 'See demand, revenue and customer insights', 'Get clear, itemised payouts'].forEach((l, i) => {
    add({ k: 'icon', name: `kc${i}`, x: 1272, y: 856 + i * 38, s: 24, icon: 'circle-check', c: C.cy, sw: 2.4 });
    text(`kt${i}`, l, 1308, 852 + i * 38, 500, 32, { sz: 19, va: 'm', lh: 1.2 });
    fx(`kc${i}`, 'pop', 2600 + i * 130, 450); fx(`kt${i}`, 'fade', 2650 + i * 130, 450);
  });
  ['k1', 'kdiv1', 'k2', 'kdiv2', 'k3h'].forEach((n, i) => fx(n, n.startsWith('kdiv') ? 'fade' : 'rise', 2200 + i * 120, 700, { dy: 24 }));
}

// 14 · COMPETITION
slide({ hold: 6600, notes: notes(13) });
chrome();
eyebrow('COMPETITION');
title(['Others sell tickets.', 'We plan the whole outing']);
{
  const cols = ['hangout', 'District', 'BookMyShow', 'Playo / Hudle', 'Google Maps'];
  const rows = [['Activity venues', 'arcades, karting, VR, turf'], ['Live crowd & wait', 'posted by the venue'], ['Multi-stop planner', 'built around time and budget'], ['Group polls + split pay', 'decide and pay together']];
  const V = [['y', 'y', 'y', 'y'], ['y', 'n', 'n', ['p', 'dining only']], ['y', 'n', 'n', 'n'], [['p', 'sports only'], 'n', 'n', ['p', 'Hudle only']], [['p', 'listings only'], ['p', 'estimated'], 'n', 'n']];
  const x0 = 620, cw = 236, ry = (r) => 520 + r * 106, rh = 106;
  add({ k: 'rect', name: 'hcol', x: x0 + 10, y: 418, w: cw - 20, h: 536, r: 28, fill: C.white, line: { c: C.cy, w: 2.5 }, sh: 'card' });
  fx('hcol', 'rise', 300, 750, { dy: 30 });
  cols.forEach((c, i) => {
    const t = i === 0 ? [{ t: 'hangout' }, { t: '.', c: C.cy }] : c;
    text(`ch${i}`, t, x0 + i * cw, 440, cw, 56, { f: i === 0 ? 'disp' : 'semi', sz: i === 0 ? 30 : 21, c: i === 0 ? C.ink : C.mute, align: 'c', va: 'm', lh: 1.1 });
    fx(`ch${i}`, 'fade', 400 + i * 100, 450);
  });
  rows.forEach(([h, d], r) => {
    add({ k: 'line', name: `hl${r}`, x1: 120, y1: ry(r), x2: 1800, y2: ry(r), c: C.line, w: 1.5 });
    fx(`hl${r}`, 'wipe', 500 + r * 100, 700, { dir: 'left' });
    add({ k: 'text', name: `rl${r}`, x: 120, y: ry(r), w: 480, h: rh, t: [{ t: h + '\n', f: 'semi', sz: 25, c: C.ink }, { t: d, sz: 19, c: C.mute }], f: 'body', sz: 19, va: 'm', lh: 1.3 });
    fx(`rl${r}`, 'rise', 700 + r * 160, 600, { dy: 18 });
    cols.forEach((c, i) => {
      const v = V[i][r], cx = x0 + i * cw + cw / 2, cyy = ry(r) + rh / 2, id = `mk${r}_${i}`;
      const t0 = i === 0 ? 1000 + r * 180 : 1800 + r * 90 + i * 40;
      if (v === 'y') {
        const dd = i === 0 ? 46 : 38;
        add({ k: 'oval', name: id, x: cx - dd / 2, y: cyy - dd / 2, w: dd, h: dd, fill: i === 0 ? CYG : C.grey2, sh: i === 0 ? 'glow' : undefined });
        add({ k: 'icon', name: id + 'i', x: cx - dd * 0.27, y: cyy - dd * 0.27, s: dd * 0.54, icon: 'check', c: i === 0 ? C.white : C.body, sw: 3 });
        fx(id, 'pop', t0, 480); fx(id + 'i', 'pop', t0 + 60, 480);
      } else if (v === 'n') {
        add({ k: 'rect', name: id, x: cx - 12, y: cyy - 1.5, w: 24, h: 3, r: 1.5, fill: C.faint });
        fx(id, 'fade', t0, 400);
      } else {
        add({ k: 'path', name: id, x: cx - 17, y: cyy - 30, w: 34, h: 34, geom: 'custom', vb: [34, 34], paths: [{ d: 'M17 2A15 15 0 1 1 17 32A15 15 0 1 1 17 2Z', fill: false }, { d: 'M17 2A15 15 0 0 0 17 32Z', stroke: false }], fill: C.mute, line: { c: C.mute, w: 2.5 } });
        text(id + 't', v[1], cx - cw / 2, cyy + 8, cw, 28, { sz: 16, c: C.mute, align: 'c' });
        fx(id, 'pop', t0, 450); fx(id + 't', 'fade', t0 + 80, 400);
      }
    });
  });
  add({ k: 'line', name: `hl4`, x1: 120, y1: ry(4), x2: 1800, y2: ry(4), c: C.line, w: 1.5 });
  fx('hl4', 'wipe', 900, 700, { dir: 'left' });
  text('legend', '●  Yes      ◐  Partly      –  Not found in public information, Dec 2026', 120, 966, 1200, 30, { sz: 17, c: C.mute });
  fx('legend', 'fade', 2400, 500);
}

// 15 · PROGRESS
slide({ hold: 6400, notes: notes(14) });
{
  const nums = [['155', 'screens designed: 67 customer, 88 partner'], ['19', 'flows and modules mapped end to end'], ['2', 'connected apps: one for friends, one for venues']];
  nums.forEach(([n, l], i) => {
    const x = 120 + i * 576;
    odometer(`o${i}`, n, x, 392, 176, { d: 300 + i * 200, dur: 1700 });
  });
  chrome();
  eyebrow('WHERE WE ARE');
  title(['Both apps are designed', 'end to end']);
  nums.forEach(([n, l], i) => {
    const x = 120 + i * 576;
    add({ k: 'rect', name: `ou${i}`, x: x + 4, y: 616, w: 64, h: 6, r: 3, fill: C.cy });
    text(`ol${i}`, l, x + 4, 640, 440, 70, { sz: 22, lh: 1.38 });
    fx(`ou${i}`, 'wipe', 1300 + i * 200, 500, { dir: 'left' }); fx(`ol${i}`, 'fade', 1400 + i * 200, 500);
  });
  const groups = [['Customer app · 10 flows', ['Onboarding', 'Search & map', 'Venue details', 'Outing planner', 'Group rooms', 'Booking & payment', 'Visit & check-in', 'Rewards', 'Memories', 'Profile & settings']],
    ['Partner app · 9 modules', ['Onboarding & verification', 'Listing & pricing', 'Slots & capacity', 'Bookings', 'Check-in & walk-ins', 'Live status', 'Promotions', 'Analytics & payouts', 'Staff & roles']]];
  groups.forEach(([gl, chips], g) => {
    const gx = 120 + g * 852, gw = 800;
    text(`gl${g}`, gl, gx, 752, gw, 34, { f: 'semi', sz: 22, c: C.ink });
    fx(`gl${g}`, 'fade', 1700 + g * 300, 400);
    let x = gx, y = 796;
    chips.forEach((c, i) => {
      const w = Math.round(c.length * 9.6 + 34);
      if (x + w > gx + gw) { x = gx; y += 54; }
      add({ k: 'rect', name: `cp${g}_${i}`, x, y, w, h: 42, r: 21, fill: g === 0 ? C.cyl : C.surf, t: c, f: 'semi', sz: 17, c: g === 0 ? C.cyt : C.body, align: 'c', va: 'm' });
      fx(`cp${g}_${i}`, 'rise', 1800 + g * 300 + i * 55, 450, { dy: 14 });
      x += w + 10;
    });
  });
}

// 16 · TEAM
slide({ transition: { type: 'fade', dur: 800 }, hold: 5000, notes: notes(15) });
chrome();
eyebrow('TEAM');
title(['The people building hangout']);
[['Founder name', 'Co-founder & CEO', 'Add a line on your background: past roles, launches or domain expertise.'],
 ['Co-founder name', 'Co-founder & CTO', 'Add a line on what they’ve built: apps shipped, scale handled, tech stack.'],
 ['Advisor name', 'Advisor or first hire', 'Add a line on why they matter: operator experience, investors or venue network.']].forEach(([n, r, d], i) => {
  const x = 120 + i * 573, y = 400;
  add({ k: 'rect', name: `tc${i}`, x, y, w: 533, h: 520, r: 30, fill: C.surf });
  add({ k: 'oval', name: `ta${i}`, x: x + 40, y: y + 44, w: 148, h: 148, fill: { lin: 45, stops: [[0, 'DDF5FD'], [1, 'B5E8F8']] }, line: { c: C.white, w: 5 } });
  add({ k: 'icon', name: `ta${i}i`, x: x + 40 + 44, y: y + 44 + 40, s: 60, icon: 'user-round', c: C.cyd, sw: 1.8 });
  text(`tn${i}`, n, x + 40, y + 226, 460, 46, { f: 'semi', sz: 32, c: C.ink, lh: 1.2 });
  text(`tr${i}`, r.toUpperCase(), x + 42, y + 278, 460, 30, { f: 'bold', sz: 17, ls: 0.12, c: C.cyt });
  text(`td${i}`, d, x + 40, y + 322, 450, 140, { sz: 22 });
  [`tc${i}`, `ta${i}`, `ta${i}i`, `tn${i}`, `tr${i}`, `td${i}`].forEach((nm) => fx(nm, 'rise', 300 + i * 170, 800, { dy: 36 }));
});

// 17 · THE ASK
slide({ hold: 7800, notes: notes(16) });
{
  const sz = 230;
  const o = odometer('ask', '75', 230, 388, sz, { d: 400, dur: 1900, colK: 0.56 });
  chrome();
  eyebrow('THE ASK');
  title(['Fund the launch', 'in Hyderabad']);
  text('rs', '₹', 112, 388, 130, Math.round(sz * 1.22), { f: 'disp', sz, c: C.ink, align: 'r', lhPx: Math.round(sz * 1.22) });
  text('lk', 'L', 230 + o.W + 26, 388, 200, Math.round(sz * 1.22), { f: 'disp', sz, c: C.ink, lhPx: Math.round(sz * 1.22) });
  fx('rs', 'fade', 300, 600); fx('lk', 'fade', 500, 600);
  text('askc', 'Angel round · about 12 months of runway', 124, 672, 760, 40, { f: 'semi', sz: 28, c: C.body });
  fx('askc', 'rise', 1300, 700, { dy: 20 });
  // donut
  const cx = 1180, cyy = 520, R = 190;
  const segs = [[50, C.cy, '₹37.5 L', 'Product & engineering'], [20, C.cyd, '₹15 L', 'Venue partnerships & ops'], [20, C.deep, '₹15 L', 'Launch marketing & community'], [10, C.sky, '₹7.5 L', 'Legal, infra & buffer']];
  let acc = 0;
  segs.forEach(([p, col, amt, l], i) => {
    const a0 = acc * 3.6 + 1.2, a1 = (acc + p) * 3.6 - 1.2;
    acc += p;
    const ang = (a) => (((270 + a) % 360) * 60000);
    add({ k: 'rect', name: `dn${i}`, x: cx - R, y: cyy - R, w: 2 * R, h: 2 * R, geom: 'blockArc', adj: { adj1: ang(a0), adj2: ang(a1), adj3: 19000 }, fill: col, donut: { a0, a1, t: 0.19 } });
    fx(`dn${i}`, 'wheel', 900 + i * 380, 650);
    const ly = 380 + i * 82;
    add({ k: 'oval', name: `dl${i}`, x: 1440, y: ly + 10, w: 18, h: 18, fill: col });
    add({ k: 'text', name: `dt${i}`, x: 1474, y: ly, w: 330, h: 72, t: [{ t: `${p}%  `, f: 'disp', sz: 30, c: C.ink }, { t: amt + '\n', f: 'semi', sz: 20, c: C.body }, { t: l, sz: 18, c: C.mute }], f: 'body', sz: 18, lh: 1.2 });
    fx(`dl${i}`, 'pop', 950 + i * 380, 400); fx(`dt${i}`, 'rise', 980 + i * 380, 600, { dy: 16 });
  });
  text('dc', [{ t: 'Use of funds\n', sz: 19, c: C.mute, f: 'semi' }, { t: '₹75 L', f: 'disp', sz: 44, c: C.ink }], cx - 140, cyy - 50, 280, 100, { align: 'c', va: 'm', lh: 1.15, sz: 19 });
  fx('dc', 'fade', 800, 600);
  // runway timeline
  const tx = (m) => 120 + (m / 12) * 1680;
  add({ k: 'rect', name: 'rw0', x: 120, y: 790, w: 1680, h: 10, r: 5, fill: C.line });
  add({ k: 'rect', name: 'rw1', x: 120, y: 790, w: 1680, h: 10, r: 5, fill: { lin: 0, stops: [[0, '7FDBF5'], [0.5, C.cy], [1, '0090D4']] } });
  text('rwl', 'RUNWAY · 12 MONTHS', 122, 748, 500, 28, { f: 'bold', sz: 16, ls: 0.14, c: C.mute });
  fx('rw0', 'fade', 2400, 400); fx('rwl', 'fade', 2400, 400); fx('rw1', 'wipe', 2500, 2400, { dir: 'left' });
  [[5, 'MONTHS 1–5', 'Build the MVP of both apps', 120, tx(5) - 160], [8, 'MONTHS 5–8', 'Pilot with 25 venues around Kondapur', tx(5) + 30, tx(8) - tx(5) - 60], [12, 'MONTH 12', '2,000 bookings a month, ready for the next round', tx(8) + 30, 1800 - tx(8) - 30]].forEach(([m, when, what, lx, lw], i) => {
    const x = tx(m);
    add({ k: 'oval', name: `ms${i}`, x: x - 15, y: 780, w: 30, h: 30, fill: C.white, line: { c: C.cy, w: 5 }, sh: 'glow' });
    add({ k: 'text', name: `mt${i}`, x: lx, y: 832, w: lw, h: 110, t: [{ t: when + '\n', f: 'bold', sz: 17, ls: 0.12, c: C.cyt }, { t: what, f: 'semi', sz: 23, c: C.ink }], f: 'body', sz: 20, lh: 1.32, pGap: 4 });
    const t0 = 2500 + (m / 12) * 2400 - 150;
    fx(`ms${i}`, 'pop', t0, 450); fx(`mt${i}`, 'rise', t0 + 60, 650, { dy: 18 });
  });
}

// 18 · CLOSING (bookend)
slide({ transition: { type: 'fade', dur: 1000 }, hold: 7000, notes: notes(17) });
add({ k: 'video', name: 'vid_cover2', x: 960, y: 0, w: 960, h: 1080, mp4: path.join(CLIPS, CM.coverloop.mp4), poster: path.join(CLIPS, 'coverloop', 'poster.png'), dur: CM.coverloop.dur, clip: 'coverloop', alt: 'The opening scene returns: friends converge on a pin surrounded by nearby activities.' });
add({ k: 'text', name: 'eyebrow', x: 126, y: 318, w: 700, h: 32, t: 'THANK YOU', f: 'bold', sz: 19, ls: 0.14, c: C.cyt, va: 'm' });
add({ k: 'text', name: '!!logo', x: 112, y: 352, w: 860, h: 214, t: [{ t: 'hangout' }, { t: '.', c: C.cy }], f: 'disp', sz: 196, ls: -0.035, c: C.ink, va: 'm' });
text('tagline', 'Step out, together.', 124, 580, 820, 80, { f: 'semi', sz: 58, c: C.ink, ls: -0.02, lh: 1.1 });
text('sub', 'Discover, plan and book outings with friends.', 126, 676, 700, 50, { sz: 28 });
add({ k: 'rect', name: 'contact', x: 120, y: 790, w: 700, h: 76, r: 38, fill: C.surf, t: [{ t: 'Founder name  ·  ', c: C.ink, f: 'semi' }, { t: 'email@example.com  ·  +91 00000 00000', c: C.body }], f: 'body', sz: 21, align: 'c', va: 'm' });
fx('vid_cover2', 'play', 300);
fx('eyebrow', 'fade', 300, 600); fx('tagline', 'rise', 500, 800); fx('sub', 'rise', 650, 800); fx('contact', 'rise', 850, 800, { dy: 24 });

// ---------------------------------------------------------------------
if (deck.slides.length !== N) throw new Error(`expected ${N} slides, got ${deck.slides.length}`);
(async () => {
  const r = await write(deck, OUT, { title: 'hangout — pitch deck' });
  const scene = deck.slides.map((s) => ({ els: s.els, fx: s.fx, transition: s.transition, hold: s.hold, bg: s.bg, notes: s.notes }));
  fs.writeFileSync(path.join(path.dirname(OUT), 'scene.json'), JSON.stringify({ W: 1920, H: 1080, C, slides: scene }, (k, v) => (k === 'buf' ? undefined : v)));
  console.log('wrote', OUT, r);
})().catch((e) => { console.error(e); process.exit(1); });
