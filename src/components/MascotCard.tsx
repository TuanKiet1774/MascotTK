import { Mascot } from 'page-mascot'
import type { MascotEntry } from '../types'

export type MascotCardProps = {
  mascot: MascotEntry
  size?: number
  onExpand: (mascot: MascotEntry) => void
}

export function MascotCard({ mascot, size = 160, onExpand }: MascotCardProps) {
  return (
    <article className="card">
      <div className="stage">
        <button
          type="button"
          className="expand-btn"
          aria-label={`Phóng to ${mascot.name}`}
          title={`Phóng to ${mascot.name}`}
          onClick={() => onExpand(mascot)}
        >
          <i className="fa-solid fa-expand" aria-hidden="true" />
        </button>
        <Mascot
          directions={mascot.directions}
          reactions={mascot.reactions}
          size={size}
          label={mascot.name}
        />
      </div>
      <div className="card-header">
        <h2 className="card-title">{mascot.name}</h2>
      </div>
      <p className="card-desc">{mascot.description}</p>
    </article>
  )
}
