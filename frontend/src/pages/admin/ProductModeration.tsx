import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Search } from 'lucide-react'
import AdminDialog from '../../components/admin/AdminDialog'
import AdminToast from '../../components/admin/AdminToast'
import { useAdminWorkspace } from '../../hooks/useAdminWorkspace'
import type { ModerationProduct, ProductModerationStatus } from '../../types/admin.types'

type ProductTab = 'Pending review' | 'Approved' | 'Flagged' | 'Rejected'
type DialogMode = 'guidelines' | 'reject' | null
const statusClass = (status: ProductModerationStatus) => status === 'Approved' ? 'approved' : status === 'Flagged' ? 'flagged' : status === 'Rejected' ? 'rejected' : 'pending'

export default function ProductModeration() {
  const { moderationProducts, setProductStatus } = useAdminWorkspace()
  const [activeTab, setActiveTab] = useState<ProductTab>('Pending review')
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState('AG-8296')
  const [page, setPage] = useState(1)
  const [dialog, setDialog] = useState<DialogMode>(null)
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const pageSize = 5
  const filtered = useMemo(() => moderationProducts.filter(product => {
    const query = search.trim().toLowerCase()
    return product.status === activeTab && (!query || `${product.name} ${product.farmer} ${product.id}`.toLowerCase().includes(query))
  }), [moderationProducts, activeTab, search])
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize)
  const selected: ModerationProduct | undefined = filtered.find(product => product.id === selectedId) ?? filtered[0]
  const pendingCount = moderationProducts.filter(product => product.status === 'Pending review').length
  const approvedCount = 8296 + moderationProducts.filter(product => product.status === 'Approved').length
  const flaggedCount = 7 + moderationProducts.filter(product => product.status === 'Flagged').length
  const rejectedCount = 143 + moderationProducts.filter(product => product.status === 'Rejected').length

  const changeStatus = (status: ProductModerationStatus) => {
    if (!selected) return
    if (status === 'Rejected' && reason.trim().length < 6) {
      setError('Add a short reason before rejecting this listing.')
      return
    }
    setProductStatus(selected.id, status, reason.trim() || undefined)
    setDialog(null)
    setReason('')
    setError('')
    setMessage(status === 'Approved' ? 'Product listing approved.' : 'Product listing rejected.')
  }
  const selectTab = (tab: ProductTab) => {
    setActiveTab(tab)
    setPage(1)
    const first = moderationProducts.find(product => product.status === tab)
    setSelectedId(first?.id ?? '')
  }

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div><span className="admin-breadcrumb">OPERATIONS / PRODUCT MODERATION</span><h1>Product moderation</h1><p>Review new listings for quality, accuracy, and marketplace guidelines.</p></div>
        <button className="admin-outline-button" onClick={() => setDialog('guidelines')}>Content guidelines <ArrowRight size={12}/></button>
      </div>
      <div className="admin-moderation-tabs" role="tablist" aria-label="Product moderation status">
        {([
          ['Pending review', pendingCount.toLocaleString()],
          ['Approved', approvedCount.toLocaleString()],
          ['Flagged', flaggedCount.toLocaleString()],
          ['Rejected', rejectedCount.toLocaleString()],
        ] as [ProductTab, string][]).map(([tab, count]) => <button key={tab} role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? 'active' : ''} onClick={() => selectTab(tab)}><span>{tab}</span><strong>{count}</strong></button>)}
      </div>
      <div className="admin-moderation-layout">
        <section className="admin-panel admin-moderation-list-panel">
          <h2>{activeTab === 'Pending review' ? 'Pending products' : `${activeTab} products`}</h2>
          <label className="admin-moderation-search"><Search size={12}/><input aria-label="Search products" placeholder="Search product, farmer, or listing ID" value={search} onChange={event => { setSearch(event.target.value); setPage(1) }}/></label>
          <div className="admin-moderation-table">
            <div className="admin-moderation-row admin-moderation-table-head"><span>PRODUCT / FARMER</span><span>SUBMITTED</span><span>STATUS</span><span></span></div>
            {visible.map(product => <button key={product.id} className={`admin-moderation-row${selected?.id === product.id ? ' selected' : ''}`} onClick={() => setSelectedId(product.id)}>
              <span className="admin-moderation-name"><strong>{product.name}</strong><small>{product.farmer}</small></span><span>{product.submitted}</span><em className={`admin-status-pill ${statusClass(product.status)}`}>{product.status === 'Pending review' ? 'Pending' : product.status}</em><ArrowRight size={13}/>
            </button>)}
            {!visible.length && <div className="admin-empty-list">No {activeTab.toLowerCase()} listings match your search.</div>}
          </div>
          <footer className="admin-moderation-list-footer"><span>Showing {visible.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filtered.length)} of {filtered.length} products</span><div><button disabled={page === 1} onClick={() => setPage(current => current - 1)} aria-label="Previous products"><ArrowLeft size={12}/></button><span>{Array.from({ length:pages }, (_, index) => <button className={page === index + 1 ? 'current' : ''} key={index} onClick={() => setPage(index + 1)}>{index + 1}</button>)}</span><button disabled={page === pages} onClick={() => setPage(current => current + 1)} aria-label="Next products"><ArrowRight size={12}/></button></div></footer>
        </section>
        <section className="admin-panel admin-product-preview">
          {selected ? <>
            <div className="admin-product-image"><img src={selected.image} alt={selected.name}/><span>{selected.category}</span></div>
            <h2>{selected.name}</h2>
            <p className="admin-product-reference">#{selected.id} · Submitted {selected.submitted}</p>
            <strong className="admin-product-price">RWF {selected.price.toLocaleString()} / {selected.unit}</strong>
            <div className="admin-product-farmer"><span>FARMER</span><strong>{selected.farmer} · {selected.status === 'Approved' ? 'Verified' : 'Application on file'}</strong></div>
            <div className="admin-product-location"><span>LOCATION</span><strong>{selected.district}</strong></div>
            <div className="admin-product-quality"><span>QUALITY CHECK</span><p><Check size={12}/> Clear product photos</p><p><Check size={12}/> Valid price and availability</p><p><Check size={12}/> No prohibited content</p></div>
            {selected.moderationReason && <p className="admin-review-note"><strong>Review note:</strong> {selected.moderationReason}</p>}
            {selected.status === 'Pending review' ? <div className="admin-product-review-actions"><button className="admin-outline-button" onClick={() => { setError(''); setReason(''); setDialog('reject') }}>Reject</button><button className="admin-primary-button" onClick={() => changeStatus('Approved')}>Approve listing</button></div> : <div className="admin-product-review-complete">{selected.status === 'Approved' ? 'This listing is approved in the local preview.' : `This listing is marked ${selected.status.toLowerCase()} in the local preview.`}</div>}
          </> : <div className="admin-empty-detail">Select a product to preview.</div>}
        </section>
      </div>
      <AdminToast message={message} onClose={() => setMessage('')}/>
      {dialog === 'guidelines' && <AdminDialog title="Product content guidelines" onClose={() => setDialog(null)}>
        <p className="admin-dialog-description">Listings should represent real, locally available agricultural products with clear details for buyers.</p>
        <ul className="admin-policy-list"><li>Use clear, accurate product photos and descriptions.</li><li>Include a valid RWF price, unit, and available quantity.</li><li>Reject prohibited, misleading, or duplicate listings.</li></ul>
        <button className="admin-primary-button full-width" onClick={() => setDialog(null)}>Understood</button>
      </AdminDialog>}
      {dialog === 'reject' && <AdminDialog title="Reject product listing" onClose={() => setDialog(null)}>
        <p className="admin-dialog-description">Provide a reason for rejecting “{selected?.name}”. This note is stored only in the local preview.</p>
        <label className="admin-modal-field">Reason for rejection<textarea rows={4} value={reason} onChange={event => setReason(event.target.value)} placeholder="Enter a clear reason..."/></label>
        {error && <p className="admin-form-error" role="alert">{error}</p>}
        <div className="admin-modal-actions"><button className="admin-outline-button" onClick={() => setDialog(null)}>Cancel</button><button className="admin-danger-button" onClick={() => changeStatus('Rejected')}>Reject listing</button></div>
      </AdminDialog>}
    </div>
  )
}
