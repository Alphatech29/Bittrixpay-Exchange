import { FLAGS } from '../../../constants/site'
import { AppCard, Chip, Label, Stage, Tile } from './parts'

const DESTINATIONS = [
  { flag: FLAGS[0], plan: 'Local' },
  { flag: FLAGS[1], plan: 'Local' },
  { flag: FLAGS[3], plan: 'Regional' },
  { flag: FLAGS[5], plan: 'Local' },
]

// Destination picker above an installed, active eSIM
export default function EsimVisual() {
  return (
    <Stage>
      <AppCard>
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-semibold text-content">Buy eSIM</p>
          <Chip>190+ countries</Chip>
        </div>
        <div className="mt-4 flex h-10 items-center rounded-xl border border-line bg-surface px-3.5 text-[13px] text-muted">
          Search country or region
        </div>
        <ul className="mt-3 space-y-1.5">
          {DESTINATIONS.map(({ flag, plan }, index) => (
            <li
              key={flag.name}
              className={`flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors ${index === 0 ? 'bg-card ring-1 ring-line' : ''}`}
            >
              <Tile className="size-8 rounded-full">
                <img src={flag.src} alt="" className="size-8 object-cover" />
              </Tile>
              <span className="flex-1 text-[13.5px] font-medium text-content">{flag.name}</span>
              <span className="text-[12px] text-muted">{plan} plans</span>
            </li>
          ))}
        </ul>
      </AppCard>

      <AppCard className="relative z-10 -mt-3 ml-8 motion-safe:animate-float sm:ml-14">
        <div className="flex items-center justify-between">
          <Label>Your eSIM</Label>
          <Chip tone="success">
            <span className="size-1.5 rounded-full bg-gain" />
            Active
          </Chip>
        </div>
        <p className="mt-2 text-[15px] font-semibold text-content">United Kingdom</p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-line">
          <div className="h-full w-[64%] rounded-full bg-primary dark:bg-accent" />
        </div>
        <p className="mt-2 text-[12px] text-muted">Data remaining. Top up any time.</p>
      </AppCard>
    </Stage>
  )
}
