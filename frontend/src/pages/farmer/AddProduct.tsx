import { useEffect, useRef, useState } from 'react'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Check, ImagePlus, X } from 'lucide-react'
import { useFarmerWorkspace } from '../../hooks/useFarmerWorkspace'
import type { FarmerProduct } from '../../types/farmer.types'

const productSchema = z.object({
  name: z.string().trim().min(2, 'Enter a product name.'),
  category: z.string().min(1, 'Choose a category.'),
  variety: z.string(),
  description: z.string().trim().min(10, 'Add a short product description.'),
  price: z.string().refine(value => Number(value) > 0, 'Enter a price greater than zero.'),
  unit: z.string().min(1, 'Choose a price unit.'),
  quantity: z.string().refine(value => value.trim().length > 0 && Number(value) >= 0, 'Enter a valid available stock amount.'),
  minimumOrder: z.string(),
  availableFrom: z.string(),
  location: z.string().trim().min(2, 'Enter a farm location.'),
})
type ProductFormValues = z.infer<typeof productSchema>
type ProductPhoto = { id: string; url: string; local: boolean; file?: File }
const fileAsDataUrl = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader()
  reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Could not read the selected image.'))
  reader.onerror = () => reject(new Error('Could not read the selected image.'))
  reader.readAsDataURL(file)
})
const initialForm: ProductFormValues = {
  name: 'Fresh tomatoes', category: 'Vegetables', variety: 'Roma tomatoes',
  description: 'Freshly harvested, hand-picked Roma tomatoes from our Nyagatare farm.',
  price: '800', unit: 'Kilogram (kg)', quantity: '450', minimumOrder: '20 kg',
  availableFrom: '14 Jun 2026', location: 'Nyagatare, Eastern Province',
}

