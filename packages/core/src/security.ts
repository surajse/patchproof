const SECRET_PATTERNS: RegExp[] = [
  /ghp_[A-Za-z0-9]{20,}/g,
  /github_pat_[A-Za-z0-9_]{20,}/g,
  /AIza[0-9A-Za-z_-]{35}/g,
  /sk-[A-Za-z0-9]{20,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi,
];

/**
 * Redacts common token and API key patterns from logs, errors, and reports.
 * This is a defense-in-depth safeguard, not a guarantee against all secret formats.
 */
export function redactSecrets(input: string): string {
  let output = input;
  for (const pattern of SECRET_PATTERNS) {
    output = output.replace(pattern, "[REDACTED]");
  }
  return output;
}

export function sanitizeReportNote(note: string | undefined): string | undefined {
  if (note === undefined) return undefined;
  return redactSecrets(note);
}
