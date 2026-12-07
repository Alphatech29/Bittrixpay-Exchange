// Building blocks shared by the service illustrations

export function Stage({ children, className = '' }) {
  return (
    <div className={`relative isolate mx-auto w-full max-w-md ${className}`}>
      <div aria-hidden="true" className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-accent/20 blur-3xl dark:bg-accent/10" />
      {children}
    </div>
  )
}

export function AppCard({ children, className = '' }) {
  return (
    <div className={`rounded-3xl border border-line bg-panel p-5 shadow-[0_30px_60px_-30px_rgb(28_64_46/0.35)] dark:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] ${className}`}>
      {children}
    </div>
  )
}

export function Label({ children }) {
  return <p className="text-[10.5px] font-semibold tracking-[0.18em] text-muted uppercase">{children}</p>
}

export function Chip({ children, tone = 'neutral', className = '' }) {
  const tones = {
    neutral: 'bg-card text-muted ring-line',
    success: 'bg-gain/10 text-gain ring-gain/25',
    gold: 'bg-accent/25 text-everglade ring-accent/40 dark:bg-accent/15 dark:text-accent',
  }
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${tones[tone]} ${className}`}>
      {children}
    </span>
  )
}

export function Tile({ children, className = '' }) {
  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-xl bg-white ring-1 ring-black/5 ${className}`}>
      {children}
    </span>
  )
}

// Skeleton line used to suggest content without inventing figures
export function Bar({ className = '' }) {
  return <span aria-hidden="true" className={`block h-2 rounded-full bg-line ${className}`} />
}
