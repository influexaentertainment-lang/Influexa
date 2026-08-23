import path from "node:path";
import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vitest/config";

// Unit-test config for this app: frontend React components and logic, run
// in jsdom via Testing Library. API route handlers under api/ are plain
// Node functions — test them the same way if/when tests are added for them.
//
// Keep tests hermetic: use mocks instead of a real database, network calls,
// or environment-dependent behavior.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    passWithNoTests: true,
    // Restore Vitest mocks before each test to reduce state leakage.
    restoreMocks: true,
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/vitest.setup.ts"],
  },
});
