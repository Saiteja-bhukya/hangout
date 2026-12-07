// Motion clips for the HANGOUT Stage 1 deck, v2. Each clip plays once and settles on a composed last frame.
// Palette: paper F8FBFB, ink 0D2732, cyan 16C3D2, teal 0B7C86, cyan card E2F6F8, peach FFF1E7, orange B4501C.
const P = { paper: '#F8FBFB', ink: '#0D2732', body: '#44575F', cy: '#16C3D2', teal: '#0B7C86', cyc: '#E2F6F8', peach: '#FFF1E7', or: '#B4501C', hair: '#D3E2E5', quiet: '#6E838B' };
// seeded random (mulberry32)
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const SG = "'Space Grotesk',sans-serif";

// ---------------- cover: a pin drops on the city, friends converge, activities light up around them ----------------
CLIPS.cover2 = {
  w: 960, h: 984, dur: 5600,
  build(root) {
    root.style.background = P.paper;
    const H = { x: 470, y: 452 }, tip = { x: 470, y: 552 };
    this.H = H; this.tip = tip;
    const R = rng(11);
    const friends = [['AR', 198, '#16C3D2', '#0B7C86'], ['KV', 246, '#0D2732', '#1D4250'], ['PM', 296, '#5FD6E0', '#16C3D2'], ['SN', 344, '#0B7C86', '#085E66'], ['RT', 34, '#8EE2EA', '#3CC9D6']];
    this.fr = friends.map(([init, a, c1, c2], i) => {
      const r = 188, rad = (a * Math.PI) / 180;
      const x = H.x + r * Math.cos(rad), y = H.y + r * Math.sin(rad);
      const R0 = 760, sx = H.x + R0 * Math.cos(rad), sy = H.y + R0 * Math.sin(rad);
      const nx = -Math.sin(rad), ny = Math.cos(rad), bend = 120 + R() * 60;
      return { init, c1, c2, x, y, sx, sy, cx: (x + sx) / 2 + nx * bend * (i % 2 ? 1 : -1), cy: (y + sy) / 2 + ny * bend * (i % 2 ? 1 : -1) };
    });
    const acts = [['gamepad-2', 'Arcade'], ['car', 'Go-karting'], ['circle-dot', 'Bowling'], ['trophy', 'Box cricket'], ['glasses', 'VR gaming'], ['target', 'Laser tag'], ['key-round', 'Escape room'], ['dumbbell', 'Trampoline'], ['joystick', 'Game zone']];
    this.acts = acts.map(([ic, lb], i) => {
      const a = ((-90 + i * 40 + (R() - 0.5) * 10) * Math.PI) / 180;
      return { ic, lb, a, rx: 362 + (R() - 0.5) * 12, ry: 402 + (R() - 0.5) * 12 };
    });
    // a seeded scatter of city lights behind the grid
    const lights = Array.from({ length: 70 }, () => ({ x: R() * 960, y: R() * 984, r: 2 + R() * 3.2, d: R() }));
    this.lights = lights;
    root.innerHTML = `
    <svg class="abs" style="left:0;top:0" width="960" height="984">
      <defs>
        <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1.8" fill="#C7DADE"/></pattern>
        <radialGradient id="fadeR" cx="${H.x}" cy="${H.y + 50}" r="540" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#fff" stop-opacity=".92"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <mask id="m"><circle id="mc" cx="${H.x}" cy="${H.y + 50}" r="540" fill="url(#fadeR)"/></mask>
        <radialGradient id="glow" cx="${H.x}" cy="${H.y + 40}" r="360" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#16C3D2" stop-opacity=".18"/><stop offset="1" stop-color="#16C3D2" stop-opacity="0"/></radialGradient>
        <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4FDCE7"/><stop offset=".55" stop-color="#16C3D2"/><stop offset="1" stop-color="#0B7C86"/></linearGradient>
      </defs>
      <g mask="url(#m)">
        <rect width="960" height="984" fill="url(#dots)"/>
        <path d="M-20 280 C180 260 300 360 520 330 S860 230 990 280" fill="none" stroke="#E6EFF1" stroke-width="18" stroke-linecap="round"/>
        <path d="M-20 720 C200 680 380 760 560 720 S860 650 990 680" fill="none" stroke="#E6EFF1" stroke-width="18" stroke-linecap="round"/>
        <path d="M230 -20 C250 200 200 420 250 640 S290 900 270 1010" fill="none" stroke="#E6EFF1" stroke-width="13" stroke-linecap="round"/>
        <path d="M740 -20 C720 240 770 480 730 700 S700 900 720 1010" fill="none" stroke="#E6EFF1" stroke-width="13" stroke-linecap="round"/>
        ${lights.map((l, i) => `<circle id="lt${i}" cx="${l.x.toFixed(1)}" cy="${l.y.toFixed(1)}" r="${l.r.toFixed(1)}" fill="${i % 5 ? '#BFEFF4' : '#F7C9A9'}" opacity="0"/>`).join('')}
      </g>
      <circle id="glowc" cx="${H.x}" cy="${H.y + 40}" r="360" fill="url(#glow)"/>
      ${[0, 1, 2].map((k) => `<ellipse id="rp${k}" cx="${tip.x}" cy="${tip.y}" rx="10" ry="4" fill="none" stroke="#16C3D2" stroke-width="2.5"/>`).join('')}
      ${this.fr.map((f, i) => `<line id="cn${i}" x1="${H.x}" y1="${H.y}" x2="${f.x}" y2="${f.y}" stroke="#16C3D2" stroke-opacity=".45" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round"/>`).join('')}
      <ellipse id="psh" cx="${tip.x}" cy="${tip.y + 2}" rx="42" ry="12" fill="#0D2732" fill-opacity=".16"/>
      <g id="pin"><g transform="translate(${tip.x},${tip.y}) scale(1.26) translate(-56,-146)">
        <path d="M56 146C56 146 108 93 108 55C108 25 84.7 2 56 2S4 25 4 55C4 93 56 146 56 146Z" fill="url(#pg)"/>
        <path d="M56 146C56 146 108 93 108 55C108 25 84.7 2 56 2S4 25 4 55C4 93 56 146 56 146Z" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
        <circle cx="56" cy="55" r="24" fill="#fff"/><circle cx="56" cy="55" r="10" fill="#0B7C86"/>
      </g></g>
    </svg>
    ${this.fr.map((f, i) => `<div id="fa${i}" class="av" style="left:0;top:0;width:92px;height:92px;font-family:${SG};font-size:30px;font-weight:700;border-width:4px;box-shadow:0 12px 26px rgba(13,39,50,.16);background:linear-gradient(135deg,${f.c1},${f.c2})">${f.init}</div>`).join('')}
    ${this.acts.map((a, i) => `<div id="ac${i}" class="abs row" style="left:0;top:0;height:64px;padding:0 24px 0 10px;border-radius:999px;background:#fff;border:1.5px solid #DCE8EA;box-shadow:0 10px 24px rgba(13,39,50,.07);gap:12px;white-space:nowrap">
      <div style="width:44px;height:44px;border-radius:50%;background:#E2F6F8;display:flex;align-items:center;justify-content:center">${icon(a.ic, 24, '#0B7C86', 2.2)}</div><span style="font-size:24px;font-weight:600;letter-spacing:-.01em;color:#0D2732">${a.lb}</span></div>`).join('')}`;
    this.aw = this.acts.map((a, i) => $('ac' + i).offsetWidth);
  },
  seek(t) {
    const { H, tip } = this;
    const g = Ez.out3(seg(t, 0, 900));
    st($('mc'), { r: String(lerp(240, 540, g)) });
    st($('glowc'), { opacity: String(seg(t, 700, 1500)) });
    this.lights.forEach((l, i) => $('lt' + i).setAttribute('opacity', String(0.7 * Ez.out2(seg(t, 200 + l.d * 1400, 700 + l.d * 1400)))));
    const d = seg(t, 250, 1250);
    const fall = d <= 0 ? -1 : Ez.bounce(d) - 1;
    let sx = 1, sy = 1;
    if (d > 0.3 && d < 0.5) { const q = Math.sin(((d - 0.3) / 0.2) * Math.PI); sx = 1 + 0.14 * q; sy = 1 - 0.16 * q; } else if (d > 0 && d <= 0.3) { sy = 1.06; sx = 0.96; }
    st($('pin'), { transform: `translate(0px,${fall * 300}px) translate(${tip.x}px,${tip.y}px) scale(${sx},${sy}) translate(${-tip.x}px,${-tip.y}px)`, opacity: String(clamp(d * 6)) });
    const sh = d <= 0 ? 0 : clamp(1 + fall * 1.4);
    st($('psh'), { opacity: String(sh), transform: `translate(${tip.x}px,${tip.y}px) scale(${lerp(0.4, 1, sh)}) translate(${-tip.x}px,${-tip.y}px)` });
    // three ripples, each plays once
    [0, 1, 2].forEach((k) => {
      const ph = seg(t, 620 + k * 520, 620 + k * 520 + 1700);
      const r = 20 + ph * 300;
      st($('rp' + k), { rx: String(Math.max(1, r)), ry: String(Math.max(1, r * 0.36)), opacity: String(ph <= 0 || ph >= 1 ? 0 : 0.55 * (1 - ph)) });
    });
    this.fr.forEach((f, i) => {
      const t0 = 1050 + i * 140, p = seg(t, t0, t0 + 900), e = Ez.out4(p);
      const x = (1 - e) * (1 - e) * f.sx + 2 * (1 - e) * e * f.cx + e * e * f.x;
      const y = (1 - e) * (1 - e) * f.sy + 2 * (1 - e) * e * f.cy + e * e * f.y;
      const s = p <= 0 ? 0.6 : lerp(0.6, 1, Ez.back(clamp(p * 1.2), 1.4));
      st($('fa' + i), { transform: `translate(${x - 46}px,${y - 46}px) scale(${s})`, opacity: String(clamp(p * 4)) });
      const c = Ez.inOut(seg(t, t0 + 650, t0 + 1250));
      const ln = $('cn' + i);
      st(ln, { opacity: String(c > 0 ? 1 : 0) });
      ln.setAttribute('x2', String(lerp(H.x, f.x, c)));
      ln.setAttribute('y2', String(lerp(H.y, f.y, c)));
    });
    // activities light up around the group and ease into their final places (no endless drift)
    this.acts.forEach((a, i) => {
      const t0 = 2300 + i * 110, p = seg(t, t0, t0 + 560);
      const settle = Ez.out3(seg(t, t0, t0 + 2400));
      const ang = a.a - 0.06 * (1 - settle);
      const x = H.x + a.rx * Math.cos(ang), y = H.y + 40 + a.ry * Math.sin(ang);
      const s = p <= 0 ? 0 : Ez.back(p, 1.9);
      st($('ac' + i), { transform: `translate(${x - this.aw[i] / 2}px,${y - 32}px) scale(${s})`, opacity: String(clamp(p * 3)) });
    });
  },
};

// ---------------- Tuesday, 7:40 pm: friends on the sofa, phones out ----------------
CLIPS.sofa = {
  w: 852, h: 470, dur: 3600,
  build(root) {
    root.style.background = '#EAF7F9';
    const R = rng(7);
    // window city lights (seeded)
    const win = { x: 560, y: 46, w: 232, h: 168 };
    const city = Array.from({ length: 46 }, () => ({ x: win.x + 10 + R() * (win.w - 20), y: win.y + 70 + R() * (win.h - 80), r: 1.6 + R() * 2.2, d: R() }));
    const bld = Array.from({ length: 9 }, (_, i) => ({ x: win.x + i * (win.w / 9), w: win.w / 9 - 3, h: 40 + R() * 70 }));
    this.city = city;
    const people = [
      { x: 214, hair: '#0D2732', top: '#16C3D2', skin: '#E9C6A9' },
      { x: 330, hair: '#3A2A22', top: '#0B7C86', skin: '#D9AE8C' },
      { x: 446, hair: '#0D2732', top: '#7FD8E1', skin: '#C8946F' },
      { x: 562, hair: '#24343B', top: '#0D2732', skin: '#E3B998' },
    ];
    this.people = people;
    const person = (p, i) => `
      <g id="pp${i}">
        <ellipse cx="${p.x}" cy="318" rx="44" ry="10" fill="#0D2732" opacity=".06"/>
        <path d="M${p.x - 40} 330 Q${p.x - 42} 262 ${p.x} 256 Q${p.x + 42} 262 ${p.x + 40} 330 Z" fill="${p.top}"/>
        <circle cx="${p.x}" cy="226" r="28" fill="${p.skin}"/>
        <path d="M${p.x - 29} 222 Q${p.x - 28} 192 ${p.x} 192 Q${p.x + 29} 192 ${p.x + 29} 222 Q${p.x + 12} 206 ${p.x - 29} 222 Z" fill="${p.hair}"/>
        <ellipse id="gl${i}" cx="${p.x}" cy="262" rx="30" ry="26" fill="#16C3D2" opacity="0" style="filter:blur(8px)"/>
        <g transform="translate(${p.x - 15},270) rotate(${i % 2 ? 8 : -8} 15 22)">
          <rect width="30" height="46" rx="6" fill="#0D2732"/>
          <rect id="sc${i}" x="3" y="4" width="24" height="38" rx="3.5" fill="#24434E"/>
          <g clip-path="url(#cp${i})"><g id="fd${i}">${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<rect x="6" y="${8 + k * 9}" width="${12 + ((k * 7 + i * 3) % 8)}" height="4" rx="2" fill="#E2F6F8" opacity=".9"/>`).join('')}</g></g>
          <clipPath id="cp${i}"><rect x="3" y="4" width="24" height="38" rx="3.5"/></clipPath>
        </g>
        <path d="M${p.x - 36} 300 Q${p.x - 24} 292 ${p.x - 10} 296" stroke="${p.skin}" stroke-width="12" stroke-linecap="round" fill="none"/>
        <path d="M${p.x + 36} 300 Q${p.x + 24} 292 ${p.x + 10} 296" stroke="${p.skin}" stroke-width="12" stroke-linecap="round" fill="none"/>
      </g>`;
    root.innerHTML = `
    <svg class="abs" style="left:0;top:0" width="852" height="470">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E2F6F8"/><stop offset="1" stop-color="#F3FBFC"/></linearGradient>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D2732"/><stop offset="1" stop-color="#0B5761"/></linearGradient>
        <linearGradient id="sofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FE3EA"/><stop offset="1" stop-color="#7DD4DE"/></linearGradient>
      </defs>
      <rect width="852" height="470" fill="url(#wall)"/>
      <rect y="372" width="852" height="98" fill="#D6EEF1"/>
      <g id="room">
        <rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" rx="10" fill="url(#sky)"/>
        ${bld.map((b) => `<rect x="${b.x.toFixed(1)}" y="${(win.y + win.h - b.h).toFixed(1)}" width="${b.w.toFixed(1)}" height="${b.h.toFixed(1)}" fill="#123A45"/>`).join('')}
        ${city.map((c, i) => `<circle id="cl${i}" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${c.r.toFixed(1)}" fill="${i % 4 ? '#7FE0E8' : '#F7C9A9'}" opacity="0"/>`).join('')}
        <rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" rx="10" fill="none" stroke="#FFFFFF" stroke-width="8"/>
        <line x1="${win.x + win.w / 2}" y1="${win.y}" x2="${win.x + win.w / 2}" y2="${win.y + win.h}" stroke="#fff" stroke-width="6"/>
        <circle cx="${win.x + 190}" cy="${win.y + 38}" r="14" fill="#F2F6F7"/>
        <rect x="56" y="78" width="210" height="124" rx="10" fill="#0D2732"/>
        <rect x="64" y="86" width="194" height="108" rx="6" fill="#12333F"/>
        <path d="M150 122 L176 140 L150 158 Z" fill="#2E5A66"/>
        <rect x="150" y="202" width="22" height="22" fill="#0D2732"/>
        <rect x="118" y="222" width="86" height="8" rx="4" fill="#0D2732"/>
        <text x="58" y="50" font-family="${SG}" font-weight="700" font-size="26" fill="#0B7C86" letter-spacing="1.5">TUE 7:40 PM</text>
      </g>
      <g id="sofaG">
        <rect x="130" y="250" width="540" height="96" rx="34" fill="url(#sofa)"/>
        <rect x="108" y="290" width="70" height="96" rx="26" fill="#7DD4DE"/>
        <rect x="622" y="290" width="70" height="96" rx="26" fill="#7DD4DE"/>
      </g>
      ${people.map(person).join('')}
      <g id="sofaFront">
        <rect x="150" y="318" width="500" height="68" rx="22" fill="#A9E6EC"/>
        <rect x="150" y="386" width="12" height="22" rx="4" fill="#0D2732"/><rect x="638" y="386" width="12" height="22" rx="4" fill="#0D2732"/>
      </g>
    </svg>
    <div id="bub" class="abs" style="left:292px;top:104px;transform-origin:30% 100%">
      <div style="position:relative;background:#fff;border-radius:22px;padding:14px 24px;box-shadow:0 10px 26px rgba(13,39,50,.10);font-family:${SG};font-weight:700;font-size:28px;color:#0D2732;white-space:nowrap;letter-spacing:-.01em"><span id="bt"></span><span id="caret" style="display:inline-block;width:3px;height:28px;background:#16C3D2;margin-left:3px;vertical-align:-4px"></span></div>
      <div style="position:absolute;left:96px;bottom:-14px;width:22px;height:22px;background:#fff;border-radius:50%"></div>
      <div style="position:absolute;left:112px;bottom:-30px;width:12px;height:12px;background:#fff;border-radius:50%"></div>
    </div>`;
    this.msg = 'where do we even go?';
  },
  seek(t) {
    st($('room'), { opacity: String(Ez.out2(seg(t, 0, 500))) });
    this.city.forEach((c, i) => $('cl' + i).setAttribute('opacity', String(0.85 * seg(t, 300 + c.d * 900, 600 + c.d * 900))));
    enter($('sofaG'), t, 100, 500, { dy: 16, s0: 1 });
    enter($('sofaFront'), t, 100, 500, { dy: 16, s0: 1 });
    this.people.forEach((p, i) => {
      enter($('pp' + i), t, 250 + i * 110, 520, { dy: 22, s0: 1 });
      const on = Ez.out2(seg(t, 900 + i * 180, 1300 + i * 180));
      $('gl' + i).setAttribute('opacity', String(0.35 * on));
      $('sc' + i).setAttribute('fill', on > 0.5 ? '#16C3D2' : '#24434E');
      const scroll = Ez.inOut(seg(t, 1100 + i * 180, 3000));
      $('fd' + i).setAttribute('transform', `translate(0,${-scroll * (20 + i * 6)})`);
    });
    const b = seg(t, 1600, 2000);
    st($('bub'), { opacity: String(clamp(b * 2.5)), transform: `scale(${b <= 0 ? 0.6 : lerp(0.6, 1, Ez.back(b, 1.8))})` });
    const n = Math.round(this.msg.length * seg(t, 1900, 2900));
    $('bt').textContent = this.msg.slice(0, n);
    st($('caret'), { opacity: t > 3050 ? '0' : '1' });
  },
};

// ---------------- the same Tuesday, across town: an open game zone with idle machines ----------------
CLIPS.idle = {
  w: 852, h: 470, dur: 3600,
  build(root) {
    root.style.background = '#FFF1E7';
    const R = rng(23);
    const cab = [0, 1, 2, 3, 4].map((i) => ({ x: 70 + i * 104, c: ['#B4501C', '#E07A3F', '#0D2732', '#C96231', '#F09A62'][i] }));
    this.cab = cab;
    // perspective floor grid (one-point, vanishing point above centre)
    const vx = 426, vy = 150, fy = 330;
    const rays = Array.from({ length: 15 }, (_, i) => -560 + i * 140).map((xb) => {
      const xt = vx + (xb - vx) * (fy - vy) / (470 - vy);
      return `<line x1="${xt.toFixed(1)}" y1="${fy}" x2="${xb}" y2="470" stroke="#F2CFB8" stroke-width="1.5"/>`;
    }).join('');
    const rows = [0, 1, 2, 3, 4].map((k) => { const y = fy + Math.pow(k / 4, 1.7) * 140; return `<line x1="0" y1="${y.toFixed(1)}" x2="852" y2="${y.toFixed(1)}" stroke="#F2CFB8" stroke-width="1.5"/>`; }).join('');
    this.att = cab.map(() => Array.from({ length: 6 }, () => R()));
    root.innerHTML = `
    <svg class="abs" style="left:0;top:0" width="852" height="470">
      <defs>
        <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7D6"/><stop offset="1" stop-color="#FFF3EA"/></linearGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      </defs>
      <rect width="852" height="330" fill="url(#wl)"/>
      <rect y="330" width="852" height="140" fill="#FFF8F2"/>
      <g id="floor">${rays}${rows}</g>
      <rect id="beamR" x="-300" y="330" width="260" height="140" fill="url(#beam)"/>
      <g id="sign">
        <rect x="70" y="34" width="244" height="56" rx="12" fill="#0D2732"/>
        <text x="192" y="72" text-anchor="middle" font-family="${SG}" font-weight="700" font-size="26" fill="#FFF1E7" letter-spacing="3">GAME ZONE</text>
        <rect id="open" x="340" y="40" width="112" height="44" rx="22" fill="none" stroke="#B4501C" stroke-width="3"/>
        <text id="openT" x="396" y="70" text-anchor="middle" font-family="${SG}" font-weight="700" font-size="24" fill="#B4501C" letter-spacing="2">OPEN</text>
        <text x="794" y="72" text-anchor="end" font-family="${SG}" font-weight="700" font-size="26" fill="#B4501C" letter-spacing="1.5">TUE 7:40 PM</text>
      </g>
      ${cab.map((c, i) => `
      <g id="cb${i}">
        <ellipse cx="${c.x + 44}" cy="334" rx="52" ry="8" fill="#0D2732" opacity=".07"/>
        <path d="M${c.x} 330 L${c.x} 150 Q${c.x} 122 ${c.x + 20} 118 L${c.x + 70} 112 Q${c.x + 88} 112 ${c.x + 88} 132 L${c.x + 88} 330 Z" fill="${c.c}"/>
        <rect x="${c.x + 10}" y="134" width="68" height="62" rx="7" fill="#0D2732"/>
        <g id="at${i}" opacity="0">${this.att[i].map((v, k) => `<rect x="${c.x + 16 + k * 10}" y="${186 - v * 40}" width="7" height="${(v * 40 + 4).toFixed(1)}" rx="2" fill="${k % 2 ? '#16C3D2' : '#FFC79E'}"/>`).join('')}</g>
        <rect x="${c.x + 6}" y="212" width="76" height="26" rx="6" fill="#0D2732" opacity=".85"/>
        <circle cx="${c.x + 26}" cy="225" r="6" fill="#FFF1E7"/><circle cx="${c.x + 46}" cy="225" r="5" fill="#16C3D2"/><circle cx="${c.x + 62}" cy="225" r="5" fill="#FFC79E"/>
        <rect x="${c.x + 30}" y="262" width="28" height="16" rx="3" fill="#0D2732" opacity=".55"/>
      </g>`).join('')}
      <g id="hockey">
        <path d="M600 300 L790 300 L812 360 L578 360 Z" fill="#0D2732"/>
        <path d="M610 306 L780 306 L798 352 L592 352 Z" fill="#E2F6F8"/>
        <line x1="695" y1="306" x2="695" y2="352" stroke="#9FE3EA" stroke-width="2"/>
        <circle cx="695" cy="329" r="12" fill="none" stroke="#9FE3EA" stroke-width="2"/>
        <rect x="594" y="360" width="10" height="40" fill="#0D2732"/><rect x="786" y="360" width="10" height="40" fill="#0D2732"/>
      </g>
      <g id="desk">
        <rect x="610" y="196" width="190" height="84" rx="10" fill="#B4501C"/>
        <rect x="604" y="186" width="202" height="16" rx="6" fill="#0D2732"/>
        <g transform="translate(654,160)"><path d="M0 26 L48 18 L96 26 L96 30 L48 24 L0 30 Z" fill="#0D2732" opacity=".25"/><path d="M2 24 L48 14 L48 22 L2 30 Z" fill="#fff"/><path d="M94 24 L48 14 L48 22 L94 30 Z" fill="#F6F2EE"/>
        ${[0, 1, 2].map((k) => `<line x1="${10}" y1="${23 - k * 2.2 + 2}" x2="${40}" y2="${17 - k * 2.2 + 2}" stroke="#C9B8AA" stroke-width="1.4"/>`).join('')}</g>
      </g>
    </svg>`;
  },
  seek(t) {
    st($('sign'), { opacity: String(Ez.out2(seg(t, 0, 500))) });
    st($('floor'), { opacity: String(Ez.out2(seg(t, 0, 600))) });
    this.cab.forEach((c, i) => {
      enter($('cb' + i), t, 150 + i * 90, 520, { dy: 20, s0: 1 });
      // attract mode: screens light one by one, bars settle to a still pattern
      const on = seg(t, 900 + i * 200, 1300 + i * 200);
      $('at' + i).setAttribute('opacity', String(on));
    });
    enter($('hockey'), t, 500, 520, { dy: 20, s0: 1 });
    enter($('desk'), t, 600, 520, { dy: 20, s0: 1 });
    // the OPEN sign lights once
    const o = seg(t, 1500, 1900);
    $('open').setAttribute('fill', o > 0.5 ? '#B4501C' : 'none');
    $('openT').setAttribute('fill', o > 0.5 ? '#FFF1E7' : '#B4501C');
    // a single light sweep across the empty floor
    const b = Ez.inOut(seg(t, 1800, 3400));
    $('beamR').setAttribute('x', String(lerp(-300, 900, b)));
  },
};
