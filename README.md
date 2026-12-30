# THE VALID KEY

**Why and how money leaves Indian lenders** — an interactive, code-driven cinematic briefing and explorable walkthrough for NBFC leadership.

## Modes
- **Film Mode (default):** Auto-playing ~3.5-minute motion briefing with play/pause (`Space`), chapter scrubber, speed (`0.75x / 1x / 1.5x`), captions, optional Web Audio soundscape (off by default), `← / →` chapter navigation, and `F` for fullscreen.
- **Explore Mode:** Scroll-driven walkthrough where every node is clickable for details and source references.
- **Presenter Mode:** Hides controls and advances scene-by-scene.

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment
```bash
npm run build
```
Configured via `vercel.json` (`framework: "vite"`, `outputDirectory: "dist"`, SPA rewrite) for zero-config, one-go deployment on Vercel.

## Disclaimer
Educational case study. Not an assessment of any specific company's systems.
