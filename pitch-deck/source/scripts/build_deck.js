// hangout pitch deck: structured pptxgenjs deck + Morph transitions + auto-playing entrance/loop animations.
// Usage: NODE_PATH=<build>/node_modules node build_deck.js <out.pptx>
const fs = require('fs');
const path = require('path');
const pptxgen = require('pptxgenjs');
const JSZip = require('jszip');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const sharp = require('sharp');
const md = require('react-icons/md');
const fa = require('react-icons/fa6');
const gi = require('react-icons/gi');

const SKILL = '/root/.claude/skills/synced/fbc55a78-76bd-460a-8f61-28cf7b411f7f_3ae9bafb-7ee5-4c55-a988-ee2acb641d83/pptx';
const { applyTheme } = require(SKILL + '/scripts/apply_theme.js');

const BUILD = path.resolve(__dirname, '..');
const ASSETS = path.join(BUILD, 'assets');
const OUT = path.resolve(process.argv[2] || path.join(BUILD, 'hangout-pitch.pptx'));

// ---------- Theme ----------
const THEME = {
  name: 'Hangout Black',
  headFontFace: 'Arial',
  bodyFontFace: 'Calibri',
  colors: {
    dk1: '05080A', // black: background
    lt1: 'FFFFFF',
    dk2: '0C1820', // card: blue-black
    lt2: '8CA3AE', // muted cool grey text
    accent1: '00E5FF', // cyan: brand primary
    accent2: 'A6F4FF', // ice: secondary highlight
    accent3: '2F7DFF', // electric blue
    accent4: '3DF5C8', // aqua: live / success
    accent5: '6FC8FF', // sky
    accent6: '17303A', // line
    hlink: '00E5FF',
    folHlink: '8CA3AE',
  },
};
const HEX = THEME.colors;

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = 'hangout — pitch deck';
pres.subject = 'Pitch deck for hangout, a group outing discovery, planning and booking platform';
pres.author = 'hangout';

const C = pres.SchemeColor;
const BG = C.text1, CARD = C.text2, WHITE = C.background1, MUTED = C.background2;
const CYAN = C.accent1, ICE = C.accent2, BLUE = C.accent3, AQUA = C.accent4, SKY = C.accent5, LINE = C.accent6;
const HEAD = '+mj-lt'; // theme heading font
// icon colour that reads on each fill
const ON = { [CYAN]: HEX.dk1, [BLUE]: 'FFFFFF', [ICE]: HEX.dk1, [AQUA]: HEX.dk1, [SKY]: HEX.dk1, [CARD]: 'FFFFFF' };

// ---------- Icons ----------
const iconCache = new Map();
async function icon(Comp, hex) {
  const key = (Comp.displayName || Comp.name) + hex;
  if (iconCache.has(key)) return iconCache.get(key);
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: '#' + hex, size: 256 }));
  const buf = await sharp(Buffer.from(svg)).resize(256, 256).png().toBuffer();
  const data = 'image/png;base64,' + buf.toString('base64');
  iconCache.set(key, data);
  return data;
}
const ACT = [
  [md.MdSportsEsports, 'Arcade'], [md.MdViewInAr, 'VR gaming'], [fa.FaBowlingBall, 'Bowling'],
  [md.MdSportsMotorsports, 'Go-karting'], [gi.GiTrampoline || md.MdSportsGymnastics, 'Trampoline'], [md.MdKey, 'Escape room'],
  [md.MdSportsCricket, 'Box cricket'], [gi.GiShuttlecock, 'Badminton'], [md.MdCasino, 'Board games'],
];
const CYCLE = [CYAN, BLUE, ICE, SKY];

// ---------- Layouts ----------
const kickerOpts = (x, y, w, align = 'left') => ({ name: 'kicker', type: 'body', x, y, w, h: 0.35, fontSize: 13, bold: true, color: CYAN, margin: 0, valign: 'top', align });
const slideNum = { x: 12.13, y: 6.92, w: 0.6, h: 0.3, fontSize: 11, color: MUTED, align: 'right', margin: 0 };
// Layout definitions are also kept (cloned, before pptxgenjs converts units) for the video renderer.
const LAYOUTS = {};
function defineLayout(def) {
  LAYOUTS[def.title] = JSON.parse(JSON.stringify(def));
  pres.defineSlideMaster(def);
}

defineLayout({
  title: 'COVER', background: { color: BG },
  objects: [
    { placeholder: { options: kickerOpts(0.8, 1.9, 6.4), text: '' } },
    { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 2.25, w: 6.6, h: 1.65, fontSize: 96, bold: true, color: WHITE, margin: 0, valign: 'top', align: 'left' }, text: '' } },
    { placeholder: { options: { name: 'subtitle', type: 'body', x: 0.8, y: 4.05, w: 6.2, h: 1.7, fontSize: 18, color: MUTED, margin: 0, valign: 'top', align: 'left' }, text: '' } },
  ],
});
defineLayout({
  title: 'CONTENT', background: { color: BG },
  objects: [
    { placeholder: { options: kickerOpts(0.6, 0.5, 12.13), text: '' } },
    { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 0.85, w: 12.13, h: 1.3, fontSize: 36, bold: true, color: WHITE, margin: 0, valign: 'top', align: 'left' }, text: '' } },
  ],
  slideNumber: slideNum,
});
defineLayout({
  title: 'SPLIT', background: { color: BG },
  objects: [
    { placeholder: { options: kickerOpts(0.6, 0.5, 8.4), text: '' } },
    { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 0.85, w: 8.4, h: 1.3, fontSize: 36, bold: true, color: WHITE, margin: 0, valign: 'top', align: 'left' }, text: '' } },
  ],
  slideNumber: slideNum,
});
defineLayout({
  title: 'CLOSING', background: { color: BG },
  objects: [
    { placeholder: { options: kickerOpts(0.8, 2.2, 11.73, 'center'), text: '' } },
    { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 2.6, w: 11.73, h: 1.3, fontSize: 64, bold: true, color: WHITE, margin: 0, valign: 'top', align: 'center' }, text: '' } },
    { placeholder: { options: { name: 'subtitle', type: 'body', x: 0.8, y: 4.0, w: 11.73, h: 0.6, fontSize: 20, color: MUTED, margin: 0, valign: 'top', align: 'center' }, text: '' } },
  ],
});

// ---------- Camera ----------
// The deck is one big canvas. Each transition is a camera move: the outgoing slide's objects are copied
// onto the next slide where the camera move takes them (off-screen), and the incoming slide's objects are
// copied onto the previous slide where they wait (off-screen). Morph pairs each copy with its original by
// a unique "!!" name, so everything glides as one move. Affine moves: p' = a * p + b.
const SW = 13.333, SH = 7.5;
const PAN_X = SW + 1, PAN_Y = SH + 1, PAR = 0.2; // background grid travels 20% as far: parallax
const move = (a, bx, by) => ({ a, bx, by });
const zoom = (cx, cy, k) => move(k, cx * (1 - k), cy * (1 - k));
const pan = (dx, dy) => ({ exit: move(1, dx, dy), entry: move(1, -dx, -dy), bg: move(1, dx * PAR, dy * PAR), dur: 1500, dir: dx ? 'h' : 'v' });
const L = pan(-PAN_X, 0), U = pan(0, -PAN_Y);
// exitText / entryText: text takes a plain pan where shapes zoom, so no giant letters sweep the frame.
const TRANS = [ // TRANS[n]: slide n+1 -> slide n+2
  { exit: zoom(10.15, 3.75, 12), exitText: move(1, 0, -PAN_Y), entry: move(1, 0, PAN_Y), bg: zoom(10.15, 3.75, 1.5), dur: 2000 }, // cover: dive through the ring
  L, U, L, U, U, U, L, U, L, L, U, L, U, L,
  { exit: move(1, 0, -PAN_Y), entry: zoom(6.67, 3.45, 10), entryText: move(1, 0, PAN_Y), bg: zoom(6.67, 3.45, 1 / 1.5), dur: 2000 }, // close: rings converge
];
const inv = (t) => move(1 / t.a, -t.bx / t.a, -t.by / t.a);
const then = (t1, t2) => move(t2.a * t1.a, t2.a * t1.bx + t2.bx, t2.a * t1.by + t2.by); // t1 first, then t2
const onRect = (t, r) => ({ x: t.a * r.x + t.bx, y: t.a * r.y + t.by, w: t.a * r.w, h: t.a * r.h });
// Background grid: one rectangle per slide, sized so it always covers the frame.
const GRID = (() => {
  const T = [inv(TRANS[0].bg), move(1, 0, 0)];
  for (let n = 1; n < TRANS.length; n++) T.push(then(T[n], TRANS[n].bg));
  const m = 0.25;
  const gx = Math.min(...T.map((t) => (-m - t.bx) / t.a)), gy = Math.min(...T.map((t) => (-m - t.by) / t.a));
  const gw = Math.max(...T.map((t) => (SW + m - t.bx) / t.a)) - gx, gh = Math.max(...T.map((t) => (SH + m - t.by) / t.a)) - gy;
  return { size: [gw, gh], rects: T.map((t) => onRect(t, { x: gx, y: gy, w: gw, h: gh })) };
})();
const GRID_PNG = path.join(ASSETS, 'grid.png');
async function makeGrid() {
  const dpi = 80, [gw, gh] = GRID.size, W = Math.ceil(gw * dpi), H = Math.ceil(gh * dpi), sp = 0.45 * dpi;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>
<pattern id="d" width="${sp}" height="${sp}" patternUnits="userSpaceOnUse"><circle cx="${sp / 2}" cy="${sp / 2}" r="1.3" fill="#${HEX.accent1}" fill-opacity="0.32"/></pattern>
<pattern id="x" width="${sp * 4}" height="${sp * 4}" patternUnits="userSpaceOnUse"><g stroke="#${HEX.accent1}" stroke-opacity="0.5" stroke-width="1.2"><line x1="${sp / 2 - 5}" y1="${sp / 2}" x2="${sp / 2 + 5}" y2="${sp / 2}"/><line x1="${sp / 2}" y1="${sp / 2 - 5}" x2="${sp / 2}" y2="${sp / 2 + 5}"/></g></pattern>
</defs><rect width="100%" height="100%" fill="url(#d)"/><rect width="100%" height="100%" fill="url(#x)"/></svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(GRID_PNG);
  console.log(`grid ${gw.toFixed(1)} x ${gh.toFixed(1)} in (${W} x ${H} px)`);
}

