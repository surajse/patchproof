export interface DoctorCheck {
  name: string;
  ok: boolean;
  detail: string;
}

export interface DoctorReport {
  ok: boolean;
  checks: DoctorCheck[];
}

export interface DoctorInput {
  nodeVersion: string;
  gitVersion: string | null;
}

export function parseMajorNodeVersion(version: string): number {
  const cleaned = version.startsWith("v") ? version.slice(1) : version;
  const major = Number.parseInt(cleaned.split(".")[0] ?? "", 10);
  return Number.isNaN(major) ? 0 : major;
}

export function runDoctorChecks(input: DoctorInput): DoctorReport {
  const nodeMajor = parseMajorNodeVersion(input.nodeVersion);
  const checks: DoctorCheck[] = [
    {
      name: "node",
      ok: nodeMajor >= 20,
      detail:
        nodeMajor >= 20
          ? `Detected Node.js ${input.nodeVersion}`
          : `Node.js >=20 required; detected ${input.nodeVersion}`,
    },
    {
      name: "git",
      ok: input.gitVersion !== null && input.gitVersion.trim().length > 0,
      detail:
        input.gitVersion !== null && input.gitVersion.trim().length > 0
          ? `Detected ${input.gitVersion.trim()}`
          : "Git executable not found in PATH",
    },
  ];

  return {
    ok: checks.every((c) => c.ok),
    checks,
  };
}
