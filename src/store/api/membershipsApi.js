import {baseApi} from './baseApi';
export const membershipsApi=baseApi.injectEndpoints({endpoints:b=>({
 organizationMembers:b.query({query:organizationId=>`/memberships/${organizationId}`}),
 updateOrganizationMember:b.mutation({query:({organizationId,id,change})=>({url:`/memberships/${organizationId}/${id}`,method:'POST',body:change})})
})});
export const {useOrganizationMembersQuery,useUpdateOrganizationMemberMutation}=membershipsApi;
