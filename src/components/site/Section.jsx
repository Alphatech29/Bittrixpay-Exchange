import Reveal from './Reveal'

// Small uppercase label with a gold dot, used above section headings
export function Eyebrow({ children, className = '' }) {
  return (
    <p className={`inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-primary uppercase dark:text-accent ${className}`}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
      {children}
    </p>
  )
}

// Display heading where `accent` is set in the brand colour
export function Headline({ as: Tag = 'h2', size = 'lg', children, accent, className = '' }) {
  const scale =
    size === 'xl'
      ? 'text-[2.3rem] sm:text-5xl lg:text-[3.6rem]'
      : 'text-[1.9rem] sm:text-[2.5rem] lg:text-[2.9rem]'
  return (
    <Tag className={`headline ${scale} text-content ${className}`}>
      {children}
      {accent && (
        <>
          {' '}
          <span className="accent text-primary dark:text-accent">{accent}</span>
        </>
      )}
    </Tag>
  )
}

// Eyebrow, headline and optional description, left or centre aligned
export function SectionHead({ eyebrow, title, accent, children, align = 'left', className = '' }) {
  const center = align === 'center'
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Headline className="mt-3.5" accent={accent}>
        {title}
      </Headline>
      {children && <p className={`mt-4 text-[16px] leading-relaxed text-muted ${center ? 'mx-auto' : ''}`}>{children}</p>}
    </Reveal>
  )
}

// Standard vertical rhythm for a page section
export default function Section({ id, className = '', children, ...rest }) {
  return (
    <section id={id} className={`wrap scroll-mt-24 py-14 sm:py-20 lg:py-24 ${className}`} {...rest}>
      {children}
    </section>
  )
}
