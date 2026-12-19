import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["examples/minimal-ts/src/**/*.test.ts"],
  },
});
