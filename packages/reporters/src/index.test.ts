import { describe, expect, it } from "vitest";
import type { PatchProofReport } from "@patchproof/core";
import {
  formatConsoleReport,
  formatJsonReport,
  formatMarkdownReport,
} from "./index.js";

const sampleReport: PatchProofReport = {
  schemaVersion: "1.0.0",
  generatedAt: "2026-12-20T00:00:00.000Z",
  toolVersion: "0.1.0",
  scope: {
    baseRef: "origin/main",
    headRef: "HEAD",
    filesAnalyzed: ["src/calc.ts"],
    filesExcluded: [{ path: "src/gen.ts", reason: "excluded-by-pattern" }],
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
      id: "m-2",
      filePath: "src/calc.ts",
      mutatorName: "ConditionalExpression",
      status: "survived",
      line: 14,
      killedBy: [],
    },
  ],
  warnings: [],
  disclaimer:
    "Selected mutation outcomes only. Mutation score does not prove software is bug-free.",
};

describe("reporters", () => {
  it("formats valid JSON report", () => {
    const json = formatJsonReport(sampleReport);
    expect(JSON.parse(json)).toEqual(sampleReport);
  });

  it("formats console report with denominator, inconclusive, and disclaimer", () => {
    const out = formatConsoleReport(sampleReport);
    expect(out).toContain("66.67%");
    expect(out).toContain("evaluated 3 / generated 4");
    expect(out).toContain("Inconclusive: 0");
    expect(out).toContain("Excluded files: 1");
    expect(out).toContain("does not prove software is bug-free");
  });

  it("formats Markdown report with surviving mutants and excluded files", () => {
    const md = formatMarkdownReport(sampleReport);
    expect(md).toContain("## PatchProof Report");
    expect(md).toContain("`src/gen.ts` (excluded-by-pattern)");
    expect(md).toContain("`src/calc.ts:14` — ConditionalExpression");
    expect(md).toContain("does not prove software is bug-free");
  });
});
