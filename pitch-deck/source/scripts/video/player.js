// Browser-side player: rebuilds every slide from the recorded scene (same objects, positions and
// colours the .pptx was built from) and replays the deck's own animation list and Morph moves.
// window.DECK = { THEME, LAYOUTS, SCENE, ANIM }. Exposes renderAt(seconds), TOTAL, SCHEDULE, READY.
(function () {
  const D = window.DECK;
  const PX = 144, PT = 2, W = 1920, H = 1080; // 13.333in x 7.5in -> 1920 x 1080
  const T_FADEIN = 0.9, T_OUT = 1.2, END_HOLD = 3.2;
  const ENTR = new Set(['fade', 'float', 'pop', 'wipe']);
  const TH = D.THEME.colors;
  const SCHEME = { tx1: TH.dk1, tx2: TH.dk2, bg1: TH.lt1, bg2: TH.lt2 };
  for (let k = 1; k <= 6; k++) SCHEME['accent' + k] = TH['accent' + k];
  const hex = (c) => SCHEME[c] || c || '000000';
  const rgba = (c, tr = 0) => { const h = hex(c); return `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)},${1 - tr / 100})`; };
  const HEAD = "'Liberation Sans', Arial, sans-serif", BODY = "Carlito, Calibri, sans-serif";
  const fontOf = (face, isTitle) => (face === '+mj-lt' || face === 'Arial') ? HEAD : (face === '+mn-lt' || face === 'Calibri') ? BODY : (isTitle ? HEAD : BODY);
  const SVG = 'http://www.w3.org/2000/svg';

  const stage = document.getElementById('stage');
  stage.style.background = '#' + TH.dk1;
  const veil = document.getElementById('veil');

  function makeText(spec, o, isTitle) {
    const el = document.createElement('div');
    el.className = 'txt';
    el.style.justifyContent = { top: 'flex-start', middle: 'center', bottom: 'flex-end' }[o.valign || 'top'];
    const runs = typeof spec === 'string' ? [{ text: spec, options: {} }] : spec;
    let para = null, n = 0;
    for (const r of runs) {
      const ro = r.options || {};
      if (!para) {
        para = document.createElement('div');
        para.style.textAlign = ro.align || o.align || 'left';
        if (n > 0 && ro.paraSpaceBefore) para.style.marginTop = ro.paraSpaceBefore * PT + 'px';
        el.appendChild(para); n++;
      }
      const sp = document.createElement('span');
      sp.textContent = r.text;
      sp.style.fontSize = (ro.fontSize ?? o.fontSize ?? 18) * PT + 'px';
      sp.style.fontWeight = (ro.bold ?? o.bold) ? '700' : '400';
      if (ro.italic ?? o.italic) sp.style.fontStyle = 'italic';
      sp.style.color = '#' + hex(ro.color ?? o.color ?? 'tx1');
      sp.style.fontFamily = fontOf(ro.fontFace ?? o.fontFace, isTitle);
      const cs = ro.charSpacing ?? o.charSpacing;
      if (cs) sp.style.letterSpacing = cs * PT + 'px';
      para.appendChild(sp);
      if (ro.breakLine) para = null;
    }
    return el;
  }

  function makeShape(type, o) {
    const w = o.w * PX, h = o.h * PX;
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('width', Math.max(w, 1)); svg.setAttribute('height', Math.max(h, 1));
    let node;
    if (type === 'line') { node = document.createElementNS(SVG, 'line'); node.setAttribute('x1', 0); node.setAttribute('y1', 0); node.setAttribute('x2', w); node.setAttribute('y2', h); }
    else if (type === 'ellipse') { node = document.createElementNS(SVG, 'ellipse'); node.setAttribute('cx', w / 2); node.setAttribute('cy', h / 2); node.setAttribute('rx', w / 2); node.setAttribute('ry', h / 2); }
    else if (type === 'triangle') { node = document.createElementNS(SVG, 'polygon'); node.setAttribute('points', `${w / 2},0 ${w},${h} 0,${h}`); }
    else { node = document.createElementNS(SVG, 'rect'); node.setAttribute('width', w); node.setAttribute('height', h); const r = type === 'roundRect' ? Math.min((o.rectRadius || 0) * PX, Math.min(w, h) / 2) : 0; node.setAttribute('rx', r); node.setAttribute('ry', r); }
    const fill = o.fill && o.fill.type !== 'none' && o.fill.color ? rgba(o.fill.color, o.fill.transparency || 0) : 'none';
    node.setAttribute('fill', fill);
    const ln = o.line && o.line.type !== 'none' && o.line.color ? o.line : null;
    if (ln) {
      const sw = (ln.width ?? 0.75) * PT;
      node.setAttribute('stroke', rgba(ln.color, ln.transparency || 0));
      node.setAttribute('stroke-width', sw);
      const dash = { dash: [4, 3], sysDot: [1, 1], sysDash: [3, 1], lgDash: [8, 3] }[ln.dashType];
      if (dash) node.setAttribute('stroke-dasharray', dash.map((d) => d * sw).join(' '));
    }
    svg.appendChild(node);
    return svg;
  }

  const imgs = [];
  function build() {
    return D.SCENE.map((sc, i) => {
      const cont = document.createElement('div');
      cont.className = 'slide';
      stage.appendChild(cont);
      const L = D.LAYOUTS[sc.master];
      const els = [], byName = {};
      const add = (name, kind, geom, node, extra = {}) => {
        const wrap = document.createElement('div');
        wrap.className = 'obj';
        wrap.appendChild(node);
        cont.appendChild(wrap);
        const el = Object.assign({ name, kind, geom, wrap, node, effects: [], rot: 0 }, extra);
        els.push(el);
        if (name) byName[name] = el;
        return el;
      };
      for (const lo of L.objects || []) {
        if (lo.text) { const o = lo.text.options; add('__footer', 'text', o, makeText(lo.text.text, o, false)); }
      }
      if (L.slideNumber) { const o = L.slideNumber; add('__num', 'text', o, makeText(String(i + 1), o, false)); }
      for (const ob of sc.objects) {
        const o = ob.opts || {};
        if (ob.kind === 'text') {
          if (o.placeholder) {
            const ph = L.objects.find((x) => x.placeholder && x.placeholder.options.name === o.placeholder).placeholder.options;
            const merged = Object.assign({}, ph, o);
            add(o.objectName || o.placeholder, 'text', ph, makeText(ob.text, merged, ph.type === 'title'));
          } else {
            add(o.objectName, 'text', o, makeText(ob.text, o, false), { rot: o.rotate || 0 });
          }
        } else if (ob.kind === 'shape') {
          add(o.objectName, 'shape', o, makeShape(ob.shape, o), { rot: o.rotate || 0 });
        } else {
          const im = document.createElement('img');
          im.src = o.path ? 'file://' + o.path : 'data:' + o.data;
          imgs.push(im);
          add(o.objectName, 'image', o, im, { rot: o.rotate || 0, src: o.path || o.data });
        }
      }
      for (const e of D.ANIM[i]) {
        const el = byName[e.name];
        if (!el) throw new Error(`slide ${i + 1}: no object ${e.name}`);
        el.effects.push(e);
      }
      let words = 0;
      for (const ob of sc.objects) if (ob.kind === 'text' && !ob.ghost) {
        const s = typeof ob.text === 'string' ? ob.text : ob.text.map((r) => r.text).join(' ');
        words += s.split(/\s+/).filter(Boolean).length;
      }
      for (const el of els) {
        el.entr = el.effects.filter((e) => ENTR.has(e.fx));
        el.firstIn = el.entr.length ? Math.min(...el.entr.map((e) => e.delay)) : null;
      }
      const animLen = Math.max(0, ...D.ANIM[i].filter((e) => ENTR.has(e.fx)).map((e) => e.delay + e.dur)) / 1000;
      return { cont, els, byName, words, animLen };
    });
  }

  const easeOut = (p) => 1 - (1 - p) * (1 - p);
  const easeInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const lerp = (a, b, k) => a + (b - a) * k;

  // State of one object at tau ms after its slide's animations started.
  function stateAt(el, tau) {
    if (el.firstIn !== null && tau < el.firstIn) return null;
    let op = 1, ty = 0, sc = 1, rot = el.rot, clip = null;
    for (const e of el.effects) {
      const local = tau - e.delay;
      if (local < 0) continue;
      const p = Math.min(1, local / e.dur);
      switch (e.fx) {
        case 'fade': op *= p; break;
        case 'float': op *= p; ty += (1 - easeOut(p)) * 0.06 * H; break;
        case 'pop': sc *= p < 0.7 ? (p / 0.7) * 1.08 : 1.08 - ((p - 0.7) / 0.3) * 0.08; op *= Math.min(1, p / 0.6); break;
        case 'wipe': clip = p; break;
        case 'spin': rot += (local / e.dur) * 360 * (e.opts && e.opts.reverse ? -1 : 1); break;
        case 'pulse': { const ph = (local / e.dur) % 2; sc *= 1 + 1.2 * (ph < 1 ? ph : 2 - ph); break; }
      }
    }
    return { op, ty, sc, rot, clip };
  }

  function apply(el, st, geom, extraOp = 1) {
    const w = el.wrap;
    if (!st || st.op * extraOp <= 0.001) { w.style.display = 'none'; return; }
    const g = geom || el.geom, base = el.geom;
    w.style.display = 'block';
    w.style.opacity = st.op * extraOp;
    let sx = 1, sy = 1;
    if (el.kind === 'image') {
      w.style.left = g.x * PX + 'px'; w.style.top = g.y * PX + 'px'; w.style.width = g.w * PX + 'px'; w.style.height = g.h * PX + 'px';
    } else {
      // keep the node's own size; position by centre and scale to the interpolated size
      w.style.width = base.w * PX + 'px'; w.style.height = base.h * PX + 'px';
      w.style.left = (g.x + g.w / 2 - base.w / 2) * PX + 'px'; w.style.top = (g.y + g.h / 2 - base.h / 2) * PX + 'px';
      sx = base.w ? g.w / base.w : 1; sy = base.h ? g.h / base.h : 1;
    }
    w.style.transform = `translateY(${st.ty}px) rotate(${st.rot}deg) scale(${st.sc * sx}, ${st.sc * sy})`;
    w.style.clipPath = st.clip === null ? 'none' : `inset(-10% ${(1 - st.clip) * 100}% -10% -2%)`;
  }

  let SL, SCHEDULE = [], TOTAL = 0;
  function schedule() {
    let t = 0;
    SL.forEach((s, i) => {
      const trans = i === 0 ? T_FADEIN : D.TRANS[i - 1].dur / 1000;
      const hold = i === SL.length - 1 ? END_HOLD : Math.min(4.6, Math.max(2.4, 1.2 + s.words * 0.032));
      SCHEDULE.push({ transStart: t, animStart: t + trans, end: t + trans + s.animLen + hold });
      t += trans + s.animLen + hold;
    });
    TOTAL = t + T_OUT;
  }

  // Morph pairs "!!" names. An outgoing object is paired even if it built in earlier (it is on screen by now);
  // an incoming object with an entrance effect is not: it stays hidden and builds after the move.
  const canFrom = (el) => el.name && el.name.startsWith('!!');
  const canTo = (el) => canFrom(el) && el.firstIn === null;

  function renderSlide(i, tau, extraOp = 1) {
    for (const el of SL[i].els) apply(el, stateAt(el, tau), null, extraOp);
  }

  function morph(a, b, p, t) {
    const k = easeInOut(p), A = SL[a], B = SL[b];
    A.cont.style.display = B.cont.style.display = 'block';
    A.cont.style.zIndex = 2; B.cont.style.zIndex = 1;
    const tauA = (t - SCHEDULE[a].animStart) * 1000;
    const used = new Set();
    for (const el of B.els) {
      const m = canTo(el) ? A.byName[el.name] : null;
      if (m && canFrom(m)) {
        used.add(m);
        const g = { x: lerp(m.geom.x, el.geom.x, k), y: lerp(m.geom.y, el.geom.y, k), w: lerp(m.geom.w, el.geom.w, k), h: lerp(m.geom.h, el.geom.h, k) };
        apply(el, { op: 1, ty: 0, sc: 1, rot: lerp(m.rot, el.rot, k), clip: null }, g);
        if (el.kind === 'image' && m.src !== el.src) {
          apply(m, { op: 1, ty: 0, sc: 1, rot: lerp(m.rot, el.rot, k), clip: null }, g, 1 - p); // cross-fade the picture
        } else apply(m, null);
      } else if (el.firstIn !== null) apply(el, null);
      else apply(el, stateAt(el, 0), null, p);
    }
    for (const el of A.els) if (!used.has(el)) apply(el, stateAt(el, tauA), null, 1 - p);
  }

  window.renderAt = function (t) {
    for (const s of SL) s.cont.style.display = 'none';
    let i = SCHEDULE.findIndex((sg) => t < sg.end);
    if (i < 0) i = SL.length - 1;
    const sg = SCHEDULE[i];
    veil.style.opacity = 0;
    if (t < sg.animStart) {
      const p = (t - sg.transStart) / (sg.animStart - sg.transStart);
      if (i === 0) { SL[0].cont.style.display = 'block'; renderSlide(0, 0); veil.style.opacity = 1 - p; }
      else morph(i - 1, i, p, t);
    } else {
      SL[i].cont.style.display = 'block'; SL[i].cont.style.zIndex = 1;
      renderSlide(i, (t - sg.animStart) * 1000);
    }
    const outStart = TOTAL - T_OUT;
    if (t > outStart) veil.style.opacity = Math.min(1, (t - outStart) / T_OUT);
  };

  SL = build();
  schedule();
  window.SCHEDULE = SCHEDULE;
  window.TOTAL = TOTAL;
  Promise.all(imgs.map((im) => im.decode().catch(() => {}))).then(() => document.fonts.ready).then(() => { window.READY = true; });
})();
