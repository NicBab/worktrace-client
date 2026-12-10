import React, { useMemo, useState } from "react";
import EmployeeInvitations from "@/features/admin/components/EmployeeInvitations";
import { useAuth } from "@/lib/AuthContext";
import { UsersRound } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PageHeader from "@/components/ui/shared/PageHeader";
import SectionCard from "@/components/ui/shared/SectionCard";
import DataTable from "@/components/ui/shared/DataTable";
import SearchInput from "@/components/ui/shared/SearchInput";
import StatusBadge from "@/components/ui/shared/StatusBadge";
import RoleBadge from "@/components/ui/shared/RoleBadge";
import UserAvatar from "@/components/ui/shared/UserAvatar";
import EmptyState from "@/components/ui/shared/EmptyState";
import { useOrganizationMembersQuery, useUpdateOrganizationMemberMutation } from "@/store/api/membershipsApi";
import { Button } from "@/components/ui/button";
const names={OWNER:"Owner",ADMIN:"Administrator",MANAGER:"Operations Manager",ACCOUNTING:"Accounting",SUPERVISOR:"Supervisor",EMPLOYEE:"Employee",VIEWER:"Viewer"};
const message=e=>e?.data?.error?.message||e?.data?.message||e?.error||"Request failed.";
import { useOrg } from "@/lib/org/OrgContext";

export default function Team() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const { activeOrgId } = useOrg();
  const { memberships } = useAuth();
  const role = memberships.find(m => m.organizationId === activeOrgId)?.role;

  const query=useOrganizationMembersQuery(activeOrgId,{skip:!activeOrgId,refetchOnMountOrArgChange:true});
  const [update,updating]=useUpdateOrganizationMemberMutation();
  const [error,setError]=useState("");
  const team=useMemo(()=>query.isError?[]:(query.currentData?.data?.members||[]).map(m=>({...m,...m.user})),[query.currentData,query.isError]);
  const isLoading=query.isFetching;
  const allowed=query.currentData?.data?.allowedRoles||[];
  async function changeMember(m,change){
    if(!window.confirm(`Update membership for ${m.email}?`))return;
    setError("");
    try{await update({organizationId:activeOrgId,id:m.id,change}).unwrap();}catch(e){setError(message(e));}finally{query.refetch();}
  }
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
    { key: "role", header: "Role", render: (m) => <RoleBadge role={names[m.role]||m.role} /> },
    { key: "status", header: "Status", render: (m) => <StatusBadge status={m.status.toLowerCase()} label={m.status} /> },
    {key:"actions",header:"Actions",render:m=>m.canManage&&<div className="flex flex-wrap items-center gap-2">
      <select aria-label="Change role" className="rounded border bg-background p-1 text-xs" value={m.role} disabled={updating.isLoading} onChange={e=>changeMember(m,{role:e.target.value})}>{allowed.map(r=><option key={r} value={r}>{names[r]}</option>)}</select>
      <Button size="sm" variant="outline" disabled={updating.isLoading} onClick={()=>changeMember(m,{status:m.status==="ACTIVE"?"SUSPENDED":"ACTIVE"})}>{m.status==="ACTIVE"?"Suspend":"Reactivate"}</Button>
      <Button size="sm" variant="ghost" disabled={updating.isLoading} onClick={()=>changeMember(m,{status:"REMOVED"})}>Remove</Button>
    </div>},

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
      {(error||query.isError)&&<p role="alert" className="text-sm text-destructive">{error||message(query.error)}</p>}
      <Button variant="outline" size="sm" disabled={!activeOrgId||query.isFetching} onClick={()=>query.refetch()}>Refresh members</Button>
      <SectionCard noBodyPadding>
        <div className="flex flex-col sm:flex-row gap-2 p-3 border-b border-border">
          <SearchInput value={search} onChange={setSearch} placeholder="Search members…" className="flex-1" />
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="h-9 w-full sm:w-44 text-sm"><SelectValue placeholder="Role" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All roles</SelectItem>
              {Object.entries(names).map(([r,label]) => <SelectItem key={r} value={r}>{label}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-9 w-full sm:w-40 text-sm"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="ACTIVE">Active</SelectItem>
              <SelectItem value="INVITED">Invited</SelectItem>
              <SelectItem value="SUSPENDED">Suspended</SelectItem>
              <SelectItem value="REMOVED">Removed</SelectItem>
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
