import { useEffect, useState } from 'react'
import { WORLD_DOTS, WORLD_VIEWBOX } from '../../../constants/worldDots'

const { width: W, height: H, top: TOP, bottom: BOTTOM } = WORLD_VIEWBOX

// Hubs placed by longitude and latitude. A flag marks a destination that has a country label.
const HUBS = {
  lagos: { name: 'Lagos', lon: 3.4, lat: 6.5, flag: '/flags/ng.svg', home: true },
  london: { name: 'London', lon: -0.1, lat: 51.5, flag: '/flags/gb.svg' },
  newyork: { name: 'New York', lon: -74, lat: 40.7, flag: '/flags/us.svg' },
  toronto: { name: 'Toronto', lon: -79.4, lat: 43.7, flag: '/flags/ca.svg' },
  berlin: { name: 'Berlin', lon: 13.4, lat: 52.5, flag: '/flags/de.svg' },
  paris: { name: 'Paris', lon: 2.35, lat: 48.9, flag: '/flags/fr.svg' },
  mumbai: { name: 'Mumbai', lon: 72.9, lat: 19, flag: '/flags/in.svg' },
  jakarta: { name: 'Jakarta', lon: 106.8, lat: -6.2, flag: '/flags/id.svg' },
  dubai: { name: 'Dubai', lon: 55.3, lat: 25.2, flag: '/flags/ae.svg' },
  tokyo: { name: 'Tokyo', lon: 139.7, lat: 35.7, flag: '/flags/jp.svg' },
  saopaulo: { name: 'Sao Paulo', lon: -46.6, lat: -23.5, flag: '/flags/br.svg' },
  joburg: { name: 'Johannesburg', lon: 28, lat: -26.2, flag: '/flags/za.svg' },
  sydney: { name: 'Sydney', lon: 151.2, lat: -33.9, flag: '/flags/au.svg' },
}

// Each link is drawn as an arc, the first group radiates from the home hub
const LINKS = [
  ['lagos', 'london'],
  ['lagos', 'newyork'],
  ['lagos', 'dubai'],
  ['lagos', 'saopaulo'],
  ['lagos', 'joburg'],
  ['lagos', 'mumbai'],
  ['london', 'newyork'],
  ['newyork', 'toronto'],
  ['london', 'berlin'],
  ['paris', 'saopaulo'],
  ['berlin', 'mumbai'],
  ['dubai', 'jakarta'],
  ['mumbai', 'jakarta'],
  ['jakarta', 'tokyo'],
  ['jakarta', 'sydney'],
  ['dubai', 'tokyo'],
  ['joburg', 'sydney'],
]

function project(hub) {
  return {
    x: ((hub.lon + 180) / 360) * W,
    y: ((TOP - hub.lat) / (TOP - BOTTOM)) * H,
  }
}

function arcPath(from, to) {
  const a = project(HUBS[from])
  const b = project(HUBS[to])
  const lift = Math.hypot(b.x - a.x, b.y - a.y) * 0.3
  const cx = (a.x + b.x) / 2
  const cy = Math.min(a.y, b.y) - lift * 0.55
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

// Wide dotted world map with animated connections, the home hub sending data out to every region
export default function NetworkMap({ activeHub = null, className = '' }) {
  const reduced = usePrefersReducedMotion()
  const paths = LINKS.map(([from, to], index) => ({ id: `${from}-${to}`, d: arcPath(from, to), home: from === 'lagos', index }))

  return (
    <div className={`relative w-full ${className}`} style={{ aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="World map of connected eSIM destinations" className="absolute inset-0 size-full">
        <path d={WORLD_DOTS} fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" className="text-concrete/20" />

        {paths.map((path) => (
          <g key={path.id}>
            <path id={`map-${path.id}`} d={path.d} fill="none" stroke="var(--color-accent)" strokeOpacity={path.home ? 0.5 : 0.25} strokeWidth={path.home ? 1.4 : 1} />
            {!reduced && (
              <path
                d={path.d}
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth={path.home ? 1.6 : 1.1}
                strokeLinecap="round"
                strokeDasharray="2 12"
                className="animate-route"
                style={{ animationDelay: `${path.index * -0.35}s` }}
              />
            )}
            {!reduced && (
              <circle r={path.home ? 2.8 : 2.2} fill="var(--color-accent)">
                <animateMotion dur={`${5 + (path.index % 4)}s`} begin={`${path.index * 0.6}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
                  <mpath href={`#map-${path.id}`} />
                </animateMotion>
              </circle>
            )}
          </g>
        ))}
      </svg>

      {Object.entries(HUBS).map(([key, hub]) => {
        const { x, y } = project(hub)
        const current = key === activeHub
        return (
          <div
            key={key}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
          >
            {(hub.home || current) && !reduced && (
              <span aria-hidden="true" className="absolute inset-0 -m-1 rounded-full bg-accent/50 animate-ping-slow" />
            )}
            <span className={`relative grid place-items-center overflow-hidden rounded-full bg-deep ring-2 ${hub.home || current ? 'size-5 ring-accent sm:size-6' : 'size-3.5 ring-concrete/40 sm:size-4.5'}`}>
              <img src={hub.flag} alt={`${hub.name} flag`} loading="lazy" className="size-full object-cover" />
            </span>
            {(hub.home || current) && (
              <span className="absolute top-full left-1/2 mt-1 hidden -translate-x-1/2 rounded-full bg-deep/90 px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap text-concrete ring-1 ring-concrete/20 sm:block">
                {hub.name}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}

export { HUBS }
