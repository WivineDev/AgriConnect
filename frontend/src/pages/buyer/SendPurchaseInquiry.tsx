import { useState } from 'react'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import type { ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BadgeCheck, X } from 'lucide-react'
import { products } from '../../data/products'
import { useFarmerWorkspace } from '../../hooks/useFarmerWorkspace'
import type { BuyerPurchaseInquiry } from '../../types/inquiry.types'

const inquirySchema = z.object({
  quantity:z.string().trim().min(1, 'Enter a quantity.').refine(value => Number.isFinite(Number(value)) && Number(value) > 0, 'Quantity must be greater than zero.'),
  preferredDate:z.string().min(1, 'Choose a preferred pickup date.'),
  message:z.string().trim().min(3, 'Write a short message to the farmer.').max(1000, 'Keep your message under 1,000 characters.'),
  sharePhone:z.boolean(),
})
type InquiryFormValues = z.infer<typeof inquirySchema>
const defaultMessage = "Muraho Marie! I'd like to source 200 kg of tomatoes for our restaurant. Is Sunday morning pickup possible?"
const dateLabel = (value: string) => {
  const date = new Date(`${value}T12:00:00`)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' })
}

export default function SendPurchaseInquiry() {
  const location = useLocation()
  const navigate = useNavigate()
  const { buyerInquiries, addBuyerInquiry } = useFarmerWorkspace()
  const routeState = location.state as { productId?:string; backgroundLocation?:unknown } | null
  const product = routeState?.productId ? products.find(item => item.id === routeState.productId) : products[0]
  const [submittedInquiry, setSubmittedInquiry] = useState<BuyerPurchaseInquiry | null>(null)
  const formDefaults: InquiryFormValues = {
    quantity:String(Math.min(200, product?.quantity ?? 200)),
    preferredDate:'2026-06-14',
    message:product?.id === 'fresh-tomatoes' ? defaultMessage : `Muraho ${product?.farmer.name.split(' ')[0] ?? 'there'}! I'm interested in ${product?.name ?? 'this product'}. Could you confirm availability and a suitable pickup time?`,
    sharePhone:true,
  }
  const formSchema = inquirySchema.superRefine((values, context) => {
    if (!product) return
    const requestedQuantity = Number(values.quantity)
    if (requestedQuantity < product.minimumOrder) context.addIssue({ code:'custom', path:['quantity'], message:`Minimum order is ${product.minimumOrder} ${product.unit}.` })
    if (requestedQuantity > product.quantity) context.addIssue({ code:'custom', path:['quantity'], message:`Only ${product.quantity.toLocaleString('en-US')} ${product.unit} are available.` })
  })
  const { register, handleSubmit, control, formState:{ errors, isDirty } } = useForm<InquiryFormValues>({
    resolver:zodResolver(formSchema),
    defaultValues:formDefaults,
  })
  const quantity = useWatch({ control, name:'quantity' })
  const quantityNumber = Number(quantity)
  const estimatedTotal = product && Number.isFinite(quantityNumber) ? quantityNumber * product.price : 0
  const hasBackground = Boolean(routeState?.backgroundLocation)

  if (!product) {
    return <InquiryOverlay onClose={() => navigate('/products')}><div className="purchase-inquiry-missing"><h1>Product unavailable</h1><p>This product could not be found. Browse the marketplace to choose another harvest.</p><button className="inquiry-submit-button" onClick={() => navigate('/products')}>Explore products</button></div></InquiryOverlay>
  }

  const closeForm = () => {
    if (isDirty && !window.confirm('Discard your changes to this inquiry?')) return
    if (hasBackground) navigate(-1)
    else navigate(`/products/${product.id}`)
  }

  const submitInquiry = (values: InquiryFormValues) => {
    const requestedQuantity = Number(values.quantity)
    const latestNumber = buyerInquiries.reduce((maximum, inquiry) => {
      const suffix = Number(inquiry.reference.split('-').pop())
      return Number.isFinite(suffix) ? Math.max(maximum, suffix) : maximum
    }, 0) + 1
    const id = `buyer-inq-${latestNumber}`
    const reference = `INQ-2026-${String(latestNumber).padStart(4, '0')}`
    const inquiry: BuyerPurchaseInquiry = {
      id,
      reference,
      buyerName:'Jean Mugisha',
      buyerLocation:'Kigali, Rwanda',
      farmerName:product.farmer.name,
      productId:product.id,
      productName:product.name,
      image:product.image,
      unitPrice:product.price,
      quantity:requestedQuantity,
      unit:product.unit,
      preferredDate:dateLabel(values.preferredDate),
      message:values.message.trim(),
      response:'',
      status:'Pending',
      createdAt:'Today',
      sharePhone:values.sharePhone,
    }
    addBuyerInquiry(inquiry)
    setSubmittedInquiry(inquiry)
  }

  return (
    <InquiryOverlay onClose={closeForm}>
      {submittedInquiry ? <section className="purchase-inquiry-success" aria-labelledby="inquiry-success-heading">
        <div className="inquiry-success-icon"><BadgeCheck size={25}/></div><h1 id="inquiry-success-heading">Inquiry sent</h1>
        <p>Your message has been sent to {submittedInquiry.farmerName}. This is an inquiry, not a confirmed order.</p>
        <div className="inquiry-reference"><span>INQUIRY REFERENCE</span><strong>{submittedInquiry.reference}</strong><small>{submittedInquiry.quantity} {submittedInquiry.unit} · {submittedInquiry.productName}</small></div>
        <button className="inquiry-submit-button" onClick={() => navigate('/buyer/inquiries')}>View my inquiries <span>→</span></button>
        <button className="inquiry-marketplace-link" onClick={() => navigate('/')}>Return to marketplace</button>
      </section> : <form className="purchase-inquiry-form" onSubmit={handleSubmit(submitInquiry)} noValidate>
        <button type="button" className="purchase-inquiry-close" aria-label="Close inquiry form" onClick={closeForm}><X size={15}/></button>
        <header><h1>Send a purchase inquiry</h1><p>Connect directly with {product.farmer.name.split(' ')[0]} to arrange your purchase.</p></header>
        <div className="inquiry-product-summary"><img src={product.image} alt={product.name}/><div><strong>{product.name}</strong><span>{product.price.toLocaleString('en-US')} RWF / {product.unit} · {product.farmer.name}</span></div></div>
        <div className="inquiry-fields-row">
          <label className="inquiry-field">Quantity ({product.unit})<input type="number" min={product.minimumOrder} max={product.quantity} step="1" {...register('quantity')} aria-invalid={Boolean(errors.quantity)}/>{errors.quantity ? <small className="inquiry-field-error">{errors.quantity.message}</small> : <small>Minimum order: {product.minimumOrder} {product.unit}</small>}</label>
          <label className="inquiry-field">Preferred pickup date<input type="date" {...register('preferredDate')} aria-invalid={Boolean(errors.preferredDate)}/>{errors.preferredDate && <small className="inquiry-field-error">{errors.preferredDate.message}</small>}</label>
        </div>
        <label className="inquiry-field inquiry-message-field">Message to farmer<textarea maxLength={1000} {...register('message')} aria-invalid={Boolean(errors.message)}/>{errors.message && <small className="inquiry-field-error">{errors.message.message}</small>}</label>
        <div className="inquiry-estimate"><span>Estimated total</span><strong>{Math.max(0, estimatedTotal).toLocaleString('en-US')} RWF</strong></div>
        <p className="inquiry-disclaimer">Final price and transport arrangements are agreed with the farmer.<br/>Sending an inquiry does not reserve stock or require payment.</p>
        <label className="inquiry-share-phone"><input type="checkbox" {...register('sharePhone')}/> <span>Share my phone number with this farmer</span></label>
        <footer className="inquiry-form-footer"><button type="button" className="inquiry-cancel-button" onClick={closeForm}>Cancel</button><button type="submit" className="inquiry-submit-button">Send inquiry <span>→</span></button></footer>
      </form>}
    </InquiryOverlay>
  )
}

function InquiryOverlay({ children, onClose }: { children:ReactNode; onClose:() => void }) {
  return <div className="purchase-inquiry-overlay" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}><div className="purchase-inquiry-dialog" role="dialog" aria-modal="true" aria-label="Purchase inquiry">{children}</div></div>
}
