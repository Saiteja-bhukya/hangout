# HANGOUT · M.Tech Stage 1 presentation, v4

This is the 58-slide Stage 1 presentation for 11 December 2026 (30 minutes). It follows the new brief and is built in four batches: slides 1–15, 16–30, 31–45 and 46–58. The design, motion and build engine come from the hangout pitch deck; every word and number comes from the brief. **This folder now holds batches 1 and 2 (slides 1–30).** Batch 3 follows once you approve batch 2.

| File | What it is |
| --- | --- |
| `hangout-stage1-v4-slides-1-30.pptx` | Slides 1–30 with Morph transitions, timed entrance animations, counting numbers and the pitch deck's cover clip. Every slide has speaker notes. It replaces the earlier slides 1–15 file. |
| `hangout-stage1-v4-batch1.pdf` | Slides 1–15 in their final state, rendered at 4K, one slide per page. It has no animation and no speaker notes. |
| `hangout-stage1-v4-batch2.pdf` | Slides 16–30, the same way. |
| `hangout-stage1-v4-batch1-preview-1080p.mp4` | Slides 1–15 playing through on their own at 1920×1080, 60 fps (2 min 12 s). |
| `hangout-stage1-v4-batch2-preview-1080p.mp4` | Slides 16–30, the same way (2 min 18 s). |
| `fonts/` | Inter and Inter Display, the pitch deck's fonts (SIL Open Font License, see `fonts/OFL.txt`). |
| `source/` | The code that builds the deck, the preview video and the stills from one spec. |

## Before you open the PPTX

1. **Install the fonts.** Open each file in `fonts/` and click Install. Without them PowerPoint swaps in other fonts and the layout shifts.
2. **Use PowerPoint 2019, 2021 or Microsoft 365** to get Morph. Older versions show a fade instead.
3. **Slide 4 photo.** Insert your Lulu Mall meetup photo (Insert > Pictures), place it over the dashed photo area, then delete the dashed box.

## How the deck follows the brief

- **One story in time order.** The deck has no section headings, dividers, tracker or stage labels. Each eyebrow is a date and a topic only; "OPENING" on slides 2 and 3 is the brief's own wording. Every headline states a conclusion.
- **Frameworks are drawn, never named.** Examples: the staircase on 8, the research tree on 9, the two four-part maps on 14, the why-tree on 15, the journey curve on 20, the square-and-circle canvases on 25 and 26, and the 2×2 matrix on 28. Their names appear only in the notes, on the "Covers: …" line.
- **Design.** The pitch deck's look: a white background, its cyans, deep blue (#0B5FA5) for the venue side, Inter Display and Inter at its sizes, the "hangout." wordmark, and the "NN / 58" counter with its progress line. Slides change with Morph (900 ms) and the cover fades in (1000 ms), as in the pitch deck.
- **Motion.** Each slide builds in reading order: data first, then what it means. Numbers count up on rolling digits in the pitch deck's odometer style. Every move settles within about a second. There are no endless loops, no confetti and no flashing. Batch 2 adds a card flip (the pillar tiles on 21, the AFTER lines on 30), a loop that spins once and one that breaks with a single shake (22), a headline that rises phrase by phrase (27), and badges that fly from their chips into the matrix (28). Every repeat runs once and stops.
- **Speaker notes.** Each note has 3–4 sentences in simple Indian English: 59–84 words, about 24–34 seconds. Each opens by linking to the slide before and closes by setting up the next. Each ends with "Covers: …", worded exactly as in the brief.

## The checks from Part 6: batch 1 (slides 1–15)

**1. Headlines, read as one story.** Two sides share one problem, and it has a dated journey. It began with a meetup, and the trend, the market and the gap abroad show it is wider than one circle. People will pay. 357 voices confirm it from both sides, and everything points to one root cause.

| # | Eyebrow | Headline | Covers (in the notes) |
| --- | --- | --- | --- |
| 1 | M.TECH THESIS · STAGE 1 · 11 DECEMBER 2026 | hangout. Step out, together. (cover) | title |
| 2 | OPENING · ONE EVENING | Friends stay home, a game zone sits empty: two sides of one problem. | hook, problem framing |
| 3 | OPENING · THE JOURNEY | From one meetup in 2025 to a live test in January 2027. | agenda |
| 4 | MAY 2025 · THE MEETUP | The idea came from organising outings myself. | background, idea origin |
| 5 | JULY 2026 · THE TREND | Cinema is getting costlier while activity outings catch up. | background, market trend |
| 6 | JULY 2026 · THE MARKET | India has the venues, but price and crowding keep people away. | market context |
| 7 | JULY 2026 · INDIA VS ABROAD | Abroad, venues are part of the culture; India's independents lack the repeat-visit engine. | opportunity identification |
| 8 | JULY 2026 · THE OPPORTUNITY | The need was real, and people were already willing to pay for a better way. | need–want–demand, opportunity characteristics and assessment |
| 9 | JULY–DECEMBER 2026 · LISTENING | 357 voices shaped every decision that followed. | immerse, observe, engage; research design |
| 10 | JULY 2026 · SURVEY 1 | Customers struggle before the outing even begins. | customer research findings |
| 11 | JULY–DECEMBER 2026 · SURVEY 2 | Outings are rare, mostly with friends, and almost never booked on an app. | customer research findings |
| 12 | AUGUST 2026 · VENUE VISITS | Visiting venues showed the other side: empty weekdays. | venue research |
| 13 | AUGUST–DECEMBER 2026 · WHAT OWNERS SAID | Owners want to be found online and paid upfront, not charged commission. | venue research findings |
| 14 | AUGUST–NOVEMBER 2026 · EMPATHY | Both sides feel the same gap from opposite ends. | empathy maps |
| 15 | SEPTEMBER–NOVEMBER 2026 · ROOT CAUSE | The root cause is the effort around the outing, not the game itself. | problem tree, five whys, define |

