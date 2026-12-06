import { useState } from 'react'
import { MascotCard } from './components/MascotCard'
import { MascotModal } from './components/MascotModal'
import type { MascotEntry } from './types'

const MASCOTS: MascotEntry[] = [
  {
    id: 'logo',
    name: 'Logo Boy',
    description: 'Messy dark-brown hair, round dark frames, warm blush, and a muted teal tee.',
    directions: '/logoboy/logo-directions.webp',
    reactions: '/logoboy/logo-reactions.webp',
  },
  {
    id: 'tuankiet',
    name: 'Tuankiet',
    description: 'Short textured black hair, rectangular black glasses, and a charcoal crew-neck tee.',
    directions: '/tuankiet/tuankiet-directions.webp',
    reactions: '/tuankiet/tuankiet-reactions.webp',
  },
]

const SIZES = [
  { label: 'S', value: 120 },
  { label: 'M', value: 160 },
  { label: 'L', value: 200 },
] as const

export default function App() {
  const [size, setSize] = useState<number>(160)
  const [dark, setDark] = useState(false)
  const [expanded, setExpanded] = useState<MascotEntry | null>(null)

  return (
    <main className={dark ? 'page page--dark' : 'page'}>
      <div className="shell">
        <header className="hero">
          <h1 className="title">Interactive Mascot Studio</h1>
          <p className="subtitle">
            Move your cursor anywhere on the page to make every character look toward it. Click any
            mascot to boop them, or click rapidly to make them dizzy.
          </p>

          <div className="controls">
            <div className="pill-group" role="group" aria-label="Mascot size">
              {SIZES.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  className="pill-btn"
                  aria-pressed={size === s.value}
                  onClick={() => setSize(s.value)}
                >
                  {s.label} ({s.value}px)
                </button>
              ))}
            </div>

            <div className="pill-group" role="group" aria-label="Surface theme">
              <button
                type="button"
                className="pill-btn"
                aria-pressed={!dark}
                onClick={() => setDark(false)}
              >
                Light Canvas
              </button>
              <button
                type="button"
                className="pill-btn"
                aria-pressed={dark}
                onClick={() => setDark(true)}
              >
                Dark Canvas
              </button>
            </div>
          </div>
        </header>

        <section className="grid" aria-label="Mascot gallery">
          {MASCOTS.map((m) => (
            <MascotCard key={m.id} mascot={m} size={size} onExpand={setExpanded} />
          ))}
        </section>
      </div>

      <MascotModal mascot={expanded} onClose={() => setExpanded(null)} />
    </main>
  )
}
