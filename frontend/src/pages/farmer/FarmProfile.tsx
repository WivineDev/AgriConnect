import { useState } from 'react'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { BadgeCheck, Camera, Check, Eye, MapPin, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useFarmerWorkspace } from '../../hooks/useFarmerWorkspace'
import type { FarmProfileData } from '../../types/farm.types'

const profileSchema = z.object({
  farmName: z.string().trim().min(2, 'Enter a farm name.'),
  farmerName: z.string().trim().min(2, 'Enter the farm owner name.'),
  province: z.string().trim().min(2, 'Enter a province.'),
  district: z.string().trim().min(2, 'Enter a district.'),
  about: z.string().trim().min(20, 'Add at least 20 characters about your farm.'),
  phone: z.string().trim().min(9, 'Enter a valid phone number.'),
  email: z.string().trim().email('Enter a valid email address.'),
  showPhoneToVerifiedBuyers: z.boolean(),
})
type ProfileFields = z.infer<typeof profileSchema>
const fileAsDataUrl = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader()
  reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Could not read the selected image.'))
  reader.onerror = () => reject(new Error('Could not read the selected image.'))
  reader.readAsDataURL(file)
})

export default function FarmProfile() {
  const { farmProfile, updateFarmProfile } = useFarmerWorkspace()
  const [coverImage, setCoverImage] = useState(farmProfile.coverImage)
  const [profileImage, setProfileImage] = useState(farmProfile.profileImage)
  const [imageError, setImageError] = useState('')
  const [success, setSuccess] = useState(false)
  const { register, handleSubmit, control, formState: { errors } } = useForm<ProfileFields>({
    resolver: zodResolver(profileSchema),
    defaultValues: farmProfile,
  })

  const updateImage = async (file: File | undefined, setter: (value: string) => void) => {
    if (!file) return
    setImageError('')
    if (!file.type.startsWith('image/')) {
      setImageError('Choose an image file.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageError('Images must be smaller than 5 MB.')
      return
    }
    try {
      setter(await fileAsDataUrl(file))
    } catch (error) {
      setImageError(error instanceof Error ? error.message : 'Could not read the selected image.')
    }
  }

  const save = (fields: ProfileFields) => {
    const updated: FarmProfileData = { ...farmProfile, ...fields, coverImage, profileImage }
    updateFarmProfile(updated)
    setSuccess(true)
    window.setTimeout(() => setSuccess(false), 3500)
  }
  const aboutLength = useWatch({ control, name:'about' })?.length ?? 0

  return (
    <div className="farmer-page farm-profile-page">
      <div className="farmer-page-heading farm-profile-heading">
        <div>
          <span className="farmer-breadcrumb">FARMER / WORKSPACE</span>
          <h1>My farm profile</h1>
          <p>Tell your story and help buyers get to know your farm.</p>
        </div>
        <div className="farm-profile-heading-actions">
          <Link className="farmer-secondary" to="/farmers/marie-uwase"><Eye size={14}/> View public profile</Link>
          <button className="farmer-primary" type="submit" form="farm-profile-form"><Check size={14}/> Save changes</button>
        </div>
      </div>
      {success && <div className="farmer-save-message"><Check size={14}/> Your farm profile has been updated.</div>}
      {imageError && <p className="farm-image-error" role="alert">{imageError}</p>}
      <form id="farm-profile-form" onSubmit={handleSubmit(save)} className="farm-profile-layout">
        <div className="farm-profile-form-column">
          <section className="farmer-card farm-info-card">
            <div className="farm-section-title"><div><h2>Farm information</h2></div></div>
            <div className="farm-form-grid">
              <label className="farmer-form-field">Farm name *<input {...register('farmName')} placeholder="Your farm name"/>{errors.farmName && <small className="farmer-field-error">{errors.farmName.message}</small>}</label>
              <label className="farmer-form-field">Farmer name *<input {...register('farmerName')} placeholder="Full name"/>{errors.farmerName && <small className="farmer-field-error">{errors.farmerName.message}</small>}</label>
              <label className="farmer-form-field">Province *<select {...register('province')}><option>Eastern Province</option><option>Northern Province</option><option>Southern Province</option><option>Western Province</option><option>Kigali City</option></select>{errors.province && <small className="farmer-field-error">{errors.province.message}</small>}</label>
              <label className="farmer-form-field">District *<select {...register('district')}><option>Nyagatare</option><option>Musanze</option><option>Huye</option><option>Rubavu</option><option>Gicumbi</option><option>Kigali</option></select>{errors.district && <small className="farmer-field-error">{errors.district.message}</small>}</label>
              <label className="farmer-form-field farm-about-field">About your farm<textarea maxLength={500} {...register('about')} placeholder="Share what makes your farm special..."/>{errors.about && <small className="farmer-field-error">{errors.about.message}</small>}<small className="farm-about-count">Share your farming practices, specialities and story. {aboutLength} / 500 characters</small></label>
            </div>
          </section>
          <section className="farmer-card farm-contact-card">
            <div className="farm-section-title"><div><h2>Contact &amp; communication</h2></div></div>
            <div className="farm-form-grid">
              <label className="farmer-form-field">Phone number *<input {...register('phone')} type="tel" placeholder="+250 7xx xxx xxx"/>{errors.phone && <small className="farmer-field-error">{errors.phone.message}</small>}</label>
              <label className="farmer-form-field">Email address<input {...register('email')} type="email" placeholder="you@example.com"/>{errors.email && <small className="farmer-field-error">{errors.email.message}</small>}</label>
            </div>
            <label className="farm-contact-toggle"><input {...register('showPhoneToVerifiedBuyers')} type="checkbox"/><span>Show my phone number to verified buyers</span></label>
          </section>
          <div className="farm-verified-note"><div className="farm-verified-copy"><Check size={17}/><div><strong>Your farm is verified</strong><span>Your identity and farm location were reviewed on {farmProfile.verifiedOn}.</span><small>Keep your information current to maintain buyer trust.</small></div></div><span className="farm-status-chip">Verified farmer</span></div>
        </div>
        <div className="farm-profile-preview-column">
          <section className="farmer-card farm-preview-card">
            <div className="farm-preview-cover">
              {coverImage && <img src={coverImage} alt="Farm cover" />}
              <label className="farm-image-edit cover-edit"><Camera size={13}/> Change cover<input type="file" accept="image/*" onChange={event => updateImage(event.target.files?.[0], setCoverImage)}/></label>
              {coverImage && <button className="farm-image-remove cover-remove" type="button" onClick={() => setCoverImage('')} aria-label="Remove cover photo"><Trash2 size={12}/></button>}
            </div>
            <div className="farm-preview-details">
              <div className="farm-avatar-wrap">{profileImage && <img src={profileImage} alt="Farm owner" />}{profileImage && <button className="farm-image-remove avatar-remove" type="button" onClick={() => setProfileImage('')} aria-label="Remove profile photo"><Trash2 size={11}/></button>}</div>
              <span className="farm-preview-verified"><BadgeCheck size={13}/> Verified farm</span>
              <h2>{farmProfile.farmName}</h2><p>{farmProfile.farmerName}</p>
              <span className="farm-preview-location"><MapPin size={12}/>{farmProfile.district}, {farmProfile.province}</span>
              <div className="farm-preview-about"><strong>Fresh from our family to yours.</strong><span>Local vegetables and fruits, grown with care in the heart of Eastern Rwanda.</span></div>
              <div className="farm-preview-meta"><span><strong>12</strong> Active products</span><span><strong>4.9</strong> Buyer rating</span></div>
              <Link to="/farmers/marie-uwase" className="farm-public-link">PUBLIC PROFILE PREVIEW</Link>
            </div>
          </section>
          <section className="farmer-card farm-photo-card">
            <div className="farm-section-title"><div><h2>Farm photography</h2><p>Let buyers see where their food comes from.</p></div></div>
            <label className="farm-photo-upload"><Camera size={13}/><strong>Change cover photo</strong><input type="file" accept="image/*" onChange={event => updateImage(event.target.files?.[0], setCoverImage)}/></label>
            <label className="farm-photo-upload"><Camera size={13}/><strong>Change profile photo</strong><input type="file" accept="image/*" onChange={event => updateImage(event.target.files?.[0], setProfileImage)}/></label>
            <small className="farm-photo-recommendation">Recommended cover size: 1600 × 600 px</small>
          </section>
        </div>
      </form>
    </div>
  )
}
