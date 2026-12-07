// Stage 1 opener and closer: an illustrated indoor play zone in daylight.
//   zone:     a busy Saturday time-lapses to an empty Tuesday (slide 1)
//   zonefull: the same Tuesday fills up with kids (slide 28, the callback)
const ZONE = (() => {
  const SKIN = ['#F2C9A5', '#D9A47E', '#B97E57', '#8D5A3B', '#E8B892', '#C58B62'];
  const SHIRT = ['#00B4E6', '#0B5FA5', '#EE6B67', '#F5B841', '#3DBE8B', '#8E7CF0', '#7FDBF5', '#FF8FB1', '#17324D'];
  const HAIR = ['#2B2118', '#4A3426', '#1B1B1B', '#6B4A2E'];
  // kind: tramp | tower | slide | ladder | pit | climb | run | sit | stand
  // keep: still there on Tuesday.  out: when the kid leaves in the time-lapse (ms)
  const KIDS = [
    { kind: 'tramp', x: 630, y: 744, A: 74, per: 940, ph: 0.05, s: 1.0, keep: true },
    { kind: 'tramp', x: 736, y: 750, A: 60, per: 820, ph: 0.45, s: 0.98, out: 3250 },
    { kind: 'tramp', x: 684, y: 738, A: 86, per: 1060, ph: 0.75, s: 0.96, out: 2700 },
    { kind: 'tower', x: 150, y: 430, s: 0.86, ph: 0.2, out: 2550 },
    { kind: 'tower', x: 222, y: 430, s: 0.86, ph: 0.6, out: 3050 },
    { kind: 'slide', ph: 0.0, per: 2300, s: 0.92, out: 2850 },
    { kind: 'slide', ph: 0.52, per: 2300, s: 0.92, out: 2600 },
    { kind: 'ladder', x: 86, y: 640, s: 0.86, ph: 0.3, out: 3350 },
    { kind: 'pit', x: 232, y: 905, s: 1.04, ph: 0.1, keep: true },
    { kind: 'pit', x: 110, y: 912, s: 1.04, ph: 0.5, out: 2750 },
    { kind: 'pit', x: 320, y: 908, s: 1.04, ph: 0.8, out: 3150 },
    { kind: 'pit', x: 170, y: 925, s: 1.08, ph: 0.35, out: 2500 },
    { kind: 'climb', x: 842, y: 400, s: 0.82, ph: 0.15, out: 2950 },
    { kind: 'climb', x: 892, y: 540, s: 0.82, ph: 0.65, out: 2650 },
    { kind: 'run', x0: 430, x1: 770, y: 968, per: 3200, ph: 0.1, s: 1.12, out: 3100 },
    { kind: 'run', x0: 470, x1: 900, y: 880, per: 3800, ph: 0.55, s: 1.0, out: 2800 },
    { kind: 'run', x0: 300, x1: 620, y: 1040, per: 2900, ph: 0.35, s: 1.2, out: 3400 },
    { kind: 'sit', x: 784, y: 916, s: 1.02, ph: 0.4, out: 3000 },
    { kind: 'sit', x: 868, y: 938, s: 1.02, ph: 0.9, out: 2550 },
    { kind: 'stand', x: 512, y: 846, s: 1.0, ph: 0.25, out: 2900 },
    { kind: 'run', x0: 60, x1: 380, y: 1060, per: 3400, ph: 0.7, s: 1.24, out: 2650 },
    { kind: 'stand', x: 440, y: 860, s: 1.02, ph: 0.6, out: 3300 },
  ];
  const SLIDE = [[272, 458], [372, 470], [330, 640], [448, 774], [496, 792]]; // cubic + run-out
  function slidePt(u) {
    const [p0, p1, p2, p3, p4] = SLIDE;
    if (u > 0.82) { const k = (u - 0.82) / 0.18; return [lerp(p3[0], p4[0], k), lerp(p3[1], p4[1], k), 0.15]; }
    const t = u / 0.82, a = 1 - t;
    const x = a * a * a * p0[0] + 3 * a * a * t * p1[0] + 3 * a * t * t * p2[0] + t * t * t * p3[0];
    const y = a * a * a * p0[1] + 3 * a * a * t * p1[1] + 3 * a * t * t * p2[1] + t * t * t * p3[1];
    const dx = 3 * a * a * (p1[0] - p0[0]) + 6 * a * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
    const dy = 3 * a * a * (p1[1] - p0[1]) + 6 * a * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
    return [x, y, Math.atan2(dy, dx)];
  }
  function kidSVG(i, k) {
    const R = rng(100 + i * 17);
    const skin = SKIN[Math.floor(R() * SKIN.length)], shirt = SHIRT[i % SHIRT.length], hair = HAIR[Math.floor(R() * HAIR.length)];
    const pants = ['#17324D', '#4A5B6E', '#0B5FA5', '#2B3A4C'][i % 4];
    const sit = k.kind === 'sit' || k.kind === 'slide';
    const legs = sit
      ? `<path d="M-8 -22 L8 -22 L22 -18 L22 -10 L-6 -12 Z" fill="${pants}"/><rect x="18" y="-14" width="10" height="7" rx="3.5" fill="#fff"/>`
      : `<rect class="lg" x="-11" y="-24" width="9" height="24" rx="4.5" fill="${pants}"/><rect class="rg" x="2" y="-24" width="9" height="24" rx="4.5" fill="${pants}"/><rect x="-13" y="-5" width="12" height="6" rx="3" fill="#fff"/><rect x="1" y="-5" width="12" height="6" rx="3" fill="#fff"/>`;
    const girl = R() > 0.5;
    const hairP = girl
      ? `<path d="M-15 -70 C-15 -88 15 -88 15 -70 L16 -56 C10 -60 9 -66 9 -70 C2 -72 -6 -72 -12 -66 L-16 -54 Z" fill="${hair}"/>`
      : `<path d="M-14 -70 C-14 -86 14 -86 14 -70 C8 -76 -6 -77 -14 -70 Z" fill="${hair}"/>`;
    return `<g class="kid" id="kd${i}"><g class="kb">
      <ellipse class="ksh" cx="0" cy="2" rx="17" ry="4.5" fill="#0B1A2B" fill-opacity=".12"/>
      ${legs}
      <path class="arms" d="M-14 -46 L-24 -32 M14 -46 L24 -32" stroke="${skin}" stroke-width="7" stroke-linecap="round" fill="none"/>
      <rect x="-15" y="-54" width="30" height="34" rx="12" fill="${shirt}" ${shirt === '#FFFFFF' ? 'stroke="#D6E3EC" stroke-width="2"' : ''}/>
      <circle cx="0" cy="-69" r="14" fill="${skin}"/>${hairP}
      <circle cx="-5" cy="-68" r="1.6" fill="#2B2118"/><circle cx="5" cy="-68" r="1.6" fill="#2B2118"/>
      <path d="M-4 -62 Q0 -59 4 -62" stroke="#2B2118" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    </g></g>`;
  }
  function build(root, mode) {
    this.mode = mode;
    const R = rng(9);
    let balls = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 15; c++) {
      const x = 58 + c * 23 + (r % 2) * 11 + (R() - 0.5) * 6, y = 868 + r * 13 + (R() - 0.5) * 5;
      balls += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12.5" fill="${['#00B4E6', '#F5B841', '#EE6B67', '#3DBE8B', '#FFFFFF', '#8E7CF0', '#7FDBF5'][Math.floor(R() * 7)]}" stroke="#0B1A2B" stroke-opacity=".08"/>`;
    }
    let holds = '';
    const HR = rng(5);
    for (let i = 0; i < 22; i++) holds += `<ellipse cx="${(806 + HR() * 112).toFixed(1)}" cy="${(250 + HR() * 380).toFixed(1)}" rx="${(5 + HR() * 5).toFixed(1)}" ry="${(4 + HR() * 4).toFixed(1)}" fill="${['#F5B841', '#EE6B67', '#3DBE8B', '#7FDBF5', '#FFFFFF'][i % 5]}"/>`;
    const L = { back: [], mid: [], pit: [], front: [] };
    KIDS.forEach((k, i) => {
      const layer = k.kind === 'pit' ? 'pit' : ['tower', 'ladder', 'climb', 'slide'].includes(k.kind) ? 'back' : k.y > 900 ? 'front' : 'mid';
      L[layer].push([k.y || 0, kidSVG(i, k)]);
    });
    const lay = (n) => L[n].sort((a, b) => a[0] - b[0]).map((x) => x[1]).join('');
    let motes = '';
    const MR = rng(31);
    this.motes = Array.from({ length: 26 }, () => ({ x: 60 + MR() * 840, y: 460 + MR() * 520, r: 1.4 + MR() * 2.2, v: 6 + MR() * 10, ph: MR() * 6.28 }));
    this.motes.forEach((m, i) => { motes += `<circle id="mo${i}" r="${m.r.toFixed(1)}" fill="#fff"/>`; });
    root.innerHTML = `
    <svg class="abs" style="left:0;top:0" width="960" height="1080" viewBox="0 0 960 1080">
      <defs>
        <linearGradient id="zwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8F5FB"/><stop offset="1" stop-color="#F6FBFD"/></linearGradient>
        <linearGradient id="zfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E2EBF1"/><stop offset="1" stop-color="#CCD9E3"/></linearGradient>
        <linearGradient id="zglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#BFE9FA"/><stop offset="1" stop-color="#F1FBFF"/></linearGradient>
        <linearGradient id="zray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <linearGradient id="zslide" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#28D3F8"/><stop offset="1" stop-color="#0090D4"/></linearGradient>
        <linearGradient id="zpit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0098D6"/><stop offset="1" stop-color="#0B5FA5"/></linearGradient>
      </defs>
      <rect width="960" height="650" fill="url(#zwall)"/>
      <rect y="640" width="960" height="440" fill="url(#zfloor)"/>
      <rect y="632" width="960" height="12" fill="#D3DFE8"/>
      ${[0, 1, 2].map((j) => {
        const x = 70 + j * 300;
        return `<g><rect x="${x}" y="104" width="220" height="350" rx="16" fill="#fff" stroke="#D6E3EC" stroke-width="5"/>
        <rect x="${x + 12}" y="116" width="196" height="326" rx="10" fill="url(#zglass)"/>
        <path d="M${x + 30} ${190 + j * 14} c14 -18 40 -18 50 0 c16 -6 30 4 26 16 h-82 c-8 -6 -2 -16 6 -16z" fill="#fff" opacity=".9"/>
        <rect x="${x + 107}" y="116" width="6" height="326" fill="#fff"/><rect x="${x + 12}" y="276" width="196" height="6" fill="#fff"/></g>`;
      }).join('')}
      <g id="rays" style="mix-blend-mode:screen">${[0, 1, 2].map((j) => `<polygon id="ray${j}" fill="url(#zray)" opacity=".55"/>`).join('')}</g>
      <g id="wallgrp">
        <rect x="790" y="220" width="146" height="420" rx="14" fill="#17324D"/>${holds}
      </g>
      <g id="tower">
        <path d="M84 432 L180 352 L290 432 Z" fill="#00B4E6"/><path d="M84 432 L180 352 L186 358 L98 432Z" fill="#45CBEF"/>
        <rect x="106" y="432" width="14" height="330" rx="4" fill="#0B5FA5"/><rect x="250" y="432" width="14" height="330" rx="4" fill="#0B5FA5"/>
        <rect x="94" y="430" width="182" height="22" rx="6" fill="#0089C2"/>
        <rect x="100" y="452" width="170" height="8" rx="4" fill="#0B5FA5" opacity=".5"/>
        ${[0, 1, 2, 3, 4, 5].map((r) => `<rect x="66" y="${478 + r * 46}" width="44" height="7" rx="3.5" fill="#F5B841"/>`).join('')}
        <rect x="62" y="452" width="8" height="310" rx="4" fill="#E0A82E"/>
      </g>
      <path d="M272 458 C372 470 330 640 448 774 L496 792" fill="none" stroke="url(#zslide)" stroke-width="50" stroke-linecap="round"/>
      <path d="M272 458 C372 470 330 640 448 774 L496 792" fill="none" stroke="#7FDBF5" stroke-width="22" stroke-linecap="round" opacity=".7"/>
      <g id="tramp">
        <path d="M545 772 L531 842 M815 772 L829 842 M600 790 L596 852 M760 790 L766 852" stroke="#4A5B6E" stroke-width="8" stroke-linecap="round"/>
        <ellipse cx="680" cy="762" rx="150" ry="40" fill="#0B1A2B"/>
        <ellipse cx="680" cy="762" rx="150" ry="40" fill="none" stroke="#00B4E6" stroke-width="13"/>
        <ellipse cx="680" cy="760" rx="120" ry="27" fill="#17324D"/>
      </g>
      <g id="kback">${lay('back')}</g>
      <g id="kmid">${lay('mid')}</g>
      <rect x="38" y="842" width="368" height="56" rx="20" fill="#0B5FA5"/>
      ${balls}
      <g id="kpit">${lay('pit')}</g>
      <rect x="34" y="904" width="376" height="104" rx="26" fill="url(#zpit)"/>
      <rect x="34" y="896" width="376" height="26" rx="13" fill="#45CBEF"/>
      <g id="blocks">
        <rect x="742" y="924" width="92" height="88" rx="12" fill="#F5B841"/><rect x="742" y="924" width="92" height="20" rx="10" fill="#FFD27A"/>
        <rect x="834" y="946" width="86" height="72" rx="12" fill="#00B4E6"/><rect x="834" y="946" width="86" height="18" rx="9" fill="#5BD6F6"/>
      </g>
      <g id="kfront">${lay('front')}</g>
      <g id="motes">${motes}</g>
    </svg>
    <div id="daypill" class="abs row" style="left:40px;top:40px;height:58px;padding:0 22px 0 14px;border-radius:999px;background:#fff;box-shadow:0 10px 26px rgba(11,26,43,.12);gap:12px">
      <div style="width:34px;height:34px;border-radius:50%;background:#E6F8FD;display:flex;align-items:center;justify-content:center">${icon('calendar-days', 19, '#0089C2', 2.2)}</div>
      <div style="position:relative;height:30px;width:212px;overflow:hidden">
        ${['SATURDAY', 'SUNDAY', 'MONDAY', 'TUESDAY'].map((d, i) => `<div id="dp${i}" class="abs" style="left:0;top:0;font-size:22px;font-weight:800;letter-spacing:.08em;color:#0B1A2B;white-space:nowrap">${d}<span style="color:#8494A7;font-weight:600;letter-spacing:.02em"> · 4 PM</span></div>`).join('')}
      </div>
    </div>`;
    this.kids = KIDS.map((k, i) => ({ k, g: $('kd' + i), b: $('kd' + i).querySelector('.kb'), lg: $('kd' + i).querySelector('.lg'), rg: $('kd' + i).querySelector('.rg') }));
  }
  function rays(t, sweep) {
    [0, 1, 2].forEach((j) => {
      const x = 70 + j * 300 + 12, wv = 196, y = 442;
      const sk = 150 + sweep * 260 + Math.sin(t / 1700 + j) * 6;
      const pts = `${x},${y} ${x + wv},${y} ${x + wv + sk + 120},1080 ${x + sk},1080`;
      $('ray' + j).setAttribute('points', pts);
      $('ray' + j).setAttribute('opacity', String(0.5 + 0.08 * Math.sin(t / 900 + j * 2)));
    });
  }
  function pose(o, t, alpha, enter) {
    const { k, g, b } = o;
    let x = k.x, y = k.y, rot = 0, by = 0, flip = 1, sc = k.s;
    const ph = k.ph * 6283;
    switch (k.kind) {
      case 'tramp': { const q = ((t + k.ph * k.per) % k.per) / k.per; by = -Math.sin(q * Math.PI) * k.A; break; }
      case 'tower': by = -Math.abs(Math.sin((t + ph) / 520)) * 6; break;
      case 'ladder': by = -((Math.sin((t + ph) / 700) + 1) * 0.5) * 70; break;
      case 'climb': by = -((Math.sin((t + ph) / 1100) + 1) * 0.5) * 60; x += Math.sin((t + ph) / 1300) * 8; break;
      case 'pit': by = Math.sin((t + ph) / 600) * 5; rot = Math.sin((t + ph) / 800) * 6; break;
      case 'run': {
        const q = ((t + k.ph * k.per) % k.per) / k.per, s = Math.sin(q * Math.PI * 2);
        x = lerp(k.x0, k.x1, (s + 1) / 2); flip = Math.cos(q * Math.PI * 2) >= 0 ? 1 : -1;
        by = -Math.abs(Math.sin(t / 130 + k.ph * 9)) * 7;
        if (o.lg) { const sw = Math.sin(t / 130 + k.ph * 9) * 5; o.lg.setAttribute('transform', `translate(0,${-Math.max(0, sw)})`); o.rg.setAttribute('transform', `translate(0,${-Math.max(0, -sw)})`); }
        break;
      }
      case 'sit': by = Math.sin((t + ph) / 900) * 2; break;
      case 'stand': by = -Math.abs(Math.sin((t + ph) / 700)) * 4; break;
      case 'slide': {
        const u = ((t / k.per) + k.ph) % 1;
        const [px, py, a] = slidePt(u);
        x = px; y = py - 8; rot = (a * 180) / Math.PI * 0.35;
        alpha *= clamp(Math.min(u / 0.06, (1 - u) / 0.08));
        break;
      }
    }
    let s = sc, ty = 0;
    if (enter !== undefined) { // arrival: drop in with a bounce
      const p = enter;
      s = sc * (p <= 0 ? 0 : Ez.back(clamp(p), 2));
      ty = -(1 - Ez.out3(clamp(p))) * 40;
      alpha *= clamp(p * 3);
    }
    g.setAttribute('transform', `translate(${x.toFixed(1)},${(y + ty).toFixed(1)}) scale(${(s * flip).toFixed(3)},${s.toFixed(3)})`);
    b.setAttribute('transform', `translate(0,${by.toFixed(1)}) rotate(${rot.toFixed(1)} 0 -40)`);
    const sh = g.querySelector('.ksh');
    if (sh) sh.setAttribute('transform', `translate(0,${(-by).toFixed(1)}) scale(${(1 - Math.min(0.5, -by / 160)).toFixed(3)},1)`);
    g.setAttribute('opacity', alpha.toFixed(3));
  }
  function motes(t) {
    this.motes.forEach((m, i) => {
      const y = m.y - ((t / 1000) * m.v) % 120, x = m.x + Math.sin(t / 1400 + m.ph) * 10;
      const el = $('mo' + i); el.setAttribute('cx', x.toFixed(1)); el.setAttribute('cy', y.toFixed(1));
      el.setAttribute('opacity', (0.35 + 0.35 * Math.sin(t / 700 + m.ph)).toFixed(2));
    });
  }
  function dayPill(t, flips) {
    // flips: [[t, index]] in time order; each one rolls the previous day up and the next one in
    let k = 0;
    for (let j = 0; j < flips.length; j++) if (t >= flips[j][0]) k = j;
    const cur = flips[k][1], prev = k > 0 ? flips[k - 1][1] : -1;
    const p = k > 0 ? Ez.out4(seg(t, flips[k][0], flips[k][0] + 260)) : 1;
    [0, 1, 2, 3].forEach((i) => {
      let y = 40, o = 0;
      if (i === cur) { y = (1 - p) * 30; o = clamp(p * 1.5); }
      else if (i === prev) { y = -p * 30; o = 1 - p; }
      st($('dp' + i), { transform: `translateY(${y}px)`, opacity: String(o) });
    });
  }
  return { build, rays, pose, motes, dayPill };
})();

