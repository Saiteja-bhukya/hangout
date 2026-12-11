# HANGOUT · M.Tech Stage 1 presentation, v11

This is the 56-slide Stage 1 presentation for 11 December 2026. It is v10 (in `../stage1-deck-v10/`) with changes on three slides: 19, 29 and 53. Every other slide keeps its v10 content, design, colours, layout, transitions, motion and notes. The slide order is the same as v9; see `../stage1-deck-v9/README.md`.

| File | What it is |
| --- | --- |
| `hangout-stage1-v11-final.pdf` | **The final PDF**: every slide in its final state at 4K, one slide per page. It has no animation and no speaker notes. |
| `hangout-stage1-v11-final.pptx` | The deck the PDF is made from, slides 1–56, with transitions, animations and speaker notes. Kept with the source so that the PDF can be rebuilt. |
| `fonts/` | Inter and Inter Display (SIL Open Font License, see `fonts/OFL.txt`). |
| `source/` | The code that builds the deck and the stills, plus the supplied images in `source/assets/`. |

## What changed

| Slide | Change |
| --- | --- |
| 19 The outing today | The row of six steps (Discover to Earn & relive, with their icons and pain lines) is removed, because slide 22 already shows the same steps. The "How it feels" emotion curve now fills the space the row took, from below the title to the foot of the slide. Every point on the curve is labelled with the pain at that point, including the last one, near "Frustrated" ("Nothing is kept after the game"), so all six show in the PDF. "Let's go out!", "Lowest point", "Excited" and "Frustrated" stay. The speaker notes are unchanged. |
| 29 What changed | The IP card (camera patent idea to design registration) and the REWARDS card (Coins to Adrenals) are removed. The four cards that remain (Revenue, Gamification, Target, User types) sit in a 2 × 2 grid with the same text. One sentence of the speaker notes, about the IP and Coins changes, is removed. |
| 53 Protection | The two statements below the table are removed: "Route: IITH IP cell disclosure, then an exclusive licence to the startup" and "App screens are registrable as designs since the NEC ruling (Calcutta High Court, 9 March 2026)". In the "Sensorless crowd and wait-time estimation" row, the WHEN cell now reads "February 2027" (it read "12 February, if the IITH IP cell agrees"). The speaker notes are unchanged. |

## Checks

- `source/untouched.js` compares every v11 slide with v10. 53 slides are identical in elements, motion, background, transition and notes; only 19, 29 and 53 differ. On those three, the background and transition are unchanged. On slide 53, the only text removed is the old WHEN cell and the two statements, and the only text added is "February 2027".
- Each page of the v11 PDF was compared with the same page of the v10 PDF. Only pages 19, 29 and 53 differ.
- The fit check finds no text overflowing on slides 19, 29 or 53.
- The rule check is the same as for v10, except that the word "Coins" no longer appears on slide 29.
- The PPTX passes the Office XML validator.

## Rebuilding from source

Run the same steps as in `../stage1-deck-v9/README.md`, with v11 file names. To rerun the untouched check, build v10 from `../stage1-deck-v10/source/`, copy its `out/scene.json` to `out/scene_v10.json`, then run `node untouched.js`.
