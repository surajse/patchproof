import { z } from "zod";

export const ReportFormatSchema = z.enum(["console", "markdown", "json"]);
export type ReportFormat = z.infer<typeof ReportFormatSchema>;

export const PatchProofConfigSchema = z.object({
  version: z.literal(1),
  scope: z
    .object({
      include: z.array(z.string().min(1)).default(["src/**/*.ts"]),
      exclude: z
        .array(z.string().min(1))
        .default(["**/*.generated.ts", "**/dist/**", "**/node_modules/**"]),
    })
    .default({
      include: ["src/**/*.ts"],
      exclude: ["**/*.generated.ts", "**/dist/**", "**/node_modules/**"],
    }),
  execution: z.object({
    testCommand: z.string().min(1),
    timeoutSeconds: z.number().int().positive().max(3600).default(300),
  }),
  mutation: z
    .object({
      engine: z.literal("stryker-js").default("stryker-js"),
      maxMutants: z.number().int().positive().max(1000).default(40),
      timeoutSeconds: z.number().int().positive().max(3600).default(240),
      changedFilesOnly: z.boolean().default(true),
    })
    .default({
      engine: "stryker-js",
      maxMutants: 40,
      timeoutSeconds: 240,
      changedFilesOnly: true,
    }),
  ai: z
    .object({
      enabled: z.boolean().default(false),
      provider: z.enum(["gemini", "none"]).default("gemini"),
      sendSourceOnlyAfterExplicitOptIn: z.boolean().default(true),
    })
    .default({
      enabled: false,
      provider: "gemini",
      sendSourceOnlyAfterExplicitOptIn: true,
    }),
  report: z
    .object({
      formats: z.array(ReportFormatSchema).min(1).default(["markdown", "json"]),
      status: z.enum(["advisory", "required"]).default("advisory"),
    })
    .default({
      formats: ["markdown", "json"],
      status: "advisory",
    }),
});

export type PatchProofConfig = z.infer<typeof PatchProofConfigSchema>;
