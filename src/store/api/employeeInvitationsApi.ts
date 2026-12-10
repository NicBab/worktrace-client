import { baseApi } from "@/store/api/baseApi";
import type { ApiSuccess } from "@/features/auth/auth.types";
import type { EmployeeInvitation, EmployeeInvitationList, EmployeeInvitationQuery, CreateEmployeeInvitationInput, ManageEmployeeInvitationInput } from "@/features/membership-invitations/membership-invitation.types";

export const employeeInvitationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    employeeInvitations: builder.query<ApiSuccess<EmployeeInvitationList>, EmployeeInvitationQuery>({
      query: ({ organizationId, page }) => `/employee-invitations/${organizationId}?page=${page}`,
    }),
    createEmployeeInvitation: builder.mutation<ApiSuccess<EmployeeInvitation>, CreateEmployeeInvitationInput>({
      query: ({ organizationId, email, role }) => ({ url: `/employee-invitations/${organizationId}`, method: "POST", body: { email, role } }),
    }),
    manageEmployeeInvitation: builder.mutation<ApiSuccess<EmployeeInvitation>, ManageEmployeeInvitationInput>({
      query: ({ organizationId, id, action }) => ({ url: `/employee-invitations/${organizationId}/${id}/${action}`, method: "POST" }),
    }),
  }),
});
export const { useEmployeeInvitationsQuery, useCreateEmployeeInvitationMutation, useManageEmployeeInvitationMutation } = employeeInvitationsApi;
