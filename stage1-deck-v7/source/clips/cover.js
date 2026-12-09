// Cover hero: a location pin drops onto the city, friends converge on it, and the activities nearby light up around them.
CLIPS.cover = {
  w: 960, h: 1080, dur: 6000,
  build(root) {
    const H = { x: 500, y: 452 }; // pin head centre
    const tip = { x: 500, y: 548 };
    this.H = H; this.tip = tip;
    const friends = [['SK', 196], ['VM', 244], ['AR', 296], ['RS', 344], ['AN', 32]];
    this.fr = friends.map(([init, a], i) => {
      const r = 250, rad = (a * Math.PI) / 180;
      const x = H.x + r * Math.cos(rad), y = H.y + r * Math.sin(rad);
      const R0 = 760; const sx = H.x + R0 * Math.cos(rad), sy = H.y + R0 * Math.sin(rad);
      const nx = -Math.sin(rad), ny = Math.cos(rad); // perpendicular for a curved approach
      return { init, x, y, sx, sy, cx: (x + sx) / 2 + nx * 150 * (i % 2 ? 1 : -1), cy: (y + sy) / 2 + ny * 150 * (i % 2 ? 1 : -1) };
    });
    const acts = [['car', 'Go-karting'], ['circle-dot', 'Bowling'], ['gamepad-2', 'Arcade'], ['glasses', 'VR gaming'], ['key-round', 'Escape rooms'], ['target', 'Laser tag'], ['trophy', 'Box cricket'], ['dumbbell', 'Trampoline'], ['goal', 'Turf']];
    this.acts = acts.map(([ic, lb], i) => {
      const a = ((-90 + i * 40 + (i % 2 ? 6 : -4)) * Math.PI) / 180;
      return { ic, lb, a, x: H.x + 362 * Math.cos(a), y: H.y + 40 + 386 * Math.sin(a) };
    });
    root.innerHTML = `
    <svg class="abs" style="left:0;top:0" width="960" height="1080">
      <defs>
        <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="1.7" fill="#C9D6E2"/></pattern>
        <radialGradient id="fadeR" cx="${H.x}" cy="${H.y + 60}" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <mask id="m"><circle id="mc" cx="${H.x}" cy="${H.y + 60}" r="520" fill="url(#fadeR)"/></mask>
        <radialGradient id="glow" cx="${H.x}" cy="${H.y + 40}" r="360" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#00B4E6" stop-opacity=".16"/><stop offset="1" stop-color="#00B4E6" stop-opacity="0"/></radialGradient>
        <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#28D3F8"/><stop offset=".55" stop-color="#00A8E2"/><stop offset="1" stop-color="#0A79C8"/></linearGradient>
      </defs>
      <g mask="url(#m)">
        <rect width="960" height="1080" fill="url(#dots)"/>
        <path d="M-20 300 C180 280 300 380 520 350 S860 250 990 300" fill="none" stroke="#EDF2F7" stroke-width="16" stroke-linecap="round"/>
        <path d="M-20 760 C200 720 380 800 560 760 S860 690 990 720" fill="none" stroke="#EDF2F7" stroke-width="16" stroke-linecap="round"/>
        <path d="M240 -20 C260 200 210 420 260 640 S300 980 280 1100" fill="none" stroke="#EDF2F7" stroke-width="12" stroke-linecap="round"/>
        <path d="M760 -20 C740 240 790 480 750 700 S720 980 740 1100" fill="none" stroke="#EDF2F7" stroke-width="12" stroke-linecap="round"/>
      </g>
      <circle id="glowc" cx="${H.x}" cy="${H.y + 40}" r="360" fill="url(#glow)"/>
      ${[0, 1, 2].map((k) => `<ellipse id="rp${k}" cx="${tip.x}" cy="${tip.y}" rx="10" ry="4" fill="none" stroke="#00B4E6" stroke-width="2.5"/>`).join('')}
      ${this.fr.map((f, i) => `<line id="cn${i}" x1="${H.x}" y1="${H.y}" x2="${f.x}" y2="${f.y}" stroke="#00B4E6" stroke-opacity=".38" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round"/>`).join('')}
      <ellipse id="psh" cx="${tip.x}" cy="${tip.y + 2}" rx="40" ry="11" fill="#0B1A2B" fill-opacity=".16"/>
      <g id="pin"><g transform="translate(${tip.x},${tip.y}) scale(1.22) translate(-56,-146)">
        <path d="M56 146C56 146 108 93 108 55C108 25 84.7 2 56 2S4 25 4 55C4 93 56 146 56 146Z" fill="url(#pg)"/>
        <path d="M56 146C56 146 108 93 108 55C108 25 84.7 2 56 2S4 25 4 55C4 93 56 146 56 146Z" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
        <circle cx="56" cy="55" r="24" fill="#fff"/><circle cx="56" cy="55" r="10" fill="#00A8E2"/>
      </g></g>
    </svg>
    ${this.fr.map((f, i) => `<div id="fa${i}" class="av" style="left:0;top:0;width:88px;height:88px;font-size:28px;border-width:4px;box-shadow:0 12px 26px rgba(11,26,43,.18);background:linear-gradient(135deg,${AV[f.init][0]},${AV[f.init][1]})">${f.init}</div>`).join('')}
    ${this.acts.map((a, i) => `<div id="ac${i}" class="abs row" style="left:0;top:0;height:56px;padding:0 20px 0 9px;border-radius:999px;background:#fff;border:1px solid #E8EEF3;box-shadow:0 10px 24px rgba(11,26,43,.08);gap:10px;white-space:nowrap">
      <div style="width:38px;height:38px;border-radius:50%;background:#E6F8FD;display:flex;align-items:center;justify-content:center">${icon(a.ic, 20, CYD, 2.2)}</div><span style="font-size:18px;font-weight:600;letter-spacing:-.01em">${a.lb}</span></div>`).join('')}`;
    this.aw = this.acts.map((a, i) => $('ac' + i).offsetWidth);
  },
  seek(t) {
    const { H, tip } = this;
    // grid reveal
    const g = Ez.out3(seg(t, 0, 900));
    st($('mc'), { r: String(lerp(240, 520, g)) });
    st($('mc'), { opacity: String(lerp(0.4, 1, g)) });
    st($('glowc'), { opacity: String(seg(t, 700, 1500)) });
    // pin drop with squash and stretch
    const d = seg(t, 250, 1250);
    const fall = d <= 0 ? -1 : Ez.bounce(d) - 1;
    let sx = 1, sy = 1;
    if (d > 0.3 && d < 0.5) { const q = Math.sin(((d - 0.3) / 0.2) * Math.PI); sx = 1 + 0.14 * q; sy = 1 - 0.16 * q; }
    else if (d > 0 && d <= 0.3) { sy = 1.06; sx = 0.96; }
    st($('pin'), { transform: `translate(0px,${fall * 300}px) translate(${tip.x}px,${tip.y}px) scale(${sx},${sy}) translate(${-tip.x}px,${-tip.y}px)`, opacity: String(clamp(d * 6)) });
    const sh = d <= 0 ? 0 : clamp(1 + fall * 1.4);
    st($('psh'), { opacity: String(sh), transform: `translate(${tip.x}px,${tip.y}px) scale(${lerp(0.4, 1, sh)}) translate(${-tip.x}px,${-tip.y}px)` });
    // ground ripples
    [0, 1, 2].forEach((k) => {
      const t0 = 620 + k * 600;
      const ph = t < t0 ? -1 : ((t - t0) % 1800) / 1800;
      const r = 20 + ph * 300;
      st($('rp' + k), { rx: String(Math.max(1, r)), ry: String(Math.max(1, r * 0.36)), opacity: String(ph < 0 ? 0 : 0.55 * (1 - ph)) });
    });
    // friends converge
    this.fr.forEach((f, i) => {
      const t0 = 1050 + i * 140, p = seg(t, t0, t0 + 900), e = Ez.out4(p);
      const x = (1 - e) * (1 - e) * f.sx + 2 * (1 - e) * e * f.cx + e * e * f.x;
      const y = (1 - e) * (1 - e) * f.sy + 2 * (1 - e) * e * f.cy + e * e * f.y;
      const s = p <= 0 ? 0.6 : lerp(0.6, 1, Ez.back(clamp(p * 1.2), 1.4));
      const bob = Math.sin(t / 900 + i * 1.3) * 3 * seg(t, t0 + 900, t0 + 1400);
      st($('fa' + i), { transform: `translate(${x - 44}px,${y - 44 + bob}px) scale(${s})`, opacity: String(clamp(p * 4)) });
      const c = Ez.inOut(seg(t, t0 + 650, t0 + 1250));
      const ln = $('cn' + i);
      st(ln, { opacity: String(c > 0 ? 1 : 0) });
      ln.setAttribute('x2', String(lerp(H.x, f.x, c)));
      ln.setAttribute('y2', String(lerp(H.y, f.y, c) + bob));
    });
    // activities light up around the group, then drift slowly
    this.acts.forEach((a, i) => {
      const t0 = 2350 + i * 110, p = seg(t, t0, t0 + 560);
      const drift = (t - 2350) / 1000 * 0.025 * seg(t, 2350, 3500);
      const x = H.x + 362 * Math.cos(a.a + drift), y = H.y + 40 + 386 * Math.sin(a.a + drift) + Math.sin(t / 1100 + i) * 4;
      const s = p <= 0 ? 0 : Ez.back(p, 1.9);
      st($('ac' + i), { transform: `translate(${x - this.aw[i] / 2}px,${y - 28}px) scale(${s})`, opacity: String(clamp(p * 3)) });
    });
  },
};

// Closing bookend: the finished scene keeps breathing (ripples, drifting chips, bobbing friends) from its first frame.
CLIPS.coverloop = Object.assign({}, CLIPS.cover, {
  dur: 6000,
  seek(t) { CLIPS.cover.seek.call(this, 6000 + t); },
});

// Closing slide: the cover's finished scene, held still. The dotted lines to the friends turn into solid accent
// lines one by one, then the pin pulses once (with one ripple) and the scene holds. Nothing loops.
CLIPS.closing = Object.assign({}, CLIPS.cover, {
  dur: 4200,
  seek(t) {
    CLIPS.cover.seek.call(this, 6000);
    const { tip } = this;
    [0, 1, 2].forEach((k) => st($('rp' + k), { opacity: '0' }));
    this.fr.forEach((f, i) => {
      const p = Ez.inOut(seg(t, 500 + i * 360, 900 + i * 360));
      const ln = $('cn' + i);
      ln.setAttribute('stroke-dasharray', p >= 1 ? 'none' : `${lerp(2, 300, p).toFixed(2)} ${lerp(9, 0, p).toFixed(2)}`);
      ln.setAttribute('stroke-opacity', String(lerp(0.38, 1, p)));
      ln.setAttribute('stroke-width', String(lerp(2.5, 4, p)));
    });
    const q = seg(t, 2700, 3500), s = 1 + 0.09 * Math.sin(Math.PI * q);
    st($('pin'), { transform: `translate(${tip.x}px,${tip.y}px) scale(${s}) translate(${-tip.x}px,${-tip.y}px)`, opacity: '1' });
    const ph = seg(t, 2700, 3900), r = 20 + ph * 300;
    st($('rp0'), { rx: String(r), ry: String(r * 0.36), opacity: String(ph <= 0 || ph >= 1 ? 0 : 0.55 * (1 - ph)) });
  },
});
