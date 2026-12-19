import type { BaselineTestResult } from "./report-schema.js";

/**
 * Stable PatchProof CLI exit codes.
 */
export const EXIT_CODES = {
  SUCCESS: 0,
  BASELINE_FAILED: 1,
  CONFIG_OR_USAGE_ERROR: 2,
  MUTATION_ERROR: 3,
  POLICY_THRESHOLD_FAILED: 4,
} as const;

export type ExitCode = (typeof EXIT_CODES)[keyof typeof EXIT_CODES];

export function normalizeBaselineResult(input: {
  runner: string;
  exitCode: number;
  durationMs: number;
  timedOut?: boolean;
  summary?: string;
}): BaselineTestResult {
  if (input.timedOut) {
    return {
      status: "error",
      runner: input.runner,
      durationMs: Math.max(0, input.durationMs),
      exitCode: input.exitCode,
      summary: input.summary ?? "Baseline test execution timed out.",
    };
  }

  return {
    status: input.exitCode === 0 ? "passed" : "failed",
    runner: input.runner,
    durationMs: Math.max(0, input.durationMs),
    exitCode: input.exitCode,
    summary: input.summary,
  };
}

export function resolveExitCode(input: {
  baselineStatus: BaselineTestResult["status"];
  mutationFailed?: boolean;
  policyFailed?: boolean;
}): ExitCode {
  if (input.baselineStatus === "failed" || input.baselineStatus === "error") {
    return EXIT_CODES.BASELINE_FAILED;
  }
  if (input.mutationFailed) {
    return EXIT_CODES.MUTATION_ERROR;
  }
  if (input.policyFailed) {
    return EXIT_CODES.POLICY_THRESHOLD_FAILED;
  }
  return EXIT_CODES.SUCCESS;
}
