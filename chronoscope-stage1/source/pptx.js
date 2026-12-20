// Minimal, fully controlled PPTX writer: native gradients, custom geometry, vector icons,
// embedded video with autoplay, Morph transitions and hand-built animation timing.
// Units: px on a 1920x1080 canvas (1 px = 6350 EMU, 1 px = 0.5 pt).
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const JSZip = require('jszip');
const svgpath = require('svgpath');

const EMU = 6350, W = 1920, H = 1080;
const E = (px) => Math.round(px * EMU);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const FONTS = {
  disp: { face: 'Inter Display', b: 1 },
  bold: { face: 'Inter', b: 1 },
  semi: { face: 'Inter SemiBold', b: 0 },
  body: { face: 'Inter', b: 0 },
  mono: { face: 'Inter', b: 0 },
};

// ---------- paint ----------
function clr(c, a) {
  const hex = String(c).replace('#', '').toUpperCase();
  return a === undefined || a >= 1 ? `<a:srgbClr val="${hex}"/>` : `<a:srgbClr val="${hex}"><a:alpha val="${Math.round(a * 100000)}"/></a:srgbClr>`;
}
function fillXml(f) {
  if (f === undefined || f === null || f === 'none') return '<a:noFill/>';
  if (typeof f === 'string') return `<a:solidFill>${clr(f)}</a:solidFill>`;
  if (f.c) return `<a:solidFill>${clr(f.c, f.a)}</a:solidFill>`;
  const gs = f.stops.map(([p, c, a]) => `<a:gs pos="${Math.round(p * 100000)}">${clr(c, a)}</a:gs>`).join('');
  if (f.rad) return `<a:gradFill flip="none" rotWithShape="1"><a:gsLst>${gs}</a:gsLst><a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path><a:tileRect/></a:gradFill>`;
  // f.lin: CSS-like angle in degrees (0 = left->right, 90 = top->bottom)
  return `<a:gradFill flip="none" rotWithShape="1"><a:gsLst>${gs}</a:gsLst><a:lin ang="${Math.round(((f.lin || 0) % 360) * 60000)}" scaled="0"/><a:tileRect/></a:gradFill>`;
}
function lineXml(l) {
  if (!l) return '<a:ln><a:noFill/></a:ln>';
  const dash = l.dash ? `<a:prstDash val="${l.dash === true ? 'dash' : l.dash}"/>` : '';
  const cap = l.cap === 'round' || l.round ? ' cap="rnd"' : '';
  return `<a:ln w="${E(l.w || 1)}"${cap}>${fillXml(l.a !== undefined ? { c: l.c, a: l.a } : l.c)}${dash}<a:round/></a:ln>`;
}
const SHADOWS = {
  card: { blur: 48, dist: 12, a: 0.08 },
  soft: { blur: 28, dist: 6, a: 0.07 },
  float: { blur: 90, dist: 30, a: 0.18 },
  phone: { blur: 110, dist: 40, a: 0.22 },
  glow: { blur: 40, dist: 0, a: 0.35, c: '34C759' },
};
function effXml(sh) {
  if (!sh) return '';
  const s = typeof sh === 'string' ? SHADOWS[sh] : sh;
  return `<a:effectLst><a:outerShdw blurRad="${E(s.blur)}" dist="${E(s.dist)}" dir="5400000" algn="ctr" rotWithShape="0">${clr(s.c || '0B1A2B', s.a)}</a:outerShdw></a:effectLst>`;
}
function xfrm(o) {
  const rot = o.rot ? ` rot="${Math.round(o.rot * 60000)}"` : '';
  const flip = (o.flipH ? ' flipH="1"' : '') + (o.flipV ? ' flipV="1"' : '');
  return `<a:xfrm${rot}${flip}><a:off x="${E(o.x)}" y="${E(o.y)}"/><a:ext cx="${Math.max(1, E(o.w))}" cy="${Math.max(1, E(o.h))}"/></a:xfrm>`;
}
function geomXml(o) {
  const g = o.geom || (o.k === 'oval' ? 'ellipse' : o.r ? 'roundRect' : 'rect');
  if (g === 'custom') return custGeom(o);
  let av = '';
  if (g === 'roundRect') {
    const adj = Math.min(50000, Math.round((o.r / Math.min(o.w, o.h)) * 100000));
    av = `<a:gd name="adj" fmla="val ${adj}"/>`;
  } else if (o.adj) {
    av = Object.entries(o.adj).map(([k, v]) => `<a:gd name="${k}" fmla="val ${Math.round(v)}"/>`).join('');
  }
  return `<a:prstGeom prst="${g}"><a:avLst>${av}</a:avLst></a:prstGeom>`;
}

