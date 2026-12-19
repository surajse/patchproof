import { describe, expect, it } from "vitest";
import { parseMajorNodeVersion, runDoctorChecks } from "./doctor.js";

describe("doctor checks", () => {
  it("parses major Node.js version with or without leading v", () => {
    expect(parseMajorNodeVersion("v24.21.0")).toBe(24);
    expect(parseMajorNodeVersion("20.11.1")).toBe(20);
    expect(parseMajorNodeVersion("invalid")).toBe(0);
  });

  it("reports ok when Node >= 20 and git is available", () => {
    const report = runDoctorChecks({
      nodeVersion: "v24.21.0",
      gitVersion: "git version 2.56.1",
    });
    expect(report.ok).toBe(true);
    expect(report.checks).toHaveLength(2);
    expect(report.checks.every((c) => c.ok)).toBe(true);
  });

  it("reports failure when Node < 20 or git is missing", () => {
    const report = runDoctorChecks({
      nodeVersion: "v18.19.0",
      gitVersion: null,
    });
    expect(report.ok).toBe(false);
    expect(report.checks.find((c) => c.name === "node")?.ok).toBe(false);
    expect(report.checks.find((c) => c.name === "git")?.ok).toBe(false);
  });
});
