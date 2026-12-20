# AI Image Analysis Software for Gene Therapy · Thesis Review 1

`AI Image Analysis Software for Gene Therapy – Thesis Review 1.pptx` is a 15-slide, 16:9 PowerPoint deck. It is built from the content of the Thesis Review 1 PDF (14 pages).
- It has no animations or slide transitions.
- All text is editable, and every diagram is made of PowerPoint shapes.
- Speaker notes on every slide give a short script for narration.

`AI Image Analysis Software for Gene Therapy – Thesis Review 1.pdf` is the same deck as a 15-page PDF (960 × 540 pt).
- It was exported with LibreOffice, with lossless images kept at full resolution.
- Text is real text: sharp at any zoom, searchable and copyable. The five reference links are clickable.
- The font is Liberation Sans, which has the same character widths as Arial, so every line breaks exactly as in the deck. Liberation Sans has no ₹ sign, so the ₹ on slide 8 is drawn with Inter Bold.
- It was checked in two PDF engines: Poppler, and pdf.js (used by many browsers and phone viewers).

## Slide flow

The PDF had its slides out of order: Competitive Landscape, Characteristics, Business Model and Thesis Professors came after "Thank you". The deck tells the story in this order:

| # | Slide | Why it sits here |
| --- | --- | --- |
| 1 | Cover | Title, Thesis Review 1, date, both supervisors |
| 2 | Thesis supervisors | Introduce the guides before the content |
| 3 | Agenda | The five steps of the talk, with slide numbers |
| 4 | Problem statement | Start with the pain: images are judged by eye |
| 5 | Opportunity discovery | The gap: basic viewers on one side, clinical AI on the other |
| 6 | The solution | Image in, computer vision pipeline, quantitative report out |
| 7 | Market insights | Why now: both markets are growing |
| 8 | Market feasibility | TAM, SAM, SOM |
| 9 | Target customers | Who buys first, and the regulatory advantage |
| 10 | Competitive landscape | Direct and indirect competitors, and our position |
| 11 | Characteristics of the opportunity | Niche, scalable, immediate value |
| 12 | Business model | Freemium as the entry point, then a lab license or pay-per-use |
| 13 | Next steps | User research, need–want–demand survey, robustness tests |
| 14 | References | The five sources, with clickable links |
| 15 | Thank you | Close |

Every content slide has:
- the PDF's slide name as a small label;
- a one-line message as the title;
- a five-step tracker (Problem, Solution, Market, Strategy, Next steps) that shows where the talk is.

## Design

- **Colours.**
  - White background, black text.
  - Primary: fluorescence green `#08E408`, the median colour of the green signal in the PDF's microscope image.
  - Light tints of the same green, and neutral greys, for panels and secondary text.
  - Green is used for fills with black text on top, never for small text, so the text stays readable.
- **Font:** Arial throughout. It ships with Windows, Mac and Office, so the layout does not shift on another computer.
- **Figures:**
  - Diagrams, charts, the TAM/SAM/SOM circles and the flows are native shapes, so they stay sharp at any size.
  - The two market charts are native PowerPoint charts and can be edited.
  - Icons, the DNA helix and the report mock-up were drawn for this deck. They are embedded as transparent PNGs at well above 4K density for their placed size.
- **Report mock-up:** the green region in the report on slide 6 was computed from the sample image by thresholding its green signal. The mock-up shows no numbers.

## Content notes

- All figures are as given in the PDF: USD 1.88 B to 29.95 B at a 36.91% CAGR; USD 5.54 B to 18.20 B; 2,000+ therapies; ₹3,360 Cr, ₹168 Cr and ₹1.68 Cr. SAM is 5% of TAM and SOM is 1% of SAM, both as stated in the PDF.
- Two small fixes from the PDF: "UNIVERSIRTY" is corrected to University, and "RanaPratap" to Rana Pratap.
- On slide 10, each competitor has a one-line description of what it is.
- The cover has no presenter name, because the PDF had none.
- Image sharpness is limited by the images inside the PDF, which are re-sampled but not AI-enhanced:
  - microscope image: 653 px;
  - supervisor photos: 345 px and 200 px.
  
  Replacing them with the original files will make them sharper.

## Rebuilding

The `source/` folder has the generator (`deck.js`), the art script (`art.js`), the image preparation script (`prep_images.py`) and the prepared assets.
- `deck.js` uses `pptxgenjs` and the pptx skill's `apply_theme.js`, which is located through the `PPTX_SKILL` environment variable.
- `art.js` uses Playwright's Chromium.

```bash
python3 -I source/prep_images.py path/to/Thesis_Review_1.pdf source/assets
```

```bash
node source/art.js
```

```bash
node source/deck.js "AI Image Analysis Software for Gene Therapy – Thesis Review 1.pptx"
```
