'use client'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export function ShareBar() {
  const pathname = usePathname()
  const [info, setInfo] = useState({ url: 'https://ayudhaevent.com', title: 'Ayudha Event Bandung' })
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setInfo({
      url: window.location.href,
      title: document.title || 'Ayudha Event Bandung',
    })
    setCopied(false)
  }, [pathname])

  const u = encodeURIComponent(info.url)
  const t = encodeURIComponent(info.title)
  const waText = encodeURIComponent(`${info.title} — ${info.url}`)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(info.url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // abaikan jika clipboard diblokir
    }
  }

  return (
    <section className="share-bar" aria-label="Bagikan halaman ini">
      <div className="wrap share-in">
        <span className="share-lbl">Bagikan halaman ini</span>
        <div className="share-btns">
          <a
            className="sh-btn wa"
            href={`https://wa.me/?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bagikan ke WhatsApp"
            title="WhatsApp"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.1c-.2.7-1.4 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3s.8-2.2 1.1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .5 0 .7.5.3.6.9 2.1 1 2.3.1.2.1.4 0 .6-.1.2-.2.3-.4.5l-.4.5c-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1.2-.2.8-1 1-1.3.2-.3.5-.3.8-.2.3.1 2 .9 2.3 1.1.3.2.6.2.7.4.1.2.1 1-.2 1.6Z" /></svg>
            <span>WhatsApp</span>
          </a>
          <a
            className="sh-btn fb"
            href={`https://www.facebook.com/sharer/sharer.php?u=${u}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bagikan ke Facebook"
            title="Facebook"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.2-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2V11H7.5v3h2.6v8h3.4Z" /></svg>
            <span>Facebook</span>
          </a>
          <a
            className="sh-btn x"
            href={`https://twitter.com/intent/tweet?url=${u}&text=${t}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bagikan ke X"
            title="X (Twitter)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23 22h-6.3l-4.9-6.4L6.2 22H3.1l7.2-8.3L1 2h6.4l4.4 5.9L18.9 2Zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20Z" /></svg>
            <span>X</span>
          </a>
          <a
            className="sh-btn tg"
            href={`https://t.me/share/url?url=${u}&text=${t}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bagikan ke Telegram"
            title="Telegram"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.9 4.3c.2-.9-.7-1.6-1.5-1.2L2.8 10.4c-.9.4-.8 1.6.1 1.9l4.5 1.4 1.7 5.3c.2.7 1.1.9 1.6.4l2.5-2.5 4.7 3.4c.7.5 1.7.1 1.9-.7l2.1-15.3ZM9.4 13.4l8.8-5.5c.2-.1.4.1.2.3l-7.2 6.6-.3 3.1-1.5-4.5Z" /></svg>
            <span>Telegram</span>
          </a>
          <a
            className="sh-btn li"
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bagikan ke LinkedIn"
            title="LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.9 8.5H3.6V20h3.3V8.5ZM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.4c0-3.1-1.7-4.9-4.3-4.9-1.9 0-2.8 1-3.3 1.8V8.5H9.6V20h3.3v-6.2c0-1.6.3-3.2 2.3-3.2s2 1.9 2 3.3V20h3.2v-6.6Z" /></svg>
            <span>LinkedIn</span>
          </a>
          <button
            className="sh-btn cp"
            type="button"
            onClick={copy}
            aria-label="Salin link halaman"
            title="Salin link"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1Zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm0 16H8V7h11v14Z" /></svg>
            <span>{copied ? 'Tersalin!' : 'Salin link'}</span>
          </button>
        </div>
      </div>
    </section>
  )
}
