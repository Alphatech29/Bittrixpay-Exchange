import { useEffect, useState } from 'react'
import NetworkMap, { HUBS } from './visuals/NetworkMap'
import { Eyebrow, Headline } from './Section'
import SiteButton from './SiteButton'

const ROUTES = [
  { hub: 'london', text: 'United Kingdom, local plan ready' },
  { hub: 'newyork', text: 'United States, local plan ready' },
  { hub: 'dubai', text: 'United Arab Emirates, regional plan ready' },
  { hub: 'jakarta', text: 'Indonesia, local plan ready' },
  { hub: 'saopaulo', text: 'Brazil, local plan ready' },
  { hub: 'tokyo', text: 'Japan, local plan ready' },
]

const FACTS = [
  { value: '190+', label: 'Countries and regions' },
  { value: 'Seconds', label: 'To install and activate' },
  { value: 'Naira', label: 'Paid from your wallet' },
]

// Rotates through destinations so the map always shows one live connection
function useRoute() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setIndex((current) => (current + 1) % ROUTES.length), 3200)
    return () => clearInterval(timer)
  }, [])
  return ROUTES[index]
}

// eSIM page hero: headline above a wide map of connected destinations
export default function EsimHero() {
  const route = useRoute()

  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -top-48 -right-32 -z-10 size-176 rounded-full bg-accent/20 blur-3xl dark:bg-accent/8" />

      <div className="wrap pt-10 sm:pt-14 lg:pt-20">
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div className="motion-safe:animate-fade-up">
            <Eyebrow>eSIM</Eyebrow>
            <Headline as="h1" size="xl" accent="190+ countries." className="mt-4">
              Land online in
            </Headline>
          </div>
          <div className="motion-safe:animate-fade-up [animation-delay:120ms]">
            <p className="max-w-md text-[16.5px] leading-relaxed text-muted">
              Install an eSIM before you fly, or from the arrivals hall. Pick a destination, choose a plan, scan the code and your data works the moment you land.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <SiteButton to="/" state={{ scrollTo: 'download' }} size="lg" arrow>
                Get the app
              </SiteButton>
              <SiteButton href="#destinations" variant="outline" size="lg">
                See destinations
              </SiteButton>
            </div>
          </div>
        </div>

        <div className="relative isolate mt-10 overflow-hidden rounded-[2rem] bg-deep p-3 text-concrete ring-1 ring-golden-dream/15 sm:p-6 lg:mt-14 lg:p-8 motion-safe:animate-fade-up [animation-delay:200ms]">
          <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/4 -z-10 size-112 rounded-full bg-accent/10 blur-3xl" />
          <NetworkMap activeHub={route.hub} />

          <div className="absolute top-3 left-3 flex max-w-[78%] items-center gap-2.5 rounded-full bg-deep/85 py-1.5 pr-3.5 pl-2 text-[11px] ring-1 ring-concrete/20 backdrop-blur sm:top-6 sm:left-6 sm:text-[12.5px]">
            <span className="grid size-5 shrink-0 place-items-center overflow-hidden rounded-full ring-1 ring-concrete/30">
              <img src={HUBS[route.hub].flag} alt="" className="size-full object-cover" />
            </span>
            <span key={route.hub} className="truncate font-medium motion-safe:animate-fade-in">
              {route.text}
            </span>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-line pt-6 pb-14 sm:pb-20 lg:pb-24">
          {FACTS.map((fact) => (
            <div key={fact.label}>
              <dt className="headline text-[1.6rem] text-content sm:text-[2.2rem]">{fact.value}</dt>
              <dd className="mt-1 text-[12.5px] leading-snug text-muted">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
