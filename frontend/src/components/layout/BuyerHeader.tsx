import { useState } from 'react'
import { Search, ChevronDown } from 'lucide-react'

export default function BuyerHeader() {
  const [menu, setMenu] = useState<'language' | 'notifications' | 'profile' | null>(null)
  return (
    <header className="buyer-header">
      <div className="buyer-header-left">Buyer workspace</div>
      <label className="buyer-search"><Search size={14} /><input aria-label="Search" placeholder="Search anything..." /></label>
      <div className="buyer-header-actions">
        <button className="header-menu-trigger" onClick={() => setMenu(menu === 'language' ? null : 'language')}>EN <ChevronDown size={12} /></button>
        <button className="header-link">Help</button>
        <button className="header-menu-trigger notification-trigger" aria-label="Notifications" onClick={() => setMenu(menu === 'notifications' ? null : 'notifications')}><span>Notifications</span><ChevronDown size={12} /></button>
        <button className="buyer-profile" onClick={() => setMenu(menu === 'profile' ? null : 'profile')}>Jean M. <ChevronDown size={12} /></button>
      </div>
      {menu === 'language' && <div className="header-popover language-popover"><button>English</button><button>Kinyarwanda</button></div>}
      {menu === 'notifications' && <div className="header-popover notifications-popover"><strong>Notifications</strong><p>Your tomatoes inquiry has a new response.</p></div>}
      {menu === 'profile' && <div className="header-popover profile-popover"><button>View account</button><button>Sign out</button></div>}
    </header>
  )
}
