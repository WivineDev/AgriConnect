import { useMemo, useState, type FormEvent } from 'react'
import { ArrowDownToLine, ChevronDown, MoreHorizontal, Search } from 'lucide-react'
import AdminDialog from '../../components/admin/AdminDialog'
import AdminToast from '../../components/admin/AdminToast'
import { useAdminWorkspace } from '../../hooks/useAdminWorkspace'
import { downloadCsv } from '../../utils/downloadCsv'
import type { AdminRole, AdminUser } from '../../types/admin.types'
import { initialAdminUsers } from '../../data/adminWorkspace'

type UserTab = 'All users' | 'Farmers' | 'Buyers' | 'Administrators'
type DialogMode = 'view' | 'edit' | 'invite' | 'status' | null
type UserDraft = Pick<AdminUser, 'name' | 'email' | 'phone' | 'role' | 'district'>
const blankDraft: UserDraft = { name:'', email:'', phone:'', role:'Buyer', district:'' }
export default function UserManagement() {
  const { users, setUserStatus, updateUser, addUser } = useAdminWorkspace()
  const [activeTab, setActiveTab] = useState<UserTab>('All users')
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('All roles')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [districtFilter, setDistrictFilter] = useState('District')
  const [page, setPage] = useState(1)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [dialog, setDialog] = useState<DialogMode>(null)
  const [selected, setSelected] = useState<AdminUser | null>(null)
  const [draft, setDraft] = useState<UserDraft>(blankDraft)
  const [message, setMessage] = useState('')
  const pageSize = 8
  const filteredUsers = useMemo(() => users.filter(user => {
    const tabMatches = activeTab === 'All users' || (activeTab === 'Administrators' ? user.role === 'Administrator' : user.role === activeTab.slice(0, -1))
    const roleMatches = roleFilter === 'All roles' || user.role === roleFilter
    const statusMatches = statusFilter === 'All statuses' || user.status === statusFilter
    const districtMatches = districtFilter === 'District' || user.district === districtFilter
    const query = search.trim().toLowerCase()
    return tabMatches && roleMatches && statusMatches && districtMatches &&
      (!query || `${user.name} ${user.email} ${user.phone}`.toLowerCase().includes(query))
  }), [users, activeTab, roleFilter, statusFilter, districtFilter, search])
  const pages = Math.max(1, Math.ceil(filteredUsers.length / pageSize))
  const visibleUsers = filteredUsers.slice((page - 1) * pageSize, page * pageSize)
  const countForRole = (role: AdminRole, total: number) => total + users.filter(user => user.role === role).length - initialAdminUsers.filter(user => user.role === role).length
  const tabCounts: Record<UserTab, string> = {
    'All users':(12482 + users.length - initialAdminUsers.length).toLocaleString(),
    Farmers:countForRole('Farmer', 3648).toLocaleString(),
    Buyers:countForRole('Buyer', 8819).toLocaleString(),
    Administrators:countForRole('Administrator', 15).toLocaleString(),
  }
  const resetPage = () => setPage(1)
  const showDialog = (mode: DialogMode, user?: AdminUser) => {
    setOpenMenu(null)
    setSelected(user ?? null)
    setDraft(user ? { name:user.name, email:user.email, phone:user.phone, role:user.role === 'Administrator' ? 'Buyer' : user.role, district:user.district } : blankDraft)
    setDialog(mode)
  }
  const submitUser = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (dialog === 'invite') {
      addUser({
        ...draft,
        id:`usr-${Date.now()}`,
        joined:'Today',
        status:'Active',
        verification:draft.role === 'Farmer' ? 'Pending' : null,
        image:'/images/farmers/marie.jpg',
      })
      setMessage('User invited to AgriConnect.')
    } else if (selected) {
      updateUser(selected.id, draft)
      setMessage('User details updated.')
    }
    setDialog(null)
  }
  const confirmStatus = () => {
    if (!selected) return
    setUserStatus(selected.id, selected.status === 'Active' ? 'Suspended' : 'Active')
    setMessage(selected.status === 'Active' ? 'User suspended.' : 'User reactivated.')
    setDialog(null)
  }
  const exportUsers = () => {
    downloadCsv('agriconnect-users.csv', [['Name','Email','Phone','Role','District','Joined','Status'], ...filteredUsers.map(user => [user.name,user.email,user.phone,user.role,user.district,user.joined,user.status])])
    setMessage('User list downloaded.')
  }
  const updateFilter = (setter: (value: string) => void, value: string) => { setter(value); resetPage() }

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div><span className="admin-breadcrumb">OPERATIONS / USER MANAGEMENT</span><h1>User management</h1><p>Manage accounts, permissions, and community access.</p></div>
        <button className="admin-primary-button" onClick={() => showDialog('invite')}>+ Invite user</button>
      </div>
      <div className="admin-user-tabs" role="tablist" aria-label="User role">
        {(['All users','Farmers','Buyers','Administrators'] as UserTab[]).map(tab => <button key={tab} role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? 'active' : ''} onClick={() => { setActiveTab(tab); resetPage() }}><span>{tab}</span><strong>{tabCounts[tab]}</strong></button>)}
      </div>
      <section className="admin-panel admin-users-panel">
        <div className="admin-users-controls">
          <label className="admin-user-search"><Search size={12}/><input aria-label="Search users" placeholder="Search by name, email, or phone" value={search} onChange={event => updateFilter(setSearch, event.target.value)}/></label>
          <label className="admin-select-wrap"><select aria-label="Filter by role" value={roleFilter} onChange={event => updateFilter(setRoleFilter, event.target.value)}><option>All roles</option><option>Farmer</option><option>Buyer</option><option>Administrator</option></select><ChevronDown size={12}/></label>
          <label className="admin-select-wrap"><select aria-label="Filter by status" value={statusFilter} onChange={event => updateFilter(setStatusFilter, event.target.value)}><option>All statuses</option><option>Active</option><option>Suspended</option></select><ChevronDown size={12}/></label>
          <label className="admin-select-wrap"><select aria-label="Filter by district" value={districtFilter} onChange={event => updateFilter(setDistrictFilter, event.target.value)}><option>District</option>{Array.from(new Set(users.map(user => user.district))).sort().map(district => <option key={district}>{district}</option>)}</select><ChevronDown size={12}/></label>
          <button className="admin-icon-button admin-users-export" aria-label="Export users" onClick={exportUsers}><ArrowDownToLine size={15}/></button>
        </div>
        <div className="admin-users-table-wrap">
          <div className="admin-users-table">
            <div className="admin-user-row admin-user-table-head"><span>NAME / CONTACT</span><span>ROLE</span><span>DISTRICT</span><span>JOINED</span><span>STATUS</span><span>VERIFICATION</span><span></span></div>
            {visibleUsers.map(user => <div className="admin-user-row" key={user.id}>
              <div className="admin-user-name"><strong>{user.name}</strong><small>{user.email}</small></div>
              <span>{user.role === 'Administrator' ? 'Admin' : user.role}</span><span>{user.district}</span><span>{user.joined}</span>
              <span><em className={`admin-status-pill ${user.status.toLowerCase()}`}>{user.status}</em></span>
              <span>{user.verification ? <em className={`admin-status-pill ${user.verification.toLowerCase()}`}>{user.verification}</em> : '—'}</span>
              <div className="admin-user-actions">
                <button aria-label={`Actions for ${user.name}`} onClick={() => setOpenMenu(openMenu === user.id ? null : user.id)}><MoreHorizontal size={17}/></button>
                {openMenu === user.id && <div className="admin-action-menu">
                  <button onClick={() => showDialog('view', user)}>View details</button>
                  {user.role !== 'Administrator' && <button onClick={() => showDialog('edit', user)}>Edit user</button>}
                  <button className={user.status === 'Active' ? 'danger' : ''} onClick={() => showDialog('status', user)}>{user.status === 'Active' ? 'Suspend user' : 'Reactivate user'}</button>
                </div>}
              </div>
            </div>)}
            {!visibleUsers.length && <div className="admin-table-empty">No users match these search and filter options.</div>}
          </div>
        </div>
        <div className="admin-users-footer"><span>Showing {filteredUsers.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filteredUsers.length)} of {activeTab === 'All users' && !search && roleFilter === 'All roles' && statusFilter === 'All statuses' && districtFilter === 'District' ? '12,482' : filteredUsers.length.toLocaleString()} users</span><div><button disabled={page === 1} onClick={() => setPage(value => value - 1)}>← Previous</button><button disabled={page >= pages} onClick={() => setPage(value => value + 1)}>Next →</button></div></div>
      </section>
      <AdminToast message={message} onClose={() => setMessage('')}/>
      {dialog === 'view' && selected && <AdminDialog title="User details" onClose={() => setDialog(null)}>
        <div className="admin-user-detail"><img src={selected.image} alt=""/><div><strong>{selected.name}</strong><span>{selected.role}</span></div></div>
        <dl className="admin-detail-list"><div><dt>Email</dt><dd>{selected.email}</dd></div><div><dt>Phone</dt><dd>{selected.phone}</dd></div><div><dt>District</dt><dd>{selected.district}</dd></div><div><dt>Joined</dt><dd>{selected.joined}</dd></div><div><dt>Account status</dt><dd>{selected.status}</dd></div></dl>
        <button className="admin-primary-button full-width" onClick={() => setDialog(null)}>Done</button>
      </AdminDialog>}
      {(dialog === 'edit' || dialog === 'invite') && <AdminDialog title={dialog === 'invite' ? 'Invite user' : 'Edit user'} onClose={() => setDialog(null)}>
        <p className="admin-dialog-description">{dialog === 'invite' ? 'Add a member to the AgriConnect community.' : 'Update this user’s contact and account details.'}</p>
        <form className="admin-modal-form" onSubmit={submitUser}>
          <label>Full name<input required minLength={2} value={draft.name} onChange={event => setDraft(value => ({ ...value, name:event.target.value }))}/></label>
          <label>Email address<input required type="email" value={draft.email} onChange={event => setDraft(value => ({ ...value, email:event.target.value }))}/></label>
          <label>Phone number<input required value={draft.phone} onChange={event => setDraft(value => ({ ...value, phone:event.target.value }))}/></label>
          <label>Role<select value={draft.role === 'Administrator' ? 'Buyer' : draft.role} onChange={event => setDraft(value => ({ ...value, role:event.target.value as AdminRole }))}><option>Farmer</option><option>Buyer</option></select></label>
          <label>District<input required value={draft.district} onChange={event => setDraft(value => ({ ...value, district:event.target.value }))}/></label>
          <div className="admin-modal-actions"><button type="button" className="admin-outline-button" onClick={() => setDialog(null)}>Cancel</button><button className="admin-primary-button" type="submit">{dialog === 'invite' ? 'Invite user' : 'Save changes'}</button></div>
        </form>
      </AdminDialog>}
      {dialog === 'status' && selected && <AdminDialog title={selected.status === 'Active' ? 'Suspend this user?' : 'Reactivate this user?'} onClose={() => setDialog(null)}>
        <p className="admin-dialog-description">{selected.status === 'Active' ? `${selected.name} will no longer be able to access their AgriConnect account.` : `${selected.name} will regain access to their AgriConnect account.`}</p>
        <div className="admin-modal-actions"><button className="admin-outline-button" onClick={() => setDialog(null)}>Cancel</button><button className={selected.status === 'Active' ? 'admin-danger-button' : 'admin-primary-button'} onClick={confirmStatus}>{selected.status === 'Active' ? 'Suspend user' : 'Reactivate user'}</button></div>
      </AdminDialog>}
    </div>
  )
}
