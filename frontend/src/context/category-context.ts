import { createContext } from 'react'
import type { ProductCategory } from '../types/category.types'

export interface CategoryWorkspaceValue {
  categories: ProductCategory[]
  uncategorizedCount: number
  saveCategory: (category: ProductCategory) => void
  toggleCategory: (id: string) => void
  removeCategory: (id: string) => void
}

export const CategoryWorkspaceContext = createContext<CategoryWorkspaceValue | null>(null)
