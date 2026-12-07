import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import ArrowUp from '~icons/ph/arrow-up'
import { FOOTER_COLUMNS, SITE } from '../../constants/site'
import StoreBadges from '../site/StoreBadges'
import { usePublicSettings } from '../../hooks/usePublicSettings'

const LINK =
  'text-[13.5px] text-concrete/65 transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded'

const SOCIAL_LABELS = [
  ['facebook', 'Facebook'],
  ['x', 'X'],
  ['telegram', 'Telegram'],
  ['tiktok', 'TikTok'],
  ['youtube', 'YouTube'],
]

export default function Footer() {
  const { contact, social } = usePublicSettings()
  const socialLinks = SOCIAL_LABELS.filter(([key]) => social[key])
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => setShowTop(window.scrollY > 700)
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className="relative isolate overflow-hidden bg-deep text-concrete">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/50 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-128 -translate-x-1/2 rounded-full bg-everglade blur-3xl" />

      <p
        aria-hidden="true"
        className="headline pointer-events-none absolute inset-x-0 -bottom-[0.12em] -z-10 text-center text-[clamp(5rem,23vw,19rem)] leading-none whitespace-nowrap text-concrete/5 select-none"
      >
        Bittrixpay
      </p>

      <div className="wrap grid gap-8 pt-9 pb-7 lg:grid-cols-[1.2fr_2fr] lg:gap-14 lg:pt-11">
        <div>
          <Link to="/" aria-label="Bittrixpay home" className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <img src="/icon.png" alt="" width="36" height="36" className="size-9 rounded-xl ring-1 ring-concrete/15" />
            <span className="text-[18px] font-bold tracking-tight">{SITE.name}</span>
          </Link>
          <p className="mt-3.5 max-w-sm text-[13.5px] leading-relaxed text-concrete/60">{SITE.description}</p>
          <StoreBadges className="mt-4" />
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-4">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-accent uppercase">{column.title}</p>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className={LINK}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-accent uppercase">Contact</p>
            <ul className="mt-3 space-y-2 text-[13.5px] text-concrete/65">
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className={LINK}>
                    {contact.email}
                  </a>
                </li>
              )}
              {contact.phone && (
                <li>
                  <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`} className={LINK}>
                    {contact.phone}
                  </a>
                </li>
              )}
              {contact.address && <li className="max-w-60 leading-relaxed">{contact.address}</li>}
            </ul>
          </div>
        </nav>
      </div>

      <div className="border-t border-concrete/10">
        <div className="wrap flex flex-col items-start justify-between gap-1.5 py-4 text-[12.5px] text-concrete/55 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          {socialLinks.length > 0 && (
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {socialLinks.map(([key, label]) => (
                <li key={key}>
                  <a href={social[key]} target="_blank" rel="noopener noreferrer" className={LINK}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`fixed right-4 bottom-4 z-40 grid size-11 place-items-center rounded-full bg-accent text-everglade shadow-lg shadow-everglade/30 transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:right-6 sm:bottom-6 ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="size-4.5" />
      </button>
    </footer>
  )
}