**2. No section, stage or framework names on any slide.** I checked every slide's text with a script and by eye. Two labels come straight from the brief: "HOW MIGHT WE" on 15 and the "OPPORTUNITY CHECK" panel on 8.

**3. No statistic appears twice.** The script flagged a few numbers that look alike, but each is a different fact:
- 20%: ticket price up 20% (5), crowding 20% (6), and 20% of malls more than 40% vacant (7).
- 50%: high prices (6) and going out with family (11).
- 10%: going out more than 6 times (11) and the booking-app cut (13).
- 20 and 50: minutes (10) against visitor counts (4, 12).
- 56 and 217 appear as counts on 9 and in the brief's source lines ("n = 56" on 10, "n = 217" on 11).
- The slide 7 gap bar is longer than the 14-word guide because it is the brief's exact wording.

**4. Hard rules.**
- The only phone in this batch is on slide 2. It is the pitch deck's group-chat mockup, captioned "Illustrative app design · sample data". The chat shows only messages, with no app screens.
- There are no QR codes.
- "Wallet" and "Coins" appear nowhere.
- There is no "validated", "signed", "filed", "free", "rent" or "India's first".
- No owners, staff or contacts are named; venues are named only as places.
- The meetup is May 2025 at Lulu Mall, Hyderabad.
- Research counts are exactly 56, 217, 33, 51 and 357.
- The guide's name is spelt "Jayshree Patnaik".
- The market is ₹5,090 Cr to about ₹15,000 Cr. Nothing from the pitch deck's numbers is used.

**5. The cover motion matches the pitch deck exactly.**
- The clip is the pitch deck's own cover clip, byte for byte: the pin drops with a ripple, five friends converge along dotted lines, and nine activities light up.
- The slide fades in over 1000 ms and holds 6600 ms.
- The text entrances use the pitch deck's effects and timings: clip at 0 ms, eyebrow fade at 250 ms, wordmark rise at 300 ms (1000 ms, 60 px), tagline rise at 700 ms and sub-line rise at 860 ms.
- What changed: the eyebrow text, the sub-line text, and the text block sits 56 px higher. That makes room for the two new credit columns (presenter, guides), which rise on the same rhythm at 1020 ms and 1180 ms.

**6. Sample values and placeholders.** This batch has no [SAMPLE] values. It has one placeholder: the meetup photo frame on slide 4, "[meetup photo to come]".

## The checks from Part 6: batch 2 (slides 16–30)

**1. Headlines, read as one story.** With the root cause found, the problem is stated for both sides, and friend groups of students and young professionals come first. Their first market is small, inside a very large industry. Three personas and today's broken outing set the brief. A student workshop turned 22 pain points into one concept, and the missing ingredient was the X factor that brings people back. HANGOUT answers each step, people want exactly its extras, and both promises have a matching answer for every major pain. The promise fits in one line and rests on nine ranked beliefs. Every urgent one was confirmed, and each finding changed the concept.

| # | Eyebrow | Headline | Covers (in the notes) |
| --- | --- | --- | --- |
| 16 | NOVEMBER 2026 · PROBLEM STATEMENT | The problem, stated for both sides. | problem statement, idea |
| 17 | NOVEMBER 2026 · WHO FIRST | Students and young professionals in friend groups come first. | segmentation, targeting |
| 18 | NOVEMBER 2026 · MARKET SIZE | The first market is small, inside a very large industry. | TAM, SAM, SOM |
| 19 | NOVEMBER 2026 · PERSONAS | Three people every design decision is made for. | personas |
| 20 | NOVEMBER 2026 · THE OUTING TODAY | Today's outing loses people at every step. | as-is customer journey map |
| 21 | OCTOBER 2026 · IDEATION | A student workshop turned twenty-two pain points into one concept. | ideation, probable solutions |
| 22 | OCTOBER–NOVEMBER 2026 · THE INSIGHT | Booking apps miss the X factor that brings people back. | key insight, rationale for gamification, early evidence for H5 and H9 |
| 23 | NOVEMBER 2026 · THE SOLUTION | HANGOUT answers each step of the outing in one app. | solution concept, to-be journey |
| 24 | JULY–DECEMBER 2026 · SURVEY 2 | People will add one more app only for something extra, and the extras they want are HANGOUT's promises. | customer gains evidence, problem–solution fit |
| 25 | NOVEMBER 2026 · THE PROMISE TO CUSTOMERS | For friend groups, every major pain now has a matching answer. | value proposition canvas (customer) |
| 26 | DECEMBER 2026 · THE PROMISE TO VENUES | For venues, the promise is fuller weekdays and cash upfront. | value proposition canvas (venue) |
| 27 | DECEMBER 2026 · THE PROMISE IN ONE LINE | The whole outing, planned in one app: cheaper than walking in, rewarded for going out, and venues paid upfront. | unique value proposition |
| 28 | JULY 2026 · WHAT HAD TO BE TRUE | Every part of this promise rests on nine beliefs, ranked by urgency. | hypothesis formulation, desirability–feasibility–viability, prioritisation |
| 29 | NOVEMBER–DECEMBER 2026 · RESULTS | Every urgent and important belief was confirmed by evidence. | hypothesis testing, discovery experiments, problem–solution fit |
| 30 | DECEMBER 2026 · WHAT CHANGED | Each finding changed the concept. | build–measure–learn, iteration |

