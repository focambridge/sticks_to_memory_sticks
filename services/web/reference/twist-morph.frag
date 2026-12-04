// twist-morph.frag
// Transitions from texture "from" to texture "to" as t goes 0 -> 1.
//
// Uniforms:
//   from    sampler2D  outgoing image (texture unit 0)
//   to      sampler2D  incoming image (texture unit 1)
//   t       float      progress, 0.0 to 1.0
//   dir     float      +1.0 going forwards, -1.0 going backwards (reverses the twist)
//   effect  int        0 = twist, 1 = vortex dissolve, 2 = ripple twist
//   aspect  float      canvas width / height (keeps the swirl circular)
//
// Anything sampled outside an image is treated as white, so images
// should sit on a white background of the same aspect as the canvas.

precision highp float;

varying vec2 uv;
uniform sampler2D from, to;
uniform float t;
uniform float dir;
uniform int effect;
uniform float aspect;

mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

vec4 sampleWhite(sampler2D tex, vec2 st) {
  if (st.x < 0.0 || st.x > 1.0 || st.y < 0.0 || st.y > 1.0) return vec4(1.0);
  return texture2D(tex, st);
}

// Swirl a coordinate about the centre: strongest in the middle, zero at radius R.
vec2 swirl(vec2 st, float amount, float R) {
  vec2 c = st - 0.5;
  c.x *= aspect;
  float r = length(c);
  float k = clamp(1.0 - r / R, 0.0, 1.0);
  c = rot(amount * k * k) * c;
  c.x /= aspect;
  return c + 0.5;
}

void main() {
  float e = t * t * (3.0 - 2.0 * t);       // eased progress
  float hump = sin(3.14159265 * t);        // 0 -> 1 -> 0
  vec4 col;

  if (effect == 0) {
    // Twist: outgoing image winds up, incoming image unwinds into place.
    float maxA = 7.0 * dir;
    vec2 a = swirl(uv,  maxA * e,         1.1);
    vec2 b = swirl(uv, -maxA * (1.0 - e), 1.1);
    float zoom = 1.0 - 0.12 * hump;        // slight pull-in at the midpoint
    a = (a - 0.5) * zoom + 0.5;
    b = (b - 0.5) * zoom + 0.5;
    col = mix(sampleWhite(from, a), sampleWhite(to, b), smoothstep(0.3, 0.7, t));
  } else if (effect == 1) {
    // Vortex dissolve: twist plus a noisy threshold, centre first.
    float maxA = 4.0 * dir;
    vec2 a = swirl(uv,  maxA * e,         0.9);
    vec2 b = swirl(uv, -maxA * (1.0 - e), 0.9);
    float n = noise(uv * vec2(aspect, 1.0) * 7.0);
    vec2 c = uv - 0.5;
    c.x *= aspect;
    float edge = n * 0.6 + length(c) * 0.6;
    float m = smoothstep(e * 1.4 - 0.15, e * 1.4 + 0.05, edge);
    col = mix(sampleWhite(to, b), sampleWhite(from, a), m);
  } else {
    // Ripple twist: rotation varies with radius like a wave, then settles.
    vec2 c = uv - 0.5;
    c.x *= aspect;
    float r = length(c);
    float wave = sin(r * 18.0 - t * 14.0) * 0.6 * hump * dir;
    vec2 a = swirl(uv, ( 3.0 * e         + wave) * dir, 1.0);
    vec2 b = swirl(uv, (-3.0 * (1.0 - e) + wave) * dir, 1.0);
    col = mix(sampleWhite(from, a), sampleWhite(to, b), smoothstep(0.35, 0.65, t));
  }

  gl_FragColor = vec4(col.rgb, 1.0);
}
