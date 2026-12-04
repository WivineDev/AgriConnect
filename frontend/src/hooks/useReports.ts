import { useContext } from 'react'
import { ReportWorkspaceContext } from '../context/report-context'

export function useReports() {
  const context = useContext(ReportWorkspaceContext)
  if (!context) throw new Error('useReports must be used within ReportWorkspaceProvider')
  return context
}
