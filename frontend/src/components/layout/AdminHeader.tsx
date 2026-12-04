import { useState } from 'react'
import { Bell, ChevronDown, Search } from 'lucide-react'

export default function AdminHeader() {
  const [open, setOpen] = useState<'help' | 'notifications' | 'profile' | null>(null)
  return (
    <header className="admin-header">
      <span className="admin-workspace-name">Administration</span>
      <label className="admin-header-search"><Search size={12}/><input aria-label="Search administration" placeholder="Search anything..."/></label>
      <div className="admin-header-actions">
        <button type="button">EN <ChevronDown size={10}/></button>
        <button type="button" onClick={() => setOpen(open === 'help' ? null : 'help')}>Help</button>
        <button type="button" onClick={() => setOpen(open === 'notifications' ? null : 'notifications')}>Notifications <span className="admin-notification-dot">•</span></button>
        <button type="button" className="admin-user-button" onClick={() => setOpen(open === 'profile' ? null : 'profile')}>Admin</button>
      </div>
      {open === 'help' && <div className="admin-header-popover"><strong>Administration help</strong><p>Use the sidebar to review platform users, farmer applications, and product listings.</p></div>}
      {open === 'notifications' && <div className="admin-header-popover"><strong><Bell size={13}/> Notifications</strong><p>There are pending farmer applications and product listings awaiting review.</p></div>}
      {open === 'profile' && <div className="admin-header-popover"><strong>Administrator</strong><p>AgriConnect platform team</p></div>}
    </header>
  )
}
