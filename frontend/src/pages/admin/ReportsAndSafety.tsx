import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Flag, Search, ShieldCheck } from 'lucide-react'
import AdminToast from '../../components/admin/AdminToast'
import { useReports } from '../../hooks/useReports'
import type { PlatformReport } from '../../types/report.types'

type ReportFilter = 'open' | 'all' | 'under_review' | 'resolved' | 'dismissed'
const pageSize = 5

function isOpen(report: PlatformReport) {
  return report.status === 'pending' || report.status === 'under_review'
}

function reportSubject(report: PlatformReport) {
  if (report.itemType === 'Product listing') return `${report.reportedItem} · Listing #${report.reportedItemId}`
  return report.reportedItem ?? report.reportedUser ?? report.itemType
}

export default function ReportsAndSafety() {
  const { reports, updateReport } = useReports()
  const [selectedId, setSelectedId] = useState('RP-0418')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<ReportFilter>('open')
  const [page, setPage] = useState(1)
  const [resolution, setResolution] = useState('Request listing correction')
  const [dismissTarget, setDismissTarget] = useState<PlatformReport | null>(null)
  const [policyOpen, setPolicyOpen] = useState(false)
  const [toast, setToast] = useState('')

  const filteredReports = useMemo(() => reports.filter(report => {
    const matchesStatus = filter === 'open' ? isOpen(report) : filter === 'all' ? true : report.status === filter
    const term = query.trim().toLowerCase()
    const matchesQuery = !term || [report.id, report.type, report.reportedItem, report.reportedItemId, report.reporterName, report.reportedUser].some(value => value?.toLowerCase().includes(term))
    return matchesStatus && matchesQuery
  }), [filter, query, reports])
  const pageCount = Math.max(1, Math.ceil(filteredReports.length / pageSize))
  const pageReports = filteredReports.slice((page - 1) * pageSize, page * pageSize)
  const selected = reports.find(report => report.id === selectedId) ?? reports[0]
  const openCount = reports.filter(isOpen).length
  const highPriorityCount = reports.filter(report => isOpen(report) && (report.priority === 'high' || report.priority === 'critical')).length
  const resolvedThisMonth = 48 + reports.filter(report => report.status === 'resolved').length

  const selectReport = (report: PlatformReport) => {
    setSelectedId(report.id)
    setResolution(report.resolutionNote ?? 'Request listing correction')
    if (report.status === 'pending') updateReport(report.id, 'under_review')
  }
  const resolveReport = () => {
    if (!selected) return
    updateReport(selected.id, 'resolved', resolution)
    setToast(`Case #${selected.id} resolved.`)
  }
  const dismissReport = () => {
    if (!dismissTarget) return
    updateReport(dismissTarget.id, 'dismissed', 'Dismissed after review')
    setToast(`Case #${dismissTarget.id} dismissed.`)
    setDismissTarget(null)
  }
  const changeFilter = (value: ReportFilter) => {
    setFilter(value)
    setPage(1)
  }

  return (
    <div className="admin-page reports-page">
      <div className="admin-page-heading">
        <div><span className="admin-breadcrumb">OPERATIONS / REPORTS &amp; SAFETY</span><h1>Reports &amp; safety</h1><p>Review community reports fairly and protect a trusted marketplace.</p></div>
        <div className="report-policy-wrap"><button className="admin-outline-button" onClick={() => setPolicyOpen(!policyOpen)} aria-expanded={policyOpen}><ShieldCheck size={13}/> Safety policy <ArrowRight size={12}/></button>{policyOpen && <div className="report-policy-popover"><strong>Review with care</strong><p>Consider the report, listing details, and available context before recording a resolution. Actions here are a local preview only.</p><button onClick={() => setPolicyOpen(false)}>Got it</button></div>}</div>
      </div>

      <section className="report-stat-grid" aria-label="Report statistics">
        <article className="admin-panel"><span>Open reports</span><strong>{String(openCount).padStart(2, '0')}</strong></article>
        <article className="admin-panel"><span>High priority</span><strong className="report-stat-alert">{String(highPriorityCount).padStart(2, '0')}</strong></article>
        <article className="admin-panel"><span>Resolved this month</span><strong>{resolvedThisMonth}</strong></article>
        <article className="admin-panel"><span>Median response</span><strong>2.4 hrs</strong></article>
      </section>

      <div className="reports-workspace">
        <section className="admin-panel report-queue-panel">
          <div className="report-queue-heading"><h2>Report queue</h2><label><span className="sr-only">Filter reports</span><select value={filter} onChange={event => changeFilter(event.target.value as ReportFilter)}><option value="open">All open</option><option value="all">All reports</option><option value="under_review">Under review</option><option value="resolved">Resolved</option><option value="dismissed">Dismissed</option></select><ChevronDown size={11}/></label></div>
          <label className="admin-user-search report-search"><Search size={13}/><input value={query} onChange={event => { setQuery(event.target.value); setPage(1) }} placeholder="Search report or listing ID" aria-label="Search report or listing ID"/></label>
          <div className="report-table">
            <div className="report-table-row report-table-head"><span>CASE / REASON</span><span>REPORTED</span><span>PRIORITY</span></div>
            {pageReports.map(report => <button type="button" className={`report-table-row${selected?.id === report.id ? ' selected' : ''}`} key={report.id} onClick={() => selectReport(report)}>
              <span className="report-case"><strong>#{report.id} · {report.type === 'Misleading product description' ? 'Misleading listing' : report.type}</strong><small>{reportSubject(report)}</small></span>
              <span className="report-date">{report.createdAt}</span><span className={`report-priority ${report.priority}`}>{report.priority === 'high' || report.priority === 'critical' ? 'High' : 'Normal'}</span>
            </button>)}
            {pageReports.length === 0 && <div className="admin-table-empty"><Flag size={20}/><strong>No reports found</strong><span>Try another search or filter.</span></div>}
          </div>
          <footer className="report-queue-footer"><span>Showing {filteredReports.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filteredReports.length)} of {filteredReports.length} {filter === 'open' ? 'open ' : ''}reports</span><div><button aria-label="Previous page" disabled={page <= 1} onClick={() => setPage(current => current - 1)}><ChevronLeft size={12}/></button>{Array.from({ length:pageCount }, (_, index) => <button className={page === index + 1 ? 'current' : ''} key={index + 1} onClick={() => setPage(index + 1)}>{index + 1}</button>)}<button aria-label="Next page" disabled={page >= pageCount} onClick={() => setPage(current => current + 1)}><ChevronRight size={12}/></button></div></footer>
        </section>

        {selected ? <section className="admin-panel report-detail-panel" aria-label={`Details for report ${selected.id}`}>
          <header className="report-detail-header"><div><h2>Case #{selected.id}</h2><strong>{selected.type}</strong><small>Submitted by {selected.reporterName} · {selected.createdAt}</small></div><span className={`report-priority ${selected.priority}`}>{selected.priority === 'high' || selected.priority === 'critical' ? 'High priority' : `${selected.priority[0].toUpperCase()}${selected.priority.slice(1)} priority`}</span></header>
          <section className="report-detail-section"><h3>REPORTER’S NOTE</h3><blockquote>“{selected.reporterNote}”</blockquote></section>
          {selected.reportedItem && <section className="report-detail-section"><h3>RELATED {selected.itemType === 'Product listing' ? 'LISTING' : 'CONTENT'}</h3><div className="reported-listing"><div><strong>{selected.reportedItem}</strong><small>{selected.reportedItemId ? `#${selected.reportedItemId} · ` : ''}{selected.reportedUser}</small></div><Link to={selected.itemType === 'Product listing' ? '/admin/product-moderation' : '/admin/users'}>View <ArrowRight size={11}/></Link></div></section>}
          <section className="report-detail-section report-history"><h3>REVIEW HISTORY</h3><p><strong>Case opened</strong><small>{selected.createdAt}</small></p><p><strong>{selected.status === 'under_review' || selected.status === 'resolved' || selected.status === 'dismissed' ? 'Assigned to Alice Ingabire' : 'Awaiting assignment'}</strong><small>{selected.status === 'under_review' ? '12 Jun 2026, 10:14' : selected.status === 'resolved' || selected.status === 'dismissed' ? 'Reviewed just now' : 'No review activity yet'}</small></p></section>
          <label className="report-resolution">Resolution<select value={resolution} onChange={event => setResolution(event.target.value)}><option>Request listing correction</option><option>Remove listing from marketplace</option><option>No action required</option></select><ChevronDown size={12}/></label>
          {selected.status === 'resolved' || selected.status === 'dismissed' ? <div className={`report-completed ${selected.status}`} role="status">{selected.status === 'resolved' ? 'Case resolved' : 'Report dismissed'}{selected.resolutionNote ? ` · ${selected.resolutionNote}` : ''}</div> : <div className="report-detail-actions"><button className="admin-outline-button" onClick={() => setDismissTarget(selected)}>Dismiss report</button><button className="admin-primary-button" onClick={resolveReport}>Resolve case</button></div>}
        </section> : <section className="admin-panel admin-empty-detail">Select a report to review.</section>}
      </div>

      {dismissTarget && <div className="admin-modal-backdrop"><div className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="dismiss-report-heading"><h2 id="dismiss-report-heading">Dismiss case #{dismissTarget.id}?</h2><p className="admin-dialog-description">This report will be marked as dismissed in the local review queue.</p><div className="admin-modal-actions"><button className="admin-outline-button" onClick={() => setDismissTarget(null)}>Cancel</button><button className="admin-danger-button" onClick={dismissReport}>Dismiss report</button></div></div></div>}
      <AdminToast message={toast} onClose={() => setToast('')}/>
    </div>
  )
}
