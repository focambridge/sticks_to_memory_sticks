import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProgressRail } from "./ProgressRail";

describe("ProgressRail", () => {
  it("marks the current screen out of all of them", () => {
    const { container } = render(<ProgressRail count={8} current={2} />);
    expect(screen.getByText("3 / 8")).toBeInTheDocument();
    expect(container.querySelectorAll(".rail__dot")).toHaveLength(8);
    const current = container.querySelectorAll('[aria-current="step"]');
    expect(current).toHaveLength(1);
    expect(current[0]).toHaveTextContent("Screen 3");
  });
});
