// Feature screens of the hangout customer and partner apps, each with one hero motion.
function topBar(title, right = ['share-2', 'heart']) {
  return `<div class="abs row" style="left:0;right:0;top:50px;height:50px;padding:0 16px;gap:10px;z-index:20">
    <div style="width:36px;height:36px;border-radius:50%;background:#F3F6F9;display:flex;align-items:center;justify-content:center">${icon('chevron-left', 22, INK, 2.2)}</div>
    <div style="flex:1;font-weight:600;font-size:16px;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${title}</div>
    ${right.map((r) => `<div style="width:36px;height:36px;border-radius:50%;background:#F3F6F9;display:flex;align-items:center;justify-content:center">${icon(r, 18, INK, 2)}</div>`).join('')}</div>`;
}
const pulseDot = (t) => `0 0 0 ${(3 + 4 * (0.5 + 0.5 * Math.sin(t / 240))).toFixed(2)}px rgba(0,180,230,${(0.28 - 0.14 * (0.5 + 0.5 * Math.sin(t / 240))).toFixed(3)})`;
function arcPath(cx, cy, r, a0, a1) { // angles in degrees, 0 = left, 180 = right (upper semicircle)
  const p = (a) => [cx - r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

// ---------------- LIVE CROWD ----------------
CLIPS.live = {
  w: 390, h: 844, dur: 6000,
  build(root) {
    const cx = 195, cy = 430, R = 100;
    const segs = [[0, 45, '#BDEBF8', 'Quiet'], [45, 90, '#00B4E6', 'Moderate'], [90, 135, '#0089C2', 'Busy'], [135, 180, '#0B5FA5', 'Peak']];
    const bars = [30, 42, 26, 20, 24, 40, 58, 74, 90, 96, 82, 60];
    const best = [2, 3, 4];
    root.innerHTML = `${statusBar(true)}
    <div class="abs" style="left:0;right:0;top:0;height:250px;background:linear-gradient(150deg,#00C4F0 0%,#0096D6 60%,#0B6FC0 100%);overflow:hidden">
      <svg class="abs" style="left:0;top:0" width="390" height="250">
        ${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M${-40 + k * 70} 250 L${80 + k * 70} 60" stroke="rgba(255,255,255,.07)" stroke-width="26"/>`).join('')}
        ${Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => ((r + c) % 2 ? '' : `<rect x="${292 + c * 14}" y="${96 + r * 14}" width="14" height="14" fill="rgba(255,255,255,.16)"/>`)).join('')).join('')}
      </svg>
    </div>
    <div class="abs row" style="left:0;right:0;top:50px;height:50px;padding:0 16px;gap:10px">
      <div style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center">${icon('chevron-left', 22, '#fff', 2.2)}</div>
      <div style="flex:1"></div>
      ${['share-2', 'heart'].map((r) => `<div style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center">${icon(r, 18, '#fff', 2)}</div>`).join('')}
    </div>
    <div class="abs" style="left:22px;top:126px;color:#fff">
      <div style="font-size:10.5px;font-weight:700;letter-spacing:.1em;opacity:.85">GO-KARTING · KONDAPUR</div>
      <div style="font-size:24px;font-weight:700;letter-spacing:-.02em;margin-top:6px">Sample venue · Go-karting</div>
      <div class="row" style="gap:6px;margin-top:8px;font-size:13px;font-weight:500;opacity:.95">${icon('star', 14, '#fff', 2.4)}4.6 (1.2k)<span style="opacity:.6">·</span>2.5 km away<span style="opacity:.6">·</span>Open till 11 PM</div>
    </div>
    <div class="card" style="left:16px;right:16px;top:222px;height:318px">
      <div class="abs row" style="left:18px;right:18px;top:18px;justify-content:space-between"><span class="t17" style="font-weight:600">Live crowd</span><span class="live" id="lv"><i id="lvd"></i>LIVE</span></div>
      <div class="abs t12" style="left:18px;top:44px">Posted by the venue · updated 2 min ago</div>
      <svg class="abs" style="left:-16px;top:-222px" width="390" height="844">
        ${segs.map(([a0, a1, c], i) => `<path id="gs${i}" d="${arcPath(cx, cy, R, a0 + 1.6, a1 - 1.6)}" fill="none" stroke="${c}" stroke-width="20" stroke-linecap="round"/>`).join('')}
        <g id="needle" style="transform-origin:${cx}px ${cy}px"><line x1="${cx}" y1="${cy}" x2="${cx - 82}" y2="${cy}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>
        <circle cx="${cx}" cy="${cy}" r="11" fill="${INK}"/><circle cx="${cx}" cy="${cy}" r="4" fill="#fff"/>
      </svg>
      <div class="abs t12" style="left:${cx - R - 16 - 10}px;top:${cy - 222 + 18}px;font-weight:600">Quiet</div>
      <div class="abs t12" style="left:${cx + R - 16 - 14}px;top:${cy - 222 + 18}px;font-weight:600">Peak</div>
      <div class="abs" style="left:0;right:0;top:${cy - 222 + 16}px;text-align:center"><div id="lvl" style="font-size:22px;font-weight:700;letter-spacing:-.02em">Moderate</div></div>
      <div class="abs row" style="left:18px;right:18px;top:262px;height:40px;border-radius:12px;background:#F4F8FB;justify-content:space-between;padding:0 14px">
        <span class="row t13" style="gap:6px;font-weight:600;color:#4A5B6E">${icon('timer', 16, CYD, 2.2)}Estimated wait</span>
        <span style="font-size:17px;font-weight:700;letter-spacing:-.01em"><span id="w0">0</span>–<span id="w1">0</span> min</span>
      </div>
    </div>
    <div class="card" style="left:16px;right:16px;top:552px;height:176px">
      <div class="abs row" style="left:18px;right:18px;top:16px;justify-content:space-between"><span class="t15">Crowd by hour · today</span><span id="bestchip" class="chip cy" style="height:26px;font-size:11.5px;padding:0 10px">${icon('sparkles', 13, '#0079AD', 2.2)}Best 1–4 PM</span></div>
      ${bars.map((v, i) => `<div class="bar abs" style="left:${22 + i * 27.5}px;bottom:40px;width:19px;height:${v}px;border-radius:6px 6px 3px 3px;background:${best.includes(i) ? 'linear-gradient(180deg,#22CBF2,#0096D6)' : i === 7 ? '#9FB0C1' : '#DDE5EC'};transform-origin:bottom"></div>`).join('')}
      <div class="abs" style="left:${22 + 7 * 27.5 - 6}px;top:44px;font-size:10px;font-weight:700;color:#4A5B6E">NOW</div>
      ${[['11 AM', 0], ['2 PM', 3], ['5 PM', 6], ['8 PM', 9]].map(([l, i]) => `<div class="abs t12" style="left:${16 + i * 27.5}px;bottom:16px;font-size:10.5px;font-weight:600">${l}</div>`).join('')}
    </div>
    <div id="deal" class="abs row" style="left:16px;right:16px;top:740px;height:40px;border-radius:12px;background:#E9F9FE;border:1px dashed #7FDBF5;padding:0 12px;gap:8px;font-size:12.5px;font-weight:600;color:#0079AD">${icon('tag', 16, '#0079AD', 2.2)}Off-peak deal: save 20% from 1 to 4 PM</div>
    <div class="abs" style="left:0;right:0;bottom:0;height:56px;background:#fff"></div>
    <div class="abs row" style="left:20px;bottom:18px;gap:2px;align-items:baseline"><span style="font-size:18px;font-weight:700">₹599</span><span class="t12">&nbsp;/ person</span></div>
    <div class="btn" style="right:16px;bottom:10px;width:160px;height:44px;border-radius:14px;font-size:15px">Book a slot</div>
    <div class="home-ind" style="bottom:4px;height:4px;width:110px"></div>`;
    this.geo = { cx, cy, R };
    this.len = $$('#root path[id^=gs]').map((p) => p.getTotalLength());
  },
  seek(t) {
    $$('#root path[id^=gs]').forEach((p, i) => {
      const L = this.len[i], q = Ez.out3(seg(t, 150 + i * 120, 650 + i * 120));
      st(p, { strokeDasharray: `${L} ${L}`, strokeDashoffset: String(L * (1 - q)), opacity: String(q > 0 ? 1 : 0) });
    });
    const a = 67.5 * Ez.spring(seg(t, 700, 2100), 5.2, 9.5);
    st($('needle'), { transform: `rotate(${a}deg)`, opacity: String(seg(t, 600, 800)) });
    const lv = seg(t, 1500, 1900);
    st($('lvl'), { opacity: String(lv), transform: `translateY(${(1 - Ez.out3(lv)) * 8}px)` });
    const w = Ez.out3(seg(t, 900, 1800));
    $('w0').textContent = String(Math.round(5 * w));
    $('w1').textContent = String(Math.round(10 * w));
    $$('#root .bar').forEach((b, i) => { const q = Ez.back(seg(t, 1700 + i * 70, 2200 + i * 70), 1.2); st(b, { transform: `scaleY(${Math.max(0, q)})` }); });
    popIn($('bestchip'), t, 2700, 520);
    enter($('deal'), t, 3200, 520, { dy: 16 });
    st($('lvd'), { boxShadow: pulseDot(t) });
  },
};

// ---------------- PLANNER ----------------
CLIPS.plan = {
  w: 390, h: 844, dur: 6400,
  build(root) {
    // stylised map
    const streets = ['M-10 70 C80 60 150 95 230 80 S350 60 410 72', 'M-10 168 C90 175 170 150 250 160 S360 186 410 176', 'M70 -10 C76 60 60 120 78 250', 'M190 -10 C182 70 206 140 196 250', 'M300 -10 C292 60 316 130 306 250'];
    const route = 'M76 176 C78 140 70 112 92 88 C122 64 168 86 196 82 C232 76 262 70 296 92 C318 106 300 128 306 140';
    root.innerHTML = `${statusBar()}${topBar('Plan an outing', ['bookmark'])}
    <div class="abs cap" style="left:20px;top:110px">You set</div>
    <div class="abs row" style="left:16px;top:130px;gap:6px;transform-origin:left;transform:scale(.97)">
      <span class="chip cy pin0">${icon('clock-3', 15, '#0079AD', 2.2)}3 hours</span>
      <span class="chip cy pin1">${icon('wallet', 15, '#0079AD', 2.2)}₹800 / person</span>
      <span class="chip cy pin2">${icon('map-pin', 15, '#0079AD', 2.2)}Kondapur</span>
    </div>
    <div id="finding" class="abs" style="left:20px;right:20px;top:184px"><div class="t13" style="font-weight:600">Finding plans that fit…</div><div style="margin-top:10px;height:6px;border-radius:3px;background:#EEF3F7;overflow:hidden"><div id="fbar" style="height:100%;width:0;background:linear-gradient(90deg,#22CBF2,#0096D6);border-radius:3px"></div></div></div>
    <div id="res" class="abs" style="left:20px;right:20px;top:180px">
      <span class="row" style="display:inline-flex;gap:5px;height:24px;padding:0 9px;border-radius:999px;background:linear-gradient(135deg,#00C2EE,#0094D4);color:#fff;font-size:10.5px;font-weight:800;letter-spacing:.08em">${icon('sparkles', 12, '#fff', 2.4)}BEST MATCH · 98%</span>
      <div style="font-size:21px;font-weight:700;letter-spacing:-.02em;margin-top:8px">Arcade thrill + bowling</div>
    </div>
    <div class="card" style="left:16px;right:16px;top:252px;height:238px;overflow:hidden">
      <svg class="abs" style="left:0;top:0" width="358" height="238" viewBox="0 0 358 238">
        <rect width="358" height="238" fill="#EEF3F7"/>
        <path d="M200 120 C230 110 270 118 290 140 C300 170 270 200 236 196 C206 192 190 150 200 120Z" fill="#DDF1F8"/>
        <path d="M18 196 C40 186 70 190 92 210 L92 238 L18 238Z" fill="#E2EEF4"/>
        ${streets.map((d, i) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${i < 2 ? 12 : 8}" stroke-linecap="round"/>`).join('')}
        <text x="118" y="140" font-size="10" font-weight="600" fill="#9AA8B7" font-family="Inter">KONDAPUR</text>
        <text x="222" y="212" font-size="10" font-weight="600" fill="#9AA8B7" font-family="Inter">HITEC CITY</text>
        <path id="rcase" d="${route}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
        <path id="rline" d="${route}" fill="none" stroke="#00A6E0" stroke-width="5" stroke-linecap="round"/>
        <circle id="me" cx="62" cy="200" r="7" fill="#0089C2" stroke="#fff" stroke-width="3"/>
      </svg>
      ${[[76, 176, '1'], [306, 140, '2']].map(([x, y, n], i) => `<div id="pin${i}" class="abs" style="left:${x - 17}px;top:${y - 44}px;width:34px;height:44px;transform-origin:50% 100%">
        <svg width="34" height="44" viewBox="0 0 34 44"><path d="M17 43C17 43 32 27.5 32 16.5C32 8 25.3 1.5 17 1.5S2 8 2 16.5C2 27.5 17 43 17 43Z" fill="${i ? '#0B5FA5' : '#00A6E0'}" stroke="#fff" stroke-width="2.5"/></svg>
        <div class="abs" style="left:0;top:7px;width:34px;text-align:center;color:#fff;font-size:13px;font-weight:800">${n}</div></div>`).join('')}
      <div id="travel" class="abs row" style="left:150px;top:44px;height:28px;padding:0 10px;border-radius:999px;background:#fff;box-shadow:0 4px 12px rgba(11,26,43,.12);font-size:12px;font-weight:700;gap:5px">${icon('car', 14, CYD, 2.2)}12 min · 3.2 km</div>
    </div>
    ${[['1', 'Sample arcade', '60 min · ₹250 · 5 min wait', '3:30 PM', '#00A6E0'], ['2', 'Sample bowling alley', '60 min · ₹400 · 8 min wait', '4:42 PM', '#0B5FA5']].map(([n, nm, m, tm, c], i) => `
    <div id="stop${i}" class="abs row" style="left:16px;right:16px;top:${504 + i * 78}px;height:68px;border-radius:16px;border:1px solid #EDF1F5;background:#fff;padding:0 14px;gap:12px">
      <div style="width:32px;height:32px;border-radius:50%;background:${c};color:#fff;font-weight:800;font-size:14px;display:flex;align-items:center;justify-content:center">${n}</div>
      <div style="flex:1"><div class="t15">${nm}</div><div class="t12" style="margin-top:2px">${m}</div></div>
      <div style="font-size:13px;font-weight:700;color:#4A5B6E">${tm}</div></div>`).join('')}
    <div class="abs row" style="left:16px;right:16px;top:666px;gap:8px">
      ${[['sum0', 'of 3 hours'], ['sum1', 'per person'], ['sum2', 'total travel']].map(([id, l]) => `<div style="flex:1;height:70px;border-radius:14px;background:#F4F8FB;padding:12px 12px"><div id="${id}" style="font-size:19px;font-weight:700;letter-spacing:-.02em">0</div><div class="t12" style="margin-top:3px;font-size:11px">${l}</div></div>`).join('')}
    </div>
    <div class="btn" style="left:16px;right:16px;bottom:24px">${icon('send', 18, '#fff', 2.2)}Share with the group</div>
    <div class="home-ind" style="bottom:6px;height:4px;width:110px"></div>`;
    this.L = $('rline').getTotalLength();
  },
  seek(t) {
    [0, 1, 2].forEach((i) => popIn($$('.pin' + i)[0], t, 150 + i * 160, 500));
    const f = seg(t, 750, 1550);
    st($('finding'), { opacity: String(seg(t, 650, 800) * (1 - seg(t, 1500, 1700))) });
    st($('fbar'), { width: `${Ez.inOut2(f) * 100}%` });
    enter($('res'), t, 1650, 520, { dy: 12 });
    const r = Ez.inOut(seg(t, 1900, 3100));
    ['rline', 'rcase'].forEach((id) => st($(id), { strokeDasharray: `${this.L} ${this.L}`, strokeDashoffset: String(this.L * (1 - r)) }));
    [1700, 3000].forEach((t0, i) => {
      const p = seg(t, t0, t0 + 650);
      const y = p <= 0 ? -60 : (Ez.bounce(p) - 1) * 60;
      const sq = p > 0.55 && p < 0.8 ? 1 - 0.12 * Math.sin(((p - 0.55) / 0.25) * Math.PI) : 1;
      st($('pin' + i), { opacity: String(clamp(p * 4)), transform: `translateY(${y}px) scale(${2 - sq}, ${sq})` });
    });
    popIn($('travel'), t, 3150, 520);
    st($('me'), { r: String(7 + 1.5 * Math.sin(t / 260)) });
    [0, 1].forEach((i) => enter($('stop' + i), t, 3300 + i * 160, 520, { dx: 24, dy: 0 }));
    const c = Ez.out3(seg(t, 3700, 4700));
    const m = Math.round(145 * c);
    $('sum0').textContent = `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
    $('sum1').textContent = `₹${Math.round(650 * c)}`;
    $('sum2').textContent = `${(3.2 * c).toFixed(1)} km`;
  },
};

