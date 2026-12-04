import { describe, expect, it } from "vitest";
import { MORPH_MS, moveDirection, moveEffect, progressAt } from "./transition";

describe("transition helpers", () => {
  it("turns elapsed time into clamped linear progress", () => {
    expect(MORPH_MS).toBe(1600);
    expect(progressAt(-50)).toBe(0);
    expect(progressAt(800)).toBe(0.5);
    expect(progressAt(2000)).toBe(1);
    expect(progressAt(300, 600)).toBe(0.5);
  });

  it("gives the direction of a move", () => {
    expect(moveDirection(2, 3)).toBe(1);
    expect(moveDirection(3, 2)).toBe(-1);
  });

  it("uses the later screen's effect in both directions", () => {
    expect(moveEffect([0, 2, 1], 2, 1)).toBe(1);
    expect(moveEffect([0, 2, 1], 1, 2)).toBe(1);
    expect(moveEffect([0, 2, 1], 0, 1)).toBe(2);
  });
});
