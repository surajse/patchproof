import { PATCHPROOF_VERSION } from "@patchproof/core";

export function getCliVersion(): string {
  return PATCHPROOF_VERSION;
}

export { parseMajorNodeVersion, runDoctorChecks } from "./doctor.js";
export type { DoctorCheck, DoctorInput, DoctorReport } from "./doctor.js";
