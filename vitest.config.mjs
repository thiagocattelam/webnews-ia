import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["**/*.test.{js,mjs,jsx}"],
    exclude: ["node_modules/**", ".next/**"],
    globalSetup: ["tests/orquestrador.js"],
    testTimeout: 60_000,
    passWithNoTests: true,
    expect: { requireAssertions: true },
  },
});
