import { authApi } from "@/store/api/authApi";
import type { AppDispatch } from "@/store/store";
import type { AuthenticationResult } from "@/features/auth/auth.types";
import { errorStatus } from "@/features/auth/auth.utils";

let pending: Promise<AuthenticationResult> | undefined;
export async function restoreSession(dispatch: AppDispatch): Promise<AuthenticationResult> {
  if (!pending) {
    pending = (async () => {
      const session = dispatch(authApi.endpoints.session.initiate(undefined, { track: false }));
      try { return (await session.unwrap()).data; }
      catch (error) { if (errorStatus(error) !== 401) throw error; }
      finally { session.reset(); }
      const refresh = dispatch(authApi.endpoints.refresh.initiate(undefined, { track: false }));
      try { return (await refresh.unwrap()).data; }
      finally { refresh.reset(); }
    })().finally(() => { pending = undefined; });
  }
  return pending;
}
