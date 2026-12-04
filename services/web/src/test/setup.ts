import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom has no WebGL. Without this stub it logs "not implemented" for every canvas;
// with it, the app takes its cross-fade path in tests.
Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
  configurable: true,
  writable: true,
  value: () => null,
});

afterEach(() => {
  cleanup();
  // The presentation records the current screen in the hash; start every test without one.
  window.history.replaceState(null, "", window.location.pathname);
});
