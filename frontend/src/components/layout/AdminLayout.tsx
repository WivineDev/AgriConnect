import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'
import AdminHeader from './AdminHeader'
import '../../styles/admin.css'

export default function AdminLayout() {
  return (
    <div className="admin-shell">
      <AdminSidebar/>
      <div className="admin-main">
        <AdminHeader/>
        <main className="admin-content"><Suspense fallback={<div className="admin-loading">Loading administration...</div>}><Outlet/></Suspense></main>
      </div>
    </div>
  )
}
