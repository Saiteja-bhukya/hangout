# hangout pitch deck

An 18-slide pitch deck with a white background and cyan accents, built for presenting live.

| File | What it is |
| --- | --- |
| `hangout-pitch-deck.pptx` | The deck. It uses Morph transitions, timed entrance animations, 4K motion clips that play on their own, and speaker notes on every slide. |
| `hangout-preview-4k.mp4` | The full deck playing through on its own: 3840×2160, 60 fps, 2 min 15 s. |
| `hangout-preview-1080p.mp4` | The same video at 1080p, for phones. |
| `hangout-pitch-deck.pdf` | The final state of every slide, rendered at 4K. |
| [Figma file](https://www.figma.com/design/ijoxuQesPa4tGZxY2cKQMT) | Every slide as editable vector frames. The app screens are grey placeholders for now. |

Open the PPTX in PowerPoint 2019, 2021 or Microsoft 365 to get Morph. Older versions show a fade instead.

## Motion on each slide

Slides 2 to 15 and slide 17 move into each other with Morph. The logo, progress rail and page number stay in place. Any element that appears on both slides, such as the phone, the stepper or the cards, glides and resizes into its new position. Slides 1, 16 and 18 fade in.

| # | Slide | Motion |
| --- | --- | --- |
| 1 | Cover | A pin drops onto a city map with squash and bounce. Ground ripples spread from it, five friends curve in to meet there, and nine activities pop up around them. |
| 2 | Problem: friends | A group chat floods with messages while three pain points rise in. |
| 3 | Problem: venues | Weekday bars rise low, and the weekend bars break past the capacity line in red. |
| 4 | Solution | The same chat collapses into one hangout plan, then opens the app home. |
| 5 | How it works | A six-step journey draws in from left to right, one step at a time. |
| 6 | Live status | The crowd gauge on the phone sweeps to Moderate and the hourly chart fills in. A live dot pulses. |
| 7 | Planner | Time, budget and area chips fill in. A route draws across the map and the best-match plan builds. |
| 8 | Group rooms | Poll votes come in and the bill splits across the group. |
| 9 | Rewards | The check-in confirms, then the XP bar fills and a badge unlocks. |
| 10 | Partner app | The partner dashboard animates. Eight module tiles rise in a wave. |
| 11 | Flywheel | The loop draws itself, each stage pops in and a dot keeps orbiting. |
| 12 | Market size | The TAM, SAM and SOM circles scale in, smallest last, and the SOM pulses. |
| 13 | Business model | ₹1,000 splits into the venue's ₹920 and hangout's ₹80 along flowing bands. |
| 14 | Competition | The comparison table fills in row by row, with hangout's column highlighted. |
| 15 | Progress | Odometer digits roll up to 155, 19 and 2, and the module chips cascade in. |
| 16 | Team | The three team cards rise in. |
| 17 | The ask | ₹75 L rolls in on an odometer. The use-of-funds donut wheels in segment by segment, then the 12-month runway draws across. |
| 18 | Closing | The cover scene returns and keeps moving behind "Step out, together." |

The motion follows patterns that are widely used in product launches and SaaS pitch decks. These are Morph "magic move" continuity, kinetic number counters, line-draw charts, staggered card reveals, and UI walkthroughs inside a device frame.

## Build

Every part is built from code. One spec (`deck.js`) drives the PowerPoint file, the preview video and the Figma frames, so they always match.

```bash
cd source
npm install
```

```bash
node render_clips.js out_clips
```

```bash
node deck.js ../hangout-pitch-deck.pptx out_clips
```

```bash
node player/render_preview.js ../scene.json out_clips $PWD/../hangout-preview-4k.mp4 --fps 60 --workers 4
```

- `render_clips.js` renders each app-screen motion clip frame by frame in headless Chromium at 2× scale (1920×2160 for the full-height cover). It then encodes the frames to H.264.
- `deck.js` with `pptx.js` writes the PPTX directly as Office XML.
  - Shapes, icons and charts are native vectors, so they stay sharp at any size.
  - Morph pairs are matched by their `!!` names.
  - Entrance timing uses PowerPoint's own effects (fade, rise, pop, wipe, wheel, pulse, spin). The odometers are digit strips that move behind masks.
  - The build also writes `scene.json` next to the PPTX.
- `player/` replays `scene.json` in a browser. It copies Morph, every entrance effect and the clip playback frame by frame, then renders the video. Add `--ends --scale 2` to export the final state of each slide as a 4K PNG instead.
- `figma/prep.js` converts `scene.json` into `payload.json`. `compose.js` then splits it into four scripts for Figma's plugin API, and `renderer.js` draws each slide as a 1920×1080 frame.
- `speaker_notes.json` holds the presenter notes. Change the wording there.

Placeholders still to fill in: the names, roles and bios on the team slide (16), and the contact line on the closing slide (18).
