import { useMemo, useState, type ReactNode } from 'react'
import { initialFarmerInquiries, initialFarmerProducts } from '../data/farmerWorkspace'
import { initialFarmProfile } from '../data/farmProfile'
import { initialBuyerInquiries } from '../data/buyerInquiries'
import { FarmerWorkspaceContext } from './farmer-workspace-context'
import type { FarmerProduct, InquiryStatus } from '../types/farmer.types'
import type { FarmProfileData } from '../types/farm.types'
import type { BuyerInquiryStatus, BuyerPurchaseInquiry } from '../types/inquiry.types'

export function FarmerWorkspaceProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState(initialFarmerProducts)
  const [inquiries, setInquiries] = useState(initialFarmerInquiries)
  const [buyerInquiries, setBuyerInquiries] = useState(initialBuyerInquiries)
  const [farmProfile, setFarmProfile] = useState(initialFarmProfile)
  const value = useMemo(() => ({
    products,
    inquiries,
    buyerInquiries,
    farmProfile,
    saveProduct: (product: FarmerProduct) => setProducts(items => {
      const exists = items.some(item => item.id === product.id)
      return exists ? items.map(item => item.id === product.id ? product : item) : [product, ...items]
    }),
    deleteProduct: (id: string) => setProducts(items => items.filter(item => item.id !== id)),
    setInquiryStatus: (id: string, status: InquiryStatus, response?: string) => {
      const inquiry = inquiries.find(item => item.id === id)
      setInquiries(items => items.map(item => item.id === id ? { ...item, status, response: response ?? item.response } : item))
      if (inquiry) {
        const buyerStatus: Record<InquiryStatus, BuyerInquiryStatus> = { New:'Pending', Replied:'Responded', Confirmed:'Accepted', Declined:'Declined' }
        setBuyerInquiries(items => items.map(item => item.reference === inquiry.reference ? { ...item, status:buyerStatus[status], response:response ?? item.response } : item))
      }
    },
    addBuyerInquiry: (inquiry: BuyerPurchaseInquiry) => {
      setBuyerInquiries(items => [inquiry, ...items])
      const product = products.find(item => item.name.toLowerCase() === inquiry.productName.toLowerCase())
      setInquiries(items => [{
        id:`farmer-${inquiry.id}`,
        reference:inquiry.reference,
        buyer:inquiry.buyerName,
        location:inquiry.buyerLocation,
        productId:product?.id ?? inquiry.productId,
        productName:inquiry.productName,
        quantity:inquiry.quantity,
        unit:inquiry.unit,
        status:'New',
        received:'Today',
        message:inquiry.message,
        response:'',
      }, ...items])
    },
    setBuyerInquiryStatus: (id: string, status: BuyerInquiryStatus) => setBuyerInquiries(items => items.map(item => item.id === id ? { ...item, status } : item)),
    updateFarmProfile: (profile: FarmProfileData) => setFarmProfile(profile),
  }), [products, inquiries, buyerInquiries, farmProfile])
  return <FarmerWorkspaceContext.Provider value={value}>{children}</FarmerWorkspaceContext.Provider>
}
