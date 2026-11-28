import { useState } from 'react'

export default function Photo({ src, alt, fallback, className = 'fill', eager = true }) {
  const [missingSrc, setMissingSrc] = useState('')
  const missing = Boolean(src) && missingSrc === src

  if (!src || missing) {
    return <span className={`photo-fallback ${className}`}>{fallback || alt}</span>
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      draggable="false"
      decoding="async"
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setMissingSrc(src)}
    />
  )
}
