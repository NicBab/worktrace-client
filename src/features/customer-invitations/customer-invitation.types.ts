import type { InvitationAction, InvitationRecord } from "@/features/membership-invitations/membership-invitation.types";
import type { CustomerMembership } from "@/features/auth/auth.types";
export type CustomerInvitationRole = CustomerMembership["role"];
export interface CustomerInvitation extends InvitationRecord<CustomerInvitationRole> { customerId: string; }
export interface CustomerInvitationList { invitations: (CustomerInvitation & { canManage: boolean })[]; page: number; }
export interface CustomerInvitationQuery { customerId: string; page: number; }
export interface CreateCustomerInvitationInput { customerId: string; email: string; role: CustomerInvitationRole; }
export interface ManageCustomerInvitationInput { customerId: string; invitationId: string; action: InvitationAction; }
