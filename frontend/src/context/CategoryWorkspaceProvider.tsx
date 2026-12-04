import { useMemo, useState, type ReactNode } from 'react'
import { initialCategories } from '../data/adminCategories'
import { CategoryWorkspaceContext } from './category-context'
import type { ProductCategory } from '../types/category.types'

export function CategoryWorkspaceProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState(initialCategories)
  const [uncategorizedCount, setUncategorizedCount] = useState(12)
  const value = useMemo(() => ({
    categories,
    uncategorizedCount,
    saveCategory: (category: ProductCategory) => setCategories(items => {
      const exists = items.some(item => item.id === category.id)
      return exists ? items.map(item => item.id === category.id ? category : item) : [...items, category]
    }),
    toggleCategory: (id: string) => setCategories(items => items.map(item => item.id === id ? { ...item, active:!item.active } : item)),
    removeCategory: (id: string) => {
      const removed = categories.find(item => item.id === id)
      setCategories(items => items.filter(item => item.id !== id).map(item => item.parentCategoryId === id ? { ...item, parentCategoryId:undefined } : item))
      if (removed) setUncategorizedCount(count => count + removed.productCount)
    },
  }), [categories, uncategorizedCount])
  return <CategoryWorkspaceContext.Provider value={value}>{children}</CategoryWorkspaceContext.Provider>
}
