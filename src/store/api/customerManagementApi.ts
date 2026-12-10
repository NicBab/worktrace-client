import { baseApi } from "@/store/api/baseApi";
import type { ApiSuccess } from "@/features/auth/auth.types";
import type { CustomerList, CustomerListQuery, CustomerRecord, CreateCustomerInput } from "@/features/customers/customer.types";
import type { CustomerInvitation, CustomerInvitationList, CustomerInvitationQuery, CreateCustomerInvitationInput, ManageCustomerInvitationInput } from "@/features/customer-invitations/customer-invitation.types";

export const customerManagementApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    managementCustomers: builder.query<ApiSuccess<CustomerList>, CustomerListQuery>({
      query: ({ organizationId, page }) => `/customers/${organizationId}?page=${page}`,
    }),
    createManagementCustomer: builder.mutation<ApiSuccess<CustomerRecord>, CreateCustomerInput>({
      query: ({ organizationId, ...body }) => ({ url: `/customers/${organizationId}`, method: "POST", body }),
    }),
    managementInvitations: builder.query<ApiSuccess<CustomerInvitationList>, CustomerInvitationQuery>({
      query: ({ customerId, page }) => `/customer-invitations/${customerId}?page=${page}`,
    }),
    createManagementInvitation: builder.mutation<ApiSuccess<CustomerInvitation>, CreateCustomerInvitationInput>({
      query: ({ customerId, ...body }) => ({ url: `/customer-invitations/${customerId}`, method: "POST", body }),
    }),
    manageCustomerInvitation: builder.mutation<ApiSuccess<CustomerInvitation>, ManageCustomerInvitationInput>({
      query: ({ customerId, invitationId, action }) => ({ url: `/customer-invitations/${customerId}/${invitationId}/${action}`, method: "POST" }),
    }),
  }),
});
export const { useManagementCustomersQuery, useCreateManagementCustomerMutation, useManagementInvitationsQuery, useCreateManagementInvitationMutation, useManageCustomerInvitationMutation } = customerManagementApi;
