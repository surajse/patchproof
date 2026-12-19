import type { PatchProofReport } from "@patchproof/core";

export function formatJsonReport(report: PatchProofReport): string {
  return JSON.stringify(report, null, 2);
}

export function formatConsoleReport(report: PatchProofReport): string {
  const score =
    report.summary.mutationScorePercent === null
      ? "N/A (denominator is 0)"
      : `${report.summary.mutationScorePercent.toFixed(2)}%`;

  const lines = [
    `PatchProof v${report.toolVersion} (schema ${report.schemaVersion})`,
    `Baseline: ${report.baseline.status} (${report.baseline.runner}, ${report.baseline.durationMs}ms)`,
    `Mutation score: ${score} [evaluated ${report.summary.evaluatedDenominator} / generated ${report.summary.totalGenerated}]`,
    `Killed: ${report.summary.killed} | Survived: ${report.summary.survived} | Timeout: ${report.summary.timeout} | NoCoverage: ${report.summary.noCoverage}`,
    `Ignored: ${report.summary.ignored} | Inconclusive: ${report.summary.inconclusive} | Excluded files: ${report.scope.filesExcluded.length}`,
    `Note: ${report.disclaimer}`,
  ];

  return lines.join("\n");
}

export function formatMarkdownReport(report: PatchProofReport): string {
  const score =
    report.summary.mutationScorePercent === null
      ? "N/A (denominator is 0)"
      : `${report.summary.mutationScorePercent.toFixed(2)}%`;

  const lines = [
    `## PatchProof Report`,
    ``,
    `- **Baseline:** \`${report.baseline.status}\` (\`${report.baseline.runner}\`, ${report.baseline.durationMs}ms)`,
    `- **Mutation score:** ${score}`,
    `- **Evaluated denominator:** ${report.summary.evaluatedDenominator} of ${report.summary.totalGenerated} generated`,
    `- **Counts:** Killed ${report.summary.killed} | Survived ${report.summary.survived} | Timeout ${report.summary.timeout} | NoCoverage ${report.summary.noCoverage} | Ignored ${report.summary.ignored} | Inconclusive ${report.summary.inconclusive}`,
    `- **Files analyzed:** ${report.scope.filesAnalyzed.length} | **Files excluded:** ${report.scope.filesExcluded.length}`,
  ];

  if (report.scope.filesExcluded.length > 0) {
    lines.push("", "### Excluded files");
    for (const file of report.scope.filesExcluded) {
      lines.push(`- \`${file.path}\` (${file.reason})`);
    }
  }

  const survived = report.mutants.filter((m) => m.status === "survived");
  if (survived.length > 0) {
    lines.push("", "### Surviving mutants");
    for (const m of survived) {
      lines.push(`- \`${m.filePath}:${m.line}\` — ${m.mutatorName}`);
    }
  }

  lines.push("", `> ${report.disclaimer}`);
  return lines.join("\n");
}
