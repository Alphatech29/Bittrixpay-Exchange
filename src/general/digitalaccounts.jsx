import { useState } from 'react'
import Reveal from '../components/site/Reveal'
import Section, { Eyebrow, Headline, SectionHead } from '../components/site/Section'
import ServicePage from '../components/site/ServicePage'
import SiteButton from '../components/site/SiteButton'
import digitalImage from '../assets/mockups/digital.webp'

const FACTS = [
  { value: '20+', label: 'Account categories' },
  { value: 'Instant', label: 'Delivery in the app' },
  { value: 'Naira', label: 'Priced and paid in Naira' },
]

const GROUPS = [
  {
    key: 'social',
    name: 'Social media',
    text: 'Ready accounts for the major social platforms, for people who manage pages, communities and campaigns.',
    items: ['Social media'],
  },
  {
    key: 'messaging',
    name: 'Messaging and email',
    text: 'Messaging and email accounts with their login details delivered privately in the app.',
    items: ['Messaging', 'Email'],
  },
  {
    key: 'vpn',
    name: 'VPN and proxy',
    text: 'Privacy and access tools for secure browsing, from VPN subscriptions to proxies.',
    items: ['VPN', 'Proxy'],
  },
  {
    key: 'subscriptions',
    name: 'Subscriptions and AI',
    text: 'Streaming, productivity and AI subscriptions without needing a foreign card.',
    items: ['Subscriptions', 'AI accounts', 'Apple ID and iCloud'],
  },
  {
    key: 'business',
    name: 'Business platforms',
    text: 'Seller, advertising and review platform accounts for running an online business.',
    items: ['Amazon', 'Etsy', 'Walmart', 'E-commerce', 'Google Ads', 'Trustpilot', 'Yelp', 'Indeed', 'Uber'],
  },
  {
    key: 'payments',
    name: 'Payments and cards',
    text: 'Payment accounts and prepaid cards for sending, receiving and spending online.',
    items: ['CashApp', 'Prepaid Mastercard'],
  },
  {
    key: 'developer',
    name: 'Developer and servers',
    text: 'Tools and infrastructure for developers, teams and remote work.',
    items: ['GitHub', 'Windows product keys', 'Windows VPS and RDP', 'Data center and VPS'],
  },
  {
    key: 'more',
    name: 'Gaming and more',
    text: 'Gaming, dating and lead listings, plus new categories as they are added.',
    items: ['Roblox', 'Dating sites', 'USA email and phone leads'],
  },
]

const benefits = [
  { title: 'A wide catalogue', text: 'From everyday social and messaging accounts to VPNs, subscriptions and business platforms.' },
  { title: 'Filter by price', text: 'Narrow the list by budget, from under ₦10k up to ₦1m and beyond.' },
  { title: 'Credentials in the app', text: 'Your login details open on a private Account Access screen straight after purchase.' },
  { title: 'Every purchase on record', text: 'Revisit what you bought any time from your history.' },
]

const steps = [
  { title: 'Browse by category', text: 'Pick a category or search, then filter by the price range that suits you.' },
  { title: 'Buy with your wallet', text: 'Review the listing and pay in Naira. The price is clear before you confirm.' },
  { title: 'Open your account', text: 'Your login details appear on the Account Access screen, ready to use.' },
]

const faqs = [
  { q: 'How do I receive my account?', a: 'As soon as the purchase completes, the login details open on the Account Access screen in the app and stay in your history.' },
  { q: 'Can I pay in Naira?', a: 'Yes. Every listing is priced in Naira and paid from your wallet.' },
  { q: 'How do I find the right account?', a: 'Choose a category, search by name and use the price filter to narrow the list.' },
  { q: 'What if something is wrong with my account?', a: 'Contact support from the Help Center in the app with your order details and we will look into it.' },
  { q: 'Are there rules for using these accounts?', a: 'Yes. Use every account in line with the terms of the platform it belongs to and with the law.' },
]

