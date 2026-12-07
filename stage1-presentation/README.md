# HANGOUT · M.Tech Thesis Stage 1 presentation

A 30-minute talk for Stage 1, Concept Testing, at IIT Hyderabad. It has 28 slides and six appendix slides (A1–A6) for questions. It follows section 7 of the master prompt: each slide has the same headline, data, layout, script and source.

| File | What it is |
| --- | --- |
| `hangout-stage1.pptx` | The deck. It uses Morph and fade transitions and timed entrance animations, with motion clips that play on their own. The speaker notes hold the word-for-word script, the planned time and the transition line. |
| `hangout-stage1-preview-1080p.mp4` | The whole deck playing through on its own: 1920×1080, 60 fps, 4 min 22 s. |
| `hangout-stage1.pdf` | The final state of every slide, rendered at 4K. |
| `CHECKLIST.md` | The story in seven sentences, every number still to fill (with its slide), the coverage table of the Stage 1 items, and the final checks. |
| `source/` | The code that builds all of the above from one spec. |

The 4K60 version of the preview (`hangout-stage1-preview-4k.mp4`, 3840×2160, 60 fps, 4 min 22 s, 91 MB) is kept out of git because of its size. It was sent in the chat, and `npm run preview` rebuilds it.

## Before the review

1. **Placeholders.** Fill in every amber value in square brackets. `CHECKLIST.md` lists each one with its slide.
2. **Demo video.** Swap the slide 25 montage for your own Sandbox screen recording. The montage is built from the deck's app clips, uses sample data and neutral venue names, and is labelled "Sandbox: no real payments · Sample data".
3. **Real PowerPoint.** Open the PPTX in PowerPoint 2019, 2021 or Microsoft 365 to get Morph. Older versions show a fade. The deck was built and checked here, but not opened in real PowerPoint.

## Structure

| Act | Slides | Footer |
| --- | --- | --- |
| What is | 1–10 | Act 1: What is |
| What could be, tested | 11–20 | Act 2: What could be |
| The path | 21–28 | Act 3: The path |
| Appendix | A1–A6 | Appendix |

- Slides 1, 10 and 21 are the dark, full-bleed re-hooks.
- Slide 28 mirrors slide 1 in light colours. The play area is now full on a Tuesday.
- Each slide has a small grey Stage 1 tag in the top-right corner.

## Motion on each slide

| # | Motion |
| --- | --- |
| 1 | A busy play area time-lapses from Saturday to an almost empty Tuesday while 2–4, 20–40 and ₹25 L roll in. |
| 2 | The Stage 1 ring wheels in and its ticks pop around it. |
| 3 | 69.6% rolls up. A group chat floods inside the phone, then "40 messages. No decision." pops in. |
| 4 | Four market tiles scale in. The +44% tile draws a trend line. |
| 5 | The idea card hands over to the two-sided opportunity along an arrow. The six characteristics follow. |
| 6 | The field timeline draws from July to now. Seven problem cards rise. |
| 7 | The empathy map grows out from the organiser, with the survey tags popping in. |
| 8 | Two persona cards rise, and their goal, frustration and win rows fill in. |
| 9 | The effects branch out from the core problem and the causes root below it. The why/how ladder climbs to the "How might we" question. |
| 10 | Need, want and demand rise as a staircase. The demand step stays dashed and a "?" pulses on it. |
| 11 | H1–H9 list in with D/V/F chips. The urgent/important matrix sorts them, then H1–H3 light up. |
| 12 | 69.6%, 82% and 76.8% roll up and each card is stamped "Supported". The "saying is not paying" bar wipes in last. |
| 13 | The unproven questions appear in dashed cards. The wireframe choice test builds on the phone, then the four ready experiments list in. |
| 14 | TAM, SAM and SOM scale in and the SOM pulses. A 1× bar stretches to 10×. |
| 15 | The comparison table fills column by column. The HANGOUT row scales in with five checks. |
| 16 | Segment → position → communicate build left to right. |
| 17 | Two value proposition canvases draw their dividers and fill in, followed by each side's promise. |
| 18 | Four simpler options are struck through and crossed out. The six pillars rise with their hypothesis tags. |
| 19 | The PESTLE hexagon assembles wedge by wedge. The five-force bars wipe to their intensity and 15 of 19 dots light up. |
| 20 | The SWOT tiles scale in, the in-house and outsourced lists stack up, and the value chain chevrons sweep across. |
| 21 | A giant "30" rolls in. The revenue line climbs past the ₹5,250 cost line and the break-even dot pulses at 30 h. The three steps of the deal follow. |
| 22 | A Lean canvas assembles. Value flows down the dashed arrows and money flows back up the solid ones. |
| 23 | Ghost forecast bars and the income statement fill with placeholders. |
| 24 | The cash line dips and recovers, and its low point pulses. The funding staircase climbs. |
| 25 | A Sandbox walkthrough plays in the phone. The seven journey steps light up in time with it and the PoC counts roll up. |
| 26 | Four IP rows rise with their status chips. The no-grace-period rule wipes in. |
| 27 | The roadmap line draws through five milestones. The two that answer slide 13 are tagged. |
| 28 | The play area fills on a Tuesday. The ask and "Thank you." follow. |

## Build

Every file is built from code. One spec (`stage1_a.js`, `stage1_b.js` and `stage1_c.js`, on top of `s1lib.js`) drives the PowerPoint file, the preview video and the PDF.

```bash
cd source
npm install
```

```bash
node render_clips.js $PWD/out_clips zone zonefull chat plan poll rewards partner
```

```bash
node build_poc.js $PWD/out_clips
```

```bash
node stage1.js $PWD/out/stage1.pptx $PWD/out_clips
```

```bash
node player/render_preview.js out/scene.json out_clips $PWD/out/stage1_preview_4k.mp4 --fps 60 --workers 4
```

- `render_clips.js` renders the motion clips frame by frame in headless Chromium at 2× scale and encodes them to H.264. It covers the play-area illustration, the group chat and the Sandbox screens.
  - The slide 25 montage (`poc`) is joined from the plan, poll, rewards and partner clips with ffmpeg crossfades.
- `stage1.js` writes the PPTX directly as Office XML through `pptx.js`.
  - Shapes, icons and charts are native vectors.
  - Morph pairs are matched by their `!!` names.
  - Number counters are digit strips that move behind masks.
  - The build also writes `scene.json`.
- `player/` replays `scene.json` in a browser and renders the preview video. Add `--ends --scale 2` to export the final state of each slide as a 4K PNG; the PDF is made from those.
- `figma/prep_s1.js`, `compose_s1.js` and `renderer_s1.js` turn `scene.json` into Figma plugin scripts, one 1920×1080 frame per slide. They have not been run for this deck yet.
