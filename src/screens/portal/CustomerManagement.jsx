import React, { useState } from 'react';
import { useManagementInvitationsQuery, useCreateManagementInvitationMutation, useManageCustomerInvitationMutation } from '@/store/api/customerManagementApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const errorMessage = (error) => error?.data?.error?.message || error?.data?.message || error?.error || 'Request failed. Please retry.';

export default function CustomerManagement({ customer, role }) {
  const [page, setPage] = useState(1);
  const [email, setEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('FIELD_MANAGER');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const list = useManagementInvitationsQuery({ customerId: customer.id, page });
  const [create] = useCreateManagementInvitationMutation();
  const [manage] = useManageCustomerInvitationMutation();
  const rows = list.currentData?.data?.invitations || [];
  async function execute(fn) {
    setBusy(true); setNotice('');
    try { await fn(); setNotice('Request completed.'); }
    catch (error) { setNotice(errorMessage(error)); }
    finally { await list.refetch(); setBusy(false); }
  }
  return <section className="space-y-4 border border-border rounded-lg p-4">
    <h2 className="font-semibold">Customer invitations — {customer.name}</h2>
    {!customer.isActive ? <p>Inactive customer. Invitations are unavailable.</p> : <form className="flex flex-wrap gap-2" onSubmit={e => { e.preventDefault(); execute(async () => { await create({ customerId: customer.id, email: email.trim(), role: inviteRole }).unwrap(); setEmail(''); }); }}>
      <Input className="max-w-xs" type="email" required aria-label="Invite email" placeholder="Customer email" value={email} onChange={e => setEmail(e.target.value)} />
      <select aria-label="Customer role" className="rounded border border-border bg-background px-2" value={inviteRole} onChange={e => setInviteRole(e.target.value)}>
        {role !== 'Project Manager' && <option value="ADMIN">Customer admin</option>}
        <option value="FIELD_MANAGER">Field manager</option><option value="VIEWER">Viewer</option>
      </select>
      <Button disabled={busy}>Send invitation</Button>
    </form>}
    {notice && <p role="status" className="text-sm">{notice}</p>}
    {list.isFetching && <p>Loading invitations…</p>}
    {list.isError && <p role="alert">{errorMessage(list.error)}</p>}
    {!list.isFetching && !list.isError && !rows.length && <p className="text-sm text-muted-foreground">No invitations on this page.</p>}
    {rows.map(row => <div key={row.id} className="flex flex-wrap items-center gap-2 border-t border-border py-2 text-sm">
      <span className="flex-1">{row.email} · {row.role} · {row.status}</span>
      {customer.isActive && row.canManage && ['PENDING','EXPIRED'].includes(row.status) && <>{['resend','revoke'].map(action => <Button key={action} type="button" variant="outline" disabled={busy} onClick={() => execute(() => manage({ customerId: customer.id, invitationId: row.id, action }).unwrap())}>{action === 'resend' ? 'Resend' : 'Revoke'}</Button>)}</>}
    </div>)}
    <div className="flex gap-2 items-center"><Button variant="outline" disabled={page === 1 || busy} onClick={() => setPage(p => p-1)}>Previous</Button><span>Page {page}</span><Button variant="outline" disabled={rows.length < 50 || busy} onClick={() => setPage(p => p+1)}>Next</Button></div>
  </section>;
}