// Headline and actions beside a real screenshot of the app marketplace
function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -top-48 -right-32 -z-10 size-176 rounded-full bg-accent/20 blur-3xl dark:bg-accent/8" />
      <div className="wrap grid items-center gap-12 pt-10 pb-16 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:pt-20 lg:pb-24">
        <div className="motion-safe:animate-fade-up">
          <Eyebrow>Digital accounts</Eyebrow>
          <Headline as="h1" size="xl" accent="delivered in seconds." className="mt-4">
            Ready accounts,
          </Headline>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
            A marketplace inside your wallet. Browse social, messaging, VPN, subscription and AI accounts, pay in Naira, and open the login details the moment your purchase completes.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SiteButton to="/" state={{ scrollTo: 'download' }} size="lg" arrow>
              Get the app
            </SiteButton>
            <SiteButton href="#catalogue" variant="outline" size="lg">
              Browse categories
            </SiteButton>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="headline text-[1.7rem] text-content sm:text-[2.1rem]">{fact.value}</dt>
                <dd className="mt-1 text-[12.5px] leading-snug text-muted">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[13rem] motion-safe:animate-fade-up [animation-delay:150ms]">
          <div aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/30 blur-3xl dark:bg-accent/10" />
          <img
            src={digitalImage}
            alt="The Bittrixpay digital accounts marketplace"
            width="800"
            height="1727"
            fetchPriority="high"
            className="mx-auto w-full drop-shadow-[0_30px_40px_rgb(22_51_38/0.3)]"
          />
        </div>
      </div>
    </section>
  )
}

// Category groups on the left, what the selected group contains on the right
function Explorer() {
  const [active, setActive] = useState(GROUPS[0].key)
  const group = GROUPS.find((item) => item.key === active)

  return (
    <Section id="catalogue">
      <SectionHead eyebrow="The marketplace" title="Browse by" accent="category.">
        Twenty plus categories in the app, grouped here so you can see what is on offer.
      </SectionHead>

      <Reveal className="mt-12 grid overflow-hidden rounded-[2rem] border border-line bg-panel lg:grid-cols-[18rem_1fr]">
        <div
          role="tablist"
          aria-label="Account categories"
          className="scrollbar-quiet flex gap-1 overflow-x-auto border-b border-line bg-card p-2 lg:flex-col lg:overflow-visible lg:border-r lg:border-b-0 lg:p-3"
        >
          {GROUPS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active === item.key}
              onClick={() => setActive(item.key)}
              className={`shrink-0 rounded-xl px-4 py-2.5 text-left text-[13.5px] font-semibold whitespace-nowrap transition-colors lg:whitespace-normal ${
                active === item.key
                  ? 'bg-primary text-concrete dark:bg-accent dark:text-everglade'
                  : 'text-muted hover:bg-panel hover:text-content'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div key={active} className="p-6 sm:p-9 motion-safe:animate-fade-in">
          <h3 className="headline text-[1.8rem] text-content sm:text-[2.2rem]">{group.name}</h3>
          <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-muted">{group.text}</p>

          <ul className="mt-7 flex flex-wrap gap-2">
            {group.items.map((name) => (
              <li key={name} className="rounded-full border border-line bg-card px-3.5 py-2 text-[13px] font-medium text-content">
                {name}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
            <SiteButton to="/" state={{ scrollTo: 'download' }} arrow>
              Browse in the app
            </SiteButton>
            <p className="text-[13px] text-muted">Priced and paid in Naira</p>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

export default function DigitalAccounts() {
  return (
    <ServicePage
      serviceKey="digital-accounts"
      heroSlot={<Hero />}
      benefitsHeading={{ title: 'Everything you need,', accent: 'in one catalogue.' }}
      benefits={benefits}
      extra={<Explorer />}
      steps={steps}
      faqs={faqs}
    />
  )
}
