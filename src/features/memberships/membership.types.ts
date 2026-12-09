import type { MembershipRole } from "@/features/auth/auth.types";
export type ManageableMembershipRole = Exclude<MembershipRole, "OWNER">;
export type MembershipStatus = "ACTIVE" | "INVITED" | "SUSPENDED" | "REMOVED";
export interface MembershipRecord {
  id: string;
  userId: string;
  role: MembershipRole;
  status: MembershipStatus;
  joinedAt: string | null;
  user: { firstName: string; lastName: string; email: string };
}
export interface MembershipListItem extends MembershipRecord { canManage: boolean; }
export interface MembershipList { members: MembershipListItem[]; allowedRoles: ManageableMembershipRole[]; }
export type MembershipChange = { role: ManageableMembershipRole } | { status: Exclude<MembershipStatus, "INVITED"> };
export interface UpdateMembershipInput { organizationId: string; id: string; change: MembershipChange; }
