import { useState } from 'react';
import { Link,useLocation,useNavigate,useParams } from 'react-router-dom';
import { Heart,BadgeCheck } from 'lucide-react';
import { products } from '../../data/products';

export default function ProductDetail() {
  const {id}=useParams();
  const navigate=useNavigate();
  const location=useLocation();
  const product=products.find(p=>p.id===id)||products[0];
  const [activeImage,setActiveImage]=useState(product.image);
  const images=product.gallery||[product.image,product.image,product.image];
  return (
    <div className="detail-page container">
      <nav className="breadcrumbs"><Link to="/">Marketplace</Link><span>/</span><Link to="/products">Vegetables</Link><span>/</span><b>{product.name}</b></nav>
      <div className="detail-layout">
        <section className="gallery"><div className="main-detail-image"><img src={activeImage} alt={product.name}/></div><div className="thumbnail-row">{images.map((image,i)=><button key={i} className={activeImage===image?'active':''} onClick={()=>setActiveImage(image)}><img src={image} alt={`${product.name} view ${i+1}`}/></button>)}</div></section>
        <section className="product-summary">
          <span className="verified-badge"><BadgeCheck size={12}/> Verified farmer</span><h1>{product.name}</h1><p className="tagline">Farm-fresh, ripe and ready for your business.</p>
          <div className="detail-price"><strong>{product.price.toLocaleString('en-US')} RWF</strong><span>per kilogram</span></div><span className="detail-stock">In stock · {product.quantity.toLocaleString('en-US')} {product.unit} available</span>
          <div className="detail-facts"><div><span>LOCATION</span><strong>{product.location}</strong></div><div><span>MINIMUM ORDER</span><strong>{product.minimumOrder} kg</strong></div></div>
          <h2>Interested in this harvest?</h2><p className="inquiry-copy">Send an inquiry to discuss quantity, pickup and pricing.</p>
          <div className="detail-actions"><button className="primary-action" onClick={()=>navigate('/buyer/inquiries/new',{state:{productId:product.id,backgroundLocation:location}})}>Send purchase inquiry <span>→</span></button><button className="save-action"><Heart size={14}/> Save</button></div><small className="inquiry-note">No payment is required to send an inquiry.</small>
          <aside className="farmer-card"><img src={product.farmer.image} alt={product.farmer.name}/><div><h3>{product.farmer.name}</h3><p><BadgeCheck size={12}/> Verified farmer · Member since 2023</p><span>Growing fresh produce with care in {product.farmer.location.split(',')[0]}.</span><Link to="/products">View farmer profile <b>→</b></Link></div></aside>
        </section>
      </div>
      <section className="about-product"><h2>About this product</h2><p>{product.description}</p><div><div><span>HARVEST</span><strong>{product.harvest}</strong></div><div><span>QUALITY</span><strong>{product.quality}</strong></div><div><span>COLLECTION</span><strong>Farm pickup available</strong></div></div></section>
      <div className="connection-note"><strong>A fresh connection, made safely.</strong><p>Agree on price, transport and payment directly with the farmer. Never share your password or verification codes.</p></div>
    </div>
  );
}
