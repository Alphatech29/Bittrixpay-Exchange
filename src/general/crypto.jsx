import { useMemo, useState } from 'react'
import CtaBand from '../components/site/CtaBand'
import Faq from '../components/site/Faq'
import RelatedGuides from '../components/site/RelatedGuides'
import Reveal from '../components/site/Reveal'
import Section, { SectionHead } from '../components/site/Section'
import SiteButton from '../components/site/SiteButton'
import TrendLine from '../components/site/TrendLine'
import { useMarketData } from '../hooks/useMarketData'

// Pair and inverse describe how each coin is priced against USDT on the exchange feed
const COINS = [
  { symbol: 'BTC', name: 'Bitcoin', src: '/crypto/btc.png', network: 'Bitcoin', min: '0.0001 BTC', confirmations: '2' },
  { symbol: 'ETH', name: 'Ethereum', src: '/crypto/eth.png', network: 'Ethereum', min: '0.005 ETH', confirmations: '12' },
  { symbol: 'USDT', name: 'Tether', src: '/crypto/usdt.png', pair: 'USDCUSDT', inverse: true, network: 'Ethereum (ERC20) or Tron (TRC20)', min: '5 USDT', confirmations: '12 or 20' },
  { symbol: 'USDC', name: 'USD Coin', src: '/crypto/usdc.png', network: 'Ethereum (ERC20) or BNB Smart Chain (BEP20)', min: '5 USDC', confirmations: '12 or 15' },
  { symbol: 'BNB', name: 'BNB', src: '/crypto/bnb.png', network: 'BNB Smart Chain', min: '0.01 BNB', confirmations: '15' },
  { symbol: 'SOL', name: 'Solana', src: '/crypto/sol.png', network: 'Solana', min: '0.01 SOL', confirmations: '1' },
  { symbol: 'TRX', name: 'Tron', src: '/crypto/tron.png', network: 'Tron', min: '10 TRX', confirmations: '20' },
]

const FILTERS = [
  { key: 'all', label: 'All coins' },
  { key: 'gainers', label: 'Gainers' },
  { key: 'losers', label: 'Losers' },
]

const STEPS = [
  { title: 'Deposit', text: 'Open Receive, choose a coin and network, then send to your own address.' },
  { title: 'Swap', text: 'Open Convert, review the Naira you will get and confirm with your PIN.' },
  { title: 'Spend or withdraw', text: 'Pay bills and services, or send Naira to your bank account.' },
]

const PRINCIPLES = [
  { title: 'Your own address', text: 'Every coin gets a unique deposit address in your wallet, with a QR code to scan.' },
  { title: 'Clear before you send', text: 'Minimums, networks and confirmations are shown first, so a deposit never surprises you.' },
  { title: 'PIN on every withdrawal', text: 'A separate transaction PIN guards withdrawals, even if your phone is unlocked.' },
]

const FAQS = [
  { q: 'Which cryptocurrencies are supported?', a: 'You can deposit BTC, ETH, USDT, USDC, BNB, SOL and TRX and convert them from the Wallet tab.' },
  { q: 'Are the prices on this page what I will get?', a: 'These are live market prices for reference. The Naira amount you receive is shown on the confirmation screen in the app before you approve a swap.' },
  { q: 'Why does my deposit need confirmations?', a: 'Your deposit is credited once the network has confirmed the transaction enough times. The number needed depends on the coin and network.' },
  { q: 'Can I send from any network?', a: 'Only send on the network shown for the address. Coins sent on the wrong network may not arrive, so check it before you send.' },
  { q: 'Are there fees?', a: 'Crypto network fees apply to blockchain transactions. Local bank transfers currently have no additional Bittrixpay fees.' },
  { q: 'How long do bank withdrawals take?', a: 'Typically a few minutes, but they can take up to 24 hours during high volume periods.' },
]

