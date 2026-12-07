import { NETWORK_LOGOS } from '../../../constants/site'
import { AppCard, Chip, Label, Stage, Tile } from './parts'

const AMOUNTS = ['100', '200', '500', '1,000']

// Network picker, quick amounts and a buy button
export default function TelecomVisual() {
  return (
    <Stage>
      <AppCard>
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-semibold text-content">Buy airtime</p>
          <div className="flex rounded-full bg-card p-0.5 text-[12px] font-semibold ring-1 ring-line">
            <span className="rounded-full bg-primary px-3 py-1 text-concrete dark:bg-accent dark:text-everglade">Airtime</span>
            <span className="px-3 py-1 text-muted">Data</span>
          </div>
        </div>

        <Label>
          <span className="mt-5 block">Network</span>
        </Label>
        <ul className="mt-2 grid grid-cols-4 gap-2">
          {NETWORK_LOGOS.map((network, index) => (
            <li key={network.name}>
              <Tile className={`aspect-square w-full ${index === 0 ? 'ring-2 ring-primary dark:ring-accent' : ''}`}>
                <img src={network.src} alt={network.name} className="size-3/4 object-contain" />
              </Tile>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex h-11 items-center justify-between rounded-xl border border-line bg-surface px-3.5">
          <span className="font-mono text-[14px] tracking-wide text-content">0803 &bull;&bull;&bull; &bull;&bull;12</span>
          <Chip>Recipient</Chip>
        </div>

        <ul className="mt-3 grid grid-cols-4 gap-2">
          {AMOUNTS.map((amount, index) => (
            <li
              key={amount}
              className={`rounded-xl border py-2 text-center text-[13px] font-semibold ${
                index === 2 ? 'border-primary/40 bg-card text-content dark:border-accent/50' : 'border-line text-muted'
              }`}
            >
              &#8358;{amount}
            </li>
          ))}
        </ul>

        <div className="mt-4 grid h-11 place-items-center rounded-xl bg-accent text-[14px] font-semibold text-everglade">Buy airtime</div>
      </AppCard>
    </Stage>
  )
}
