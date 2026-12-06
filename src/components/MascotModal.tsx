import { useEffect, useState } from 'react'
import JSZip from 'jszip'
import { Mascot, REACTIONS, type Reaction } from './Mascot'
import type { MascotEntry } from '../types'

export type MascotModalProps = {
  mascot: MascotEntry | null
  size?: number
  onClose: () => void
}

const REACTION_LABELS: Record<Reaction, string> = {
  blink: 'Chớp mắt',
  heart: 'Thả tim',
  sparkle: 'Lấp lánh',
  surprised: 'Ngạc nhiên',
  wink: 'Mắt sao',
  bashful: 'Ngại ngùng',
  sleepy: 'Buồn ngủ',
  dizzy: 'Chóng mặt',
  delighted: 'Phấn khích',
}

function fileNameFromUrl(url: string, fallback: string) {
  const clean = url.split('?')[0].split('#')[0]
  const name = clean.split('/').pop()
  return name && name.length > 0 ? name : fallback
}

export function MascotModal({ mascot, size = 300, onClose }: MascotModalProps) {
  const [selectedReaction, setSelectedReaction] = useState<Reaction | null>(null)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    setSelectedReaction(null)
    setDownloading(false)
  }, [mascot])

  useEffect(() => {
    if (!mascot) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mascot, onClose])

  if (!mascot) return null

  const handleDownload = async () => {
    if (downloading) return
    setDownloading(true)
    try {
      const files = [
        { url: mascot.directions, fallback: `${mascot.id}-directions.webp` },
        { url: mascot.reactions, fallback: `${mascot.id}-reactions.webp` },
      ]
      const buffers = await Promise.all(
        files.map(async ({ url, fallback }) => {
          const res = await fetch(url)
          if (!res.ok) {
            throw new Error(`Failed to fetch ${url}: ${res.status}`)
          }
          return {
            name: fileNameFromUrl(url, fallback),
            data: await res.arrayBuffer(),
          }
        }),
      )

      const zip = new JSZip()
      for (const file of buffers) {
        zip.file(file.name, file.data)
      }
      const blob = await zip.generateAsync({ type: 'blob', compression: 'STORE' })
      const objectUrl = URL.createObjectURL(blob)
      try {
        const link = document.createElement('a')
        link.href = objectUrl
        link.download = `${mascot.id}.zip`
        document.body.appendChild(link)
        link.click()
        link.remove()
      } finally {
        URL.revokeObjectURL(objectUrl)
      }
    } finally {
      setDownloading(false)
    }
  }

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
      <div className="modal modal--zoom">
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
            activeReaction={selectedReaction}
          />
        </div>

        <div className="reaction-bar" role="group" aria-label="Chọn biểu cảm">
          <button
            type="button"
            className="reaction-btn"
            aria-pressed={selectedReaction === null}
            onClick={() => setSelectedReaction(null)}
          >
            Tự động
          </button>
          {REACTIONS.map((item) => (
            <button
              key={item}
              type="button"
              className="reaction-btn"
              aria-pressed={selectedReaction === item}
              onClick={() => setSelectedReaction((prev) => (prev === item ? null : item))}
            >
              {REACTION_LABELS[item]}
            </button>
          ))}
        </div>

        <div className="modal-footer">
          <p className="modal-desc">{mascot.description}</p>
          <button
            type="button"
            className="action-btn action-btn--primary modal-download"
            disabled={downloading}
            onClick={handleDownload}
          >
            <i className="fa-solid fa-download" aria-hidden="true" />
            {downloading ? 'Đang nén...' : 'Tải Mascot'}
          </button>
        </div>
      </div>
    </div>
  )
}
