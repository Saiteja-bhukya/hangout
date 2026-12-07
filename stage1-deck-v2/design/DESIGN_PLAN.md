# Design plan: HANGOUT Stage 1 deck (v2)

## Subject, audience, job
- **Subject:** one Tuesday evening with two sides. A friend group is bored at home, and an independent game zone across town stands empty.
- **Audience:** the IIT Hyderabad evaluation panel.
- **Job:** the panel follows one story that keeps adding, and believes the evidence behind it.

## Colour (fixed by the brief)
| Name | Hex | Role |
| --- | --- | --- |
| Paper | #F8FBFB | Slide background |
| Ink | #0D2732 | Titles, big numbers, a lit step before the solution |
| Body | #44575F | Body text |
| Cyan | #16C3D2 | The customer side, the solved outing line and the top bar |
| Deep teal | #0B7C86 | Labels |
| Cyan card | #E2F6F8 | Customer cards |
| Peach | #FFF1E7 | Venue cards, and the background of venue slides |
| Orange | #B4501C | Venue accents |

Supporting tints, derived from the palette:
- hairline #D3E2E5
- quiet text #6E838B
- cyan line #9FE3EA
- peach line #F2CFB8

## Type
- **Space Grotesk:**
  - Bold for titles (60 px), big numbers (96–140 px) and the cover (200 px).
  - Bold capitals at +0.08 em for labels.
  - Medium for subtitles.
- **Inter:**
  - Regular for body text (26 px, line height 1.35).
  - SemiBold for card headings (30 px).
- **Minimum size:** 24 px everywhere. Lines stay under 80 characters.

## Layout
```
0     ██████████████████████████████████████████  cyan bar, 14 px
40    [FIND]›[PLAN]›[TRAVEL]›[PLAY]›[REMEMBER]      EVIDENCE  1 meetup | 250+ responses | ...
118   Title, a plain story sentence (left aligned, up to 2 lines, width ≤ 1500)
300   ┌───────────── one idea, as a diagram, numbers or a table ─────────────┐
      └───────────────────────────────────────────────────────────────────────┘
1014  sources (Inter 24, quiet)                                          slide no.
```
- Margins are 96 px on the left and right, on a 12-column grid with a 32 px gutter.
- Everything is left aligned, except diagrams that are symmetric by nature.
- Cyan always means the friend group and peach or orange always means the venue. Neither colour is used as decoration.

## Principles
1. **The outing line is the one memorable device.**
   - It is one object on every slide from slide 3. Morph carries it, so it never resets.
   - It appears large under the Tuesday scene, then rises to the top strip.
   - Before the solution, a slide lights its step in ink. On slide 16 the steps turn cyan one by one, and they stay cyan.
2. **Evidence is an object that grows.**
   - The counter in the top-right only gains items.
   - On slide 5 the research is drawn as dots, one dot per response, talk or interview, so the volume can be seen.
3. **Two colours, two threads.** Every element belongs to the customer thread or the venue thread, and its colour says which.
4. **Quiet surfaces:**
   - Cards are flat tints with no drop shadows.
   - The radius follows the hierarchy: 28 px for panels, 16 px for tiles and full round for chips.
   - Rules and diagrams carry the structure, not boxes.
5. **Motion:**
   - Each slide rises and fades in stages and is in place in about a second.
   - Big numbers count up and the outing line lights on arrival.
   - The cover and the Tuesday scene each play one clip once.
   - No flashing, loops or confetti.

## Review against generic defaults
- **The SaaS card kit.**
  - Risk: the brief asks for cards, and identical rounded cards with soft shadows are the most generic look.
  - Changes: no shadows, a radius that follows the hierarchy, and a background tint that says which side the content belongs to. Wherever the content allows, a diagram replaces a card grid: dot skylines, a ladder, a positioning map, a staircase.
- **Capital labels.** The brief asks for them, so they stay. They are used only where they name a group, never above every heading.
- **Middle-dot strings.** None are used. The evidence counter uses thin vertical rules between items.
- **Numbered markers.** Used only for real sequences: the research route (slide 5) and the five whys (slide 9).
- **A big number with a small label.**
  - The brief asks for big numbers.
  - Each one also carries a cyan bar for its share, so the number reads as data, not decoration.
- **The cover.** The client asked to keep the pitch-deck cover. It is kept: the map, the pin, friends converging and the activities around them, redrawn in the new palette and fonts.
