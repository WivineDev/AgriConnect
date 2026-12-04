import { useState } from 'react'
import { Bell, ChevronDown, Search } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function FarmerHeader() {
  const [open, setOpen] = useState<'language' | 'help' | 'notifications' | 'profile' | null>(null)
  return <header className="farmer-header">
    <span className="farmer-workspace-name">Farmer workspace</span>
    <label className="farmer-search"><Search size={12}/><input aria-label="Search farmer workspace" placeholder="Search anything..."/></label>
    <div className="farmer-header-actions">
      <button onClick={() => setOpen(open === 'language' ? null : 'language')}>EN <ChevronDown size={10}/></button>
      <button onClick={() => setOpen(open === 'help' ? null : 'help')}>Help</button>
      <button onClick={() => setOpen(open === 'notifications' ? null : 'notifications')}>Notifications <ChevronDown size={10}/></button>
      <button className="farmer-user-menu" onClick={() => setOpen(open === 'profile' ? null : 'profile')}>Marie U. <ChevronDown size={10}/></button>
    </div>
    {open === 'language' && <div className="farmer-popover language"><button>English</button><button>Kinyarwanda</button></div>}
    {open === 'help' && <div className="farmer-popover help"><strong>Farmer help</strong><p>Visit the support card in your workspace for assistance with products and inquiries.</p></div>}
    {open === 'notifications' && <div className="farmer-popover notifications"><strong><Bell size={13}/> Notifications</strong><p>You have 2 new buyer inquiries waiting for a response.</p></div>}
    {open === 'profile' && <div className="farmer-popover profile"><Link to="/farmer/profile">Farm profile</Link><Link to="/buyer/settings">Account settings</Link></div>}
  </header>
}
