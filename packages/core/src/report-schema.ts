import { z } from "zod";

export const REPORT_SCHEMA_VERSION = "1.0.0" as const;

export const MutantStatusSchema = z.enum([
  "killed",
  "survived",
  "timeout",
  "noCoverage",
  "runtimeError",
  "compileError",
  "ignored",
  "pending",
]);

export type MutantStatus = z.infer<typeof MutantStatusSchema>;

export const MutantResultSchema = z.object({
  id: z.string().min(1),
  filePath: z.string().min(1),
  mutatorName: z.string().min(1),
  status: MutantStatusSchema,
  line: z.number().int().positive(),
  column: z.number().int().positive().optional(),
  replacement: z.string().optional(),
  killedBy: z.array(z.string()).default([]),
  note: z.string().optional(),
});

export type MutantResult = z.infer<typeof MutantResultSchema>;

export const BaselineTestResultSchema = z.object({
  status: z.enum(["passed", "failed", "skipped", "error"]),
  runner: z.string().min(1),
  durationMs: z.number().nonnegative(),
  exitCode: z.number().int(),
  summary: z.string().optional(),
});

export type BaselineTestResult = z.infer<typeof BaselineTestResultSchema>;

export const MutationSummarySchema = z.object({
  totalGenerated: z.number().int().nonnegative(),
  evaluatedDenominator: z.number().int().nonnegative(),
  killed: z.number().int().nonnegative(),
  survived: z.number().int().nonnegative(),
  timeout: z.number().int().nonnegative(),
  noCoverage: z.number().int().nonnegative(),
  runtimeError: z.number().int().nonnegative(),
  compileError: z.number().int().nonnegative(),
  ignored: z.number().int().nonnegative(),
  pending: z.number().int().nonnegative(),
  inconclusive: z.number().int().nonnegative(),
  /** Mutation score over evaluatedDenominator, or null if denominator is 0. */
  mutationScorePercent: z.number().min(0).max(100).nullable(),
});

export type MutationSummary = z.infer<typeof MutationSummarySchema>;

export const PatchProofReportSchema = z.object({
  schemaVersion: z.literal(REPORT_SCHEMA_VERSION),
  generatedAt: z.string().datetime(),
  toolVersion: z.string().min(1),
  scope: z.object({
    baseRef: z.string().min(1).optional(),
    headRef: z.string().min(1).optional(),
    filesAnalyzed: z.array(z.string().min(1)),
    filesExcluded: z.array(
      z.object({
        path: z.string().min(1),
        reason: z.string().min(1),
      }),
    ),
  }),
  baseline: BaselineTestResultSchema,
  summary: MutationSummarySchema,
  mutants: z.array(MutantResultSchema),
  warnings: z.array(z.string()).default([]),
  disclaimer: z
    .string()
    .min(1)
    .default(
      "Selected mutation outcomes only. Mutation score does not prove software is bug-free.",
    ),
});

export type PatchProofReport = z.infer<typeof PatchProofReportSchema>;