export default function AddProduct() {
  const { products, saveProduct } = useFarmerWorkspace()
  const [params] = useSearchParams()
  const editProduct = products.find(product => product.id === params.get('edit'))
  const [photos, setPhotos] = useState<ProductPhoto[]>([{ id: 'cover', url: editProduct?.image ?? '/images/products/tomatoes.png', local: false }])
  const localPhotoUrls = useRef<string[]>([])
  const [photoError, setPhotoError] = useState('')
  const [photoChanged, setPhotoChanged] = useState(false)
  const [savedMessage, setSavedMessage] = useState('')
  const [pickup, setPickup] = useState(true)
  const [delivery, setDelivery] = useState(false)
  const navigate = useNavigate()
  const { register, handleSubmit, reset, formState: { errors, isDirty } } = useForm<ProductFormValues>({ resolver: zodResolver(productSchema), defaultValues: initialForm })

  useEffect(() => {
    if (editProduct) {
      reset({
        ...initialForm,
        name: editProduct.name,
        category: editProduct.category === 'Tubers' ? 'Tubers & roots' : editProduct.category === 'Grains & pulses' ? 'Cereals & grains' : editProduct.category,
        description: editProduct.description,
        price: editProduct.price?.toString() ?? '',
        unit: editProduct.unit === 'kg' ? 'Kilogram (kg)' : editProduct.unit,
        quantity: editProduct.quantity.toString(),
        location: editProduct.location,
      })
      setPhotos([{ id: 'cover', url: editProduct.image, local: false }])
    }
  }, [editProduct, reset])

  useEffect(() => () => localPhotoUrls.current.forEach(url => URL.revokeObjectURL(url)), [])

  const handleFiles = (files: FileList | null) => {
    if (!files) return
    setPhotoError('')
    setPhotoChanged(true)
    const accepted: ProductPhoto[] = []
    Array.from(files).forEach(file => {
      if (!file.type.startsWith('image/')) { setPhotoError('Choose an image file.'); return }
      if (file.size > 5 * 1024 * 1024) { setPhotoError('Each photo must be smaller than 5 MB.'); return }
      if (photos.length + accepted.length >= 5) { setPhotoError('You can add up to 5 photos.'); return }
      const url = URL.createObjectURL(file)
      localPhotoUrls.current.push(url)
      accepted.push({ id: `${file.name}-${Date.now()}-${accepted.length}`, url, local: true, file })
    })
    setPhotos(current => {
      const withoutPlaceholder = current.length === 1 && current[0].id === 'cover' && accepted.length ? [] : current
      return [...withoutPlaceholder, ...accepted]
    })
  }
  const removePhoto = (id: string) => {
    setPhotoChanged(true)
    setPhotos(current => {
      const photo = current.find(item => item.id === id)
      if (photo?.local) {
        URL.revokeObjectURL(photo.url)
        localPhotoUrls.current = localPhotoUrls.current.filter(url => url !== photo.url)
      }
      return current.filter(item => item.id !== id)
    })
  }
  const save = async (values: ProductFormValues, status: 'Active' | 'Draft') => {
    if (status === 'Active' && photos.length === 0) {
      setPhotoError('Add at least one product photo before publishing.')
      return
    }
    let image = photos[0]?.url ?? '/images/products/tomatoes.png'
    if (photos[0]?.file) {
      try {
        image = await fileAsDataUrl(photos[0].file)
      } catch (error) {
        setPhotoError(error instanceof Error ? error.message : 'Could not read the selected image.')
        return
      }
    }
    const product: FarmerProduct = {
      id: editProduct?.id ?? `prd-${Date.now()}`,
      name: values.name,
      category: values.category === 'Tubers & roots' ? 'Tubers' : values.category === 'Cereals & grains' ? 'Grains & pulses' : values.category,
      code: editProduct?.code ?? `PRD-${String(products.length + 1).padStart(3, '0')}`,
      price: Number(values.price),
      unit: values.unit.includes('kg') ? 'kg' : values.unit.toLowerCase(),
      quantity: Number(values.quantity),
      status: status === 'Draft' ? 'Draft' : Number(values.quantity) === 0 ? 'Out of stock' : 'Active',
      updated: 'Just now',
      image,
      description: values.description,
      location: values.location,
      views: editProduct?.views ?? 0,
      inquiries: editProduct?.inquiries ?? 0,
    }
    saveProduct(product)
    setSavedMessage(status === 'Draft' ? 'Product draft saved.' : 'Product published successfully.')
    window.setTimeout(() => navigate('/farmer/products'), 650)
  }
  const cancel = () => {
    if ((isDirty || photoChanged) && !window.confirm('Discard your unsaved product changes?')) return
    navigate('/farmer/products')
  }
  const field = (name: keyof ProductFormValues) => errors[name]?.message
  const input = (name: keyof ProductFormValues, label: string, type = 'text') => <label className="farmer-form-field"><span>{label}</span><input type={type} {...register(name)}/>{field(name) && <small className="farmer-field-error">{field(name)}</small>}</label>
  return <div className="farmer-page farmer-add-page">
    <div className="farmer-page-heading"><div><span className="farmer-breadcrumb">FARMER / WORKSPACE</span><h1>{editProduct ? 'Edit product' : 'Add a product'}</h1><p>Give buyers the details they need to buy with confidence.</p></div><div className="farmer-form-actions"><button className="farmer-secondary" onClick={()=>handleSubmit(values=>save(values,'Draft'))()}>Save draft</button><button className="farmer-primary" onClick={()=>handleSubmit(values=>save(values,'Active'))()}>{editProduct?'Save changes':'Publish product'}</button></div></div>
    {savedMessage&&<div className="farmer-save-message"><Check size={14}/>{savedMessage}</div>}
    <form className="farmer-add-layout" onSubmit={event=>event.preventDefault()}>
      <div className="farmer-form-main">
        <section className="farmer-card product-form-section"><h2><span>01</span> Product details</h2>{input('name','Product name *')}<div className="farmer-form-two">{<label className="farmer-form-field"><span>Category *</span><select {...register('category')}><option>Vegetables</option><option>Fruits</option><option>Cereals &amp; grains</option><option>Tubers &amp; roots</option><option>Legumes</option><option>Other agricultural products</option></select>{field('category')&&<small className="farmer-field-error">{field('category')}</small>}</label>}{input('variety','Variety')}</div><label className="farmer-form-field"><span>Description *</span><textarea rows={2} {...register('description')}/>{field('description')&&<small className="farmer-field-error">{field('description')}</small>}</label></section>
        <section className="farmer-card product-photos-section"><h2><span>02</span> Product photos</h2><p>JPG or PNG, up to 5 MB each. Add up to 5 photos.</p><div className="farmer-photo-uploader">{photos.map(photo=><div className="farmer-photo-preview" key={photo.id}><img src={photo.url} alt="Product preview"/><button type="button" onClick={()=>removePhoto(photo.id)} aria-label="Remove photo"><X size={12}/></button>{(photo.id==='cover'||photos[0].id===photo.id)&&<small>Cover photo</small>}</div>)}{photos.length<5&&<label className="farmer-photo-drop" onDragOver={event=>event.preventDefault()} onDrop={event=>{event.preventDefault();handleFiles(event.dataTransfer.files)}}><ImagePlus size={16}/><strong>+ Add product photos</strong><span>Choose files or drag and drop here</span><input type="file" accept="image/png,image/jpeg,image/webp" multiple onChange={event=>{handleFiles(event.target.files);event.target.value=''}}/></label>}</div>{photoError&&<small className="farmer-field-error">{photoError}</small>}</section>
        <section className="farmer-card product-pricing-section"><h2><span>03</span> Pricing &amp; availability</h2><div className="farmer-form-three">{input('price','Price (RWF) *','number')}<label className="farmer-form-field"><span>Unit *</span><select {...register('unit')}><option>Kilogram (kg)</option><option>Ton</option><option>Piece</option><option>Crate</option><option>Bag</option><option>Litre</option></select>{field('unit')&&<small className="farmer-field-error">{field('unit')}</small>}</label>{input('quantity','Available stock *','number')}</div><div className="farmer-form-two">{input('minimumOrder','Minimum order')}{input('availableFrom','Available from')}</div>{field('quantity')&&<small className="farmer-field-error">{field('quantity')}</small>}</section>
        <button type="button" className="farmer-cancel-link" onClick={cancel}>Cancel</button>
      </div>
      <aside className="farmer-form-side">
        <section className="farmer-card publish-checklist"><h2>Ready for the marketplace?</h2><p>A complete listing helps the right buyers find your harvest.</p><div><Check size={13}/> Product details added</div><div><Check size={13}/> At least 1 clear photo</div><div><Check size={13}/> Price and stock updated</div><div className="pending-check">○ &nbsp; Review before publishing</div><small>Visible to all buyers after approval</small></section>
        <section className="farmer-card pickup-card"><h2>Pickup &amp; delivery</h2><label className="farmer-form-field"><span>Farm location</span><input {...register('location')}/>{field('location')&&<small className="farmer-field-error">{field('location')}</small>}</label><label className="farmer-checkbox"><input type="checkbox" checked={pickup} onChange={event=>setPickup(event.target.checked)}/> Pickup at farm</label><label className="farmer-checkbox"><input type="checkbox" checked={delivery} onChange={event=>setDelivery(event.target.checked)}/> Delivery available</label></section>
        <section className="farmer-harvest-note"><h2>Your harvest. Your price.</h2><p>You’re always in control. Update your price, stock or availability whenever your harvest changes.</p><button type="button">View listing guidelines →</button></section>
      </aside>
    </form>
  </div>
}
