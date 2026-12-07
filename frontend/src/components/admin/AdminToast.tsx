import { Check, X } from 'lucide-react'

export default function AdminToast({ message, onClose }: { message: string; onClose: () => void }) {
  if (!message) return null
  return <div className="admin-toast" role="status"><Check size={14}/><span>{message}</span><button type="button" onClick={onClose} aria-label="Dismiss notification"><X size={13}/></button></div>
}