// ---------------- GROUP POLL + SPLIT ----------------
CLIPS.poll = {
  w: 390, h: 844, dur: 6600,
  build(root) {
    const opts = [['Go-karting', 'car', 3], ['Bowling', 'circle-dot', 1], ['VR arena', 'glasses', 0]];
    root.innerHTML = `${statusBar()}${topBar('Saturday Gang Outing', ['ellipsis'])}
    <div class="abs" style="left:20px;top:110px;width:140px;height:40px">${['SK', 'VM', 'AR', 'RS'].map((a, i) => avatar(a, i * 28, 0, 40, `id="ha${i}"`)).join('')}</div>
    <div class="abs" style="left:150px;top:112px"><div class="t15">4 friends</div><div class="t12" style="margin-top:2px">Sat 3:30 PM · up to ₹800 each</div></div>
    <div class="card" style="left:16px;right:16px;top:168px;height:300px">
      <div class="abs cap cy" style="left:18px;top:18px">Poll · where should we go?</div>
      <div id="winlbl" class="abs row" style="right:18px;top:13px;height:24px;padding:0 9px;border-radius:999px;background:#E6F8FD;color:#0089C2;font-size:11px;font-weight:800;gap:4px">${icon('trophy', 13, '#0089C2', 2.4)}DECIDED</div>
      ${opts.map(([n, ic, v], i) => `<div id="opt${i}" class="abs" style="left:12px;right:12px;top:${50 + i * 80}px;height:70px;border-radius:16px;border:1.5px solid #EDF1F5;background:#fff">
        <div class="abs row" style="left:14px;top:12px;gap:8px">${icon(ic, 18, '#4A5B6E', 2.2)}<span class="t15">${n}</span><span id="ok${i}" style="display:inline-flex">${icon('circle-check', 18, '#00A6E0', 2.4)}</span></div>
        <div class="abs t13" style="right:14px;top:13px;font-weight:700;color:#4A5B6E"><span id="vc${i}">0</span> <span id="vl${i}">votes</span></div>
        <div class="abs" style="left:14px;right:14px;top:44px;height:10px;border-radius:5px;background:#EEF3F7;overflow:hidden"><div id="bar${i}" style="height:100%;width:0;border-radius:5px;background:${i === 0 ? 'linear-gradient(90deg,#22CBF2,#0096D6)' : '#B9C4CF'}"></div></div>
      </div>`).join('')}
    </div>
    ${[['SK', 0], ['VM', 1], ['AR', 0], ['RS', 0]].map(([a], k) => avatar(a, 0, 0, 26, `id="fly${k}"`)).join('')}
    <div id="split" class="card" style="left:16px;right:16px;top:482px;height:232px">
      <div class="abs row" style="left:18px;right:18px;top:16px;justify-content:space-between"><span class="t15">Split the bill</span><span class="t12" style="font-weight:600">Total ₹3,400</span></div>
      <div class="abs" style="left:18px;top:42px;font-size:30px;font-weight:700;letter-spacing:-.025em"><span id="each">₹3,400</span> <span id="eachl" style="font-size:15px;font-weight:600;color:#5D6E81">each</span></div>
      ${['SK', 'VM', 'AR', 'RS'].map((a, i) => `<div id="mem${i}" class="abs" style="left:${18 + i * 82}px;top:96px;width:74px;text-align:center">${avatar(a, 17, 0, 40)}<div style="margin-top:46px;font-size:12px;font-weight:700"><span id="pd${i}" style="color:${i < 2 ? '#0089C2' : '#9AA8B7'}">${i < 2 ? 'Paid' : 'Pending'}</span></div></div>`).join('')}
      <div class="abs row" style="left:18px;right:18px;top:176px;justify-content:space-between"><span class="t12" style="font-weight:600"><span id="paidn">0</span> of 4 paid</span><span class="t12">₹1,700 collected</span></div>
      <div class="abs" style="left:18px;right:18px;top:198px;height:8px;border-radius:4px;background:#EEF3F7;overflow:hidden"><div id="pbar" style="height:100%;width:0;background:linear-gradient(90deg,#22CBF2,#0096D6)"></div></div>
    </div>
    <div id="toast" class="abs row" style="left:50%;top:728px;height:36px;padding:0 14px;border-radius:999px;background:${INK};color:#fff;font-size:12.5px;font-weight:600;gap:7px;white-space:nowrap">${icon('message-circle', 15, '#7FDBF5', 2.4)}Reminder sent to AR and RS on WhatsApp</div>
    <div class="btn" style="left:16px;right:16px;bottom:22px;height:48px">Pay ₹850</div>
    <div class="home-ind" style="bottom:6px;height:4px;width:110px"></div>`;
    this.votes = [[0, 0, 650], [1, 1, 950], [2, 0, 1250], [3, 0, 1550]]; // [voter, option, time]
    const R = root.getBoundingClientRect();
    this.from = [0, 1, 2, 3].map((i) => { const r = $('ha' + i).getBoundingClientRect(); return [r.left + 7, r.top + 7]; });
    this.to = this.votes.map(([v, o], k) => { const r = $('opt' + o).getBoundingClientRect(); const n = this.votes.filter((x, j) => j < k && x[1] === o).length; return [r.right - 120 + n * 18, r.top + 8]; });
  },
  seek(t) {
    const counts = [0, 0, 0];
    this.votes.forEach(([v, o, t0], k) => {
      const p = seg(t, t0, t0 + 560), e = Ez.inOut(p);
      const [x0, y0] = this.from[v], [x1, y1] = this.to[k];
      const x = lerp(x0, x1, e), y = lerp(y0, y1, e) - Math.sin(Math.PI * e) * 70;
      st($('fly' + k), { left: x + 'px', top: y + 'px', opacity: String(p > 0 ? (p < 1 ? 1 : 1 - seg(t, t0 + 900, t0 + 1200)) : 0), transform: `scale(${p >= 1 ? lerp(1, 0.6, seg(t, t0 + 900, t0 + 1200)) : 1})` });
      if (t >= t0 + 560) counts[o]++;
    });
    [0, 1, 2].forEach((i) => {
      const target = counts[i] / 4;
      const prev = $('bar' + i).dataset.v ? Number($('bar' + i).dataset.v) : 0;
      // smooth: compute from vote times directly
      let w = 0;
      this.votes.forEach(([v, o, t0]) => { if (o === i) w += 0.25 * Ez.out3(seg(t, t0 + 520, t0 + 900)); });
      st($('bar' + i), { width: `${w * 100}%` });
      $('vc' + i).textContent = String(counts[i]);
      $('vl' + i).textContent = counts[i] === 1 ? 'vote' : 'votes';
    });
    const win = seg(t, 2150, 2550);
    st($('opt0'), { borderColor: win > 0 ? `rgba(0,180,230,${win})` : '#EDF1F5', background: `rgba(230,248,253,${win})`, transform: `scale(${1 + 0.03 * Math.sin(Math.PI * win)})` });
    popIn($('ok0'), t, 2250, 500); st($('ok1'), { display: 'none' }); st($('ok2'), { display: 'none' });
    popIn($('winlbl'), t, 2400, 500);
    enter($('split'), t, 2800, 600, { dy: 40, s0: 0.98 });
    const d = Ez.inOut(seg(t, 3400, 4100));
    const each = Math.round(lerp(3400, 850, d) / 10) * 10;
    $('each').textContent = '₹' + fmtIN(each);
    st($('eachl'), { opacity: String(seg(t, 3900, 4200)) });
    [0, 1, 2, 3].forEach((i) => enter($('mem' + i), t, 3500 + i * 110, 480, { dy: 10 }));
    const paid = Ez.out3(seg(t, 4300, 5000));
    st($('pbar'), { width: `${paid * 50}%` });
    $('paidn').textContent = String(t > 4500 ? 2 : t > 4350 ? 1 : 0);
    const tp = seg(t, 5000, 5400);
    st($('toast'), { opacity: String(tp), transform: `translateX(-50%) translateY(${(1 - Ez.out3(tp)) * 16}px)` });
  },
};

