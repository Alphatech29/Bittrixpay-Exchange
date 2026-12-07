import { AppCard, Chip, Label, Stage } from './parts'

const CATEGORIES = ['Social media', 'Messaging and email', 'VPN and proxy', 'Subscriptions', 'AI accounts', 'Apple ID']

// Category browser with a delivered account below it
export default function AccountsVisual() {
  return (
    <Stage>
      <AppCard>
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-semibold text-content">Digital accounts</p>
          <Chip>Pay in Naira</Chip>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-2">
          {CATEGORIES.map((name, index) => (
            <li
              key={name}
              className={`rounded-xl border px-3 py-2.5 text-[13px] font-medium transition-colors ${
                index === 0
                  ? 'border-primary/40 bg-primary text-concrete dark:border-accent/50 dark:bg-accent dark:text-everglade'
                  : 'border-line bg-surface text-content'
              }`}
            >
              {name}
            </li>
          ))}
        </ul>
      </AppCard>

      <AppCard className="relative z-10 -mt-3 mr-8 motion-safe:animate-float sm:mr-14">
        <div className="flex items-center justify-between">
          <Label>Account access</Label>
          <Chip tone="success">Delivered</Chip>
        </div>
        <dl className="mt-3 space-y-2.5 text-[13px]">
          <div className="flex items-center justify-between rounded-lg bg-card px-3 py-2">
            <dt className="text-muted">Username</dt>
            <dd className="font-mono text-content">&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;</dd>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-card px-3 py-2">
            <dt className="text-muted">Password</dt>
            <dd className="font-mono text-content">&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;</dd>
          </div>
        </dl>
      </AppCard>
    </Stage>
  )
}
