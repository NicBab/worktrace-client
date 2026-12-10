"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useAuth } from "@/features/auth/components/AuthProvider";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearWorkspace, selectActiveOrganizationId, setActiveOrganization } from "@/store/slices/workspaceSlice";
import { DEMO_TEAM } from "@/lib/data/demoData";
import { SYSTEM_ROLES, rolePermissionsFor, hasPermission } from "@/features/permissions/permission.utils";
import { isFeatureEntitled, isModuleEntitled, seatSummary } from "@/features/subscriptions/entitlement.utils";
import type { OrganizationContextValue, PreviewTeamMember } from "@/features/organizations/organization.types";
import { officeRoleName, organizationPreview, readPlanOverrides } from "@/features/organizations/organization.utils";

const OrgContext = createContext<OrganizationContextValue | null>(null);
export function OrgProvider({ children }: { children: ReactNode }) {
  const { memberships } = useAuth();
  const dispatch = useAppDispatch();
  const selectedId = useAppSelector(selectActiveOrganizationId);
  const [savedId] = useState(() => typeof window === "undefined" ? "" : localStorage.getItem("wt-active-org") || "");
  const [planOverrides, setPlanOverrides] = useState(readPlanOverrides);
  const eligible = memberships.filter(m => officeRoleName(m.role));
  const membership = eligible.find(m => m.organizationId === (selectedId || savedId)) || eligible[0];
  const activeOrgId = membership?.organizationId || "";
  const activeName = membership?.organization.name || "";
  useEffect(() => {
    if (activeOrgId) dispatch(setActiveOrganization({ id: activeOrgId, name: activeName }));
    else dispatch(clearWorkspace());
  }, [activeOrgId, activeName, dispatch]);
  const setActiveOrgId = (id: string) => {
    const next = eligible.find(m => m.organizationId === id);
    if (!next) return;
    localStorage.setItem("wt-active-org", id);
    dispatch(setActiveOrganization({ id, name: next.organization.name }));
    window.location.assign("/");
  };
  const organizations = eligible.map(m => organizationPreview(m.organizationId, m.organization.name, planOverrides[m.organizationId]));
  const activeOrg = organizations.find(o => o.id === activeOrgId) || organizationPreview("", "");
  // Existing sample workspace only; not a live billing or membership count.
  const teamMembers: PreviewTeamMember[] = DEMO_TEAM;
  const activeUserCount = teamMembers.filter(m => m.status === "active").length;
  const membershipRoleName = officeRoleName(membership?.role);
  const permissions = rolePermissionsFor(membershipRoleName);
  const changePlan = (key: string) => {
    if (!activeOrgId) return;
    setPlanOverrides(prev => { const next = { ...prev, [activeOrgId]: key }; localStorage.setItem("wt-plan-overrides", JSON.stringify(next)); return next; });
  };
  const value: OrganizationContextValue = {
    organizations, activeOrg, activeOrgId, setActiveOrgId, teamMembers, activeUserCount,
    seats: seatSummary(activeOrg.subscriptionPlan, activeUserCount), changePlan, membershipRoleName, permissions,
    can: (module, action) => hasPermission(permissions, module, action),
    canUseFeature: key => isFeatureEntitled(activeOrg.subscriptionPlan, key),
    isModuleEntitled: key => isModuleEntitled(activeOrg.subscriptionPlan, key),
    isOwnerOrAdmin: membershipRoleName === "Owner" || membershipRoleName === "Administrator", roles: SYSTEM_ROLES,
  };
  return <OrgContext.Provider value={value}>{children}</OrgContext.Provider>;
}
export function useOrg(): OrganizationContextValue {
  const context = useContext(OrgContext);
  if (!context) throw new Error("useOrg must be used within OrgProvider");
  return context;
}
