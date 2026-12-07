import { useState } from 'react'
import { ArrowDownToLine, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import AdminToast from '../../components/admin/AdminToast'
import { useAdminWorkspace } from '../../hooks/useAdminWorkspace'
import { downloadCsv } from '../../utils/downloadCsv'
import { initialAdminUsers } from '../../data/adminWorkspace'
import { useReports } from '../../hooks/useReports'

const growthData = [
  { month:'Jan', farmers:800, buyers:560 },
  { month:'Feb', farmers:1050, buyers:760 },
  { month:'Mar', farmers:930, buyers:650 },
  { month:'Apr', farmers:1380, buyers:990 },
  { month:'May', farmers:1650, buyers:1200 },
  { month:'Jun', farmers:1780, buyers:1300 },
]

export default function AdminOverview() {
  const { users, applications, moderationProducts } = useAdminWorkspace()
  const { reports } = useReports()
  const [message, setMessage] = useState('')
  const totalUsers = 12482 + users.length - initialAdminUsers.length
  const verifiedFarmers = 3648 + applications.filter(application => application.status === 'Approved').length
  const activeListings = 248 + moderationProducts.filter(product => product.status === 'Approved').length
  const pendingFarmers = applications.filter(application => application.status === 'Pending review' || application.status === 'Under review').length
  const pendingProducts = moderationProducts.filter(product => product.status === 'Pending review').length
  const openReports = reports.filter(report => report.status === 'pending' || report.status === 'under_review').length
  const exportReport = () => {
    downloadCsv('agriconnect-platform-report.csv', [
      ['Metric', 'Value'],
      ['Total users', String(totalUsers)],
      ['Verified farmers', String(verifiedFarmers)],
      ['Active listings', String(activeListings)],
      ['Open inquiries', '1842'],
      ['Open reports', String(openReports)],
      ['Pending farmer verifications', String(pendingFarmers)],
      ['Pending product approvals', String(pendingProducts)],
    ])
    setMessage('Platform report downloaded.')
  }

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div><span className="admin-breadcrumb">OPERATIONS / PLATFORM OVERVIEW</span><h1>Platform overview</h1><p>A healthy marketplace starts with a connected community.</p></div>
        <button className="admin-outline-button admin-export-button" onClick={exportReport}><ArrowDownToLine size={13}/> Export report</button>
      </div>
      <section className="admin-metric-grid">
        <article className="admin-metric-card"><span>Total users</span><strong>{totalUsers.toLocaleString()}</strong><small>→ 12.4% vs. last month</small></article>
        <article className="admin-metric-card"><span>Verified farmers</span><strong>{verifiedFarmers.toLocaleString()}</strong><small>→ 12.4% vs. last month</small></article>
        <article className="admin-metric-card"><span>Active listings</span><strong>{activeListings.toLocaleString()}</strong><small>→ 12.4% vs. last month</small></article>
        <article className="admin-metric-card"><span>Open inquiries</span><strong>1,842</strong><small>→ 12.4% vs. last month</small></article>
      </section>
      <section className="admin-overview-grid">
        <article className="admin-panel admin-growth-panel">
          <div className="admin-panel-heading"><div><h2>Community growth</h2><p>New accounts across the platform</p></div><select aria-label="Community growth period" defaultValue="6"><option value="6">Last 6 months</option><option value="12">Last 12 months</option></select></div>
          <div className="admin-growth-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={growthData} margin={{ top:8, right:6, left:0, bottom:0 }} barCategoryGap="16%">
                <CartesianGrid vertical={false} stroke="#dfe6df"/>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill:'#69786e', fontSize:10 }}/>
                <YAxis axisLine={false} tickLine={false} tick={{ fill:'#69786e', fontSize:9 }} ticks={[0,500,1000,1500]} domain={[0,1800]} width={45}/>
                <Tooltip cursor={{ fill:'#edf3ed' }} contentStyle={{ border:'1px solid #dfe6df', borderRadius:7, fontSize:11 }}/>
                <Bar dataKey="farmers" name="Farmers" fill="#176047" radius={[4,4,0,0]} maxBarSize={28}/>
                <Bar dataKey="buyers" name="Buyers" fill="#c5d6a5" radius={[4,4,0,0]} maxBarSize={28}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="admin-chart-legend"><span>Farmers</span><span>Buyers</span></div>
        </article>
        <article className="admin-panel admin-attention-panel">
          <h2>Needs your attention</h2><p>Keep the marketplace trusted and fresh.</p>
          <div className="admin-attention-row"><div><span>Farmer verifications</span><Link to="/admin/farmer-verification">Review applications <ArrowRight size={11}/></Link></div><strong>{pendingFarmers}</strong></div>
          <div className="admin-attention-row"><div><span>Product approvals</span><Link to="/admin/product-moderation">Review products <ArrowRight size={11}/></Link></div><strong>{pendingProducts}</strong></div>
          <div className="admin-attention-row"><div><span>Open reports</span><Link to="/admin/reports-safety">Resolve cases <ArrowRight size={11}/></Link></div><strong>{String(openReports).padStart(2, '0')}</strong></div>
        </article>
      </section>
      <section className="admin-overview-grid admin-bottom-grid">
        <article className="admin-panel admin-queue-panel">
          <div className="admin-panel-heading"><h2>Latest moderation queue</h2><Link to="/admin/product-moderation">View all <ArrowRight size={11}/></Link></div>
          <div className="admin-queue-table">
            <div className="admin-queue-row admin-table-heading"><span>ITEM</span><span>SUBMITTED BY</span><span>TYPE</span><span>PRIORITY</span></div>
            <div className="admin-queue-row"><strong>Fresh green peppers</strong><span>Emmanuel N.</span><span>Product</span><em>Normal</em></div>
            <div className="admin-queue-row"><strong>Gicumbi Dairy Farm</strong><span>Claudine M.</span><span>Verification</span><em className="high-priority">High</em></div>
            <div className="admin-queue-row"><strong>Listing #AG-8291</strong><span>Buyer report</span><span>Report</span><em className="high-priority">High</em></div>
          </div>
        </article>
        <article className="admin-panel admin-activity-panel">
          <h2>Recent activity</h2>
          <ul>
            <li><strong>Farmer profile approved</strong><span>Gisagara Cooperative · 10 min ago</span></li>
            <li><strong>Product listing removed</strong><span>Duplicate listing · 28 min ago</span></li>
            <li><strong>New admin invited</strong><span>Operations team · 1 hour ago</span></li>
            <li><strong>Category updated</strong><span>Vegetables · 2 hours ago</span></li>
          </ul>
        </article>
      </section>
      <AdminToast message={message} onClose={() => setMessage('')}/>
    </div>
  )
}
