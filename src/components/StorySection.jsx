import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { storyMemories } from '../data/story.js'
import { site } from '../data/site.js'
import { formatAges } from '../utils/years.js'
import { Rule } from './Ornament.jsx'
import Photo from './Photo.jsx'

export default function StorySection({ suspended }) {
  const slides = storyMemories
  const [index, setIndex] = useState(0)
  const [offset, setOffset] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [frameWidth, setFrameWidth] = useState(0)
  const viewportRef = useRef(null)
  const sectionRef = useRef(null)
  const dragRef = useRef(null)
  const indexRef = useRef(0)
  const lengthRef = useRef(slides.length)
  const suspendedRef = useRef(suspended)
  const rafRef = useRef(0)

  useEffect(() => {
    indexRef.current = index
    lengthRef.current = slides.length
    suspendedRef.current = suspended
  })

  const go = useCallback((nextIndex) => {
    setDragging(false)
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = requestAnimationFrame(() => {
        setOffset(0)
        setIndex(() => {
          const max = Math.max(0, lengthRef.current - 1)
          return Math.max(0, Math.min(max, nextIndex))
        })
      })
    })
  }, [])

  useLayoutEffect(() => {
    const element = viewportRef.current
    if (!element) return undefined
    const measure = () => setFrameWidth(element.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [slides.length])

  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  useEffect(() => {
    const onKey = (event) => {
      if (suspendedRef.current) return
      if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT', 'VIDEO'].includes(target.tagName))
      ) {
        return
      }
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const visibleTop = Math.max(rect.top, 0)
      const visibleBottom = Math.min(rect.bottom, window.innerHeight)
      const visible = Math.max(0, visibleBottom - visibleTop)
      const inView = visible > Math.min(window.innerHeight * 0.35, rect.height * 0.45)
      if (!inView) return
      event.preventDefault()
      if (event.key === 'ArrowLeft') go(indexRef.current - 1)
      else go(indexRef.current + 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    cancelAnimationFrame(rafRef.current)
    dragRef.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      lock: null,
      dx: 0,
    }
  }

  const onPointerMove = (event) => {
    const drag = dragRef.current
    if (!drag || drag.id !== event.pointerId) return
    const dx = event.clientX - drag.x
    const dy = event.clientY - drag.y
    if (!drag.lock) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return
      drag.lock = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y'
      if (drag.lock === 'x') event.currentTarget.setPointerCapture(event.pointerId)
    }
    if (drag.lock !== 'x') return
    drag.dx = dx
    const atEdge =
      (indexRef.current === 0 && dx > 0) ||
      (indexRef.current === lengthRef.current - 1 && dx < 0)
    setDragging(true)
    setOffset(atEdge ? dx * 0.32 : dx)
  }

  const finishPointer = (event) => {
    const drag = dragRef.current
    if (!drag || drag.id !== event.pointerId) return
    dragRef.current = null
    if (drag.lock !== 'x') {
      setDragging(false)
      setOffset(0)
      return
    }
    const width = viewportRef.current?.clientWidth || 1
    const threshold = Math.min(72, width * 0.18)
    if (drag.dx <= -threshold) go(indexRef.current + 1)
    else if (drag.dx >= threshold) go(indexRef.current - 1)
    else go(indexRef.current)
  }

  if (!slides.length) {
    return (
      <section id="story" className="story">
        <h2>{site.storyTitle}</h2>
        <p className="data-warning">Добавьте фотографии в src/data/story.js.</p>
      </section>
    )
  }

  const slide = slides[Math.min(index, slides.length - 1)]
  const atStart = index === 0
  const atEnd = index === slides.length - 1

  return (
    <section id="story" className="story" ref={sectionRef} aria-labelledby="story-title">
      <div className="story-intro">
        <h2 id="story-title">{site.storyTitle}</h2>
        <Rule />
        <p className="story-hint">{site.storyHint}</p>
      </div>

      <div className="stage">
        <button
          type="button"
          className="nav nav-prev"
          aria-label="Предыдущая фотография"
          disabled={atStart}
          onClick={() => go(index - 1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14.5 6 8.5 12l6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>

        <div
          className="viewport"
          ref={viewportRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishPointer}
          onPointerCancel={finishPointer}
        >
          <div
            className="track"
            style={{
              transform: `translate3d(${-index * frameWidth + offset}px, 0, 0)`,
              transition: dragging ? 'none' : 'transform 0.48s cubic-bezier(0.22, 0.7, 0.2, 1)',
            }}
          >
            {slides.map((item, itemIndex) => (
              <div className="slide" key={item.id}>
                <Photo
                  src={item.image}
                  alt={item.alt}
                  fallback={item.alt}
                  eager={Math.abs(itemIndex - index) <= 1}
                />
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="nav nav-next"
          aria-label="Следующая фотография"
          disabled={atEnd}
          onClick={() => go(index + 1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9.5 6 15.5 12l-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>

      <div className="indicators">
        <div className="dots">
          {slides.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              className="dot"
              aria-label={`Фотография ${itemIndex + 1} из ${slides.length}`}
              aria-current={itemIndex === index ? 'true' : undefined}
              onClick={() => go(itemIndex)}
            >
              <i />
            </button>
          ))}
        </div>
        <p className="count">
          {index + 1} из {slides.length}
        </p>
      </div>

      <div className="story-copy" key={slide.id} aria-live="polite">
        <p className="ages">{formatAges(slide)}</p>
        {slide.date ? <p className="date">{slide.date}</p> : null}
        {slide.caption ? <p className="caption">{slide.caption}</p> : null}
      </div>
    </section>
  )
}
