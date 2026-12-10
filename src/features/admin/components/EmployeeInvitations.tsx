import React,{useState} from 'react';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Dialog,DialogContent,DialogHeader,DialogTitle,DialogDescription,DialogFooter} from '@/components/ui/dialog';
import SectionCard from '@/components/ui/shared/SectionCard';
import {useEmployeeInvitationsQuery,useCreateEmployeeInvitationMutation,useManageEmployeeInvitationMutation} from '@/store/api/employeeInvitationsApi';
const grants={OWNER:['ADMIN','MANAGER','ACCOUNTING','SUPERVISOR','EMPLOYEE','VIEWER'],ADMIN:['MANAGER','ACCOUNTING','SUPERVISOR','EMPLOYEE','VIEWER'],MANAGER:['SUPERVISOR','EMPLOYEE','VIEWER']};
const names={ADMIN:'Administrator',MANAGER:'Operations Manager',ACCOUNTING:'Accounting',SUPERVISOR:'Supervisor',EMPLOYEE:'Employee',VIEWER:'Viewer'};
const message=e=>e?.data?.error?.message||e?.data?.message||e?.error||'Request failed. Please retry.';
export default function EmployeeInvitations({organizationId,role}){
 const roles=grants[role]||[];
 const [page,setPage]=useState(1),[open,setOpen]=useState(false),[email,setEmail]=useState(''),[selected,setSelected]=useState('EMPLOYEE'),[notice,setNotice]=useState(''),[error,setError]=useState('');
 const query=useEmployeeInvitationsQuery({organizationId,page},{skip:!organizationId||!roles.length,refetchOnMountOrArgChange:true});
 const [create,creating]=useCreateEmployeeInvitationMutation();
 const [manage,managing]=useManageEmployeeInvitationMutation();
 const rows=query.currentData?.data?.invitations||[];
 const busy=creating.isLoading||managing.isLoading;
 async function submit(e){e.preventDefault();setError('');setNotice('');try{await create({organizationId,email:email.trim(),role:selected}).unwrap();setOpen(false);setEmail('');setNotice('Invitation sent.');if(page===1)query.refetch();else setPage(1);}catch(e){setError(message(e));query.refetch();}}
 async function action(id,kind){if(kind==='revoke'&&!window.confirm('Revoke this invitation?'))return;setError('');setNotice('');try{await manage({organizationId,id,action:kind}).unwrap();setNotice(kind==='resend'?'Invitation resent.':'Invitation revoked.');}catch(e){setError(message(e));}finally{query.refetch();}}
 if(!roles.length)return <SectionCard title="Employee invitations"><p className="text-sm text-muted-foreground">Your role cannot manage invitations.</p></SectionCard>;
 return <SectionCard title="Employee invitations" description="Invite and manage access to this organization." actions={<Button size="sm" disabled={!organizationId||busy} onClick={()=>{setError('');setOpen(true);}}>Invite member</Button>}>
 {notice&&<p role="status" className="mb-3 text-sm">{notice}</p>}{error&&!open&&<p role="alert" className="mb-3 text-sm text-destructive">{error}</p>}
 {query.isError?<div className="space-y-2"><p role="alert" className="text-sm text-destructive">{message(query.error)}</p><Button variant="outline" onClick={()=>query.refetch()}>Retry</Button></div>:query.isFetching?<p className="text-sm text-muted-foreground">Loading invitations…</p>:!rows.length?<p className="text-sm text-muted-foreground">No invitations on this page.</p>:<div className="overflow-x-auto"><table className="w-full text-sm text-left"><thead><tr className="border-b"><th className="p-2">Email</th><th className="p-2">Role</th><th className="p-2">Status</th><th className="p-2">Expires</th><th className="p-2">Actions</th></tr></thead><tbody>{rows.map(row=><tr key={row.id} className="border-b"><td className="p-2">{row.email}</td><td className="p-2">{names[row.role]||row.role}</td><td className="p-2">{row.status}</td><td className="p-2">{new Date(row.expiresAt).toLocaleString()}</td><td className="p-2 whitespace-nowrap">{row.canManage&&['PENDING','EXPIRED'].includes(row.status)&&<><Button size="sm" variant="outline" disabled={busy} onClick={()=>action(row.id,'resend')}>Resend</Button> <Button size="sm" variant="ghost" disabled={busy} onClick={()=>action(row.id,'revoke')}>Revoke</Button></>}</td></tr>)}</tbody></table></div>}
 <div className="flex items-center justify-end gap-2 mt-4"><Button variant="outline" size="sm" disabled={page===1||query.isFetching||busy} onClick={()=>setPage(p=>p-1)}>Previous</Button><span className="text-xs">Page {page}</span><Button variant="outline" size="sm" disabled={rows.length<50||query.isFetching||busy||page>=10000} onClick={()=>setPage(p=>p+1)}>Next</Button></div>
 <Dialog open={open} onOpenChange={v=>{if(!busy)setOpen(v);}}><DialogContent><DialogHeader><DialogTitle>Invite team member</DialogTitle><DialogDescription>Send an invitation to join the active organization.</DialogDescription></DialogHeader><form onSubmit={submit} className="space-y-4"><div><Label htmlFor="invite-email">Email</Label><Input id="invite-email" type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></div><div><Label htmlFor="invite-role">Role</Label><select id="invite-role" className="w-full rounded-md border bg-background p-2 text-sm" value={selected} onChange={e=>setSelected(e.target.value)}>{roles.map(r=><option key={r} value={r}>{names[r]}</option>)}</select></div>{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}<DialogFooter><Button type="submit" disabled={busy||!roles.includes(selected)}>{busy?'Sending…':'Send invitation'}</Button></DialogFooter></form></DialogContent></Dialog>
 </SectionCard>;
}
