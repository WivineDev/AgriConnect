import type { PlatformSettings } from '../types/settings.types'

export const initialPlatformSettings: PlatformSettings = {
  platformName:'AgriConnect Rwanda',
  contactEmail:'support@agriconnect.rw',
  contactPhone:'+250 788 000 120',
  defaultLanguage:'English',
  currency:'RWF',
  timezone:'Africa / Kigali (UTC +02:00)',
  dateFormat:'DD MMM YYYY',
  availableLanguages:'English · Kinyarwanda',
  marketplaceControls:{
    newUserRegistrations:true,
    farmerVerification:true,
    listingApproval:true,
    maintenanceMode:false,
  },
  notifications:{
    pendingVerifications:true,
    highPriorityReports:true,
    weeklyPlatformSummary:false,
    newRegistrations:true,
    productSubmissions:true,
    buyerInquiries:false,
  },
  security:{
    confirmModerationActions:true,
    notifyNewAdminSessions:true,
    requireTwoStepVerification:false,
  },
}