// ---------------- CHECK-IN + REWARDS ----------------
CLIPS.rewards = {
  w: 390, h: 844, dur: 6600,
  build(root) {
    const R = rng(7), N = 25, cell = 7;
    let qr = '';
    const finder = (x, y) => `<rect x="${x}" y="${y}" width="${cell * 7}" height="${cell * 7}" rx="6" fill="${INK}"/><rect x="${x + cell}" y="${y + cell}" width="${cell * 5}" height="${cell * 5}" rx="3" fill="#fff"/><rect x="${x + cell * 2}" y="${y + cell * 2}" width="${cell * 3}" height="${cell * 3}" rx="2" fill="${INK}"/>`;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const inF = (r < 8 && c < 8) || (r < 8 && c > N - 9) || (r > N - 9 && c < 8);
      if (!inF && R() > 0.52) qr += `<rect x="${c * cell}" y="${r * cell}" width="${cell - 0.6}" height="${cell - 0.6}" rx="1.4" fill="${INK}"/>`;
    }
    qr += finder(0, 0) + finder((N - 7) * cell, 0) + finder(0, (N - 7) * cell);
    const conf = [];
    const cr = rng(42);
    for (let i = 0; i < 46; i++) conf.push({ a: cr() * Math.PI * 2, v: 160 + cr() * 220, s: 5 + cr() * 6, rot: cr() * 720 - 360, c: ['#00B4E6', '#0089C2', '#7FDBF5', '#0B1A2B', '#BDEBF8', '#0B5FA5'][i % 6], sh: i % 3 });
    this.conf = conf;
    root.innerHTML = `${statusBar()}${topBar('Your visit', ['ellipsis'])}
    <div id="ticket" class="card" style="left:16px;right:16px;top:110px;height:330px;overflow:hidden">
      <div id="thead" class="abs" style="left:0;right:0;top:0;height:64px;background:#F4F8FB;padding:14px 18px">
        <div class="t15" id="tname">Sample venue · Go-karting</div><div class="t12" style="margin-top:3px">Sat, 3:30 PM · 4 guests · Pass 1 of 1</div></div>
      <div id="qr" class="abs" style="left:${(358 - N * cell) / 2}px;top:84px;width:${N * cell}px;height:${N * cell}px"><svg width="${N * cell}" height="${N * cell}">${qr}</svg>
        <div id="scan" class="abs" style="left:-10px;right:-10px;height:3px;border-radius:2px;background:#00B4E6;box-shadow:0 0 14px 3px rgba(0,180,230,.55)"></div></div>
      <div id="okc" class="abs" style="left:${358 / 2 - 62}px;top:${84 + (N * cell) / 2 - 62}px;width:124px;height:124px;border-radius:50%;background:linear-gradient(135deg,#00C6F2,#0094D4);display:flex;align-items:center;justify-content:center;box-shadow:0 14px 30px rgba(0,150,210,.35)">${icon('check', 64, '#fff', 3)}</div>
      <div id="tst" class="abs" style="left:0;right:0;top:282px;text-align:center;font-size:13px;font-weight:600;color:#5D6E81">Show this at the entry desk</div>
      <div id="tok" class="abs" style="left:0;right:0;top:276px;text-align:center"><div style="font-size:19px;font-weight:700;letter-spacing:-.02em">You’re checked in</div></div>
    </div>
    <div id="xpf" class="abs" style="left:0;right:0;top:300px;text-align:center;font-size:22px;font-weight:800;color:#0089C2">+120 XP · Coins added</div>
    <div class="card" style="left:16px;right:16px;top:454px;height:148px">
      <div class="abs" style="left:18px;top:18px;width:52px;height:52px;border-radius:16px;background:linear-gradient(135deg,#0B1A2B,#17324D);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:18px">04</div>
      <div class="abs" style="left:84px;top:20px"><div class="cap">Level 04</div><div style="font-size:19px;font-weight:700;letter-spacing:-.02em;margin-top:3px">Speed Demon</div></div>
      <div class="abs t13" style="right:18px;top:26px;font-weight:700;color:#0B1A2B"><span id="xpn">2,510</span><span style="color:#8494A7;font-weight:600"> / 3,000 XP</span></div>
      <div class="abs" style="left:18px;right:18px;top:88px;height:12px;border-radius:6px;background:#EEF3F7;overflow:hidden"><div id="xpb" style="height:100%;width:83.7%;border-radius:6px;background:linear-gradient(90deg,#22CBF2,#0096D6)"></div></div>
      <div class="abs t12" style="left:18px;top:112px;font-weight:600"><span id="xpto">490</span> XP to Level 05: Master Racer</div>
    </div>
    <div id="badge" class="card" style="left:16px;right:16px;top:616px;height:118px">
      <div id="medal" class="abs" style="left:18px;top:16px;width:84px;height:84px">
        <svg width="84" height="84" viewBox="0 0 84 84"><path d="M42 3L74 21V63L42 81L10 63V21Z" fill="url(#mg)" stroke="#fff" stroke-width="3"/><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22CBF2"/><stop offset="1" stop-color="#0B6FC0"/></linearGradient></defs></svg>
        <div class="abs" style="left:24px;top:24px">${icon('flag', 36, '#fff', 2.2)}</div></div>
      <div class="abs" style="left:118px;top:26px"><div class="cap cy">Badge unlocked</div><div style="font-size:19px;font-weight:700;letter-spacing:-.02em;margin-top:4px">First Lap</div><div class="t12" style="margin-top:4px">Your first go-karting visit</div></div>
    </div>
    <div id="confetti" class="abs" style="left:60px;top:658px;width:0;height:0;z-index:80">${conf.map((c, i) => `<i class="cf" style="position:absolute;display:block;width:${c.s}px;height:${c.sh === 2 ? c.s : c.s * 0.45}px;border-radius:${c.sh === 1 ? '50%' : '1.5px'};background:${c.c}"></i>`).join('')}</div>
    <div class="abs row" style="left:16px;right:16px;bottom:30px;gap:8px">${['Missions', 'Badges', 'Referrals', 'Leaderboard'].map((x, i) => `<span class="chip ${i === 1 ? 'cy' : ''}" style="height:32px;font-size:12.5px;padding:0 11px">${x}</span>`).join('')}</div>
    <div class="home-ind" style="bottom:6px;height:4px;width:110px"></div>`;
  },
  seek(t) {
    const sc = seg(t, 200, 1300);
    const y = (Math.sin(sc * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5) * 172;
    st($('scan'), { top: y + 'px', opacity: String(sc > 0 && sc < 1 ? 1 : 0) });
    const ok = seg(t, 1300, 1900);
    st($('qr'), { opacity: String(1 - seg(t, 1300, 1550)), filter: `blur(${seg(t, 1300, 1550) * 6}px)`, transform: `scale(${1 - 0.15 * seg(t, 1300, 1550)})` });
    st($('okc'), { opacity: String(clamp(ok * 3)), transform: `scale(${ok <= 0 ? 0 : Ez.spring(ok, 6, 11)})` });
    st($('tst'), { opacity: String(1 - seg(t, 1300, 1500)) });
    enter($('tok'), t, 1650, 420, { dy: 8 });
    st($('thead'), { background: t > 1400 ? `rgba(230,248,253,${seg(t, 1400, 1700)})` : '#F4F8FB' });
    const xf = seg(t, 1900, 2900);
    st($('xpf'), { opacity: String(Math.sin(Math.PI * clamp(xf * 1.15))), transform: `translateY(${-Ez.out3(xf) * 80 + 40}px) scale(${lerp(0.8, 1.1, Ez.out3(xf))})` });
    const g = Ez.inOut(seg(t, 2500, 3400));
    const xp = Math.round(lerp(2510, 2630, g));
    $('xpn').textContent = fmtIN(xp);
    $('xpto').textContent = String(3000 - xp);
    st($('xpb'), { width: `${(xp / 3000) * 100}%` });
    const b = seg(t, 3500, 4400);
    enter($('badge'), t, 3400, 500, { dy: 20 });
    st($('medal'), { transform: `perspective(400px) rotateY(${(1 - Ez.out4(b)) * 540}deg) scale(${b <= 0 ? 0.4 : lerp(0.4, 1, Ez.back(clamp(b * 1.4), 1.6))})` });
    const c = seg(t, 3900, 6000);
    const ce = $$('#confetti .cf');
    this.conf.forEach((k, i) => {
      const tt = c * 2.1;
      const x = Math.cos(k.a) * k.v * Ez.out3(clamp(c * 1.6)) * 0.9;
      const yv = -Math.abs(Math.sin(k.a)) * k.v * 0.95 * Ez.out3(clamp(c * 1.6)) + 260 * tt * tt * 0.5;
      st(ce[i], { transform: `translate(${x}px,${yv}px) rotate(${k.rot * c}deg)`, opacity: String(c <= 0 ? 0 : 1 - seg(c, 0.55, 1)) });
    });
  },
};

