"use client";
import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { useAppDispatch } from "@/store/hooks";
import { authApi } from "@/store/api/authApi";
import { baseApi } from "@/store/api/baseApi";
import { queryClientInstance } from "@/lib/query-client";
import type { AccountAction, AccountRequest, AuthenticationResult, AuthContextValue } from "@/features/auth/auth.types";
import { errorMessage, errorStatus, hasOfficeAccess, redirectToPortal, requestedPortal } from "@/features/auth/auth.utils";
import { restoreSession } from "@/features/auth/api/session";

const AuthContext = createContext<AuthContextValue | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const [session, setSession] = useState<AuthenticationResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const checkUserAuth = useCallback(async () => {
    try {
      const result = await restoreSession(dispatch);
      if (!hasOfficeAccess(result)) { setSession(null); redirectToPortal(result); return null; }
      setSession(result); setError(null); return result.user;
    } catch (cause) {
      setSession(null);
      const status = errorStatus(cause);
      setError(status === 401 || status === 403 ? null : "Unable to reach the authentication service. Retry or sign in again.");
      return null;
    } finally { setLoading(false); }
  }, [dispatch]);
  useEffect(() => { void checkUserAuth(); }, [checkUserAuth]);
  const authenticated = session !== null;
  useEffect(() => {
    if (!authenticated) return;
    const check = () => { void checkUserAuth(); };
    const timer = window.setInterval(check, 60000);
    window.addEventListener("focus", check);
    return () => { window.clearInterval(timer); window.removeEventListener("focus", check); };
  }, [authenticated, checkUserAuth]);
  const clearCaches = () => { queryClientInstance.clear(); dispatch(baseApi.util.resetApiState()); };
  const login = async (email: string, password: string) => {
    const request = dispatch(authApi.endpoints.login.initiate({ email, password, portal: requestedPortal() }, { track: false }));
    try {
      const result = (await request.unwrap()).data;
      clearCaches();
      if (!hasOfficeAccess(result)) { redirectToPortal(result); return; }
      window.location.assign("/");
    } catch (cause) { throw new Error(errorMessage(cause, "Unable to sign in. Check your credentials and connection.")); }
    finally { request.reset(); }
  };
  const logout = async () => {
    try {
      await restoreSession(dispatch);
      const request = dispatch(authApi.endpoints.logout.initiate(undefined, { track: false }));
      try { await request.unwrap(); } finally { request.reset(); }
    } catch (cause) { if (errorStatus(cause) !== 401) { window.alert("Sign out failed. Please retry."); return; } }
    setSession(null); clearCaches(); window.location.assign("/login");
  };
  const account: AccountAction = async (...args) => {
    // The tuple union preserves the correlation between operation and payload.
    let input: AccountRequest;
    switch (args[0]) {
      case "register": input = { path: args[0], body: args[1] }; break;
      case "verify-email": input = { path: args[0], body: args[1] }; break;
      case "resend-email-verification": input = { path: args[0], body: args[1] }; break;
      case "request-password-reset": input = { path: args[0], body: args[1] }; break;
      case "reset-password": input = { path: args[0], body: args[1] }; break;
    }
    const request = dispatch(authApi.endpoints.account.initiate(input, { track: false }));
    try { return await request.unwrap(); }
    catch (cause) { throw new Error(errorMessage(cause, "Request failed. Please try again.")); }
    finally { request.reset(); }
  };
  const user = session ? { ...session.user, full_name: [session.user.firstName, session.user.lastName].join(" ") } : null;
  return <AuthContext.Provider value={{ user, memberships: session?.memberships || [], isAuthenticated: authenticated, isLoadingAuth: loading, isLoadingPublicSettings: false, authError: null, connectionError: error, authChecked: !loading, appPublicSettings: null, login, logout, account, navigateToLogin: () => window.location.assign("/login"), checkUserAuth, checkAppState: checkUserAuth }}>{children}</AuthContext.Provider>;
}
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
