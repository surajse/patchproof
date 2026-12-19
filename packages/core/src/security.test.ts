import { describe, expect, it } from "vitest";
import { redactSecrets, sanitizeReportNote } from "./security.js";

describe("security utilities", () => {
  it("redacts common GitHub, Gemini, OpenAI, and Bearer token formats", () => {
    const sample = [
      "ghp_abcdefghijklmnopqrstuvwxyz1234",
      "github_pat_1234567890_abcdefghijklmnopqrstuvwxyz",
      "AIzaSyA123456789012345678901234567890123",
      "sk-1234567890abcdefghij1234",
      "Authorization: Bearer abcdefghijklmnopqrstuvwxyz123456",
    ].join(" | ");

    const redacted = redactSecrets(sample);
    expect(redacted).not.toContain("ghp_");
    expect(redacted).not.toContain("github_pat_");
    expect(redacted).not.toContain("AIza");
    expect(redacted).not.toContain("sk-");
    expect(redacted).not.toContain("abcdefghijklmnopqrstuvwxyz123456");
    expect(redacted).toContain("[REDACTED]");
  });

  it("leaves normal text unchanged and preserves undefined notes", () => {
    expect(redactSecrets("Baseline tests passed in 1.2s")).toBe(
      "Baseline tests passed in 1.2s",
    );
    expect(sanitizeReportNote(undefined)).toBeUndefined();
  });
});
