import { describe, expect, it } from "vitest";
import {
  mapStrykerStatus,
  normalizeStrykerReport,
  summarizeMutants,
} from "./stryker-normalizer.js";

describe("stryker normalizer", () => {
  it("maps known Stryker statuses and defaults unknown to pending", () => {
    expect(mapStrykerStatus("Killed")).toBe("killed");
    expect(mapStrykerStatus("NoCoverage")).toBe("noCoverage");
    expect(mapStrykerStatus("CompileError")).toBe("compileError");
    expect(mapStrykerStatus("UnknownStatus")).toBe("pending");
  });

  it("normalizes Stryker JSON report with explicit denominator and inconclusive counts", () => {
    const result = normalizeStrykerReport({
      files: {
        "src\\math.ts": {
          mutants: [
            {
              id: "1",
              mutatorName: "ArithmeticOperator",
              status: "Killed",
              location: { start: { line: 5, column: 10 } },
              killedBy: ["adds numbers"],
            },
            {
              id: "2",
              mutatorName: "ConditionalExpression",
              status: "Survived",
              location: { start: { line: 9 } },
            },
            {
              id: "3",
              mutatorName: "BlockStatement",
              status: "Timeout",
              location: { start: { line: 12 } },
            },
            {
              id: "4",
              mutatorName: "StringLiteral",
              status: "Ignored",
              location: { start: { line: 14 } },
            },
            {
              id: "5",
              mutatorName: "BooleanLiteral",
              status: "RuntimeError",
              location: { start: { line: 18 } },
              statusReason: "crash",
            },
          ],
        },
      },
    });

    expect(result.mutants[0]?.filePath).toBe("src/math.ts");
    expect(result.summary.totalGenerated).toBe(5);
    expect(result.summary.evaluatedDenominator).toBe(3);
    expect(result.summary.inconclusive).toBe(1);
    expect(result.summary.ignored).toBe(1);
    expect(result.summary.mutationScorePercent).toBe(66.67);
  });

  it("returns null mutationScorePercent when evaluatedDenominator is 0", () => {
    const summary = summarizeMutants([]);
    expect(summary.evaluatedDenominator).toBe(0);
    expect(summary.mutationScorePercent).toBeNull();
  });
});