// ---------- Slide + animation bookkeeping ----------
const ANIM = []; // per slide: [{ name, fx, delay, dur, opts }]
let s = null;
const SCENE = []; // per slide: { master, objects } — every add* call, cloned before pptxgenjs mutates it
const REG = []; // per slide: the unwrapped pptxgenjs add* methods, for copies added after the slide is built
const clone = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
// Every object gets a deck-unique "!!" name: Morph then pairs only an object and its own camera copies.
const fin = (n, N) => (n.startsWith('!!') ? n : `!!s${N + 1}.${n}`);
function newSlide(masterName, sectionTitle, section) {
  if (section) pres.addSection({ title: section });
  s = pres.addSlide({ masterName, sectionTitle });
  const N = SCENE.length, rec = { master: masterName, objects: [] }, names = new Set(), orig = {};
  SCENE.push(rec);
  for (const m of ['addText', 'addShape', 'addImage']) {
    orig[m] = s[m].bind(s);
    s[m] = (a, b) => {
      const o = m === 'addImage' ? a : (b = b || {});
      let nm = fin(o.objectName || o.placeholder || 'obj', N);
      if (names.has(nm)) { let k = 2; while (names.has(`${nm}~${k}`)) k++; nm = `${nm}~${k}`; }
      names.add(nm);
      o.objectName = nm;
      if (m === 'addText') rec.objects.push({ kind: 'text', text: clone(a), opts: clone(b) });
      else if (m === 'addShape') rec.objects.push({ kind: 'shape', shape: a, opts: clone(b) });
      else rec.objects.push({ kind: 'image', opts: clone(a) });
      return orig[m](a, b);
    };
  }
  REG.push({ slide: s, orig, rec, names });
  ANIM.push([]);
  return s;
}
// After a camera-move transition, plain entrances are dropped: content arrives with the camera instead.
// Wipes, loops and builds marked K (data that should still build on screen) stay.
const LOOP = new Set(['spin', 'pulse']), ENTR = new Set(['fade', 'float', 'pop', 'wipe']), K = { keep: true };
const A = (name, fx, delay, dur = 600, opts = {}) => {
  const N = ANIM.length - 1;
  if (N > 0 && !LOOP.has(fx) && fx !== 'wipe' && !opts.keep) return;
  for (const n of [].concat(name)) ANIM[N].push({ name: fin(n, N), fx, delay, dur, opts });
};

// ---------- Drawing helpers ----------
function kicker(text) { s.addText(text, { placeholder: 'kicker', objectName: 'kicker', charSpacing: 3, bullet: false }); return 'kicker'; }
function title(text) { s.addText(text, { placeholder: 'title', objectName: 'title' }); return 'title'; }
function T(name, text, o) {
  s.addText(text, Object.assign({ objectName: name, isTextBox: true, margin: 0, valign: 'top', color: WHITE, fontSize: 14 }, o));
  return name;
}
function box(name, shape, o) { s.addShape(shape, Object.assign({ objectName: name }, o)); return name; }
function card(name, x, y, w, h, o = {}) {
  return box(name, pres.ShapeType.roundRect, Object.assign({ x, y, w, h, rectRadius: 0.14, fill: { color: CARD }, line: { color: LINE, width: 0.75 } }, o));
}
function circle(name, x, y, d, color, o = {}) {
  return box(name, pres.ShapeType.ellipse, Object.assign({ x, y, w: d, h: d, fill: { color }, line: { type: 'none' } }, o));
}
async function iconCircle(name, x, y, d, color, Comp, k = 0.56) {
  circle(name + '_c', x, y, d, color);
  const iw = d * k;
  s.addImage({ data: await icon(Comp, ON[color] || 'FFFFFF'), x: x + (d - iw) / 2, y: y + (d - iw) / 2, w: iw, h: iw, objectName: name + '_i', altText: '' });
  return [name + '_c', name + '_i'];
}
async function img(name, Comp, hex, x, y, d, o = {}) {
  s.addImage(Object.assign({ data: await icon(Comp, hex), x, y, w: d, h: d, objectName: name, altText: '' }, o));
  return name;
}
// Glow orbs persist across slides under the same "!!" names, so Morph glides them between positions.
const LOGO = (fs) => [{ text: 'hangout', options: { fontSize: fs, bold: true, color: WHITE, fontFace: HEAD } }, { text: '.', options: { fontSize: fs, bold: true, color: CYAN, fontFace: HEAD } }];
// Box proportional to the font size, so the cover wordmark can shrink cleanly into the footer logo.
const logoBox = (x, y, fs) => ({ x, y, w: fs / 8, h: fs / 40, fontSize: fs, margin: 0, valign: 'top', isTextBox: true, objectName: '!!logo' });
function orbs(spec) {
  const N = SCENE.length - 1, g = GRID.rects[N];
  s.addImage({ path: GRID_PNG, x: g.x, y: g.y, w: g.w, h: g.h, objectName: '!!grid', altText: '' });
  s.addImage({ path: path.join(ASSETS, 'vignette.png'), x: 0, y: 0, w: SW, h: SH, objectName: '!!vig', altText: '' });
  for (const [key, file] of [['violet', 'orb_blue.png'], ['coral', 'orb_cyan.png'], ['sun', 'orb_teal.png']]) {
    const [cx, cy, d] = spec[key];
    s.addImage({ path: path.join(ASSETS, file), x: cx - d / 2, y: cy - d / 2, w: d, h: d, objectName: '!!orb_' + key, altText: '' });
  }
  if (SCENE[N].master === 'CONTENT' || SCENE[N].master === 'SPLIT') s.addText(LOGO(12), logoBox(0.6, 6.95, 12));
}
// Phone mock: frame + rounded screen. Same names on neighbouring slides let Morph slide it on and off.
const SCR_W = 2.4, SCR_H = SCR_W * 844 / 390, INSET = 0.1;
function phone(x, y, screen, { scale = 1, name = '!!phone', scr = '!!screen', alt = '', rot = 0 } = {}) {
  const fw = (SCR_W + 2 * INSET) * scale, fh = (SCR_H + 2 * INSET) * scale;
  box(name, pres.ShapeType.roundRect, { x, y, w: fw, h: fh, rectRadius: 0.36 * scale, fill: { color: BG }, line: { color: CYAN, width: 1.25, transparency: 40 }, rotate: rot });
  s.addImage({ path: path.join(ASSETS, 'screens_round', screen + '.png'), x: x + INSET * scale, y: y + INSET * scale, w: SCR_W * scale, h: SCR_H * scale, objectName: scr, altText: alt, rotate: rot });
  return [name, scr];
}
function ring(name, cx, cy, d, color, dash, width = 1.5, transparency = 35) {
  return box(name, pres.ShapeType.ellipse, { x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: { type: 'none' }, line: { color, width, dashType: dash, transparency } });
}
const label = (name, text, x, y, w, color = MUTED) => T(name, text, { x, y, w, h: 0.3, fontSize: 12, bold: true, color, charSpacing: 2 });

