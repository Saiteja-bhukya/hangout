// Compare every v6 slide with its v5 original: elements (minus page counter and progress rail), motion, background, notes.
const v5 = require('./out/scene_v5.json').slides, v6 = require('./out/scene.json').slides;
const map = []; // v6 index (1-based) -> v5 index or null
for (let i = 1; i <= 59; i++) {
  if (i === 41 || i === 46) continue; // deleted in v6 (moat, value chain)
  if (map.length === 43) map.push(null); // new lean canvas before the business model canvas
  map.push(i);
}
const strip = (s) => JSON.stringify({ els: s.els.filter((e) => !/^!!(pgn|rail1)$/.test(e.name)), fx: s.fx, bg: s.bg, tr: s.transition });
const out = { same: [], notesOnly: [], changed: [], added: [] };
map.forEach((o, k) => {
  const n = k + 1;
  if (o === null) { out.added.push(n); return; }
  const a = v5[o - 1], b = v6[k];
  const vis = strip(a) === strip(b), nt = a.notes === b.notes;
  if (vis && nt) out.same.push(`${n}`); else if (vis) out.notesOnly.push(`${n}(v5 ${o})`); else out.changed.push(`${n}(v5 ${o})`);
});
console.log('slides', v6.length, 'mapped', map.length);
for (const [k, v] of Object.entries(out)) console.log(k.padEnd(10), v.length, v.join(' '));
