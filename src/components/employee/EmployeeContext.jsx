import React, { createContext, useContext, useMemo } from "react";
import { useAuth } from "@/lib/AuthContext";
import { useOrg } from "@/lib/org/OrgContext";
import { useEmployeePermissions } from "@/lib/hooks/useEmployee";

const EmployeeCtx = createContext(null);

export function EmployeeProvider({ children }) {
  const { user, memberships } = useAuth();
  const { activeOrgId, membershipRoleName } = useOrg();
  const membership = memberships.find(m => m.organizationId === activeOrgId);
  const member = useMemo(() => user && membership ? {
    id: membership.id, userId: user.id, organizationId: activeOrgId,
    firstName: user.firstName, lastName: user.lastName, email: user.email,
    role: membershipRoleName, status: "active",
  } : null, [user, membership, activeOrgId, membershipRoleName]);
  const { can, roleName } = useEmployeePermissions(member);
  return <EmployeeCtx.Provider value={{ member, members: member ? [member] : [], setMemberId: () => {}, can, roleName, signedInRole: membershipRoleName, isFieldRole: false }}>{children}</EmployeeCtx.Provider>;
}

export function useEmployeeContext() {
  const ctx = useContext(EmployeeCtx);
  if (!ctx) throw new Error("useEmployeeContext must be used inside EmployeeProvider");
  return ctx;
}
