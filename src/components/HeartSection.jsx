import { heartLayout, heartMemories } from '../data/heart.js'
import { site } from '../data/site.js'
import { HeartIcon, Rule } from './Ornament.jsx'
import Photo from './Photo.jsx'

function labelFor(memory, index) {
  const number = index + 1
  if (memory.type === 'video') return `Открыть видео ${number}`
  if (memory.type === 'text') return `Открыть заметку ${number}`
  return `Открыть фотографию ${number}`
}

export default function HeartSection({ onOpen }) {
  const mismatch = heartMemories.length !== heartLayout.length

  return (
    <section className="hero">
      <HeartIcon className="spark spark-a" />
      <HeartIcon className="spark spark-b" />
      <HeartIcon className="spark spark-c" />

      <div className="hero-copy">
        <p className="eyebrow">{site.eyebrow}</p>
        <h1>{site.title}</h1>
        <Rule />
      </div>

      {mismatch ? (
        <p className="data-warning">
          В файле сердца сейчас {heartMemories.length} элементов. Нужно ровно {heartLayout.length}.
        </p>
      ) : null}

      <div className="heart">
        {heartLayout.map((cell, index) => {
          const memory = heartMemories[index]
          if (!memory) return null
          return (
            <button
              key={memory.id}
              type="button"
              className="cell"
              style={{ gridRow: cell.row, gridColumn: cell.col }}
              data-type={memory.type}
              aria-label={labelFor(memory, index)}
              onClick={() => onOpen(memory)}
            >
              <Photo src={memory.image} alt="" fallback={memory.alt} />
              {memory.type === 'video' ? (
                <span className="badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M9 7.2v9.6l8.2-4.8L9 7.2z" fill="currentColor" />
                  </svg>
                </span>
              ) : null}
              {memory.type === 'text' ? (
                <span className="badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M8 7h2.8v5.2c0 1.7-1 2.8-2.6 3.2v-1.5c.7-.2 1-.8 1-1.5H8V7zm6.4 0H17v5.2c0 1.7-1 2.8-2.6 3.2v-1.5c.7-.2 1-.8 1-1.5h-1V7z"
                    />
                  </svg>
                </span>
              ) : null}
            </button>
          )
        })}
      </div>

      <p className="heart-hint">{site.heartHint}</p>
      <a className="scroll-cue" href="#story">
        <span>{site.scrollCue}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9.5 12 15l6-5.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </a>
    </section>
  )
}