// ===================================================================================
async function build() {
  await makeGrid();
  // ---------- 1. Cover ----------
  newSlide('COVER', 'Opening', 'Opening');
  orbs({ violet: [1.8, 0.9, 6.5], coral: [11.6, 6.8, 7.5], sun: [7.4, 0.4, 3.0] });
  {
    const cx = 10.15, cy = 3.75, R = 2.2;
    ring('!!ring', cx, cy, 2 * R, MUTED, 'dash', 1.5, 45);
    ring('!!ring2', cx, cy, 3.0, BLUE, 'sysDot', 2, 20);
    circle('core', cx - 1.0, cy - 1.0, 2.0, CARD, { line: { color: CYAN, width: 2 } });
    T('core_t', [
      { text: '9', options: { fontSize: 54, bold: true, color: CYAN, fontFace: HEAD, breakLine: true } },
      { text: 'ways to hang out', options: { fontSize: 14, color: WHITE } },
    ], { x: cx - 0.95, y: cy - 0.72, w: 1.9, h: 1.4, align: 'center', valign: 'middle' });
    kicker('PITCH DECK · 2026');
    s.addText(LOGO(96), logoBox(0.8, 2.2, 96));
    s.addText([
      { text: 'Step out, together.', options: { fontSize: 26, bold: true, color: WHITE, breakLine: true } },
      { text: 'Discover, plan and book group outings in one app, and help venues fill every slot.', options: { fontSize: 18, color: MUTED, paraSpaceBefore: 10 } },
    ], { placeholder: 'subtitle', objectName: 'subtitle', bullet: false });
    A('!!ring', 'spin', 0, 60000);
    A('!!ring2', 'spin', 0, 45000, { reverse: true });
    A('kicker', 'fade', 100, 600);
    A('!!logo', 'pop', 250, 800);
    A('subtitle', 'float', 750, 900);
    A(['core', 'core_t'], 'pop', 900, 700);
    for (let i = 0; i < 9; i++) {
      const a = (-90 + i * 40) * Math.PI / 180, d = 0.82;
      const names = await iconCircle('act' + i, cx + R * Math.cos(a) - d / 2, cy + R * Math.sin(a) - d / 2, d, CYCLE[i % 4], ACT[i][0]);
      A(names, 'pop', 1200 + i * 110, 500);
    }
  }
  s.addNotes('hangout is one app for going out with friends: find something fun nearby, plan it, book it and pay for it together. Behind it sits a partner app that venues use to run their business. Tagline: step out, together.');

  // ---------- 2. Problem ----------
  newSlide('CONTENT', 'Problem', 'Problem');
  orbs({ violet: [12.6, 0.8, 5.0], coral: [0.4, 7.3, 5.5], sun: [13.3, 6.9, 3.0] });
  phone(8.55, 8.3, 'home', { rot: -14 });
  phone(10.5, 8.9, 'vlive', { scale: 0.9, name: '!!vphone', scr: '!!vscreen', rot: 12 });
  kicker('THE PROBLEM');
  title('Going out with friends takes too much planning');
  A('kicker', 'fade', 0, 500); A('title', 'float', 100, 700);
  {
    const rows = [
      [md.MdTravelExplore, CYAN, 'Scattered discovery', "What's open, what it costs and how far it is lives across maps, reels and phone calls."],
      [md.MdHourglassTop, BLUE, 'Blind visits', 'Nobody knows how crowded a place is or how long the wait will be until they get there.'],
      [md.MdForum, ICE, 'Group-chat gridlock', 'Date, venue and budget get debated for days, and one person ends up paying for everyone.'],
    ];
    for (let i = 0; i < rows.length; i++) {
      const [ic, col, h, b] = rows[i]; const y = 2.45 + i * 1.35;
      const ics = await iconCircle('p' + i, 0.6, y, 0.75, col, ic);
      T('p' + i + '_t', [
        { text: h, options: { fontSize: 20, bold: true, color: WHITE, breakLine: true } },
        { text: b, options: { fontSize: 15, color: MUTED, paraSpaceBefore: 4 } },
      ], { x: 1.6, y: y - 0.04, w: 6.4, h: 1.1 });
      A(ics, 'pop', 500 + i * 300, 500); A('p' + i + '_t', 'float', 600 + i * 300, 700);
    }
    card('vcard', 8.55, 2.45, 4.18, 3.75);
    label('vlabel', 'MEANWHILE, FOR VENUES', 8.85, 2.72, 3.6, ICE);
    const v = [
      [md.MdEventBusy, 'Quiet weekday slots', 'Off-peak hours sit empty while weekend evenings overflow.'],
      [md.MdPhoneInTalk, 'Run on calls and notebooks', 'Bookings, walk-ins and staff live in registers and chats, with no view of who comes back.'],
    ];
    A(['vcard', 'vlabel'], 'float', 1500, 700);
    for (let i = 0; i < v.length; i++) {
      const [ic, h, b] = v[i]; const y = 3.2 + i * 1.45;
      const ics = await iconCircle('v' + i, 8.85, y, 0.55, SKY, ic);
      T('v' + i + '_t', [
        { text: h, options: { fontSize: 17, bold: true, color: WHITE, breakLine: true } },
        { text: b, options: { fontSize: 14, color: MUTED, paraSpaceBefore: 3 } },
      ], { x: 9.55, y: y - 0.05, w: 2.95, h: 1.3 });
      A([...ics, 'v' + i + '_t'], 'fade', 1900 + i * 250, 600);
    }
  }
  s.addNotes('Two sides of the same problem. Friends juggle maps, social posts and calls just to find an option; they arrive blind to crowds and queues; and the group chat stalls on date, venue and money. Venues, meanwhile, sit empty on weekday afternoons and run bookings from phone calls and notebooks.');

  // ---------- 3. Solution ----------
  newSlide('SPLIT', 'Solution', 'Solution');
  orbs({ violet: [1.0, 6.9, 5.0], coral: [10.6, 3.4, 6.5], sun: [13.0, 0.4, 2.6] });
  phone(10.45, 1.5, 'vlive', { scale: 0.9, name: '!!vphone', scr: '!!vscreen', alt: 'Partner app live status dashboard wireframe' });
  phone(8.5, 0.95, 'home', { alt: 'Customer app home screen wireframe' });
  kicker('THE SOLUTION');
  s.addText([{ text: 'Meet hangout', options: {} }, { text: '.', options: { color: CYAN } }], { placeholder: 'title', objectName: 'title' });
  T('lead', 'One app to discover, plan, book and relive outings with friends, plus a partner app that runs the venue behind every booking.', { x: 0.6, y: 2.05, w: 7.5, h: 1.2, fontSize: 20, color: MUTED });
  A('kicker', 'fade', 0, 500); A('title', 'pop', 100, 700); A('lead', 'float', 500, 800);
  {
    const cards = [
      [md.MdPhoneIphone, CYAN, 'Customer app', '67 screens across 10 flows, from discovery and group planning to booking, check-in and rewards.'],
      [md.MdStorefront, BLUE, 'Partner app', '88 screens across 9 modules, from listings and slots to live status, promotions, payouts and staff.'],
    ];
    for (let i = 0; i < 2; i++) {
      const [ic, col, h, b] = cards[i]; const x = 0.6 + i * 3.9, y = 3.75;
      card('c' + i, x, y, 3.6, 2.3);
      const ics = await iconCircle('c' + i + 'ic', x + 0.3, y + 0.3, 0.62, col, ic);
      T('c' + i + '_h', h, { x: x + 1.1, y: y + 0.38, w: 2.3, h: 0.45, fontSize: 20, bold: true });
      T('c' + i + '_b', b, { x: x + 0.3, y: y + 1.1, w: 3.05, h: 1.05, fontSize: 15, color: MUTED });
      A(['c' + i, ...ics, 'c' + i + '_h', 'c' + i + '_b'], 'float', 900 + i * 300, 700);
    }
  }
  s.addNotes('hangout is two connected apps. The customer app covers the whole outing, from discovery to memories. The partner app gives venues the tools to list, schedule, check people in, post live crowd levels, run promotions and get paid. Both are fully wireframed today.');

  // ---------- 4. Journey ----------
  newSlide('CONTENT', 'Solution');
  orbs({ violet: [6.7, 8.0, 7.5], coral: [0.3, 0.3, 4.2], sun: [13.0, 1.4, 3.0] });
  kicker('HOW IT WORKS');
  title('One app for the whole outing');
  A('kicker', 'fade', 0, 500); A('title', 'float', 100, 700);
  {
    const steps = [
      [md.MdExplore, 'Discover', 'Nine activity types near you, on a list or a map'],
      [md.MdSensors, 'Check live', 'Crowd level and wait time before you leave'],
      [md.MdAutoAwesome, 'Plan', 'Itineraries that fit your time and budget'],
      [md.MdGroups, 'Decide together', 'Invite friends, vote and split the bill'],
      [md.MdQrCode2, 'Book & check in', 'Pick a slot, pay, scan a QR pass at the door'],
      [md.MdEmojiEvents, 'Earn & relive', 'XP, badges and memories from every visit'],
    ];
    const colW = 12.13 / 6, cy = 3.95, x0 = 0.6 + colW / 2, x5 = 0.6 + colW * 5.5;
    box('track', pres.ShapeType.rect, { x: x0, y: cy - 0.025, w: x5 - x0, h: 0.05, fill: { color: LINE }, line: { type: 'none' } });
    box('progress', pres.ShapeType.rect, { x: x0, y: cy - 0.025, w: x5 - x0, h: 0.05, fill: { color: CYAN }, line: { type: 'none' } });
    A('track', 'fade', 300, 400);
    A('progress', 'wipe', 500, 2600);
    for (let i = 0; i < 6; i++) {
      const [ic, h, b] = steps[i]; const cx = 0.6 + colW * (i + 0.5);
      T('n' + i, String(i + 1).padStart(2, '0'), { x: cx - 0.5, y: 3.0, w: 1.0, h: 0.3, fontSize: 13, bold: true, color: ICE, align: 'center', charSpacing: 2 });
      const ics = await iconCircle('s' + i, cx - 0.5, cy - 0.5, 1.0, i % 2 ? BLUE : CYAN, ic);
      T('s' + i + '_t', [
        { text: h, options: { fontSize: 18, bold: true, color: WHITE, breakLine: true } },
        { text: b, options: { fontSize: 14, color: MUTED, paraSpaceBefore: 4 } },
      ], { x: cx - 0.95, y: 4.65, w: 1.9, h: 1.5, align: 'center' });
      const t = 500 + i * 450;
      A(ics, 'pop', t, 500); A('n' + i, 'fade', t + 100, 400); A('s' + i + '_t', 'float', t + 150, 600);
    }
  }
  s.addNotes('The customer journey in six steps, each one already designed: discover nearby activities, check live crowd and wait times, get a plan that fits time and budget, decide with friends, book and check in with a QR pass, then earn XP and keep the memories.');

  // ---------- 5. Live status ----------
  newSlide('SPLIT', 'Product', 'Product');
  orbs({ violet: [0.3, 6.9, 4.5], coral: [11.0, 3.4, 5.8], sun: [6.8, 0.2, 2.2] });
  phone(9.7, 0.95, 'live', { alt: 'Live crowd and wait screen wireframe', name: '!!pphone', scr: '!!pscreen' });
  kicker('DISCOVER · LIVE STATUS');
  title('Know the crowd before you leave');
  A('kicker', 'fade', 0, 500); A('title', 'float', 100, 700);
  T('stat', [
    { text: '5–10', options: { fontSize: 66, bold: true, color: CYAN, fontFace: HEAD } },
    { text: ' min', options: { fontSize: 30, bold: true, color: CYAN, fontFace: HEAD } },
  ], { x: 0.6, y: 2.3, w: 3.3, h: 1.15, valign: 'bottom' });
  T('stat_l', 'estimated wait right now at Pitstop Go-Karting Arena', { x: 3.95, y: 3.02, w: 4.8, h: 0.35, fontSize: 15, color: MUTED });
  A('stat', 'pop', 500, 700, K); A('stat_l', 'fade', 900, 600);
  circle('pulse', 0.6, 3.88, 0.18, AQUA, { fill: { color: AQUA, transparency: 55 } });
  circle('dot', 0.6, 3.88, 0.18, AQUA);
  label('meter_l', 'LIVE CROWD LEVEL', 0.92, 3.82, 4);
  A(['dot', 'pulse', 'meter_l'], 'fade', 1100, 500);
  ['Quiet', 'Moderate', 'Busy', 'Peak'].forEach((t, i) => {
    const on = i === 0;
    box('pill' + i, pres.ShapeType.roundRect, { x: 0.6 + i * 2.05, y: 4.25, w: 1.9, h: 0.5, rectRadius: 0.25, fill: { color: on ? AQUA : CARD }, line: on ? { type: 'none' } : { color: LINE, width: 0.75 } });
    T('pill' + i + '_t', t, { x: 0.6 + i * 2.05, y: 4.25, w: 1.9, h: 0.5, fontSize: 15, bold: true, color: on ? BG : MUTED, align: 'center', valign: 'middle' });
    A(['pill' + i, 'pill' + i + '_t'], 'pop', 1250 + i * 130, 450, K);
  });
  T('meter_c', 'Posted by the venue from the partner app and refreshed through the day', { x: 0.6, y: 4.88, w: 8.1, h: 0.3, fontSize: 12, color: MUTED });
  A('meter_c', 'fade', 1850, 500);
  card('rec', 0.6, 5.35, 8.15, 1.05);
  {
    const ics = await iconCircle('rec_ic', 0.85, 5.57, 0.6, ICE, md.MdBolt);
    T('rec_t', [
      { text: 'Best time today: 1 PM – 4 PM', options: { fontSize: 18, bold: true, color: WHITE, breakLine: true } },
      { text: 'Waits under 5 minutes, plus off-peak rates that save 20%.', options: { fontSize: 14, color: MUTED, paraSpaceBefore: 2 } },
    ], { x: 1.7, y: 5.47, w: 6.8, h: 0.85 });
    A(['rec', ...ics, 'rec_t'], 'float', 2100, 700);
  }
  A('pulse', 'pulse', 2600, 900);
  s.addNotes('Live status is the hook. Venues post crowd level and wait time from the partner app; customers see it before they leave, along with the best time to go. The off-peak suggestion also sends demand to the venue hours that need it most. Figures are the example from the wireframe.');

  // ---------- 6. Planner ----------
  newSlide('SPLIT', 'Product');
  orbs({ violet: [11.0, 3.0, 6.2], coral: [1.4, 7.5, 4.5], sun: [7.6, 7.0, 2.6] });
  phone(9.7, 0.95, 'plan', { alt: 'Suggested outing plans screen wireframe', name: '!!pphone', scr: '!!pscreen' });
  kicker('PLAN · OUTING PLANNER');
  title([{ text: 'Set your time and budget.', options: { breakLine: true } }, { text: 'Get a ready-made plan', options: {} }]);
  A('kicker', 'fade', 0, 500); A('title', 'float', 100, 700);
  label('you', 'YOU SET', 0.6, 2.42, 3);
  A('you', 'fade', 400, 400);
  {
    const chips = [[md.MdSchedule, '3 hours', 1.75], [md.MdCurrencyRupee, '₹800 per person', 2.45], [md.MdLocationOn, 'Kondapur', 1.95]];
    let x = 0.6;
    for (let i = 0; i < chips.length; i++) {
      const [ic, t, w] = chips[i];
      box('chip' + i, pres.ShapeType.roundRect, { x, y: 2.78, w, h: 0.5, rectRadius: 0.25, fill: { color: CARD }, line: { color: BLUE, width: 1 } });
      await img('chip' + i + '_i', ic, HEX.accent3, x + 0.17, 2.89, 0.28);
      T('chip' + i + '_t', t, { x: x + 0.52, y: 2.78, w: w - 0.6, h: 0.5, fontSize: 15, bold: true, valign: 'middle' });
      A(['chip' + i, 'chip' + i + '_i', 'chip' + i + '_t'], 'pop', 600 + i * 180, 450, K);
      x += w + 0.15;
    }
  }
  await img('sug_i', md.MdAutoAwesome, HEX.accent1, 0.6, 3.55, 0.28);
  label('sug', 'HANGOUT SUGGESTS', 0.95, 3.55, 4, CYAN);
  A(['sug_i', 'sug'], 'fade', 1300, 400);
  card('plan', 0.6, 3.92, 8.2, 2.5, { line: { color: CYAN, width: 1.5 } });
  box('badge', pres.ShapeType.roundRect, { x: 0.85, y: 4.13, w: 2.05, h: 0.36, rectRadius: 0.18, fill: { color: CYAN }, line: { type: 'none' } });
  T('badge_t', 'BEST MATCH · 98%', { x: 0.85, y: 4.13, w: 2.05, h: 0.36, fontSize: 11, bold: true, color: BG, align: 'center', valign: 'middle', charSpacing: 1 });
  T('plan_t', 'Arcade thrill + bowling', { x: 3.1, y: 4.08, w: 5.5, h: 0.45, fontSize: 20, bold: true });
  A(['plan', 'badge', 'badge_t', 'plan_t'], 'float', 1500, 700);
  {
    const stops = [['1', CYAN, 'Game Zone Arena', '60 min · ₹250 · 5 min wait', 0.85], ['2', BLUE, "Striker's Bowling Alley", '60 min · ₹400 · 8 min wait', 5.15]];
    for (let i = 0; i < 2; i++) {
      const [n, col, h, m, x] = stops[i];
      circle('st' + i, x, 4.72, 0.42, col);
      T('st' + i + '_n', n, { x, y: 4.72, w: 0.42, h: 0.42, fontSize: 14, bold: true, color: col === BLUE ? WHITE : BG, align: 'center', valign: 'middle' });
      T('st' + i + '_t', [
        { text: h, options: { fontSize: 15, bold: true, color: WHITE, breakLine: true } },
        { text: m, options: { fontSize: 13, color: MUTED } },
      ], { x: x + 0.55, y: 4.66, w: 2.95, h: 0.65 });
      A(['st' + i, 'st' + i + '_n', 'st' + i + '_t'], 'fade', 2000 + i * 600, 500);
    }
    s.addShape(pres.ShapeType.line, { objectName: 'route', x: 4.3, y: 4.93, w: 0.75, h: 0, line: { color: MUTED, width: 1.25, dashType: 'dash' } });
    await img('car', md.MdDirectionsCar, HEX.lt2, 4.53, 4.57, 0.3);
    T('car_t', '12 min', { x: 4.2, y: 5.02, w: 0.95, h: 0.25, fontSize: 11, color: MUTED, align: 'center' });
    A('route', 'wipe', 2300, 500); A(['car', 'car_t'], 'fade', 2350, 400);
  }
  s.addShape(pres.ShapeType.line, { objectName: 'div', x: 0.85, y: 5.55, w: 7.7, h: 0, line: { color: LINE, width: 1 } });
  A('div', 'wipe', 2900, 500);
  [['2h 25m', 'of a 3-hour window'], ['₹650', 'per person, under budget'], ['3.2 km', 'total travel']].forEach(([v, l], i) => {
    T('m' + i, [
      { text: v, options: { fontSize: 20, bold: true, color: WHITE, fontFace: HEAD, breakLine: true } },
      { text: l, options: { fontSize: 12, color: MUTED } },
    ], { x: 0.85 + i * 2.6, y: 5.64, w: 2.5, h: 0.72 });
    A('m' + i, 'pop', 2900 + i * 150, 450, K);
  });
  s.addNotes('Tell hangout how long you have, your budget and your area. The planner combines venues, travel time and expected waits into ready-made plans, ranked by best match, lowest cost, least travel or least waiting. This example is the one in the wireframe: two stops, 2 hours 25 minutes, 650 rupees a head against an 800 budget.');

  // ---------- 7. Together ----------
  newSlide('SPLIT', 'Product');
  orbs({ violet: [2.5, 7.5, 5.0], coral: [11.2, 2.6, 5.6], sun: [8.6, 0.4, 2.3] });
  phone(9.7, 0.95, 'poll', { alt: 'Group venue poll screen wireframe', name: '!!pphone', scr: '!!pscreen' });
  kicker('TOGETHER · GROUP ROOMS');
  title([{ text: 'Decide as a group,', options: { breakLine: true } }, { text: 'without the group-chat chaos', options: {} }]);
  A('kicker', 'fade', 0, 500); A('title', 'float', 100, 700);
  T('room', [
    { text: 'Saturday Gang Outing', options: { fontSize: 20, bold: true, color: WHITE, breakLine: true } },
    { text: '4 friends · Sat 3:30 PM · up to ₹800 each', options: { fontSize: 14, color: MUTED, paraSpaceBefore: 2 } },
  ], { x: 0.6, y: 2.38, w: 5.4, h: 0.85 });
  A('room', 'fade', 400, 500);
  [['SK', CYAN], ['VM', BLUE], ['AR', ICE], ['RS', SKY]].forEach(([t, col], i) => {
    const x = 6.2 + i * 0.5;
    circle('av' + i, x, 2.45, 0.62, col, { line: { color: BG, width: 2 } });
    T('av' + i + '_t', t, { x, y: 2.45, w: 0.62, h: 0.62, fontSize: 13, bold: true, color: col === BLUE ? WHITE : BG, align: 'center', valign: 'middle' });
    A(['av' + i, 'av' + i + '_t'], 'pop', 600 + i * 130, 450, K);
  });
  card('poll', 0.6, 3.4, 8.2, 1.8);
  label('poll_l', 'POLL · WHERE SHOULD WE GO?', 0.85, 3.56, 6, ICE);
  A(['poll', 'poll_l'], 'float', 1200, 700);
  [['Go-karting', 0.75, CYAN, '3 votes'], ['Bowling', 0.25, BLUE, '1 vote'], ['VR arena', 0, BLUE, '0 votes']].forEach(([n, f, col, v], i) => {
    const y = 3.98 + i * 0.4;
    T('o' + i, n, { x: 0.85, y, w: 2.5, h: 0.32, fontSize: 15, bold: i === 0, valign: 'middle' });
    box('ot' + i, pres.ShapeType.roundRect, { x: 3.45, y: y + 0.06, w: 3.95, h: 0.2, rectRadius: 0.1, fill: { color: LINE }, line: { type: 'none' } });
    T('ov' + i, v, { x: 7.5, y, w: 1.05, h: 0.32, fontSize: 14, color: MUTED, align: 'right', valign: 'middle' });
    A(['o' + i, 'ot' + i, 'ov' + i], 'fade', 1600 + i * 120, 400);
    if (f > 0) {
      box('of' + i, pres.ShapeType.roundRect, { x: 3.45, y: y + 0.06, w: 3.95 * f, h: 0.2, rectRadius: 0.1, fill: { color: col }, line: { type: 'none' } });
      A('of' + i, 'wipe', 2000 + i * 200, 1000);
    }
  });
  card('split', 0.6, 5.4, 8.2, 1.0);
  {
    const ics = await iconCircle('split_ic', 0.85, 5.6, 0.6, AQUA, md.MdPayments);
    T('split_t', [
      { text: 'Split ₹3,400 four ways', options: { fontSize: 18, bold: true, color: WHITE, breakLine: true } },
      { text: '₹850 each · WhatsApp reminders to pay', options: { fontSize: 14, color: MUTED, paraSpaceBefore: 2 } },
    ], { x: 1.7, y: 5.5, w: 4.9, h: 0.85 });
    T('col_l', '2 of 4 paid', { x: 6.75, y: 5.55, w: 1.8, h: 0.3, fontSize: 12, bold: true, color: AQUA, align: 'right' });
    box('col_t', pres.ShapeType.roundRect, { x: 6.75, y: 5.95, w: 1.8, h: 0.16, rectRadius: 0.08, fill: { color: LINE }, line: { type: 'none' } });
    box('col_f', pres.ShapeType.roundRect, { x: 6.75, y: 5.95, w: 0.9, h: 0.16, rectRadius: 0.08, fill: { color: AQUA }, line: { type: 'none' } });
    A(['split', ...ics, 'split_t', 'col_l', 'col_t'], 'float', 2700, 700);
    A('col_f', 'wipe', 3200, 900);
  }
  s.addNotes('Group rooms replace the group chat. The organiser invites friends, everyone votes on venues and times, and the plan locks when the group agrees. Payment splits automatically, with reminders for anyone who has not paid, and the organiser can cover the rest to hold the slot. Example data is from the wireframes.');

  // ---------- 8. Rewards ----------
  newSlide('SPLIT', 'Product');
  orbs({ violet: [0.6, 0.9, 4.0], coral: [3.5, 7.7, 4.5], sun: [11.0, 3.3, 5.8] });
  phone(9.7, 0.95, 'rewards', { alt: 'Rewards dashboard screen wireframe', name: '!!pphone', scr: '!!pscreen' });
  kicker('EARN · REWARDS');
  title('Rewards that bring friends back');
  A('kicker', 'fade', 0, 500); A('title', 'float', 100, 700);
  card('lvl', 0.6, 2.4, 8.2, 1.65);
  {
    const ics = await iconCircle('lvl_ic', 0.85, 2.82, 0.8, ICE, md.MdMilitaryTech);
    T('lvl_t', 'Level 04 · Speed Demon', { x: 1.9, y: 2.6, w: 4.0, h: 0.42, fontSize: 20, bold: true });
    T('lvl_x', '2,630 / 3,000 XP', { x: 5.55, y: 2.63, w: 3.0, h: 0.38, fontSize: 16, bold: true, color: ICE, align: 'right' });
    box('xp_t', pres.ShapeType.roundRect, { x: 1.9, y: 3.18, w: 6.65, h: 0.24, rectRadius: 0.12, fill: { color: LINE }, line: { type: 'none' } });
    box('xp_f', pres.ShapeType.roundRect, { x: 1.9, y: 3.18, w: 6.65 * 0.877, h: 0.24, rectRadius: 0.12, fill: { color: ICE }, line: { type: 'none' } });
    T('lvl_c', '370 XP to Level 05: Master Racer', { x: 1.9, y: 3.52, w: 6.65, h: 0.3, fontSize: 13, color: MUTED });
    A(['lvl', ...ics, 'lvl_t', 'lvl_x', 'xp_t'], 'float', 400, 700);
    A('xp_f', 'wipe', 1000, 1600);
    A('lvl_c', 'fade', 2400, 500);
  }
  {
    const tiles = [[md.MdMilitaryTech, BLUE, 'XP is status', 'Unlocks levels and perks. Never spent.'], [md.MdAccountBalanceWallet, AQUA, 'Credits are cash', 'Wallet credits redeem against bookings.']];
    for (let i = 0; i < 2; i++) {
      const [ic, col, h, b] = tiles[i]; const x = 0.6 + i * 4.2, y = 4.3;
      card('tile' + i, x, y, 4.0, 1.25);
      const ics = await iconCircle('tile' + i + 'ic', x + 0.25, y + 0.3, 0.6, col, ic);
      T('tile' + i + '_t', [
        { text: h, options: { fontSize: 17, bold: true, color: WHITE, breakLine: true } },
        { text: b, options: { fontSize: 14, color: MUTED, paraSpaceBefore: 2 } },
      ], { x: x + 1.05, y: y + 0.18, w: 2.8, h: 1.0 });
      A(['tile' + i, ...ics, 'tile' + i + '_t'], 'float', 1600 + i * 250, 700);
    }
  }
  {
    const pills = [[md.MdFlag, 'Missions', 1.75], [md.MdWorkspacePremium, 'Badges', 1.6], [md.MdGroupAdd, 'Referrals', 1.8], [md.MdLeaderboard, 'Leaderboard', 2.05]];
    let x = 0.6;
    for (let i = 0; i < pills.length; i++) {
      const [ic, t, w] = pills[i];
      box('pl' + i, pres.ShapeType.roundRect, { x, y: 5.85, w, h: 0.5, rectRadius: 0.25, fill: { color: CARD }, line: { color: ICE, width: 1 } });
      await img('pl' + i + '_i', ic, HEX.accent2, x + 0.17, 5.96, 0.28);
      T('pl' + i + '_t', t, { x: x + 0.52, y: 5.85, w: w - 0.6, h: 0.5, fontSize: 15, bold: true, valign: 'middle' });
      A(['pl' + i, 'pl' + i + '_i', 'pl' + i + '_t'], 'pop', 2300 + i * 150, 450, K);
      x += w + 0.15;
    }
  }
  s.addNotes('Every visit earns XP, which moves people up levels with perks like discounts and priority holds. XP is status only; spendable credits sit in a separate wallet. Missions, badges, referrals and a leaderboard give friends a reason to come back and bring others.');

  // ---------- 9. Partner app ----------
  newSlide('CONTENT', 'Venues', 'Venues');
  orbs({ violet: [6.7, 4.2, 8.5], coral: [13.1, 7.1, 4.0], sun: [0.1, 0.4, 3.0] });
  kicker('FOR VENUES');
  title('A partner app that runs the whole venue');
  A('kicker', 'fade', 0, 500); A('title', 'float', 100, 700);
  {
    const mods = [
      [md.MdSell, 'Listings & pricing', 'Activities, packages and combo deals'],
      [md.MdCalendarMonth, 'Slots & capacity', 'Weekly hours, peak pricing, blocked dates'],
      [md.MdEventAvailable, 'Bookings', 'Confirm, reschedule, cancel and refund'],
      [md.MdQrCodeScanner, 'QR check-in', 'Scan passes, add walk-ins, track no-shows'],
      [md.MdSensors, 'Live status', 'Post the crowd level and wait customers see'],
      [md.MdCampaign, 'Promotions', 'Off-peak deals, coupons and group offers'],
      [md.MdInsights, 'Analytics & payouts', 'Revenue, demand insights and settlements'],
      [md.MdBadge, 'Staff & roles', 'Invite staff, set permissions, plan shifts'],
    ];
    const tw = (12.13 - 3 * 0.3) / 4, th = 1.95;
    for (let i = 0; i < 8; i++) {
      const col = i % 4, row = Math.floor(i / 4); const x = 0.6 + col * (tw + 0.3), y = 2.35 + row * (th + 0.25);
      const [ic, h, b] = mods[i];
      card('m' + i, x, y, tw, th);
      const ics = await iconCircle('m' + i + 'ic', x + 0.25, y + 0.25, 0.6, [CYAN, BLUE, ICE, AQUA][(col + row) % 4], ic);
      T('m' + i + '_t', [
        { text: h, options: { fontSize: 17, bold: true, color: WHITE, breakLine: true } },
        { text: b, options: { fontSize: 14, color: MUTED, paraSpaceBefore: 3 } },
      ], { x: x + 0.25, y: y + 0.98, w: tw - 0.45, h: 0.92 });
      A(['m' + i, ...ics, 'm' + i + '_t'], 'pop', 500 + (col + row) * 180 + row * 60, 550);
    }
  }
  s.addNotes('The partner app is a full operating system for a venue, not just a booking inbox: onboarding and verification, listings and pricing, slots and capacity, bookings, QR check-in and walk-ins, live status, promotions, analytics and payouts, and staff permissions. 88 screens are designed.');

  // ---------- 10. Flywheel ----------
  newSlide('CONTENT', 'Venues');
  orbs({ violet: [12.6, 7.2, 4.2], coral: [6.67, 4.55, 6.5], sun: [12.9, 0.9, 2.6] });
  kicker('WHY IT COMPOUNDS');
  title('Every booking makes the next plan better');
  A('kicker', 'fade', 0, 500); A('title', 'float', 100, 700);
  {
    const cx = 6.67, cy = 4.55, R = 1.75, nd = 0.85;
    ring('wheel', cx, cy, 2 * R, MUTED, 'dash', 1.75, 35);
    circle('!!hub', cx - 0.8, cy - 0.8, 1.6, CARD, { line: { color: CYAN, width: 1.5 } });
    T('hub_t', [{ text: 'hangout', options: {} }, { text: '.', options: { color: CYAN } }], { x: cx - 0.8, y: cy - 0.8, w: 1.6, h: 1.6, fontSize: 20, bold: true, align: 'center', valign: 'middle', fontFace: HEAD });
    A('wheel', 'fade', 300, 600); A(['!!hub', 'hub_t'], 'pop', 400, 600);
    const nodes = [
      [0, CYAN, md.MdGroups, 'More friends plan here', 'The planner and group rooms make hangout the default.', [7.75, 2.45, 4.98, 0.85], 'left'],
      [90, BLUE, md.MdEventAvailable, 'More bookings for venues', 'Prepaid slots and fewer no-shows.', [8.95, 4.17, 3.78, 0.85], 'left'],
      [180, ICE, md.MdSensors, 'Venues share live data and deals', 'Crowd levels, waits and off-peak offers.', [7.75, 5.92, 4.98, 0.85], 'left'],
      [270, AQUA, md.MdAutoAwesome, 'Smarter, cheaper plans', 'Itineraries that skip queues and fit the budget.', [0.6, 4.17, 3.75, 0.85], 'right'],
    ];
    for (let i = 0; i < 4; i++) {
      const [deg, col, ic, h, b, [x, y, w, hh], align] = nodes[i];
      const a = deg * Math.PI / 180, nx = cx + R * Math.sin(a), ny = cy - R * Math.cos(a);
      const ics = await iconCircle('w' + i, nx - nd / 2, ny - nd / 2, nd, col, ic);
      T('w' + i + '_t', [
        { text: h, options: { fontSize: 17, bold: true, color: WHITE, breakLine: true } },
        { text: b, options: { fontSize: 14, color: MUTED, paraSpaceBefore: 2 } },
      ], { x, y, w, h: hh, align });
      const t = 800 + i * 450;
      A(ics, 'pop', t, 500); A('w' + i + '_t', 'float', t + 150, 600);
      const ca = (deg + 45) * Math.PI / 180, chx = cx + R * Math.sin(ca), chy = cy - R * Math.cos(ca);
      circle('ch' + i + '_b', chx - 0.22, chy - 0.22, 0.44, BG);
      box('ch' + i, pres.ShapeType.triangle, { x: chx - 0.08, y: chy - 0.13, w: 0.16, h: 0.26, fill: { color: CYAN }, line: { type: 'none' }, rotate: deg + 135 }); // points clockwise
      A(['ch' + i + '_b', 'ch' + i], 'fade', t + 300, 400);
    }
    A('wheel', 'spin', 2800, 40000);
  }
  s.addNotes('This is a two-sided flywheel. More people planning on hangout means more bookings for venues. Venues then have a reason to keep live status and deals up to date, which makes plans faster and cheaper, which brings in more people.');

  // ---------- 11. Market size ----------
  newSlide('CONTENT', 'Market', 'Market');
  orbs({ violet: [3.1, 4.4, 6.6], coral: [12.8, 1.2, 3.8], sun: [11.6, 7.3, 3.0] });
  kicker('MARKET SIZE');
  title('A ₹8,400 Cr market growing 11% a year');
  A('kicker', 'fade', 0, 500); A('title', 'float', 100, 700);
  {
    const mx = 3.1, base = 6.45;
    circle('!!hub', mx - 2.1, base - 4.2, 4.2, CARD, { line: { color: CYAN, width: 1.5 } });
    circle('sam', mx - 1.45, base - 2.9, 2.9, BLUE, { fill: { color: BLUE, transparency: 45 }, line: { color: BLUE, width: 1.5 } });
    circle('som', mx - 0.8, base - 1.6, 1.6, CYAN);
    const val = (name, tag, v, y, h, size, tagColor) => T(name, [
      { text: tag, options: { fontSize: 12, bold: true, color: tagColor, charSpacing: 2, breakLine: true } },
      { text: v, options: { fontSize: size, bold: true, color: WHITE, fontFace: HEAD } },
    ], { x: mx - 1.3, y, w: 2.6, h, align: 'center', valign: 'middle' });
    val('tam_t', 'TAM', '₹8,400 Cr', 2.42, 0.95, 26, MUTED);
    val('sam_t', 'SAM', '₹5,000 Cr', 3.68, 0.95, 24, WHITE);
    val('som_t', 'SOM', '₹12 Cr', 5.2, 0.9, 22, WHITE);
    A(['sam', 'sam_t'], 'pop', 500, 700, K); A(['som', 'som_t'], 'pop', 900, 700, K);
    const rows = [
      [BLUE, 'TAM · Indoor amusement centres in India', '₹8,400 Cr in 2024, heading to ₹15,600 Cr by 2030 (11.3% a year)', 'Source: ANAROCK–IAAPI, 2026'],
      [BLUE, 'SAM · Top 8 cities, Hyderabad included', 'About 60% of indoor amusement centres sit in the top 8 cities: roughly ₹5,000 Cr', 'Source: JLL, 2024; share applied to TAM is our estimate'],
      [CYAN, 'SOM · Hyderabad, years 2–3', '100 partner venues × ₹1 L of bookings a month = ₹12 Cr GMV, about ₹1 Cr revenue at 8%', 'Our target'],
    ];
    for (let i = 0; i < rows.length; i++) {
      const [col, h, b, src] = rows[i]; const y = 2.3 + i * 1.15;
      circle('mr' + i + '_d', 6.2, y + 0.09, 0.2, col, i === 1 ? { fill: { color: BLUE, transparency: 45 }, line: { color: BLUE, width: 1.5 } } : {});
      T('mr' + i, [
        { text: h, options: { fontSize: 17, bold: true, color: WHITE, breakLine: true } },
        { text: b, options: { fontSize: 14, color: MUTED, paraSpaceBefore: 2, breakLine: true } },
        { text: src, options: { fontSize: 11, color: MUTED, italic: true, paraSpaceBefore: 2 } },
      ], { x: 6.6, y, w: 6.13, h: 1.08 });
      A(['mr' + i + '_d', 'mr' + i], 'float', 600 + i * 400, 700);
    }
    card('proof', 6.2, 5.8, 6.53, 0.68);
    const ics = await iconCircle('proof_ic', 6.4, 5.93, 0.42, AQUA, md.MdTrendingUp);
    T('proof_t', "Going out is already a habit: District's net order value hit ₹3,259 Cr in one quarter, up 58% year on year (Eternal, Q2 FY27).", { x: 7.0, y: 5.86, w: 5.6, h: 0.58, fontSize: 13, color: WHITE, valign: 'middle' });
    A(['proof', ...ics, 'proof_t'], 'float', 1900, 700);
  }
  s.addNotes('Market size. TAM: indoor amusement centres in India were worth about 8,400 crore rupees in 2024 and are projected to reach 15,600 crore by 2030, per the ANAROCK and IAAPI report from 2026. SAM: JLL counts about 60 percent of these centres in the top eight cities, Hyderabad included, which puts the serviceable market at roughly 5,000 crore; applying that share to revenue is our estimate. SOM is our own target for Hyderabad: 100 partner venues each booking about one lakh a month through hangout. Proof that the habit exists: District, Eternal\'s going-out app, did 3,259 crore of net order value in Q2 FY27, up 58 percent. Check these figures against the primary reports before sharing the deck.');

  // ---------- 12. Business model ----------
  newSlide('CONTENT', 'Business', 'Business');
  orbs({ violet: [8.2, 1.6, 4.2], coral: [2.4, 6.9, 5.5], sun: [12.8, 6.6, 3.0] });
  kicker('BUSINESS MODEL');
  title('We earn when venues fill their slots');
  A('kicker', 'fade', 0, 500); A('title', 'float', 100, 700);
  card('rv0', 0.6, 2.4, 3.85, 4.0);
  T('rv0_n', '8%', { x: 0.95, y: 2.6, w: 3.2, h: 1.2, fontSize: 72, bold: true, color: CYAN, fontFace: HEAD, valign: 'bottom' });
  T('rv0_t', [
    { text: 'Booking commission', options: { fontSize: 20, bold: true, color: WHITE, breakLine: true } },
    { text: "Charged on each booking's subtotal and itemised in the partner's settlement report, with no hidden deductions.", options: { fontSize: 15, color: MUTED, paraSpaceBefore: 6 } },
  ], { x: 0.95, y: 3.95, w: 3.2, h: 2.3 });
  A(['rv0', 'rv0_t'], 'float', 400, 700); A('rv0_n', 'pop', 700, 700, K);
  card('rv1', 4.75, 2.4, 3.85, 4.0);
  {
    const ics = await iconCircle('rv1ic', 5.1, 2.7, 1.1, ICE, md.MdCampaign);
    T('rv1_t', [
      { text: 'Promoted placement', options: { fontSize: 20, bold: true, color: WHITE, breakLine: true } },
      { text: 'Venues pay to feature offers on the home screen, in search results and in the off-peak deals carousel.', options: { fontSize: 15, color: MUTED, paraSpaceBefore: 6 } },
    ], { x: 5.1, y: 3.95, w: 3.2, h: 2.3 });
    A(['rv1', 'rv1_t'], 'float', 700, 700); A(ics, 'pop', 1000, 600);
  }
  label('why', 'WHY VENUES SAY YES', 8.95, 2.45, 3.78, ICE);
  A('why', 'fade', 1300, 400);
  {
    const items = ['Fill quiet hours with off-peak deals', 'Prepaid bookings and QR check-in cut no-shows', 'See demand, revenue and customer insights', 'Get clear, itemised payouts'];
    for (let i = 0; i < items.length; i++) {
      const y = 2.95 + i * 0.85;
      const ics = await iconCircle('y' + i, 8.95, y + 0.02, 0.36, AQUA, md.MdCheck, 0.62);
      T('y' + i + '_t', items[i], { x: 9.45, y, w: 3.28, h: 0.7, fontSize: 15 });
      A([...ics, 'y' + i + '_t'], 'float', 1500 + i * 200, 600);
    }
  }
  s.addNotes('Two revenue streams, both designed into the partner app. First, a commission on every booking: the settlement screen in the wireframes specifies 8 percent on the booking subtotal, itemised for the venue. Second, paid promotion: venues can boost offers on the home screen, in search and in the off-peak deals carousel. Venues say yes because we fill quiet hours, cut no-shows and give them data they do not have today.');

  // ---------- 13. Competition ----------
  newSlide('CONTENT', 'Business');
  orbs({ violet: [12.6, 0.9, 4.5], coral: [5.25, 4.3, 4.6], sun: [0.3, 7.1, 3.0] });
  kicker('COMPETITION');
  title('Others sell tickets. We plan the whole outing');
  A('kicker', 'fade', 0, 500); A('title', 'float', 100, 700);
  {
    const cols = ['hangout', 'District', 'BookMyShow', 'Playo / Hudle', 'Google Maps'];
    const x0 = 4.4, cw = (12.73 - x0) / cols.length, rows = [
      ['Activity venues', 'arcades, karting, VR, turf'],
      ['Live crowd & wait', 'posted by the venue'],
      ['Multi-stop planner', 'built around time and budget'],
      ['Group polls + split pay', 'decide and pay together'],
    ];
    // y = yes, n = not found, [p, caption] = partly
    const V = [
      ['y', 'y', 'y', 'y'],
      ['y', 'n', 'n', ['p', 'dining only']],
      ['y', 'n', 'n', 'n'],
      [['p', 'sports only'], 'n', 'n', ['p', 'Hudle only']],
      [['p', 'listings only'], ['p', 'estimated'], 'n', 'n'],
    ];
    const ry = (r) => 3.0 + r * 0.75, rh = 0.75;
    for (let r = 0; r <= rows.length; r++) {
      s.addShape(pres.ShapeType.line, { objectName: 'hl' + r, x: 0.6, y: ry(r), w: 12.13, h: 0, line: { color: LINE, width: 1 } });
      A('hl' + r, 'wipe', 600 + r * 120, 600);
    }
    card('hcol', x0 + 0.08, 2.3, cw - 0.16, 3.85, { fill: { color: CARD }, line: { color: CYAN, width: 1.5 } });
    A('hcol', 'fade', 300, 600);
    for (let c = 0; c < cols.length; c++) {
      const cx = x0 + cw * c;
      T('ch' + c, c === 0 ? [{ text: 'hangout', options: {} }, { text: '.', options: { color: CYAN } }] : cols[c],
        { x: cx, y: 2.4, w: cw, h: 0.5, fontSize: 15, bold: true, color: c === 0 ? WHITE : MUTED, align: 'center', valign: 'middle' });
      A('ch' + c, 'fade', 400 + c * 120, 500);
    }
    for (let r = 0; r < rows.length; r++) {
      const y = ry(r), t0 = 1100 + r * 380;
      T('rl' + r, [
        { text: rows[r][0], options: { fontSize: 16, bold: true, color: WHITE, breakLine: true } },
        { text: rows[r][1], options: { fontSize: 12, color: MUTED } },
      ], { x: 0.6, y, w: 3.7, h: rh, valign: 'middle' });
      A('rl' + r, 'float', t0, 600);
      for (let c = 0; c < cols.length; c++) {
        const v = V[c][r], cx = x0 + cw * c + cw / 2, cy = y + rh / 2, id = 'mk' + r + '_' + c, tm = t0 + 150 + c * 80;
        if (v === 'y') {
          const d = c === 0 ? 0.42 : 0.36;
          const ics = await iconCircle(id, cx - d / 2, cy - d / 2, d, c === 0 ? CYAN : BLUE, md.MdCheck, 0.62);
          A(ics, 'pop', tm, 450, K);
        } else if (v === 'n') {
          T(id, '–', { x: cx - 0.4, y: cy - 0.2, w: 0.8, h: 0.4, fontSize: 18, bold: true, color: MUTED, align: 'center', valign: 'middle' });
          A(id, 'fade', tm, 400, K);
        } else {
          circle(id + '_c', cx - 0.15, cy - 0.27, 0.3, BG, { fill: { type: 'none' }, line: { color: ICE, width: 1.75 } });
          circle(id + '_d', cx - 0.06, cy - 0.18, 0.12, ICE);
          T(id + '_t', v[1], { x: cx - cw / 2, y: cy + 0.06, w: cw, h: 0.24, fontSize: 11, color: MUTED, align: 'center' });
          A([id + '_c', id + '_d', id + '_t'], 'pop', tm, 450, K);
        }
      }
    }
    T('legend', [
      { text: '●', options: { color: BLUE } }, { text: '  Yes      ', options: {} },
      { text: '◉', options: { color: ICE } }, { text: '  Partly      ', options: {} },
      { text: '–', options: { bold: true } }, { text: '  Not found in public information, Dec 2026', options: {} },
    ], { x: 0.6, y: 6.3, w: 9, h: 0.3, fontSize: 12, color: MUTED });
    A('legend', 'fade', 2900, 500);
  }
  s.addNotes('Competition. District, Eternal\'s going-out app, is the closest threat: it already lists game zones and sports courts in Hyderabad and added bill splitting for dining in 2026. BookMyShow has an activities tab but is built around selling tickets. Playo and Hudle book sports courts and turfs only. Google Maps estimates busyness from location data, but venues cannot post it. None of them plans a multi-stop outing around a time and budget, or lets venues post live crowd and wait. Marks reflect public information as of December 2026.');

  // ---------- 14. Progress ----------
  newSlide('CONTENT', 'Traction', 'Traction');
  orbs({ violet: [3.0, 3.6, 6.2], coral: [12.1, 1.8, 4.2], sun: [9.1, 7.3, 2.8] });
  kicker('WHERE WE ARE');
  title('Both apps are designed end to end');
  A('kicker', 'fade', 0, 500); A('title', 'float', 100, 700);
  [['155', CYAN, 'screens designed: 67 customer, 88 partner'], ['19', ICE, 'flows and modules mapped end to end'], ['2', BLUE, 'connected apps: one for friends, one for venues']].forEach(([n, col, l], i) => {
    const x = 0.6 + i * 4.15;
    T('k' + i, n, { x, y: 2.2, w: 3.8, h: 1.1, fontSize: 66, bold: true, color: col, fontFace: HEAD, valign: 'bottom' });
    T('k' + i + '_l', l, { x, y: 3.35, w: 3.6, h: 0.6, fontSize: 15, color: MUTED });
    A('k' + i, 'pop', 400 + i * 250, 700, K); A('k' + i + '_l', 'fade', 600 + i * 250, 500);
  });
  {
    const groups = [
      [md.MdPhoneIphone, CYAN, 'Customer app · 10 flows', ['Onboarding', 'Search & map', 'Venue details', 'Outing planner', 'Group rooms', 'Booking & payment', 'Visit & check-in', 'Rewards', 'Memories', 'Profile & settings']],
      [md.MdStorefront, BLUE, 'Partner app · 9 modules', ['Onboarding & verification', 'Listing & pricing', 'Slots & capacity', 'Bookings', 'Check-in & walk-ins', 'Live status', 'Promotions', 'Analytics & payouts', 'Staff & roles']],
    ];
    for (let g = 0; g < 2; g++) {
      const [ic, col, h, items] = groups[g]; const x = 0.6 + g * 6.23, y = 4.2, t0 = 1400 + g * 700;
      card('fl' + g, x, y, 5.9, 2.4);
      const ics = await iconCircle('fl' + g + 'ic', x + 0.25, y + 0.2, 0.42, col, ic);
      T('fl' + g + '_h', h, { x: x + 0.8, y: y + 0.2, w: 4.8, h: 0.42, fontSize: 17, bold: true, valign: 'middle' });
      A(['fl' + g, ...ics, 'fl' + g + '_h'], 'float', t0, 600);
      for (let i = 0; i < items.length; i++) {
        const cx = x + 0.3 + Math.floor(i / 5) * 2.85, cy = y + 0.8 + (i % 5) * 0.29;
        await img('fl' + g + '_k' + i, md.MdCheck, HEX.accent4, cx, cy + 0.03, 0.18);
        T('fl' + g + '_i' + i, items[i], { x: cx + 0.27, y: cy, w: 2.5, h: 0.26, fontSize: 14, color: WHITE, valign: 'middle' });
        A(['fl' + g + '_k' + i, 'fl' + g + '_i' + i], 'fade', t0 + 350 + i * 70, 350);
      }
    }
  }
  s.addNotes('Where we are today: both apps are designed end to end, 155 screens across every customer flow and every partner module, so the round goes straight into building.');

  // ---------- 15. Team ----------
  newSlide('CONTENT', 'Team', 'Team');
  orbs({ violet: [6.7, 7.7, 7.0], coral: [0.4, 1.0, 3.8], sun: [12.9, 1.3, 3.0] });
  kicker('TEAM');
  title('The people building hangout');
  A('kicker', 'fade', 0, 500); A('title', 'float', 100, 700);
  {
    const people = [
      ['Founder name', 'Co-founder & CEO', 'Add a line on your background: past roles, launches or domain expertise.'],
      ['Co-founder name', 'Co-founder & CTO', "Add a line on what they've built: apps shipped, scale handled, tech stack."],
      ['Advisor name', 'Advisor or first hire', 'Add a line on why they matter: operator experience, investors or venue network.'],
    ];
    for (let i = 0; i < 3; i++) {
      const [n, r, b] = people[i]; const x = 0.6 + i * 4.15, y = 2.4, t0 = 400 + i * 250;
      card('tm' + i, x, y, 3.83, 3.95);
      circle('tm' + i + '_a', x + 0.35, y + 0.35, 1.3, BG, { line: { color: [CYAN, BLUE, ICE][i], width: 1.5, dashType: 'dash' } });
      await img('tm' + i + '_p', md.MdPerson, HEX.lt2, x + 0.6, y + 0.6, 0.8);
      T('tm' + i + '_t', [
        { text: n, options: { fontSize: 22, bold: true, color: WHITE, breakLine: true } },
        { text: r, options: { fontSize: 15, bold: true, color: [CYAN, BLUE, ICE][i], paraSpaceBefore: 4, breakLine: true } },
        { text: b, options: { fontSize: 14, color: MUTED, paraSpaceBefore: 10 } },
      ], { x: x + 0.35, y: y + 1.9, w: 3.15, h: 1.9 });
      A('tm' + i, 'float', t0, 700); A(['tm' + i + '_a', 'tm' + i + '_p'], 'pop', t0 + 200, 550, K); A('tm' + i + '_t', 'float', t0 + 350, 700);
    }
  }
  s.addNotes('Team: replace the placeholder names, roles and one-line backgrounds with the real team. Lead with what makes this team the right one to build hangout: shipping consumer apps, knowing the venue business, or a network of venue owners in Hyderabad.');

  // ---------- 16. The ask ----------
  newSlide('CONTENT', 'Ask', 'Ask');
  orbs({ violet: [12.2, 6.6, 5.0], coral: [2.2, 3.2, 5.6], sun: [8.4, 0.4, 2.6] });
  kicker('THE ASK');
  title('Fund the launch in Hyderabad');
  A('kicker', 'fade', 0, 500); A('title', 'float', 100, 700);
  T('ask_n', '₹75 L', { x: 0.6, y: 2.1, w: 5.8, h: 1.4, fontSize: 88, bold: true, color: CYAN, fontFace: HEAD, valign: 'bottom' });
  T('ask_l', 'Angel round · about 12 months of runway', { x: 0.6, y: 3.55, w: 6.0, h: 0.4, fontSize: 18, color: WHITE });
  A('ask_n', 'pop', 400, 800, K); A('ask_l', 'fade', 900, 500);
  label('uof', 'USE OF FUNDS', 0.6, 4.25, 4, MUTED);
  A('uof', 'fade', 1200, 400);
  {
    const segs = [[0.5, CYAN, '₹37.5 L', 'Product & engineering'], [0.2, BLUE, '₹15 L', 'Venue partnerships & ops'], [0.2, ICE, '₹15 L', 'Launch marketing & community'], [0.1, AQUA, '₹7.5 L', 'Legal, infra & buffer']];
    let x = 0.6;
    for (let i = 0; i < segs.length; i++) {
      const [f, col, amt, lab] = segs[i]; const w = 6.0 * f, t0 = 1400 + i * 420;
      box('seg' + i, pres.ShapeType.rect, { x, y: 4.62, w, h: 0.42, fill: { color: col }, line: { color: BG, width: 1.5 } });
      T('seg' + i + '_p', Math.round(f * 100) + '%', { x, y: 4.62, w, h: 0.42, fontSize: 13, bold: true, color: col === BLUE ? WHITE : BG, align: 'center', valign: 'middle' });
      const lx = 0.6 + (i % 2) * 3.05, ly = 5.3 + Math.floor(i / 2) * 0.62;
      circle('lg' + i + '_d', lx, ly + 0.07, 0.2, col);
      T('lg' + i, [
        { text: amt, options: { fontSize: 16, bold: true, color: WHITE, breakLine: true } },
        { text: lab, options: { fontSize: 13, color: MUTED } },
      ], { x: lx + 0.32, y: ly, w: 2.65, h: 0.6 });
      A(['seg' + i, 'seg' + i + '_p'], 'wipe', t0, 450); A(['lg' + i + '_d', 'lg' + i], 'fade', t0 + 150, 450);
      x += w;
    }
  }
  card('ms', 7.0, 2.35, 5.73, 4.15);
  label('ms_l', 'WHAT THIS ROUND GETS US TO', 7.35, 2.6, 5, ICE);
  A(['ms', 'ms_l'], 'float', 1000, 700);
  box('ms_line', pres.ShapeType.rect, { x: 7.48, y: 3.3, w: 0.04, h: 2.3, fill: { color: LINE }, line: { type: 'none' } });
  A('ms_line', 'fade', 1500, 600);
  [['MONTHS 1–5', 'Build the MVP of both apps', CYAN], ['MONTHS 5–8', 'Pilot with 25 venues around Kondapur', BLUE], ['MONTH 12', '2,000 bookings a month, ready for the next round', ICE]].forEach(([when, what, col], i) => {
    const y = 3.15 + i * 1.08, t0 = 1700 + i * 450;
    circle('mst' + i, 7.35, y + 0.08, 0.3, col, { line: { color: BG, width: 2 } });
    T('mst' + i + '_t', [
      { text: when, options: { fontSize: 12, bold: true, color: col, charSpacing: 2, breakLine: true } },
      { text: what, options: { fontSize: 17, bold: true, color: WHITE, paraSpaceBefore: 2 } },
    ], { x: 7.9, y, w: 4.6, h: 0.95 });
    A('mst' + i, 'pop', t0, 450, K); A('mst' + i + '_t', 'float', t0 + 100, 600);
  });
  s.addNotes('The ask: a 75 lakh angel round, about 12 months of runway. Half goes to product and engineering to build both apps; the rest funds venue partnerships, launch marketing and a buffer. Milestones: MVP in five months, a pilot with 25 venues around Kondapur by month eight, and 2,000 bookings a month by month twelve, which sets up the pre-seed raise. The split and milestones are a proposal to adjust.');

  // ---------- 17. Closing ----------
  newSlide('CLOSING', 'Close', 'Close');
  orbs({ violet: [1.8, 0.9, 6.5], coral: [11.6, 6.8, 7.5], sun: [11.0, 0.8, 3.0] });
  ring('!!ring', 6.67, 3.45, 5.4, MUTED, 'dash', 1.5, 55);
  ring('!!ring2', 6.67, 3.45, 4.1, BLUE, 'sysDot', 2, 30);
  kicker('THANK YOU');
  title('Step out, together.');
  s.addText([{ text: 'hangout', options: { bold: true, color: WHITE } }, { text: '.', options: { bold: true, color: CYAN } }, { text: '  Discover, plan and book outings with friends.', options: {} }], { placeholder: 'subtitle', objectName: 'subtitle', bullet: false });
  A('!!ring', 'spin', 0, 60000); A('!!ring2', 'spin', 0, 45000, { reverse: true });
  A('kicker', 'fade', 200, 500); A('title', 'pop', 400, 800); A('subtitle', 'float', 1000, 800);
  for (let i = 0; i < 9; i++) {
    const d = 0.6, x = 6.67 - (9 * d + 8 * 0.25) / 2 + i * (d + 0.25);
    const names = await iconCircle('e' + i, x, 5.35, d, CYCLE[i % 4], ACT[i][0]);
    A(names, 'pop', 1500 + i * 100, 450);
  }
  s.addNotes('Thank you. hangout gets friends out of the house and fills venues when they need it most. Happy to take questions.');

  addCameraCopies();
  retime();
  await pres.writeFile({ fileName: OUT });
  fs.writeFileSync(path.join(BUILD, 'scene.json'), JSON.stringify({ THEME, LAYOUTS, SCENE, ANIM, TRANS: TRANS.map((t) => ({ dur: t.dur })) }));
}

