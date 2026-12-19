import { useState } from 'react'
import { MakeOwnModal } from './components/MakeOwnModal'
import { MascotCard } from './components/MascotCard'
import { MascotModal } from './components/MascotModal'
import type { MascotEntry } from './types'

const MASCOTS: MascotEntry[] = [
  {
    id: 'logo',
    name: 'Logo Boy',
    description: 'Tóc nâu sẫm bồng bềnh, kính gọng tròn tối màu, má hồng ấm áp và áo thun xanh cổ vịt trầm.',
    directions: '/logoboy/logo-directions.webp',
    reactions: '/logoboy/logo-reactions.webp',
  },
  {
    id: 'macon',
    name: 'Macon-SGP',
    description:
      'Mũ trùm đen có sừng viền vàng kèm huy hiệu SGP, mắt vàng hổ phách, răng nanh nhỏ và giáp ngực ngôi sao.',
    directions: '/macon/macon-directions.webp',
    reactions: '/macon/macon-reactions.webp',
  },
  {
    id: 'logoboy-admin',
    name: 'Logo Boy (Admin)',
    description:
      'Mũ bảo hộ vàng gắn biểu tượng bánh răng, tóc nâu bồng bềnh, kính tròn đen và áo thun xanh cổ vịt.',
    directions: '/logoboy-admin/logoboy-admin-directions.webp',
    reactions: '/logoboy-admin/logoboy-admin-reactions.webp',
  },
  {
    id: 'flash-sen',
    name: 'Flash Sen',
    description:
      'Tóc trắng vuốt ngược điểm vệt lửa cam đỏ, giáp đen viền đỏ cùng huy hiệu tròn vàng cam.',
    directions: '/flash-sen/flash-sen-directions.webp',
    reactions: '/flash-sen/flash-sen-reactions.webp',
  },
  {
    id: 'bpoly',
    name: 'BPOLY',
    description:
      'Chiến binh Ong siêu anh hùng với mũ giáp vàng cam, kính cam trong suốt, cầu vai đỏ và huy hiệu chữ F trước ngực.',
    directions: '/bpoly/bpoly-directions.webp',
    reactions: '/bpoly/bpoly-reactions.webp',
  },
  {
    id: 'boomie',
    name: 'Boomie',
    description:
      'Chú sói xám lông xù với vết sẹo dọc qua mắt phải, đôi mắt đỏ rực và áo hoodie đỏ viền dây rút tối màu.',
    directions: '/boomie/boomie-directions.webp',
    reactions: '/boomie/boomie-reactions.webp',
  },
  {
    id: 'starbea',
    name: 'StarBeA',
    description:
      'Cậu bé chibi tóc xoăn đỏ thẫm, đôi mắt đỏ rực, hình ngôi sao hồng cam trên hai má và áo đấu đen viền đỏ.',
    directions: '/starbea/starbea-directions.webp',
    reactions: '/starbea/starbea-reactions.webp',
  },
  {
    id: 'ngan-butter',
    name: 'Ngân Butter',
    description:
      'Tóc bob vàng bạch kim mái thưa, mắt nâu ấm áp, dây chuyền vàng mảnh và áo đấu trắng cổ V viền tối màu.',
    directions: '/ngan-butter/ngan-butter-directions.webp',
    reactions: '/ngan-butter/ngan-butter-reactions.webp',
  },
  {
    id: 'shizuka',
    name: 'Shizuka',
    description:
      'Tóc đen tết hai bên kèm kẹp bướm trắng bạc, mắt nâu tròn ấm áp, dây chuyền vàng mảnh và áo đấu trắng cổ V viền tối màu.',
    directions: '/shizuka/shizuka-directions.webp',
    reactions: '/shizuka/shizuka-reactions.webp',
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
  const [showMakeOwn, setShowMakeOwn] = useState(false)

  return (
    <main className={dark ? 'page page--dark' : 'page'}>
      <div className="shell">
        <header className="hero">
          <h1 className="title">Interactive Mascot Studio</h1>

          <div className="hero-actions">
            <a
              className="action-btn"
              href="https://github.com/TuanKiet1774"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-github" aria-hidden="true" />
              My Github
            </a>
            <button
              type="button"
              className="action-btn action-btn--primary"
              onClick={() => setShowMakeOwn(true)}
            >
              <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
              Make own
            </button>
            <a
              className="action-btn"
              href="https://koboyo.com/page-mascot"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
              Page-mascot
            </a>
          </div>
        </header>

        <div className="controls">
          <div className="pill-group" role="group" aria-label="Kích thước mascot">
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

          <div className="pill-group" role="group" aria-label="Giao diện nền">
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

        <section className="grid" aria-label="Bộ sưu tập mascot">
          {MASCOTS.map((m) => (
            <MascotCard key={m.id} mascot={m} size={size} onExpand={setExpanded} />
          ))}
        </section>
      </div>

      <MascotModal mascot={expanded} onClose={() => setExpanded(null)} />
      <MakeOwnModal open={showMakeOwn} onClose={() => setShowMakeOwn(false)} />
    </main>
  )
}
