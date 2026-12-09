export type Portal = "office" | "employee" | "customer";
export type MembershipRole = "OWNER" | "ADMIN" | "MANAGER" | "ACCOUNTING" | "SUPERVISOR" | "EMPLOYEE" | "VIEWER";
export interface Identity { id: string; email: string; firstName: string; lastName: string; }
export interface Membership { id: string; organizationId: string; role: MembershipRole; organization: { name: string }; }
export interface CustomerMembership { id: string; customerId: string; role: "ADMIN" | "FIELD_MANAGER" | "VIEWER"; customer: { name: string; organizationId: string }; }
export interface AuthenticationResult { user: Identity; allowedPortals: Portal[]; portal: Portal; redirectUrl: string; memberships: Membership[]; customerMemberships: CustomerMembership[]; }
export interface ApiSuccess<T> { success: true; data: T; }
export interface ApiMessage { success: true; message: string; }
export interface LoginInput { email: string; password: string; portal: Portal; }
export interface AccountInputs {
  register: { email: string; password: string; firstName: string; lastName: string; organization: { name: string; slug: string } };
  "verify-email": { email: string; token: string };
  "resend-email-verification": { email: string };
  "request-password-reset": { email: string };
  "reset-password": { token: string; password: string; confirmPassword: string };
}
export type AccountRequest = { [K in keyof AccountInputs]: { path: K; body: AccountInputs[K] } }[keyof AccountInputs];
export type AccountResponse = ApiMessage | ApiSuccess<{ verificationRequired: boolean }>;
export type AccountAction = (...args: { [K in keyof AccountInputs]: [path: K, body: AccountInputs[K]] }[keyof AccountInputs]) => Promise<AccountResponse>;
export interface AuthContextValue {
  user: (Identity & { full_name: string }) | null;
  memberships: Membership[];
  isAuthenticated: boolean;
  isLoadingAuth: boolean;
  isLoadingPublicSettings: boolean;
  authError: null;
  connectionError: string | null;
  authChecked: boolean;
  appPublicSettings: null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  account: AccountAction;
  navigateToLogin: () => void;
  checkUserAuth: () => Promise<Identity | null>;
  checkAppState: () => Promise<Identity | null>;
}
