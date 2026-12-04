import { createContext } from 'react'
import type { PlatformReport, ReportStatus } from '../types/report.types'

export interface ReportWorkspaceValue {
  reports: PlatformReport[]
  updateReport: (id: string, status: ReportStatus, note?: string) => void
}

export const ReportWorkspaceContext = createContext<ReportWorkspaceValue | null>(null)
