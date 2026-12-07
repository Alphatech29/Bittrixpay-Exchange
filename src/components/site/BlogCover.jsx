const ART = {
  rings: (
    <>
      {[210, 160, 110, 60].map((radius, index) => (
        <circle key={radius} cx="318" cy="64" r={radius} fill="none" stroke={index % 2 ? 'var(--color-concrete)' : 'var(--color-golden-dream)'} strokeOpacity={index % 2 ? 0.1 : 0.35} strokeWidth="1.5" />
      ))}
      <circle cx="318" cy="64" r="14" fill="var(--color-golden-dream)" />
    </>
  ),
  bars: (
    <>
      {[44, 78, 112, 146, 180, 214].map((height, index) => (
        <rect key={height} x={196 + index * 30} y={240 - height} width="18" height={height} rx="9" fill={index === 5 ? 'var(--color-golden-dream)' : 'var(--color-concrete)'} fillOpacity={index === 5 ? 1 : 0.1 + index * 0.02} />
      ))}
    </>
  ),
  grid: (
    <>
      {Array.from({ length: 6 }).map((_, row) =>
        Array.from({ length: 8 }).map((__, column) => (
          <circle key={`${row}-${column}`} cx={176 + column * 30} cy={26 + row * 34} r="3" fill="var(--color-concrete)" fillOpacity="0.28" />
        ))
      )}
      <rect x="266" y="60" width="60" height="68" rx="14" fill="var(--color-golden-dream)" />
    </>
  ),
}

// Abstract cover art in the brand colours, drawn per article
export default function BlogCover({ variant = 'rings', image = null, category, className = '' }) {
  return (
    <div className={`relative isolate overflow-hidden bg-deep ${className}`}>
      <div aria-hidden="true" className="absolute -bottom-24 -left-16 -z-10 size-72 rounded-full bg-everglade blur-2xl" />
      {image ? (
        <img src={image} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" className="absolute inset-0 size-full object-cover" />
      ) : (
        <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full">
          {ART[variant]}
        </svg>
      )}
      {category && (
        <span className="absolute bottom-4 left-4 rounded-full bg-concrete/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-concrete uppercase ring-1 ring-concrete/20 backdrop-blur">
          {category}
        </span>
      )}
    </div>
  )
}
