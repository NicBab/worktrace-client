import React, { useState } from "react";
import { Outlet, Link, useLocation, Navigate } from "react-router-dom";
import { Globe, ClipboardList, FolderKanban, FileText, Receipt, FolderOpen, CheckSquare, MessageSquare, User, ArrowLeft } from "lucide-react";
import { PortalCustomerContext } from "@/lib/hooks/usePortal";
import { useAuth } from "@/lib/AuthContext";
import { useManagementCustomersQuery, useCreateManagementCustomerMutation } from "@/store/api/customerManagementApi";
import CustomerManagement, { errorMessage } from "@/features/portal/components/CustomerManagement";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useOrg } from "@/lib/org/OrgContext";
import Logo from "@/components/ui/brand/Logo";

const PORTAL_NAV = [
  { label: "Dashboard", to: "/portal", icon: Globe, end: true },
  { label: "Work Orders", to: "/portal/work-orders", icon: ClipboardList },
  { label: "Projects", to: "/portal/projects", icon: FolderKanban },
  { label: "Estimates", to: "/portal/estimates", icon: FileText },
  { label: "Invoices", to: "/portal/invoices", icon: Receipt },
  { label: "Documents", to: "/portal/documents", icon: FolderOpen },
  { label: "Approvals", to: "/portal/approvals", icon: CheckSquare },
  { label: "Messages", to: "/portal/messages", icon: MessageSquare },
  { label: "Profile", to: "/portal/profile", icon: User },
];

export default function PortalLayout() {
  const { membershipRoleName, activeOrgId } = useOrg();
  if (!["Owner", "Administrator", "Project Manager"].includes(membershipRoleName)) return <Navigate to="/" replace />;
  return <PortalManagementLayout key={activeOrgId} />;
}

function PortalManagementLayout() {
  const location = useLocation();
  const { user } = useAuth();
  const { activeOrgId, activeOrg, membershipRoleName } = useOrg();
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState("");
  const [name, setName] = useState("");
  const [notice, setNotice] = useState("");
  const list = useManagementCustomersQuery({ organizationId: activeOrgId, page }, { skip: !activeOrgId });
  const [create, creating] = useCreateManagementCustomerMutation();
  const customers = list.currentData?.data?.customers || [];
  const customer = customers.find(c => c.id === selectedId) || null;
  async function addCustomer(e) {
    e.preventDefault(); setNotice("");
    try {
      await create({ organizationId: activeOrgId, name: name.trim() }).unwrap();
      setName(""); setNotice("Customer created. Select it from the customer list.");
    } catch (error) { setNotice(errorMessage(error)); }
    finally { await list.refetch(); }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col wt-print-root">
      <header className="h-14 border-b border-border flex items-center justify-between px-4 shrink-0 wt-no-print">
        <div className="flex items-center gap-3 min-w-0">
          <Logo />
          <span className="text-muted-foreground/30">|</span>
          <span className="text-sm font-medium truncate">Customer Portal · Management{customer?.name ? ` · ${customer.name}` : ""}</span>
        </div>
        <span className="text-xs text-muted-foreground">{user?.full_name} · {membershipRoleName} · {activeOrg.name}</span>
        <Link to="/" className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 shrink-0">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to App
        </Link>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-56 border-r border-border bg-sidebar flex flex-col shrink-0 wt-no-print">
          <nav className="flex-1 overflow-y-auto p-2 space-y-0.5" aria-label="Portal">
            {PORTAL_NAV.map((item) => {
              const active = item.end
                ? location.pathname === item.to
                : location.pathname.startsWith(item.to) ||
                  (item.to === "/portal/documents" && location.pathname.startsWith("/portal/reports"));
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-2.5 h-9 text-sm font-medium transition-colors",
                    active ? "bg-primary/10 text-primary" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 overflow-y-auto p-6 wt-print-region">
          <div className="space-y-4 mb-6">
            <h1 className="text-xl font-semibold">Customer portal management</h1>
            <form onSubmit={addCustomer} className="flex gap-2 flex-wrap">
              <Input className="max-w-xs" aria-label="Customer name" placeholder="New customer company name" required value={name} onChange={e => setName(e.target.value)} />
              <Button disabled={creating.isLoading || !activeOrgId || !name.trim()}>Create customer</Button>
            </form>
            {notice && <p role="status">{notice}</p>}
            {list.isError && <p role="alert">{errorMessage(list.error)}</p>}
            {list.isFetching && <p>Loading customers…</p>}
            <div className="flex gap-2 flex-wrap items-center">
              <select aria-label="Select customer" className="border border-border rounded bg-background p-2" value={customer?.id || ""} onChange={e => setSelectedId(e.target.value)}>
                <option value="">Select customer</option>
                {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <Button variant="outline" disabled={page === 1} onClick={() => {setSelectedId("");setPage(p => p-1);}}>Previous</Button>
              <span>Page {page}</span>
              <Button variant="outline" disabled={customers.length < 50} onClick={() => {setSelectedId("");setPage(p => p+1);}}>Next</Button>
            </div>
            {!customer && !list.isFetching && !list.isError && <p className="text-muted-foreground text-sm">{customers.length ? "Select a customer to manage invitations." : "No customers on this page. Create a customer to get started."}</p>}
            {customer && <CustomerManagement key={customer.id} customer={customer} role={membershipRoleName} />}
          </div>
          {customer && <PortalCustomerContext.Provider value={customer}>
            <p className="text-sm text-muted-foreground mb-4">Business workspace preview — work orders, documents and other business records are not connected to the backend yet.</p>
            <Outlet key={customer.id} />
          </PortalCustomerContext.Provider>}
        </main>
      </div>
    </div>
  );
}