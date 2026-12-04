import { useMemo, useState, type ReactNode } from 'react'
import { initialPlatformSettings } from '../data/platformSettings'
import { SettingsWorkspaceContext } from './settings-context'

export function SettingsWorkspaceProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState(initialPlatformSettings)
  const value = useMemo(() => ({ settings, saveSettings:setSettings }), [settings])
  return <SettingsWorkspaceContext.Provider value={value}>{children}</SettingsWorkspaceContext.Provider>
}
