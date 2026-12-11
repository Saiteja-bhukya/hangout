// Compare every v11 slide with v10 (same 56 slides): elements, motion, background, transition and notes.
const v10 = require('./out/scene_v10.json').slides, v11 = require('./out/scene.json').slides;
const strip = (s) => JSON.stringify({ els: s.els, fx: s.fx, bg: s.bg, tr: s.transition, notes: s.notes });
const same = [], changed = [];
v11.forEach((b, k) => (strip(v10[k]) === strip(b) ? same : changed).push(k + 1));
console.log('slides', v11.length, '| identical', same.length, '| changed', changed.join(' ') || 'none');
// for each changed slide: which elements went, which came, and whether notes, background and transition held
for (const n of changed) {
  const a = v10[n - 1], b = v11[n - 1];
  const an = new Set(a.els.map((e) => e.name)), bn = new Set(b.els.map((e) => e.name));
  const gone = [...an].filter((x) => !bn.has(x)), added = [...bn].filter((x) => !an.has(x));
  console.log(`slide ${n}: ${gone.length} elements removed, ${added.length} added; notes ${a.notes === b.notes ? 'unchanged' : 'changed'};`,
    `background and transition ${JSON.stringify([a.bg, a.transition]) === JSON.stringify([b.bg, b.transition]) ? 'unchanged' : 'changed'}; hold ${a.hold} -> ${b.hold}`);
}
// slide 53: the two statements under the table go, and the sensorless row's WHEN cell changes
const t = (s) => s.els.filter((e) => e.k === 'text').map((e) => JSON.stringify(e.t));
const a53 = t(v10[52]), b53 = t(v11[52]);
console.log('slide 53 text removed:', a53.filter((x) => !b53.includes(x)).join(' | '));
console.log('slide 53 text added:', b53.filter((x) => !a53.includes(x)).join(' | '));
