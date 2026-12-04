import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Grid2X2, Package, ClipboardList, MessageSquare, ChartNoAxesColumn, UserRound, BookOpen, X } from 'lucide-react'

const links = [
  { to: '/farmer/dashboard', label: 'Overview', icon: Grid2X2, end: true },
  { to: '/farmer/products', label: 'My products', icon: Package },
  { to: '/farmer/inquiries', label: 'Inquiries', icon: ClipboardList },
  { to: '/farmer/messages', label: 'Messages', icon: MessageSquare },
  { to: '/farmer/performance', label: 'Performance', icon: ChartNoAxesColumn },
  { to: '/farmer/profile', label: 'Farm profile', icon: UserRound },
  { to: '/pages', label: 'All pages', icon: BookOpen },
]

export default function FarmerSidebar() {
  const [supportOpen, setSupportOpen] = useState(false)
  return <>
    <aside className="farmer-sidebar">
      <NavLink to="/farmer/dashboard" className="farmer-brand"><img src="/logos/AgriConnect-Rwanda.png" alt="AgriConnect Rwanda" /></NavLink>
      <div className="farmer-nav-label">YOUR WORKSPACE</div>
      <nav className="farmer-nav" aria-label="Farmer workspace">
        {links.map(({ to, label, icon: Icon, end }) => <NavLink end={end} key={label} to={to} title={label} aria-label={label} className={({ isActive }) => `farmer-nav-link${isActive ? ' active' : ''}`}><Icon size={14} /><span>{label}</span></NavLink>)}
      </nav>
      <div className="farmer-sidebar-bottom">
        <section className="farmer-support"><strong>Here to help you grow.</strong><span>Visit our help centre</span><button onClick={() => setSupportOpen(true)}>Get support <span>→</span></button></section>
        <div className="farmer-language">Kinyarwanda / &nbsp; EN</div>
      </div>
    </aside>
    {supportOpen && <div className="farmer-modal-backdrop" onMouseDown={() => setSupportOpen(false)}><div className="farmer-modal" role="dialog" aria-modal="true" onMouseDown={event => event.stopPropagation()}><button className="farmer-modal-close" onClick={() => setSupportOpen(false)} aria-label="Close"><X size={17}/></button><h2>Farmer support</h2><p>Tell us what you need help with and our support team will be in touch.</p><textarea placeholder="How can we help?" aria-label="Support message"/><button className="farmer-primary" onClick={() => setSupportOpen(false)}>Send request</button></div></div>}
  </>
}
