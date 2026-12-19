import { describe, expect, it } from "vitest";
import {
  PatchProofReportSchema,
  REPORT_SCHEMA_VERSION,
} from "./report-schema.js";

const validReportFixture = {
  schemaVersion: REPORT_SCHEMA_VERSION,
  generatedAt: "2026-12-20T00:00:00.000Z",
  toolVersion: "0.1.0",
  scope: {
    baseRef: "origin/main",
    headRef: "HEAD",
    filesAnalyzed: ["src/calc.ts"],
    filesExcluded: [{ path: "src/generated.ts", reason: "excluded-by-config" }],
  },
  baseline: {
    status: "passed",
    runner: "vitest",
    durationMs: 1200,
    exitCode: 0,
  },
  summary: {
    totalGenerated: 4,
    evaluatedDenominator: 3,
    killed: 2,
    survived: 1,
    timeout: 0,
    noCoverage: 0,
    runtimeError: 0,
    compileError: 0,
    ignored: 1,
    pending: 0,
    inconclusive: 0,
    mutationScorePercent: 66.67,
  },
  mutants: [
    {
      id: "m-1",
      filePath: "src/calc.ts",
      mutatorName: "ArithmeticOperator",
      status: "killed",
      line: 10,
      killedBy: ["adds two numbers"],
    },
    {
      id: "m-2",
      filePath: "src/calc.ts",
      mutatorName: "ConditionalExpression",
      status: "survived",
      line: 14,
      killedBy: [],
    },
  ],
  warnings: [],
};

describe("PatchProofReportSchema", () => {
  it("accepts a valid report fixture and supplies default disclaimer", () => {
    const parsed = PatchProofReportSchema.parse(validReportFixture);
    expect(parsed.schemaVersion).toBe("1.0.0");
    expect(parsed.summary.evaluatedDenominator).toBe(3);
    expect(parsed.disclaimer).toContain("does not prove software is bug-free");
  });

  it("rejects an unsupported schemaVersion", () => {
    const result = PatchProofReportSchema.safeParse({
      ...validReportFixture,
      schemaVersion: "2.0.0",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a mutationScorePercent outside 0..100", () => {
    const result = PatchProofReportSchema.safeParse({
      ...validReportFixture,
      summary: {
        ...validReportFixture.summary,
        mutationScorePercent: 120,
      },
    });
    expect(result.success).toBe(false);
  });

  it("allows null mutationScorePercent when evaluatedDenominator is 0", () => {
    const result = PatchProofReportSchema.safeParse({
      ...validReportFixture,
      summary: {
        ...validReportFixture.summary,
        totalGenerated: 0,
        evaluatedDenominator: 0,
        killed: 0,
        survived: 0,
        ignored: 0,
        mutationScorePercent: null,
      },
      mutants: [],
    });
    expect(result.success).toBe(true);
  });
});
