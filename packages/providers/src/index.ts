import { z } from "zod";
import { isSafeRelativePath, type MutantResult } from "@patchproof/core";

export const SuggestedTestPatchSchema = z.object({
  targetFilePath: z.string().min(1).refine(isSafeRelativePath, {
    message: "targetFilePath must be a safe relative repository path",
  }),
  testName: z.string().min(1),
  rationale: z.string().min(1),
  code: z.string().min(1),
});

export type SuggestedTestPatch = z.infer<typeof SuggestedTestPatchSchema>;

export const SuggestionResponseSchema = z.object({
  promptVersion: z.string().min(1),
  provider: z.string().min(1),
  model: z.string().min(1),
  suggestions: z.array(SuggestedTestPatchSchema),
  warnings: z.array(z.string()).default([]),
});

export type SuggestionResponse = z.infer<typeof SuggestionResponseSchema>;

export interface SuggestionRequest {
  promptVersion: string;
  survivingMutants: MutantResult[];
  explicitOptIn: boolean;
}

export interface TestSuggestionProvider {
  readonly name: string;
  suggestTests(request: SuggestionRequest): Promise<SuggestionResponse>;
}

/**
 * Safe default provider that never sends source code to external models.
 */
export class DisabledSuggestionProvider implements TestSuggestionProvider {
  readonly name = "none";

  async suggestTests(request: SuggestionRequest): Promise<SuggestionResponse> {
    return {
      promptVersion: request.promptVersion,
      provider: this.name,
      model: "none",
      suggestions: [],
      warnings: ["AI test suggestions are disabled (no external calls made)."],
    };
  }
}

export function assertExplicitOptIn(request: SuggestionRequest): void {
  if (!request.explicitOptIn) {
    throw new Error(
      "Refusing to send repository context to an external AI provider without explicit opt-in.",
    );
  }
}
