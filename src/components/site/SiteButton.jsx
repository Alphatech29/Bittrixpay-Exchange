import { Link } from 'react-router'
import ArrowRight from '~icons/ph/arrow-right'

const base =
  'group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-accent'

const variants = {
  gold: 'bg-accent text-everglade shadow-[0_10px_28px_-12px_rgb(240_213_45/0.95)] hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-12px_rgb(240_213_45/0.95)]',
  solid: 'bg-primary text-concrete hover:bg-deep dark:bg-accent dark:text-everglade dark:hover:bg-accent/90',
  outline:
    'border border-line bg-panel/60 text-content backdrop-blur hover:border-primary/40 hover:bg-panel dark:hover:border-accent/50',
  light: 'bg-concrete/10 text-concrete ring-1 ring-concrete/20 hover:bg-concrete/15',
}

const sizes = {
  md: 'h-10 px-4.5 text-[13px]',
  lg: 'h-12 px-6 text-[14px]',
}

// Pill button for the public site. `to` is a router link, `href` a plain link, else a button.
export default function SiteButton({ variant = 'gold', size = 'md', arrow = false, className = '', to, href, children, ...rest }) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  const content = (
    <>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />}
    </>
  )

  if (to) return <Link to={to} className={classes} {...rest}>{content}</Link>
  if (href) return <a href={href} className={classes} {...rest}>{content}</a>
  return <button type="button" className={classes} {...rest}>{content}</button>
}
