import { SERVICES } from '../../constants/site'
import CtaBand from './CtaBand'
import Faq from './Faq'
import RelatedGuides from './RelatedGuides'
import Reveal from './Reveal'
import Section, { Eyebrow, Headline, SectionHead } from './Section'
import ServiceCard from './ServiceCard'
import SiteButton from './SiteButton'

function Hero({ service, title, accent, intro, facts, Visual }) {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-48 -right-32 size-176 rounded-full bg-accent/20 blur-3xl dark:bg-accent/8" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--border)_1px,transparent_0)] bg-size-[30px_30px] mask-[radial-gradient(ellipse_at_80%_0%,black,transparent_65%)]" />
      </div>

      <div className="wrap grid items-center gap-14 pt-10 pb-16 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-20 lg:pb-24">
        <div className="motion-safe:animate-fade-up">
          <Eyebrow>{service.name}</Eyebrow>
          <Headline as="h1" size="xl" accent={accent} className="mt-4">
            {title}
          </Headline>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">{intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <SiteButton to="/" state={{ scrollTo: 'download' }} size="lg" arrow>
              Get the app
            </SiteButton>
            <SiteButton href="#how-it-works" variant="outline" size="lg">
              How it works
            </SiteButton>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-6">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="headline text-[1.9rem] text-content sm:text-[2.2rem]">{fact.value}</dt>
                <dd className="mt-1 text-[12.5px] leading-snug text-muted">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="motion-safe:animate-fade-up [animation-delay:150ms]">
          <Visual />
        </div>
      </div>
    </section>
  )
}

function Benefits({ items, heading }) {
  return (
    <Section>
      <SectionHead eyebrow="Why Bittrixpay" title={heading.title} accent={heading.accent} />
      <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <Reveal key={item.title} delay={index * 80} className="bg-panel p-6 transition-colors duration-300 hover:bg-card sm:p-7">
            <span aria-hidden="true" className="block h-1 w-8 rounded-full bg-accent" />
            <h3 className="mt-5 text-[16px] font-semibold text-content">{item.title}</h3>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{item.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Steps({ items }) {
  return (
    <Section id="how-it-works">
      <SectionHead eyebrow="How it works" title="Three taps and" accent="you are done." />
      <ol className="mt-12 grid gap-4 md:grid-cols-3">
        {items.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 100} className="relative rounded-3xl border border-line bg-panel p-7">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-primary uppercase dark:text-accent">Step {index + 1}</p>
            <h3 className="headline mt-4 text-[1.7rem] text-content">{step.title}</h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

function Related({ current }) {
  const others = SERVICES.filter((service) => service.key !== current).slice(0, 3)
  return (
    <Section>
      <SectionHead eyebrow="Keep going" title="More from" accent="Bittrixpay." />
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {others.map((service, index) => (
          <Reveal key={service.key} delay={index * 90} className="flex">
            <ServiceCard service={service} className="w-full" />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

// Shared layout for every service page. `extra` slots in the service specific section.
export default function ServicePage({ serviceKey, hero, Visual, heroSlot, benefits, benefitsHeading, steps, extra, faqs }) {
  const service = SERVICES.find((item) => item.key === serviceKey)

  return (
    <main>
      {heroSlot ?? <Hero service={service} Visual={Visual} {...hero} />}
      <Benefits items={benefits} heading={benefitsHeading} />
      {extra}
      <Steps items={steps} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead eyebrow="Questions" title="Good to know" accent="before you start." />
          <Reveal>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </Section>
      <RelatedGuides path={service.to} />
      <Related current={serviceKey} />
      <CtaBand />
    </main>
  )
}
