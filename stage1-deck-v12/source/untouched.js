// Compare every v12 slide with v11 (same 56 slides): elements, motion, background, transition and notes.
const v11 = require('./out/scene_v11.json').slides, v12 = require('./out/scene.json').slides;
const strip = (s) => JSON.stringify({ els: s.els, fx: s.fx, bg: s.bg, tr: s.transition, notes: s.notes });
const same = [], changed = [];
v12.forEach((b, k) => (strip(v11[k]) === strip(b) ? same : changed).push(k + 1));
console.log('slides', v12.length, '| identical', same.length, '| changed', changed.join(' ') || 'none');
const t = (s) => s.els.filter((e) => e.k === 'text').map((e) => JSON.stringify(e.t));
for (const n of changed) {
  const a = v11[n - 1], b = v12[n - 1], ta = t(a), tb = t(b);
  console.log(`slide ${n}: text removed ${ta.filter((x) => !tb.includes(x)).join(' | ') || 'none'}`);
  console.log(`slide ${n}: text added ${tb.filter((x) => !ta.includes(x)).join(' | ') || 'none'}`);
  console.log(`slide ${n}: notes ${a.notes === b.notes ? 'unchanged' : 'changed'}; background and transition ${JSON.stringify([a.bg, a.transition]) === JSON.stringify([b.bg, b.transition]) ? 'unchanged' : 'changed'}`);
}
