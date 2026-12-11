# HANGOUT · Stage 1 appendix

`HANGOUT Stage 1 – Appendix.pdf` is a separate, static PDF that goes with the Stage 1 deck (`../stage1-deck-v12/`).
- It is not part of the deck, and building it does not change the deck.
- It uses the deck's 16:9 page size (960 × 540 pt), design system, fonts and colours.
- It has no animation, transitions or motion.
- Pages are numbered A1, A2 … in the place and style of the deck's slide numbers.

## Pages

| Page | Content |
| --- | --- |
| A1 | Cover: "Appendix", the small line, and the list of sections with their pages |
| A2a, A2b | Information architecture, customer app (page 1 of `HANGOUT_IA.pdf`). A2a: the first five stages (Get an idea → Book & pay). A2b: the last five stages (Before the visit → Come back) and the "Account & help · at every stage" row |
| A3a, A3b | Information architecture, admin console (page 2 of `HANGOUT_IA.pdf`). A3a: the first five stages (Join & set up → Run the floor). A3b: the last six stages (Live watch · camera → Platform · HANGOUT only) and the "Account & help · at every level" row |
| A4 | Wireframes: find and plan (Wireframes.pdf pages 7, 13, 19, 21, 28, 29, 31) |
| A5 | Wireframes: book, visit and come back (pages 39, 41, 42, 62, 65, 71, 77), with the note on "Coins" and Adrenals |
| A6 | Survey 1 questions (24) |
| A7 | Survey 2 questions (10, with their answer options) |
| A8 | Venue interview questions (12) |
| A9–A10 | Sources: 27 titles and links (13 on A9, 14 on A10), every link shown in full and clickable |

## How the pages are made

- **Text.** Every question, heading and source is in `source/content.js`, exactly as supplied. Straight quotes and apostrophes are set as typographic ones, as in the deck.

- **Information architecture.** Each IA page in `HANGOUT_IA.pdf` is one wide tree: 2,444 × 1,127 pt for the customer app and 2,680 × 1,743 pt for the admin console.
  - **Why it is split.** As one full-width image, the 12 pt task text would be set at about 6 px on the customer page and about 4 px on the admin page, too small to read. So each tree is split over two pages, as asked.
  - **How it is laid out.** The pages are built from the original drawing, stage by stage: each stage's header box, then its task boxes. The tree's own title and root box are left off, because the page heading says the same thing. A stage too tall for the page continues in a second column under the same header box, which is widened to cover both columns. Stage order is kept.
  - **Scale.** Both pages of a tree use the same scale. The task text is about 12 px on A2a/A2b and about 10 px on A3a/A3b (on the 1920 × 1080 page). The admin console has 177 tasks on two pages, so it can't be larger.
  - **In the PDF.** The IA is drawn from the original vector file, so it stays sharp at any zoom. Every task's text is in the PDF once, so it can be searched and copied.
  - **Small line on A2.** On A2a and A2b, the journey line shows that page's stages in dark type and the other page's in grey.
  - **Code.** `source/ia_geom.py` measures the boxes, `source/build.js` lays them out, and `source/links.py` draws them into the PDF.

- **Wireframes.** Each wireframe page is a full scroll capture, 390 pt wide and up to 2,179 pt tall, while a phone shows 390 × 844 pt.
  - Each phone therefore shows the screen as it looks when it opens: the top of the screen plus its bottom bar (the nav bar or main button).
  - Screens with no bar keep their home-indicator strip.
  - `source/prep_wf.py` makes these views, and the phone frame is the deck's own.

- **Layout.** Every line break is set from the font metrics in `source/build.js`, so the PDF cannot re-wrap text. Question pages pick the largest type that fits two balanced columns. The sources table is spread evenly over as few pages as fit.

- **PDF.**
  - `source/render_pdf.js` draws each page with the deck's player in its final state and prints it with Chromium. Text stays as text: sharp at any zoom, searchable and copyable.
  - **Fonts.** The PDF embeds the deck's Inter fonts as standard TrueType fonts. Chromium would embed the deck's OpenType (CFF) files as Type 3 fonts with an upside-down font box, which some PDF viewers clip or drop. So `source/otf2ttf.py` converts them to TrueType first: same glyphs, widths, kerning and features, so the layout is unchanged.
  - **Shadows.** The phones' shadow is a picture with transparency (`source/shadow.py`), drawn to match the deck's card shadow. A printed CSS shadow looked much darker in some viewers.
  - **IA text layer.** The search text for the IA is invisible text, so no viewer can draw it on top of the drawing.
  - `source/links.py` scales the pages to 960 × 540 pt, draws the IA pieces, adds a link over every source URL, and sets the title and author.

## Checks

- **Fit:** no text runs past its box on any page.
- **Task counts:** A2 says 118 tasks and A3 says 177, and both match `HANGOUT_IA.pdf`, counting each tree's "Account & help" items.
  - Customer app: 110 task boxes across the 10 stages (8, 15, 12, 11, 18, 11, 8, 5, 11, 11) and 8 "Account & help" items.
  - Admin console: 171 task boxes across the 11 stages (14, 17, 12, 15, 31, 14, 18, 11, 10, 10, 19) and 6 "Account & help" items.
- **IA text:** each of the 318 IA text lines (headers, tasks and "Account & help" items) is drawn exactly once (`source/ia_check.py`).
- **Links:** all 27 source links are present, in the list's order, each over its URL.
- **Pages:** each PDF page matches its preview render in three PDF engines: Poppler, MuPDF and pdf.js (used by many browser and in-app viewers).
- **File:** no syntax problems (qpdf check), 12 pages of 960 × 540 pt, title and author set.
- **Survey 1:** the count (56 responses) matches the deck (slides 8, 9 and 28).
- **Wording:** the IA uses the working name "Coins" in a few tasks, as the wireframes do. The note on A5 explains it.

## Rebuilding

1. Copy `source/` to `appx/` inside the deck's source folder (`../stage1-deck-v12/source/appx/`).
2. Install the deck's dependencies as in `../stage1-deck-v9/README.md`, plus `fonttools` for Python (`otf2ttf.py` needs it).
3. From the deck's source folder, run the commands below. `ia_geom.py` measures the IA tree; `ia/geom.json` is already included, so it only needs re-running if `HANGOUT_IA.pdf` changes. It needs 288-dpi renders in `appx/iasrc/`, for example `pdftocairo -png -r 288 -gray -f 1 -l 1 -singlefile appx/ia/HANGOUT_IA.pdf appx/iasrc/p1_288`.

```bash
python3 -I appx/otf2ttf.py appx/fonts ../fonts/Inter-Regular.otf ../fonts/Inter-SemiBold.otf ../fonts/Inter-Bold.otf ../fonts/InterDisplay-Bold.otf
```

```bash
python3 -I appx/prep_wf.py path/to/Wireframes.pdf
```

```bash
python3 -I appx/ia_geom.py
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

```bash
python3 -I appx/ia_check.py appx/out/scene.json appx/ia/HANGOUT_IA.pdf
```
