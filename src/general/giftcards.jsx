import { useMemo, useState } from 'react'
import GiftCardTile from '../components/site/giftcards/GiftCardTile'
import RateCalculator from '../components/site/giftcards/RateCalculator'
import Reveal from '../components/site/Reveal'
import Section, { Eyebrow, Headline, SectionHead } from '../components/site/Section'
import SiteButton from '../components/site/SiteButton'
import StoreBadges from '../components/site/StoreBadges'
import { GIFT_CARD_BRANDS, matchLocalBrand } from '../constants/giftCards'
import { useGiftCardRates } from '../hooks/useGiftCardRates'

const HERO_POINTS = [
  { title: 'Physical cards and e-codes', text: 'Sell up to 20 cards of the same value in one go.' },
  { title: 'Your rate is locked in', text: 'The rate shown when you submit is the rate you get.' },
  { title: 'Paid into your Naira wallet', text: 'Credited as soon as our team approves the card.' },
]

const PROCESS = [
  { title: 'Pick the card', text: 'Choose the brand, the country it was issued in, and whether it is physical or an e-code.' },
  { title: 'Add the details', text: 'Enter the value of each card, then type the codes or upload clear photos of the cards.' },
  { title: 'We review it', text: 'Our team checks every card. Your sale shows as pending until it is approved or rejected.' },
  { title: 'Get paid', text: 'Once approved, the amount at your locked rate lands in your Naira wallet.' },
]

const APPROVED = [
  'The card is genuine, unused and yours to sell',
  'It was obtained lawfully',
  'The code or photos are clear and complete',
  'The brand, country, type and value match the card',
]

const REJECTED = [
  'The card is invalid or has already been used',
  'The same card was submitted before',
  'The code or photos cannot be read',
  'The details do not match the card',
]

const FAQS = [
  { q: 'Which gift cards can I sell?', a: 'Popular cards from shopping, gaming, entertainment, food and payment brands. The app always shows the cards open for trading and their current rates.' },
  { q: 'How is my payout worked out?', a: 'Value of each card, multiplied by the rate for that brand, country and card type, multiplied by the number of cards.' },
  { q: 'Can the rate change after I submit?', a: 'No. Rates move from time to time, but your sale uses the rate shown at the moment you submit it.' },
  { q: 'How many cards can I sell at once?', a: 'Up to 20 cards of the same brand, country, type and value in one sale. Each e-code counts as one card.' },
  { q: 'Why would a card be rejected?', a: 'If it is invalid, already used, a duplicate, unreadable, or does not match the details you entered.' },
  { q: 'What happens with a fraudulent card?', a: 'If a card is later found to be fraudulent or already redeemed, the credit can be reversed, the account closed and the matter reported.' },
]

const nairaWhole = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })

function symbolFor(code) {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: code, currencyDisplay: 'symbol' })
      .formatToParts(0)
      .find((part) => part.type === 'currency').value
  } catch {
    return code
  }
}

function scrollToCalculator() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('rate-calculator')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
}

// Three tilted cards peeking out behind the calculator on large screens
function CardFan() {
  const fan = [
    { key: 'apple', className: '-top-10 -left-14 -rotate-[11deg]' },
    { key: 'steam', className: '-top-16 left-24 -rotate-[3deg]' },
    { key: 'amazon', className: '-top-12 right-2 rotate-[8deg]' },
  ]
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden lg:block">
      {fan.map(({ key, className }) => {
        const brand = GIFT_CARD_BRANDS.find((item) => item.key === key)
        return (
          <div
            key={key}
            className={`absolute aspect-[1.586] w-52 rounded-2xl bg-white p-4 shadow-[0_24px_48px_-24px_rgb(22_51_38/0.55)] ring-1 ring-black/5 ${className}`}
          >
            <img src={brand.src} alt="" className="h-7 max-w-[55%] object-contain object-left" />
          </div>
        )
      })}
    </div>
  )
}

