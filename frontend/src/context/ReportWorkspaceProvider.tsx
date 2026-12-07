import { useMemo, useState, type ReactNode } from 'react'
import { initialReports } from '../data/adminReports'
import { ReportWorkspaceContext } from './report-context'
import type { ReportStatus } from '../types/report.types'

export function ReportWorkspaceProvider({ children }: { children: ReactNode }) {
  const [reports, setReports] = useState(initialReports)
  const value = useMemo(() => ({
    reports,
    updateReport: (id: string, status: ReportStatus, note?: string) => setReports(items => items.map(report => report.id === id ? { ...report, status, resolutionNote:note ?? report.resolutionNote } : report)),
  }), [reports])
  return <ReportWorkspaceContext.Provider value={value}>{children}</ReportWorkspaceContext.Provider>
}
