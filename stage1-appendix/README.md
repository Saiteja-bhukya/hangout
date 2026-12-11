# HANGOUT · Stage 1 appendix

A separate, static PDF that goes with the Stage 1 deck (`../stage1-deck-v12/`). It is not part of the deck, and building it does not change the deck. It uses the deck's 16:9 page size (960 × 540 pt), design system, fonts and colours, and it has no animation, transitions or motion. Pages are numbered A1, A2 … in the place and style of the deck's slide numbers.

**Status: draft.** The information-architecture pages (A2 and A3) need `HANGOUT_IA.pdf`, which has not reached this workspace yet. Until it does, those two pages show an empty frame and the file is named `HANGOUT Stage 1 – Appendix (draft, IA pages to come).pdf`. When the IA file is added, the final file will be `HANGOUT Stage 1 – Appendix.pdf`.

## Pages

| Page | Content |
| --- | --- |
| A1 | Cover: "Appendix", the small line, and the list of sections with their pages |
| A2 | Information architecture, customer app (page 1 of `HANGOUT_IA.pdf`; split into A2a and A2b if the text is too small to read) |
| A3 | Information architecture, admin console (page 2 of `HANGOUT_IA.pdf`; split into A3a and A3b if needed) |
| A4 | Wireframes: find and plan (Wireframes.pdf pages 7, 13, 19, 21, 28, 29, 31) |
| A5 | Wireframes: book, visit and come back (pages 39, 41, 42, 62, 65, 71, 77), with the note on "Coins" and Adrenals |
| A6 | Survey 1 questions (24) |
| A7 | Survey 2 questions (10, with their answer options) |
| A8 | Venue interview questions (12) |
| A9–A12 | Sources: 54 titles and links, every link shown in full and clickable |

## How the pages are made

- **Text.** Every question, heading and source is in `source/content.js`, exactly as supplied. Straight quotes and apostrophes are set as typographic ones, as in the deck.
- **Wireframes.** Each wireframe page is a full scroll capture, 390 pt wide and up to 2,179 pt tall, while a phone shows 390 × 844 pt. Each phone therefore shows the screen as it looks when it opens: the top of the screen plus its bottom bar (the nav bar or main button). Screens with no bar keep their home-indicator strip. `source/prep_wf.py` makes these views, and the phone frame is the deck's own.
- **Layout.** Every line break is set from the font metrics in `source/build.js`, so the PDF cannot re-wrap text. Question pages pick the largest type that fits two balanced columns. The sources table is spread evenly over as few pages as fit.
- **PDF.** `source/render_pdf.js` draws each page with the deck's player in its final state and prints it with Chromium, so text stays as text: sharp at any zoom, searchable and copyable. `source/links.py` scales the pages to 960 × 540 pt, adds a link over every source URL and sets the title and author.

## Checks

- Fit check: no text runs past its box on any page.
- All 54 source links are present, in the list's order, each over its URL.
- Each PDF page matches its preview render.
- The Survey 1 count (56 responses) matches the deck (slides 8, 9 and 28). The task counts on A2 and A3 (118 and 177) are not stated in the deck; they will be checked against `HANGOUT_IA.pdf`.

## Rebuilding

Copy `source/` to `appx/` inside the deck's source folder (`../stage1-deck-v12/source/appx/`), install the deck's dependencies as in `../stage1-deck-v9/README.md`, then from the deck's source folder run:

```bash
python3 -I appx/prep_wf.py path/to/Wireframes.pdf
```

```bash
node appx/build.js
```

```bash
node appx/render_pdf.js appx/out/scene.json appx/out/print.pdf "HANGOUT Stage 1 – Appendix"
```

```bash
python3 -I appx/links.py appx/out/scene.json appx/out/print.pdf "appx/out/HANGOUT Stage 1 – Appendix.pdf" "HANGOUT Stage 1 – Appendix" "Sai Teja Bhukya"
```
