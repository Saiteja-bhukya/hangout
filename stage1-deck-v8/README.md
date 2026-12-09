# HANGOUT · M.Tech Stage 1 presentation, v8

This is the 58-slide Stage 1 presentation for 11 December 2026. It is v7 (in `../stage1-deck-v7/`) with two edits. Every other slide keeps its v7 content, design, colours, layout, transitions, motion and notes. The slide order is the same as v7; see `../stage1-deck-v7/README.md`.

| File | What it is |
| --- | --- |
| `hangout-stage1-v8-final.pptx` | **The final deck**, slides 1–58, with Morph transitions, timed entrance animations, counting numbers, the cover clip and the closing map clip. Every slide has speaker notes. |
| `hangout-stage1-v8-final.pdf` | **The final PDF**: every slide in its final state at 4K, one slide per page (about 33 MB). It has no animation and no speaker notes. |
| `hangout-stage1-v8-preview-1080p.mp4` | **The whole deck as a video**: slides 1–58 at 1080p, 30 fps, about 8 min 50 s (68 MB), with the same transitions, animations and clips as the PPTX. Each slide moves on by itself once its build ends; there is no sound. |
| `fonts/` | Inter and Inter Display (SIL Open Font License, see `fonts/OFL.txt`). |
| `source/` | The code that builds the deck and the stills, plus the supplied images in `source/assets/`. |

Before opening the PPTX, install the fonts in `fonts/`, and use PowerPoint 2019, 2021 or Microsoft 365 for Morph.

## What changed

| Slide | Change |
| --- | --- |
| 3 Meetup | Every 2025 on the slide is now 2026: the eyebrow "MAY 2026 · THE MEETUP", the photo label "MAY 2026 · LULU MALL, HYDERABAD", the photo's alt text and the speaker notes ("At Lulu Mall in May 2026"). |
| 2 Two sides | Notes only: "a meetup I organised in May 2026". It is the same meetup, so the date now matches slide 3. |
| 44 Lean canvas, part 1 | The UNIQUE VALUE PROPOSITION block carries your statement: "A gamified ecosystem where people discover, plan, book and engage with real-world entertainment experiences, while venues use the platform to generate demand and build loyalty." It is set at 22 px so the full sentence fits its block. The notes say the same. Bullet lines on the lean canvas are now measured at the width they are drawn at, which closes a stray blank line under "Group plans stall in the chat and nobody books". Slide 45's layout is unchanged. |

## Checks

- `source/untouched.js` compares every v8 slide with v7: 55 slides are identical in elements, motion, background, transition and notes. Only 3 and 44 differ, plus the notes on 2.
- No "2025" remains on slide 3 or in its notes. Other slides keep their 2025 dates, which are unrelated facts: cinema data on 4, sources on 5 and 17, and the laws and data on 32–34.
- Slide 26 still carries the v5 headline "The whole outing, planned in one app: …". It is no longer the lean canvas UVP.
- The PPTX passes the Office XML validator. `fit.js` reports only the known items from v7, plus a 3 px line edge in the new UVP text, inside its block.

## Rebuilding from source

You need Node 18+, the packages in `source/package.json`, Chromium for Playwright and ffmpeg. Run these from `source/`.

```bash
node render_clips.js $PWD/out_clips solve partner live plan poll rewards --still 6600
```

```bash
node render_clips.js $PWD/out_clips closing
```

```bash
node deck.js out/hangout-stage1-v8.pptx out_clips 4
```

```bash
node check.js out/scene.json
```

```bash
node player/render_preview.js out/scene.json out_clips out/ends4k --ends --scale 2
```

```bash
python3 mkpdf.py out/ends4k hangout-stage1-v8-final.pdf "HANGOUT · M.Tech Stage 1 presentation · 11 December 2026" 1 58
```

```bash
python3 sheet59.py out/ends4k out/all58.png
```

The video is rendered from the same scene file:

```bash
node player/render_preview.js out/scene.json out_clips hangout-stage1-v8-preview-1080p.mp4 --fps 30 --workers 4 --scale 1
```

To rerun the untouched check, build v7 from `../stage1-deck-v7/source/`, copy its `out/scene.json` to `out/scene_v7.json`, then run `node untouched.js`.
