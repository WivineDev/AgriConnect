import type { FarmProfileData } from '../types/farm.types'

export const initialFarmProfile: FarmProfileData = {
  farmName: 'Uwase Family Farm',
  farmerName: 'Marie Uwase',
  province: 'Eastern Province',
  district: 'Nyagatare',
  about: 'We are a family-run farm in Nyagatare, growing fresh vegetables and fruits with care. We connect buyers to honest, local produce and reliable harvests.',
  phone: '+250 788 456 210',
  email: 'marie.uwase@email.com',
  showPhoneToVerifiedBuyers: true,
  coverImage: '/images/banners/farmer-storefront.png',
  profileImage: '/images/farmers/marie-uwase.png',
  verifiedOn: '12 May 2025',
}