// ---------- custom geometry from SVG paths ----------
// o.paths: [{d, fill:bool, stroke:bool}], o.vb: [vw, vh] (path coordinate space)
function custGeom(o) {
  const [vw, vh] = o.vb, K = 1000;
  const pw = Math.round(vw * K), ph = Math.round(vh * K);
  const P = (x, y) => `<a:pt x="${Math.round(x * K)}" y="${Math.round(y * K)}"/>`;
  const paths = o.paths.map((p) => {
    let out = '';
    let cx = 0, cy = 0, sx = 0, sy = 0;
    svgpath(p.d).abs().unarc().unshort().iterate((seg) => {
      const c = seg[0];
      if (c === 'M') { out += `<a:moveTo>${P(seg[1], seg[2])}</a:moveTo>`; cx = sx = seg[1]; cy = sy = seg[2]; }
      else if (c === 'L') { out += `<a:lnTo>${P(seg[1], seg[2])}</a:lnTo>`; cx = seg[1]; cy = seg[2]; }
      else if (c === 'H') { out += `<a:lnTo>${P(seg[1], cy)}</a:lnTo>`; cx = seg[1]; }
      else if (c === 'V') { out += `<a:lnTo>${P(cx, seg[1])}</a:lnTo>`; cy = seg[1]; }
      else if (c === 'C') { out += `<a:cubicBezTo>${P(seg[1], seg[2])}${P(seg[3], seg[4])}${P(seg[5], seg[6])}</a:cubicBezTo>`; cx = seg[5]; cy = seg[6]; }
      else if (c === 'Q') { out += `<a:quadBezTo>${P(seg[1], seg[2])}${P(seg[3], seg[4])}</a:quadBezTo>`; cx = seg[3]; cy = seg[4]; }
      else if (c === 'Z' || c === 'z') { out += '<a:close/>'; cx = sx; cy = sy; }
    });
    const attrs = `w="${pw}" h="${ph}"${p.fill === false ? ' fill="none"' : ''}${p.stroke === false ? ' stroke="0"' : ''}`;
    return `<a:path ${attrs}>${out}</a:path>`;
  }).join('');
  return `<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/><a:rect l="0" t="0" r="r" b="b"/><a:pathLst>${paths}</a:pathLst></a:custGeom>`;
}

