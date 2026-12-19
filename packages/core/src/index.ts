export const PATCHPROOF_VERSION = "0.1.0";

export {
  REPORT_SCHEMA_VERSION,
  MutantStatusSchema,
  MutantResultSchema,
  BaselineTestResultSchema,
  MutationSummarySchema,
  PatchProofReportSchema,
} from "./report-schema.js";

export type {
  MutantStatus,
  MutantResult,
  BaselineTestResult,
  MutationSummary,
  PatchProofReport,
} from "./report-schema.js";

export {
  ReportFormatSchema,
  PatchProofConfigSchema,
} from "./config-schema.js";

export type { ReportFormat, PatchProofConfig } from "./config-schema.js";

export {
  normalizeRepoPath,
  isSafeRelativePath,
  parseGitDiffNameOnly,
  resolveScopedFiles,
} from "./scope.js";

export type { ExcludedFile, ScopeResolution } from "./scope.js";

export {
  EXIT_CODES,
  normalizeBaselineResult,
  resolveExitCode,
} from "./exit-codes.js";

export type { ExitCode } from "./exit-codes.js";

export {
  mapStrykerStatus,
  summarizeMutants,
  normalizeStrykerReport,
} from "./stryker-normalizer.js";

export type {
  StrykerMutant,
  StrykerFileResult,
  StrykerJsonReport,
} from "./stryker-normalizer.js";

export { redactSecrets, sanitizeReportNote } from "./security.js";
