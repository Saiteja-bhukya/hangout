// Deck player: renders scene.json (the same spec that builds the PPTX) at any time t.
// Emulates PowerPoint fills, text, icons, custom geometry, entrance/emphasis effects,
// video playback (from pre-rendered clip frames) and Morph / Fade transitions.
'use strict';
(function () {
  const SC = window.SCENE, CM = window.CLIPMETA, CLIPDIR = window.CLIPDIR, ICONS = window.ICONS;
  const W = SC.W, H = SC.H;
  const FONT = {
    disp: ["'Space Grotesk', sans-serif", 700],
    lab: ["'Space Grotesk', sans-serif", 700],
    sgm: ["'Space Grotesk', sans-serif", 500],
    sgr: ["'Space Grotesk', sans-serif", 400],
    bold: ['Inter, sans-serif', 700],
    semi: ['Inter, sans-serif', 600],
    body: ['Inter, sans-serif', 400],
  };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const inOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const smooth = (p) => p * p * (3 - 2 * p);
  // PowerPoint accel/decel velocity profile
  function accDec(t, a, d) {
    if (a + d <= 0) return t;
    const v = 2 / (2 - a - d);
    if (t < a) return (v * t * t) / (2 * a);
    if (t <= 1 - d) return (v * a) / 2 + v * (t - a);
    return 1 - (v * (1 - t) * (1 - t)) / (2 * d);
  }
  const hex = (c, a) => {
    const h = String(c).replace('#', '');
    const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    return a === undefined || a >= 1 ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${a})`;
  };
  function cssFill(f, oval) {
    if (f === undefined || f === null || f === 'none') return 'transparent';
    if (typeof f === 'string') return hex(f);
    if (f.c) return hex(f.c, f.a);
    const st = f.stops.map(([p, c, a]) => `${hex(c, a)} ${(p * 100).toFixed(2)}%`).join(',');
    if (f.rad) return `radial-gradient(${oval ? 'ellipse' : 'circle'} farthest-corner at 50% 50%, ${st})`;
    return `linear-gradient(${(f.lin || 0) + 90}deg, ${st})`;
  }
  const SHADOW = {
    card: { blur: 48, dist: 12, a: 0.08 }, soft: { blur: 28, dist: 6, a: 0.07 }, float: { blur: 90, dist: 30, a: 0.18 },
    phone: { blur: 110, dist: 40, a: 0.22 }, glow: { blur: 40, dist: 0, a: 0.35, c: '16C3D2' },
  };
  const shadowOf = (sh) => (typeof sh === 'string' ? SHADOW[sh] : sh);
  let gid = 0;
  function svgPaint(defs, f) {
    if (f === undefined || f === null || f === 'none') return 'none';
    if (typeof f === 'string') return hex(f);
    if (f.c) return hex(f.c, f.a);
    const id = 'g' + ++gid;
    const st = f.stops.map(([p, c, a]) => `<stop offset="${p}" stop-color="${hex(c)}" stop-opacity="${a === undefined ? 1 : a}"/>`).join('');
    if (f.rad) defs.push(`<radialGradient id="${id}" cx="50%" cy="50%" r="71%">${st}</radialGradient>`);
    else {
      const a = ((f.lin || 0) * Math.PI) / 180, dx = Math.cos(a) / 2, dy = Math.sin(a) / 2;
      defs.push(`<linearGradient id="${id}" x1="${0.5 - dx}" y1="${0.5 - dy}" x2="${0.5 + dx}" y2="${0.5 + dy}">${st}</linearGradient>`);
    }
    return `url(#${id})`;
  }
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // ---------- text ----------
  function textHTML(o) {
    const runs = typeof o.t === 'string' || typeof o.t === 'number' ? [{ t: String(o.t) }] : o.t || [];
    const paras = [[]];
    for (const r of runs) String(r.t).split('\n').forEach((p, i) => { if (i > 0) paras.push([]); if (p.length) paras[paras.length - 1].push(Object.assign({}, r, { t: p })); });
    const al = { l: 'left', c: 'center', r: 'right' }[o.align || 'l'];
    const lh = o.lhPx ? `${o.lhPx}px` : String(o.lh || 1.2);
    const ps = paras.map((p, i) => {
      const spans = p.map((r) => {
        const [fam, wt] = FONT[r.f || o.f || 'body'];
        const sz = r.sz || o.sz || 18, ls = r.ls !== undefined ? r.ls : o.ls || 0;
        const col = hex(r.c || o.c || '0D2732', r.a !== undefined ? r.a : o.a);
        return `<span style="font-family:${fam};font-weight:${wt};font-size:${sz}px;letter-spacing:${ls}em;color:${col};${r.caps || o.caps ? 'text-transform:uppercase;' : ''}">${esc(r.t)}</span>`;
      }).join('') || `<span style="font-size:${o.sz || 18}px">&#8203;</span>`;
      // strut = largest run's font, so the line box is exactly line-height (as in PowerPoint)
      const big = p.reduce((m, r) => ((r.sz || o.sz || 18) > (m.sz || o.sz || 18) ? r : m), p[0] || {});
      const [bf, bw] = FONT[big.f || o.f || 'body'];
      return `<div style="font-family:${bf};font-weight:${bw};font-size:${big.sz || o.sz || 18}px;text-align:${al};line-height:${lh};margin-top:${i && o.pGap ? o.pGap : 0}px;${o.nowrap ? 'white-space:pre;' : 'white-space:pre-wrap;'}">${spans}</div>`;
    }).join('');
    const jc = { t: 'flex-start', m: 'center', b: 'flex-end' }[o.va || 't'];
    const ins = o.inset || [0, 0, 0, 0];
    return `<div class="tx" style="justify-content:${jc};box-sizing:border-box;padding:${ins[0]}px ${ins[1]}px ${ins[2]}px ${ins[3]}px">${ps}</div>`;
  }

  // ---------- element -> DOM ----------
  function iconSVG(name, size, color, sw) {
    const s = ICONS[name];
    if (!s) return '';
    return s.replace('<svg', `<svg style="display:block" `).replace(/width="24"/, `width="${size}"`).replace(/height="24"/, `height="${size}"`)
      .replace(/stroke="currentColor"/, `stroke="${color}"`).replace(/stroke-width="[^"]*"/, `stroke-width="${sw}"`);
  }
  function arcPath(cx, cy, r0, r1, a0, a1) {
    const P = (r, a) => { const t = ((a - 90) * Math.PI) / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; };
    const lg = a1 - a0 > 180 ? 1 : 0;
    const [x0, y0] = P(r1, a0), [x1, y1] = P(r1, a1), [x2, y2] = P(r0, a1), [x3, y3] = P(r0, a0);
    return `M${x0} ${y0}A${r1} ${r1} 0 ${lg} 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 ${lg} 0 ${x3} ${y3}Z`;
  }
  function makeEl(o, parentX = 0, parentY = 0) {
    const d = document.createElement('div');
    d.className = 'el';
    let box;
    if (o.k === 'line') {
      const pad = (o.w || 1) * 2 + 4;
      const x = Math.min(o.x1, o.x2), y = Math.min(o.y1, o.y2), w = Math.abs(o.x2 - o.x1), h = Math.abs(o.y2 - o.y1);
      box = { x, y, w, h };
      const lw = o.w || 1;
      const da = o.dash === 'sysDot' ? `0.01 ${lw * 2.2}` : o.dash ? `${lw * 4} ${lw * 3}` : '';
      d.innerHTML = `<svg style="position:absolute;left:${-pad}px;top:${-pad}px;overflow:visible" width="${w + 2 * pad}" height="${h + 2 * pad}"><line x1="${o.x1 - x + pad}" y1="${o.y1 - y + pad}" x2="${o.x2 - x + pad}" y2="${o.y2 - y + pad}" stroke="${hex(o.c, o.a)}" stroke-width="${lw}" stroke-linecap="round" ${da ? `stroke-dasharray="${da}"` : ''}/></svg>`;
    } else if (o.k === 'icon') {
      box = { x: o.x, y: o.y, w: o.s, h: o.s };
      d.innerHTML = iconSVG(o.icon, o.s, hex(o.c), o.sw || 2);
      if (o.sh) { const s = shadowOf(o.sh); d.style.filter = `drop-shadow(0 ${s.dist}px ${s.blur / 2}px ${hex(s.c || '0D2732', s.a)})`; }
    } else if (o.k === 'group') {
      box = { x: o.x, y: o.y, w: o.w, h: o.h };
      for (const k of o.kids) d.appendChild(makeEl(k, o.x, o.y).dom);
    } else {
      box = { x: o.x, y: o.y, w: o.w, h: o.h };
      const custom = o.geom === 'custom' || o.geom === 'blockArc';
      if (custom) {
        const defs = [];
        let inner = '';
        if (o.geom === 'blockArc') {
          const R = Math.min(o.w, o.h) / 2, th = o.donut.t * Math.min(o.w, o.h);
          inner = `<path d="${arcPath(o.w / 2, o.h / 2, R - th, R, o.donut.a0, o.donut.a1)}" fill="${svgPaint(defs, o.fill)}"/>`;
          d.innerHTML = `<svg style="position:absolute;left:0;top:0;overflow:visible" width="${o.w}" height="${o.h}"><defs>${defs.join('')}</defs>${inner}</svg>`;
        } else {
          const fill = svgPaint(defs, o.fill), ln = o.line;
          inner = o.paths.map((p) => `<path d="${p.d}" fill="${p.fill === false ? 'none' : fill}" stroke="${p.stroke === false || !ln ? 'none' : hex(ln.c, ln.a)}" stroke-width="${ln ? ln.w : 0}" stroke-linecap="${ln && ln.round ? 'round' : 'butt'}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`).join('');
          d.innerHTML = `<svg style="position:absolute;left:0;top:0;overflow:visible" width="${o.w}" height="${o.h}" viewBox="0 0 ${o.vb[0]} ${o.vb[1]}" preserveAspectRatio="none"><defs>${defs.join('')}</defs>${inner}</svg>`;
        }
        if (o.sh) { const s = shadowOf(o.sh); d.style.filter = `drop-shadow(0 ${s.dist}px ${s.blur / 2}px ${hex(s.c || '0D2732', s.a)})`; }
      } else if (o.k === 'pic' || o.k === 'video') {
        const img = document.createElement('img');
        img.className = 'media';
        img.src = o.k === 'pic' ? 'file://' + o.src : 'file://' + o.poster;
        img.style.borderRadius = (o.r || 0) + 'px';
        if (o.op !== undefined) img.style.opacity = o.op;
        if (o.sh) { const s = shadowOf(o.sh); img.style.boxShadow = `0 ${s.dist}px ${s.blur}px ${hex(s.c || '0D2732', s.a)}`; }
        d.appendChild(img);
        d._img = img;
      } else {
        const sh = document.createElement('div');
        sh.className = 'shape';
        const oval = o.k === 'oval';
        const ln = o.line;
        const lw = ln ? ln.w || 1 : 0;
        sh.style.cssText = `left:${-lw / 2}px;top:${-lw / 2}px;width:${o.w + lw}px;height:${o.h + lw}px;background:${cssFill(o.fill, oval)};border-radius:${oval ? '50%' : (o.r || 0) + lw / 2 + 'px'};${ln ? `border:${lw}px ${ln.dash ? 'dashed' : 'solid'} ${hex(ln.c, ln.a)};` : ''}`;
        if (o.sh) { const s = shadowOf(o.sh); sh.style.boxShadow = `0 ${s.dist}px ${s.blur}px ${hex(s.c || '0D2732', s.a)}`; }
        if (o.k !== 'text' || o.fill) d.appendChild(sh);
        if (o.t !== undefined && o.t !== null) {
          const tw = document.createElement('div');
          tw.className = 'twrap';
          tw.innerHTML = textHTML(o);
          d.appendChild(tw);
        }
      }
    }
    d.style.left = box.x - parentX + 'px';
    d.style.top = box.y - parentY + 'px';
    d.style.width = Math.max(0, box.w) + 'px';
    d.style.height = Math.max(0, box.h) + 'px';
    return { dom: d, box };
  }

  // ---------- slides ----------
  const stage = document.getElementById('stage');
  const slides = SC.slides.map((s, i) => {
    const root = document.createElement('div');
    root.className = 'slide';
    root.style.display = 'none';
    stage.appendChild(root);
    const nodes = {};
    for (const o of s.els) {
      const { dom, box } = makeEl(o);
      root.appendChild(dom);
      nodes[o.name] = { o, dom, box, fx: s.fx.filter((f) => f.name === o.name) };
    }
    return { s, root, nodes, i };
  });

  // timeline
  let acc = 0;
  const TL = slides.map((sl, i) => {
    const tr = i === 0 ? { type: 'fade', dur: 900 } : sl.s.transition || { type: 'morph', dur: 900 };
    const e = { i, start: acc, tr, tdur: tr.dur || 900, hold: sl.s.hold };
    acc += e.tdur + e.hold;
    return e;
  });
  const TOTAL = acc;

  // ---------- element state at local time t (ms after the slide's transition ends; t<0 = during transition) ----------
  function state(n, t) {
    const st = { vis: true, op: 1, tx: 0, ty: 0, sx: 1, sy: 1, rot: 0, clip: '', mask: '', frame: -1 };
    let entr = null;
    for (const f of n.fx) {
      if (['spin', 'pulse', 'play'].includes(f.fx)) continue;
      if (!entr) entr = f;
    }
    for (const f of n.fx) {
      const p = t < f.delay ? -1 : clamp((t - f.delay) / f.dur);
      const d = f.dur;
      switch (f.fx) {
        case 'fade': if (p < 0) st.vis = false; else st.op *= p; break;
        case 'rise': {
          if (p < 0) { st.vis = false; break; }
          st.op *= clamp((t - f.delay) / (d * 0.8));
          const e = accDec(p, 0, 1);
          st.ty += (f.dy !== undefined ? f.dy : 36) * (1 - e);
          st.tx += (f.dx || 0) * (1 - e);
          break;
        }
        case 'scale': {
          if (p < 0) { st.vis = false; break; }
          st.op *= clamp((t - f.delay) / (d * 0.7));
          const s = lerp(f.from !== undefined ? f.from : 0.94, 1, accDec(p, 0, 1));
          st.sx *= s; st.sy *= s;
          break;
        }
        case 'pop': {
          if (p < 0) { st.vis = false; break; }
          const s = p < 0.65 ? lerp(0, 1.1, p / 0.65) : lerp(1.1, 1, (p - 0.65) / 0.35);
          st.sx *= s; st.sy *= s;
          st.op *= clamp((t - f.delay) / (d * 0.5));
          break;
        }
        case 'wipe': {
          if (p < 0) { st.vis = false; break; }
          if (p < 1) {
            const q = ((1 - p) * 100).toFixed(3) + '%';
            st.clip = { left: `inset(-50px ${q} -50px -50px)`, right: `inset(-50px -50px -50px ${q})`, down: `inset(${q} -50px -50px -50px)`, up: `inset(-50px -50px ${q} -50px)` }[f.dir || 'left'];
          }
          break;
        }
        case 'wheel': {
          if (p < 0) { st.vis = false; break; }
          if (p < 1) { const a = p * 360; st.mask = `conic-gradient(from 0deg at 50% 50%, #000 0deg, #000 ${a}deg, transparent ${Math.min(360, a + 0.6)}deg)`; }
          break;
        }
        case 'odo': {
          if (p < 0) { st.vis = false; break; }
          st.ty += (f.dy || 0) * (1 - accDec(p, 0.08, 0.92));
          break;
        }
        case 'spin': if (t > f.delay) st.rot += (((t - f.delay) / d) * 360 * (f.reverse ? -1 : 1)) % 360; break;
        case 'pulse': {
          if (t > f.delay) {
            const cyc = ((t - f.delay) / d) % 2, q = cyc < 1 ? cyc : 2 - cyc;
            const s = lerp(1, f.by || 1.25, accDec(q, 0.5, 0.5));
            st.sx *= s; st.sy *= s;
          }
          break;
        }
        case 'play': {
          const m = CM[n.o.clip];
          st.frame = t < f.delay ? 0 : Math.min(m.frames - 1, Math.floor(((t - f.delay) * m.fps) / 1000));
          break;
        }
      }
    }
    if (n.o.k === 'video' && st.frame < 0) st.frame = 0;
    return st;
  }
  const hasEntrance = (n) => n.fx.some((f) => !['spin', 'pulse', 'play'].includes(f.fx));

  const pending = [];
  function setFrame(n, frame) {
    if (n.o.k !== 'video' || frame < 0) return;
    const src = `file://${CLIPDIR}/${n.o.clip}/f${String(frame).padStart(5, '0')}.jpg`;
    if (n.dom._src !== src) { n.dom._src = src; n.dom._img.src = src; pending.push(n.dom._img); }
  }
  function apply(n, st, extraOp = 1, morph = null) {
    const d = n.dom;
    if (!st.vis || st.op * extraOp <= 0.001) { d.style.visibility = 'hidden'; return; }
    d.style.visibility = 'visible';
    d.style.opacity = String(clamp(st.op * extraOp));
    if (morph) {
      d.style.transformOrigin = `${morph.ox}px ${morph.oy}px`;
      d.style.transform = `translate(${morph.tx}px,${morph.ty}px) scale(${morph.sx},${morph.sy})`;
    } else {
      d.style.transformOrigin = '50% 50%';
      d.style.transform = st.tx || st.ty || st.sx !== 1 || st.sy !== 1 || st.rot ? `translate(${st.tx}px,${st.ty}px) scale(${st.sx},${st.sy}) rotate(${st.rot}deg)` : '';
    }
    d.style.clipPath = st.clip || '';
    d.style.webkitMaskImage = st.mask || '';
    setFrame(n, st.frame);
  }
  function showSlide(sl, t, extraOp = 1) {
    sl.root.style.display = 'block';
    for (const name in sl.nodes) { const n = sl.nodes[name]; apply(n, state(n, t), extraOp); }
  }
  // text anchor for uniform-scale morphs
  function anchor(n) {
    const o = n.o, b = n.box;
    return [b.x + { l: 0, c: b.w / 2, r: b.w }[o.align || 'l'], b.y + { t: 0, m: b.h / 2, b: b.h }[o.va || 't']];
  }
  function morphPair(a, b, e, ta, tb) {
    const stA = state(a, ta), stB = state(b, tb);
    const isText = a.o.k === 'text' && b.o.k === 'text' && !a.o.fill && !b.o.fill;
    if (isText) {
      const [ax, ay] = anchor(a), [bx, by] = anchor(b);
      const k = (b.o.sz || 18) / (a.o.sz || 18);
      const mx = lerp(ax, bx, e), my = lerp(ay, by, e);
      const sA = lerp(1, k, e), sB = lerp(1 / k, 1, e);
      apply(a, stA, 1 - smooth(seg(e, 0.35, 0.75)), { ox: ax - a.box.x, oy: ay - a.box.y, tx: mx - ax, ty: my - ay, sx: sA, sy: sA });
      apply(b, stB, smooth(seg(e, 0.25, 0.65)), { ox: bx - b.box.x, oy: by - b.box.y, tx: mx - bx, ty: my - by, sx: sB, sy: sB });
      return;
    }
    const bx = { x: lerp(a.box.x, b.box.x, e), y: lerp(a.box.y, b.box.y, e), w: lerp(a.box.w, b.box.w, e), h: lerp(a.box.h, b.box.h, e) };
    const tf = (n) => ({ ox: 0, oy: 0, tx: bx.x - n.box.x, ty: bx.y - n.box.y, sx: n.box.w ? bx.w / n.box.w : 1, sy: n.box.h ? bx.h / n.box.h : 1 });
    apply(a, stA, 1 - smooth(seg(e, 0.6, 1)), tf(a));
    apply(b, stB, smooth(seg(e, 0, 0.75)), tf(b));
  }

  const bgOf = (sl) => (typeof sl.s.bg === 'string' ? sl.s.bg : 'FFFFFF');
  const mixHex = (a, b, t) => {
    const p = (h, i) => parseInt(h.slice(i, i + 2), 16);
    const c = [0, 2, 4].map((i) => Math.round(lerp(p(a, i), p(b, i), t)));
    return `rgb(${c[0]},${c[1]},${c[2]})`;
  };
  function hideAll() { for (const sl of slides) sl.root.style.display = 'none'; }
  function render(T) {
    hideAll();
    pending.length = 0;
    T = clamp(T, 0, TOTAL - 1);
    let k = TL.length - 1;
    while (k > 0 && TL[k].start > T) k--;
    const e = TL[k], sl = slides[k];
    const tIn = T - e.start;
    stage.style.background = '#' + bgOf(sl);
    for (const x of slides) x.root.style.background = 'transparent';
    if (tIn >= e.tdur) { sl.root.style.opacity = 1; showSlide(sl, tIn - e.tdur); return pending; }
    const p = tIn / e.tdur;
    const prev = k > 0 ? slides[k - 1] : null, prevHold = k > 0 ? TL[k - 1].hold : 0;
    if (e.tr.type === 'fade' || !prev) {
      stage.style.background = prev ? '#' + bgOf(prev) : '#FFFFFF';
      if (prev) { prev.root.style.opacity = 1; showSlide(prev, prevHold); }
      sl.root.style.opacity = String(smooth(p));
      sl.root.style.background = '#' + bgOf(sl);
      showSlide(sl, -1);
      return pending;
    }
    // morph: the background crossfades too
    stage.style.background = mixHex(bgOf(prev), bgOf(sl), smooth(p));
    const em = inOut(p);
    prev.root.style.display = 'block'; sl.root.style.display = 'block';
    prev.root.style.opacity = 1; sl.root.style.opacity = 1;
    const matched = new Set();
    for (const name in sl.nodes) {
      const b = sl.nodes[name], a = prev.nodes[name];
      const bPre = state(b, -1);
      if (a && name.startsWith('!!') && bPre.vis && !hasEntrance(b)) {
        const stA = state(a, prevHold);
        if (stA.vis) { matched.add(name); morphPair(a, b, em, prevHold, -1); continue; }
      }
      apply(b, bPre, smooth(seg(p, 0.2, 1)));
    }
    for (const name in prev.nodes) {
      if (matched.has(name)) continue;
      const a = prev.nodes[name];
      apply(a, state(a, prevHold), 1 - smooth(seg(p, 0, 0.7)));
    }
    return pending;
  }
  window.PLAYER = {
    TOTAL, TL,
    async renderAt(T) {
      const imgs = render(T);
      await Promise.all(imgs.map((im) => (im.complete && im.naturalWidth ? Promise.resolve() : im.decode().catch(() => {}))));
      return true;
    },
    slideEnd(i) { return TL[i].start + TL[i].tdur + TL[i].hold - 1; },
  };
})();
