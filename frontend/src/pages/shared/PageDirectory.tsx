import { ArrowRight, BookOpen, Sprout, Store, UsersRound, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'

const pageGroups = [
  {
    title:'Marketplace',
    description:'Explore products, farms, and AgriConnect.',
    icon:Store,
    pages:[
      { title:'Marketplace home', to:'/', detail:'Featured harvests and categories' },
      { title:'Browse products', to:'/products', detail:'Search listings across Rwanda' },
      { title:'Fresh tomatoes', to:'/products/fresh-tomatoes', detail:'Product details and send an inquiry' },
      { title:'Marie Uwase’s farm', to:'/farmers/marie-uwase', detail:'Public farmer profile and products' },
      { title:'Sign in', to:'/login', detail:'Frontend sign-in preview' },
      { title:'Create account', to:'/register', detail:'Frontend registration preview' },
      { title:'Forgot password', to:'/forgot-password', detail:'Password recovery preview' },
    ],
  },
  {
    title:'Buyer workspace',
    description:'Manage saved products and buyer conversations.',
    icon:UsersRound,
    pages:[
      { title:'Buyer overview', to:'/buyer/dashboard', detail:'Marketplace activity and recommendations' },
      { title:'Saved products', to:'/buyer/saved-products', detail:'Your saved listings' },
      { title:'Purchase inquiries', to:'/buyer/inquiries', detail:'Review inquiries and responses' },
      { title:'Send a purchase inquiry', to:'/buyer/inquiries/new', detail:'Opens with the Fresh tomatoes example' },
      { title:'Messages', to:'/buyer/messages', detail:'Buyer conversations' },
      { title:'Account settings', to:'/buyer/settings', detail:'Buyer profile preferences' },
    ],
  },
  {
    title:'Farmer workspace',
    description:'Manage farm listings and respond to buyers.',
    icon:Sprout,
    pages:[
      { title:'Farmer overview', to:'/farmer/dashboard', detail:'Farm activity and recent inquiries' },
      { title:'My products', to:'/farmer/products', detail:'Search and manage listings' },
      { title:'Add a product', to:'/farmer/products/add', detail:'Create or edit a product listing' },
      { title:'Farmer inquiries', to:'/farmer/inquiries', detail:'Review and respond to buyers' },
      { title:'Farmer messages', to:'/farmer/messages', detail:'Farmer conversations' },
      { title:'Farm performance', to:'/farmer/performance', detail:'Views, inquiries, and performance' },
      { title:'Farm profile', to:'/farmer/profile', detail:'Edit the public farm profile' },
    ],
  },
  {
    title:'Admin workspace',
    description:'Review and configure the local marketplace demo.',
    icon:Wrench,
    pages:[
      { title:'Admin overview', to:'/admin/dashboard', detail:'Platform metrics and moderation queues' },
      { title:'User management', to:'/admin/users', detail:'Manage sample users' },
      { title:'Farmer verification', to:'/admin/farmer-verification', detail:'Review local applications' },
      { title:'Product moderation', to:'/admin/product-moderation', detail:'Review local listings' },
      { title:'Categories', to:'/admin/categories', detail:'Manage marketplace categories' },
      { title:'Reports & safety', to:'/admin/reports-safety', detail:'Review and resolve reports' },
      { title:'Platform settings', to:'/admin/settings', detail:'Configure local platform preferences' },
    ],
  },
  {
    title:'Shared design',
    description:'Preview shared components and their states.',
    icon:BookOpen,
    pages:[
      { title:'UI kit and states', to:'/design-system', detail:'Interactive design-system showcase' },
    ],
  },
]

export default function PageDirectory() {
  return (
    <div className="page-directory container">
      <header className="page-directory-heading">
        <span>AGRICONNECT RWANDA / PAGE DIRECTORY</span>
        <h1>Find your workspace.</h1>
        <p>Quick access to every public page, workspace, and design preview.</p>
      </header>
      <div className="page-directory-grid">
        {pageGroups.map(({ title, description, icon:Icon, pages }) => <section className="page-directory-group" key={title}>
          <header><span><Icon size={16}/></span><div><h2>{title}</h2><p>{description}</p></div></header>
          <nav aria-label={`${title} pages`}>{pages.map(page => <Link className="page-directory-link" to={page.to} key={page.to}><span><strong>{page.title}</strong><small>{page.detail}</small></span><ArrowRight size={14}/></Link>)}</nav>
        </section>)}
      </div>
    </div>
  )
}
