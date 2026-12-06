import type { Role } from "@climateos/utilities";

const grants: Record<Role, string[]> = {
  farmer: ["profile.read", "farm.read", "farm.write", "wallet.read", "alert.read", "copilot.use"],
  extension_officer: ["farm.read", "alert.write", "advisory.publish", "copilot.use"],
  insurer: ["policy.read", "policy.write", "claim.review", "risk.read"],
  lender: ["loan.read", "loan.write", "credit.read", "wallet.read"],
  government: ["risk.read", "alert.write", "allocation.write", "report.read"],
  analyst: ["report.read", "report.export", "risk.read", "market.read"],
  admin: ["*"],
};

export class PermissionsService {
  can(role: Role, permission: string): boolean {
    const allowed = grants[role] ?? [];
    return allowed.includes("*") || allowed.includes(permission);
  }

  list(role: Role): string[] {
    return grants[role] ?? [];
  }
}
