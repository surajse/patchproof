import { describe, expect, it } from "vitest";
import {
  EXIT_CODES,
  normalizeBaselineResult,
  resolveExitCode,
} from "./exit-codes.js";

describe("exit codes and baseline normalization", () => {
  it("normalizes passing, failing, and timed-out baseline runs", () => {
    expect(
      normalizeBaselineResult({
        runner: "vitest",
        exitCode: 0,
        durationMs: 500,
      }).status,
    ).toBe("passed");

    expect(
      normalizeBaselineResult({
        runner: "vitest",
        exitCode: 1,
        durationMs: 800,
      }).status,
    ).toBe("failed");

    const timedOut = normalizeBaselineResult({
      runner: "vitest",
      exitCode: 124,
      durationMs: 300000,
      timedOut: true,
    });
    expect(timedOut.status).toBe("error");
    expect(timedOut.summary).toContain("timed out");
  });

  it("maps outcomes to stable exit codes", () => {
    expect(resolveExitCode({ baselineStatus: "passed" })).toBe(
      EXIT_CODES.SUCCESS,
    );
    expect(resolveExitCode({ baselineStatus: "failed" })).toBe(
      EXIT_CODES.BASELINE_FAILED,
    );
    expect(
      resolveExitCode({ baselineStatus: "passed", mutationFailed: true }),
    ).toBe(EXIT_CODES.MUTATION_ERROR);
    expect(
      resolveExitCode({ baselineStatus: "passed", policyFailed: true }),
    ).toBe(EXIT_CODES.POLICY_THRESHOLD_FAILED);
  });
});
