import { useEffect, useState, type ReactNode } from 'react'

export type MakeOwnModalProps = {
  open: boolean
  onClose: () => void
}

type CodeBlockProps = {
  code: string
  children: ReactNode
}

function CodeBlock({ code, children }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard may be unavailable outside secure contexts.
    }
  }

  return (
    <div className="guide-code">
      <button type="button" className="guide-copy" onClick={handleCopy}>
        {copied ? 'copied' : 'copy'}
      </button>
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  )
}

const INSTALL_CMD = 'npx skills add nilbuild/page-mascot --skill page-mascot --global --yes'
const PROMPT_CHAR = '/page-mascot a chibi otter with chocolate-brown fur'
const PROMPT_PHOTO = '/page-mascot make one that looks like me'
const PROMPT_STYLE = '/page-mascot a chibi fox, in the riso style'
const USAGE_CODE = `import { Mascot } from 'page-mascot'

<Mascot
  directions="/mascots/otter-directions.webp"
  reactions="/mascots/otter-reactions.webp"
/>`

export function MakeOwnModal({ open, onClose }: MakeOwnModalProps) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="make-own-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal modal--guide">
        <div className="modal-header guide-header">
          <div>
            <h2 id="make-own-title" className="modal-title">
              Tự tạo mascot riêng
            </h2>
            <p className="guide-subtitle">Để agent tự vẽ cho bạn.</p>
          </div>
          <button
            type="button"
            className="modal-close"
            aria-label="Đóng hộp thoại"
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <ol className="guide-steps">
          <li className="guide-step">
            <span className="guide-num" aria-hidden="true">
              1
            </span>
            <div className="guide-body">
              <h3 className="guide-step-title">Cài đặt skill</h3>
              <CodeBlock code={INSTALL_CMD}>
                <span className="tok-cmd">npx</span> skills add nilbuild/page-mascot{' '}
                <span className="tok-flag">--skill</span> page-mascot{' '}
                <span className="tok-flag">--global</span>{' '}
                <span className="tok-flag">--yes</span>
              </CodeBlock>
            </div>
          </li>

          <li className="guide-step">
            <span className="guide-num" aria-hidden="true">
              2
            </span>
            <div className="guide-body">
              <h3 className="guide-step-title">Mô tả nhân vật bạn muốn</h3>
              <CodeBlock code={PROMPT_CHAR}>
                <span className="tok-cmd">/page-mascot</span> a chibi otter with chocolate-brown fur
              </CodeBlock>
              <p className="guide-note">Đính kèm một bức ảnh để agent vẽ theo bạn.</p>
              <CodeBlock code={PROMPT_PHOTO}>
                <span className="tok-cmd">/page-mascot</span> make one that looks like me
              </CodeBlock>
              <p className="guide-note">Ghi thêm tên phong cách để vẽ theo style đó.</p>
              <CodeBlock code={PROMPT_STYLE}>
                <span className="tok-cmd">/page-mascot</span> a chibi fox, in the riso style
              </CodeBlock>
            </div>
          </li>

          <li className="guide-step">
            <span className="guide-num" aria-hidden="true">
              3
            </span>
            <div className="guide-body">
              <h3 className="guide-step-title">Để hệ thống tự kiểm tra</h3>
              <p className="guide-text">
                Agent sẽ vẽ 9 hướng đầu và 9 biểu cảm, dựng thành 2 sheet căn chỉnh khớp nhau rồi
                đo xem nhân vật có bị giật hay lệch giữa hai trạng thái không. Nếu có, hệ thống sẽ
                vẽ lại.
              </p>
            </div>
          </li>

          <li className="guide-step">
            <span className="guide-num" aria-hidden="true">
              4
            </span>
            <div className="guide-body">
              <h3 className="guide-step-title">Đưa lên trang web</h3>
              <CodeBlock code={USAGE_CODE}>
                <span className="tok-kw">import</span> {'{ '}
                <span className="tok-type">Mascot</span>
                {' } '}
                <span className="tok-kw">from</span>{' '}
                <span className="tok-str">'page-mascot'</span>
                {'\n\n'}
                {'<'}
                <span className="tok-tag">Mascot</span>
                {'\n  '}
                <span className="tok-attr">directions</span>=
                <span className="tok-str">"/mascots/otter-directions.webp"</span>
                {'\n  '}
                <span className="tok-attr">reactions</span>=
                <span className="tok-str">"/mascots/otter-reactions.webp"</span>
                {'\n/>'}
              </CodeBlock>
              <p className="guide-footnote">
                Việc vẽ nhân vật cần một công cụ tạo ảnh. Codex đã có sẵn công cụ này. Claude Code
                dùng OpenAI Images API, nên cần thiết lập <code>OPENAI_API_KEY</code> trước.
              </p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  )
}
