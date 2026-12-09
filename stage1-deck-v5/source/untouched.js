// Compare every v5 slide with its v4 original: elements (minus page counter and progress rail), motion, background, notes.
const v4 = require('./out/scene_v4.json').slides, v5 = require('./out/scene.json').slides;
const map = []; // v5 index (1-based) -> v4 index or null
let j = 1;
for (let i = 1; i <= 58; i++) {
  if (i === 3 || i === 48) continue; // deleted in v5
  if (map.length === 36) { map.push(null, null); } // new A, B after the open challenge
  if (map.length === 47) { map.push(null); } // new C after reaching customers
  map.push(i);
}
const strip = (s) => JSON.stringify({ els: s.els.filter((e) => !/^!!(pgn|rail1)$/.test(e.name)), fx: s.fx, bg: s.bg, tr: s.transition });
const out = { same: [], notesOnly: [], changed: [], added: [] };
map.forEach((o, k) => {
  const n = k + 1;
  if (o === null) { out.added.push(n); return; }
  const a = v4[o - 1], b = v5[k];
  const vis = strip(a) === strip(b), nt = a.notes === b.notes;
  if (vis && nt) out.same.push(`${n}`); else if (vis) out.notesOnly.push(`${n}(v4 ${o})`); else out.changed.push(`${n}(v4 ${o})`);
});
console.log('slides', v5.length, 'mapped', map.length);
for (const [k, v] of Object.entries(out)) console.log(k.padEnd(10), v.length, v.join(' '));
