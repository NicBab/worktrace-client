import { baseApi } from './baseApi';

export const customerManagementApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    managementCustomers: build.query({
      query: ({ organizationId, page }) => `/customers/${organizationId}?page=${page}`,
    }),
    createManagementCustomer: build.mutation({
      query: ({ organizationId, ...body }) => ({ url: `/customers/${organizationId}`, method: 'POST', body }),
    }),
    managementInvitations: build.query({
      query: ({ customerId, page }) => `/customer-invitations/${customerId}?page=${page}`,
    }),
    createManagementInvitation: build.mutation({
      query: ({ customerId, ...body }) => ({ url: `/customer-invitations/${customerId}`, method: 'POST', body }),
    }),
    manageCustomerInvitation: build.mutation({
      query: ({ customerId, invitationId, action }) => ({ url: `/customer-invitations/${customerId}/${invitationId}/${action}`, method: 'POST' }),
    }),
  }),
});
export const { useManagementCustomersQuery, useCreateManagementCustomerMutation, useManagementInvitationsQuery, useCreateManagementInvitationMutation, useManageCustomerInvitationMutation } = customerManagementApi;
