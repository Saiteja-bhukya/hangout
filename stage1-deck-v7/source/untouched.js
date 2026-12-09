// Compare every v7 slide with its v6 original: elements (minus page counter and progress rail), motion, background, notes.
const v6 = require('./out/scene_v6.json').slides, v7 = require('./out/scene.json').slides;
const map = []; // v7 index (1-based) -> v6 index or null
for (let i = 1; i <= 58; i++) map.push(i === 45 ? null : i); // v7: the business model canvas (v6 45) is replaced by lean canvas part 2
const strip = (s) => JSON.stringify({ els: s.els.filter((e) => !/^!!(pgn|rail1)$/.test(e.name)), fx: s.fx, bg: s.bg, tr: s.transition });
const out = { same: [], notesOnly: [], changed: [], added: [] };
map.forEach((o, k) => {
  const n = k + 1;
  if (o === null) { out.added.push(n); return; }
  const a = v6[o - 1], b = v7[k];
  const vis = strip(a) === strip(b), nt = a.notes === b.notes;
  if (vis && nt) out.same.push(`${n}`); else if (vis) out.notesOnly.push(`${n}`); else out.changed.push(`${n}`);
});
console.log('slides', v7.length, 'mapped', map.length);
for (const [k, v] of Object.entries(out)) console.log(k.padEnd(10), v.length, v.join(' '));
