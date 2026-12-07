// Joins the plan, poll, rewards and partner clips into the slide 25 Sandbox montage ("poc", 24.8 s) with 0.4 s crossfades,
// extracts its frames for the preview player and registers it in clips.json.
//   node build_poc.js <absClipsDir>
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const dir = process.argv[2];
const ids = ['plan', 'poll', 'rewards', 'partner'];
const graph = '[0][1]xfade=transition=fade:duration=0.4:offset=6.0[a];[a][2]xfade=transition=fade:duration=0.4:offset=12.2[b];[b][3]xfade=transition=fade:duration=0.4:offset=18.4[v]';
const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: 'inherit' });
ff([...ids.flatMap((id) => ['-i', path.join(dir, id + '.mp4')]), '-filter_complex', graph, '-map', '[v]', '-r', '60', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', path.join(dir, 'poc.mp4')]);
const fdir = path.join(dir, 'poc');
fs.mkdirSync(fdir, { recursive: true });
ff(['-i', path.join(dir, 'poc.mp4'), '-start_number', '0', '-q:v', '2', path.join(fdir, 'f%05d.jpg')]);
const frames = fs.readdirSync(fdir).filter((f) => /^f\d+\.jpg$/.test(f)).length;
ff(['-i', path.join(fdir, 'f00000.jpg'), path.join(fdir, 'poster.png')]);
ff(['-i', path.join(fdir, `f${String(frames - 1).padStart(5, '0')}.jpg`), path.join(fdir, 'final.png')]);
const cj = path.join(dir, 'clips.json'), CM = JSON.parse(fs.readFileSync(cj, 'utf8'));
CM.poc = { w: 390, h: 844, dur: 24800, fps: 60, frames, scale: 2, mp4: 'poc.mp4' };
fs.writeFileSync(cj, JSON.stringify(CM, null, 1));
console.log('poc', frames, 'frames');
