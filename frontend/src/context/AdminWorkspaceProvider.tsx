import { useMemo, useState, type ReactNode } from 'react'
import { initialAdminUsers, initialApplications, initialModerationProducts } from '../data/adminWorkspace'
import { AdminWorkspaceContext } from './admin-workspace-context'
import type { AdminUser, AdminVerificationStatus, ProductModerationStatus } from '../types/admin.types'

export function AdminWorkspaceProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState(initialAdminUsers)
  const [applications, setApplications] = useState(initialApplications)
  const [moderationProducts, setModerationProducts] = useState(initialModerationProducts)
  const value = useMemo(() => ({
    users,
    applications,
    moderationProducts,
    setUserStatus: (id: string, status: AdminUser['status']) => setUsers(items => items.map(user => user.id === id ? { ...user, status } : user)),
    updateUser: (id: string, changes: Partial<Pick<AdminUser, 'name' | 'email' | 'phone' | 'role' | 'district'>>) => setUsers(items => items.map(user => user.id === id ? { ...user, ...changes } : user)),
    addUser: (user: AdminUser) => setUsers(items => [user, ...items]),
    setApplicationStatus: (id: string, status: AdminVerificationStatus, reviewNote?: string) => {
      const application = applications.find(item => item.id === id)
      setApplications(items => items.map(item => item.id === id ? { ...item, status, reviewNote, rejectionReason:status === 'Rejected' ? reviewNote : undefined } : item))
      if (application) {
        const verification = status === 'Approved' ? 'Verified' : status === 'Rejected' ? 'Rejected' : 'Pending'
        setUsers(items => items.map(user => user.name === application.name && user.role === 'Farmer' ? { ...user, verification } : user))
      }
    },
    setProductStatus: (id: string, status: ProductModerationStatus, reason?: string) => setModerationProducts(items => items.map(product => product.id === id ? { ...product, status, moderationReason:reason } : product)),
  }), [users, applications, moderationProducts])
  return <AdminWorkspaceContext.Provider value={value}>{children}</AdminWorkspaceContext.Provider>
}
