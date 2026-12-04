import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { screens } from "../content/screens";
import { TriadCard } from "./TriadCard";

describe("TriadCard", () => {
  it("shows the three parts of a step in order", () => {
    render(<TriadCard triad={screens[2].triad!} />);
    const terms = screen.getAllByRole("term").map((t) => t.textContent);
    const values = screen.getAllByRole("definition").map((d) => d.textContent);
    expect(terms).toEqual(["Constraint", "Curve", "Tangent"]);
    expect(values).toEqual(["The pin.", "The marks on the paper.", "The stick itself."]);
  });
});
