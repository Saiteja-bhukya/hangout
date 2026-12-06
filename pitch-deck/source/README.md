# Pitch deck source

Generates `../hangout-pitch-deck.pptx` and the walkthrough video.

## How the transitions work

- Every slide is a frame on one large canvas, and each transition is a camera move: a pan, or a zoom on the cover and closing slides.
- `build_deck.js` copies each slide's objects onto its neighbours, off-screen, where the camera move takes them. Each copy shares a unique `!!` name with its original, so PowerPoint's Morph transition glides them together.
- A dot-grid background moves at 20% of the camera speed, which gives the parallax.
- Light streaks overtake the camera on each pan.
- The camera path for every slide is the `TRANS` list in `build_deck.js`.

## Rebuild

```bash
npm install
python3 scripts/make_assets_v3.py .
NODE_PATH=node_modules node scripts/build_deck.js hangout-pitch.pptx
node scripts/render_video.js page scene.json video
node scripts/render_video.js video video hangout-pitch-walkthrough.mp4 30
```

`build_deck.js` loads `apply_theme.js` from the pptx skill, via the `SKILL` path at the top of the file.

The app screens in `assets/screens_round` were rendered from the wireframe zips with `render_tw.js` and `make_assets.py`.

The video comes from a browser replay of the deck (`scripts/video/player.js`), not from PowerPoint itself.
