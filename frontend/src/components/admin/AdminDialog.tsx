import type { ReactNode, MouseEvent } from 'react'
import { X } from 'lucide-react'

export default function AdminDialog({ title, children, onClose, wide = false }: { title: string; children: ReactNode; onClose: () => void; wide?: boolean }) {
  const onBackdrop = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose()
  }
  return (
    <div className="admin-modal-backdrop" onMouseDown={onBackdrop}>
      <section className={`admin-modal${wide ? ' wide' : ''}`} role="dialog" aria-modal="true" aria-labelledby="admin-dialog-title">
        <button type="button" className="admin-modal-close" onClick={onClose} aria-label="Close dialog"><X size={17}/></button>
        <h2 id="admin-dialog-title">{title}</h2>
        {children}
      </section>
    </div>
  )
}