// ---------------- PARTNER APP ----------------
CLIPS.partner = {
  w: 390, h: 844, dur: 6400,
  build(root) {
    const week = [42, 38, 46, 51, 78, 96, 88];
    const px = (i) => 18 + i * 52, py = (v) => 160 - v * 1.1;
    let d = `M${px(0)} ${py(week[0])}`;
    for (let i = 1; i < 7; i++) { const x0 = px(i - 1), x1 = px(i); d += ` C${x0 + 26} ${py(week[i - 1])} ${x1 - 26} ${py(week[i])} ${x1} ${py(week[i])}`; }
    const area = d + ` L${px(6)} 168 L${px(0)} 168 Z`;
    root.innerHTML = `${statusBar()}
    <div id="notif" class="abs row" style="left:12px;right:12px;top:8px;height:66px;border-radius:20px;background:rgba(11,26,43,.94);color:#fff;padding:0 14px;gap:12px;z-index:90;box-shadow:0 14px 30px rgba(11,26,43,.3)">
      <div style="width:38px;height:38px;border-radius:11px;background:linear-gradient(135deg,#00C6F2,#0094D4);display:flex;align-items:center;justify-content:center">${icon('calendar-check', 20, '#fff', 2.2)}</div>
      <div style="flex:1"><div style="font-size:13px;font-weight:700">New booking · ₹3,400</div><div style="font-size:12px;opacity:.75;margin-top:2px">Saturday Gang · 4 guests · 3:30 PM</div></div><div style="font-size:11px;opacity:.6">now</div></div>
    <div class="abs row" style="left:18px;right:18px;top:58px;gap:10px">
      <div style="width:40px;height:40px;border-radius:12px;background:#0B1A2B;display:flex;align-items:center;justify-content:center">${icon('store', 20, '#fff', 2)}</div>
      <div style="flex:1"><div class="cap cy">Partner</div><div class="t15" style="margin-top:1px">Sample venue · Go-karting</div></div>
      <div style="width:38px;height:38px;border-radius:50%;background:#F3F6F9;display:flex;align-items:center;justify-content:center">${icon('bell', 19, INK, 2)}</div></div>
    <div class="card" style="left:16px;right:16px;top:112px;height:150px">
      <div class="abs row" style="left:18px;right:18px;top:16px;justify-content:space-between"><span class="t15">Live status</span><span class="live"><i id="pld"></i>CUSTOMERS SEE THIS</span></div>
      <div class="abs" style="left:14px;right:14px;top:50px;height:42px;border-radius:12px;background:#F1F5F8"></div>
      <div id="segsel" class="abs" style="left:18px;top:54px;width:77px;height:34px;border-radius:9px;background:linear-gradient(135deg,#00C2EE,#0094D4);box-shadow:0 4px 10px rgba(0,150,210,.3)"></div>
      ${['Quiet', 'Moderate', 'Busy', 'Peak'].map((s, i) => `<div id="sg${i}" class="abs" style="left:${18 + i * 80.5}px;top:54px;width:77px;height:34px;display:flex;align-items:center;justify-content:center;font-size:12.5px;font-weight:700;color:#5D6E81">${s}</div>`).join('')}
      <div class="abs row" style="left:18px;right:18px;top:106px;justify-content:space-between"><span class="row t13" style="gap:6px;font-weight:600">${icon('timer', 16, CYD, 2.2)}Wait time</span><span style="font-size:16px;font-weight:700;height:22px;overflow:hidden;position:relative;width:110px;text-align:right"><span id="wt" style="position:absolute;right:0;top:0;line-height:22px">10–15 min<br>20–30 min</span></span></div>
    </div>
    <div class="abs row" style="left:16px;right:16px;top:274px;gap:8px">
      ${[['k0', 'Bookings today', 'calendar-check'], ['k1', 'Checked in', 'scan-line'], ['k2', 'Revenue today', 'indian-rupee']].map(([id, l, ic]) => `<div class="card" style="position:relative;flex:1;height:96px;padding:12px">${icon(ic, 17, CYD, 2.2)}<div id="${id}" style="font-size:20px;font-weight:700;letter-spacing:-.02em;margin-top:8px">0</div><div class="t12" style="font-size:10.5px;margin-top:2px;font-weight:600">${l}</div></div>`).join('')}
    </div>
    <div class="card" style="left:16px;right:16px;top:382px;height:200px">
      <div class="abs row" style="left:18px;right:18px;top:16px;justify-content:space-between"><span class="t15">Bookings this week</span><span class="t12" style="font-weight:600">Mon–Sun</span></div>
      <svg class="abs" style="left:0;top:14px" width="358" height="190">
        <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00B4E6" stop-opacity=".28"/><stop offset="1" stop-color="#00B4E6" stop-opacity="0"/></linearGradient><clipPath id="clipw"><rect id="clipr" x="0" y="0" width="0" height="190"/></clipPath></defs>
        ${[0, 1, 2].map((k) => `<line x1="18" x2="340" y1="${60 + k * 50}" y2="${60 + k * 50}" stroke="#EEF3F7" stroke-width="1"/>`).join('')}
        <path d="${area}" fill="url(#ag)" clip-path="url(#clipw)"/>
        <path id="wline" d="${d}" fill="none" stroke="#00A6E0" stroke-width="3.5" stroke-linecap="round"/>
        ${week.map((v, i) => `<circle class="wd" cx="${px(i)}" cy="${py(v)}" r="4.5" fill="#fff" stroke="#00A6E0" stroke-width="3"/>`).join('')}
        ${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((l, i) => `<text x="${px(i)}" y="184" text-anchor="middle" font-size="11" font-weight="600" fill="#9AA8B7" font-family="Inter">${l}</text>`).join('')}
      </svg>
    </div>
    <div class="abs t15" style="left:20px;top:596px">Upcoming slots</div>
    <div id="slots" class="abs" style="left:16px;right:16px;top:624px;height:140px;overflow:hidden">
      <div id="slotsIn" class="abs" style="left:0;right:0;top:0">
      ${[['3:30 PM', 'Saturday Gang', '4 guests · Paid', true], ['4:00 PM', 'Rahul K.', '2 guests · Paid', false], ['4:30 PM', 'Walk-in', '3 guests · At desk', false]].map(([tm, n, m, nw], i) => `<div class="slot ${nw ? 'nw' : ''}" style="position:absolute;left:0;right:0;top:${(i - 1) * 64}px;height:56px;border-radius:14px;border:1px solid ${nw ? '#7FDBF5' : '#EDF1F5'};background:${nw ? '#F0FBFE' : '#fff'};display:flex;align-items:center;padding:0 14px;gap:12px">
        <div style="font-size:13px;font-weight:700;width:58px">${tm}</div><div style="flex:1"><div style="font-size:14px;font-weight:600">${n}</div><div class="t12" style="margin-top:1px">${m}</div></div>${nw ? `<span class="live" style="height:22px">NEW</span>` : icon('chevron-right', 18, '#9AA8B7', 2)}</div>`).join('')}
      </div>
    </div>
    ${tabbar('Home', [['layout-dashboard', 'Home'], ['calendar-days', 'Bookings'], ['scan-line', 'Scan'], ['megaphone', 'Promos'], ['wallet', 'Payouts']])}`;
    this.L = $('wline').getTotalLength();
  },
  seek(t) {
    const c = Ez.out3(seg(t, 200, 1300));
    const nb = t > 3500 ? 1 : 0;
    $('k0').textContent = String(Math.round(48 * c) + nb);
    $('k1').textContent = String(Math.round(31 * c));
    $('k2').textContent = '₹' + fmtIN(Math.round(38400 * c / 100) * 100 + (t > 3500 ? Math.round(3400 * Ez.out3(seg(t, 3500, 4100)) / 100) * 100 : 0));
    const ld = Ez.inOut(seg(t, 700, 2000));
    st($('wline'), { strokeDasharray: `${this.L} ${this.L}`, strokeDashoffset: String(this.L * (1 - ld)) });
    st($('clipr'), { width: String(18 + 322 * ld) });
    $$('#root .wd').forEach((e, i) => { const p = seg(t, 700 + (i / 6) * 1300, 900 + (i / 6) * 1300); st(e, { opacity: String(p), transform: `scale(${Ez.back(p)})`, transformOrigin: 'center', transformBox: 'fill-box' }); });
    // live status: Moderate -> Busy
    const sw = seg(t, 2300, 2800);
    const pos = lerp(1, 2, Ez.spring(sw, 6, 10));
    st($('segsel'), { left: `${18 + pos * 80.5}px` });
    [0, 1, 2, 3].forEach((i) => st($('sg' + i), { color: Math.abs(pos - i) < 0.5 ? '#fff' : '#5D6E81' }));
    st($('wt'), { transform: `translateY(${-22 * Ez.inOut(seg(t, 2450, 2850))}px)` });
    st($('pld'), { boxShadow: pulseDot(t) });
    // incoming booking
    const ni = Ez.out4(seg(t, 3100, 3500)), no = Ez.in2(seg(t, 4900, 5300));
    st($('notif'), { transform: `translateY(${(1 - ni) * -100 + no * -100}px)`, opacity: String(ni > 0 ? 1 - no : 0) });
    const sl = Ez.inOut(seg(t, 3600, 4200));
    st($('slotsIn'), { transform: `translateY(${sl * 64}px)` });
    const nw = $$('#root .slot.nw')[0];
    st(nw, { opacity: String(seg(t, 3700, 4100)) });
  },
};
