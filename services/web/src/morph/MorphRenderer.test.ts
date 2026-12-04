import { describe, expect, it, vi } from "vitest";
import { MorphRenderer } from "./MorphRenderer";

/** A WebGL 1 context that records the calls the renderer makes. */
function fakeGl() {
  const calls: { name: string; args: unknown[] }[] = [];
  const record =
    (name: string, result?: unknown) =>
    (...args: unknown[]) => {
      calls.push({ name, args });
      return result;
    };
  const gl = {
    VERTEX_SHADER: 0x8b31,
    FRAGMENT_SHADER: 0x8b30,
    COMPILE_STATUS: 0x8b81,
    LINK_STATUS: 0x8b82,
    ARRAY_BUFFER: 0x8892,
    STATIC_DRAW: 0x88e4,
    TEXTURE_2D: 0x0de1,
    TEXTURE0: 0x84c0,
    TEXTURE1: 0x84c1,
    TEXTURE_WRAP_S: 0x2802,
    TEXTURE_WRAP_T: 0x2803,
    TEXTURE_MIN_FILTER: 0x2801,
    TEXTURE_MAG_FILTER: 0x2800,
    CLAMP_TO_EDGE: 0x812f,
    LINEAR: 0x2601,
    RGBA: 0x1908,
    UNSIGNED_BYTE: 0x1401,
    FLOAT: 0x1406,
    TRIANGLE_STRIP: 0x0005,
    COLOR_BUFFER_BIT: 0x4000,
    drawingBufferWidth: 1600,
    drawingBufferHeight: 1000,
    createShader: record("createShader", {}),
    shaderSource: record("shaderSource"),
    compileShader: record("compileShader"),
    getShaderParameter: record("getShaderParameter", true),
    getShaderInfoLog: record("getShaderInfoLog", ""),
    deleteShader: record("deleteShader"),
    createProgram: record("createProgram", {}),
    attachShader: record("attachShader"),
    linkProgram: record("linkProgram"),
    getProgramParameter: record("getProgramParameter", true),
    getProgramInfoLog: record("getProgramInfoLog", ""),
    deleteProgram: record("deleteProgram"),
    createBuffer: record("createBuffer", {}),
    bindBuffer: record("bindBuffer"),
    bufferData: record("bufferData"),
    deleteBuffer: record("deleteBuffer"),
    getAttribLocation: record("getAttribLocation", 0),
    getUniformLocation: (_program: unknown, name: string) => ({ name }),
    createTexture: record("createTexture", {}),
    bindTexture: record("bindTexture"),
    texParameteri: record("texParameteri"),
    texImage2D: record("texImage2D"),
    deleteTexture: record("deleteTexture"),
    pixelStorei: record("pixelStorei"),
    viewport: record("viewport"),
    useProgram: record("useProgram"),
    activeTexture: record("activeTexture"),
    uniform1i: record("uniform1i"),
    uniform1f: record("uniform1f"),
    enableVertexAttribArray: record("enableVertexAttribArray"),
    vertexAttribPointer: record("vertexAttribPointer"),
    drawArrays: record("drawArrays"),
    clearColor: record("clearColor"),
    clear: record("clear"),
  };
  return { gl, calls };
}

function canvasWith(context: unknown): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  vi.spyOn(canvas, "getContext").mockReturnValue(context as RenderingContext);
  return canvas;
}

const uniform = (calls: { name: string; args: unknown[] }[], fn: string, name: string) =>
  calls.filter((c) => c.name === fn && (c.args[0] as { name: string }).name === name).map((c) => c.args[1]);

describe("MorphRenderer", () => {
  it("feeds the shaders their textures and uniforms", () => {
    const { gl, calls } = fakeGl();
    const renderer = MorphRenderer.create(canvasWith(gl));
    expect(renderer).not.toBeNull();
    renderer!.setImages([new Image(), new Image()]);
    renderer!.draw(0, 1, 0.25, -1, 2);

    expect(uniform(calls, "uniform1i", "from")).toEqual([0]);
    expect(uniform(calls, "uniform1i", "to")).toEqual([1]);
    expect(uniform(calls, "uniform1i", "effect")).toEqual([2]);
    expect(uniform(calls, "uniform1f", "t")).toEqual([0.25]);
    expect(uniform(calls, "uniform1f", "dir")).toEqual([-1]);
    expect(uniform(calls, "uniform1f", "aspect")).toEqual([1.6]);
    expect(calls.filter((c) => c.name === "drawArrays").map((c) => c.args)).toEqual([[gl.TRIANGLE_STRIP, 0, 4]]);
  });

  it("sets up non-power-of-two textures without flipping them", () => {
    const { gl, calls } = fakeGl();
    const renderer = MorphRenderer.create(canvasWith(gl))!;
    renderer.setImages([new Image()]);
    const params = calls.filter((c) => c.name === "texParameteri").map((c) => [c.args[1], c.args[2]]);
    expect(params).toEqual([
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    ]);
    expect(calls.some((c) => c.name === "pixelStorei")).toBe(false);
  });

  it("returns null when WebGL is unavailable", () => {
    expect(MorphRenderer.create(canvasWith(null))).toBeNull();
  });

  it("returns null when the shaders do not compile", () => {
    const { gl } = fakeGl();
    gl.getShaderParameter = () => false;
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(MorphRenderer.create(canvasWith(gl))).toBeNull();
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
});