// ===================================================================================
// Camera copies + light streaks
const NOCOPY = ['!!orb', '!!grid', '!!vig', '!!fx'];
// Placeholders become plain text boxes when copied, carrying the layout's position and style.
function resolve(ob, master) {
  if (ob.kind !== 'text' || !ob.opts.placeholder) return ob;
  const ph = LAYOUTS[master].objects.find((x) => x.placeholder && x.placeholder.options.name === ob.opts.placeholder).placeholder.options;
  const o = Object.assign({}, ph, ob.opts);
  delete o.placeholder; delete o.name; delete o.type;
  if (ph.type === 'title' && !o.fontFace) o.fontFace = HEAD;
  o.isTextBox = true;
  return { kind: 'text', text: ob.text, opts: o };
}
function transformed(ob, t) {
  const o = clone(ob.opts), a = t.a;
  Object.assign(o, onRect(t, o));
  let text = clone(ob.text);
  if (a !== 1) {
    const sc = (x) => { if (x) for (const k of ['fontSize', 'charSpacing', 'paraSpaceBefore']) if (typeof x[k] === 'number') x[k] *= a; };
    sc(o);
    if (Array.isArray(text)) text.forEach((r) => sc(r.options));
    if (o.line && o.line.type !== 'none') o.line.width = (o.line.width ?? 0.75) * a;
    if (typeof o.rectRadius === 'number') o.rectRadius *= a;
  }
  return { kind: ob.kind, shape: ob.shape, text, opts: o };
}
// Is anything of this object inside the frame? (A hollow ring that encloses the whole frame is not.)
function visible(ob) {
  const o = ob.opts, m = 0.03;
  if (o.x > SW - m || o.y > SH - m || o.x + o.w < m || o.y + o.h < m) return false;
  if (ob.shape === 'ellipse' && (!o.fill || o.fill.type === 'none')) {
    const cx = o.x + o.w / 2, cy = o.y + o.h / 2, r = Math.min(o.w, o.h) / 2;
    const far = Math.max(...[[0, 0], [SW, 0], [0, SH], [SW, SH]].map(([px, py]) => Math.hypot(px - cx, py - cy)));
    if (far < r - 0.1) return false;
  }
  return true;
}
function emit(N, ob, extra = {}) {
  const R = REG[N], name = ob.opts.objectName;
  if (R.names.has(name)) throw new Error(`slide ${N + 1}: duplicate copy ${name}`);
  R.names.add(name);
  R.rec.objects.push(Object.assign({ kind: ob.kind, shape: ob.shape, text: clone(ob.text), opts: clone(ob.opts) }, extra));
  if (ob.kind === 'text') R.orig.addText(ob.text, ob.opts);
  else if (ob.kind === 'shape') R.orig.addShape(ob.shape, ob.opts);
  else R.orig.addImage(ob.opts);
}
let seed = 7;
const rnd = (lo, hi) => { seed = (seed * 16807) % 2147483647; return lo + (hi - lo) * (seed / 2147483647); };
function addCameraCopies() {
  const home = SCENE.map((sc) => sc.objects.slice()); // originals only
  const names = home.map((objs) => new Set(objs.map((o) => o.opts.objectName)));
  const builds = ANIM.map((list) => new Set(list.filter((e) => ENTR.has(e.fx)).map((e) => e.name)));
  let copies = 0;
  for (let n = 0; n < TRANS.length; n++) {
    const tr = TRANS[n];
    const copy = (from, to, tAll, tText, skipBuilds) => {
      for (const raw of home[from]) {
        const nm = raw.opts.objectName;
        if (NOCOPY.some((p) => nm.startsWith(p)) || names[to].has(nm)) continue;
        if (skipBuilds && builds[from].has(nm)) continue; // it builds on screen after the camera arrives
        const ob = resolve(raw, SCENE[from].master);
        if (!visible(ob)) continue;
        const c = transformed(ob, ob.kind === 'text' && tText ? tText : tAll);
        if (visible(c)) continue; // still in frame after the move: let Morph fade it instead
        emit(to, c, { ghost: true }); copies++;
      }
    };
    copy(n, n + 1, tr.exit, tr.exitText, false);
    if (tr.entry) copy(n + 1, n, tr.entry, tr.entryText, true);
    // light streaks that overtake the camera
    if (tr.dir) {
      for (let k = 0; k < 3; k++) {
        const len = rnd(5, 9), th = len / 40, lead = rnd(0, 4), trail = rnd(0, 4);
        const img = { kind: 'image', opts: { path: path.join(ASSETS, tr.dir === 'h' ? 'streak_h.png' : 'streak_v.png'), objectName: `!!fx${n}_${k}`, altText: '' } };
        const at = (o) => ({ kind: 'image', opts: Object.assign(clone(img.opts), o) });
        if (tr.dir === 'h') {
          const y = rnd(0.6, SH - 0.8);
          emit(n, at({ x: SW + 0.2 + lead, y, w: len, h: th }), { ghost: true });
          emit(n + 1, at({ x: -len - 0.2 - trail, y, w: len, h: th }), { ghost: true });
        } else {
          const x = rnd(0.8, SW - 0.8);
          emit(n, at({ x, y: SH + 0.2 + lead, w: th, h: len }), { ghost: true });
          emit(n + 1, at({ x, y: -len - 0.2 - trail, w: th, h: len }), { ghost: true });
        }
      }
    }
  }
  console.log(`camera copies: ${copies}`);
}
// Builds that remain start soon after the camera lands.
function retime() {
  for (let N = 1; N < ANIM.length; N++) {
    const first = ANIM[N].filter((e) => !LOOP.has(e.fx)).map((e) => e.delay);
    if (!first.length) continue;
    const shift = Math.min(...first) - 250;
    if (shift > 0) for (const e of ANIM[N]) e.delay = Math.max(0, e.delay - shift);
  }
}

