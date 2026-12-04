import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// base "./" keeps every asset link relative, so dist/ works from any folder or bucket.
export default defineConfig({
  base: "./",
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
