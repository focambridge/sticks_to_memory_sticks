import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { screens } from "../content/screens";
import { MorphRenderer } from "../morph/MorphRenderer";
import { screenFromHash } from "./hash";
import { Presentation } from "./Presentation";

const pass = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });
const setHash = (hash: string) => window.history.replaceState(null, "", `${window.location.pathname}${hash}`);

describe("accessibility and links", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    setHash("");
    Reflect.deleteProperty(window, "matchMedia");
  });

  it("reads the screen from the hash helper", () => {
    expect(screenFromHash("#3", 8)).toBe(2);
    expect(screenFromHash("#9", 8)).toBe(0);
    expect(screenFromHash("", 8)).toBe(0);
    expect(screenFromHash("#0", 8)).toBe(0);
    expect(screenFromHash("#two", 8)).toBe(0);
  });

  it("opens from hash #4 on the fourth screen", () => {
    setHash("#4");
    render(<Presentation />);
    expect(screen.getByRole("heading", { name: "Write the shape as a rule" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous" })).toBeInTheDocument();
  });

  it("announces the new screen, writes the hash and focuses the heading", () => {
    setHash("#3");
    render(<Presentation />);
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    pass(2500);
    const heading = screen.getByRole("heading", { name: "Write the shape as a rule" });
    expect(screen.getByText("Screen 4 of 8: Write the shape as a rule")).toHaveAttribute("aria-live", "polite");
    expect(window.location.hash).toBe("#4");
    expect(document.activeElement).toBe(heading);
  });

  it("uses the cross-fade when the viewer prefers reduced motion", () => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() }),
    });
    const create = vi.spyOn(MorphRenderer, "create");
    const { container } = render(<Presentation />);
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    pass(100);
    expect(create).not.toHaveBeenCalled();
    expect(container.querySelector("canvas")).toBeNull();
    expect(container.querySelectorAll("img.stage__img")).toHaveLength(2);
  });

  it("labels the morph canvas with the figure's alt text", () => {
    const fake = { setImages: vi.fn(), resize: vi.fn(), draw: vi.fn(), dispose: vi.fn() };
    vi.spyOn(MorphRenderer, "create").mockReturnValue(fake as unknown as MorphRenderer);
    render(<Presentation />);
    const canvas = screen.getByRole("img", { name: screens[0].alt });
    expect(canvas.tagName).toBe("CANVAS");
  });
});
