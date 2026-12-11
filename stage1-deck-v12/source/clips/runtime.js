// Deterministic motion helpers shared by every clip. A clip is pure: seek(tMs) sets the DOM to that instant.
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const Ez = {
  lin: (t) => t,
  out2: (t) => 1 - (1 - t) * (1 - t),
  out3: (t) => 1 - Math.pow(1 - t, 3),
  out4: (t) => 1 - Math.pow(1 - t, 4),
  out5: (t) => 1 - Math.pow(1 - t, 5),
  in2: (t) => t * t,
  in3: (t) => t * t * t,
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  inOut2: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  back: (t, s = 1.6) => 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2),
  // damped spring that settles at 1 (overshoot ~12%)
  spring: (t, k = 7, w = 11) => (t >= 1 ? 1 : 1 - Math.exp(-k * t) * Math.cos(w * t)),
  // bounce on landing
  bounce: (t) => {
    const n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t;
    if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
    return n * (t -= 2.625 / d) * t + 0.984375;
  },
};
const $ = (id) => document.getElementById(id);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
function st(el, o) { if (!el) return; for (const k in o) el.style[k] = o[k]; }
// standard entrance: fade + rise + scale from a start time
function enter(el, t, t0, dur = 420, { dy = 14, s0 = 0.96, ease = Ez.out4, dx = 0 } = {}) {
  const p = ease(seg(t, t0, t0 + dur));
  st(el, { opacity: String(clamp(seg(t, t0, t0 + dur * 0.7))), transform: `translate(${(1 - p) * dx}px,${(1 - p) * dy}px) scale(${lerp(s0, 1, p)})` });
  return p;
}
function popIn(el, t, t0, dur = 520) {
  const p = seg(t, t0, t0 + dur);
  const s = p <= 0 ? 0 : Ez.back(p, 2.2);
  st(el, { opacity: String(clamp(p * 2.5)), transform: `scale(${Math.max(0, s)})` });
  return p;
}
const fmtIN = (n) => { // Indian digit grouping
  const s = String(Math.round(n));
  if (s.length <= 3) return s;
  const last3 = s.slice(-3), rest = s.slice(0, -3);
  return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3;
};
function icon(name, size = 20, color = 'currentColor', sw = 2) {
  const svg = (window.ICONS || {})[name];
  if (!svg) return `<span style="display:inline-block;width:${size}px;height:${size}px"></span>`;
  return svg.replace('<svg', `<svg style="display:block;flex:none" `).replace(/width="24"/, `width="${size}"`).replace(/height="24"/, `height="${size}"`)
    .replace(/stroke="currentColor"/, `stroke="${color}"`).replace(/stroke-width="2"/, `stroke-width="${sw}"`);
}
// seeded random so every render is identical
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
