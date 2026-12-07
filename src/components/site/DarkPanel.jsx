import Reveal from './Reveal'
import Section, { Headline } from './Section'

// Deep green feature band: heading and text on the left, a list of points on the right
export default function DarkPanel({ eyebrow, title, accent, text, points }) {
  return (
    <Section>
      <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-deep p-7 text-concrete ring-1 ring-golden-dream/15 sm:p-12 lg:p-16">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-24 -z-10 size-112 rounded-full bg-accent/12 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/50 to-transparent" />
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-accent uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {eyebrow}
            </p>
            <Headline accent={accent} className="mt-3.5 text-concrete! [&_span.accent]:text-accent!">
              {title}
            </Headline>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-concrete/70">{text}</p>
          </div>
          <ul className="divide-y divide-concrete/12 border-y border-concrete/12">
            {points.map((point) => (
              <li key={point.title} className="py-5">
                <p className="text-[16px] font-semibold">{point.title}</p>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-concrete/65">{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}
