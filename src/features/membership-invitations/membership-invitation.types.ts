import type { ManageableMembershipRole } from "@/features/memberships/membership.types";
export type InvitationAction = "resend" | "revoke";
export type InvitationStatus = "PENDING" | "EXPIRED" | "ACCEPTED" | "REVOKED";
export interface InvitationRecord<Role extends string> {
  id: string; email: string; role: Role; status: InvitationStatus;
  expiresAt: string; acceptedAt: string | null; revokedAt: string | null;
  createdAt: string; updatedAt: string;
}
export interface EmployeeInvitation extends InvitationRecord<ManageableMembershipRole> { organizationId: string; }
export interface EmployeeInvitationList { invitations: (EmployeeInvitation & { canManage: boolean })[]; page: number; }
export interface EmployeeInvitationQuery { organizationId: string; page: number; }
export interface CreateEmployeeInvitationInput { organizationId: string; email: string; role: ManageableMembershipRole; }
export interface ManageEmployeeInvitationInput { organizationId: string; id: string; action: InvitationAction; }
