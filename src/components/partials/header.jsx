import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import ArrowUpRight from '~icons/ph/arrow-up-right'
import ChevronDown from '~icons/ph/caret-down'
import Menu from '~icons/ph/list'
import X from '~icons/ph/x'
import { NAV_LINKS, SERVICES, SERVICE_PATHS } from '../../constants/site'
import SiteButton from '../site/SiteButton'
import StoreBadges from '../site/StoreBadges'
import ThemeToggle from '../ThemeToggle'

const FOCUS =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-accent'

// Smooth scroll to the download section when it is on the page, else the link goes home
function scrollToDownload(event) {
  const target = document.getElementById('download')
  if (!target) return
  event.preventDefault()
  target.scrollIntoView({ behavior: 'smooth' })
}

function Logo() {
  return (
    <Link to="/" aria-label="Bittrixpay home" className={`flex items-center gap-2.5 rounded-lg ${FOCUS}`}>
      <img src="/icon.png" alt="" width="36" height="36" className="size-9 rounded-xl shadow-sm ring-1 ring-line" />
      <span className="text-[18px] font-bold tracking-tight text-content">Bittrixpay</span>
    </Link>
  )
}

function ServicesMenu({ open, onEnter, onLeave, onToggle, triggerRef, panelRef, active }) {
  return (
    <div className="relative" onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={onToggle}
        className={`group flex h-10 items-center gap-1.5 rounded-full px-3.5 text-[14px] font-medium transition-colors duration-200 hover:bg-card ${FOCUS} ${
          active || open ? 'text-content' : 'text-muted hover:text-content'
        }`}
      >
        Services
        <ChevronDown aria-hidden="true" className={`size-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>

      <div
        ref={panelRef}
        className={`absolute top-full left-1/2 w-176 -translate-x-1/2 pt-3 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <div className="overflow-hidden rounded-3xl border border-line bg-panel shadow-popover">
          <ul className="grid grid-cols-2 gap-1 p-3">
            {SERVICES.map((service) => (
              <li key={service.key}>
                <Link
                  to={service.to}
                  className={`group/item flex items-start justify-between gap-3 rounded-2xl p-3.5 transition-colors duration-200 hover:bg-card ${FOCUS}`}
                >
                  <span className="min-w-0">
                    <span className="block text-[14px] font-semibold text-content">{service.name}</span>
                    <span className="mt-0.5 block text-[12.5px] leading-snug text-muted">{service.short}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 -translate-x-1 text-primary opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100 dark:text-accent"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between gap-4 border-t border-line bg-card px-6 py-3.5">
            <p className="text-[12.5px] text-muted">One Naira wallet pays for all of it.</p>
            <Link to="/" state={{ scrollTo: 'download' }} onClick={scrollToDownload} className={`text-[12.5px] font-semibold text-primary hover:underline dark:text-accent ${FOCUS}`}>
              Get the app
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

function MobileSheet({ open, onClose, sheetRef }) {
  const [servicesOpen, setServicesOpen] = useState(true)

  return (
    <div
      ref={sheetRef}
      id="mobile-nav"
      className={`fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto overscroll-contain border-t border-line bg-surface transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:hidden ${
        open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3 opacity-0'
      }`}
    >
      <nav aria-label="Mobile" className="wrap flex min-h-full flex-col py-6">
        <Link to="/" onClick={onClose} className={`headline block border-b border-line pb-4 text-[2rem] text-content ${FOCUS}`}>
          Home
        </Link>
        <div className="border-b border-line py-3">
          <button
            type="button"
            aria-expanded={servicesOpen}
            onClick={() => setServicesOpen((value) => !value)}
            className={`flex w-full items-center justify-between py-2 text-left ${FOCUS}`}
          >
            <span className="headline text-[2rem] text-content">Services</span>
            <ChevronDown aria-hidden="true" className={`size-5 text-muted transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
          </button>
          <div className={`grid transition-[grid-template-rows] duration-400 ease-out motion-reduce:transition-none ${servicesOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
            <ul className="overflow-hidden">
              {SERVICES.map((service) => (
                <li key={service.key}>
                  <Link to={service.to} onClick={onClose} className={`block rounded-xl px-3 py-3 transition-colors hover:bg-card ${FOCUS}`}>
                    <span className="block text-[15px] font-semibold text-content">{service.name}</span>
                    <span className="mt-0.5 block text-[13px] text-muted">{service.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="divide-y divide-line border-b border-line">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <Link to={link.to} onClick={onClose} className={`headline block py-4 text-[2rem] text-content ${FOCUS}`}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-auto space-y-5 pt-8">
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-muted">Appearance</span>
            <ThemeToggle />
          </div>
          <StoreBadges />
        </div>
      </nav>
    </div>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const barRef = useRef(null)
  const triggerRef = useRef(null)
  const panelRef = useRef(null)
  const sheetRef = useRef(null)
  const mobileTriggerRef = useRef(null)
  const closeTimer = useRef(0)
  const onServices = SERVICE_PATHS.includes(pathname)

  useEffect(() => {
    let frame = 0
    const update = () => {
      setScrolled(window.scrollY > 12)
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  useEffect(() => {
    if (!servicesOpen) return
    const onPointerDown = (event) => {
      if (!triggerRef.current?.contains(event.target) && !panelRef.current?.contains(event.target)) setServicesOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setServicesOpen(false)
      triggerRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [servicesOpen])

  useEffect(() => {
    if (!mobileOpen) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setMobileOpen(false)
      mobileTriggerRef.current?.focus()
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [mobileOpen])

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setServicesOpen(false)
      setMobileOpen(false)
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname])

  const openMenu = () => {
    clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }
  const closeMenu = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140)
  }

  const linkClass = ({ isActive }) =>
    `relative flex h-10 items-center rounded-full px-3.5 text-[14px] font-medium transition-colors duration-200 hover:bg-card ${FOCUS} ${
      isActive ? 'text-content' : 'text-muted hover:text-content'
    }`

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || mobileOpen ? 'border-line bg-surface/85 backdrop-blur-xl' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <ServicesMenu
            open={servicesOpen}
            onEnter={openMenu}
            onLeave={closeMenu}
            onToggle={() => setServicesOpen((value) => !value)}
            triggerRef={triggerRef}
            panelRef={panelRef}
            active={onServices}
          />
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
          <SiteButton to="/" state={{ scrollTo: 'download' }} onClick={scrollToDownload} className="hidden sm:inline-flex">
            Get the app
          </SiteButton>
          <button
            ref={mobileTriggerRef}
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((value) => !value)}
            className={`grid size-10 place-items-center rounded-full border border-line bg-panel text-content transition-colors hover:bg-card lg:hidden ${FOCUS}`}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
        <div ref={barRef} className="h-full origin-left scale-x-0 bg-accent" />
      </div>
    </header>
    <MobileSheet open={mobileOpen} onClose={() => setMobileOpen(false)} sheetRef={sheetRef} />
    </>
  )
}
