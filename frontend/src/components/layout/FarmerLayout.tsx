import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import FarmerSidebar from './FarmerSidebar'
import FarmerHeader from './FarmerHeader'
import '../../styles/farmer.css'

export default function FarmerLayout() {
  return (
    <div className="farmer-shell">
      <FarmerSidebar />
      <div className="farmer-main">
        <FarmerHeader />
        <main className="farmer-content"><Suspense fallback={<div className="farmer-page-loading">Loading your workspace…</div>}><Outlet /></Suspense></main>
      </div>
    </div>
  )
}
