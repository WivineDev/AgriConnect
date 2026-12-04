import { useContext } from 'react'
import { AdminWorkspaceContext } from '../context/admin-workspace-context'

export function useAdminWorkspace() {
  const context = useContext(AdminWorkspaceContext)
  if (!context) throw new Error('useAdminWorkspace must be used within AdminWorkspaceProvider')
  return context
}
