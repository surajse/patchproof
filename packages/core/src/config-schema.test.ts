import { describe, expect, it } from "vitest";
import { PatchProofConfigSchema } from "./config-schema.js";

describe("PatchProofConfigSchema", () => {
  it("parses a minimal valid config and applies safe defaults", () => {
    const parsed = PatchProofConfigSchema.parse({
      version: 1,
      execution: {
        testCommand: "pnpm test --run",
      },
    });

    expect(parsed.mutation.engine).toBe("stryker-js");
    expect(parsed.mutation.maxMutants).toBe(40);
    expect(parsed.mutation.changedFilesOnly).toBe(true);
    expect(parsed.ai.enabled).toBe(false);
    expect(parsed.ai.sendSourceOnlyAfterExplicitOptIn).toBe(true);
    expect(parsed.report.status).toBe("advisory");
  });

  it("rejects unsupported config versions", () => {
    const result = PatchProofConfigSchema.safeParse({
      version: 2,
      execution: { testCommand: "pnpm test" },
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty testCommand or non-positive maxMutants", () => {
    const emptyCmd = PatchProofConfigSchema.safeParse({
      version: 1,
      execution: { testCommand: "" },
    });
    expect(emptyCmd.success).toBe(false);

    const badMutants = PatchProofConfigSchema.safeParse({
      version: 1,
      execution: { testCommand: "pnpm test" },
      mutation: { maxMutants: 0 },
    });
    expect(badMutants.success).toBe(false);
  });
});
