import { useEffect, useId, useRef, useState } from 'react'
import CaretDown from '~icons/ph/caret-down'
import Globe from '~icons/ph/globe-simple'
import MagnifyingGlass from '~icons/ph/magnifying-glass'
import { countryName, flagFor } from '../../../constants/giftCards'

const POPULAR = ['US', 'UK']
const SEARCH_FROM = 8

function Flag({ code, className = '' }) {
  const src = flagFor(code)
  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-[5px] ring-1 ring-black/10 ${className}`}>
      {src ? (
        <img src={src} alt="" className="size-full object-cover" />
      ) : (
        <span className="grid size-full place-items-center bg-everglade/8 text-everglade dark:bg-concrete/10 dark:text-concrete">
          <Globe className="size-3.5" />
        </span>
      )}
    </span>
  )
}

// Country list with flags, currency and each country's rate, driven by mouse or keyboard
export default function CountryPicker({ countries, value, onChange, details }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const wrapRef = useRef(null)
  const triggerRef = useRef(null)
  const searchRef = useRef(null)
  const listRef = useRef(null)
  const baseId = useId()

  const searchable = countries.length > SEARCH_FROM
  const term = query.trim().toLowerCase()
  const matches = term
    ? countries.filter((code) => countryName(code).toLowerCase().includes(term) || code.toLowerCase().includes(term))
    : countries
  const popular = term ? [] : matches.filter((code) => POPULAR.includes(code.toUpperCase()))
  const grouped = popular.length && matches.length > SEARCH_FROM
  const rest = grouped ? matches.filter((code) => !popular.includes(code)) : matches
  const flat = grouped ? [...popular, ...rest] : rest
  const optionId = (code) => `${baseId}-${code}`

  const close = (refocus = true) => {
    setOpen(false)
    setQuery('')
    if (refocus) triggerRef.current?.focus()
  }

  const openList = () => {
    setActive(Math.max(0, flat.indexOf(value)))
    setOpen(true)
  }

  const choose = (code) => {
    onChange(code)
    close()
  }

  useEffect(() => {
    if (!open) return
    const target = searchRef.current ?? listRef.current
    target?.focus()
    const onPointer = (event) => {
      if (!wrapRef.current?.contains(event.target)) {
        setOpen(false)
        setQuery('')
      }
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [open])

  useEffect(() => {
    if (!open) return
    const code = flat[active]
    if (code) document.getElementById(optionId(code))?.scrollIntoView({ block: 'nearest' })
  })

  const onListKey = (event) => {
    const last = flat.length - 1
    const moves = {
      ArrowDown: () => setActive((index) => Math.min(last, index + 1)),
      ArrowUp: () => setActive((index) => Math.max(0, index - 1)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => flat[active] && choose(flat[active]),
      Escape: () => close(),
    }
    if (event.key === 'Tab') return close(false)
    if (!moves[event.key]) return
    event.preventDefault()
    moves[event.key]()
  }

  const onTriggerKey = (event) => {
    if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault()
      openList()
    }
  }

  const renderOption = (code) => {
    const index = flat.indexOf(code)
    const selected = code === value
    const info = details(code)
    return (
      <li
        key={code}
        id={optionId(code)}
        role="option"
        aria-selected={selected}
        onPointerMove={() => setActive(index)}
        onClick={() => choose(code)}
        className={`relative flex cursor-pointer items-center gap-3 rounded-xl py-2.5 pr-3 pl-3.5 transition-colors ${
          index === active ? 'bg-card' : ''
        }`}
      >
        {selected && <span aria-hidden="true" className="absolute top-2.5 bottom-2.5 left-0 w-0.75 rounded-full bg-accent" />}
        <Flag code={code} className="h-4.5 w-6.5" />
        <span className="min-w-0 flex-1">
          <span className={`block truncate text-[14px] text-content ${selected ? 'font-semibold' : 'font-medium'}`}>{countryName(code)}</span>
          <span className="block text-[11px] tracking-wide text-muted">{info.currency}</span>
        </span>
        {info.rate && <span className="shrink-0 text-[12.5px] font-semibold text-content tabular-nums">{info.rate}</span>}
      </li>
    )
  }

  const label = (text) => (
    <li role="presentation" className="px-3.5 pt-3 pb-1.5 text-[10px] font-semibold tracking-[0.2em] text-muted uppercase">
      {text}
    </li>
  )

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${baseId}-list`}
        aria-label={`Card country, ${countryName(value)}`}
        onClick={() => (open ? close(false) : openList())}
        onKeyDown={onTriggerKey}
        className={`group flex h-13 w-full items-center gap-3 rounded-2xl bg-concrete/6 pr-3.5 pl-3.5 text-left ring-1 transition-colors hover:bg-concrete/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          open ? 'ring-accent/60' : 'ring-concrete/12'
        }`}
      >
        <Flag code={value} className="h-5 w-7.5" />
        <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-concrete">{countryName(value)}</span>
        <span className="rounded-md bg-concrete/8 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-concrete/70">
          {details(value).currency}
        </span>
        <CaretDown aria-hidden="true" className={`size-3.5 text-concrete/50 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-line bg-panel shadow-popover motion-safe:animate-fade-in">
          {searchable && (
            <label className="flex items-center gap-2.5 border-b border-line px-4">
              <MagnifyingGlass aria-hidden="true" className="size-4 shrink-0 text-muted" />
              <span className="sr-only">Search countries</span>
              <input
                ref={searchRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setActive(0)
                }}
                onKeyDown={onListKey}
                role="combobox"
                aria-expanded="true"
                aria-controls={`${baseId}-list`}
                aria-activedescendant={flat[active] ? optionId(flat[active]) : undefined}
                placeholder={`Search ${countries.length} countries`}
                className="h-12 w-full bg-transparent text-[14px] text-content outline-none placeholder:text-muted"
              />
            </label>
          )}
          <ul
            ref={listRef}
            id={`${baseId}-list`}
            role="listbox"
            aria-label="Card country"
            tabIndex={searchable ? undefined : -1}
            onKeyDown={searchable ? undefined : onListKey}
            aria-activedescendant={!searchable && flat[active] ? optionId(flat[active]) : undefined}
            className="scrollbar-quiet max-h-76 overflow-y-auto p-1.5 outline-none"
          >
            {grouped ? (
              <>
                {label('Most traded')}
                {popular.map(renderOption)}
                {label('All countries')}
                {rest.map(renderOption)}
              </>
            ) : (
              flat.map(renderOption)
            )}
            {!flat.length && <li className="px-3 py-6 text-center text-[13px] text-muted">No country matches &ldquo;{query}&rdquo;.</li>}
          </ul>
        </div>
      )}
    </div>
  )
}
