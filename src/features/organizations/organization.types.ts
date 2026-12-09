import type { MembershipRole } from "@/features/auth/auth.types";
import type { SYSTEM_ROLES } from "@/features/permissions/permission.utils";
import type { seatSummary } from "@/features/subscriptions/entitlement.utils";
export interface OrganizationPreview {
  id: string; name: string; subscriptionPlan: string; status: "preview";
  dateFormat: string; timeFormat: string; timeZone: string;
}
export interface PreviewTeamMember {
  id: string; firstName: string; lastName: string; email: string; role: string;
  status: string; lastActiveAt: string | null; phone: string;
}
export type OfficeRole = Extract<MembershipRole, "OWNER" | "ADMIN" | "MANAGER" | "ACCOUNTING">;
export interface OrganizationContextValue {
  organizations: OrganizationPreview[]; activeOrg: OrganizationPreview; activeOrgId: string;
  setActiveOrgId: (id: string) => void; teamMembers: PreviewTeamMember[];
  activeUserCount: number; seats: ReturnType<typeof seatSummary>; changePlan: (key: string) => void;
  membershipRoleName: string; permissions: string[]; can: (module: string, action: string) => boolean;
  canUseFeature: (key: string) => boolean; isModuleEntitled: (key: string) => boolean;
  isOwnerOrAdmin: boolean; roles: typeof SYSTEM_ROLES;
}
