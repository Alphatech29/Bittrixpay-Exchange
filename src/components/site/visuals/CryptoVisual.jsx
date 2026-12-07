import { COIN_LOGOS } from '../../../constants/site'
import { AppCard, Chip, Label, Stage, Tile } from './parts'

// Deposit address on top, swap to Naira beneath
export default function CryptoVisual() {
  return (
    <Stage>
      <AppCard>
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-semibold text-content">Receive</p>
          <Chip tone="success">Confirmed</Chip>
        </div>
        <ul className="mt-4 flex gap-2">
          {COIN_LOGOS.slice(0, 6).map((coin, index) => (
            <li key={coin.symbol}>
              <Tile className={`size-10 rounded-full ${index === 2 ? 'ring-2 ring-primary dark:ring-accent' : ''}`}>
                <img src={coin.src} alt={coin.name} className="size-7 object-contain" />
              </Tile>
            </li>
          ))}
        </ul>
        <div className="mt-4 rounded-2xl bg-card p-3.5">
          <Label>Your USDT address</Label>
          <p className="mt-1.5 font-mono text-[13px] break-all text-content">TQn9Y2khDGZMt1pyGpLgqYhLfAE7vR4xKm</p>
        </div>
      </AppCard>

      <AppCard className="relative z-10 -mt-3 ml-8 motion-safe:animate-float sm:ml-14">
        <Label>Swap</Label>
        <div className="mt-3 space-y-1.5">
          <div className="flex items-center justify-between rounded-xl bg-card px-3.5 py-3">
            <span className="text-[12px] text-muted">You send</span>
            <span className="flex items-center gap-2 text-[14px] font-semibold text-content">
              <Tile className="size-6 rounded-full">
                <img src={COIN_LOGOS[2].src} alt="" className="size-5 object-contain" />
              </Tile>
              USDT
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-primary px-3.5 py-3 text-concrete dark:bg-accent dark:text-everglade">
            <span className="text-[12px] opacity-80">You receive</span>
            <span className="text-[14px] font-semibold">Naira</span>
          </div>
        </div>
        <p className="mt-3 text-[12px] text-muted">Credited to your Naira balance the moment it confirms.</p>
      </AppCard>
    </Stage>
  )
}