function Hero({ rates, pick, onPick }) {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,var(--border)_0_1px,transparent_1px_22px)] opacity-60 mask-[radial-gradient(ellipse_at_15%_10%,black,transparent_60%)]" />
        <div className="absolute -bottom-40 left-1/3 size-160 rounded-full bg-accent/14 blur-3xl dark:bg-accent/6" />
      </div>

      <div className="wrap grid items-start gap-16 pt-12 pb-20 sm:pt-16 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-14 lg:pt-24 lg:pb-28">
        <div className="motion-safe:animate-fade-up lg:pt-6">
          <Eyebrow>Gift cards</Eyebrow>
          <Headline as="h1" size="xl" accent="at a rate you see first." className="mt-5">
            Turn gift cards into Naira,
          </Headline>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted">
            Check today&rsquo;s rate before you sell. Choose the card, its country and type, and see exactly what lands in your
            wallet once the card is approved.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <SiteButton href="#download" size="lg">Get the app</SiteButton>
            <SiteButton href="#catalogue" variant="outline" size="lg">Browse cards</SiteButton>
          </div>

          <ul className="mt-12 max-w-lg divide-y divide-line border-y border-line">
            {HERO_POINTS.map((point) => (
              <li key={point.title} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <p className="text-[14.5px] font-semibold text-content">{point.title}</p>
                <p className="text-[14px] leading-relaxed text-muted">{point.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative motion-safe:animate-fade-up [animation-delay:150ms] lg:mt-14">
          <CardFan />
          <RateCalculator brands={rates.brands} state={rates.state} pick={pick} onPick={onPick} />
        </div>
      </div>
    </section>
  )
}

const WALL_SIZE = 25

// Best US rate for a brand (any country if no US rate), shown as a badge on its tile
function topRateLabel(brand) {
  const us = brand.rates.filter((rate) => rate.country.toUpperCase() === 'US')
  const pool = us.length ? us : brand.rates
  const best = pool.reduce((top, rate) => (rate.rate > (top?.rate ?? 0) ? rate : top), null)
  return best ? `${nairaWhole.format(best.rate)}/${symbolFor(best.currency)}` : null
}

// Brands from the backend first, then catalogue brands as a fallback until the wall has WALL_SIZE cards
function buildWall(apiBrands) {
  const used = new Set()
  const live = apiBrands.map((brand) => {
    const local = matchLocalBrand(brand.name)
    const ownsLocal = local && !used.has(local.key)
    if (ownsLocal) used.add(local.key)
    return {
      key: ownsLocal ? local.key : `api-${brand.id}`,
      name: brand.name,
      src: local?.src ?? brand.logo,
      category: local?.category ?? 'Other',
      pick: ownsLocal ? { key: local.key } : { id: brand.id },
      topRate: topRateLabel(brand),
    }
  })
  const fallback = GIFT_CARD_BRANDS.filter((brand) => !used.has(brand.key)).map((brand) => ({
    ...brand,
    pick: { key: brand.key },
    topRate: null,
  }))
  return [...live, ...fallback].slice(0, WALL_SIZE)
}

function Catalogue({ cards, onSelect }) {
  return (
    <section id="catalogue" className="scroll-mt-20 border-y border-line bg-card/70">
      <div className="wrap py-16 sm:py-20 lg:py-24">
        <SectionHead eyebrow="The card wall" title="Find your card," accent="check its rate.">
          Tap any card to load it into the calculator. The app always lists every card open for trading.
        </SectionHead>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {cards.map((card, index) => (
            <Reveal as="li" key={card.key} delay={(index % 5) * 50}>
              <GiftCardTile brand={card} topRate={card.topRate} onSelect={() => onSelect(card.pick)} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function CardTypes() {
  return (
    <Section>
      <SectionHead eyebrow="Two ways to sell" title="Physical card or e‑code," accent="both welcome." />
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Reveal className="overflow-hidden rounded-[1.75rem] border border-line bg-panel">
          <div className="relative grid h-56 place-items-center bg-card">
            <div className="relative aspect-[1.586] w-64 rotate-[-4deg] rounded-2xl bg-white p-4 shadow-[0_24px_40px_-24px_rgb(22_51_38/0.5)] ring-1 ring-black/5">
              <p className="text-[9.5px] font-semibold tracking-[0.2em] text-everglade/45 uppercase">Gift card</p>
              <div className="absolute inset-x-4 bottom-5">
                <p className="text-[9px] font-semibold tracking-[0.18em] text-everglade/45 uppercase">Scratch to reveal</p>
                <div className="mt-1.5 h-7 rounded-md bg-[repeating-linear-gradient(45deg,var(--color-golden-dream)_0_6px,color-mix(in_srgb,var(--color-golden-dream)_70%,white)_6px_12px)]" />
              </div>
            </div>
          </div>
          <div className="p-7 sm:p-8">
            <h3 className="headline text-[1.6rem] text-content">Physical card</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Upload clear photos of the card with the code area scratched and readable. Set how many cards of the same value
              you are selling, up to 20.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100} className="overflow-hidden rounded-[1.75rem] border border-line bg-panel">
          <div className="relative grid h-56 place-items-center bg-card">
            <div className="w-72 rounded-2xl bg-white p-5 shadow-[0_24px_40px_-24px_rgb(22_51_38/0.5)] ring-1 ring-black/5">
              <p className="text-[9.5px] font-semibold tracking-[0.2em] text-everglade/45 uppercase">Redemption code</p>
              <p className="mt-2 font-mono text-[17px] font-semibold tracking-[0.12em] text-everglade">X7QK 92LP 4MZD</p>
              <div className="mt-4 space-y-1.5">
                <span className="block h-1.5 w-3/4 rounded-full bg-everglade/10" />
                <span className="block h-1.5 w-1/2 rounded-full bg-everglade/10" />
              </div>
            </div>
          </div>
          <div className="p-7 sm:p-8">
            <h3 className="headline text-[1.6rem] text-content">E&#8209;code</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Type or paste each code exactly as it was issued. Add up to 20 codes of the same value in one sale, and each code
              counts as one card.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

function Process() {
  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <SectionHead eyebrow="How a sale works" title="From card to wallet," accent="in four moves." />
      <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
        <span aria-hidden="true" className="absolute top-5 right-0 left-5 hidden h-px bg-linear-to-r from-primary/40 via-line to-transparent md:block dark:from-accent/50" />
        {PROCESS.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 90} className="relative grid grid-cols-[2.5rem_1fr] gap-4 md:block">
            <span className="relative grid size-10 place-items-center rounded-full bg-surface font-mono text-[13px] font-semibold text-primary ring-1 ring-primary/30 dark:text-accent dark:ring-accent/40">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="md:mt-6 md:pr-4">
              <h3 className="text-[17px] font-semibold text-content">{step.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{step.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

function Checklist() {
  const column = (title, items, tone) => (
    <div className="p-7 sm:p-10">
      <p className={`text-[11px] font-semibold tracking-[0.22em] uppercase ${tone}`}>{title}</p>
      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex gap-3.5 text-[15px] leading-relaxed text-content">
            <span aria-hidden="true" className={`mt-2.5 h-px w-4 shrink-0 ${tone === 'text-success' ? 'bg-success' : 'bg-danger'}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <Reveal className="overflow-hidden rounded-[2rem] border border-line bg-panel">
        <div className="border-b border-line p-7 sm:p-10">
          <Headline accent="every single one.">We check every card,</Headline>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-muted">
            Reviews keep the rates fair for honest sellers. If a card is later found to be fraudulent or already redeemed, the
            credit can be reversed and the account closed.
          </p>
        </div>
        <div className="grid divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0">
          {column('Approved when', APPROVED, 'text-success')}
          {column('Rejected when', REJECTED, 'text-danger')}
        </div>
      </Reveal>
    </Section>
  )
}

function Questions() {
  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <SectionHead eyebrow="Questions" title="Straight answers" accent="before you sell." />
      <dl className="mt-12 grid gap-x-12 border-t border-line md:grid-cols-2">
        {FAQS.map((item) => (
          <Reveal key={item.q} className="border-b border-line py-7">
            <dt className="text-[16.5px] font-semibold text-content">{item.q}</dt>
            <dd className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{item.a}</dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  )
}

function Closing() {
  return (
    <section id="download" className="wrap scroll-mt-24 pb-16 sm:pb-24">
      <Reveal className="relative isolate overflow-hidden rounded-[2rem] border border-line bg-panel px-6 py-14 text-center sm:px-12 sm:py-20">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-everglade via-golden-dream to-everglade" />
        <div aria-hidden="true" className="absolute -bottom-48 left-1/2 -z-10 size-120 -translate-x-1/2 rounded-full bg-accent/16 blur-3xl dark:bg-accent/8" />
        <Headline accent="than in a drawer." className="mx-auto max-w-2xl">
          Your cards are worth more in your wallet
        </Headline>
        <p className="mx-auto mt-5 max-w-md text-[15.5px] leading-relaxed text-muted">
          Download Bittrixpay, pick your card and submit it in minutes.
        </p>
        <StoreBadges className="mt-9 justify-center" />
        <button
          type="button"
          onClick={scrollToCalculator}
          className="mt-6 text-[13.5px] font-semibold text-primary underline-offset-4 hover:underline dark:text-accent"
        >
          Check a rate first
        </button>
      </Reveal>
    </section>
  )
}

export default function GiftCards() {
  const rates = useGiftCardRates()
  const [pick, setPick] = useState(null)

  const cards = useMemo(() => buildWall(rates.brands), [rates.brands])

  const selectFromWall = (nextPick) => {
    setPick(nextPick)
    requestAnimationFrame(scrollToCalculator)
  }

  return (
    <main>
      <Hero rates={rates} pick={pick} onPick={setPick} />
      <Catalogue cards={cards} onSelect={selectFromWall} />
      <CardTypes />
      <Process />
      <Checklist />
      <Questions />
      <Closing />
    </main>
  )
}
