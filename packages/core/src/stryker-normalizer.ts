import type {
  MutantResult,
  MutantStatus,
  MutationSummary,
} from "./report-schema.js";
import { normalizeRepoPath } from "./scope.js";

export interface StrykerMutant {
  id: string;
  mutatorName: string;
  status: string;
  replacement?: string;
  location: {
    start: { line: number; column?: number };
  };
  killedBy?: string[];
  statusReason?: string;
}

export interface StrykerFileResult {
  mutants: StrykerMutant[];
}

export interface StrykerJsonReport {
  files: Record<string, StrykerFileResult>;
}

const STATUS_MAP: Record<string, MutantStatus> = {
  Killed: "killed",
  Survived: "survived",
  Timeout: "timeout",
  NoCoverage: "noCoverage",
  RuntimeError: "runtimeError",
  CompileError: "compileError",
  Ignored: "ignored",
  Pending: "pending",
};

export function mapStrykerStatus(status: string): MutantStatus {
  return STATUS_MAP[status] ?? "pending";
}

export function summarizeMutants(mutants: MutantResult[]): MutationSummary {
  let killed = 0;
  let survived = 0;
  let timeout = 0;
  let noCoverage = 0;
  let runtimeError = 0;
  let compileError = 0;
  let ignored = 0;
  let pending = 0;

  for (const mutant of mutants) {
    switch (mutant.status) {
      case "killed":
        killed += 1;
        break;
      case "survived":
        survived += 1;
        break;
      case "timeout":
        timeout += 1;
        break;
      case "noCoverage":
        noCoverage += 1;
        break;
      case "runtimeError":
        runtimeError += 1;
        break;
      case "compileError":
        compileError += 1;
        break;
      case "ignored":
        ignored += 1;
        break;
      case "pending":
        pending += 1;
        break;
    }
  }

  const evaluatedDenominator = killed + survived + timeout + noCoverage;
  const inconclusive = runtimeError + compileError + pending;
  const mutationScorePercent =
    evaluatedDenominator === 0
      ? null
      : Math.round(((killed + timeout) / evaluatedDenominator) * 10000) / 100;

  return {
    totalGenerated: mutants.length,
    evaluatedDenominator,
    killed,
    survived,
    timeout,
    noCoverage,
    runtimeError,
    compileError,
    ignored,
    pending,
    inconclusive,
    mutationScorePercent,
  };
}

export function normalizeStrykerReport(report: StrykerJsonReport): {
  mutants: MutantResult[];
  summary: MutationSummary;
} {
  const mutants: MutantResult[] = [];

  for (const [filePath, fileResult] of Object.entries(report.files)) {
    const normalizedPath = normalizeRepoPath(filePath);
    for (const raw of fileResult.mutants) {
      mutants.push({
        id: raw.id,
        filePath: normalizedPath,
        mutatorName: raw.mutatorName,
        status: mapStrykerStatus(raw.status),
        line: Math.max(1, raw.location.start.line),
        column:
          raw.location.start.column && raw.location.start.column > 0
            ? raw.location.start.column
            : undefined,
        replacement: raw.replacement,
        killedBy: raw.killedBy ?? [],
        note: raw.statusReason,
      });
    }
  }

  return {
    mutants,
    summary: summarizeMutants(mutants),
  };
}
