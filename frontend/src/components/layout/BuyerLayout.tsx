import { Outlet } from 'react-router-dom'
import BuyerSidebar from './BuyerSidebar'
import BuyerHeader from './BuyerHeader'

export default function BuyerLayout() {
  return (
    <div className="buyer-shell">
      <BuyerSidebar />
      <div className="buyer-main">
        <BuyerHeader />
        <main className="buyer-content"><Outlet /></main>
      </div>
    </div>
  )
}
