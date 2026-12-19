export interface ExcludedFile {
  path: string;
  reason: string;
}

export interface ScopeResolution {
  filesAnalyzed: string[];
  filesExcluded: ExcludedFile[];
}

export function normalizeRepoPath(rawPath: string): string {
  return rawPath.trim().replaceAll("\\", "/");
}

export function isSafeRelativePath(rawPath: string): boolean {
  const normalized = normalizeRepoPath(rawPath);
  if (normalized.length === 0) return false;
  if (normalized.startsWith("/")) return false;
  if (/^[a-zA-Z]:/.test(normalized)) return false;
  const segments = normalized.split("/");
  if (segments.some((s) => s === "..")) return false;
  return true;
}

export function parseGitDiffNameOnly(stdout: string): string[] {
  const seen = new Set<string>();
  const files: string[] = [];

  for (const line of stdout.split(/\r?\n/)) {
    const normalized = normalizeRepoPath(line);
    if (normalized.length === 0) continue;
    if (!seen.has(normalized)) {
      seen.add(normalized);
      files.push(normalized);
    }
  }

  return files;
}

export function resolveScopedFiles(
  changedPaths: string[],
  options?: {
    allowedExtensions?: string[];
    excludedSubstrings?: string[];
  },
): ScopeResolution {
  const allowedExtensions = options?.allowedExtensions ?? [
    ".ts",
    ".tsx",
    ".mts",
    ".cts",
  ];
  const excludedSubstrings = options?.excludedSubstrings ?? [
    "node_modules/",
    "dist/",
    ".generated.",
  ];

  const filesAnalyzed: string[] = [];
  const filesExcluded: ExcludedFile[] = [];

  for (const rawPath of changedPaths) {
    const normalized = normalizeRepoPath(rawPath);
    if (normalized.length === 0) continue;

    if (!isSafeRelativePath(normalized)) {
      filesExcluded.push({ path: normalized, reason: "unsafe-path" });
      continue;
    }

    if (excludedSubstrings.some((part) => normalized.includes(part))) {
      filesExcluded.push({ path: normalized, reason: "excluded-by-pattern" });
      continue;
    }

    if (!allowedExtensions.some((ext) => normalized.endsWith(ext))) {
      filesExcluded.push({ path: normalized, reason: "unsupported-extension" });
      continue;
    }

    filesAnalyzed.push(normalized);
  }

  return { filesAnalyzed, filesExcluded };
}