function formatPrice(value) {
  if (value == null || Number.isNaN(value)) return 'N/A'
  const digits = value >= 100 ? 2 : value >= 1 ? 3 : 4
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: digits })}`
}

function formatVolume(value) {
  if (!value) return 'N/A'
  return `$${Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value)}`
}

function Change({ value, className = '' }) {
  if (value == null) return <span className={`text-muted ${className}`}>N/A</span>
  const up = value >= 0
  return (
    <span className={`font-mono font-semibold ${up ? 'text-gain' : 'text-loss'} ${className}`}>
      {up ? '+' : ''}
      {value.toFixed(2)}%
    </span>
  )
}

function CoinMark({ coin, size = 'size-10' }) {
  return (
    <span className={`grid ${size} shrink-0 place-items-center overflow-hidden rounded-full bg-white ring-1 ring-black/5`}>
      <img src={coin.src} alt="" loading="lazy" className="size-[62%] object-contain" />
    </span>
  )
}

function Hero({ status, updatedAt }) {
  return (
    <section className="relative isolate overflow-hidden bg-deep text-concrete">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-0 -z-10 size-144 rounded-full bg-accent/10 blur-3xl" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-concrete) 1px, transparent 1px), linear-gradient(90deg, var(--color-concrete) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at 20% 0%, black 10%, transparent 70%)',
        }}
      />
      <div className="wrap pt-14 pb-36 sm:pt-20 sm:pb-40">
        <p className="inline-flex items-center gap-2 rounded-full bg-concrete/10 px-3 py-1.5 text-[12px] font-medium text-concrete/80 ring-1 ring-concrete/15">
          <span aria-hidden="true" className={`size-1.5 rounded-full ${status === 'ready' ? 'bg-gain motion-safe:animate-pulse-soft' : 'bg-concrete/40'}`} />
          {status === 'ready' ? `Live market, updated ${updatedAt?.toLocaleTimeString('en-GB')}` : 'Connecting to the market'}
        </p>
        <h1 className="headline mt-6 max-w-3xl text-[2.4rem] text-concrete! sm:text-5xl lg:text-[3.8rem]">
          Seven coins. One quick swap. <span className="accent text-accent!">Paid out in Naira.</span>
        </h1>
        <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-concrete/70">
          Watch the market, deposit to your own address, swap to Naira in a few taps and withdraw to your bank account.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <SiteButton to="/" state={{ scrollTo: 'download' }} size="lg" arrow>
            Get the app
          </SiteButton>
          <SiteButton href="#how-it-works" variant="light" size="lg">
            How it works
          </SiteButton>
        </div>
      </div>
    </section>
  )
}

function CoinRow({ coin, stat, trend, active, onSelect }) {
  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={active}
        className={`grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-1 rounded-2xl px-3.5 py-3 text-left transition-colors duration-200 sm:grid-cols-[auto_1fr_6rem_auto] sm:gap-x-4 ${
          active ? 'bg-card ring-1 ring-primary/30 dark:ring-accent/40' : 'hover:bg-card/70'
        }`}
      >
        <CoinMark coin={coin} />
        <span className="min-w-0">
          <span className="block truncate text-[14.5px] font-semibold text-content">{coin.name}</span>
          <span className="block text-[12px] text-muted">{coin.symbol}</span>
        </span>
        <span className={`hidden sm:block ${stat && stat.change >= 0 ? 'text-gain' : 'text-loss'}`}>
          <TrendLine values={trend} width={96} height={30} />
        </span>
        <span className="text-right">
          <span className="block font-mono text-[14px] font-semibold text-content">{formatPrice(stat?.price)}</span>
          <Change value={stat?.change} className="text-[12px]" />
        </span>
      </button>
    </li>
  )
}

function Detail({ coin, stat, trend }) {
  const up = (stat?.change ?? 0) >= 0
  return (
    <div className="flex h-full flex-col rounded-3xl border border-line bg-card p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <CoinMark coin={coin} size="size-11" />
        <div>
          <p className="text-[16px] font-semibold text-content">{coin.name}</p>
          <p className="text-[12px] text-muted">{coin.symbol}, last 24 hours</p>
        </div>
      </div>

      <p className="headline mt-6 text-[2.2rem] text-content">{formatPrice(stat?.price)}</p>
      <Change value={stat?.change} className="text-[13px]" />

      <div className={`mt-5 ${up ? 'text-gain' : 'text-loss'}`}>
        <TrendLine values={trend} width={320} height={110} fill />
      </div>

      <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4 text-[12.5px]">
        <div>
          <dt className="text-muted">24h high</dt>
          <dd className="mt-0.5 font-mono font-semibold text-content">{formatPrice(stat?.high)}</dd>
        </div>
        <div>
          <dt className="text-muted">24h low</dt>
          <dd className="mt-0.5 font-mono font-semibold text-content">{formatPrice(stat?.low)}</dd>
        </div>
        <div>
          <dt className="text-muted">Volume</dt>
          <dd className="mt-0.5 font-mono font-semibold text-content">{formatVolume(stat?.volume)}</dd>
        </div>
      </dl>

      <div className="mt-5 rounded-2xl bg-panel p-4 ring-1 ring-line">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-primary uppercase dark:text-accent">Deposit on Bittrixpay</p>
        <dl className="mt-3 space-y-2 text-[13px]">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Network</dt>
            <dd className="text-right font-medium text-content">{coin.network}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Minimum</dt>
            <dd className="font-mono font-semibold text-content">{coin.min}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Confirmations</dt>
            <dd className="font-mono font-semibold text-content">{coin.confirmations}</dd>
          </div>
        </dl>
      </div>

      <SiteButton to="/" state={{ scrollTo: 'download' }} className="mt-5 w-full" arrow>
        Deposit {coin.symbol} in the app
      </SiteButton>
    </div>
  )
}

function Marketplace({ stats, series, status }) {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState('BTC')

  const visible = useMemo(() => {
    if (filter === 'gainers') return COINS.filter((coin) => (stats[coin.symbol]?.change ?? 0) >= 0)
    if (filter === 'losers') return COINS.filter((coin) => (stats[coin.symbol]?.change ?? 0) < 0)
    return COINS
  }, [filter, stats])

  const active = COINS.find((coin) => coin.symbol === selected)

  return (
    <section className="wrap relative z-10 -mt-24 sm:-mt-28">
      <Reveal className="rounded-[2rem] border border-line bg-panel p-3 shadow-2xl shadow-black/10 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-1 pb-4 sm:px-1">
          <div>
            <h2 className="headline text-[1.4rem] text-content">Marketplace</h2>
            <p className="text-[12.5px] text-muted">Live prices in US dollars for every coin you can deposit.</p>
          </div>
          <div role="group" aria-label="Filter coins" className="flex rounded-full bg-card p-1 ring-1 ring-line">
            {FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                aria-pressed={filter === item.key}
                className={`h-8 rounded-full px-3.5 text-[12.5px] font-semibold transition-colors ${
                  filter === item.key ? 'bg-primary text-concrete dark:bg-accent dark:text-everglade' : 'text-muted hover:text-content'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {status === 'error' && (
          <p className="mx-2 mb-3 rounded-xl bg-loss/10 px-3.5 py-2.5 text-[13px] text-loss">
            Live prices are unavailable right now. Please try again shortly.
          </p>
        )}

        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <ul className="space-y-1">
            {visible.map((coin) => (
              <CoinRow
                key={coin.symbol}
                coin={coin}
                stat={stats[coin.symbol]}
                trend={series[coin.symbol]}
                active={coin.symbol === selected}
                onSelect={() => setSelected(coin.symbol)}
              />
            ))}
            {visible.length === 0 && <li className="px-4 py-10 text-center text-[14px] text-muted">No coins match this filter right now.</li>}
          </ul>
          <Detail coin={active} stat={stats[active.symbol]} trend={series[active.symbol]} />
        </div>
      </Reveal>
    </section>
  )
}

