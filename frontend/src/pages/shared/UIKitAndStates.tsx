import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BadgeCheck, Check, X } from 'lucide-react'

const palette = [
  { name:'Forest', hex:'#176047', color:'#176047' },
  { name:'Ink', hex:'#1F3024', color:'#1F3024' },
  { name:'Muted', hex:'#607168', color:'#607168' },
  { name:'Harvest', hex:'#EFCB66', color:'#EFCB66' },
  { name:'Meadow', hex:'#EAF2E9', color:'#EAF2E9' },
  { name:'Canvas', hex:'#F7F8F4', color:'#F7F8F4' },
  { name:'Border', hex:'#DFE5DD', color:'#DFE5DD' },
  { name:'White', hex:'#FFFFFF', color:'#FFFFFF' },
]
const sortOptions = ['Recommended', 'Newest first', 'Price: low to high', 'Price: high to low', 'Nearest to me']
const gallery = [
  { image:'/images/products/tomatoes.png', alt:'Fresh tomatoes ready for market' },
  { image:'/images/products/avocados.png', alt:'Fresh avocados' },
  { image:'/images/products/potatoes.png', alt:'Harvested potatoes' },
  { image:'/images/products/beans.png', alt:'Red kidney beans' },
  { image:'/images/banners/farm-workers.jpg', alt:'Farmer harvesting on a green hillside' },
  { image:'/images/banners/farm-worker.jpg', alt:'Farmer working in a vegetable field' },
]

export default function UIKitAndStates() {
  const [sort, setSort] = useState(sortOptions[0])
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [retryState, setRetryState] = useState(false)
  const [toast, setToast] = useState('')
  const navigate = useNavigate()
  const sendInquiry = () => navigate('/buyer/inquiries/new', { state:{ productId:'fresh-tomatoes' } })

  return (
    <main className="design-system-page">
      <header className="design-system-header"><span>AGRICONNECT RWANDA / DESIGN FOUNDATION</span><h1>A system built for growth.</h1><p>Shared foundations, reusable components and thoughtful states across every role.</p></header>

      <section className="design-section"><SectionLabel number="01" title="BRAND PALETTE"/><div className="palette-grid">{palette.map(token => <div className="palette-token" key={token.name}><div style={{ backgroundColor:token.color }}/><small>{token.name} <span>{token.hex}</span></small></div>)}</div></section>

      <section className="design-section typography-section"><SectionLabel number="02" title="TYPOGRAPHY / MANROPE"/><div className="type-specimens"><strong>Fresh connections.</strong><b>Clear, confident headings</b><span>Readable details for every harvest.</span></div></section>

      <section className="design-section"><SectionLabel number="03" title="ACTIONS / REUSABLE COMPONENTS"/><div className="kit-button-row"><button className="kit-button primary" onClick={sendInquiry}>Send inquiry <span>→</span></button><button className="kit-button outline" onClick={sendInquiry}>Send inquiry <span>→</span></button><button className="kit-button danger" onClick={() => setDeleteOpen(true)}>Send inquiry <span>→</span></button><button className="kit-button disabled" disabled>Send inquiry <span>→</span></button></div></section>

      <section className="design-section"><SectionLabel number="04" title="INPUT STATES"/><div className="kit-input-row"><input aria-label="Default email example" placeholder="Your email address"/><input className="focused" aria-label="Focused email example" defaultValue="Your email address"/><input className="error" aria-label="Invalid email example" defaultValue="Your email address"/><input className="success" aria-label="Valid email example" defaultValue="Your email address"/></div></section>

      <section className="design-section"><SectionLabel number="05" title="EMPTY, LOADING & ERROR"/><div className="kit-feedback-grid">
        <article className="kit-feedback-card"><strong>No inquiries yet</strong><p>Your next connection starts with a fresh find.</p><button className="kit-small-button" onClick={() => navigate('/products')}>Explore products →</button></article>
        <article className="kit-feedback-card kit-loading-card"><strong>Finding your next fresh connection...</strong><div className="skeleton-line long"/><div className="skeleton-line medium"/><div className="skeleton-line short"/></article>
        <article className="kit-feedback-card kit-error-card"><strong>{retryState ? 'We found your connection.' : "We couldn't load the harvest."}</strong><p>{retryState ? 'Your products are ready to explore.' : 'Check your connection and try again.'}</p><button className="kit-small-button neutral" onClick={() => setRetryState(!retryState)}>{retryState ? 'Try again' : 'Try again'}</button></article>
      </div></section>

      <section className="design-section"><SectionLabel number="06" title="DIALOGS & MENUS"/><div className="kit-dialog-grid">
        <article className="kit-delete-dialog"><button className="kit-dialog-close" aria-label="Close dialog example" onClick={() => setToast('Dialog example is still available below.')}><X size={12}/></button><h2>Delete this product?</h2><p>Fresh tomatoes will no longer appear in the marketplace. Existing inquiries and messages will be kept.</p><div className="kit-warning"><strong>This action cannot be undone.</strong><span>You can update the product to “Unavailable” instead.</span></div><div className="kit-dialog-actions"><button onClick={() => setToast('Product kept in the marketplace.')}>Keep product</button><button className="danger" onClick={() => setDeleteOpen(true)}>Delete product</button></div></article>
        <div className="kit-sort-menu">{sortOptions.map(option => <button className={sort === option ? 'selected' : ''} key={option} onClick={() => { setSort(option); setToast(`Sort preference: ${option}.`) }}>{option}{sort === option && <Check size={11}/>}</button>)}</div>
        <div className="kit-feedback-stack"><article className="kit-success-banner"><Check size={12}/><div><strong>Your inquiry has been sent</strong><span>Marie will be notified. Track it in My inquiries.</span></div></article><article className="kit-inbox-card"><h2>Check your inbox.</h2><p>We sent a verification link to jean@example.com. Verify your email to start connecting with farmers.</p><button onClick={() => setToast('Verification email resent.')}>Resend verification email</button><small>Didn’t receive it? Check your spam folder.</small></article></div>
      </div></section>

      <section className="design-section photo-section"><SectionLabel number="07" title="PHOTOGRAPHY / LOCALLY ROOTED, NATURALLY FRESH"/><div className="kit-photo-strip">{gallery.map(item => <img src={item.image} alt={item.alt} key={item.image}/>)}</div></section>
      <footer className="design-system-footer"><Link to="/">AgriConnect Rwanda</Link><span>Shared components for every fresh connection.</span></footer>

      {deleteOpen && <div className="kit-modal-backdrop"><div className="kit-confirm-modal" role="dialog" aria-modal="true" aria-labelledby="kit-delete-heading"><button className="kit-dialog-close" onClick={() => setDeleteOpen(false)} aria-label="Close confirmation"><X size={14}/></button><h2 id="kit-delete-heading">Delete this product?</h2><p>This is an interactive confirmation example. No product will be removed.</p><div className="kit-dialog-actions"><button onClick={() => setDeleteOpen(false)}>Keep product</button><button className="danger" onClick={() => { setDeleteOpen(false); setToast('This showcase action does not delete product data.') }}>Delete product</button></div></div></div>}
      {toast && <div className="kit-toast" role="status"><BadgeCheck size={14}/><span>{toast}</span><button aria-label="Dismiss notification" onClick={() => setToast('')}><X size={12}/></button></div>}
    </main>
  )
}

function SectionLabel({ number, title }: { number:string; title:string }) {
  return <h2 className="design-section-label"><span>{number}</span> {title}</h2>
}