// ===================================================================================
// Post-process: Morph transitions + timing trees.
const MORPH = (dur) => `<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main" xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" Requires="p159"><p:transition spd="slow" p14:dur="${dur}"><p159:morph option="byObject"/></p:transition></mc:Choice><mc:Fallback><p:transition spd="slow"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>`;

function shapeIndex(xml) {
  const map = {};
  const re = /<p:cNvPr id="(\d+)" name="([^"]*)"/g;
  let m;
  while ((m = re.exec(xml))) {
    const before = xml.slice(0, m.index);
    const kinds = { sp: before.lastIndexOf('<p:sp>'), pic: before.lastIndexOf('<p:pic>'), cxnSp: before.lastIndexOf('<p:cxnSp>') };
    const kind = Object.entries(kinds).sort((a, b) => b[1] - a[1])[0][0];
    if (map[m[2]]) map[m[2]].dup = true; else map[m[2]] = { id: m[1], kind };
  }
  return map;
}

function timingXml(effects, shapes, slideNo) {
  let id = 4;
  const nid = () => ++id;
  const grp = {};
  const bld = [];
  const parts = [];
  for (const e of effects) {
    const sh = shapes[e.name];
    if (!sh) throw new Error(`slide ${slideNo}: no shape named ${e.name}`);
    if (sh.dup) throw new Error(`slide ${slideNo}: shape name ${e.name} is not unique`);
    const spid = sh.id;
    const g = grp[spid] = (grp[spid] === undefined ? 0 : grp[spid] + 1);
    if (sh.kind === 'sp') bld.push(`<p:bldP spid="${spid}" grpId="${g}" animBg="1"/>`);
    const tgt = `<p:tgtEl><p:spTgt spid="${spid}"/></p:tgtEl>`;
    const eid = nid();
    const setVis = () => `<p:set><p:cBhvr><p:cTn id="${nid()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>${tgt}<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>`;
    const fade = (d) => `<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="${nid()}" dur="${d}"/>${tgt}</p:cBhvr></p:animEffect>`;
    const val = (v) => (typeof v === 'number' ? `<p:fltVal val="${v}"/>` : `<p:strVal val="${v}"/>`);
    const anim = (attr, tavs, d, extra = '') => `<p:anim calcmode="lin" valueType="num"><p:cBhvr additive="base"><p:cTn id="${nid()}" dur="${d}" fill="hold"${extra}/>${tgt}<p:attrNameLst><p:attrName>${attr}</p:attrName></p:attrNameLst></p:cBhvr><p:tavLst>${tavs.map(([tm, v]) => `<p:tav tm="${tm}"><p:val>${val(v)}</p:val></p:tav>`).join('')}</p:tavLst></p:anim>`;
    let preset, kids, extraAttr = '';
    const d = e.dur;
    switch (e.fx) {
      case 'fade':
        preset = 'presetID="10" presetClass="entr" presetSubtype="0"';
        kids = setVis() + fade(d);
        break;
      case 'float': // Float In (up), eased
        preset = 'presetID="42" presetClass="entr" presetSubtype="0"';
        kids = setVis() + fade(d) + anim('ppt_x', [[0, '#ppt_x'], [100000, '#ppt_x']], d) + anim('ppt_y', [[0, '#ppt_y+.06'], [100000, '#ppt_y']], d, ' decel="100000"');
        break;
      case 'pop': // Zoom with a small overshoot
        preset = 'presetID="53" presetClass="entr" presetSubtype="16"';
        kids = setVis() + anim('ppt_w', [[0, 0], [70000, '#ppt_w*1.08'], [100000, '#ppt_w']], d) + anim('ppt_h', [[0, 0], [70000, '#ppt_h*1.08'], [100000, '#ppt_h']], d) + fade(Math.round(d * 0.6));
        break;
      case 'wipe': // Wipe from left
        preset = 'presetID="22" presetClass="entr" presetSubtype="8"';
        kids = setVis() + `<p:animEffect transition="in" filter="wipe(left)"><p:cBhvr><p:cTn id="${nid()}" dur="${d}"/>${tgt}</p:cBhvr></p:animEffect>`;
        break;
      case 'spin': // endless slow rotation
        preset = 'presetID="8" presetClass="emph" presetSubtype="0"';
        extraAttr = ' repeatCount="indefinite"';
        kids = `<p:animRot by="${e.opts.reverse ? -21600000 : 21600000}"><p:cBhvr><p:cTn id="${nid()}" dur="${d}" fill="hold"/>${tgt}<p:attrNameLst><p:attrName>r</p:attrName></p:attrNameLst></p:cBhvr></p:animRot>`;
        break;
      case 'pulse': // endless grow/shrink
        preset = 'presetID="6" presetClass="emph" presetSubtype="0"';
        extraAttr = ' repeatCount="indefinite" autoRev="1"';
        kids = `<p:animScale><p:cBhvr><p:cTn id="${nid()}" dur="${d}" fill="hold"/>${tgt}</p:cBhvr><p:by x="220000" y="220000"/></p:animScale>`;
        break;
      default:
        throw new Error('unknown fx ' + e.fx);
    }
    parts.push(`<p:par><p:cTn id="${eid}" ${preset}${extraAttr} fill="hold" grpId="${g}" nodeType="withEffect"><p:stCondLst><p:cond delay="${e.delay}"/></p:stCondLst><p:childTnLst>${kids}</p:childTnLst></p:cTn></p:par>`);
  }
  return `<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst><p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst><p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>${parts.join('')}</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq></p:childTnLst></p:cTn></p:par></p:tnLst>${bld.length ? `<p:bldLst>${bld.join('')}</p:bldLst>` : ''}</p:timing>`;
}

