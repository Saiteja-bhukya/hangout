# HANGOUT · M.Tech Stage 1 presentation, v10

This is the 56-slide Stage 1 presentation for 11 December 2026. It is v9 (in `../stage1-deck-v9/`) with one change, on the cover. Every other slide keeps its v9 content, design, colours, layout, transitions, motion and notes. The slide order is the same as v9; see `../stage1-deck-v9/README.md`.

| File | What it is |
| --- | --- |
| `hangout-stage1-v10-final.pptx` | **The final deck**, slides 1–56, with Morph transitions, timed entrance animations, counting numbers, the cover clip and the closing map clip. Every slide has speaker notes. |
| `hangout-stage1-v10-final.pdf` | **The final PDF**: every slide in its final state at 4K, one slide per page. It has no animation and no speaker notes. |
| `hangout-stage1-v10-preview-1080p.mp4` | **The whole deck as a video**: slides 1–56 at 1080p and 30 fps, with the same transitions, animations and clips as the PPTX. Each slide moves on by itself once its build ends. There is no sound. |
| `fonts/` | Inter and Inter Display (SIL Open Font License, see `fonts/OFL.txt`). |
| `source/` | The code that builds the deck and the stills, plus the supplied images in `source/assets/`. |

Before opening the PPTX, install the fonts in `fonts/`, and use PowerPoint 2019, 2021 or Microsoft 365 for Morph.

## What changed

| Slide | Change |
| --- | --- |
| 1 Cover | The IIT Hyderabad logo is shown as supplied. The white card, the accent-blue border and the cyan glow around it are removed. The logo keeps its position, its size and its fade-in. |

## Checks

- `source/untouched.js` compares every v10 slide with v9. 55 slides are identical in elements, motion, background, transition and notes. On slide 1, only the logo's card is gone; every other element and effect is unchanged.
- The PPTX passes the Office XML validator.

## Rebuilding from source

Run the same steps as in `../stage1-deck-v9/README.md`, with v10 file names. To rerun the untouched check, build v9 from `../stage1-deck-v9/source/`, copy its `out/scene.json` to `out/scene_v9.json`, then run `node untouched.js`.
