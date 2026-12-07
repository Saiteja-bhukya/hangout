# HANGOUT · M.Tech Stage 1 presentation, v3

The 50-slide Stage 1 presentation for 11 December 2026, built from the full brief in four batches (1–13, 14–25, 26–38, 39–50). It uses the pitch deck's design, motion and build engine, but none of its content. **This folder holds batch 1 (slides 1–13).** Batch 2 comes after your feedback.

| File | What it is |
| --- | --- |
| `hangout-stage1-v3-batch1.pptx` | Slides 1–13, with Morph transitions, timed entrance animations, counting numbers and the pitch deck's cover clip. Speaker notes on every slide. |
| `hangout-stage1-v3-batch1-preview-1080p.mp4` | The 13 slides playing through on their own, 1920×1080, 60 fps (2 min 32 s). |
| `hangout-stage1-v3-batch1.pdf` | The final state of every slide, rendered at 4K. |
| `fonts/` | Inter and Inter Display, the pitch deck's fonts (SIL Open Font License, see `fonts/OFL.txt`). |
| `source/` | The code that builds the deck, the preview, the stills and the Figma frames from one spec. |

## Before you open the PPTX

1. **Install the fonts.** Open each file in `fonts/` and click Install (on Windows or macOS). Without them, PowerPoint swaps in other fonts and the layout shifts.
2. **Use PowerPoint 2019, 2021 or Microsoft 365** to get Morph. Older versions show a fade instead.
3. **Slide 4 photo.** Insert your Lulu Mall meetup photo (Insert > Pictures), place it over the dashed photo area, then delete the dashed box.

## How batch 1 follows the brief

- **Design.** White background, the pitch deck's cyans, deep blue (#0B5FA5) only for the venue side, Inter Display and Inter at the pitch deck's sizes, the "hangout." wordmark, and the page counter with its progress line. The cover is the pitch deck's cover with the city map, pins and avatars.
- **Section tracker.** The section name sits beside the page counter on every slide: Opening, then Problem (slides 4–10), then Design thinking (from slide 11).
- **Motion.** Each slide builds in reading order: data first, then what it means.
- **No section-break slides.** The scenario appears only on slide 2. No personas yet (they are on slide 16).
- **Eyebrows** are plain "SECTION · TOPIC" labels. Framework names are in the notes as "Covers: …".
- **Speaker notes.** 3–4 sentences each, about 30 seconds. Each note links back to the slide before and sets up the next one. Each ends with "Covers: …" and, where needed, "Sample values on this slide: …".

## Batch 1 titles, in order

Read top to bottom, they make one argument: the problem is real on both sides, there is a paying demand, and we went to study it.

| # | Title | Covers (in the notes) |
| --- | --- | --- |
| 1 | hangout. Step out, together. (cover) | title |
| 2 | Friends stay home, a game zone sits empty: two sides of one problem. | hook, problem framing |
| 3 | This presentation follows the idea from problem to proof of concept. | agenda |
| 4 | The idea came from organising outings myself. | background, idea origin |
| 5 | Cinema is getting costlier while activity outings catch up. | background, trend |
| 6 | India has the venues, but price and crowding keep people away. | background, market context |
| 7 | Independent venues struggle where foreign operators win on repeat visits. | opportunity identification |
| 8 | Every venue we visited has an empty weekday. | opportunity identification (venue side) |
| 9 | Going out is hard for friend groups, and empty slots cost venues money. | problem statement, idea |
| 10 | The opportunity moves from a need to a paying demand. | need, want and demand; opportunity characteristics and assessment |
| 11 | We studied both sides through surveys, conversations, venue visits and a workshop. | immerse, observe, engage |
| 12 | Customers miss good places, take too long to decide and find group planning hard. | customer research findings (empathise) |
| 13 | Venue owners want online discovery and upfront cash, not commission. | venue research findings (empathise) |

Titles on slides 2 and 9 are tightened versions of the brief's wording, with the same conclusion.

## Sample values and placeholders in batch 1

| Slide | Item | Swap for |
| --- | --- | --- |
| 12 | 71% say a game zone feels poor value per minute (tagged "sample", listed in the notes) | the confirmed second-survey figure |
| 4 | Dashed photo area: "Meetup photo, May 2025 (to come)" | your meetup photo |
| 8, 11, 13 | Small QR "Meet the venues", drawn as "QR: link to come" | the venue profiles link |

There are no phone mock-ups in batch 1, so no "[screen to come]" frames yet. The "They asked for" panel on slide 12 shows no percentages, because the brief gives none.

**QR links.** When you send the two links, set them in `source/lib.js` (`QR_URLS`, the `demo` and `venues` entries) and rebuild. The placeholders then turn into real, scannable codes with a quiet zone: 160 px in the corner, 320 px when large.

## Checks done on batch 1

- **One home per fact.** Every statistic, quote and source appears on one slide only. Slide 10 refers back to the meetup and the market in words, not numbers. The 22 pain points and the 12/10 split live only on slide 11. Survey sizes (n = 56, about 200+) live only on slide 11.
- **Density.** At most 4 items per list or area and at most 12 words per item, checked by script. One idea per slide. No table is larger than 7 × 5.
- **Numbers.** Every number was checked against the brief. Nothing comes from the pitch deck's content.
- **Hard rules.**
  - No "wallet" anywhere.
  - No app screens.
  - No owner or staff names; only venue names.
  - The meetup is May 2025, Lulu Mall, Hyderabad.
  - The market is the ₹5,090–15,000 Cr range with both sources.
  - None of the old Research Journey numbers.
  - Nothing is called "validated", "signed" or "filed".
  - No fest zone, IP fees, documentary or payment visuals yet.
- **QR placement.** "Meet the venues" appears small in the bottom-right corner on slides 8, 11 and 13 only, as the brief asks.
- **Layout.** A fit check measures every text element against its box. There is no overflow or overlap. The only flags are on the cover wordmark, which matches the pitch deck.
- **PPTX.** It passes Office XML validation.

## Coming in later batches

- **Your wireframes.** `Customer Wrideframe.zip` and `Venue Wireframe.zip` in the repo root go into the phone frames on slides 45 and 46. Until a matching export exists, a phone stays "[screen to come]".
- **Six pillars.** Slide 18 will show six placeholder tiles, two of them "Crowd Energy" and "Memories", until you send the Review II names.

## Rebuilding

```bash
cd source && npm install
```

```bash
npm run deck && npm run stills && npm run preview
```

The cover clip comes from `clips/cover.js` (`npm run clips`), the same clip as the pitch deck.
