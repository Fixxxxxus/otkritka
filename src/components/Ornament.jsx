export function HeartIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 20.2s-6.6-4.1-6.6-8.6C5.4 8.6 7.2 7 9.4 7c1.3 0 2.3.6 2.6 1.6C12.3 7.6 13.3 7 14.6 7c2.2 0 4 1.6 4 4.6 0 4.5-6.6 8.6-6.6 8.6z"
      />
    </svg>
  )
}

export function Rule() {
  return (
    <div className="rule" aria-hidden="true">
      <span />
      <HeartIcon />
      <span />
    </div>
  )
}
