// Compare every v8 slide with its v7 original: elements (minus page counter and progress rail), motion, background, notes.
const v7 = require('./out/scene_v7.json').slides, v8 = require('./out/scene.json').slides;
const strip = (s) => JSON.stringify({ els: s.els.filter((e) => !/^!!(pgn|rail1)$/.test(e.name)), fx: s.fx, bg: s.bg, tr: s.transition });
const out = { same: [], notesOnly: [], changed: [] };
v8.forEach((b, k) => {
  const a = v7[k], vis = strip(a) === strip(b), nt = a.notes === b.notes;
  (vis && nt ? out.same : vis ? out.notesOnly : out.changed).push(k + 1);
});
console.log('slides', v8.length);
for (const [k, v] of Object.entries(out)) console.log(k.padEnd(10), v.length, v.join(' '));
