import { createContext } from 'react'
import type { FarmerInquiry, FarmerProduct, InquiryStatus } from '../types/farmer.types'
import type { FarmProfileData } from '../types/farm.types'
import type { BuyerInquiryStatus, BuyerPurchaseInquiry } from '../types/inquiry.types'

export interface FarmerWorkspaceValue {
  products: FarmerProduct[]
  inquiries: FarmerInquiry[]
  buyerInquiries: BuyerPurchaseInquiry[]
  farmProfile: FarmProfileData
  saveProduct: (product: FarmerProduct) => void
  deleteProduct: (id: string) => void
  setInquiryStatus: (id: string, status: InquiryStatus, response?: string) => void
  addBuyerInquiry: (inquiry: BuyerPurchaseInquiry) => void
  setBuyerInquiryStatus: (id: string, status: BuyerInquiryStatus) => void
  updateFarmProfile: (profile: FarmProfileData) => void
}

export const FarmerWorkspaceContext = createContext<FarmerWorkspaceValue | null>(null)
