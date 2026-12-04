import { ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const inquiries = [
  { name: 'Fresh tomatoes', farmer: 'Marie Uwase', qty: '200 kg', date: '12 Jun 2026', status: 'Responded' },
  { name: 'Hass avocados', farmer: 'Kigali Growers Cooperative', qty: '100 kg', date: '11 Jun 2026', status: 'Pending' },
  { name: 'Irish potatoes', farmer: 'Musanze Harvest', qty: '500 kg', date: '10 Jun 2026', status: 'Accepted' },
]
const products = [
  { name: 'Fresh tomatoes', price: '800 RWF / kg', image: '/images/products/tomatoes.png', id: 'fresh-tomatoes' },
  { name: 'Hass avocados', price: '1,500 RWF / kg', image: '/images/products/avocados.png', id: 'hass-avocados' },
  { name: 'Irish potatoes', price: '600 RWF / kg', image: '/images/products/potatoes.png', id: 'irish-potatoes' },
]

export default function BuyerOverview() {
  const navigate = useNavigate()
  return (
    <div className="page-buyer">
      <div className="buyer-page-heading"><div><div className="buyer-breadcrumb">BUYER WORKSPACE</div><h1>Good morning, Jean</h1></div><Link className="buyer-primary" to="/products">Browse marketplace</Link></div>
      <section className="opportunity-banner"><div><span>FRESH OPPORTUNITIES AWAIT</span><h2>Your next great harvest is one connection away.</h2><p>Find trusted farmers, compare fresh produce and source with confidence.</p></div><div className="opportunity-number"><strong>248</strong><span>fresh listings</span></div></section>
      <section className="stats-grid">
        {[['Active inquiries','08','3 awaiting reply'],['Saved products','12','4 updated today'],['Farmer connections','06','2 new this month'],['Accepted inquiries','05','Ready to arrange']].map(([label,value,note]) => <div className="stat-card" key={label}><span>{label}</span><div><strong>{value}</strong><small>{note}</small></div></div>)}
      </section>
      <section className="buyer-card recent-card"><div className="buyer-card-header"><h2>Recent purchase inquiries</h2><Link to="/buyer/inquiries">View all inquiries <ArrowRight size={11} /></Link></div>
        <div className="buyer-table"><div className="buyer-table-row table-head"><span>PRODUCT / FARMER</span><span>QUANTITY</span><span>SENT</span><span>STATUS</span><span></span></div>
          {inquiries.map(inquiry => <div className="buyer-table-row" key={inquiry.name}><div className="table-product"><img src={products.find(p => p.name === inquiry.name)?.image} alt="" /><div><strong>{inquiry.name}</strong><small>{inquiry.farmer}</small></div></div><span>{inquiry.qty}</span><span>{inquiry.date}</span><span><b className={`status ${inquiry.status.toLowerCase()}`}>{inquiry.status}</b></span><button className="table-action" onClick={() => navigate('/buyer/inquiries')}>View inquiry <span>→</span></button></div>)}
        </div>
      </section>
      <section className="picked-section"><h2>Picked for your business</h2><div className="picked-grid">{products.map(product => <Link className="picked-card" to={`/products/${product.id}`} key={product.id}><img src={product.image} alt="" /><div><strong>{product.name}</strong><small>{product.price}</small></div><ArrowRight size={14} /></Link>)}</div></section>
    </div>
  )
}