// pptxgenjs names every placeholder "Text 0"; give them stable names (layout order: kicker, title, subtitle)
// so animations can target them and Morph pairs titles across slides.
const PH_NAMES = { 100: 'kicker', 101: 'title', 102: 'subtitle' };
function namePlaceholders(xml, slideNo) {
  return xml.replace(/<p:sp>[\s\S]*?<\/p:sp>/g, (blk) => {
    const m = blk.match(/<p:ph\s[^>]*idx="(\d+)"/);
    if (!m || !PH_NAMES[m[1]]) return blk;
    const nm = slideNo ? `!!s${slideNo}.${PH_NAMES[m[1]]}` : PH_NAMES[m[1]];
    return blk.replace(/(<p:cNvPr id="\d+" name=")[^"]*"/, (_, head) => `${head}${nm}"`);
  });
}
// pptxgenjs writes one media file per picture use; keep one copy of each and point every slide at it.
async function dedupeMedia(zip) {
  const crypto = require('crypto');
  const keep = new Map(), alias = {};
  for (const m of Object.keys(zip.files).filter((n) => n.startsWith('ppt/media/') && !zip.files[n].dir).sort()) {
    const h = crypto.createHash('sha1').update(await zip.file(m).async('nodebuffer')).digest('hex');
    if (keep.has(h)) { alias[m.slice(10)] = keep.get(h).slice(10); zip.remove(m); } else keep.set(h, m);
  }
  for (const r of Object.keys(zip.files).filter((n) => n.endsWith('.rels'))) {
    const xml = await zip.file(r).async('string');
    const out = xml.replace(/Target="\.\.\/media\/([^"]+)"/g, (s, f) => (alias[f] ? `Target="../media/${alias[f]}"` : s));
    if (out !== xml) zip.file(r, out);
  }
  console.log(`media: kept ${keep.size}, removed ${Object.keys(alias).length} duplicates`);
}

async function animate(file) {
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  for (const part of Object.keys(zip.files).filter((n) => /^ppt\/slideLayouts\/slideLayout\d+\.xml$/.test(n))) {
    zip.file(part, namePlaceholders(await zip.file(part).async('string')));
  }
  let total = 0;
  for (let i = 0; i < ANIM.length; i++) {
    const part = `ppt/slides/slide${i + 1}.xml`;
    let xml = namePlaceholders(await zip.file(part).async('string'), i + 1);
    if (xml.includes('<p:timing') || xml.includes('<p:transition')) throw new Error(part + ' already has timing/transition');
    const shapes = shapeIndex(xml);
    const timing = ANIM[i].length ? timingXml(ANIM[i], shapes, i + 1) : '';
    total += ANIM[i].length;
    const anchor = xml.includes('</p:clrMapOvr>') ? '</p:clrMapOvr>' : '</p:cSld>';
    xml = xml.replace(anchor, anchor + MORPH(i === 0 ? 1000 : TRANS[i - 1].dur) + timing);
    zip.file(part, xml);
  }
  await dedupeMedia(zip);
  fs.writeFileSync(file, await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  console.log(`animated ${ANIM.length} slides, ${total} effects`);
}

(async () => {
  await build();
  await animate(OUT);
  await applyTheme(OUT, THEME);
  console.log('wrote', OUT);
})().catch((e) => { console.error(e); process.exit(1); });
