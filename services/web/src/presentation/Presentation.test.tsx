import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Presentation } from "./Presentation";

const pass = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

// fireEvent, not userEvent: user-event waits on real timers, which these tests fake.
const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const key = (k: string) => fireEvent.keyDown(window, { key: k });

describe("Presentation", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows Next and no Previous on the first screen", () => {
    render(<Presentation />);
    expect(screen.getByRole("heading", { level: 1, name: "From Sticks to Memory Sticks" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toBeEnabled();
    expect(screen.queryByRole("button", { name: "Previous" })).not.toBeInTheDocument();
  });

  it("moves to the next screen when Next is pressed", () => {
    render(<Presentation />);
    press("Next");
    pass(2500);
    expect(screen.getByRole("heading", { level: 2, name: "Five steps, one move" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous" })).toBeInTheDocument();
  });

  it("ignores Next and arrow keys while busy with a move", () => {
    render(<Presentation />);
    press("Next");
    pass(100);
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
    key("ArrowRight");
    pass(2500);
    expect(screen.getByRole("heading", { name: "Five steps, one move" })).toBeInTheDocument();
  });

  it("goes back to the previous screen with ArrowLeft", () => {
    render(<Presentation />);
    key("ArrowRight");
    pass(2500);
    expect(screen.getByRole("heading", { name: "Five steps, one move" })).toBeInTheDocument();
    key("ArrowLeft");
    pass(2500);
    expect(screen.getByRole("heading", { level: 1, name: "From Sticks to Memory Sticks" })).toBeInTheDocument();
  });

  it("shows Previous and Back to start but no Next on the last screen", () => {
    render(<Presentation />);
    for (let i = 0; i < 7; i++) {
      press("Next");
      pass(2500);
    }
    expect(screen.getByRole("heading", { name: "Same three parts. Less handed to us." })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Next" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous" })).toBeInTheDocument();
    press("Back to start");
    pass(2500);
    expect(screen.getByRole("heading", { level: 1, name: "From Sticks to Memory Sticks" })).toBeInTheDocument();
  });

  it("fades the text out during a move and cross-fades the figures without WebGL", () => {
    render(<Presentation />);
    press("Next");
    pass(100);
    expect(document.querySelector(".text")).toHaveClass("is-hidden");
    expect(document.querySelectorAll(".stage__img")).toHaveLength(2);
    pass(2500);
    expect(document.querySelector(".text")).not.toHaveClass("is-hidden");
    expect(document.querySelectorAll(".stage__img")).toHaveLength(1);
  });
});
