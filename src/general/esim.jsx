import { useState } from 'react'
import DarkPanel from '../components/site/DarkPanel'
import ServicePage from '../components/site/ServicePage'
import EsimHero from '../components/site/EsimHero'
import Reveal from '../components/site/Reveal'
import Section, { SectionHead } from '../components/site/Section'

const benefits = [
  { title: 'Local, regional and global', text: 'Match coverage to your trip, from a single country to a whole region or the world.' },
  { title: 'No SIM swapping', text: 'Your usual SIM stays in your phone for calls and texts while the eSIM carries your data.' },
  { title: 'Top up, never restart', text: 'Running low? Add more data to your active eSIM from My eSIMs in the app.' },
  { title: 'See your usage', text: 'Check how much data is left at any time, without leaving the app.' },
]

const steps = [
  { title: 'Choose a destination', text: 'Search any country or region and browse the plans available there.' },
  { title: 'Pay from your wallet', text: 'Pick a data plan and pay in Naira. There is nothing to ship and nothing to collect.' },
  { title: 'Scan and go online', text: 'Scan the QR code in your phone settings to install the eSIM, then switch on data.' },
]

const checks = [
  { title: 'Your phone supports eSIM', text: 'Most recent iPhones and many Android phones do. Dial *#06# and look for an EID number to confirm.' },
  { title: 'Your phone is network unlocked', text: 'A phone locked to one carrier will not accept another provider\u2019s eSIM.' },
  { title: 'Data roaming is on for the eSIM line', text: 'Turn on data roaming for the eSIM, and keep it off on your home SIM to avoid charges.' },
]

const REGIONS = [
  {
    key: 'popular',
    label: 'Popular',
    countries: [
      ['gb', 'United Kingdom'], ['us', 'United States'], ['ae', 'United Arab Emirates'], ['tr', 'Turkey'],
      ['ca', 'Canada'], ['de', 'Germany'], ['fr', 'France'], ['in', 'India'],
    ],
  },
  {
    key: 'europe',
    label: 'Europe',
    countries: [
      ['gb', 'United Kingdom'], ['de', 'Germany'], ['fr', 'France'], ['es', 'Spain'], ['it', 'Italy'],
      ['nl', 'Netherlands'], ['pt', 'Portugal'], ['ie', 'Ireland'], ['ch', 'Switzerland'], ['tr', 'Turkey'],
    ],
  },
  {
    key: 'asia',
    label: 'Asia Pacific',
    countries: [
      ['in', 'India'], ['id', 'Indonesia'], ['jp', 'Japan'], ['kr', 'South Korea'], ['cn', 'China'],
      ['sg', 'Singapore'], ['th', 'Thailand'], ['au', 'Australia'],
    ],
  },
  {
    key: 'americas',
    label: 'Americas',
    countries: [['us', 'United States'], ['ca', 'Canada'], ['mx', 'Mexico'], ['br', 'Brazil']],
  },
  {
    key: 'mea',
    label: 'Middle East and Africa',
    countries: [
      ['ae', 'United Arab Emirates'], ['sa', 'Saudi Arabia'], ['eg', 'Egypt'], ['za', 'South Africa'],
      ['ke', 'Kenya'], ['gh', 'Ghana'], ['ma', 'Morocco'], ['ng', 'Nigeria'],
    ],
  },
]

const PLAN_TYPES = [
  { title: 'Local', text: 'One country, one plan. The simplest choice for a single trip.' },
  { title: 'Regional', text: 'Several neighbouring countries on one install, ideal for a multi-stop journey.' },
  { title: 'Global', text: 'Many countries with a single eSIM, handy when you travel often.' },
]

// Country picker grouped by region, with small flags
function Destinations() {
  const [active, setActive] = useState('popular')
  const region = REGIONS.find((item) => item.key === active)

  return (
    <Section id="destinations">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHead eyebrow="Destinations" title="Pick where" accent="you are headed.">
          A few of the places you can get online. Search the full list of 190+ countries and regions in the app.
        </SectionHead>

        <Reveal>
          <div role="tablist" aria-label="Regions" className="flex flex-wrap gap-2">
            {REGIONS.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active === item.key}
                onClick={() => setActive(item.key)}
                className={`h-9 rounded-full px-4 text-[13px] font-semibold transition-colors ${
                  active === item.key
                    ? 'bg-primary text-concrete dark:bg-accent dark:text-everglade'
                    : 'border border-line text-muted hover:text-content'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <ul key={active} className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 motion-safe:animate-fade-in">
            {region.countries.map(([code, name]) => (
              <li key={code} className="flex items-center gap-2.5 rounded-xl border border-line bg-panel px-3 py-2.5">
                <img src={`/flags/${code}.svg`} alt="" loading="lazy" width="20" height="20" className="size-5 shrink-0 rounded-full object-cover ring-1 ring-black/10" />
                <span className="truncate text-[13px] font-medium text-content">{name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}

function PlanTypes() {
  return (
    <Section>
      <SectionHead eyebrow="Plans" title="Coverage that fits" accent="your trip." />
      <div className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
        {PLAN_TYPES.map((plan, index) => (
          <Reveal key={plan.title} delay={index * 90}>
            <h3 className="headline text-[1.6rem] text-content">{plan.title}</h3>
            <p className="mt-3 max-w-xs text-[14.5px] leading-relaxed text-muted">{plan.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

const faqs = [
  { q: 'Which phones support eSIM?', a: 'Most recent iPhones and a growing list of Android phones. Dial *#06# on your phone: if you see an EID number, your phone supports eSIM.' },
  { q: 'Do I get a phone number with the eSIM?', a: 'The eSIM plans in the app are data plans. Keep your regular SIM for calls and texts, and let the eSIM handle your internet abroad.' },
  { q: 'Can I add more data later?', a: 'Yes. Open My eSIMs in the app, choose your active eSIM and top it up.' },
  { q: 'What if I cannot get online after installing?', a: 'Check that the eSIM line is selected for mobile data and that data roaming is on for it. If it still does not connect, contact support from the Help Center in the app.' },
  { q: 'How do I pay?', a: 'From your Naira wallet. Fund it by bank transfer or by swapping crypto, then buy in a few taps.' },
]

export default function Esim() {
  return (
    <ServicePage
      serviceKey="esim"
      heroSlot={<EsimHero />}
      benefitsHeading={{ title: 'Roaming, without the', accent: 'roaming bill.' }}
      benefits={benefits}
      extra={
        <>
        <Destinations />
        <PlanTypes />
        <DarkPanel
          eyebrow="Before you buy"
          title="Three quick checks,"
          accent="then you are set."
          text="An eSIM is software on your phone, so a minute of preparation saves a headache at the airport."
          points={checks}
        />
        </>
      }
      steps={steps}
      faqs={faqs}
    />
  )
}
