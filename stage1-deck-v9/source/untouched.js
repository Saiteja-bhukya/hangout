// Compare every v9 slide with its v8 original (v9 1–35 = v8 1–35; v9 36 is new; v9 37–56 = v8 39–58).
// Elements are compared without the page counter and progress rail; eyebrow text is reported separately.
const v8 = require('./out/scene_v8.json') /* v8 scene, from out/scene.json of the v8 build */.slides, v9 = require('./out/scene.json').slides;
const txt = (e) => (e ? (typeof e.t === 'string' ? e.t : Array.isArray(e.t) ? e.t.map((r) => r.t).join('') : '') : '');
const strip = (s, noEb) => JSON.stringify({ els: s.els.filter((e) => !/^!!(pgn|rail1)$/.test(e.name)).map((e) => (noEb && e.name === 'eyebrow' ? Object.assign({}, e, { t: '' }) : e)), fx: s.fx, bg: s.bg, tr: s.transition });
const out = { same: [], eyebrowOnly: [], eyebrowAndNotes: [], notesOnly: [], other: [] };
v9.forEach((b, k) => {
  const n = k + 1;
  if (n === 36) { out.other.push('36 (new)'); return; }
  const a = v8[n <= 35 ? k : k + 2];
  const vis = strip(a) === strip(b), visNoEb = strip(a, true) === strip(b, true), nt = a.notes === b.notes;
  if (vis && nt) out.same.push(n);
  else if (!vis && visNoEb && nt) out.eyebrowOnly.push(n);
  else if (!vis && visNoEb && !nt) out.eyebrowAndNotes.push(n);
  else if (vis && !nt) out.notesOnly.push(n);
  else out.other.push(n);
});
console.log('slides', v9.length);
for (const [k, v] of Object.entries(out)) console.log(k.padEnd(16), v.length, v.join(' '));
