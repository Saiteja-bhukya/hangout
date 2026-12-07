# HANGOUT · M.Tech Thesis Stage 1 deck, v2

The new 32-slide Stage 1 deck, built from the brief in two batches of 16. **This folder holds batch 1 (slides 1–16).** Batch 2 (slides 17–32) comes after your feedback.

| File | What it is |
| --- | --- |
| `hangout-stage1-v2-batch1.pptx` | Slides 1–16, with Morph and fade transitions, timed entrance animations, counting numbers and three motion clips (cover, sofa, idle game zone). Speaker notes on every slide. |
| `hangout-stage1-v2-batch1-preview-1080p.mp4` | The 16 slides playing through on their own, 1920×1080, 60 fps. |
| `hangout-stage1-v2-batch1.pdf` | The final state of every slide, rendered at 4K. |
| `fonts/` | Space Grotesk and Inter (SIL Open Font License, see `fonts/OFL.txt`). |
| `design/` | The design plan, and the canvas and motion philosophies the look comes from. |
| `source/` | The code that builds the deck, the preview and the stills from one spec. |

## Before you open the PPTX

1. **Install the fonts.** Open each file in `fonts/` and click Install (on Windows or macOS). Without them, PowerPoint swaps in other fonts and the layout shifts.
2. **Use PowerPoint 2019, 2021 or Microsoft 365** to get Morph. Older versions show a fade instead.
3. **Slide 2 photo.** Insert your Lulu Mall meetup photo (Insert > Pictures), place it over the grey photo area, then delete the grey box.

## Batch 1 at a glance

The outing line (Find → Plan → Travel → Play → Remember) appears on slide 3 and stays at the top from then on. It stays dark while the problem is being shown (slides 4–11). It turns pale cyan as the six pillars arrive (slide 12), and fully cyan, step by step, on slide 16. The evidence counter in the top-right corner grows from "1 meetup" (slide 2) to "~30 venues" (slide 5). "4 agreed" joins it in batch 2.

| # | Title | Covers (in the notes) |
| --- | --- | --- |
| 1 | Hangout. A gamified ecosystem for real-world entertainment | title |
| 2 | It started on a Saturday at Lulu Mall. | background, idea origin |
| 3 | One Tuesday evening, two sides of the same problem. | problem statement |
| 4 | India has the venues. People still don't go. | background, market insight, opportunity identification |
| 5 | So we went and listened. | immerse, observe, engage |
| 6 | What friend groups told us. | customer research, H1–H3 evidence |
| 7 | What venue owners told us. | venue research, H6–H7 evidence |
| 8 | Inside the group chat. | empathy map (customer and venue) |
| 9 | Why don't they go? We asked why five times. | problem tree, abstraction ladder (five whys), define |
| 10 | Three people we design for. | personas |
| 11 | From bored to booked. | need, want and demand; opportunity assessment |
| 12 | We tried many ideas before choosing one. | probable solutions, ideation |
| 13 | Who we serve first. | segmentation, targeting, positioning |
| 14 | Our real competitor is the sofa. | substitute analysis |
| 15 | Where we stand among the apps. | competitor analysis, positioning map |
| 16 | Every pain now has an answer. | value proposition canvas (customer side) |

## Sample values still in batch 1

Each one carries a small dashed "sample" tag on the slide and is listed in that slide's notes.

| Slide | Value | Swap for |
| --- | --- | --- |
| 2 | Three quotes: "Best meetup ever.", "Next time, we'll pay for it ourselves.", "Where do we eat after this?" | the real quotes |
| 6 | 71% say a game zone feels poor value per minute | the Form B export figure |
| 7 | Commission owners would accept: 0–3% 50%, 3–5% 32%, 5% or more 18% | the venue form export |
| 7 | Three venue-form tiles shown as "XX%": want online booking, have a weekday slump, average weekday occupancy | the venue form export (the brief gives no figure, so none was invented) |

## Checks done on batch 1

- **"Wallet"**: not used anywhere, on slides or in notes. The currency is Adrenals, with the potion-bottle icon.
- **App screens**: none in batch 1. No game-look screens.
- **Owner and staff names**: none. Only venue names (Bounsee, Hotel The Palace arcade zone) appear. Ravi is the persona from the brief.
- **Fest zone, land and rent**: the fest zone does not appear in batch 1.
- **Meetup**: May 2025, Lulu Mall, Hyderabad, on slide 2 and in its notes.
- **IP fees**: none.
- **Market size**: only the ₹5,090 Cr (IPO RHP, FY2025) to about ₹15,000 Cr (ANAROCK–IAAPI, March 2026) range.
- **Old Research Journey numbers**: none (no 218 users, 34 venues, 18 + 8 interviews, 21% vs 61%, nothing "validated").
- **Claims**: nothing is called signed, filed or paid. "4 venues agreed" comes in batch 2, worded as "agreed".
- **Frameworks**: named only in the notes ("Covers: …"), never in a title.
- **Text size**: the build checks every text box. None is under 24 px.
- **Numbers**: every number on the slides comes from the brief. The two short forms are "250+ responses" in the evidence counter (56 from Form A plus about 200 from Form B) and "~30 venues" (venue interviews).

## Rebuild

From `source/`, with Node 18+, the dependencies in `package.json`, and the fonts installed in `~/.fonts` and `/usr/share/fonts/opentype/inter`:

```bash
npm run clips && npm run deck && npm run preview && npm run stills
```