// lucide icon (24x24, stroke) -> list of path d strings
const ICON_DIR = path.join(path.dirname(require.resolve('lucide-static/package.json')), 'icons');
const iconCache = {};
function iconPaths(name) {
  if (iconCache[name]) return iconCache[name];
  const svg = fs.readFileSync(path.join(ICON_DIR, name + '.svg'), 'utf8');
  const out = [];
  const attr = (tag, a) => { const m = tag.match(new RegExp(`\\s${a}="([^"]*)"`)); return m ? parseFloat(m[1]) : 0; };
  const attrS = (tag, a) => { const m = tag.match(new RegExp(`\\s${a}="([^"]*)"`)); return m ? m[1] : ''; };
  for (const m of svg.matchAll(/<(path|circle|rect|line|polyline|polygon|ellipse)\b[^>]*>/g)) {
    const t = m[0], k = m[1];
    if (k === 'path') out.push(attrS(t, 'd'));
    else if (k === 'circle' || k === 'ellipse') {
      const cx = attr(t, 'cx'), cy = attr(t, 'cy'), rx = k === 'circle' ? attr(t, 'r') : attr(t, 'rx'), ry = k === 'circle' ? rx : attr(t, 'ry');
      out.push(`M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`);
    } else if (k === 'rect') {
      const x = attr(t, 'x'), y = attr(t, 'y'), w = attr(t, 'width'), h = attr(t, 'height'), r = Math.min(attr(t, 'rx'), w / 2, h / 2);
      out.push(r ? `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
        : `M${x} ${y}H${x + w}V${y + h}H${x}Z`);
    } else if (k === 'line') out.push(`M${attr(t, 'x1')} ${attr(t, 'y1')}L${attr(t, 'x2')} ${attr(t, 'y2')}`);
    else if (k === 'polyline' || k === 'polygon') {
      const pts = attrS(t, 'points').trim().split(/[\s,]+/).map(Number);
      let d = `M${pts[0]} ${pts[1]}`;
      for (let i = 2; i < pts.length; i += 2) d += `L${pts[i]} ${pts[i + 1]}`;
      out.push(k === 'polygon' ? d + 'Z' : d);
    }
  }
  iconCache[name] = out;
  return out;
}

// ---------- text ----------
function runXml(r, base) {
  const f = FONTS[r.f || base.f || 'body'];
  const sz = Math.round((r.sz || base.sz) * 50);
  const ls = r.ls !== undefined ? r.ls : base.ls || 0; // em
  const spc = ls ? ` spc="${Math.round(ls * (r.sz || base.sz) * 0.5 * 100)}"` : '';
  const b = (r.b !== undefined ? r.b : f.b) ? ' b="1"' : ' b="0"';
  const it = r.i ? ' i="1"' : '';
  const cap = r.caps || base.caps ? ' cap="all"' : '';
  const col = r.c || base.c || '0B1A2B';
  const a = r.a !== undefined ? r.a : base.a;
  return `<a:r><a:rPr lang="en-IN" sz="${sz}"${b}${it}${cap}${spc} dirty="0"><a:solidFill>${clr(col, a)}</a:solidFill><a:latin typeface="${f.face}"/><a:ea typeface="${f.face}"/><a:cs typeface="${f.face}"/></a:rPr><a:t>${esc(r.t)}</a:t></a:r>`;
}
function txBody(o) {
  const base = { f: o.f, sz: o.sz, c: o.c, ls: o.ls, caps: o.caps, a: o.a };
  const runs = typeof o.t === 'string' || typeof o.t === 'number' ? [{ t: String(o.t) }] : o.t || [];
  // split into paragraphs on '\n'
  const paras = [[]];
  for (const r of runs) {
    const parts = String(r.t).split('\n');
    parts.forEach((p, i) => { if (i > 0) paras.push([]); if (p.length) paras[paras.length - 1].push(Object.assign({}, r, { t: p })); });
  }
  const algn = { l: 'l', c: 'ctr', r: 'r' }[o.align || 'l'];
  const anchor = { t: 't', m: 'ctr', b: 'b' }[o.va || 't'];
  let lnSpc = '';
  if (o.lhPx) lnSpc = `<a:lnSpc><a:spcPts val="${Math.round(o.lhPx * 0.5 * 100)}"/></a:lnSpc>`;
  else if (o.lh) lnSpc = `<a:lnSpc><a:spcPct val="${Math.round((o.lh / 1.2) * 100000)}"/></a:lnSpc>`;
  const spcB = o.pGap ? `<a:spcBef><a:spcPts val="${Math.round(o.pGap * 0.5 * 100)}"/></a:spcBef>` : '<a:spcBef><a:spcPts val="0"/></a:spcBef>';
  const ps = paras.map((p, i) => {
    const pPr = `<a:pPr algn="${algn}">${lnSpc}${i ? spcB : '<a:spcBef><a:spcPts val="0"/></a:spcBef>'}<a:buNone/></a:pPr>`;
    const end = `<a:endParaRPr lang="en-IN" sz="${Math.round((o.sz || 18) * 50)}" dirty="0"/>`;
    return `<a:p>${pPr}${p.map((r) => runXml(r, base)).join('')}${end}</a:p>`;
  }).join('');
  const ins = o.inset || [0, 0, 0, 0];
  return `<p:txBody><a:bodyPr wrap="${o.nowrap ? 'none' : 'square'}" lIns="${E(ins[3])}" tIns="${E(ins[0])}" rIns="${E(ins[1])}" bIns="${E(ins[2])}" anchor="${anchor}" rtlCol="0"><a:noAutofit/></a:bodyPr><a:lstStyle/>${ps}</p:txBody>`;
}
const emptyTx = '<p:txBody><a:bodyPr rtlCol="0" anchor="ctr"/><a:lstStyle/><a:p><a:pPr algn="ctr"/><a:endParaRPr lang="en-IN" dirty="0"/></a:p></p:txBody>';

// ---------- slide model ----------
class Slide {
  constructor(deck, opts = {}) {
    this.deck = deck; this.els = []; this.rels = []; this.fx = []; this.notes = opts.notes || '';
    this.transition = opts.transition || { type: 'morph', dur: 900 };
    this.bg = opts.bg || 'FFFFFF';
    this.hold = opts.hold || 4000; // preview-video dwell (ms after transition)
    this.meta = opts.meta || {};
  }
  add(el) {
    if (!el.name) throw new Error('element needs a name');
    if (this.els.some((e) => e.name === el.name)) throw new Error(`duplicate name ${el.name}`);
    this.els.push(el);
    return el.name;
  }
  anim(name, fx, delay = 0, dur = 600, opts = {}) { this.fx.push(Object.assign({ name, fx, delay, dur }, opts)); return name; }
}

class Deck {
  constructor() { this.slides = []; this.media = new Map(); }
  slide(opts) { const s = new Slide(this, opts); this.slides.push(s); return s; }
  mediaFile(file) {
    const buf = fs.readFileSync(file);
    const h = crypto.createHash('sha1').update(buf).digest('hex');
    if (!this.media.has(h)) this.media.set(h, { file, buf, name: `media${this.media.size + 1}${path.extname(file).toLowerCase()}` });
    return this.media.get(h).name;
  }
}

function serializeSlide(s, n) {
  let id = 1;
  const ids = {}; // name -> {id, kind}
  const rels = [{ id: 'rId1', type: 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout', target: '../slideLayouts/slideLayout1.xml' }];
  const rel = (type, target, mode) => { const r = { id: `rId${rels.length + 1}`, type, target, mode }; rels.push(r); return r.id; };
  const IMG = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/image';

  const ser = (o) => {
    const sid = ++id;
    const nm = esc(o.name);
    const descr = o.alt ? ` descr="${esc(o.alt)}"` : '';
    const hl = o.link ? `<a:hlinkClick r:id="${rel('http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink', o.link, 'External')}"/>` : '';
    const cnv = (extra = '') => `<p:cNvPr id="${sid}" name="${nm}"${descr}${extra}>${hl}</p:cNvPr>`;
    if (o.k === 'group') {
      ids[o.name] = { id: sid, kind: 'grp' };
      const kids = o.kids.map(ser).join('');
      const g = `<a:xfrm${o.rot ? ` rot="${Math.round(o.rot * 60000)}"` : ''}><a:off x="${E(o.x)}" y="${E(o.y)}"/><a:ext cx="${E(o.w)}" cy="${E(o.h)}"/><a:chOff x="${E(o.x)}" y="${E(o.y)}"/><a:chExt cx="${E(o.w)}" cy="${E(o.h)}"/></a:xfrm>`;
      return `<p:grpSp><p:nvGrpSpPr><p:cNvPr id="${sid}" name="${nm}"${descr}/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr>${g}</p:grpSpPr>${kids}</p:grpSp>`;
    }
    if (o.k === 'pic') {
      ids[o.name] = { id: sid, kind: 'pic' };
      const png = rel(IMG, '../media/' + s.deck.mediaFile(o.src));
      let ext = '';
      if (o.svg) {
        const sv = rel(IMG, '../media/' + s.deck.mediaFile(o.svg));
        ext = `<a:extLst><a:ext uri="{96DAC541-7B7A-43D3-8B79-37D633B846F1}"><asvg:svgBlip xmlns:asvg="http://schemas.microsoft.com/office/drawing/2016/SVG/main" r:embed="${sv}"/></a:ext></a:extLst>`;
      }
      const alpha = o.op !== undefined && o.op < 1 ? `<a:alphaModFix amt="${Math.round(o.op * 100000)}"/>` : '';
      const crop = o.crop ? `<a:srcRect l="${Math.round(o.crop[0] * 100000)}" t="${Math.round(o.crop[1] * 100000)}" r="${Math.round(o.crop[2] * 100000)}" b="${Math.round(o.crop[3] * 100000)}"/>` : '';
      return `<p:pic><p:nvPicPr>${cnv()}<p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="${png}">${alpha}${ext}</a:blip>${crop}<a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>${xfrm(o)}${geomXml(o)}${o.line ? lineXml(o.line) : ''}${effXml(o.sh)}</p:spPr></p:pic>`;
    }
    if (o.k === 'video') {
      ids[o.name] = { id: sid, kind: 'video', dur: o.dur };
      const mf = s.deck.mediaFile(o.mp4);
      const vid = rel('http://schemas.openxmlformats.org/officeDocument/2006/relationships/video', '../media/' + mf);
      const med = rel('http://schemas.microsoft.com/office/2007/relationships/media', '../media/' + mf);
      const poster = rel(IMG, '../media/' + s.deck.mediaFile(o.poster));
      return `<p:pic><p:nvPicPr><p:cNvPr id="${sid}" name="${nm}"${descr}><a:hlinkClick r:id="" action="ppaction://media"/></p:cNvPr><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr><a:videoFile r:link="${vid}"/><p:extLst><p:ext uri="{DAA4B4D4-6D71-4841-9C94-3DE7FCFB9230}"><p14:media xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" r:embed="${med}"/></p:ext></p:extLst></p:nvPr></p:nvPicPr><p:blipFill><a:blip r:embed="${poster}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>${xfrm(o)}${geomXml(o)}</p:spPr></p:pic>`;
    }
    if (o.k === 'line') {
      ids[o.name] = { id: sid, kind: 'cxnSp' };
      const x = Math.min(o.x1, o.x2), y = Math.min(o.y1, o.y2), w = Math.abs(o.x2 - o.x1), h = Math.abs(o.y2 - o.y1);
      const flipH = o.x2 < o.x1, flipV = o.y2 < o.y1;
      return `<p:cxnSp><p:nvCxnSpPr><p:cNvPr id="${sid}" name="${nm}"/><p:cNvCxnSpPr/><p:nvPr/></p:nvCxnSpPr><p:spPr>${xfrm({ x, y, w, h, flipH, flipV })}<a:prstGeom prst="line"><a:avLst/></a:prstGeom>${lineXml({ c: o.c, w: o.w, dash: o.dash, a: o.a, round: o.round !== false })}</p:spPr></p:cxnSp>`;
    }
    // shapes: rect / oval / text / icon / path
    ids[o.name] = { id: sid, kind: 'sp' };
    let geo, fill, line, tx = emptyTx;
    if (o.k === 'icon') {
      geo = custGeom({ vb: [24, 24], paths: iconPaths(o.icon).map((d) => ({ d, fill: false })) });
      fill = '<a:noFill/>';
      line = `<a:ln w="${E((o.sw || 2) * o.s / 24)}" cap="rnd">${fillXml(o.c)}<a:round/></a:ln>`;
      o = Object.assign({}, o, { w: o.s, h: o.s });
    } else if (o.k === 'path') {
      geo = custGeom(o);
      fill = fillXml(o.fill);
      line = lineXml(o.line);
    } else {
      geo = geomXml(o);
      fill = fillXml(o.k === 'text' ? o.fill : o.fill);
      line = lineXml(o.line);
    }
    if (o.t !== undefined && o.t !== null) tx = txBody(o);
    const txBox = o.k === 'text' ? ' txBox="1"' : '';
    return `<p:sp><p:nvSpPr>${cnv()}<p:cNvSpPr${txBox}/><p:nvPr/></p:nvSpPr><p:spPr>${xfrm(o)}${geo}${fill}${line}${effXml(o.sh)}</p:spPr>${tx}</p:sp>`;
  };

  const body = s.els.map(ser).join('');
  const bg = s.bg ? `<p:bg><p:bgPr>${fillXml(s.bg)}<a:effectLst/></p:bgPr></p:bg>` : '';
  const tr = transitionXml(s.transition);
  const timing = timingXml(s.fx, ids, n);
  const xml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld>${bg}<p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>${body}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>${tr}${timing}</p:sld>`;
  return { xml, rels };
}

function transitionXml(t) {
  if (!t || t.type === 'none') return '';
  if (t.type === 'fade') return `<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" Requires="p14"><p:transition spd="slow" p14:dur="${t.dur}"><p:fade/></p:transition></mc:Choice><mc:Fallback><p:transition spd="slow"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>`;
  return `<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main" xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" Requires="p159"><p:transition spd="slow" p14:dur="${t.dur}"><p159:morph option="${t.option || 'byObject'}"/></p:transition></mc:Choice><mc:Fallback><p:transition spd="slow"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>`;
}

// ---------- animation timing ----------
function timingXml(effects, shapes, slideNo) {
  if (!effects.length) return '';
  let id = 4;
  const nid = () => ++id;
  const grp = {}, bld = [], parts = [], media = [];
  for (const e of effects) {
    const sh = shapes[e.name];
    if (!sh) throw new Error(`slide ${slideNo}: no shape named ${e.name}`);
    const spid = sh.id;
    const tgt = `<p:tgtEl><p:spTgt spid="${spid}"/></p:tgtEl>`;
    if (e.fx === 'play') {
      parts.push(`<p:par><p:cTn id="${nid()}" presetID="1" presetClass="mediacall" presetSubtype="0" fill="hold" nodeType="withEffect"><p:stCondLst><p:cond delay="${e.delay}"/></p:stCondLst><p:childTnLst><p:cmd type="call" cmd="playFrom(0.0)"><p:cBhvr><p:cTn id="${nid()}" dur="${sh.dur}" fill="hold"/>${tgt}</p:cBhvr></p:cmd></p:childTnLst></p:cTn></p:par>`);
      media.push(spid);
      continue;
    }
    const g = grp[spid] = grp[spid] === undefined ? 0 : grp[spid] + 1;
    if (sh.kind === 'sp' && !bld.some((b) => b.includes(`spid="${spid}" grpId="${g}"`))) bld.push(`<p:bldP spid="${spid}" grpId="${g}" animBg="1"/>`);
    const eid = nid();
    const d = e.dur;
    const setVis = () => `<p:set><p:cBhvr><p:cTn id="${nid()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>${tgt}<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>`;
    const fade = (dd) => `<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="${nid()}" dur="${dd}"/>${tgt}</p:cBhvr></p:animEffect>`;
    const val = (v) => (typeof v === 'number' ? `<p:fltVal val="${v}"/>` : `<p:strVal val="${v}"/>`);
    const anim = (attr, tavs, dd, extra = '') => `<p:anim calcmode="lin" valueType="num"><p:cBhvr additive="base"><p:cTn id="${nid()}" dur="${dd}" fill="hold"${extra}/>${tgt}<p:attrNameLst><p:attrName>${attr}</p:attrName></p:attrNameLst></p:cBhvr><p:tavLst>${tavs.map(([tm, v]) => `<p:tav tm="${tm}"><p:val>${val(v)}</p:val></p:tav>`).join('')}</p:tavLst></p:anim>`;
    const wipe = (dir, dd) => {
      const sub = { left: 8, right: 2, up: 1, down: 4 }[dir];
      const filt = { left: 'wipe(left)', right: 'wipe(right)', up: 'wipe(up)', down: 'wipe(down)' }[dir];
      return [`presetID="22" presetClass="entr" presetSubtype="${sub}"`, setVis() + `<p:animEffect transition="in" filter="${filt}"><p:cBhvr><p:cTn id="${nid()}" dur="${dd}"/>${tgt}</p:cBhvr></p:animEffect>`];
    };
    let preset, kids, extra = '';
    const dy = (e.dy !== undefined ? e.dy : 36) / H, dx = (e.dx || 0) / W;
    switch (e.fx) {
      case 'fade':
        preset = 'presetID="10" presetClass="entr" presetSubtype="0"'; kids = setVis() + fade(d); break;
      case 'rise':
        preset = 'presetID="42" presetClass="entr" presetSubtype="0"';
        kids = setVis() + fade(Math.round(d * 0.8)) + anim('ppt_x', [[0, dx ? `#ppt_x+${dx.toFixed(5)}` : '#ppt_x'], [100000, '#ppt_x']], d, ' decel="100000"') + anim('ppt_y', [[0, `#ppt_y+${dy.toFixed(5)}`], [100000, '#ppt_y']], d, ' decel="100000"');
        break;
      case 'scale': {
        const f0 = e.from !== undefined ? e.from : 0.94;
        preset = 'presetID="53" presetClass="entr" presetSubtype="16"';
        kids = setVis() + fade(Math.round(d * 0.7)) + anim('ppt_w', [[0, `#ppt_w*${f0}`], [100000, '#ppt_w']], d, ' decel="100000"') + anim('ppt_h', [[0, `#ppt_h*${f0}`], [100000, '#ppt_h']], d, ' decel="100000"');
        break;
      }
      case 'flip': // card flip: stretches open across from its centre line
        preset = 'presetID="17" presetClass="entr" presetSubtype="10"';
        kids = setVis() + fade(Math.round(d * 0.4)) + anim('ppt_w', [[0, 0], [100000, '#ppt_w']], d, ' decel="100000"') + anim('ppt_h', [[0, '#ppt_h'], [100000, '#ppt_h']], d);
        break;
      case 'pop':
        preset = 'presetID="53" presetClass="entr" presetSubtype="16"';
        kids = setVis() + anim('ppt_w', [[0, 0], [65000, '#ppt_w*1.1'], [100000, '#ppt_w']], d) + anim('ppt_h', [[0, 0], [65000, '#ppt_h*1.1'], [100000, '#ppt_h']], d) + fade(Math.round(d * 0.5));
        break;
      case 'wipe': [preset, kids] = wipe(e.dir || 'left', d); break;
      case 'wheel':
        preset = 'presetID="21" presetClass="entr" presetSubtype="1"';
        kids = setVis() + `<p:animEffect transition="in" filter="wheel(1)"><p:cBhvr><p:cTn id="${nid()}" dur="${d}"/>${tgt}</p:cBhvr></p:animEffect>`;
        break;
      case 'odo': // odometer strip: slide up from dy (px) to rest
        preset = 'presetID="42" presetClass="entr" presetSubtype="0"';
        kids = setVis() + anim('ppt_x', [[0, '#ppt_x'], [100000, '#ppt_x']], d) + anim('ppt_y', [[0, `#ppt_y+${dy.toFixed(6)}`], [100000, '#ppt_y']], d, ' accel="8000" decel="92000"');
        break;
      case 'spin':
        preset = 'presetID="8" presetClass="emph" presetSubtype="0"'; extra = ` repeatCount="${e.n ? e.n * 1000 : 'indefinite'}"`;
        kids = `<p:animRot by="${e.reverse ? -21600000 : 21600000}"><p:cBhvr><p:cTn id="${nid()}" dur="${d}" fill="hold"/>${tgt}<p:attrNameLst><p:attrName>r</p:attrName></p:attrNameLst></p:cBhvr></p:animRot>`;
        break;
      case 'pulse':
        preset = 'presetID="6" presetClass="emph" presetSubtype="0"'; extra = ` repeatCount="${e.n ? e.n * 1000 : 'indefinite'}" autoRev="1"`;
        kids = `<p:animScale><p:cBhvr><p:cTn id="${nid()}" dur="${d}" fill="hold" accel="50000" decel="50000"/>${tgt}</p:cBhvr><p:by x="${Math.round((e.by || 1.25) * 100000)}" y="${Math.round((e.by || 1.25) * 100000)}"/></p:animScale>`;
        break;
      case 'shake': // gentle horizontal shake (emphasis), settles back in place
        preset = 'presetID="32" presetClass="emph" presetSubtype="0"';
        kids = anim('ppt_x', [[0, '#ppt_x'], [16000, '#ppt_x+0.0035'], [33000, '#ppt_x-0.0035'], [50000, '#ppt_x+0.0025'], [67000, '#ppt_x-0.0025'], [84000, '#ppt_x+0.001'], [100000, '#ppt_x']], d);
        break;
      case 'out': // exit: fade out (or disappear when dur <= 1)
        preset = `presetID="${d > 1 ? 10 : 1}" presetClass="exit" presetSubtype="0"`;
        kids = (d > 1 ? `<p:animEffect transition="out" filter="fade"><p:cBhvr><p:cTn id="${nid()}" dur="${d}"/>${tgt}</p:cBhvr></p:animEffect>` : '') + `<p:set><p:cBhvr><p:cTn id="${nid()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="${Math.max(0, d - 1)}"/></p:stCondLst></p:cTn>${tgt}<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="hidden"/></p:to></p:set>`;
        break;
      default: throw new Error('unknown fx ' + e.fx);
    }
    parts.push(`<p:par><p:cTn id="${eid}" ${preset}${extra} fill="hold" grpId="${g}" nodeType="withEffect"><p:stCondLst><p:cond delay="${e.delay}"/></p:stCondLst><p:childTnLst>${kids}</p:childTnLst></p:cTn></p:par>`);
  }
  const mediaNodes = media.map((spid) => `<p:video><p:cMediaNode vol="0" mute="1"><p:cTn id="${nid()}" fill="hold" display="0"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst></p:cTn><p:tgtEl><p:spTgt spid="${spid}"/></p:tgtEl></p:cMediaNode></p:video>`).join('');
  return `<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst><p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst><p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>${parts.join('')}</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>${mediaNodes}</p:childTnLst></p:cTn></p:par></p:tnLst>${bld.length ? `<p:bldLst>${bld.join('')}</p:bldLst>` : ''}</p:timing>`;
}

// ---------- package parts ----------
const NS_A = 'http://schemas.openxmlformats.org/drawingml/2006/main';
const NS_R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const NS_P = 'http://schemas.openxmlformats.org/presentationml/2006/main';
const XMLH = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
function relsXml(rels) {
  return XMLH + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rels.map((r) => `<Relationship Id="${r.id}" Type="${r.type}" Target="${esc(r.target)}"${r.mode ? ` TargetMode="${r.mode}"` : ''}/>`).join('')}</Relationships>`;
}
function themeXml(name) {
  const c = { dk1: '0B1A2B', lt1: 'FFFFFF', dk2: '17324D', lt2: 'F5F7F6', a1: '34C759', a2: '1F8B3C', a3: '9BE3B0', a4: '0B1A2B', a5: '8494A7', a6: 'D5DDD8', h: '1F8B3C', fh: '17324D' };
  const font = (maj) => `<a:latin typeface="${maj ? 'Inter Display' : 'Inter'}"/><a:ea typeface=""/><a:cs typeface=""/>`;
  return XMLH + `<a:theme xmlns:a="${NS_A}" name="${name}"><a:themeElements><a:clrScheme name="chronoscope"><a:dk1><a:srgbClr val="${c.dk1}"/></a:dk1><a:lt1><a:srgbClr val="${c.lt1}"/></a:lt1><a:dk2><a:srgbClr val="${c.dk2}"/></a:dk2><a:lt2><a:srgbClr val="${c.lt2}"/></a:lt2><a:accent1><a:srgbClr val="${c.a1}"/></a:accent1><a:accent2><a:srgbClr val="${c.a2}"/></a:accent2><a:accent3><a:srgbClr val="${c.a3}"/></a:accent3><a:accent4><a:srgbClr val="${c.a4}"/></a:accent4><a:accent5><a:srgbClr val="${c.a5}"/></a:accent5><a:accent6><a:srgbClr val="${c.a6}"/></a:accent6><a:hlink><a:srgbClr val="${c.h}"/></a:hlink><a:folHlink><a:srgbClr val="${c.fh}"/></a:folHlink></a:clrScheme><a:fontScheme name="chronoscope"><a:majorFont>${font(1)}</a:majorFont><a:minorFont>${font(0)}</a:minorFont></a:fontScheme><a:fmtScheme name="Office"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="6350"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>`;
}
const SPTREE0 = '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>';
const lvl = (n) => `<a:lvl${n}pPr marL="0" algn="l" defTabSz="914400" rtl="0" eaLnBrk="1" latinLnBrk="0" hangingPunct="1"><a:defRPr sz="1800" kern="1200"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/><a:ea typeface="+mn-ea"/><a:cs typeface="+mn-cs"/></a:defRPr></a:lvl${n}pPr>`;
const lvls = () => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(lvl).join('');
function masterXml() {
  return XMLH + `<p:sldMaster xmlns:a="${NS_A}" xmlns:r="${NS_R}" xmlns:p="${NS_P}"><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:effectLst/></p:bgPr></p:bg><p:spTree>${SPTREE0}</p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle>${lvl(1)}</p:titleStyle><p:bodyStyle>${lvls()}</p:bodyStyle><p:otherStyle>${lvls()}</p:otherStyle></p:txStyles></p:sldMaster>`;
}
function layoutXml() {
  return XMLH + `<p:sldLayout xmlns:a="${NS_A}" xmlns:r="${NS_R}" xmlns:p="${NS_P}" preserve="1" userDrawn="1"><p:cSld name="Blank"><p:spTree>${SPTREE0}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`;
}
function notesMasterXml() {
  return XMLH + `<p:notesMaster xmlns:a="${NS_A}" xmlns:r="${NS_R}" xmlns:p="${NS_P}"><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg><p:spTree>${SPTREE0}<p:sp><p:nvSpPr><p:cNvPr id="2" name="Slide Image Placeholder 1"/><p:cNvSpPr><a:spLocks noGrp="1" noRot="1" noChangeAspect="1"/></p:cNvSpPr><p:nvPr><p:ph type="sldImg" idx="2"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x="381000" y="685800"/><a:ext cx="6096000" cy="3429000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln w="12700"><a:solidFill><a:prstClr val="black"/></a:solidFill></a:ln></p:spPr></p:sp><p:sp><p:nvSpPr><p:cNvPr id="3" name="Notes Placeholder 2"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="body" sz="quarter" idx="3"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x="685800" y="4343400"/><a:ext cx="5486400" cy="4114800"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr vert="horz" lIns="91440" tIns="45720" rIns="91440" bIns="45720" rtlCol="0"/><a:lstStyle/><a:p><a:endParaRPr lang="en-IN"/></a:p></p:txBody></p:sp></p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:notesStyle>${lvls()}</p:notesStyle></p:notesMaster>`;
}
function notesSlideXml(text) {
  const paras = String(text || '').split('\n').map((t) => `<a:p><a:r><a:rPr lang="en-IN" dirty="0"/><a:t>${esc(t)}</a:t></a:r></a:p>`).join('') || '<a:p><a:endParaRPr lang="en-IN"/></a:p>';
  return XMLH + `<p:notes xmlns:a="${NS_A}" xmlns:r="${NS_R}" xmlns:p="${NS_P}"><p:cSld><p:spTree>${SPTREE0}<p:sp><p:nvSpPr><p:cNvPr id="2" name="Slide Image Placeholder 1"/><p:cNvSpPr><a:spLocks noGrp="1" noRot="1" noChangeAspect="1"/></p:cNvSpPr><p:nvPr><p:ph type="sldImg"/></p:nvPr></p:nvSpPr><p:spPr/></p:sp><p:sp><p:nvSpPr><p:cNvPr id="3" name="Notes Placeholder 2"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="body" idx="1"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/>${paras}</p:txBody></p:sp></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:notes>`;
}

async function write(deck, out, { title = 'Presentation' } = {}) {
  const zip = new JSZip();
  const _f = zip.file.bind(zip); zip.file = (n, d, o = {}) => _f(n, d, Object.assign({ createFolders: false }, o));
  const N = deck.slides.length;
  const R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const slideParts = deck.slides.map((s, i) => serializeSlide(s, i + 1));
  const exts = new Set(['png']);
  for (const m of deck.media.values()) exts.add(path.extname(m.name).slice(1));
  const ctype = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', svg: 'image/svg+xml', mp4: 'video/mp4' };
  zip.file('[Content_Types].xml', XMLH + `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${[...exts].map((e) => `<Default Extension="${e}" ContentType="${ctype[e]}"/>`).join('')}<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/><Override PartName="/ppt/notesMasters/notesMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesMaster+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/><Override PartName="/ppt/theme/theme2.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/><Override PartName="/ppt/presProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presProps+xml"/><Override PartName="/ppt/viewProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.viewProps+xml"/><Override PartName="/ppt/tableStyles.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.tableStyles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>${deck.slides.map((_, i) => `<Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/><Override PartName="/ppt/notesSlides/notesSlide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesSlide+xml"/>`).join('')}</Types>`);
  zip.file('_rels/.rels', relsXml([
    { id: 'rId1', type: `${R}/officeDocument`, target: 'ppt/presentation.xml' },
    { id: 'rId2', type: 'http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties', target: 'docProps/core.xml' },
    { id: 'rId3', type: `${R}/extended-properties`, target: 'docProps/app.xml' },
  ]));
  const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  zip.file('docProps/core.xml', XMLH + `<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${esc(title)}</dc:title><dc:creator></dc:creator><cp:lastModifiedBy></cp:lastModifiedBy><cp:revision>1</cp:revision><dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${now}</dcterms:modified></cp:coreProperties>`);
  zip.file('docProps/app.xml', XMLH + `<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><TotalTime>0</TotalTime><Words>0</Words><Application>Microsoft Office PowerPoint</Application><PresentationFormat>Widescreen</PresentationFormat><Paragraphs>0</Paragraphs><Slides>${N}</Slides><Notes>${N}</Notes><HiddenSlides>0</HiddenSlides><MMClips>0</MMClips><ScaleCrop>false</ScaleCrop><LinksUpToDate>false</LinksUpToDate><SharedDoc>false</SharedDoc><HyperlinksChanged>false</HyperlinksChanged><AppVersion>16.0000</AppVersion></Properties>`);
  const presRels = [
    { id: 'rId1', type: `${R}/slideMaster`, target: 'slideMasters/slideMaster1.xml' },
    { id: 'rId2', type: `${R}/notesMaster`, target: 'notesMasters/notesMaster1.xml' },
    { id: 'rId3', type: `${R}/presProps`, target: 'presProps.xml' },
    { id: 'rId4', type: `${R}/viewProps`, target: 'viewProps.xml' },
    { id: 'rId5', type: `${R}/theme`, target: 'theme/theme1.xml' },
    { id: 'rId6', type: `${R}/tableStyles`, target: 'tableStyles.xml' },
  ];
  deck.slides.forEach((_, i) => presRels.push({ id: `rId${10 + i}`, type: `${R}/slide`, target: `slides/slide${i + 1}.xml` }));
  zip.file('ppt/_rels/presentation.xml.rels', relsXml(presRels));
  zip.file('ppt/presentation.xml', XMLH + `<p:presentation xmlns:a="${NS_A}" xmlns:r="${NS_R}" xmlns:p="${NS_P}" saveSubsetFonts="1" autoCompressPictures="0"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:notesMasterIdLst><p:notesMasterId r:id="rId2"/></p:notesMasterIdLst><p:sldIdLst>${deck.slides.map((_, i) => `<p:sldId id="${256 + i}" r:id="rId${10 + i}"/>`).join('')}</p:sldIdLst><p:sldSz cx="12192000" cy="6858000"/><p:notesSz cx="6858000" cy="9144000"/><p:defaultTextStyle>${lvls()}</p:defaultTextStyle></p:presentation>`);
  zip.file('ppt/presProps.xml', XMLH + `<p:presentationPr xmlns:a="${NS_A}" xmlns:r="${NS_R}" xmlns:p="${NS_P}"><p:extLst><p:ext uri="{E76CE94A-603C-4142-B9EB-6D1370010A27}"><p14:discardImageEditData xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" val="0"/></p:ext><p:ext uri="{D31A062A-798A-4329-ABDD-BBA856620510}"><p14:defaultImageDpi xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" val="2400"/></p:ext></p:extLst></p:presentationPr>`);
  zip.file('ppt/viewProps.xml', XMLH + `<p:viewPr xmlns:a="${NS_A}" xmlns:r="${NS_R}" xmlns:p="${NS_P}"><p:normalViewPr horzBarState="maximized"><p:restoredLeft sz="15000" autoAdjust="0"/><p:restoredTop sz="94660"/></p:normalViewPr><p:slideViewPr><p:cSldViewPr snapToGrid="0"><p:cViewPr varScale="1"><p:scale><a:sx n="100" d="100"/><a:sy n="100" d="100"/></p:scale><p:origin x="0" y="0"/></p:cViewPr><p:guideLst/></p:cSldViewPr></p:slideViewPr><p:gridSpacing cx="76200" cy="76200"/></p:viewPr>`);
  zip.file('ppt/tableStyles.xml', XMLH + `<a:tblStyleLst xmlns:a="${NS_A}" def="{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}"/>`);
  zip.file('ppt/theme/theme1.xml', themeXml('chronoscope'));
  zip.file('ppt/theme/theme2.xml', themeXml('chronoscope notes'));
  zip.file('ppt/slideMasters/slideMaster1.xml', masterXml());
  zip.file('ppt/slideMasters/_rels/slideMaster1.xml.rels', relsXml([
    { id: 'rId1', type: `${R}/slideLayout`, target: '../slideLayouts/slideLayout1.xml' },
    { id: 'rId2', type: `${R}/theme`, target: '../theme/theme1.xml' }]));
  zip.file('ppt/slideLayouts/slideLayout1.xml', layoutXml());
  zip.file('ppt/slideLayouts/_rels/slideLayout1.xml.rels', relsXml([{ id: 'rId1', type: `${R}/slideMaster`, target: '../slideMasters/slideMaster1.xml' }]));
  zip.file('ppt/notesMasters/notesMaster1.xml', notesMasterXml());
  zip.file('ppt/notesMasters/_rels/notesMaster1.xml.rels', relsXml([{ id: 'rId1', type: `${R}/theme`, target: '../theme/theme2.xml' }]));
  slideParts.forEach((p, i) => {
    const rels = p.rels.slice();
    rels.push({ id: `rId${rels.length + 1}`, type: `${R}/notesSlide`, target: `../notesSlides/notesSlide${i + 1}.xml` });
    zip.file(`ppt/slides/slide${i + 1}.xml`, p.xml);
    zip.file(`ppt/slides/_rels/slide${i + 1}.xml.rels`, relsXml(rels));
    zip.file(`ppt/notesSlides/notesSlide${i + 1}.xml`, notesSlideXml(deck.slides[i].notes));
    zip.file(`ppt/notesSlides/_rels/notesSlide${i + 1}.xml.rels`, relsXml([
      { id: 'rId1', type: `${R}/notesMaster`, target: '../notesMasters/notesMaster1.xml' },
      { id: 'rId2', type: `${R}/slide`, target: `../slides/slide${i + 1}.xml` }]));
  });
  for (const m of deck.media.values()) zip.file('ppt/media/' + m.name, m.buf, { compression: path.extname(m.name) === '.mp4' ? 'STORE' : 'DEFLATE' });
  const buf = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE', compressionOptions: { level: 6 } });
  fs.writeFileSync(out, buf);
  return { bytes: buf.length, slides: N, media: deck.media.size };
}

module.exports = { Deck, write, iconPaths, FONTS, W, H, E };
