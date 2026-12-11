# HANGOUT · M.Tech Stage 1 presentation, v9

This is the 56-slide Stage 1 presentation for 11 December 2026. It is v8 (in `../stage1-deck-v8/`) with three changes: dates are removed from the eyebrows, the three District slides are deleted, and one new competitors slide replaces them. Every other slide keeps its v8 content, design, colours, layout, transitions, motion and notes.

| File | What it is |
| --- | --- |
| `hangout-stage1-v9-final.pptx` | **The final deck**, slides 1–56, with Morph transitions, timed entrance animations, counting numbers, the cover clip and the closing map clip. Every slide has speaker notes. |
| `hangout-stage1-v9-final.pdf` | **The final PDF**: every slide in its final state at 4K, one slide per page. It has no animation and no speaker notes. |
| `hangout-stage1-v9-preview-1080p.mp4` | **The whole deck as a video**: slides 1–56 at 1080p and 30 fps, about 8 min 35 s (64 MB), with the same transitions, animations and clips as the PPTX. Each slide moves on by itself once its build ends. There is no sound. |
| `fonts/` | Inter and Inter Display (SIL Open Font License, see `fonts/OFL.txt`). |
| `source/` | The code that builds the deck and the stills, plus the supplied images in `source/assets/`. |

Before opening the PPTX, install the fonts in `fonts/`, and use PowerPoint 2019, 2021 or Microsoft 365 for Morph.

## Slide order

1 Cover · 2 Two sides of one evening · 3 Meetup · 4 Cinema trend · 5 Market · 6 India vs abroad · 7 Need, want, demand · 8 357 people · 9 Survey 1 · 10 Survey 2 · 11 Venue visits · 12 Owners · 13 Empathy maps · 14 Five Whys · 15 Problem statement · 16 Who first · 17 TAM, SAM, SOM · 18 Personas · 19 Outing today · 20 Ideation · 21 X factor · 22 Solution · 23 One more app · 24 Customer canvas · 25 Venue canvas · 26 The promise in one line · 27 Hypotheses · 28 Results · 29 What changed · 30 Testing now · 31 Packs and weekday · 32–34 Wider environment · 35 Five forces · **36 HANGOUT vs competitors (new)** · 37 Sofa · 38 Competition matrix · 39 Strengths · 40 How it earns · 41 ₹200 hour · 42–43 Lean canvas · 44 Reaching customers · 45 Adoption curve · 46 Costs · 47 Funding · 48 Information architecture · 49 App design · 50 First venues · 51 Build path · 52 Live test · 53 IP · 54 Registration · 55 Rapido · 56 Closing

## What changed

| Slide (v9) | Change |
| --- | --- |
| 3–55, except 36 | The eyebrow keeps only its topic. The month or year and the "·" after it are gone: "NOVEMBER 2026 · PERSONAS" is now "PERSONAS", and "DECEMBER 2026–MARCH 2027 · PROTECTION" is now "PROTECTION". Dates inside slide content are unchanged, for example the "MAY 2026 · LULU MALL, HYDERABAD" photo label on slide 3 and the event dates on the live test. |
| 1 Cover, 2, 56 | Unchanged. The cover keeps "M.TECH THESIS · STAGE 1 · 11 DECEMBER 2026". Slide 2's eyebrow "OPENING · ONE EVENING" had no date, and the closing slide has no eyebrow. |
| v8 36–38 | Deleted: the purple open challenge, "District onboards venues; HANGOUT backs them." and "District can copy a feature, not an experience that takes months to build." The District purple colour is removed from the code. |
| 36 HANGOUT vs competitors (new) | Eyebrow "HANGOUT VS COMPETITORS", headline "Competitors sell a booking; HANGOUT sells the whole experience." It uses only the deck palette: competitors in muted grey, HANGOUT in the accent. Two six-step outing strips. The top strip is for booking platforms (District · BookMyShow · Swiggy Scenes · Playo): only Discover (half-lit) and Book & check in (lit) are active, and it ends with "Journey ends at the ticket". The bottom HANGOUT strip has all six steps lit and a "Comes back" loop from Earn & relive to Discover. Below that are the four-row comparison, the hourglass strip and the line "They sell a ticket. HANGOUT builds a habit." |
| 36 motion | Both strips draw left to right together. The top strip stops at Book & check in, and its faded steps grey out. The bottom strip lights all six steps, and its loop closes with a glow. The comparison rows reveal one by one, grey cell first, then the accent cell. The hourglass strip slides up, and the closing line fades in last. |
| 36 notes | "Booking platforms solve one step of the outing; HANGOUT owns the whole outing and the reason to return." followed by "Covers: competitor analysis, differentiation." |
| 35 Five forces, notes | The last line now leads into slide 36: "So how does HANGOUT compare with the booking platforms themselves?" |
| 37 Sofa, notes | The first line now follows on from slide 36: "Booking platforms sell a ticket, but the real rival is not an app at all; it is the sofa." |
| 46 Costs | "each pack pays for itself by hour 27 (slide 41)", previously slide 43. |
| 47 Funding | The strategic investors step reads "Slide 55", previously Slide 57. |
| 51 Build path | The IP link reads "slide 53", previously slide 55. |
| All | Page counters and progress rails now count to 56. |

## Checks

- `source/untouched.js` compares every v9 slide with its v8 original. Slides 1, 2 and 56 are identical. 47 slides differ only in the eyebrow text. Slides 35 and 37 differ in the eyebrow and the notes. Slides 46, 47 and 51 differ only in the eyebrow and the cross-reference. Slide 36 is new.
- No month or year remains in any eyebrow except the cover's presentation date.
- No purple remains: no colour with a purple hue is in the scene, and none of the old District purple values appears in the PPTX.
- The PPTX passes the Office XML validator, and LibreOffice opens all 56 slides. `fit.js` reports only the known items from v8. Slide 36 also has stacked labels: an active label drawn exactly over its faded one, on purpose.
- On slide 36, the greyed-out steps are faded layers that fade in on top. The PPTX editing view, a PDF export and a print all show the final state.
- `check.js`: the list of repeated numbers is the v8 list, minus what the deleted slides carried. 0% is now on 26, 36, 43 and 46. The number 41 is flagged on 46 and 53, but on 46 it is the "slide 41" link, not a statistic.

## Rebuilding from source

You need Node 18+, the packages in `source/package.json`, Chromium for Playwright and ffmpeg. Run these from `source/`.

```bash
node render_clips.js $PWD/out_clips solve partner live plan poll rewards --still 6600
```

```bash
node render_clips.js $PWD/out_clips closing
```

```bash
node deck.js out/hangout-stage1-v9.pptx out_clips 4
```

```bash
node check.js out/scene.json
```

```bash
node player/render_preview.js out/scene.json out_clips out/ends4k --ends --scale 2
```

```bash
python3 mkpdf.py out/ends4k hangout-stage1-v9-final.pdf "HANGOUT · M.Tech Stage 1 presentation · 11 December 2026" 1 56
```

```bash
python3 sheet59.py out/ends4k out/all56.png
```

```bash
node player/render_preview.js out/scene.json out_clips hangout-stage1-v9-preview-1080p.mp4 --fps 30 --workers 4 --scale 1
```

To rerun the untouched check, build v8 from `../stage1-deck-v8/source/`, copy its `out/scene.json` to `out/scene_v8.json`, then run `node untouched.js`.
