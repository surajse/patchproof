#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import {
  EXIT_CODES,
  PATCHPROOF_VERSION,
  REPORT_SCHEMA_VERSION,
  normalizeStrykerReport,
  parseGitDiffNameOnly,
  resolveScopedFiles,
  type PatchProofReport,
  type StrykerJsonReport,
} from "@patchproof/core";
import {
  formatConsoleReport,
  formatJsonReport,
  formatMarkdownReport,
} from "@patchproof/reporters";
import { runDoctorChecks } from "./doctor.js";

function detectGitVersion(): string | null {
  try {
    return execFileSync("git", ["--version"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
}

function getArgValue(args: string[], flag: string): string | undefined {
  const idx = args.indexOf(flag);
  if (idx === -1) return undefined;
  return args[idx + 1];
}

export function runCli(
  argv: string[],
  io: {
    stdout: (msg: string) => void;
    stderr: (msg: string) => void;
  } = {
    stdout: (msg) => console.log(msg),
    stderr: (msg) => console.error(msg),
  },
): number {
  const command = argv[0];

  if (!command || command === "--help" || command === "-h") {
    io.stdout(
      [
        `PatchProof v${PATCHPROOF_VERSION}`,
        "",
        "Usage:",
        "  patchproof doctor                                      Check local Node.js and Git environment",
        "  patchproof analyze --base <ref> [--head <ref>]         List scoped changed TypeScript files from git diff",
        "  patchproof report --input <file> [--format <fmt>]      Format a StrykerJS JSON report (console|markdown|json)",
        "  patchproof verify --config <file> --report <file>      Run StrykerJS and emit a PatchProof report",
        "  patchproof --version                                   Print CLI version",
      ].join("\n"),
    );
    return EXIT_CODES.SUCCESS;
  }

  if (command === "--version" || command === "-v") {
    io.stdout(PATCHPROOF_VERSION);
    return EXIT_CODES.SUCCESS;
  }

  if (command === "doctor") {
    const report = runDoctorChecks({
      nodeVersion: process.version,
      gitVersion: detectGitVersion(),
    });
    for (const check of report.checks) {
      io.stdout(`[${check.ok ? "OK" : "FAIL"}] ${check.name}: ${check.detail}`);
    }
    return report.ok ? EXIT_CODES.SUCCESS : EXIT_CODES.CONFIG_OR_USAGE_ERROR;
  }

  if (command === "analyze") {
    const base = getArgValue(argv.slice(1), "--base");
    const head = getArgValue(argv.slice(1), "--head") ?? "HEAD";

    if (!base) {
      io.stderr("Missing required flag: --base <git-ref>");
      return EXIT_CODES.CONFIG_OR_USAGE_ERROR;
    }

    let stdout: string;
    try {
      stdout = execFileSync("git", ["diff", "--name-only", `${base}...${head}`], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      });
    } catch (error) {
      io.stderr(`Failed to run git diff: ${(error as Error).message}`);
      return EXIT_CODES.CONFIG_OR_USAGE_ERROR;
    }

    const changed = parseGitDiffNameOnly(stdout);
    const scope = resolveScopedFiles(changed);
    io.stdout(JSON.stringify({ base, head, ...scope }, null, 2));
    return EXIT_CODES.SUCCESS;
  }

  if (command === "report") {
    const inputPath = getArgValue(argv.slice(1), "--input");
    const format = getArgValue(argv.slice(1), "--format") ?? "console";

    if (!inputPath) {
      io.stderr("Missing required flag: --input <stryker-report.json>");
      return EXIT_CODES.CONFIG_OR_USAGE_ERROR;
    }

    if (format !== "console" && format !== "markdown" && format !== "json") {
      io.stderr(`Unsupported format: ${format} (expected console|markdown|json)`);
      return EXIT_CODES.CONFIG_OR_USAGE_ERROR;
    }

    let rawJson: StrykerJsonReport;
    try {
      rawJson = JSON.parse(readFileSync(inputPath, "utf8")) as StrykerJsonReport;
    } catch (error) {
      io.stderr(`Failed to read StrykerJS report: ${(error as Error).message}`);
      return EXIT_CODES.CONFIG_OR_USAGE_ERROR;
    }

    const normalized = normalizeStrykerReport(rawJson);
    const report: PatchProofReport = {
      schemaVersion: REPORT_SCHEMA_VERSION,
      generatedAt: new Date().toISOString(),
      toolVersion: PATCHPROOF_VERSION,
      scope: {
        filesAnalyzed: Object.keys(rawJson.files ?? {}),
        filesExcluded: [],
      },
      baseline: {
        status: "skipped",
        runner: "external",
        durationMs: 0,
        exitCode: 0,
        summary: "Baseline run not executed by `patchproof report`.",
      },
      summary: normalized.summary,
      mutants: normalized.mutants,
      warnings: [],
      disclaimer:
        "Selected mutation outcomes only. Mutation score does not prove software is bug-free.",
    };

    if (format === "json") {
      io.stdout(formatJsonReport(report));
    } else if (format === "markdown") {
      io.stdout(formatMarkdownReport(report));
    } else {
      io.stdout(formatConsoleReport(report));
    }

    return EXIT_CODES.SUCCESS;
  }

  if (command === "verify") {
    const configPath = getArgValue(argv.slice(1), "--config");
    const reportPath = getArgValue(argv.slice(1), "--report");
    const format = getArgValue(argv.slice(1), "--format") ?? "markdown";

    if (!configPath || !reportPath) {
      io.stderr(
        "Missing required flags: --config <stryker.config.json> --report <mutation.json>",
      );
      return EXIT_CODES.CONFIG_OR_USAGE_ERROR;
    }

    if (format !== "console" && format !== "markdown" && format !== "json") {
      io.stderr(`Unsupported format: ${format} (expected console|markdown|json)`);
      return EXIT_CODES.CONFIG_OR_USAGE_ERROR;
    }

    const startMs = Date.now();
    const strykerBin = resolve(
      process.cwd(),
      "node_modules",
      "@stryker-mutator",
      "core",
      "bin",
      "stryker.js",
    );
    try {
      execFileSync(process.execPath, [strykerBin, "run", configPath], {
        stdio: ["ignore", "pipe", "pipe"],
      });
    } catch (error) {
      io.stderr(`StrykerJS run failed: ${(error as Error).message}`);
      return EXIT_CODES.MUTATION_ERROR;
    }
    const durationMs = Date.now() - startMs;

    let rawJson: StrykerJsonReport;
    try {
      rawJson = JSON.parse(readFileSync(reportPath, "utf8")) as StrykerJsonReport;
    } catch (error) {
      io.stderr(`Failed to read StrykerJS report: ${(error as Error).message}`);
      return EXIT_CODES.MUTATION_ERROR;
    }

    const normalized = normalizeStrykerReport(rawJson);
    const report: PatchProofReport = {
      schemaVersion: REPORT_SCHEMA_VERSION,
      generatedAt: new Date().toISOString(),
      toolVersion: PATCHPROOF_VERSION,
      scope: {
        filesAnalyzed: Object.keys(rawJson.files ?? {}),
        filesExcluded: [],
      },
      baseline: {
        status: "passed",
        runner: "stryker-js",
        durationMs,
        exitCode: 0,
      },
      summary: normalized.summary,
      mutants: normalized.mutants,
      warnings: [],
      disclaimer:
        "Selected mutation outcomes only. Mutation score does not prove software is bug-free.",
    };

    if (format === "json") {
      io.stdout(formatJsonReport(report));
    } else if (format === "markdown") {
      io.stdout(formatMarkdownReport(report));
    } else {
      io.stdout(formatConsoleReport(report));
    }

    return EXIT_CODES.SUCCESS;
  }

  io.stderr(`Unknown command: ${command}`);
  return EXIT_CODES.CONFIG_OR_USAGE_ERROR;
}

const isMain =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  process.exitCode = runCli(process.argv.slice(2));
}
