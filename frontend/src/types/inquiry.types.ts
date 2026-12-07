export type BuyerInquiryStatus = 'Pending' | 'Responded' | 'Accepted' | 'Declined' | 'Closed'

export interface BuyerPurchaseInquiry {
  id: string
  reference: string
  buyerName: string
  buyerLocation: string
  farmerName: string
  productId: string
  productName: string
  image: string
  unitPrice: number
  quantity: number
  unit: string
  preferredDate: string
  message: string
  response: string
  status: BuyerInquiryStatus
  createdAt: string
  sharePhone: boolean
}
