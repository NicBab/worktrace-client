import { baseApi } from "@/store/api/baseApi";
import type { AccountRequest, AccountResponse, ApiMessage, ApiSuccess, AuthenticationResult, LoginInput } from "@/features/auth/auth.types";

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    session: build.mutation<ApiSuccess<AuthenticationResult>, void>({ query: () => ({ url: "/auth/me?portal=office" }) }),
    refresh: build.mutation<ApiSuccess<AuthenticationResult>, void>({ query: () => ({ url: "/auth/refresh", method: "POST", body: { portal: "office" } }) }),
    login: build.mutation<ApiSuccess<AuthenticationResult>, LoginInput>({ query: (body) => ({ url: "/auth/login", method: "POST", body }) }),
    logout: build.mutation<ApiMessage, void>({ query: () => ({ url: "/auth/logout", method: "POST" }) }),
    account: build.mutation<AccountResponse, AccountRequest>({ query: ({ path, body }) => ({ url: `/auth/${path}`, method: "POST", body }) }),
  }),
});
