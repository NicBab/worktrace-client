import React, { useMemo, useState } from "react";
import EmployeeInvitations from "@/components/admin/EmployeeInvitations";
import { useAuth } from "@/lib/AuthContext";
import { UsersRound } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PageHeader from "@/components/shared/PageHeader";
import SectionCard from "@/components/shared/SectionCard";
import DataTable from "@/components/shared/DataTable";
import SearchInput from "@/components/shared/SearchInput";
import StatusBadge from "@/components/shared/StatusBadge";
import RoleBadge from "@/components/shared/RoleBadge";
import UserAvatar from "@/components/shared/UserAvatar";
import EmptyState from "@/components/shared/EmptyState";
import { useAsyncData } from "@/lib/hooks/useAsyncData";
import { DEMO_TEAM } from "@/lib/data/demoData";
import { SYSTEM_ROLES } from "@/lib/permissions";
import { relativeTime } from "@/lib/format";
import { useOrg } from "@/lib/org/OrgContext";

export default function Team() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const { data: team, isLoading } = useAsyncData(async () => DEMO_TEAM);
  const { activeOrgId } = useOrg();
  const { memberships } = useAuth();
  const role = memberships.find(m => m.organizationId === activeOrgId)?.role;

  const filtered = useMemo(() => {
    if (!team) return [];
    return team.filter(
      (m) =>
        (roleFilter === "all" || m.role === roleFilter) &&
        (statusFilter === "all" || m.status === statusFilter) &&
        (`${m.firstName} ${m.lastName} ${m.email}`.toLowerCase().includes(search.toLowerCase()))
    );
  }, [team, search, roleFilter, statusFilter]);

  const columns = [
    {
      key: "name", header: "Member",
      render: (m) => (
        <div className="flex items-center gap-3">
          <UserAvatar firstName={m.firstName} lastName={m.lastName} email={m.email} size="md" />
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">{m.firstName} {m.lastName}</p>
            <p className="text-xs text-muted-foreground truncate">{m.email}</p>
          </div>
        </div>
      ),
    },
    { key: "role", header: "Role", render: (m) => <RoleBadge role={m.role} /> },
    { key: "status", header: "Status", render: (m) => <StatusBadge status={m.status} /> },
    {
      key: "lastActiveAt", header: "Last active", className: "hidden md:table-cell text-xs text-muted-foreground",
      render: (m) => (m.lastActiveAt ? relativeTime(m.lastActiveAt) : "—"),
    },

  ];

  return (
    <div className="space-y-6 wt-animate-in">
      <PageHeader
        breadcrumbs={[{ label: "Administration" }, { label: "Team" }]}
        title="Team"
        description="Manage members, roles, and invitations across your organization."
        icon={UsersRound}
      />
      <EmployeeInvitations key={`${activeOrgId}:${role}`} organizationId={activeOrgId} role={role} />
      <p className="text-sm text-muted-foreground">Member directory below is preview data, not actual organization membership. Live directory and seat enforcement are pending.</p>
      <SectionCard noBodyPadding>
        <div className="flex flex-col sm:flex-row gap-2 p-3 border-b border-border">
          <SearchInput value={search} onChange={setSearch} placeholder="Search members…" className="flex-1" />
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="h-9 w-full sm:w-44 text-sm"><SelectValue placeholder="Role" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All roles</SelectItem>
              {SYSTEM_ROLES.map((r) => <SelectItem key={r.id} value={r.name}>{r.name}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-9 w-full sm:w-40 text-sm"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="invited">Invited</SelectItem>
              <SelectItem value="suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <DataTable
          columns={columns}
          data={filtered}
          loading={isLoading}
          empty={<EmptyState icon={UsersRound} title="No members found" description="Adjust your filters or invite a new member." />}
        />
      </SectionCard>


    </div>
  );
}
