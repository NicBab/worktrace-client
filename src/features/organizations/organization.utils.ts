import type { Membership } from "@/features/auth/auth.types";
import type { OfficeRole, OrganizationPreview } from "@/features/organizations/organization.types";
const roleNames: Record<OfficeRole, string> = { OWNER: "Owner", ADMIN: "Administrator", MANAGER: "Project Manager", ACCOUNTING: "Accounting" };
export function officeRoleName(role: Membership["role"] | undefined): string {
  switch (role) { case "OWNER": case "ADMIN": case "MANAGER": case "ACCOUNTING": return roleNames[role]; default: return ""; }
}
export function organizationPreview(id: string, name: string, plan = "starter"): OrganizationPreview {
  return { id, name, subscriptionPlan: plan, status: "preview", dateFormat: "MM/dd/yyyy", timeFormat: "12h", timeZone: "America/Chicago" };
}
export function readPlanOverrides(): Record<string, string> {
  try {
    const value: unknown = JSON.parse(localStorage.getItem("wt-plan-overrides") || "{}");
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.fromEntries(Object.entries(value).filter((entry): entry is [string, string] => typeof entry[1] === "string"));
  } catch { return {}; }
}
