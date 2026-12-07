import Reveal from './Reveal'
import StoreBadges from './StoreBadges'
import { Headline } from './Section'

// Closing call to action: deep panel with the store badges
export default function CtaBand({ title = 'Put your money to work, from your pocket.', accent = '', text }) {
  return (
    <section id="download" className="wrap scroll-mt-24 pb-14 sm:pb-20 lg:pb-24">
      <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-deep px-6 py-12 text-concrete ring-1 ring-golden-dream/15 sm:px-12 sm:py-16 lg:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(var(--color-concrete) 1px, transparent 1px), linear-gradient(90deg, var(--color-concrete) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse at 100% 0%, black 10%, transparent 70%)',
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-24 -z-10 size-112 rounded-full bg-accent/15 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/60 to-transparent" />

        <div className="flex flex-col gap-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <Headline accent={accent} className="text-concrete! [&_span.accent]:text-accent!">
              {title}
            </Headline>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-concrete/70">
              {text ?? 'Download Bittrixpay for iOS or Android. Creating an account takes a couple of minutes.'}
            </p>
          </div>
          <StoreBadges className="shrink-0" />
        </div>
      </Reveal>
    </section>
  )
}
