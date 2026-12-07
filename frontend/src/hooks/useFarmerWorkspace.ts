import { useContext } from 'react'
import { FarmerWorkspaceContext } from '../context/farmer-workspace-context'

export function useFarmerWorkspace() {
  const context = useContext(FarmerWorkspaceContext)
  if (!context) throw new Error('useFarmerWorkspace must be used within FarmerWorkspaceProvider')
  return context
}
