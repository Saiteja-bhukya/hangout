// Shared UI pieces for the hangout app clips.
const INK = '#0B1A2B', CY = '#00B4E6', CYD = '#0089C2', MUTE = '#8494A7';
const AV = { SK: ['#00B4E6', '#0089C2'], VM: ['#0B5FA5', '#0B4A85'], AR: ['#45CBEF', '#12A8DA'], RS: ['#17324D', '#0B1A2B'], AN: ['#7FDBF5', '#3FC2EA'] };
function statusBar(dark = false) {
  const c = dark ? '#fff' : INK;
  return `<div class="sb" style="color:${c}"><span>9:41</span><span class="r">${icon('signal', 17, c, 2.4)}${icon('wifi', 17, c, 2.4)}${icon('battery-full', 22, c, 2)}</span></div>`;
}
function avatar(init, x, y, d = 36, extra = '') {
  const [a, b] = AV[init] || ['#B9C4CF', '#8494A7'];
  return `<div class="av" ${extra} style="left:${x}px;top:${y}px;width:${d}px;height:${d}px;font-size:${Math.round(d * 0.36)}px;background:linear-gradient(135deg,${a},${b})">${init}</div>`;
}
function tabbar(active, items) {
  return `<div class="tabbar">${items.map(([ic, lb]) => `<div class="tab ${lb === active ? 'on' : ''}">${icon(ic, 22, lb === active ? CYD : '#9AA8B7', 2)}<span>${lb}</span></div>`).join('')}<div class="home-ind"></div></div>`;
}
const CUST_TABS = [['house', 'Home'], ['compass', 'Discover'], ['route', 'Plan'], ['trophy', 'Rewards'], ['circle-user-round', 'Profile']];

