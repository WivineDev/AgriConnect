import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { useFarmerWorkspace } from '../../hooks/useFarmerWorkspace'

export default function PurchaseInquiries() {
  const { buyerInquiries, setBuyerInquiryStatus } = useFarmerWorkspace()
  const [tab, setTab] = useState<'All' | 'Pending' | 'Responded' | 'Accepted' | 'Closed'>('All')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [closeOpen, setCloseOpen] = useState(false)
  const navigate = useNavigate()
  const selected = buyerInquiries.find(item => item.id === selectedId) ?? buyerInquiries[0]
  const visible = tab === 'All' ? buyerInquiries : buyerInquiries.filter(item => item.status === tab)
  const closeInquiry = () => {
    if (!selected) return
    setBuyerInquiryStatus(selected.id, 'Closed')
    setCloseOpen(false)
  }
  return (
    <div className="page-buyer">
      <div className="buyer-page-heading"><div><h1>Your purchase inquiries</h1><p>Track every conversation, from first interest to the next harvest.</p></div><button className="buyer-primary" onClick={() => navigate('/products')}>New inquiry <span>→</span></button></div>
      <div className="inquiry-tabs">{(['All','Pending','Responded','Accepted','Closed'] as const).map(name => <button className={tab === name ? 'active' : ''} onClick={() => setTab(name)} key={name}>{name === 'All' ? 'All inquiries' : name} ({name === 'All' ? buyerInquiries.length : buyerInquiries.filter(item => item.status === name).length})</button>)}</div>
      <section className="buyer-card inquiry-table-card"><div className="buyer-card-header"><h2>Recent purchase inquiries</h2><span>View all inquiries →</span></div><div className="buyer-table">
        <div className="buyer-table-row table-head"><span>PRODUCT / FARMER</span><span>QUANTITY</span><span>SENT</span><span>STATUS</span><span></span></div>
        {visible.map(item => <div className="buyer-table-row" key={item.id}><div className="table-product"><img src={item.image} alt="" /><div><strong>{item.productName}</strong><small>{item.farmerName}</small></div></div><span>{item.quantity} {item.unit}</span><span>{item.createdAt}</span><span><b className={`status ${item.status.toLowerCase()}`}>{item.status}</b></span><button className="table-action" onClick={() => setSelectedId(item.id)}>View inquiry <span>→</span></button></div>)}
      </div></section>
      {selected && <section className="buyer-card inquiry-detail"><div className="inquiry-detail-heading"><div><h2>Inquiry #{selected.reference}</h2><p>{selected.quantity} {selected.unit} of {selected.productName} · {selected.farmerName}</p></div><b className={`status ${selected.status.toLowerCase()}`}>{selected.status}</b></div>
        <div className="farmer-response"><strong>{selected.farmerName} · {selected.createdAt}</strong><p>{selected.response || 'Your inquiry is pending a response from the farmer.'}</p></div>
        <div className="inquiry-detail-actions"><div><button className="buyer-primary" onClick={() => navigate('/buyer/messages')}>Continue conversation <span>→</span></button><button className="outline-button" onClick={() => setCloseOpen(true)} disabled={selected.status === 'Closed'}>Close inquiry</button></div><span>Sent {selected.createdAt} · Preferred pickup: {selected.preferredDate}</span></div>
      </section>}
      {closeOpen && selected && <div className="buyer-modal-backdrop"><div className="buyer-modal" role="dialog" aria-modal="true" aria-labelledby="close-inquiry-heading"><button className="modal-x" onClick={() => setCloseOpen(false)} aria-label="Close dialog"><X size={18}/></button><h2 id="close-inquiry-heading">Close this inquiry?</h2><p>The inquiry will be marked as closed.</p><div className="modal-actions"><button className="outline-button" onClick={() => setCloseOpen(false)}>Cancel</button><button className="buyer-primary" onClick={closeInquiry}>Close inquiry</button></div></div></div>}
    </div>
  )
}
