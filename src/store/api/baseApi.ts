import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";

const configured = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "development" ? "http://localhost:5001/api/v1" : "");
const baseUrl = configured.replace(/\/$/, "");
const raw = fetchBaseQuery({ baseUrl, credentials: "include" });
const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extra) => {
  if (!baseUrl || (process.env.NODE_ENV === "production" && !baseUrl.startsWith("https://"))) {
    return { error: { status: "CUSTOM_ERROR", error: "Configure HTTPS NEXT_PUBLIC_API_URL" } };
  }
  return raw(args, api, extra);
};
export const baseApi = createApi({ reducerPath: "api", baseQuery, endpoints: () => ({}) });
