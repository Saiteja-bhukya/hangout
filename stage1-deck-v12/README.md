# HANGOUT · M.Tech Stage 1 presentation, v12

This is the 56-slide Stage 1 presentation for 11 December 2026. It is v11 (in `../stage1-deck-v11/`) with line fixes on four slides: 3, 32, 33 and 34. Every other slide keeps its v11 content, design, colours, layout, transitions, motion and notes. The slide order is the same as v9; see `../stage1-deck-v9/README.md`. The appendix is a separate document, in `../stage1-appendix/`; it is not part of this deck.

| File | What it is |
| --- | --- |
| `hangout-stage1-v12-final.pdf` | **The final PDF**: every slide in its final state at 4K, one slide per page. It has no animation and no speaker notes. |
| `hangout-stage1-v12-final.pptx` | The deck the PDF is made from, slides 1–56, with transitions, animations and speaker notes. Kept with the source so that the PDF can be rebuilt. |
| `fonts/` | Inter and Inter Display (SIL Open Font License, see `fonts/OFL.txt`). |
| `source/` | The code that builds the deck and the stills, plus the supplied images in `source/assets/`. |

## What changed

| Slide | Change |
| --- | --- |
| 3 The meetup | The photo label reads "MAY 2026 · LULU MALL HYDERABAD" (it read "MAY 2026 · LULU MALL, HYDERABAD"). |
| 32 Policy and the economy | "Prepaid packages are up to 25% of sales in some centres" and its source line (ANAROCK) are removed, so the Economic column lists three facts. The speaker notes drop the same claim ("prepaid packages are up to a quarter of sales in some centres"). |
| 33 Society and technology | "Ticketed live events grew from 19,000 to 34,000 a year" now reads "India held about 34,000 live events in 2025, up 17%". Its source line loses the period "2022 to 2025", which no longer matches, and keeps its source: "District, 'Touching Grass', February 2026". "UPI processed a record 24.51 billion transactions in a month" now reads "UPI processed a record 25.47 billion transactions in October 2026", and its source line now reads "October 2026 · NPCI" (it read "August 2026 · NPCI"). The speaker notes carry the same two figures. |
| 34 The rules and the climate | "Leisure is only 7.4% of trips, and most people stay within 30 minutes" now reads "Leisure is only 7.4% of overnight trips". The speaker notes carry the same wording. |

## Checks

- `source/untouched.js` compares every v12 slide with v11. 52 slides are identical in elements, motion, background, transition and notes; only 3, 32, 33 and 34 differ, and on those the background and transition are unchanged. The text changes are exactly the ones in the table above.
- Each page of the v12 PDF was compared with the same page of the v11 PDF. Only pages 3, 32, 33 and 34 differ.
- The fit check finds no text overflowing on the four changed slides.
- The rule check is the same as for v11, except for one repeated figure: "17%" now appears on slides 10 and 33. These are different statistics: on slide 10, 17% of Survey 2 respondents booked on an app; on slide 33, live events grew 17%.
- The PPTX passes the Office XML validator.

## Rebuilding from source

Run the same steps as in `../stage1-deck-v9/README.md`, with v12 file names. To rerun the untouched check, build v11 from `../stage1-deck-v11/source/`, copy its `out/scene.json` to `out/scene_v11.json`, then run `node untouched.js`.
