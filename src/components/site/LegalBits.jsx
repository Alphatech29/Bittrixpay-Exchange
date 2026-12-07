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

// Contact block that reads the support details saved in admin settings
export function ContactDetails({ title }) {
  const { contact } = usePublicSettings()
  return (
    <div className="mt-5 rounded-2xl border border-line bg-panel p-5">
      <p className="font-semibold text-content">{title}</p>
      <dl className="mt-3 space-y-2 text-[14.5px]">
        {contact.email && (
          <div className="flex flex-wrap gap-x-3">
            <dt className="w-16 text-muted">Email</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
        )}
        {contact.phone && (
          <div className="flex flex-wrap gap-x-3">
            <dt className="w-16 text-muted">Phone</dt>
            <dd>{contact.phone}</dd>
          </div>
        )}
        {contact.address && (
          <div className="flex flex-wrap gap-x-3">
            <dt className="w-16 text-muted">Address</dt>
            <dd className="max-w-sm">{contact.address}</dd>
          </div>
        )}
        <div className="flex flex-wrap gap-x-3">
          <dt className="w-16 text-muted">In the app</dt>
          <dd>Help Center, then Contact Support</dd>
        </div>
      </dl>
    </div>
  )
}
