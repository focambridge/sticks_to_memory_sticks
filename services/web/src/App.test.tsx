import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("opens on the first screen of the presentation", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: "From Sticks to Memory Sticks" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toBeInTheDocument();
  });
});
