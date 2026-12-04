# Driving the twist-morph shaders

twist-morph.frag and twist-morph.vert in this folder are the owner's shader
code. Use them byte for byte: import them with Vite's `?raw` suffix straight
from this folder (for example `import fragSource from "../../reference/twist-morph.frag?raw"`
from a file in src/morph/). Never copy, reformat or edit them.

## What the shaders expect

- WebGL 1 (GLSL ES 1.00). `getContext("webgl")`, falling back to
  `getContext("experimental-webgl")`. Create it with `{ antialias: false, alpha: false, preserveDrawingBuffer: false }`.
- A full-screen quad: one buffer holding `[-1,-1, 1,-1, -1,1, 1,1]`, bound to
  attribute `p`, drawn with `gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)`.
- Samplers `from` (texture unit 0) and `to` (texture unit 1).
- Uniforms:
  - `t` (float): progress 0.0 to 1.0. Advance it linearly in time; the shader
    eases it itself.
  - `dir` (float): +1.0 when moving forwards (Next), −1.0 when moving backwards
    (Previous). It reverses the twist.
  - `effect` (int, set with `gl.uniform1i`): 0 twist, 1 vortex dissolve,
    2 ripple twist.
  - `aspect` (float): drawing-buffer width / height.

## Textures

- One texture per figure, created once after the image has loaded.
- The figures are 1600 × 1000 (not powers of two): use `CLAMP_TO_EDGE` for
  both wrap directions, `LINEAR` for min and mag filters, and no mipmaps.
- Do not set `UNPACK_FLIP_Y_WEBGL`: the vertex shader already flips `uv.y`.
- Anything sampled outside an image shows white, so the image area's
  background is white and the canvas keeps the figures' 16:10 shape.

## Timing and state

- One move between neighbouring screens takes 1600 ms.
- Moving forwards from screen i to i+1: from = image of i, to = image of i+1,
  dir = +1, effect = the effect of screen i+1.
- Moving backwards from screen i+1 to i: from = image of i+1, to = image of i,
  dir = −1, effect = the effect of screen i+1 (the same effect, reversed).
- At rest, draw with from = to = the current screen's image and t = 0, which
  shows the image unchanged. Redraw on resize.
- When two neighbouring screens share an image, still run the move: the
  twist plays on one image and settles back.
- Canvas drawing-buffer size: its CSS size × devicePixelRatio, capped at 2.

## Around the image

- Text and other graphics on the screen fade out (250 ms) when Next or
  Previous is pressed, and the new screen's text fades in (400 ms) when the
  move ends.
- Next and Previous do nothing while a move runs.
- If WebGL is not available, or the viewer prefers reduced motion
  (`prefers-reduced-motion: reduce`), show the images as two stacked `<img>`
  elements that cross-fade over 600 ms instead.
