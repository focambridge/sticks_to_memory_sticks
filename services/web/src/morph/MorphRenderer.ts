// Draws one moment of a twist morph between two figures with the owner's shaders.
import type { Effect } from "../content/screens";
import { fragmentSource, vertexSource } from "./shaders";

type GL = WebGLRenderingContext;

const QUAD = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
const CONTEXT_OPTIONS: WebGLContextAttributes = { antialias: false, alpha: false, preserveDrawingBuffer: false };

function compile(gl: GL, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("WebGL could not create a shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader) ?? "";
    gl.deleteShader(shader);
    throw new Error(`Shader did not compile: ${log}`);
  }
  return shader;
}

function link(gl: GL): WebGLProgram {
  const vs = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  if (!program) throw new Error("WebGL could not create a program");
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program) ?? "";
    gl.deleteProgram(program);
    throw new Error(`Shader program did not link: ${log}`);
  }
  return program;
}

export class MorphRenderer {
  private readonly gl: GL;
  private readonly canvas: HTMLCanvasElement;
  private readonly program: WebGLProgram;
  private readonly buffer: WebGLBuffer;
  private readonly attrib: number;
  private readonly uniforms: Record<"from" | "to" | "t" | "dir" | "effect" | "aspect", WebGLUniformLocation | null>;
  private textures: WebGLTexture[] = [];

  /** A renderer for the canvas, or null when WebGL or the shaders are not available. */
  static create(canvas: HTMLCanvasElement): MorphRenderer | null {
    let gl: GL | null = null;
    try {
      gl = (canvas.getContext("webgl", CONTEXT_OPTIONS) ??
        canvas.getContext("experimental-webgl", CONTEXT_OPTIONS)) as GL | null;
    } catch {
      gl = null;
    }
    if (!gl) return null;
    try {
      return new MorphRenderer(canvas, gl);
    } catch (error) {
      console.warn("Twist morph unavailable, using a cross-fade instead.", error);
      return null;
    }
  }

  private constructor(canvas: HTMLCanvasElement, gl: GL) {
    this.canvas = canvas;
    this.gl = gl;
    this.program = link(gl);
    const buffer = gl.createBuffer();
    if (!buffer) throw new Error("WebGL could not create a buffer");
    this.buffer = buffer;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, QUAD, gl.STATIC_DRAW);
    this.attrib = gl.getAttribLocation(this.program, "p");
    const at = (name: string) => gl.getUniformLocation(this.program, name);
    this.uniforms = {
      from: at("from"),
      to: at("to"),
      t: at("t"),
      dir: at("dir"),
      effect: at("effect"),
      aspect: at("aspect"),
    };
  }

  /** One texture per figure, in screen order. Replaces any earlier set. */
  setImages(images: HTMLImageElement[]): void {
    const gl = this.gl;
    this.deleteTextures();
    this.textures = images.map((image) => {
      const texture = gl.createTexture();
      if (!texture) throw new Error("WebGL could not create a texture");
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      return texture;
    });
  }

  /** Match the drawing buffer to the canvas's CSS size (device pixel ratio capped at 2). */
  resize(): void {
    const dpr = Math.min(typeof window === "undefined" ? 1 : window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(this.canvas.clientWidth * dpr));
    const height = Math.max(1, Math.round(this.canvas.clientHeight * dpr));
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }
    this.gl.viewport(0, 0, this.gl.drawingBufferWidth, this.gl.drawingBufferHeight);
  }

  /** Draw figure `from` morphing into figure `to` at progress t (0..1). */
  draw(from: number, to: number, t: number, dir: 1 | -1, effect: Effect): void {
    const gl = this.gl;
    const a = this.textures[from];
    const b = this.textures[to];
    if (!a || !b) {
      gl.clearColor(1, 1, 1, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return;
    }
    gl.useProgram(this.program);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, a);
    gl.uniform1i(this.uniforms.from, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, b);
    gl.uniform1i(this.uniforms.to, 1);
    gl.uniform1f(this.uniforms.t, t);
    gl.uniform1f(this.uniforms.dir, dir);
    gl.uniform1i(this.uniforms.effect, effect);
    gl.uniform1f(this.uniforms.aspect, gl.drawingBufferWidth / gl.drawingBufferHeight);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.enableVertexAttribArray(this.attrib);
    gl.vertexAttribPointer(this.attrib, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  /** Free the GL objects. The context itself stays usable for a new renderer. */
  dispose(): void {
    this.deleteTextures();
    this.gl.deleteBuffer(this.buffer);
    this.gl.deleteProgram(this.program);
  }

  private deleteTextures(): void {
    for (const texture of this.textures) this.gl.deleteTexture(texture);
    this.textures = [];
  }
}
