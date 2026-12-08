import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import { DEMO_ORGANIZATIONS, DEMO_TEAM } from "@/lib/data/demoData";
import { SYSTEM_ROLES, rolePermissionsFor, hasPermission } from "@/lib/permissions";
import { isFeatureEntitled, isModuleEntitled } from "@/lib/entitlements";

const OrgContext = createContext();

// Centralized organization context: active org, memberships, role, permissions, entitlements.
// In a future sprint, memberships will be loaded from the Membership entity scoped to the
// current user; for now we derive from demo data keyed to the signed-in user.
export function OrgProvider({ children }) {
  const { user } = useAuth();
  const [activeOrgId, setActiveOrgId] = useState(() => localStorage.getItem("wt-active-org") || DEMO_ORGANIZATIONS[0].id);

  useEffect(() => {
    localStorage.setItem("wt-active-org", activeOrgId);
  }, [activeOrgId]);

  // Derive a role for the signed-in user within the active org. Demo: current user is Owner.
  const membershipRoleName = useMemo(() => {
    if (user?.role === "admin" || !user) return "Owner";
    return "Owner";
  }, [user]);

  const activeOrg = useMemo(
    () => DEMO_ORGANIZATIONS.find((o) => o.id === activeOrgId) || DEMO_ORGANIZATIONS[0],
    [activeOrgId]
  );

  const permissions = useMemo(() => rolePermissionsFor(membershipRoleName), [membershipRoleName]);

  const value = useMemo(
    () => ({
      organizations: DEMO_ORGANIZATIONS,
      activeOrg,
      activeOrgId,
      setActiveOrgId,
      membershipRoleName,
      permissions,
      can: (module, action) => hasPermission(permissions, module, action),
      canUseFeature: (featureKey) => isFeatureEntitled(activeOrg.subscriptionPlan, featureKey),
      isModuleEntitled: (moduleKey) => isModuleEntitled(activeOrg.subscriptionPlan, moduleKey),
      isOwnerOrAdmin: ["Owner", "Administrator"].includes(membershipRoleName),
      roles: SYSTEM_ROLES,
    }),
    [activeOrg, activeOrgId, permissions, membershipRoleName]
  );

  return <OrgContext.Provider value={value}>{children}</OrgContext.Provider>;
}

export function useOrg() {
  const ctx = useContext(OrgContext);
  if (!ctx) throw new Error("useOrg must be used within OrgProvider");
  return ctx;
}