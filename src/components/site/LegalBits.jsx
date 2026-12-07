import { usePublicSettings } from '../../hooks/usePublicSettings'

// Small building blocks shared by the legal pages

export function Sub({ children }) {
  return <h3 className="mt-7 text-[15.5px] font-semibold text-content first:mt-0">{children}</h3>
}

export function P({ children }) {
  return <p className="mt-3 leading-relaxed">{children}</p>
}

export function List({ items }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed">
          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

// Highlighted notice for terms the reader must not miss
export function Notice({ title, children }) {
  return (
    <div className="mt-5 rounded-2xl bg-accent/12 p-5 ring-1 ring-accent/30 dark:bg-accent/8">
      <p className="text-[11.5px] font-semibold tracking-[0.18em] text-primary uppercase dark:text-accent">{title}</p>
      <p className="mt-2 leading-relaxed text-content">{children}</p>
    </div>
  )
}

// The legal inbox from admin settings as an inline link, falling back to the support email
export function LegalEmail({ subject }) {
  const { contact } = usePublicSettings()
  const email = contact.legalEmail || contact.email
  if (!email) return <>our legal team through the Help Center in the app</>
  const href = subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`
  return <a href={href}>{email}</a>
}
