import { baseApi } from './baseApi';
export const employeeInvitationsApi = baseApi.injectEndpoints({ endpoints: b => ({
  employeeInvitations: b.query({ query: ({organizationId,page}) => `/employee-invitations/${organizationId}?page=${page}` }),
  createEmployeeInvitation: b.mutation({ query: ({organizationId,email,role}) => ({url:`/employee-invitations/${organizationId}`,method:'POST',body:{email,role}}) }),
  manageEmployeeInvitation: b.mutation({ query: ({organizationId,id,action}) => ({url:`/employee-invitations/${organizationId}/${id}/${action}`,method:'POST'}) }),
}) });
export const {useEmployeeInvitationsQuery,useCreateEmployeeInvitationMutation,useManageEmployeeInvitationMutation}=employeeInvitationsApi;
