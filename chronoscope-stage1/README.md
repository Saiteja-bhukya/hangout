# Chronoscope · Thesis Stage 1

A 35-slide deck built from the content of *Chronoscope – Thesis Stage 1 (new flow)*. Its design follows the HANGOUT Stage 1 deck: a white background, Inter and Inter Display type, and iOS green (`#34C759`) as the accent.

| File | What it is |
|---|---|
| `Chronoscope – Thesis Stage 1.pdf` | 35 pages, rendered at 4K (3840 × 2160). It has 88 clickable links to sources. |
| `Chronoscope – Thesis Stage 1.pptx` | The editable deck. Every slide has speaker notes holding the full source wording. |
| `fonts/` | Inter and Inter Display (SIL Open Font License). Install these before you edit the PPTX. |
| `source/` | The build scripts and cropped images. |

## Type rule

Only three text sizes appear anywhere in the deck:

- **36 pt** for headings: every slide title and the cover title.
- **18 pt** for subheadings: card titles and key figures.
- **15 pt** for everything else: body text, labels, tables, chips and the page counter.

## Slide flow

| # | Section | Slides |
|---|---|---|
| 1 | Cover with contents | 1 |
| 01 | Background | 2 |
| 02 | Problem and validation | 3–13 |
| 03 | Solution | 14–15 |
| 04 | Market analysis | 16–22 |
| 05 | Business model and financials | 23–31 |
| — | Next steps, references, thank you, additional slide | 32–35 |

## Rebuild

The commands below assume `node_modules` provides `opentype.js`, `jszip` and `lucide-static`, and that Playwright's Chromium is available.

```bash
cd source
mkdir -p out_clips && echo '{}' > out_clips/clips.json
node deck.js out/chrono.pptx 3
python3 crop.py out/crops.json
node deck.js out/chrono.pptx 3
node player/render_preview.js out/scene.json out_clips out/ends4k --ends --scale 2
python3 mkpdf.py out/ends4k out/raw.pdf "Chronoscope · Thesis Stage 1" 1 35 "Polisetti Likhit Sai"
```

The first build writes `out/crops.json` and `crop.py` makes the cropped images, so build a second time to place them. The links in the PDF come from elements in `out/scene.json` that have a `link` field (1 px = 0.5 pt).
