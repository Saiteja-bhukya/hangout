// Compare every v10 slide with v9 (same 56 slides): elements, motion, background, transition and notes.
const v9 = require('./out/scene_v9.json').slides, v10 = require('./out/scene.json').slides;
const strip = (s) => JSON.stringify({ els: s.els, fx: s.fx, bg: s.bg, tr: s.transition, notes: s.notes });
const same = [], changed = [];
v10.forEach((b, k) => (strip(v9[k]) === strip(b) ? same : changed).push(k + 1));
console.log('slides', v10.length, '| identical', same.length, '| changed', changed.join(' ') || 'none');
const a = v9[0].els.map((e) => e.name), b = v10[0].els.map((e) => e.name);
console.log('slide 1 removed:', a.filter((n) => !b.includes(n)).join(' ') || 'none', '| added:', b.filter((n) => !a.includes(n)).join(' ') || 'none');
console.log('slide 1 other elements unchanged:', JSON.stringify(v9[0].els.filter((e) => e.name !== 'iithcard')) === JSON.stringify(v10[0].els));
console.log('slide 1 motion unchanged apart from the card:', JSON.stringify(v9[0].fx.filter((f) => (f.name || f.n || f[0]) !== 'iithcard')) === JSON.stringify(v10[0].fx));
