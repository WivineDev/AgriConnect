import { NavLink } from 'react-router-dom'
import { BookOpen, Boxes, Flag, Grid2X2, Settings2, ShieldCheck, Users } from 'lucide-react'

const primaryLinks = [
  { to:'/admin/dashboard', label:'Overview', icon:Grid2X2, end:true },
  { to:'/admin/users', label:'Users', icon:Users },
  { to:'/admin/farmer-verification', label:'Verification', icon:ShieldCheck },
  { to:'/admin/product-moderation', label:'Products', icon:Boxes },
]
const secondaryLinks = [
  { to:'/admin/categories', label:'Categories', icon:Boxes },
  { to:'/admin/reports-safety', label:'Reports & safety', icon:Flag },
  { to:'/admin/settings', label:'Settings', icon:Settings2 },
  { to:'/pages', label:'All pages', icon:BookOpen },
]

export default function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <NavLink to="/admin/dashboard" className="admin-brand"><img src="/logos/AgriConnect-Rwanda.png" alt="AgriConnect Rwanda"/></NavLink>
      <span className="admin-nav-label">WORKSPACE</span>
      <nav className="admin-nav" aria-label="Administration workspace">
        {primaryLinks.map(({ to, label, icon: Icon, end }) => <NavLink end={end} key={label} to={to} title={label} aria-label={label} className={({ isActive }) => `admin-nav-link${isActive ? ' active' : ''}`}><Icon size={15}/><span>{label}</span></NavLink>)}
        {secondaryLinks.map(({ to, label, icon: Icon }) => <NavLink key={label} to={to} title={label} aria-label={label} className={({ isActive }) => `admin-nav-link${isActive ? ' active' : ''}`}><Icon size={15}/><span>{label}</span></NavLink>)}
      </nav>
      <div className="admin-sidebar-footer">AgriConnect team</div>
    </aside>
  )
}
