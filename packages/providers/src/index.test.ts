import { describe, expect, it } from "vitest";
import {
  assertExplicitOptIn,
  DisabledSuggestionProvider,
  SuggestedTestPatchSchema,
} from "./index.js";

describe("@patchproof/providers", () => {
  it("rejects unsafe targetFilePath traversal in model output", () => {
    const result = SuggestedTestPatchSchema.safeParse({
      targetFilePath: "../outside.test.ts",
      testName: "evil test",
      rationale: "traversal attempt",
      code: "it('x', () => {})",
    });
    expect(result.success).toBe(false);
  });

  it("accepts a valid relative test file suggestion", () => {
    const result = SuggestedTestPatchSchema.safeParse({
      targetFilePath: "src/calc.test.ts",
      testName: "catches boundary case",
      rationale: "Kills surviving mutant at line 14",
      code: "it('catches boundary case', () => { expect(1).toBe(1); });",
    });
    expect(result.success).toBe(true);
  });

  it("enforces explicit opt-in before external provider calls", () => {
    expect(() =>
      assertExplicitOptIn({
        promptVersion: "v1",
        survivingMutants: [],
        explicitOptIn: false,
      }),
    ).toThrow(/explicit opt-in/i);
  });

  it("returns empty suggestions with warning from DisabledSuggestionProvider", async () => {
    const provider = new DisabledSuggestionProvider();
    const response = await provider.suggestTests({
      promptVersion: "v1",
      survivingMutants: [],
      explicitOptIn: false,
    });
    expect(response.suggestions).toEqual([]);
    expect(response.warnings[0]).toContain("disabled");
  });
});
