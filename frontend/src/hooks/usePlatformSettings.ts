import { useContext } from 'react'
import { SettingsWorkspaceContext } from '../context/settings-context'

export function usePlatformSettings() {
  const context = useContext(SettingsWorkspaceContext)
  if (!context) throw new Error('usePlatformSettings must be used within SettingsWorkspaceProvider')
  return context
}
