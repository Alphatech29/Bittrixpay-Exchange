import { useEffect, useId, useMemo, useRef, useState } from 'react'
import MagnifyingGlass from '~icons/ph/magnifying-glass'
import Minus from '~icons/ph/minus'
import Plus from '~icons/ph/plus'
import { GIFT_CARD_BRANDS, countryName, matchLocalBrand, sortCountries } from '../../../constants/giftCards'
import BrandMark from './BrandMark'
import CountryPicker from './CountryPicker'

const MAX_CARDS = 20
const TYPE_LABELS = { ecode: 'E-code', physical: 'Physical' }
const FIELD = 'text-[10.5px] font-semibold tracking-[0.2em] text-concrete/55 uppercase'
const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 2 })
const nairaWhole = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })

function currencySymbol(code) {
  try {
    const parts = new Intl.NumberFormat('en-US', { style: 'currency', currency: code, currencyDisplay: 'symbol' }).formatToParts(0)
    return parts.find((part) => part.type === 'currency')?.value ?? code
  } catch {
    return code
  }
}

// Searchable brand list in a popover, closed by Escape or a click outside
function BrandPicker({ options, current, onChoose }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const wrapRef = useRef(null)
  const inputRef = useRef(null)
  const listId = useId()

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onPointer = (event) => {
      if (!wrapRef.current?.contains(event.target)) setOpen(false)
    }
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const term = query.trim().toLowerCase()
  const shown = term ? options.filter((option) => option.name.toLowerCase().includes(term)) : options

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className={`flex w-full items-center gap-3.5 rounded-2xl bg-concrete/6 p-3 text-left ring-1 ring-concrete/12 transition-colors hover:bg-concrete/10 ${FOCUS}`}
      >
        <BrandMark brand={current} className="h-11 w-16" />
        <span className="min-w-0 flex-1">
          <span className={`block ${FIELD}`}>Gift card</span>
          <span className="mt-0.5 block truncate text-[16px] font-semibold text-concrete">{current?.name ?? 'Choose a card'}</span>
        </span>
        <span className="rounded-full px-3 py-1.5 text-[12px] font-semibold text-accent ring-1 ring-accent/35">Change</span>
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-line bg-panel shadow-popover motion-safe:animate-fade-in">
          <label className="flex items-center gap-2.5 border-b border-line px-4">
            <MagnifyingGlass aria-hidden="true" className="size-4 shrink-0 text-muted" />
            <span className="sr-only">Search gift cards</span>
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search cards"
              className="h-12 w-full bg-transparent text-[14px] text-content outline-none placeholder:text-muted"
            />
          </label>
          <ul id={listId} role="listbox" aria-label="Gift cards" className="scrollbar-quiet max-h-72 overflow-y-auto p-1.5">
            {shown.map((option) => (
              <li key={option.id} role="option" aria-selected={option.id === current?.id}>
                <button
                  type="button"
                  onClick={() => {
                    onChoose(option.id)
                    setQuery('')
                    setOpen(false)
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-card ${
                    option.id === current?.id ? 'bg-card' : ''
                  } ${FOCUS}`}
                >
                  <BrandMark brand={option} className="h-8 w-12" />
                  <span className="text-[14px] font-medium text-content">{option.name}</span>
                </button>
              </li>
            ))}
            {!shown.length && <li className="px-3 py-6 text-center text-[13px] text-muted">No card matches &ldquo;{query}&rdquo;.</li>}
          </ul>
        </div>
      )}
    </div>
  )
}

function Notice({ brand, children }) {
  return (
    <div className="space-y-5">
      {brand && (
        <div className="flex items-center gap-3.5 rounded-2xl bg-concrete/6 p-3 ring-1 ring-concrete/12">
          <BrandMark brand={brand} className="h-11 w-16" />
          <p className="text-[16px] font-semibold text-concrete">{brand.name}</p>
        </div>
      )}
      <p className="rounded-2xl border border-dashed border-concrete/20 px-5 py-6 text-[14px] leading-relaxed text-concrete/70">{children}</p>
    </div>
  )
}

function Skeleton() {
  return (
    <div aria-hidden="true" className="space-y-4">
      {['h-17', 'h-10', 'h-10', 'h-14'].map((height, index) => (
        <div key={index} className={`${height} relative overflow-hidden rounded-2xl bg-concrete/6`}>
          <span className="absolute inset-y-0 w-1/3 bg-linear-to-r from-transparent via-concrete/10 to-transparent motion-safe:animate-loader-sweep" />
        </div>
      ))}
    </div>
  )
}

// Live rate calculator. `pick` is { key } for a catalogue card or { id } for a brand from the backend.
export default function RateCalculator({ brands, state, pick, onPick }) {
  const options = useMemo(
    () => brands.map((brand) => ({ ...brand, local: matchLocalBrand(brand.name) })),
    [brands]
  )

  const pickedLocal = pick?.key ? GIFT_CARD_BRANDS.find((brand) => brand.key === pick.key) : null
  const current = pickedLocal
    ? options.find((option) => option.local?.key === pickedLocal.key) ?? null
    : options.find((option) => option.id === pick?.id) ?? options[0] ?? null

  const [country, setCountry] = useState(null)
  const [cardType, setCardType] = useState(null)
  const [value, setValue] = useState('100')
  const [quantity, setQuantity] = useState(1)

  const countries = current ? sortCountries(new Set(current.rates.map((rate) => rate.country))) : []
  const activeCountry = countries.includes(country) ? country : countries[0]
  const types = current ? current.rates.filter((rate) => rate.country === activeCountry).map((rate) => rate.cardType) : []
  const activeType = types.includes(cardType) ? cardType : types[0]
  const rate = current?.rates.find((row) => row.country === activeCountry && row.cardType === activeType)

  const amount = Number(value)
  const valid = Number.isFinite(amount) && amount > 0
  const payout = rate && valid ? amount * rate.rate * quantity : 0
  const symbol = rate ? currencySymbol(rate.currency) : '$'

  // Currency and rate per country for the picker, using the chosen card type where it exists
  const countryDetails = (code) => {
    const rows = current?.rates.filter((row) => row.country === code) ?? []
    const row = rows.find((item) => item.cardType === activeType) ?? rows[0]
    return { currency: row?.currency ?? '', rate: row ? `${nairaWhole.format(row.rate)}/${currencySymbol(row.currency)}` : null }
  }

  const ready = state === 'ready' && options.length > 0
  let body

  if (state === 'loading') {
    body = <Skeleton />
  } else if (!ready) {
    body = (
      <Notice brand={pickedLocal}>
        Live rates are not available on the website right now. Open the Bittrixpay app to see today&rsquo;s rate for your card.
      </Notice>
    )
  } else if (!current) {
    body = (
      <Notice brand={pickedLocal}>
        This card is not open for trading right now. Choose another card, or check the app for the latest list.
        <button type="button" onClick={() => onPick({ id: options[0].id })} className={`mt-3 block font-semibold text-accent underline-offset-4 hover:underline ${FOCUS}`}>
          Show an available card
        </button>
      </Notice>
    )
  } else {
    body = (
      <div className="space-y-5">
        <BrandPicker options={options} current={current} onChoose={(id) => onPick({ id })} />

        <div>
          <span className={FIELD}>Card country</span>
          <div className="mt-2.5">
            <CountryPicker countries={countries} value={activeCountry} onChange={setCountry} details={countryDetails} />
          </div>
        </div>

        <fieldset>
          <legend className={FIELD}>Card type</legend>
          <div className="mt-2.5 inline-flex rounded-full bg-concrete/6 p-1 ring-1 ring-concrete/12">
            {['ecode', 'physical'].map((type) => {
              const available = types.includes(type)
              return (
                <button
                  key={type}
                  type="button"
                  disabled={!available}
                  aria-pressed={type === activeType}
                  onClick={() => setCardType(type)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${FOCUS} ${
                    type === activeType ? 'bg-concrete text-everglade' : 'text-concrete/75 enabled:hover:text-concrete'
                  }`}
                >
                  {TYPE_LABELS[type]}
                </button>
              )
            })}
          </div>
        </fieldset>

        <div className="grid grid-cols-[1fr_auto] gap-3">
          <label className="block">
            <span className={FIELD}>Value of each card</span>
            <span className="mt-2.5 flex h-13 items-center rounded-2xl bg-concrete/6 px-4 ring-1 ring-concrete/12 focus-within:ring-2 focus-within:ring-accent">
              <span className="text-[17px] font-semibold text-concrete/55">{symbol}</span>
              <input
                inputMode="decimal"
                value={value}
                onChange={(event) => setValue(event.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))}
                className="no-spinner ml-1.5 w-full bg-transparent text-[17px] font-semibold text-concrete outline-none"
                aria-describedby="rate-line"
              />
            </span>
          </label>
          <div>
            <span className={FIELD}>{activeType === 'ecode' ? 'Codes' : 'Cards'}</span>
            <div className="mt-2.5 flex h-13 items-center rounded-2xl bg-concrete/6 ring-1 ring-concrete/12">
              <button
                type="button"
                aria-label="One card fewer"
                disabled={quantity <= 1}
                onClick={() => setQuantity((count) => Math.max(1, count - 1))}
                className={`grid size-11 place-items-center rounded-xl text-concrete/80 hover:text-concrete disabled:opacity-30 ${FOCUS}`}
              >
                <Minus className="size-4" />
              </button>
              <output aria-live="polite" className="w-7 text-center text-[16px] font-semibold text-concrete tabular-nums">
                {quantity}
              </output>
              <button
                type="button"
                aria-label="One card more"
                disabled={quantity >= MAX_CARDS}
                onClick={() => setQuantity((count) => Math.min(MAX_CARDS, count + 1))}
                className={`grid size-11 place-items-center rounded-xl text-concrete/80 hover:text-concrete disabled:opacity-30 ${FOCUS}`}
              >
                <Plus className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const showResult = state === 'ready' && current

  return (
    <div id="rate-calculator" className="relative scroll-mt-28 rounded-[1.75rem] bg-deep text-concrete shadow-[0_40px_80px_-40px_rgb(22_51_38/0.75)] ring-1 ring-golden-dream/15">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.75rem]">
        <div className="absolute -top-32 -right-24 size-80 rounded-full bg-accent/14 blur-3xl" />
        <div className="absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-accent/60 to-transparent" />
      </div>

      <div className="relative p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="headline text-[1.35rem] text-concrete">Rate calculator</h2>
          <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold text-concrete/60">
            <span aria-hidden="true" className="relative flex size-2">
              {state === 'ready' && <span className="absolute inset-0 rounded-full bg-accent motion-safe:animate-ping-slow" />}
              <span className={`relative size-2 rounded-full ${state === 'ready' ? 'bg-accent' : 'bg-concrete/30'}`} />
            </span>
            {state === 'loading' ? 'Loading rates' : state === 'ready' ? 'Live rates' : 'Rates offline'}
          </span>
        </div>
        {body}
      </div>

      <div aria-hidden="true" className="relative h-6">
        <span className="absolute top-1/2 -left-3 size-6 -translate-y-1/2 rounded-full bg-surface" />
        <span className="absolute top-1/2 -right-3 size-6 -translate-y-1/2 rounded-full bg-surface" />
        <span className="absolute inset-x-6 top-1/2 border-t-2 border-dashed border-concrete/15" />
      </div>

      <div className="relative px-6 pt-4 pb-7 sm:px-8">
        <p className={FIELD}>You receive</p>
        <p aria-live="polite" className="headline mt-2 text-[2.4rem] text-accent tabular-nums sm:text-[2.8rem]">
          {showResult && rate ? naira.format(payout) : naira.format(0)}
        </p>
        <p id="rate-line" className="mt-2 min-h-5 text-[13px] text-concrete/65">
          {showResult && rate
            ? `${naira.format(rate.rate)} per ${symbol}1, ${countryName(activeCountry)} ${TYPE_LABELS[activeType].toLowerCase()}`
            : 'Choose a card to see its rate.'}
        </p>
        <p className="mt-5 border-t border-concrete/10 pt-4 text-[12px] leading-relaxed text-concrete/50">
          Rates can change. The rate shown when you submit in the app is the one you get, credited after review.
        </p>
      </div>
    </div>
  )
}
