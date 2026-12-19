import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { EXIT_CODES, PATCHPROOF_VERSION } from "@patchproof/core";
import { runCli } from "./bin.js";

function captureIo() {
  const out: string[] = [];
  const err: string[] = [];
  return {
    out,
    err,
    io: {
      stdout: (msg: string) => out.push(msg),
      stderr: (msg: string) => err.push(msg),
    },
  };
}

describe("CLI entrypoint", () => {
  it("prints version on --version", () => {
    const { out, io } = captureIo();
    expect(runCli(["--version"], io)).toBe(EXIT_CODES.SUCCESS);
    expect(out.join("\n")).toBe(PATCHPROOF_VERSION);
  });

  it("prints usage on --help", () => {
    const { out, io } = captureIo();
    expect(runCli(["--help"], io)).toBe(EXIT_CODES.SUCCESS);
    expect(out.join("\n")).toContain("patchproof doctor");
  });

  it("runs doctor check and reports Node.js and Git", () => {
    const { out, io } = captureIo();
    const code = runCli(["doctor"], io);
    expect(code).toBe(EXIT_CODES.SUCCESS);
    expect(out.join("\n")).toContain("[OK] node:");
    expect(out.join("\n")).toContain("[OK] git:");
  });

  it("formats a StrykerJS JSON report as console, markdown, and json", () => {
    const dir = mkdtempSync(join(tmpdir(), "patchproof-cli-"));
    const reportPath = join(dir, "stryker.json");
    writeFileSync(
      reportPath,
      JSON.stringify({
        files: {
          "src/pricing.ts": {
            mutants: [
              {
                id: "m1",
                mutatorName: "EqualityOperator",
                status: "Survived",
                location: { start: { line: 2 } },
              },
            ],
          },
        },
      }),
      "utf8",
    );

    try {
      const c = captureIo();
      expect(runCli(["report", "--input", reportPath], c.io)).toBe(
        EXIT_CODES.SUCCESS,
      );
      expect(c.out.join("\n")).toContain("Survived: 1");

      const md = captureIo();
      expect(
        runCli(["report", "--input", reportPath, "--format", "markdown"], md.io),
      ).toBe(EXIT_CODES.SUCCESS);
      expect(md.out.join("\n")).toContain("## PatchProof Report");
      expect(md.out.join("\n")).toContain("EqualityOperator");

      const js = captureIo();
      expect(
        runCli(["report", "--input", reportPath, "--format", "json"], js.io),
      ).toBe(EXIT_CODES.SUCCESS);
      const parsed = JSON.parse(js.out.join("\n"));
      expect(parsed.summary.survived).toBe(1);
      expect(parsed.baseline.status).toBe("skipped");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("returns usage error on missing --base for analyze", () => {
    const missing = captureIo();
    expect(runCli(["analyze"], missing.io)).toBe(
      EXIT_CODES.CONFIG_OR_USAGE_ERROR,
    );
    expect(missing.err.join("\n")).toContain("--base");
  });

  it("returns usage error on missing --input or invalid --format", () => {
    const missing = captureIo();
    expect(runCli(["report"], missing.io)).toBe(
      EXIT_CODES.CONFIG_OR_USAGE_ERROR,
    );
    expect(missing.err.join("\n")).toContain("--input");

    const badFmt = captureIo();
    expect(
      runCli(["report", "--input", "x.json", "--format", "xml"], badFmt.io),
    ).toBe(EXIT_CODES.CONFIG_OR_USAGE_ERROR);
    expect(badFmt.err.join("\n")).toContain("Unsupported format");
  });

  it("returns usage error on missing flags for verify", () => {
    const missing = captureIo();
    expect(runCli(["verify"], missing.io)).toBe(
      EXIT_CODES.CONFIG_OR_USAGE_ERROR,
    );
    expect(missing.err.join("\n")).toContain("--config");
  });

  it("returns usage error exit code for unknown commands", () => {
    const { err, io } = captureIo();
    expect(runCli(["nope"], io)).toBe(EXIT_CODES.CONFIG_OR_USAGE_ERROR);
    expect(err.join("\n")).toContain("Unknown command: nope");
  });
});