// ---------------- group chat (problem) ----------------
const CHAT_MSGS = [
  [200, 'Sai', 'Plan for Saturday?'],
  [650, 'Vikram', 'Bowling?'],
  [1050, 'Ananya', 'Too far for me'],
  [1400, 'Rahul', 'Go-karting then?'],
  [1700, 'Vikram', 'How much is it?'],
  [1950, 'Sai', 'No idea, I’ll call them'],
  [2150, 'Ananya', 'Is it crowded on weekends?'],
  [2330, 'Kiran', 'Who’s booking?'],
  [2480, 'Rahul', 'I paid last time'],
  [2610, 'Meera', 'Sunday instead?'],
  [2730, 'Ananya', 'Can’t do Sunday'],
  [2840, 'Arjun', 'arcade?'],
  [2940, 'Zoya', 'what time'],
  [3030, 'Vikram', '??'],
  [3110, 'Kiran', 'where is it exactly'],
  [3190, 'Meera', '₹ per head?'],
  [3260, 'Rahul', 'send location'],
  [3330, 'Arjun', 'lol'],
  [3400, 'Zoya', 'wait which day'],
  [3460, 'Sai', 'guys'],
  [3520, 'Kiran', 'make a poll'],
  [3580, 'Meera', 'same'],
  [3640, 'Vikram', 'too expensive'],
  [3700, 'Arjun', 'is it even open'],
  [4300, '#sys', 'Rahul left the group'],
  [4750, 'Ananya', 'ok I’m out'],
];
const CHAT_NAMECOL = { Vikram: '#5D6E81', Ananya: '#7A8899', Rahul: '#4A5B6E', Kiran: '#8494A7', Meera: '#6B7B8D', Arjun: '#56677A', Zoya: '#7F8D9C' };
function makeChat(root) {
  const top = 112, bottom = 844 - 86;
  root.innerHTML = `${statusBar()}
  <div id="ch-head" class="abs" style="left:0;right:0;top:50px;height:62px;border-bottom:1px solid #EEF2F6;background:#fff;z-index:20">
    <div class="abs" style="left:14px;top:18px">${icon('chevron-left', 26, '#4A5B6E', 2.2)}</div>
    <div class="abs" style="left:46px;top:12px;width:40px;height:40px;border-radius:50%;background:#E3E9EF;display:flex;align-items:center;justify-content:center">${icon('users', 20, '#8494A7', 2)}</div>
    <div class="abs" style="left:96px;top:12px;font-weight:600;font-size:16px">Saturday plan??</div>
    <div id="ch-sub" class="abs t12" style="left:96px;top:33px;width:230px">Sai, Vikram, Ananya, Rahul +4</div>
    <div class="abs" style="right:18px;top:20px;display:flex;gap:16px">${icon('video', 22, '#8494A7', 2)}${icon('phone', 20, '#8494A7', 2)}</div>
  </div>
  <div id="ch-view" class="abs" style="left:0;right:0;top:${top}px;height:${bottom - top}px;overflow:hidden;background:#F7F9FB">
    <div id="ch-stack" class="abs" style="left:0;right:0;top:0;padding:14px 14px 18px;display:flex;flex-direction:column;gap:7px">
    ${CHAT_MSGS.map(([tm, who, txt], i) => {
      if (who === '#sys') return `<div class="m" data-i="${i}" style="align-self:center;margin:8px 0;font-size:12px;font-weight:600;color:#7A8899;background:#E9EEF3;border-radius:999px;padding:6px 12px">${txt}</div>`;
      const me = who === 'Sai';
      return `<div class="m" data-i="${i}" style="align-self:${me ? 'flex-end' : 'flex-start'};max-width:76%;transform-origin:${me ? 'right' : 'left'} bottom">
        ${me ? '' : `<div style="font-size:11px;font-weight:700;color:${CHAT_NAMECOL[who] || '#6B7B8D'};margin:0 0 2px 10px">${who}</div>`}
        <div style="background:${me ? '#D6DEE6' : '#fff'};border:1px solid ${me ? '#D6DEE6' : '#E6ECF1'};border-radius:18px;border-${me ? 'bottom-right' : 'bottom-left'}-radius:6px;padding:9px 13px;font-size:15px;line-height:1.3;color:#2A3B4E">${txt}</div></div>`;
    }).join('')}
    </div>
  </div>
  <div id="ch-pill" class="abs" style="right:14px;top:${bottom - 54}px;height:34px;padding:0 14px;border-radius:999px;background:#4A5B6E;color:#fff;font-size:13px;font-weight:700;display:flex;align-items:center;gap:6px;box-shadow:0 6px 16px rgba(11,26,43,.18);z-index:25">${icon('arrow-down', 15, '#fff', 2.6)}<span id="ch-count">0</span>&nbsp;unread</div>
  <div class="abs" style="left:0;right:0;top:${bottom}px;bottom:0;background:#fff;border-top:1px solid #EEF2F6">
    <div class="abs" style="left:14px;top:14px">${icon('plus', 26, '#8494A7', 2)}</div>
    <div class="abs" style="left:52px;right:56px;top:10px;height:38px;border-radius:19px;background:#F1F4F7;color:#9AA8B7;font-size:15px;display:flex;align-items:center;padding-left:16px">Message</div>
    <div class="abs" style="right:18px;top:16px">${icon('mic', 24, '#8494A7', 2)}</div>
    <div class="home-ind"></div>
  </div>`;
  const msgs = $$('.m', root);
  const viewH = bottom - top;
  const bot = msgs.map((m) => m.offsetTop + m.offsetHeight + 18);
  const S = bot.map((b) => Math.max(0, b - viewH));
  function seek(t) {
    let last = -1;
    msgs.forEach((m, i) => {
      const t0 = CHAT_MSGS[i][0];
      if (t >= t0) last = i;
      const p = seg(t, t0, t0 + 240);
      const s = p <= 0 ? 0.6 : lerp(0.6, 1, Ez.back(p, 1.8));
      st(m, { opacity: String(clamp(p * 3)), transform: `translateY(${(1 - Ez.out3(p)) * 10}px) scale(${s})` });
    });
    let scroll = 0;
    if (last >= 0) {
      const prev = last > 0 ? S[last - 1] : 0;
      scroll = lerp(prev, S[last], Ez.out3(seg(t, CHAT_MSGS[last][0], CHAT_MSGS[last][0] + 260)));
    }
    st($('ch-stack'), { transform: `translateY(${-scroll}px)` });
    const pc = seg(t, 2300, 3900);
    const pill = $('ch-pill');
    const pp = seg(t, 2300, 2650);
    st(pill, { opacity: String(pp), transform: `translateY(${(1 - Ez.out3(pp)) * 12}px) scale(${lerp(0.85, 1, Ez.back(pp))})` });
    $('ch-count').textContent = String(Math.round(lerp(12, 147, Ez.out2(pc))));
    $('ch-sub').textContent = t > 3300 && t < 4250 ? 'Vikram, Kiran and 3 others are typing…' : t >= 4250 ? 'Sai, Vikram, Ananya +4' : 'Sai, Vikram, Ananya, Rahul +4';
  }
  return { seek, msgs, top };
}
