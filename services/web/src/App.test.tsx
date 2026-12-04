import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("shows the presentation title", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: "From Sticks to Memory Sticks" })).toBeInTheDocument();
  });
});
