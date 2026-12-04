import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { figureUrl, screens } from "./screens";

describe("screens", () => {
  it("has the 8 screens in order", () => {
    expect(screens.map((s) => s.id)).toEqual([
      "intro",
      "overview",
      "machine",
      "quadratic",
      "cubic",
      "bayes",
      "learning",
      "throughline",
    ]);
  });

  it("keeps the exact text from reference/screens.md", () => {
    expect(screens[0].title).toBe("From Sticks to Memory Sticks");
    expect(screens[1].agenda).toHaveLength(5);
    expect(screens[1].agenda?.[3]).toEqual({ label: "Step 4", text: "Bayesian belief", example: "a coin that might be rigged" });
    expect(screens[3].formula).toBe("h(t) = −t² + 6t");
    expect(screens[5].triad?.tangent).toBe("Flat at the best guess, p = 0.8. Steep at a fair coin, p = 0.5.");
    expect(screens[2].triad).toEqual({
      constraint: "The pin.",
      curve: "The marks on the paper.",
      tangent: "The stick itself.",
    });
    expect(screens[7].ladder).toHaveLength(4);
    expect(screens[7].ladder?.[1]).toEqual({ label: "Steps 2–3", text: "Numbers we choose" });
  });

  it("points at figures that exist, with alt text and a valid effect", () => {
    for (const s of screens) {
      expect(existsSync(resolve(process.cwd(), "public/figures", s.image)), s.image).toBe(true);
      expect(s.alt.split(/\s+/).length, s.id).toBeGreaterThanOrEqual(5);
      expect([0, 1, 2]).toContain(s.effect);
    }
    expect(screens[0].image).toBe("core-idea.png");
    expect(screens[7].image).toBe("core-idea.png");
  });

  it("keeps every screen short", () => {
    for (const s of screens) {
      expect(s.title.split(/\s+/).length, s.id).toBeLessThanOrEqual(8);
      expect(s.lead.split(/\s+/).length, s.id).toBeLessThanOrEqual(25);
    }
  });

  it("builds relative figure URLs", () => {
    expect(figureUrl("cubic.png")).toBe(`${import.meta.env.BASE_URL}figures/cubic.png`);
    expect(figureUrl("cubic.png").startsWith("http")).toBe(false);
  });
});
