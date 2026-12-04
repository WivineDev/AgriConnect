import { createContext } from 'react'
import type { PlatformSettings } from '../types/settings.types'

export interface SettingsWorkspaceValue {
  settings: PlatformSettings
  saveSettings: (settings: PlatformSettings) => void
}

export const SettingsWorkspaceContext = createContext<SettingsWorkspaceValue | null>(null)
