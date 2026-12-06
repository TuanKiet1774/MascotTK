import { useEffect } from 'react'
import { Mascot } from 'page-mascot'
import type { MascotEntry } from '../types'

export type MascotModalProps = {
  mascot: MascotEntry | null
  size?: number
  onClose: () => void
}

export function MascotModal({ mascot, size = 300, onClose }: MascotModalProps) {
  useEffect(() => {
    if (!mascot) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mascot, onClose])

  if (!mascot) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-mascot-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal">
        <div className="modal-header">
          <h2 id="modal-mascot-title" className="modal-title">
            {mascot.name}
          </h2>
          <button
            type="button"
            className="modal-close"
            aria-label="Đóng hộp thoại"
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <div className="modal-stage">
          <Mascot
            directions={mascot.directions}
            reactions={mascot.reactions}
            size={size}
            label={mascot.name}
          />
        </div>

        <p className="modal-desc">{mascot.description}</p>
      </div>
    </div>
  )
}
