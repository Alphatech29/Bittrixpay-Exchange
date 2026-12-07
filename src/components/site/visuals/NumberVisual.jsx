import { FLAGS } from '../../../constants/site'
import { AppCard, Chip, Label, Stage, Tile } from './parts'

// A temporary number waiting for an SMS, then the code arriving
export default function NumberVisual() {
  return (
    <Stage>
      <AppCard>
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-semibold text-content">Number details</p>
          <Chip tone="gold">Valid for 20 min</Chip>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-card p-3.5">
          <Tile className="size-10 rounded-full">
            <img src={FLAGS[1].src} alt="" className="size-10 object-cover" />
          </Tile>
          <div className="min-w-0">
            <Label>United States</Label>
            <p className="mt-0.5 font-mono text-[15px] font-semibold tracking-wide text-content">+1 (415) 555 0132</p>
          </div>
        </div>

        <div className="relative mt-4 grid h-28 place-items-center rounded-2xl border border-dashed border-line">
          <div className="absolute inset-0 grid place-items-center motion-safe:animate-sms-waiting">
            <div className="text-center">
              <span className="mx-auto flex w-fit gap-1.5" aria-hidden="true">
                {[0, 1, 2].map((dot) => (
                  <span key={dot} className="size-2 rounded-full bg-muted/60 motion-safe:animate-pulse-soft" style={{ animationDelay: `${dot * 200}ms` }} />
                ))}
              </span>
              <p className="mt-2.5 text-[13px] font-medium text-muted">Waiting for SMS</p>
            </div>
          </div>
          <div className="absolute inset-0 grid place-items-center opacity-0 motion-safe:animate-sms-arrived motion-reduce:opacity-100">
            <div className="text-center">
              <Label>Verification code</Label>
              <p className="mt-1.5 font-mono text-[2rem] font-bold tracking-[0.3em] text-content">482913</p>
            </div>
          </div>
        </div>

        <p className="mt-3.5 text-[12px] leading-relaxed text-muted">
          If no code arrives, cancel the order and your balance is refunded.
        </p>
      </AppCard>
    </Stage>
  )
}
