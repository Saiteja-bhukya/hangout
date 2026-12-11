// Problem: the group chat floods. Solution: the same chat collapses into one hangout plan, then the app home.
CLIPS.chat = {
  w: 390, h: 844, dur: 5600,
  build(root) { this.c = makeChat(root); },
  seek(t) { this.c.seek(t); },
};

CLIPS.solve = {
  w: 390, h: 844, dur: 6400,
  build(root) {
    root.innerHTML = `<div id="chatL" class="abs" style="inset:0"></div><div id="homeL" class="abs" style="inset:0"></div>
    <div id="plan" class="abs" style="left:18px;top:150px;width:354px;height:150px;border-radius:24px;background:linear-gradient(135deg,#00C6F2 0%,#00A3E0 55%,#0B7CC9 100%);box-shadow:0 18px 40px rgba(0,140,205,.32);color:#fff;overflow:hidden;z-index:40">
      <svg class="abs" style="right:-30px;top:-40px" width="200" height="200"><circle cx="100" cy="100" r="80" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="26"/></svg>
      <div class="abs" style="left:20px;top:18px;font-size:10.5px;font-weight:700;letter-spacing:.1em;opacity:.85">YOUR PLAN · SATURDAY</div>
      <div class="abs" style="left:20px;top:38px;font-size:22px;font-weight:700;letter-spacing:-.02em">Go-karting + Bowling</div>
      <div class="abs row" style="left:20px;top:72px;gap:6px;font-size:13px;font-weight:500;opacity:.92">${icon('clock-3', 15, '#fff', 2.2)}<span>Sat, 3:30 PM</span><span style="opacity:.6">·</span>${icon('map-pin', 15, '#fff', 2.2)}<span>Kondapur</span></div>
      <div class="abs" style="left:20px;top:104px;width:120px;height:32px">${['SK', 'VM', 'AR', 'RS'].map((a, i) => `<div class="av" style="left:${i * 24}px;top:0;width:32px;height:32px;font-size:10px;background:rgba(255,255,255,.22);border-color:rgba(255,255,255,.9)">${a}</div>`).join('')}</div>
      <div class="abs" style="left:132px;top:111px;font-size:13px;font-weight:600">4 going</div>
      <div id="plan-ok" class="abs row" style="right:16px;top:104px;height:32px;padding:0 12px;border-radius:999px;background:#fff;color:#0089C2;font-size:13px;font-weight:700;gap:5px">${icon('check', 15, '#0089C2', 3)}₹850 each</div>
    </div>`;
    this.chat = makeChat($('chatL'));
    this.chat.seek(99999);
    $('homeL').innerHTML = `${statusBar()}
      <div id="h1" class="abs" style="left:22px;top:62px">
        <div class="row t12" style="gap:4px;font-weight:600;color:#5D6E81">${icon('map-pin', 14, CYD, 2.4)}Kondapur, Hyderabad${icon('chevron-down', 14, '#5D6E81', 2.4)}</div>
        <div style="font-size:25px;font-weight:700;letter-spacing:-.025em;margin-top:6px">Hi Sai, ready to<br>step out?</div>
      </div>
      <div id="h1b" class="abs" style="right:22px;top:66px;width:42px;height:42px;border-radius:50%;background:#F1F5F8;display:flex;align-items:center;justify-content:center">${icon('bell', 20, INK, 2)}<i style="position:absolute;right:11px;top:10px;width:8px;height:8px;border-radius:50%;background:#00B4E6;border:2px solid #fff"></i></div>
      <div id="h2" class="abs row" style="left:18px;right:18px;top:318px;height:48px;border-radius:14px;background:#F3F6F9;padding:0 14px;gap:10px;color:#8494A7;font-size:15px">${icon('search', 19, '#8494A7', 2.2)}Search activities, venues…<span style="margin-left:auto">${icon('sliders-horizontal', 18, '#5D6E81', 2.2)}</span></div>
      <div id="h3" class="abs" style="left:18px;right:0;top:384px;height:92px;display:flex;gap:14px">
        ${[['car', 'Karting'], ['circle-dot', 'Bowling'], ['gamepad-2', 'Arcade'], ['glasses', 'VR'], ['key-round', 'Escape'], ['target', 'Laser tag']].map(([ic, lb], i) => `<div class="cat" style="display:flex;flex-direction:column;align-items:center;gap:7px;width:52px"><div style="width:52px;height:52px;border-radius:16px;background:${i === 0 ? '#E6F8FD' : '#F3F6F9'};display:flex;align-items:center;justify-content:center">${icon(ic, 23, i === 0 ? CYD : '#4A5B6E', 2)}</div><span style="font-size:11.5px;font-weight:600;color:#4A5B6E">${lb}</span></div>`).join('')}
      </div>
      <div id="h4" class="abs row" style="left:22px;right:22px;top:494px;justify-content:space-between"><span class="t17" style="font-weight:600">Live near you</span><span style="font-size:13px;font-weight:600;color:${CYD}">See all</span></div>
      <div id="h5" class="abs" style="left:18px;top:528px;width:600px;height:220px">
        ${[['Game Zone Arena', 'Arcade · 2.5 km', 'Quiet · 5 min wait', '#BDEBF8'], ['Striker’s Bowling', 'Bowling · 3.1 km', 'Moderate · 10 min', '#7FDBF5']].map(([n, m, l, c], i) => `<div class="card" style="left:${i * 268}px;top:0;width:254px;height:212px;overflow:hidden">
          <div style="height:112px;background:linear-gradient(135deg,${i ? '#E6F3FA' : '#E9F8FD'},${i ? '#CFE6F3' : '#C9EEFA'});position:relative">
            <svg class="abs" style="left:0;top:0" width="254" height="112">${[0, 1, 2, 3, 4].map((k) => `<circle cx="${40 + k * 50}" cy="${56 + (k % 2 ? 14 : -10)}" r="${18 + (k % 3) * 6}" fill="rgba(255,255,255,.45)"/>`).join('')}</svg>
            <div class="abs" style="left:12px;top:12px"><span class="live"><i></i>LIVE</span></div>
            <div class="abs" style="right:12px;top:12px;width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center">${icon('heart', 16, INK, 2)}</div>
          </div>
          <div style="padding:12px 14px"><div class="t15">${n}</div><div class="t12" style="margin-top:3px">${m}</div>
          <div class="row" style="gap:6px;margin-top:9px;font-size:12px;font-weight:600;color:#0089C2"><i style="width:8px;height:8px;border-radius:50%;background:${c};display:block"></i>${l}</div></div></div>`).join('')}
      </div>
      ${tabbar('Home', CUST_TABS)}`;
    this.homeIds = ['h1', 'h1b', 'h2', 'h3', 'h4', 'h5'];
    this.tab = $$('.tabbar', root)[0];
    // bubble geometry for the collapse
    this.bub = this.chat.msgs.map((m) => {
      const r = m.getBoundingClientRect();
      return { el: m, cx: r.left + r.width / 2, cy: r.top + r.height / 2, vis: r.bottom > 112 && r.top < 760 };
    });
  },
  seek(t) {
    // 1) bubbles fly into the plan card
    const target = { x: 195, y: 330 };
    const vis = this.bub.filter((b) => b.vis);
    vis.forEach((b, i) => {
      const t0 = 300 + i * 65, p = seg(t, t0, t0 + 820), e = Ez.inOut(p);
      const dx = (target.x - b.cx) * e, dy = (target.y - b.cy) * e - Math.sin(Math.PI * e) * 40;
      st(b.el, { opacity: String(1 - seg(t, t0 + 520, t0 + 820)), transform: `translate(${dx}px,${dy}px) scale(${lerp(1, 0.25, e)})` });
      b.el.firstElementChild && st(b.el.lastElementChild, { background: p > 0.15 ? '#BFEFFC' : '' });
    });
    const chrome = 1 - seg(t, 600, 1300);
    ['ch-head', 'ch-pill'].forEach((id) => st($(id), { opacity: String(chrome) }));
    st($('ch-view'), { background: `rgba(247,249,251,${chrome})` });
    $$('#chatL .sb, #chatL > div:last-child').forEach((e) => st(e, { opacity: String(chrome) }));
    // 2) the plan card resolves at centre, then docks into the home layout
    const pIn = seg(t, 1350, 2050);
    const dock = Ez.inOut(seg(t, 2650, 3450));
    const cy0 = 330 - 75, cy1 = 150;
    const sc = pIn <= 0 ? 0 : lerp(0.35, 1, Ez.spring(pIn, 6, 10));
    st($('plan'), { opacity: String(clamp(pIn * 3)), transform: `translateY(${lerp(cy0 - 150, 0, dock)}px) scale(${sc})` });
    popIn($('plan-ok'), t, 2050, 520);
    // 3) home UI builds in around it
    this.homeIds.forEach((id, i) => enter($(id), t, 2850 + i * 90, 520, { dy: 18 }));
    enter(this.tab, t, 3250, 500, { dy: 30, s0: 1 });
    st($('homeL').querySelector('.sb'), { opacity: String(seg(t, 2750, 3150)) });
    // live dots breathe
    $$('#homeL .live i').forEach((d) => st(d, { boxShadow: `0 0 0 ${3 + 3 * Math.sin(t / 220)}px rgba(0,180,230,.18)` }));
  },
};
