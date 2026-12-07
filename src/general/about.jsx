import { Link } from 'react-router'
import dashboardImage from '../assets/mockups/dashboard.webp'
import CtaBand from '../components/site/CtaBand'
import DarkPanel from '../components/site/DarkPanel'
import Reveal from '../components/site/Reveal'
import Section, { Eyebrow, Headline, SectionHead } from '../components/site/Section'
import SiteButton from '../components/site/SiteButton'
import { SERVICES } from '../constants/site'

const PILLARS = [
  { title: 'One wallet, two currencies', text: 'Hold Naira and crypto side by side, swap between them, and move money in and out through your dedicated bank account number or your own wallet address.' },
  { title: 'Everyday services built in', text: 'eSIMs, virtual numbers, digital accounts, airtime, data and electricity live in the same app, so you never need a separate one for each.' },
  { title: 'Secure by design', text: 'A separate transaction PIN, biometric unlock and secure on-device storage protect every sensitive move you make.' },
]

const PRINCIPLES = [
  { title: 'Simple first', text: 'One home screen with a quick action for every service, so the thing you came to do is never far away.' },
  { title: 'Security always', text: 'Withdrawals and swaps need a separate 4-digit PIN, and limits only rise after identity verification.' },
  { title: 'Honest about fees', text: 'Local bank transfers currently carry no additional Bittrixpay fees. Crypto network fees apply to blockchain transactions, and we say so up front.' },
  { title: 'Help within reach', text: 'There is a Help Center inside the app, with support one tap away when something needs a human.' },
]

const REACH = [
  {
    region: 'In Nigeria',
    text: 'Bittrixpay currently supports users in Nigeria for local bank transfers.',
    points: ['Local bank deposits and withdrawals', 'Airtime and data on MTN, Airtel, Glo and 9mobile', 'Electricity for twelve distribution companies'],
  },
  {
    region: 'Worldwide',
    text: 'The crypto side of the app is available around the world.',
    points: ['A crypto wallet with Bitcoin, Ethereum, USDT, USDC and more', 'eSIMs for over 190 countries', 'Virtual numbers for signing up to services abroad'],
  },
]

export default function About() {
  return (
    <main>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-48 -left-32 size-176 rounded-full bg-accent/20 blur-3xl dark:bg-accent/8" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--border)_1px,transparent_0)] bg-size-[30px_30px] mask-[radial-gradient(ellipse_at_30%_0%,black,transparent_65%)]" />
        </div>
        <div className="wrap grid items-center gap-12 pt-10 pb-16 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20 lg:pb-24">
          <div className="motion-safe:animate-fade-up">
            <Eyebrow>About Bittrixpay</Eyebrow>
            <Headline as="h1" size="xl" accent="made simple." className="mt-4">
              Everyday digital finance,
            </Headline>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
              Bittrixpay brings your Naira, your crypto and the payments you make every day into one secure app, so
              topping up, swapping and getting online take seconds, not separate stops.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <SiteButton to="/" state={{ scrollTo: 'download' }} size="lg" arrow>
                Get the app
              </SiteButton>
              <SiteButton to="/blog" variant="outline" size="lg">
                Read the blog
              </SiteButton>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xs motion-safe:animate-fade-up [animation-delay:150ms]">
            <div aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 size-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/30 blur-3xl dark:bg-accent/10" />
            <img src={dashboardImage} alt="The Bittrixpay home screen" width="800" height="1727" className="mx-auto w-[64%] drop-shadow-[0_40px_60px_rgb(22_51_38/0.35)]" />
          </div>
        </div>
      </section>

      <Section>
        <SectionHead eyebrow="What we do" title="A wallet that does" accent="the everyday things." />
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {PILLARS.map((item, index) => (
            <Reveal key={item.title} delay={index * 90} className="bg-panel p-7 transition-colors duration-300 hover:bg-card sm:p-8">
              <span aria-hidden="true" className="block h-1 w-8 rounded-full bg-accent" />
              <h3 className="headline mt-5 text-[1.7rem] text-content">{item.title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <DarkPanel
        eyebrow="How we think"
        title="The principles"
        accent="behind the app."
        text="Money tools earn trust through small, consistent decisions. These are ours."
        points={PRINCIPLES}
      />

      <Section>
        <SectionHead eyebrow="Where it works" title="Local where it counts," accent="global where it helps." />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {REACH.map((area, index) => (
            <Reveal key={area.region} delay={index * 100} className="rounded-3xl border border-line bg-panel p-7 sm:p-9">
              <h3 className="headline text-[2rem] text-content">{area.region}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{area.text}</p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {area.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[14.5px] text-content">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-[13.5px] text-muted">
          Explore every service:{' '}
          {SERVICES.map((service, index) => (
            <span key={service.key}>
              <Link to={service.to} className="font-semibold text-content underline-offset-4 hover:underline">
                {service.name}
              </Link>
              {index < SERVICES.length - 1 ? ', ' : '.'}
            </span>
          ))}
        </p>
      </Section>

      <CtaBand />
    </main>
  )
}