function Principles() {
  return (
    <Section>
      <SectionHead eyebrow="Built for crypto" title="Fast to swap," accent="careful with every step." />
      <div className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
        {PRINCIPLES.map((item, index) => (
          <Reveal key={item.title} delay={index * 90}>
            <h3 className="headline text-[1.45rem] text-content">{item.title}</h3>
            <p className="mt-3 max-w-xs text-[14.5px] leading-relaxed text-muted">{item.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Steps() {
  return (
    <Section id="how-it-works">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHead eyebrow="How it works" title="From blockchain to" accent="bank account." />
        <ol className="divide-y divide-line border-y border-line">
          {STEPS.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 90} className="grid grid-cols-[3rem_1fr] gap-4 py-6">
              <span className="headline text-[1.6rem] text-primary dark:text-accent">{index + 1}</span>
              <div>
                <h3 className="text-[16px] font-semibold text-content">{step.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}

export default function Crypto() {
  const { stats, series, state, updatedAt } = useMarketData(COINS)

  return (
    <main>
      <Hero status={state} updatedAt={updatedAt} />
      <Marketplace stats={stats} series={series} status={state} />
      <Principles />
      <Steps />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead eyebrow="Questions" title="Good to know" accent="before you start." />
          <Reveal>
            <Faq items={FAQS} />
          </Reveal>
        </div>
      </Section>
      <RelatedGuides path="/crypto" />
      <CtaBand />
    </main>
  )
}
