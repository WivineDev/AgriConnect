import { useContext } from 'react'
import { CategoryWorkspaceContext } from '../context/category-context'

export function useCategories() {
  const context = useContext(CategoryWorkspaceContext)
  if (!context) throw new Error('useCategories must be used within CategoryWorkspaceProvider')
  return context
}
