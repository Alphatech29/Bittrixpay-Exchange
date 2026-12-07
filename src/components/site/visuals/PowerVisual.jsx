import { DISCO_LOGOS } from '../../../constants/site'
import { AppCard, Chip, Label, Stage, Tile } from './parts'

const AMOUNTS = ['1,000', '2,000', '5,000', '10,000']

// Distribution company, meter type and amount, then the token receipt
export default function PowerVisual() {
  return (
    <Stage>
      <AppCard>
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-semibold text-content">Pay electricity</p>
          <div className="flex rounded-full bg-card p-0.5 text-[12px] font-semibold ring-1 ring-line">
            <span className="rounded-full bg-primary px-3 py-1 text-concrete dark:bg-accent dark:text-everglade">Prepaid</span>
            <span className="px-3 py-1 text-muted">Postpaid</span>
          </div>
        </div>

        <ul className="mt-4 grid grid-cols-6 gap-2">
          {[DISCO_LOGOS[4], DISCO_LOGOS[6], DISCO_LOGOS[0], DISCO_LOGOS[10], DISCO_LOGOS[5], DISCO_LOGOS[7]].map((disco, index) => (
            <li key={disco.name}>
              <Tile className={`aspect-square w-full ${index === 0 ? 'ring-2 ring-primary dark:ring-accent' : ''}`}>
                <img src={disco.src} alt={disco.name} className="size-3/4 object-contain" />
              </Tile>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex h-11 items-center rounded-xl border border-line bg-surface px-3.5 font-mono text-[14px] tracking-wide text-content">
          0123 &bull;&bull;&bull;&bull; &bull;&bull;89
        </div>

        <ul className="mt-3 grid grid-cols-4 gap-2">
          {AMOUNTS.map((amount, index) => (
            <li
              key={amount}
              className={`rounded-xl border py-2 text-center text-[12.5px] font-semibold ${
                index === 2 ? 'border-primary/40 bg-card text-content dark:border-accent/50' : 'border-line text-muted'
              }`}
            >
              &#8358;{amount}
            </li>
          ))}
        </ul>
      </AppCard>

      <AppCard className="relative z-10 -mt-3 mr-8 motion-safe:animate-float sm:mr-14">
        <div className="flex items-center justify-between">
          <Label>Your token</Label>
          <Chip tone="success">Paid</Chip>
        </div>
        <p className="mt-2.5 font-mono text-[15px] font-semibold tracking-[0.12em] text-content">&bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull;</p>
        <p className="mt-2 text-[12px] text-muted">Shown here and saved in your receipt.</p>
      </AppCard>
    </Stage>
  )
}
