import { useEffect, useRef, useState } from 'react'
import Photo from './Photo.jsx'
import { HeartIcon, Rule } from './Ornament.jsx'

function dialogLabel(item) {
  if (item.type === 'video') return 'Видео'
  if (item.type === 'text') return item.title || 'Заметка'
  return item.alt || 'Фотография'
}

export default function MemoryModal({ item, onClose }) {
  const dialogRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const [videoBroken, setVideoBroken] = useState(false)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const root = document.documentElement
    root.classList.add('modal-open')

    const dialog = dialogRef.current
    const closeButton = dialog?.querySelector('.close')
    closeButton?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || !dialog) return
      const items = [...dialog.querySelectorAll('button, a[href], video, [tabindex]:not([tabindex="-1"])')]
        .filter((node) => !node.hasAttribute('disabled'))
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      root.classList.remove('modal-open')
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [])

  return (
    <div className="backdrop" onClick={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <div
        className={`dialog is-${item.type}`}
        role="dialog"
        aria-modal="true"
        aria-label={dialogLabel(item)}
        ref={dialogRef}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="dialog-bar">
          <button className="close" type="button" onClick={onClose} aria-label="Закрыть">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        {item.type === 'video' ? (
          videoBroken ? (
            <p className="media-error">Не получается открыть видео. Проверьте файл и путь в данных.</p>
          ) : (
            <video
              className="modal-media"
              controls
              playsInline
              preload="metadata"
              poster={item.image}
              src={item.video}
              onError={() => setVideoBroken(true)}
            />
          )
        ) : null}

        {item.type === 'photo' ? (
          <Photo className="modal-media" src={item.image} alt={item.alt} fallback={item.alt} />
        ) : null}

        {item.type !== 'text' && item.caption ? <p className="modal-caption">{item.caption}</p> : null}

        {item.type === 'text' ? (
          <article className="note">
            <HeartIcon className="note-heart" />
            {item.kicker ? <p className="kicker">{item.kicker}</p> : null}
            <h2>{item.title}</h2>
            <Rule />
            <p className="note-body">{item.text}</p>
          </article>
        ) : null}
      </div>
    </div>
  )
}
