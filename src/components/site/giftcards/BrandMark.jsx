// Brand logo on a white tile: the local logo, else the backend logo, else the brand initials
export default function BrandMark({ brand, className = '' }) {
  const src = brand?.src ?? brand?.local?.src ?? brand?.logo
  const initials = (brand?.name ?? '?')
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-black/5 ${className}`}>
      {src ? (
        <img src={src} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
      ) : (
        <span className="text-[13px] font-bold text-everglade">{initials}</span>
      )}
    </span>
  )
}
