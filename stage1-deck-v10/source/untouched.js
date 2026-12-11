// Compare every v10 slide with v9 (same 56 slides): elements, motion, background, transition and notes.
const v9 = require('./out/scene_v9.json').slides, v10 = require('./out/scene.json').slides;
const strip = (s) => JSON.stringify({ els: s.els, fx: s.fx, bg: s.bg, tr: s.transition, notes: s.notes });
const same = [], changed = [];
v10.forEach((b, k) => (strip(v9[k]) === strip(b) ? same : changed).push(k + 1));
console.log('slides', v10.length, '| identical', same.length, '| changed', changed.join(' ') || 'none');
// slide 1: the logo card is removed and the logo moves left; nothing else may change
const a = v9[0], b = v10[0], A = new Map(a.els.map((e) => [e.name, e]));
console.log('slide 1 removed:', a.els.filter((e) => !b.els.some((x) => x.name === e.name)).map((e) => e.name).join(' ') || 'none');
b.els.forEach((e) => {
  const o = A.get(e.name);
  if (!o) return console.log('slide 1 added:', e.name);
  const keys = [...new Set([...Object.keys(o), ...Object.keys(e)])].filter((k) => JSON.stringify(o[k]) !== JSON.stringify(e[k]));
  if (keys.length) console.log(`slide 1 ${e.name} changed: ${keys.map((k) => `${k} ${o[k]} -> ${typeof e[k] === 'number' ? e[k].toFixed(2) : e[k]}`).join(', ')}`);
});
console.log('slide 1 motion unchanged apart from the card:', JSON.stringify(a.fx.filter((f) => f.name !== 'iithcard')) === JSON.stringify(b.fx));
console.log('slide 1 notes, background and transition unchanged:', a.notes === b.notes && JSON.stringify([a.bg, a.transition]) === JSON.stringify([b.bg, b.transition]));
