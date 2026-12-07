import { useEffect, useState } from 'react'
import CtaBand from './CtaBand'
import { Eyebrow, Headline } from './Section'

// Shared shell for the legal pages: heading, sticky contents list and numbered-free sections
export default function LegalLayout({ title, updated, intro, sections }) {
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    const elements = sections.map((section) => document.getElementById(section.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -65% 0px' }
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [sections])

  return (
    <main>
      <header className="relative isolate overflow-hidden border-b border-line">
        <div aria-hidden="true" className="pointer-events-none absolute -top-48 -right-32 -z-10 size-176 rounded-full bg-accent/15 blur-3xl dark:bg-accent/6" />
        <div className="wrap pt-12 pb-12 sm:pt-16 sm:pb-14 lg:pt-20">
          <Eyebrow>Legal</Eyebrow>
          <Headline as="h1" size="xl" className="mt-4">
            {title}
          </Headline>
          <p className="mt-5 text-[13px] text-muted">Last updated: {updated}</p>
          <div className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted">{intro}</div>
        </div>
      </header>

      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 py-12 sm:py-16 lg:grid-cols-[15rem_minmax(0,44rem)] lg:justify-center lg:gap-20">
        <nav aria-label="Sections of this page" className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-primary uppercase dark:text-accent">On this page</p>
          <ul className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0">
            {sections.map((section) => {
              const isActive = section.id === active
              return (
                <li key={section.id} className="shrink-0">
                  <a
                    href={`#${section.id}`}
                    className={`block rounded-full px-3.5 py-1.5 text-[13.5px] whitespace-nowrap transition-all duration-300 lg:rounded-xl lg:whitespace-normal ${
                      isActive ? 'bg-card font-semibold text-content ring-1 ring-line' : 'text-muted hover:text-content'
                    }`}
                  >
                    {section.title}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="divide-y divide-line text-[15.5px]">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 py-10 first:pt-0 last:pb-0">
              <h2 className="headline text-[2rem] text-content">{section.title}</h2>
              <div className="mt-5 text-muted [&_a]:font-semibold [&_a]:text-content [&_a]:underline [&_a]:underline-offset-4">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </div>

      <CtaBand />
    </main>
  )
}
