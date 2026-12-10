import type { AuthenticationResult, Portal } from "@/features/auth/auth.types";
export function requestedPortal(): Portal {
  const portal = new URLSearchParams(window.location.search).get("portal");
  return portal === "employee" || portal === "customer" ? portal : "office";
}
export function hasOfficeAccess(result: AuthenticationResult): boolean {
  return result.portal === "office" && result.allowedPortals.includes("office") && result.memberships.length > 0;
}
export function redirectToPortal(result: AuthenticationResult): void {
  if (result.redirectUrl) window.location.assign(result.redirectUrl);
}
function record(value: unknown): Record<string, unknown> | undefined {
  return typeof value === "object" && value !== null ? value as Record<string, unknown> : undefined;
}
export function errorStatus(error: unknown): unknown { return record(error)?.status; }
export function errorMessage(error: unknown, fallback: string): string {
  const data = record(record(error)?.data);
  const message = record(data?.error)?.message ?? data?.message;
  return typeof message === "string" && message ? message : fallback;
}
