import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { fragmentSource, vertexSource } from "./shaders";

const reference = (name: string) => readFileSync(resolve(process.cwd(), "reference", name), "utf8");

describe("shaders", () => {
  it("uses the reference shaders byte for byte", () => {
    expect(vertexSource).toBe(reference("twist-morph.vert"));
    expect(fragmentSource).toBe(reference("twist-morph.frag"));
    expect(fragmentSource).toContain("uniform int effect;");
  });
});
