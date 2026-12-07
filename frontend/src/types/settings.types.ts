export interface PlatformSettings {
  platformName: string
  contactEmail: string
  contactPhone: string
  defaultLanguage: string
  currency: 'RWF'
  timezone: string
  dateFormat: string
  availableLanguages: string
  marketplaceControls: {
    newUserRegistrations: boolean
    farmerVerification: boolean
    listingApproval: boolean
    maintenanceMode: boolean
  }
  notifications: {
    pendingVerifications: boolean
    highPriorityReports: boolean
    weeklyPlatformSummary: boolean
    newRegistrations: boolean
    productSubmissions: boolean
    buyerInquiries: boolean
  }
  security: {
    confirmModerationActions: boolean
    notifyNewAdminSessions: boolean
    requireTwoStepVerification: boolean
  }
}
