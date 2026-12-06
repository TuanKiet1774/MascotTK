import { useState } from 'react'
import { Mascot } from 'page-mascot'

type MascotEntry = {
  id: string
  name: string
  description: string
  directions: string
  reactions: string
}

const MASCOTS: MascotEntry[] = [
  {
    id: 'logo',
    name: 'Logo Boy',
    description: 'Messy dark-brown hair, round dark frames, warm blush, and a muted teal tee.',
    directions: '/mascots/logo-directions.webp',
    reactions: '/mascots/logo-reactions.webp',
  },
  {
    id: 'tuankiet',
    name: 'Tuankiet',
    description: 'Short textured black hair, rectangular black glasses, and a charcoal crew-neck tee.',
    directions: '/mascots/tuankiet-directions.webp',
    reactions: '/mascots/tuankiet-reactions.webp',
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
  const [boops, setBoops] = useState<Record<string, number>>({})

  const handleBoop = (id: string) => {
    setBoops((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }))
  }

  return (
    <main className={dark ? 'page page--dark' : 'page'}>
      <div className="shell">
        <header className="hero">
          <span className="eyebrow">Page Mascot Collection · {MASCOTS.length} Characters</span>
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
            <article key={m.id} className="card">
              <div
                className="stage"
                onClick={(e) => {
                  if (e.target instanceof Element && e.target.closest('button')) {
                    handleBoop(m.id)
                  }
                }}
              >
                <Mascot
                  directions={m.directions}
                  reactions={m.reactions}
                  size={size}
                  label={m.name}
                />
              </div>
              <div className="card-header">
                <h2 className="card-title">{m.name}</h2>
                <span className="boop-badge">Boops: {boops[m.id] ?? 0}</span>
              </div>
              <p className="card-desc">{m.description}</p>
            </article>
          ))}
        </section>

        <p className="tip">
          Tip: click 4+ times quickly on a mascot for a dizzy reaction, or toggle Dark Canvas to
          inspect the transparent edges and bottom fade.
        </p>
      </div>
    </main>
  )
}