CLIPS.zone = {
  w: 960, h: 1080, dur: 7000,
  build(root) { ZONE.build.call(this, root, 'empty'); },
  seek(t) {
    const tl = seg(t, 2400, 3500);
    ZONE.rays(t, Ez.inOut(tl));
    ZONE.dayPill(t, [[0, 0], [2520, 1], [2900, 2], [3280, 3]]);
    this.kids.forEach((o) => {
      let a = 1;
      if (!o.k.keep) { const q = seg(t, o.k.out, o.k.out + 320); a = 1 - q; }
      ZONE.pose(o, t, a);
      if (!o.k.keep) { const q = seg(t, o.k.out, o.k.out + 320); if (q > 0) o.g.setAttribute('transform', o.g.getAttribute('transform') + ` scale(${(1 - 0.25 * q).toFixed(3)})`); }
    });
    ZONE.motes.call(this, t);
  },
};

CLIPS.zonefull = {
  w: 960, h: 1080, dur: 7000,
  build(root) { ZONE.build.call(this, root, 'full'); },
  seek(t) {
    ZONE.rays(t + 4000, 1);
    ZONE.dayPill(t, [[0, 3]]);
    let n = 0;
    this.kids.forEach((o) => {
      if (o.k.keep) { ZONE.pose(o, t + 4000, 1); return; }
      const t0 = 500 + (n++) * 150;
      ZONE.pose(o, t + 4000, 1, seg(t, t0, t0 + 520));
    });
    ZONE.motes.call(this, t + 4000);
  },
};
