# From Sticks to Memory Sticks: the presentation

A step-by-step online presentation of "From Sticks to Memory Sticks: Van
Schooten and AI". Eight screens take the viewer from Van Schooten's
seventeenth-century drawing machine to machine learning, and show the one move
they share: something fixed (the constraint), a shape that follows (the
curve), and a straight line matching its lean at one point (the tangent).

Each screen has one figure, a short heading, the three parts for that step and
a Next button. Figures morph into each other with the twist-morph WebGL
shaders in `reference/`; text fades out and back in. Previous goes back the
same way, reversed.

## Using it

- **Next** / **Previous**, or the arrow keys (also Page Up and Page Down).
- Add `#3` to the address to open screen 3; the address follows along as you move.
- Viewers who ask their system for reduced motion get a gentle cross-fade instead of the twist, and so does any browser without WebGL.

## Running it locally

From this folder (Node 18 or later):

```
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

## Checking it

```
npm test
npm run typecheck
```

## Building it

```
npm run build
npm run check:dist
```

`npm run build` writes `dist/`: a self-contained static site with relative
links only. `npm run check:dist` confirms that, and that every figure is in
it. `npm run preview` serves the build locally.

## Putting it online

Upload the contents of `dist/` to any static host and share the address of its
`index.html`. Because every link is relative, it works from a bucket's root or
from any folder inside it.

For example, with an S3 bucket that has static website hosting turned on and
public read access to its objects, and your own AWS credentials (they never go
into this repository):

```
aws s3 sync dist/ s3://<your-bucket>/sticks/ --delete
```

The presentation is then at `http://<your-bucket>.s3-website-<region>.amazonaws.com/sticks/`.

## Where things are

- `reference/`: the source material. The source PDF and its text, the
  shaders (used byte for byte), `screens.md` (the exact text of every screen),
  `morph-notes.md` (how the shaders are driven) and how the figures were made.
- `public/figures/`: the 7 figures (screens 1 and 8 share one), 1600 × 1000 on white.
- `src/content/screens.ts`: the screens as typed data.
- `src/morph/`: the WebGL renderer around the shaders, and the timing helpers.
- `src/presentation/`: the screens, buttons, figure stage and accessibility.
- `scripts/check-dist.mjs`: the portability check.