**2. No section, stage or framework names on any slide.** I checked every slide's text with a script and by eye. A few words that sound like method names are the brief's own wording:
- Eyebrows: "PROBLEM STATEMENT" (16), "MARKET SIZE" (18), "PERSONAS" (19) and "IDEATION" (21).
- The persona footnote on 19.
- The DESIRABILITY, FEASIBILITY and VIABILITY headings on 28.
- The part labels inside the canvases on 25 and 26 (gain creators, pain relievers, gains, pains, jobs). The canvas itself is never named.

**3. No statistic appears twice.** In three places the brief repeats a value; I replaced the repeat with words that keep the meaning:
- Slide 18 says "IITH students (slide 17)" instead of repeating about 4,500.
- Slide 26 says "No commission". "0% commission" appears only on slide 27, where it counts up.
- Slide 18 points to "the industry range shown earlier" instead of repeating ₹5,090 Cr to about ₹15,000 Cr.

The script also flagged numbers that look alike, but each is a different fact:
- 44%: friends' leaderboard and challenges between friend groups (22, one question) against "plan with friends in one place" (24, another question).
- 65%: points usable for discounts (22) against Gen Z choosing movies (5).
- 75% (lower price, 24) against 75.0% (wait 20 minutes at most, 10).
- 56% and 51% (24) are survey answers, not the research counts 56 and 51.
- 30% adoption and ₹400 a visit are year-one inputs on 18, not the Survey 2 figure on 11 or the meetup tokens on 4.
- 17, 18 and 25: the segment scores (17), "ages 18–30" and "25 lakh people" (18), and "(slide 17)" as a pointer.
- "51 venue interviews" (29) and "n = 217" (22, 24) are the brief's sample-size citations, like the source lines in batch 1.
- Slide 27's two statement paragraphs are longer than the 14-word guide because they are the brief's exact wording.

**4. Hard rules.**
- There are no phones in this batch, and no other app screens.
- There are no QR codes. The Book & check in step uses a ticket icon. "QR pass" on 23 is the brief's wording, as text only.
- "Wallet" appears nowhere. "Coins" appears only as the BEFORE line on 30 ("Coins → Adrenals"), as the brief asks. Rewards are always Adrenals, with the potion icon.
- There is no "validated", "signed", "filed", "free", "rent" or "India's first". The statuses on 29 say "Confirmed".
- No owners or staff are named. The three personas on 19 are composites, as the footnote says.
- Rapido is not mentioned in this batch.
- Research counts are only 56, 217, 33, 51 and 357.

**5. Cover motion.** This applies to batch 1 only. Nothing in this batch changes the cover.

**6. Sample values and placeholders.** Each [SAMPLE] value carries a small "sample" tag on the slide and is listed in that slide's notes as "Sample values: …".
- 17: the segment ratings for all five segments (scores 18, 17, 12, 11 and 11), and about 4,500 IIT Hyderabad students.
- 18: ₹1,200 Cr (about 25 lakh people × 6 outings a year × ₹800), and ₹21.6 L (IITH students × 30% adoption × 4 outings × ₹400).
- 29: the H6 result "most venues willing" and the H7 result "most prefer engagement tools".
- Placeholder: slide 21 shows four of the six pillar tiles as "Name to come". The two named pillars are Crowd Energy and Memories.

## Rebuilding from source

The `source/` folder holds the engine (`lib.js`, `pptx.js`, `deck.js`), the batch files (`b1.js`, `b2.js`), the motion clips (`clips/`), the preview player (`player/`) and the checks (`check.js` for the brief's rules, `fit.js` for text fit). You need Node 18+, the packages in `package.json`, Chromium for Playwright, and ffmpeg.

```bash
node deck.js out/hangout-stage1-v4.pptx out_clips 2
```

The last number is the last batch to build.

```bash
node check.js out/scene.json
```
