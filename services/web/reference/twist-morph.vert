// twist-morph.vert
// Full-screen quad. Feed it the four corners (-1,-1) (1,-1) (-1,1) (1,1)
// as a TRIANGLE_STRIP on attribute "p".
attribute vec2 p;
varying vec2 uv;

void main() {
  uv = p * 0.5 + 0.5;
  uv.y = 1.0 - uv.y;               // flip so images are not upside down
  gl_Position = vec4(p, 0.0, 1.0);
}
