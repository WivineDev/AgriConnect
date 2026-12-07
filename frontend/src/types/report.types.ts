export type ReportStatus = 'pending' | 'under_review' | 'resolved' | 'dismissed'
export type ReportPriority = 'low' | 'medium' | 'high' | 'critical'

export interface PlatformReport {
  id: string
  reporterName: string
  reportedUser?: string
  reportedItem?: string
  reportedItemId?: string
  itemType: 'Product listing' | 'User account' | 'Conversation'
  type: string
  description: string
  priority: ReportPriority
  status: ReportStatus
  createdAt: string
  reporterNote: string
  location?: string
  resolutionNote?: string
}
