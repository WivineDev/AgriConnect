export interface ProductCategory {
  id: string
  name: string
  slug: string
  description: string
  productSummary: string
  productCount: number
  active: boolean
  createdAt: string
  parentCategoryId?: string
}
