import { baseApi } from "@/store/api/baseApi";
import type { ApiSuccess } from "@/features/auth/auth.types";
import type { MembershipList, MembershipRecord, UpdateMembershipInput } from "@/features/memberships/membership.types";

export const membershipsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    organizationMembers: builder.query<ApiSuccess<MembershipList>, string>({
      query: (organizationId) => `/memberships/${organizationId}`,
    }),
    updateOrganizationMember: builder.mutation<ApiSuccess<MembershipRecord>, UpdateMembershipInput>({
      query: ({ organizationId, id, change }) => ({ url: `/memberships/${organizationId}/${id}`, method: "POST", body: change }),
    }),
  }),
});
export const { useOrganizationMembersQuery, useUpdateOrganizationMemberMutation } = membershipsApi;
