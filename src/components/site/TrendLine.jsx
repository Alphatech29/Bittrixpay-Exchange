// Smooth price line with an optional soft fill, drawn from a list of values
export default function TrendLine({ values, width = 120, height = 36, fill = false, className = '' }) {
  if (!values || values.length < 2) {
    return <div aria-hidden="true" style={{ width, height }} className={`rounded bg-line/50 ${className}`} />
  }

  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const pad = 2
  const points = values.map((value, index) => [
    (index / (values.length - 1)) * width,
    pad + (1 - (value - min) / span) * (height - pad * 2),
  ])
  const line = points.map(([x, y], index) => `${index ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
  const area = `${line} L${width} ${height} L0 ${height} Z`

  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" className={className} style={{ width: '100%', height }}>
      {fill && <path d={area} fill="currentColor" opacity="0.12" />}
      <path d={line} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
