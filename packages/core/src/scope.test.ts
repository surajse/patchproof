import { describe, expect, it } from "vitest";
import {
  isSafeRelativePath,
  parseGitDiffNameOnly,
  resolveScopedFiles,
} from "./scope.js";

describe("scope resolver", () => {
  it("accepts normal relative paths and rejects traversal/absolute paths", () => {
    expect(isSafeRelativePath("src/index.ts")).toBe(true);
    expect(isSafeRelativePath("src\\nested\\file.ts")).toBe(true);
    expect(isSafeRelativePath("../secret.ts")).toBe(false);
    expect(isSafeRelativePath("src/../../etc/passwd")).toBe(false);
    expect(isSafeRelativePath("/etc/passwd")).toBe(false);
    expect(isSafeRelativePath("C:\\Windows\\system32\\cmd.exe")).toBe(false);
  });

  it("parses and deduplicates git diff --name-only output", () => {
    const parsed = parseGitDiffNameOnly(
      "src/a.ts\r\n\nsrc\\b.ts\nsrc/a.ts\nREADME.md\n",
    );
    expect(parsed).toEqual(["src/a.ts", "src/b.ts", "README.md"]);
  });

  it("separates analyzed TypeScript files from excluded and unsafe paths", () => {
    const result = resolveScopedFiles([
      "src/calc.ts",
      "../escape.ts",
      "src/types.generated.ts",
      "dist/index.ts",
      "README.md",
    ]);

    expect(result.filesAnalyzed).toEqual(["src/calc.ts"]);
    expect(result.filesExcluded).toEqual([
      { path: "../escape.ts", reason: "unsafe-path" },
      { path: "src/types.generated.ts", reason: "excluded-by-pattern" },
      { path: "dist/index.ts", reason: "excluded-by-pattern" },
      { path: "README.md", reason: "unsupported-extension" },
    ]);
  });
});
